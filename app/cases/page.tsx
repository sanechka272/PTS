import type {Metadata} from 'next'
import FrameSequence from '@/components/motion/FrameSequence'
import ProjectRows from '@/components/ProjectRows'
import {projects} from '@/lib/projects'
export const metadata:Metadata={title:'Кейси'}
export default function Cases(){return <><FrameSequence frames={90} mobileFrames={60} path="/frames/cases-pawn/" poster="/frames/cases-pawn/0001.webp" end="+=150%" className="sub-hero"><p className="eyebrow">PERFORMANCE<br/>КЕЙСИ</p><h1>КЕЙСИ<span className="dot">.</span></h1><p>РЕЗУЛЬТАТИ, ЩО РОЗВИВАЮТЬ БРЕНДИ<br/>В УКРАЇНІ ТА ЗА КОРДОНОМ.</p></FrameSequence><ProjectRows projects={projects} mode="cases"/></>}
