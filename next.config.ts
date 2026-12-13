import type { NextConfig } from 'next'
const config: NextConfig = { reactStrictMode: true, async headers(){return ['/admin','/admin/:path*','/api/admin/:path*'].map(source=>({source,headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'Cache-Control',value:'private, no-store, max-age=0'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'no-referrer'}]}))} }
export default config
