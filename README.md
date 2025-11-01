# bunup duplicate exports bug reproduction

This repository demonstrates a bug in bunup v0.15.13 where duplicate export statements are generated in output files.

## Bug Description

bunup generates duplicate `export` statements in all output files, causing "Multiple exports with the same name" errors when the generated code is consumed by other bundlers like `bun build --compile`.

## Reproduction Steps

1. Install dependencies:
```bash
bun install
```

2. Build with bunup:
```bash
bunx bunup
```

3. Observe duplicate exports in `dist/lib/types.js`:
```javascript
export {
  myString,
  myNumber,
  myFunction
};

export { myString, myNumber, myFunction };  // ❌ DUPLICATE
```

4. Try to use the output with bun's bundler:
```bash
# Create a test consumer file
echo 'import { myString } from "./dist/lib/types.js"; console.log(myString);' > test.ts

# Try to compile it
bun build test.ts --compile --outfile test-binary
```

5. See the error:
```
error: Multiple exports with the same name "myString"
    at dist/lib/types.js:13:10
```

## Environment

- bunup: 0.15.13
- bun: 1.3.1
- Node.js: v22.20.0

## Expected vs Actual

**Expected:** Each export should appear once
**Actual:** Each export appears twice in the generated output

## Impact

This makes bunup output incompatible with `bun build --compile` and potentially other bundlers that validate export uniqueness.
