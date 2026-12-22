import type { NextConfig } from "next";

// Cache navigateur :
// - /js et /css sont appelés avec ?v=<version du déploiement> : on peut les garder un an sans risque.
// - /assets (images, polices) : un jour, puis mise à jour en arrière-plan.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      { source: "/js/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/css/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
