const basePath = process.env.NEXT_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态导出仅用于生产构建；dev 下 Next 14 的 output: export 对动态路由的 generateStaticParams 检查有 bug
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
}
export default nextConfig
