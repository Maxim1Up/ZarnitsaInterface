import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  module: {
    rules: [
      {
        test: /\.svg$/,
        type: 'asset/source',
        resourceQuery: /raw/,
      },
    ],
  },
});
