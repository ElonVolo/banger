import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./expo.base"
export const productionConfig: Partial<ExpoConfig> = {
  name: "Phenom RXN",
  android: {
    ...baseConfig.android,
    package: "earth.phenom.phenomrxn",
  },
  ios: {
    ...baseConfig.ios,
    bundleIdentifier: "earth.phenom.phenomrxn",
  },
  extra: {
    apiUrl: "https://api.phenom.earth",
  },
}
