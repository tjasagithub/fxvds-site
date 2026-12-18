import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      { source: '/plans-pricing', destination: '/en#plans', permanent: true },
      { source: '/en/plans-pricing', destination: '/en#plans', permanent: true },
      { source: '/de/plans-pricing', destination: '/de#plans', permanent: true },
      { source: '/impressum', destination: '/de/legal#imprint', permanent: true },
      { source: '/de/impressum', destination: '/de/legal#imprint', permanent: true },
      { source: '/en/impressum', destination: '/en/legal#imprint', permanent: true },
    ];
  },
};

export default nextConfig;
