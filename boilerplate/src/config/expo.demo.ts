import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"

export const demoConfig: Partial<ExpoConfig> = {
  name: "Phenom RXN (demo)",
  android: {
    ...baseConfig.android,
    package: "earth.phenom.phenomrxn.demo",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "earth.phenom.phenomrxn.demo",
  },
  extra: {
    apiUrl: "https://demo-api.phenom.earth",
  },
}
