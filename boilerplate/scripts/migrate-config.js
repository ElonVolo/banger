#!/usr/bin/env node
/**
 * Migration script to sync configuration from app.json/app.config.ts to expo.base.ts
 *
 * This script:
 * 1. Reads app.json and extracts the final merged config from app.config.ts
 * 2. Compares with expo.base.ts to find missing or changed values
 * 3. Uses jscodeshift to add/update properties in expo.base.ts
 */

const fs = require("fs")
const path = require("path")
const { execSync } = require("child_process")

const ROOT_DIR = path.resolve(__dirname, "../..")
const APP_JSON_PATH = path.join(ROOT_DIR, "app.json")
const APP_CONFIG_TS_PATH = path.join(ROOT_DIR, "app.config.ts")
const EXPO_BASE_TS_PATH = path.join(ROOT_DIR, "src/config/expo.base.ts")
const JSCodeshiftTransformPath = path.join(__dirname, "migrations", "sync-expo-base.js")

// Fields to ignore when comparing (project-specific or auto-generated)
const IGNORE_FIELDS = new Set([
    "extra.ignite.version", // Gets set by Ignite during project creation
    "extra.eas.projectId", // Gets set by EAS init
    "owner", // Defaults to logged-in user
    "ignite", // Custom config props
    "persistNavigation",
    "catchErrors",
    "exitRoutes",
])

/**
 * Deep merge two objects, with source taking precedence
 */
function deepMerge(target, source) {
    const output = { ...target }
    for (const key in source) {
        if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
            output[key] = deepMerge(target[key] || {}, source[key])
        } else {
            output[key] = source[key]
        }
    }
    return output
}

/**
 * Get the final merged config from app.config.ts
 * This evaluates the TypeScript file to get the actual config
 */
function getMergedConfig() {
    // First try to use app.config.ts if it exists
    if (fs.existsSync(APP_CONFIG_TS_PATH)) {
        try {
            // Use tsx to evaluate the app.config.ts and get the exported config
            const tempScript = path.join(ROOT_DIR, ".temp-config-eval.js")
            const evalCode = `
        const config = require("${APP_CONFIG_TS_PATH.replace(/\\/g, "/")}").default
        console.log(JSON.stringify(config, null, 2))
      `
            fs.writeFileSync(tempScript, evalCode)

            const result = execSync(`npx tsx "${tempScript}"`, {
                cwd: ROOT_DIR,
                encoding: "utf8",
                stdio: "pipe",
            })
            fs.unlinkSync(tempScript)
            return JSON.parse(result.trim())
        } catch (error) {
            console.warn("⚠️  Could not evaluate app.config.ts, falling back to app.json")
            console.warn(`   Error: ${error.message}`)
        }
    }

    // Fallback to app.json
    if (fs.existsSync(APP_JSON_PATH)) {
        return JSON.parse(fs.readFileSync(APP_JSON_PATH, "utf8"))
    }

    throw new Error("Neither app.config.ts nor app.json found")
}

/**
 * Get current config from expo.base.ts by parsing it
 */
function getCurrentBaseConfig() {
    if (!fs.existsSync(EXPO_BASE_TS_PATH)) {
        console.warn("⚠️  expo.base.ts not found, assuming empty config")
        return {}
    }

    try {
        // Use tsx to evaluate the expo.base.ts and get the baseConfig
        const tempScript = path.join(ROOT_DIR, ".temp-base-eval.js")
        const evalCode = `
      const { baseConfig } = require("${EXPO_BASE_TS_PATH.replace(/\\/g, "/")}")
      console.log(JSON.stringify(baseConfig, null, 2))
    `
        fs.writeFileSync(tempScript, evalCode)

        const result = execSync(`npx tsx "${tempScript}"`, {
            cwd: ROOT_DIR,
            encoding: "utf8",
            stdio: "pipe",
        })
        fs.unlinkSync(tempScript)
        return JSON.parse(result.trim())
    } catch (error) {
        console.warn("⚠️  Could not parse expo.base.ts, assuming it's up to date")
        console.warn(`   Error: ${error.message}`)
        return {}
    }
}

/**
 * Find differences between source config and base config
 */
function findDifferences(sourceConfig, baseConfig, path = "", differences = []) {
    for (const key in sourceConfig) {
        const currentPath = path ? `${path}.${key}` : key

        // Skip ignored fields
        if (IGNORE_FIELDS.has(currentPath) || IGNORE_FIELDS.has(key)) {
            continue
        }

        const sourceValue = sourceConfig[key]
        const baseValue = baseConfig[key]

        if (baseValue === undefined) {
            // New field in source
            differences.push({
                path: currentPath,
                value: sourceValue,
                type: "missing",
            })
        } else if (typeof sourceValue === "object" && sourceValue !== null && !Array.isArray(sourceValue)) {
            // Recurse into nested objects
            findDifferences(sourceValue, baseValue || {}, currentPath, differences)
        } else if (JSON.stringify(sourceValue) !== JSON.stringify(baseValue)) {
            // Value changed
            differences.push({
                path: currentPath,
                value: sourceValue,
                oldValue: baseValue,
                type: "changed",
            })
        }
    }
    return differences
}

/**
 * Main migration function
 */
function migrate() {
    console.log("🔄 Starting config migration...")
    console.log(`   Reading config from: ${APP_JSON_PATH}`)
    console.log(`   Reading config from: ${APP_CONFIG_TS_PATH}`)
    console.log(`   Updating: ${EXPO_BASE_TS_PATH}`)

    // Get the merged config (what Expo actually uses)
    const mergedConfig = getMergedConfig()

    // Get current base config
    const currentBaseConfig = getCurrentBaseConfig()

    // Find differences
    const differences = findDifferences(mergedConfig, currentBaseConfig)

    if (differences.length === 0) {
        console.log("✅ No differences found. expo.base.ts is up to date!")
        return
    }

    console.log(`\n📋 Found ${differences.length} difference(s):`)
    differences.forEach((diff) => {
        if (diff.type === "missing") {
            console.log(`   ➕ Missing: ${diff.path}`)
        } else {
            console.log(`   🔄 Changed: ${diff.path}`)
            console.log(`      Old: ${JSON.stringify(diff.oldValue)}`)
            console.log(`      New: ${JSON.stringify(diff.value)}`)
        }
    })

    // Run jscodeshift to apply changes
    console.log(`\n🔧 Applying changes using jscodeshift...`)
    try {
        // Check if jscodeshift is available
        try {
            execSync("npx jscodeshift --version", { stdio: "pipe" })
        } catch (e) {
            console.error("❌ jscodeshift not found. Installing...")
            execSync("npm install --save-dev jscodeshift", { cwd: ROOT_DIR, stdio: "inherit" })
        }

        const differencesJson = JSON.stringify(differences).replace(/"/g, '\\"')
        execSync(
            `npx jscodeshift -t "${JSCodeshiftTransformPath}" "${EXPO_BASE_TS_PATH}" --differences='${differencesJson}'`,
            {
                cwd: ROOT_DIR,
                stdio: "inherit",
            }
        )
        console.log("✅ Migration complete!")
        console.log("💡 Review the changes in expo.base.ts and commit if they look correct.")
    } catch (error) {
        console.error("❌ Migration failed:", error.message)
        console.error("   You may need to manually update expo.base.ts with the differences shown above.")
        process.exit(1)
    }
}

// Run migration
if (require.main === module) {
    migrate()
}

module.exports = { migrate, findDifferences, getMergedConfig, getCurrentBaseConfig }

