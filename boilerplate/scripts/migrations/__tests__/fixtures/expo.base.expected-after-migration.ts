import { ExpoConfig } from "@expo/config"

export interface ConfigBaseProps {
  persistNavigation: "always" | "dev" | "prod" | "never"
  catchErrors: "always" | "dev" | "prod" | "never"
  exitRoutes: string[]
  ignite: {
    version: string
  }
}

export type PersistNavigationConfig = ConfigBaseProps["persistNavigation"]

const baseConfig: Partial<ExpoConfig> & ConfigBaseProps = {
  name: "HelloWorld",
  slug: "HelloWorld",
  scheme: "helloworld",
  version: "1.0.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  icon: "./assets/images/app-icon-all.png",
  updates: {
    fallbackToCacheTimeout: 0,
  },
  newArchEnabled: true,
  jsEngine: "hermes",
  assetBundlePatterns: ["**/*"],
  android: {
    icon: "./assets/images/app-icon-android-legacy.png",
    package: "com.helloworld",
    adaptiveIcon: {
      foregroundImage: "./assets/images/app-icon-android-adaptive-foreground.png",
      backgroundImage: "./assets/images/app-icon-android-adaptive-background.png",
    },
    allowBackup: false,
    edgeToEdgeEnabled: true,
  },
  ios: {
    icon: "./assets/images/app-icon-ios.png",
    supportsTablet: true,
    bundleIdentifier: "com.helloworld",
    privacyManifests: {
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryUserDefaults",
          NSPrivacyAccessedAPITypeReasons: ["CA92.1"],
        },
      ],
    },
  },
  web: {
    favicon: "./assets/images/app-icon-web-favicon.png",
    bundler: "metro",
  },
  plugins: [
    "expo-localization",
    "expo-font",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/app-icon-android-adaptive-foreground.png",
        imageWidth: 300,
        resizeMode: "contain",
        backgroundColor: "#191015",
      },
    ],
    [
      "react-native-edge-to-edge",
      {
        android: {
          parentTheme: "Light",
          enforceNavigationBarContrast: false,
        },
      },
    ],
    "expo-build-properties",
    "expo-router",
    [
      "expo-media-library",
      {
        photosPermission: "Allow $(PRODUCT_NAME) to access your photos.",
        savePhotosPermission: "Allow $(PRODUCT_NAME) to save photos.",
        isAccessMediaLocationEnabled: true,
      },
    ],
  ],
  experiments: {
    tsconfigPaths: true,
    typedRoutes: true,
  },
  extra: {
    router: {
      origin: false,
    },
  },
  ignite: {
    version: "10.1.9",
  },
  persistNavigation: "dev",
  catchErrors: "always",
  exitRoutes: ["Welcome"],
}

export { baseConfig }

