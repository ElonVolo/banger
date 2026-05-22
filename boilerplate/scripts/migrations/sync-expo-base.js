/**
 * jscodeshift transform to sync configuration from app.json/app.config.ts to expo.base.ts
 *
 * This transform adds missing properties to the baseConfig object in expo.base.ts
 * while preserving existing structure and comments.
 */

module.exports = function transformer(fileInfo, api) {
    const j = api.jscodeshift
    const root = j(fileInfo.source)
    const differences = JSON.parse(api.options.differences || "[]")

    if (differences.length === 0) {
        return fileInfo.source
    }

    // Find the baseConfig object declaration
    const baseConfigDeclaration = root.find(j.VariableDeclarator, {
        id: { name: "baseConfig" },
    })

    if (baseConfigDeclaration.length === 0) {
        console.warn("⚠️  Could not find baseConfig declaration")
        return fileInfo.source
    }

    // Get the object expression path
    const objectExpressionPath = baseConfigDeclaration.find(j.ObjectExpression).paths()[0]

    if (!objectExpressionPath) {
        console.warn("⚠️  Could not find baseConfig object expression")
        return fileInfo.source
    }

    const objectExpression = objectExpressionPath.value

    // Process each difference
    differences.forEach((diff) => {
        const pathParts = diff.path.split(".")
        const key = pathParts[pathParts.length - 1]
        const parentPath = pathParts.slice(0, -1)

        // Find or create the parent object
        let currentObject = objectExpression
        for (const part of parentPath) {
            let property = currentObject.properties.find(
                (p) => p.key && (p.key.name === part || p.key.value === part)
            )
            if (!property) {
                // Create nested object
                property = j.property("init", j.identifier(part), j.objectExpression([]))
                currentObject.properties.push(property)
            }
            // Ensure the property value is an object
            if (property.value.type !== "ObjectExpression") {
                property.value = j.objectExpression([])
            }
            currentObject = property.value
        }

        // Check if property already exists
        const existingProperty = currentObject.properties.find(
            (p) => p.key && (p.key.name === key || p.key.value === key)
        )

        const value = convertToAST(j, diff.value)

        if (existingProperty) {
            // Update existing property
            existingProperty.value = value
        } else {
            // Add new property at the end
            const newProperty = j.property("init", j.identifier(key), value)
            currentObject.properties.push(newProperty)
        }
    })

    return root.toSource({
        quote: "double",
        trailingComma: true,
        tabWidth: 2,
    })
}

/**
 * Convert a JavaScript value to a jscodeshift AST node
 */
function convertToAST(j, value) {
    if (value === null) {
        return j.literal(null)
    }

    if (typeof value === "string") {
        return j.literal(value)
    }

    if (typeof value === "number") {
        return j.literal(value)
    }

    if (typeof value === "boolean") {
        return j.literal(value)
    }

    if (Array.isArray(value)) {
        return j.arrayExpression(
            value.map((item) => {
                if (Array.isArray(item) && item.length === 2 && typeof item[0] === "string") {
                    // Handle plugin arrays like ["expo-router", { config }]
                    return j.arrayExpression([
                        convertToAST(j, item[0]),
                        convertToAST(j, item[1]),
                    ])
                }
                return convertToAST(j, item)
            })
        )
    }

    if (typeof value === "object") {
        const properties = Object.entries(value).map(([key, val]) =>
            j.property("init", j.identifier(key), convertToAST(j, val))
        )
        return j.objectExpression(properties)
    }

    return j.literal(value)
}

