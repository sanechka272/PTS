import type {Metadata} from 'next'
import AdminCenter from '@/components/admin/AdminCenter'
import './admin.css'
export const metadata:Metadata={title:'SEO Command Center',robots:{index:false,follow:false,nocache:true}}
export default function AdminPage(){return <AdminCenter/>}
