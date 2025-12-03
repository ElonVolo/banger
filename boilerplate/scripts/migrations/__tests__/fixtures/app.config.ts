/**
 * This file imports configuration objects from either the config.dev.js file
 * or the config.prod.js file depending on whether we are in __DEV__ or not.
 *
 * Note that we do not gitignore these files. Unlike on web servers, just because
 * these are not checked into your repo doesn't mean that they are secure.
 * In fact, you're shipping a JavaScript bundle with every
 * config variable in plain text. Anyone who downloads your app can easily
 * extract them.
 *
 * If you doubt this, just bundle your app, and then go look at the bundle and
 * search it for one of your config variable values. You'll find it there.
 *
 * Read more here: https://reactnative.dev/docs/security#storing-sensitive-info
 */
import "ts-node/register" // Add this to import TypeScript files
import { ExpoConfig } from "@expo/config"
import { baseConfig } from "./src/config/expo.base"
import { productionConfig } from "./src/config/expo.prod"
import { developmentConfig } from "./src/config/expo.dev"
import { qaConfig } from "./src/config/expo.qa"
import { demoConfig } from "./src/config/expo.demo"

let ExtraConfig: Partial<ExpoConfig>

if (process.env.APP_ENV === "development") {
  ExtraConfig = developmentConfig
} else if (process.env.APP_ENV === "qa") {
  ExtraConfig = qaConfig
} else if (process.env.APP_ENV === "demo") {
  ExtraConfig = demoConfig
} else {
  ExtraConfig = productionConfig
}

// Merge configs while preserving the EAS project ID
const Config: ExpoConfig = {
  ...baseConfig,
  ...ExtraConfig,
  extra: {
    ...baseConfig.extra,
    ...(ExtraConfig.extra || {}),
    eas: baseConfig.extra?.eas, // Ensure EAS config is always from base config
  },
} as ExpoConfig

export default Config

