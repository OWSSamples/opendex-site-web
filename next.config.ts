import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextIntlConfigPath = './src/i18n/request.ts';
const withNextIntl = createNextIntlPlugin(nextIntlConfigPath);

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {
    resolveAlias: {
      'next-intl/config': nextIntlConfigPath,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.bucket.opendex.dev',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'aceternity.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default withNextIntl(nextConfig);
