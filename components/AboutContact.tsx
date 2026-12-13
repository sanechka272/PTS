import ArrowIcon from '@/components/ArrowIcon'
import {contactChannels} from '@/lib/contacts'

function ChannelIcon({channel}:{channel:'telegram'|'instagram'}){
 return channel==='telegram'?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M21 3 3 10l6 2.5 2.5 6.5 3-4L19 19 21 3Z"/><path d="m9 12.5 9-6.5M11.5 19l1.5-6"/></svg>:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>
}

export default function AboutContact(){
 return <section className="pa-contact" id="contact" aria-labelledby="pa-contact-title">
  <div className="pa-contact-inner">
   <div className="pa-contact-copy">
    <p className="pa-contact-kicker">PTS COOPERATION / CONTACTS</p>
    <h2 id="pa-contact-title">ЗРОБІМО<br/>НАСТУПНИЙ<br/>КРОК<span>.</span></h2>
    <p className="pa-contact-description">Маєте проєкт або хочете обговорити співпрацю? Напишіть нам у зручному для вас каналі.</p>
   </div>
   <div className="pa-contact-channels">
    <h3>Контакти</h3>
    {contactChannels.map((c,i)=><a key={c.id} className="pa-contact-channel" href={c.url} target="_blank" rel="noopener noreferrer" aria-label={c.label+' '+c.handle+' — відкрити в новій вкладці'}>
     <span className="pa-contact-index" aria-hidden="true">0{i+1}</span>
     <span className="pa-contact-icon"><ChannelIcon channel={c.id}/></span>
     <span className="pa-contact-channel-text"><strong>{c.label}</strong><span>@{c.handle}</span></span>
     <span className="pa-contact-arrow"><ArrowIcon/></span>
    </a>)}
   </div>
  </div>
  <div className="pa-contact-bottom"><span>PERFORMANCE TRAFFIC SOLUTIONS</span><span>MAKE YOUR NEXT MOVE.</span></div>
 </section>
}
