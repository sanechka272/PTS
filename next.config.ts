import type { NextConfig } from 'next'
const config: NextConfig = { reactStrictMode: true, async redirects(){return [{source:'/cases/realtika',destination:'/cases/cyprus-real-estate',permanent:true}]} }
export default config
