import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const developmentConfig: Partial<ExpoConfig> = {
  name: "HelloWorld (dev)",
  android: {
    ...baseConfig.android,
    package: "com.helloworld.dev",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "com.helloworld.dev",
  },
  extra: {
    apiUrl: "https://dev-api.hellworld.com",
  },
}
