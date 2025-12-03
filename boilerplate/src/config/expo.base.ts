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
  name: "PhenomRxn",
  slug: "PhenomRxn",
  scheme: "phenom-rxn",
  android: {
    icon: "./assets/images/app-icon-android-legacy.png",
    package: "earth.phenom.phenomrxn",
    adaptiveIcon: {
      foregroundImage: "./assets/images/app-icon-android-adaptive-foreground.png",
      backgroundImage: "./assets/images/app-icon-android-adaptive-background.png",
    },
    allowBackup: false,
  },
  ios: {
    icon: "./assets/images/app-icon-ios.png",
    supportsTablet: true,
    bundleIdentifier: "earth.phenom.phenomrxn",
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      UIFileSharingEnabled: true,
      LSSupportsOpeningDocumentsInPlace: true,
      NSLocationWhenInUseUsageDescription:
        "This app needs access to location to record sensor data during sightings.",
      NSLocationAlwaysAndWhenInUseUsageDescription:
        "This app needs access to location to record sensor data during sightings.",
    },
    entitlements: {
      "com.apple.developer.networking.wifi-info": true,
    },
    usesIcloudStorage: true,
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
    "expo-router",
    [
      "react-native-vision-camera",
      {
        cameraPermission: "Allow $(PRODUCT_NAME) to access your camera",
        enableMicrophonePermission: true,
        microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone",
      },
    ],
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
  web: {
    favicon: "./assets/images/app-icon-web-favicon.png",
    bundler: "metro",
  },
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
  owner: "thephenomapp",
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
