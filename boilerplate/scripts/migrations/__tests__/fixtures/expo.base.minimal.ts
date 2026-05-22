import { ExpoConfig } from "@expo/config"

export interface ConfigBaseProps {
  persistNavigation: "always" | "dev" | "prod" | "never"
  catchErrors: "always" | "dev" | "prod" | "never"
  exitRoutes: string[]
  ignite: {
    version: string
  }
}

const baseConfig: Partial<ExpoConfig> & ConfigBaseProps = {
  name: "HelloWorld",
  slug: "HelloWorld",
}

export { baseConfig }

