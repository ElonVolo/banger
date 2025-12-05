import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"
export const productionConfig: Partial<ExpoConfig> = {
  name: "HelloWorld",
  android: {
    ...baseConfig.android,
    package: "com.helloworld",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "com.helloworld",
  },
  extra: {
    apiUrl: "https://api.helloworld.com",
  },
}
