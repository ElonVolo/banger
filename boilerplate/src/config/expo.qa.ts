import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const qaConfig: Partial<ExpoConfig> = {
  name: "Phenom RXN (qa)",
  android: {
    ...baseConfig.android,
    package: "earth.phenom.phenomrxn.qa",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "earth.phenom.phenomrxn.qa",
  },
  extra: {
    apiUrl: "https://qa-api.phenom.earth",
  },
}
