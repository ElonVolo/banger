import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const developmentConfig: Partial<ExpoConfig> = {
  name: "Phenom RXN (dev)",
  android: {
    ...baseConfig.android,
    package: "earth.phenom.phenomrxn.dev",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "earth.phenom.phenomrxn.dev",
  },
  extra: {
    apiUrl: "https://dev-api.phenom.earth",
  },
}
