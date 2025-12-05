import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const qaConfig: Partial<ExpoConfig> = {
  name: "HelloWorld (qa)",
  android: {
    ...baseConfig.android,
    package: "com.helloworld.qa",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "com.helloworld.qa",
  },
  extra: {
    apiUrl: "https://qa-api.helloworld.earth",
  },
}
