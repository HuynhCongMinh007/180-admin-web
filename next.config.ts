import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
  logging: {
    serverFunctions: false,
  },
}

export default nextConfig
