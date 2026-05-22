/**
 * Tests for sync-expo-base.js jscodeshift transform
 *
 * Note: This test is in the root test directory because the boilerplate
 * doesn't contain node_modules. The transformer is located in boilerplate/scripts/migrations/
 */

const path = require("path")
const jscodeshift = require("jscodeshift")

// Resolve the transformer path relative to the boilerplate
const transformerPath = path.join(
  __dirname,
  "../../boilerplate/scripts/migrations/sync-expo-base.js"
)
const transformer = require(transformerPath)

describe("sync-expo-base transform", () => {
  const transform = (source, differences) => {
    const api = {
      jscodeshift: jscodeshift,
      options: {
        differences: JSON.stringify(differences),
      },
    }
    return transformer({ source }, api)
  }

  describe("basic property addition", () => {
    it("should add a simple string property", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "slug",
          value: "test-app",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('slug: "test-app"')
      expect(result).toContain('name: "TestApp"')
    })

    it("should add a number property", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "version",
          value: "1.0.0",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('version: "1.0.0"')
    })

    it("should add a boolean property", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "newArchEnabled",
          value: true,
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("newArchEnabled: true")
    })
  })

  describe("nested property addition", () => {
    it("should add a nested property to existing object", () => {
      const source = `
const baseConfig = {
  android: {
    package: "com.test",
  },
}
`
      const differences = [
        {
          path: "android.allowBackup",
          value: false,
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("allowBackup: false")
      expect(result).toContain('package: "com.test"')
    })

    it("should create nested object if it doesn't exist", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "android.package",
          value: "com.test",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("android: {")
      expect(result).toContain('package: "com.test"')
    })

    it("should handle deeply nested properties", () => {
      const source = `
const baseConfig = {
  android: {},
}
`
      const differences = [
        {
          path: "android.adaptiveIcon.foregroundImage",
          value: "./assets/icon.png",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("adaptiveIcon: {")
      expect(result).toContain('foregroundImage: "./assets/icon.png"')
    })
  })

  describe("property updates", () => {
    it("should update an existing property", () => {
      const source = `
const baseConfig = {
  name: "OldName",
  slug: "old-slug",
}
`
      const differences = [
        {
          path: "name",
          value: "NewName",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('name: "NewName"')
      expect(result).toContain('slug: "old-slug"')
    })

    it("should update nested property", () => {
      const source = `
const baseConfig = {
  android: {
    package: "com.old",
  },
}
`
      const differences = [
        {
          path: "android.package",
          value: "com.new",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('package: "com.new"')
    })
  })

  describe("array handling", () => {
    it("should add an array property", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "assetBundlePatterns",
          value: ["**/*"],
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('assetBundlePatterns: ["**/*"]')
    })

    it("should handle array of strings", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "plugins",
          value: ["expo-router", "expo-font"],
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('plugins: ["expo-router", "expo-font"]')
    })

    it("should handle plugin arrays with config objects", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "plugins",
          value: [
            "expo-router",
            [
              "expo-splash-screen",
              {
                image: "./assets/splash.png",
                backgroundColor: "#ffffff",
              },
            ],
          ],
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('plugins: [')
      expect(result).toContain('"expo-router"')
      expect(result).toContain('"expo-splash-screen"')
      expect(result).toContain('image: "./assets/splash.png"')
      expect(result).toContain('backgroundColor: "#ffffff"')
    })
  })

  describe("object handling", () => {
    it("should add a complex object property", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "updates",
          value: {
            fallbackToCacheTimeout: 0,
            checkAutomatically: "ON_ERROR_RECOVERY",
          },
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("updates: {")
      expect(result).toContain("fallbackToCacheTimeout: 0")
      expect(result).toContain('checkAutomatically: "ON_ERROR_RECOVERY"')
    })

    it("should handle null values", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "owner",
          value: null,
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("owner: null")
    })
  })

  describe("multiple differences", () => {
    it("should handle multiple property additions", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "slug",
          value: "test-app",
        },
        {
          path: "version",
          value: "1.0.0",
        },
        {
          path: "orientation",
          value: "portrait",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('slug: "test-app"')
      expect(result).toContain('version: "1.0.0"')
      expect(result).toContain('orientation: "portrait"')
      expect(result).toContain('name: "TestApp"')
    })

    it("should handle mix of nested and top-level properties", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "slug",
          value: "test-app",
        },
        {
          path: "android.package",
          value: "com.test",
        },
        {
          path: "ios.bundleIdentifier",
          value: "com.test",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('slug: "test-app"')
      expect(result).toContain("android: {")
      expect(result).toContain('package: "com.test"')
      expect(result).toContain("ios: {")
      expect(result).toContain('bundleIdentifier: "com.test"')
    })
  })

  describe("edge cases", () => {
    it("should return unchanged source when no differences", () => {
      const source = `
const baseConfig = {
  name: "TestApp",
}
`
      const result = transform(source, [])
      expect(result).toBe(source)
    })

    it("should handle empty baseConfig", () => {
      const source = `
const baseConfig = {}
`
      const differences = [
        {
          path: "name",
          value: "TestApp",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('name: "TestApp"')
    })

    it("should preserve existing structure and formatting", () => {
      const source = `
const baseConfig: Partial<ExpoConfig> = {
  name: "TestApp",
  // Existing comment
  slug: "test",
}
`
      const differences = [
        {
          path: "version",
          value: "1.0.0",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('name: "TestApp"')
      expect(result).toContain('slug: "test"')
      expect(result).toContain('version: "1.0.0"')
    })

    it("should handle baseConfig with type annotation", () => {
      const source = `
const baseConfig: Partial<ExpoConfig> & ConfigBaseProps = {
  name: "TestApp",
}
`
      const differences = [
        {
          path: "slug",
          value: "test-app",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain("baseConfig: Partial<ExpoConfig> & ConfigBaseProps")
      expect(result).toContain('slug: "test-app"')
    })
  })

  describe("real-world scenarios", () => {
    it("should handle complete expo config structure", () => {
      const source = `
const baseConfig = {
  name: "HelloWorld",
  slug: "HelloWorld",
  version: "1.0.0",
}
`
      const differences = [
        {
          path: "scheme",
          value: "helloworld",
        },
        {
          path: "orientation",
          value: "portrait",
        },
        {
          path: "userInterfaceStyle",
          value: "automatic",
        },
        {
          path: "icon",
          value: "./assets/icon.png",
        },
        {
          path: "updates.fallbackToCacheTimeout",
          value: 0,
        },
        {
          path: "android.package",
          value: "com.helloworld",
        },
        {
          path: "ios.bundleIdentifier",
          value: "com.helloworld",
        },
      ]

      const result = transform(source, differences)
      expect(result).toContain('scheme: "helloworld"')
      expect(result).toContain('orientation: "portrait"')
      expect(result).toContain('userInterfaceStyle: "automatic"')
      expect(result).toContain('icon: "./assets/icon.png"')
      expect(result).toContain("updates: {")
      expect(result).toContain("fallbackToCacheTimeout: 0")
      expect(result).toContain('package: "com.helloworld"')
      expect(result).toContain('bundleIdentifier: "com.helloworld"')
    })
  })
})

