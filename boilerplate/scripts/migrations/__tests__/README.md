# Sample Files for sync-expo-base.js Migration Script

This directory contains sample input and expected output files for the `sync-expo-base.js` jscodeshift transform.

## Note on Tests

**Tests are located in the root test directory** (`/test/vanilla/sync-expo-base.test.js`) because the boilerplate doesn't contain `node_modules`. The tests can be run from the root directory:

```bash
npm test -- sync-expo-base.test.js
```

## Sample Files

The `fixtures/` directory contains:

- `expo.base.input.ts` - Example input expo.base.ts file (before migration)
- `expo.base.minimal.ts` - Minimal example for testing edge cases
- `expo.base.expected-after-migration.ts` - Expected output after migration
- `app.json` - Sample app.json configuration
- `app.config.ts` - Sample app.config.ts file

These files can be used as reference or for integration testing.

## Test Coverage

The tests (in the root test directory) cover:

1. **Basic Property Addition** - Adding simple string, number, and boolean properties
2. **Nested Property Addition** - Adding properties to existing nested objects, creating nested objects
3. **Property Updates** - Updating existing top-level and nested properties
4. **Array Handling** - Adding array properties, handling plugin arrays with config objects
5. **Object Handling** - Adding complex object properties, handling null values
6. **Multiple Differences** - Processing multiple property additions at once
7. **Edge Cases** - Empty differences, empty baseConfig, preserving structure and comments
8. **Real-world Scenarios** - Complete Expo config structure with all common properties

