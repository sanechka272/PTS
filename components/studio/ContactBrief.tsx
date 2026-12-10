'use client'
import {useState,type FormEvent} from 'react'
export default function ContactBrief(){
 const [brief,setBrief]=useState(''),[copied,setCopied]=useState(false)
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);setBrief('Ім’я: '+f.get('name')+'\nКонтакт: '+f.get('contact')+'\nЗавдання: '+f.get('task'));setCopied(false)}
 return <div id="contact" className="studio-contact" data-studio-reveal><div><p className="studio-kicker">ПЕРШИЙ ХІД</p><h2>Обговоримо ваш проєкт<span>.</span></h2><p>Підготуйте короткий бриф, щоб описати завдання для агенції.</p><p className="studio-note">Канал надсилання ще не підключений. Форма формує бриф локально; дані не передаються на сервер.</p></div><form onSubmit={submit}><label>Ваше ім’я<input name="name" required autoComplete="name"/></label><label>Телефон або email<input name="contact" required/></label><label>Що потрібно зробити?<textarea name="task" rows={4} required/></label><button className="studio-button" type="submit">Підготувати бриф ↗</button>{brief&&<><textarea aria-label="Готовий бриф" readOnly value={brief} rows={5}/><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(brief);setCopied(true)}catch{setCopied(false)}}}>{copied?'Скопійовано':'Копіювати бриф'}</button></>}</form></div>
}
