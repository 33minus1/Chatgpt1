import { FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSession } from '../lib/session'

type Work = { company: string; title: string; city: string; start: string; end: string; current: boolean; duties: string; achievements: string; leavingReason: string }
type Education = { institution: string; degree: string; field: string; year: string }
type Credential = { title: string; issuer: string; date: string; identifier: string }
type Resume = { summary: string; work: Work[]; education: Education[]; credentials: Credential[] }
const emptyWork = (): Work => ({ company: '', title: '', city: '', start: '', end: '', current: false, duties: '', achievements: '', leavingReason: '' })
const emptyEducation = (): Education => ({ institution: '', degree: '', field: '', year: '' })
const emptyCredential = (): Credential => ({ title: '', issuer: '', date: '', identifier: '' })
const emptyResume = (): Resume => ({ summary: '', work: [], education: [], credentials: [] })
export function ResumePage() {
  const session = getSession()
  const key = 'karzan-resume-draft-' + (session?.phone ?? 'guest')
  const [resume, setResume] = useState<Resume>(emptyResume)
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) { const data = JSON.parse(raw) as Resume; setResume({ summary: data.summary ?? '', work: data.work ?? [], education: data.education ?? [], credentials: data.credentials ?? [] }) } } catch { /* Invalid drafts are ignored. */ }
  }, [key])
  function updateWork(i: number, patch: Partial<Work>) { setResume(v => ({ ...v, work: v.work.map((w, j) => i === j ? { ...w, ...patch } : w) })); setSaved(false) }
  function updateEducation(i: number, patch: Partial<Education>) { setResume(v => ({ ...v, education: v.education.map((w, j) => i === j ? { ...w, ...patch } : w) })); setSaved(false) }
  function updateCredential(i: number, patch: Partial<Credential>) { setResume(v => ({ ...v, credentials: v.credentials.map((w, j) => i === j ? { ...w, ...patch } : w) })); setSaved(false) }
  function submit(e: FormEvent) { e.preventDefault(); localStorage.setItem(key, JSON.stringify(resume)); setSaved(true) }
  if (!session || session.role !== 'seeker') return <main className="page-shell container"><p>برای ثبت رزومه با حساب کارجو وارد شو.</p><Link to="/login?role=seeker">ورود کارجو</Link></main>
  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><h1>رزومه حرفه‌ای</h1><p>سوابق شغلی، تحصیلات و گواهی‌های خود را ثبت کن.</p><Link to="/account/professional">بازگشت به مهارت‌ها</Link></div>
    <form className="account-card simple-form" onSubmit={submit}>
      <p className="form-note">این نسخه پیش‌نویس رزومه را فقط در همین مرورگر ذخیره می‌کند؛ هنوز به حساب آنلاین متصل نیست. اطلاعات حساس یا تصویر مدارک هویتی وارد نکن.</p>
      <label><span>معرفی کوتاه حرفه‌ای (اختیاری)</span><textarea rows={3} maxLength={1000} value={resume.summary} onChange={e => { setResume(v => ({ ...v, summary: e.target.value })); setSaved(false) }} placeholder="درباره تجربه، توانایی‌ها و هدف شغلی خود بنویس." /></label>
      <section><h2>سوابق کاری</h2>{resume.work.map((w,i) => <fieldset key={i}><legend>سابقه {i+1}</legend>
        <label><span>نام شرکت یا محل کار</span><input maxLength={120} value={w.company} onChange={e => updateWork(i,{company:e.target.value})} /></label>
        <label><span>عنوان شغلی</span><input maxLength={100} value={w.title} onChange={e => updateWork(i,{title:e.target.value})} /></label>
        <label><span>شهر محل کار</span><input maxLength={80} value={w.city} onChange={e => updateWork(i,{city:e.target.value})} /></label>
        <label><span>تاریخ شروع (سال و ماه)</span><input placeholder="مثلاً ۱۴۰۲/۰۷" maxLength={12} value={w.start} onChange={e => updateWork(i,{start:e.target.value})} /></label>
        <label><span>تاریخ پایان</span><input disabled={w.current} placeholder="مثلاً ۱۴۰۴/۰۲" maxLength={12} value={w.end} onChange={e => updateWork(i,{end:e.target.value})} /></label>
        <label><input type="checkbox" checked={w.current} onChange={e => updateWork(i,{current:e.target.checked,end:e.target.checked?'':w.end})} /> هنوز در این محل مشغول هستم</label>
        <label><span>وظایف و مسئولیت‌ها</span><textarea rows={3} maxLength={1500} value={w.duties} onChange={e => updateWork(i,{duties:e.target.value})} /></label>
        <label><span>دستاوردها (اختیاری)</span><textarea rows={2} maxLength={1000} value={w.achievements} onChange={e => updateWork(i,{achievements:e.target.value})} /></label>
        <label><span>علت پایان همکاری (اختیاری)</span><input maxLength={250} value={w.leavingReason} onChange={e => updateWork(i,{leavingReason:e.target.value})} /></label>
        <button type="button" className="btn btn-secondary" onClick={() => {setResume(v=>({...v,work:v.work.filter((_,j)=>i!==j)}));setSaved(false)}}>حذف این سابقه</button>
      </fieldset>)}<button type="button" className="btn btn-secondary" onClick={()=>{setResume(v=>({...v,work:[...v.work,emptyWork()]}));setSaved(false)}}>+ افزودن سابقه کاری</button></section>
      <section><h2>تحصیلات</h2>{resume.education.map((ed,i)=><fieldset key={i}><legend>تحصیلات {i+1}</legend>
        <label><span>مقطع تحصیلی</span><input maxLength={80} value={ed.degree} onChange={e=>updateEducation(i,{degree:e.target.value})} /></label>
        <label><span>رشته</span><input maxLength={100} value={ed.field} onChange={e=>updateEducation(i,{field:e.target.value})} /></label>
        <label><span>نام مرکز آموزشی</span><input maxLength={120} value={ed.institution} onChange={e=>updateEducation(i,{institution:e.target.value})} /></label>
        <label><span>سال پایان</span><input maxLength={10} value={ed.year} onChange={e=>updateEducation(i,{year:e.target.value})} /></label>
        <button type="button" className="btn btn-secondary" onClick={()=>{setResume(v=>({...v,education:v.education.filter((_,j)=>i!==j)}));setSaved(false)}}>حذف</button>
      </fieldset>)}<button type="button" className="btn btn-secondary" onClick={()=>{setResume(v=>({...v,education:[...v.education,emptyEducation()]}));setSaved(false)}}>+ افزودن تحصیلات</button></section>
      <section><h2>مدارک و گواهی‌های تخصصی</h2>{resume.credentials.map((c,i)=><fieldset key={i}><legend>گواهی {i+1}</legend>
        <label><span>عنوان مدرک یا گواهی</span><input maxLength={120} value={c.title} onChange={e=>updateCredential(i,{title:e.target.value})} /></label>
        <label><span>مرجع صادرکننده</span><input maxLength={120} value={c.issuer} onChange={e=>updateCredential(i,{issuer:e.target.value})} /></label>
        <label><span>تاریخ صدور</span><input maxLength={20} value={c.date} onChange={e=>updateCredential(i,{date:e.target.value})} /></label>
        <label><span>شناسه گواهی (اختیاری)</span><input maxLength={80} value={c.identifier} onChange={e=>updateCredential(i,{identifier:e.target.value})} /></label>
        <button type="button" className="btn btn-secondary" onClick={()=>{setResume(v=>({...v,credentials:v.credentials.filter((_,j)=>i!==j)}));setSaved(false)}}>حذف</button>
      </fieldset>)}<button type="button" className="btn btn-secondary" onClick={()=>{setResume(v=>({...v,credentials:[...v.credentials,emptyCredential()]}));setSaved(false)}}>+ افزودن گواهی</button><p className="form-note">بارگذاری تصویر یا فایل مدرک در این نسخه فعال نیست.</p></section>
      {saved && <p role="status" className="inline-success">پیش‌نویس رزومه در این مرورگر ذخیره شد.</p>}
      <button className="btn btn-primary">ذخیره پیش‌نویس رزومه</button>
    </form></div></main>
}
