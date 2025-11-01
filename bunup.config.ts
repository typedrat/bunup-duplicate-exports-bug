import { type DefineConfigItem, defineConfig } from "bunup";

const config: DefineConfigItem | DefineConfigItem[] = defineConfig({
  entry: [
    "src/index.ts",
    "src/lib/*.ts",
  ],
  dts: true,
  sourcemap: true,
});

export default config;
