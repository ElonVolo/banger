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
  icon: "./assets/icon.png",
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
    // This privacyManifests is to get you started.
    // See Expo's guide on apple privacy manifests here:
    // https://docs.expo.dev/guides/apple-privacy/
    // You may need to add more privacy manifests depending on your app's usage of APIs.
    // More details and a list of "required reason" APIs can be found in the Apple Developer Documentation.
    // https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
    privacyManifests: {
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryUserDefaults",
          NSPrivacyAccessedAPITypeReasons: ["CA92.1"], // CA92.1 = "Access info from same app, per documentation"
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
    require("../../plugins/withSplashScreen").withSplashScreen,
  ],
  experiments: {
    tsconfigPaths: true,
    typedRoutes: true,
  },
  extra: {
    router: {
      origin: false,
    },
    eas: {
      projectId: "b69306f9-c127-4219-a925-ef11850ee46b",
    },
  },
  // owner: "helloworld", // Expo account/organization that owns this project. If not set, defaults to the logged-in user's username.
  ignite: {
    version: "10.1.9",
  },
  // This feature is particularly useful in development mode, but
  // can be used in production as well if you prefer.
  persistNavigation: "dev",

  /**
   * Only enable if we're catching errors in the right environment
   */
  catchErrors: "always",

  /**
   * This is a list of all the route names that will exit the app if the back button
   * is pressed while in that screen. Only affects Android.
   */
  exitRoutes: ["Welcome"],
}

export { baseConfig }
