const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'off'
    },
    ignores: [
      "app/generated/prisma/wasm.js",
      // or to ignore all generated prisma files:
      // "app/generated/prisma/**"
    ]
  }
];
