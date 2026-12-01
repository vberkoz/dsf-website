import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: ["cdk/**", "out/**", ".next/**"],
  },
];

export default eslintConfig;
