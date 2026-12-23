import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  devIndicators: false,
  experimental: { inlineCss: true },
  images: {
    loader: 'custom',
    loaderFile: './image-loader.ts',
    deviceSizes: [320, 480, 560],
    imageSizes: [80, 160],
  },
};
export default config;
