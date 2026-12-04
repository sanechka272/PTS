import type {Metadata} from 'next'
import FrameSequence from '@/components/motion/FrameSequence'
import ProjectRows from '@/components/ProjectRows'
import {projects} from '@/lib/projects'
export const metadata:Metadata={title:'Наші сайти'}
export default function Sites(){return <><FrameSequence frames={90} mobileFrames={60} path="/frames/flag-wave/" poster="/frames/flag-wave/0001.webp" end="+=150%" className="sub-hero sites-hero"><p className="eyebrow">НАШІ САЙТИ</p><h1>ПРОЄКТИ,<br/>ЯКІ КОНВЕРТУЮТЬ<span className="dot">.</span></h1><p>САЙТИ, ЛЕНДИНГИ ТА E-COMMERCE<br/>ДЛЯ РІЗНИХ НІШ.</p></FrameSequence><ProjectRows projects={projects.map(p=>({...p,description:p.slug==='reset-clinic'?'Медична клініка':p.slug==='the-camp'?'Міжнародний табір':p.description}))} mode="sites"/></>}
