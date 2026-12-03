import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'
import { consola } from 'consola'
import type { NextConfig } from 'next'
import { isWorkerd } from 'std-env'

if (isWorkerd) {
  consola.withTag('nextConfig').log('Initializing OpenNext for Cloudflare Workers')
  void initOpenNextCloudflareForDev()
}

const nextConfig: NextConfig = {
  cleanDistDir: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
    unoptimized: true,
  },
  output: 'standalone',
  turbopack: undefined,
}

export default nextConfig
