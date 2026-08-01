# JSON to TypeScript generator

Turn JSON samples into TypeScript interfaces with a small, dependency-free generator.

## Use

```powershell
npm install
npm run build
node dist/cli.js example.json types.ts --name ApiResponse
```

Or pipe JSON directly:

```powershell
Get-Content example.json -Raw | node dist/cli.js --name User
```

It supports nested objects, arrays, heterogeneous arrays (as unions), quoted invalid property names, nulls, and root-level primitive JSON values.
