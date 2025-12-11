/** @type {import('next').NextConfig} */
const nextConfig = {
  // Para Next.js 16+, usa esta sintaxis alternativa
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },
  
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  
  // Añade esta línea para desactivar ESLint en builds
  experimental: {
    esmExternals: true,
  }
}

export default nextConfig
