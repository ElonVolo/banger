import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const demoConfig: Partial<ExpoConfig> = {
  name: "HelloWorld (demo)",
  android: {
    ...baseConfig.android,
    package: "com.helloworld.demo",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "com.helloworld.demo",
  },
  extra: {
    apiUrl: "https://demo-api.helloworld.com",
  },
}
