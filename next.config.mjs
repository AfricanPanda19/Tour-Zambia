/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Destinations renamed when the waterfalls became their own entries
      { source: "/destinations/livingstone-victoria-falls", destination: "/destinations/livingstone", permanent: true },
      { source: "/destinations/kasama-northern-waterfalls", destination: "/destinations/kasama", permanent: true },
    ];
  },
};
export default nextConfig;
