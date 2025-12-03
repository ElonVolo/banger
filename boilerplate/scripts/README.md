# Migration Scripts

## migrate-config.js

Automatically syncs configuration changes from `app.json` and `app.config.ts` to `src/config/expo.base.ts`.

### Purpose

When Ignite updates add new configuration values to `app.json`, this script:
1. Detects new/changed values in `app.json` or the merged config from `app.config.ts`
2. Compares with `expo.base.ts` to find missing properties
3. Uses jscodeshift to automatically add them to `expo.base.ts` while preserving structure

### Usage

Run manually:
```bash
npm run migrate-config
```

Or integrate into your build process by adding it to scripts that run before builds.

### When to Run

- **After updating Ignite boilerplate** - When you pull in new Ignite changes that add config to `app.json`
- **After pulling changes that modify `app.json`** - When team members add new config values
- **Before committing config changes** - To keep `expo.base.ts` in sync
- **As part of your pre-commit hook (optional)** - Automatically sync before commits

**Note:** This script modifies source files, so it's recommended to run it manually or in a pre-commit hook rather than on every build.

### How It Works

1. Reads `app.json` and evaluates `app.config.ts` to get the final merged config
2. Parses `expo.base.ts` to get current base config
3. Compares and finds differences (ignores project-specific fields)
4. Uses jscodeshift transform to add/update properties in `expo.base.ts`

### Ignored Fields

The following fields are ignored (not migrated):
- `extra.ignite.version` - Set by Ignite during project creation
- `extra.eas.projectId` - Set by EAS init
- `owner` - Defaults to logged-in user
- `ignite`, `persistNavigation`, `catchErrors`, `exitRoutes` - Custom config props

