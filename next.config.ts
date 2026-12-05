import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  headers() {
    return [
      {
        source: "/haven.vcf",
        headers: [
          { key: "Content-Type", value: "text/vcard; charset=utf-8" },
          { key: "Content-Disposition", value: 'attachment; filename="Haven-Sandsend.vcf"' },
        ],
      },
    ];
  },
};

export default nextConfig;
