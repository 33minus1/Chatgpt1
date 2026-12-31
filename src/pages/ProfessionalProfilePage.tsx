import { FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend } from '../lib/backend'
import { getSession, type SeekerProfile } from '../lib/session'
import { jobTaxonomy } from '../data/jobTaxonomy'

const allProfessions = jobTaxonomy.flatMap(domain => domain.groups.flatMap(group => group.professions))

export function ProfessionalProfilePage() {
  const session = getSession()
  const [profile, setProfile] = useState<SeekerProfile | null>(null)
  const [known, setKnown] = useState<string[]>([])
  const [learning, setLearning] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => {
    loadSeekerProfile().then(p => {
      if (!p) return
      setProfile(p)
      setKnown(p.knownSkills ?? [])
      setLearning(p.learningSkills ?? [])
    }).catch(() => setMessage('بارگذاری پروفایل انجام نشد.'))
  }, [])
  function toggle(skill: string, kind: 'known' | 'learning') {
    setKnown(v => kind === 'known' ? (v.includes(skill) ? v.filter(x => x !== skill) : [...v, skill]) : v.filter(x => x !== skill))
    setLearning(v => kind === 'learning' ? (v.includes(skill) ? v.filter(x => x !== skill) : [...v, skill]) : v.filter(x => x !== skill))
  }
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!profile) return
    setBusy(true); setMessage('')
    try {
      await saveSeekerProfileBackend({ ...profile, knownSkills: known, learningSkills: learning })
      setMessage('مهارت‌ها ذخیره شدند.')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'ذخیره انجام نشد.')
    } finally { setBusy(false) }
  }
  if (!session || session.role !== 'seeker') return <main className="page-shell container"><p>برای تکمیل پروفایل حرفه‌ای با حساب کارجو وارد شو.</p><Link to="/login?role=seeker">ورود</Link></main>
  if (!profile) return <main className="page-shell container"><p>{message || 'در حال بارگذاری...'}</p><Link to="/account">بازگشت به حساب</Link></main>
  const selected = allProfessions.filter(p => profile.selectedProfessions?.includes(p.name))
  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><h1>پروفایل حرفه‌ای</h1><p>مهارت‌های هر شغل را دقیق‌تر ثبت کن.</p><Link to="/account">بازگشت به ثبت‌نام آسان</Link></div><form className="account-card simple-form" onSubmit={submit}>
    {selected.map(p => <section key={p.name} className="job-skill-profession"><h2>{p.name}</h2>{p.skills.length ? p.skills.map(skill => <div className="job-skill-row" key={skill}><strong>{skill}</strong><div><button type="button" aria-pressed={known.includes(skill)} className={known.includes(skill) ? 'selected' : ''} onClick={() => toggle(skill, 'known')}>بلدم</button><button type="button" aria-pressed={learning.includes(skill)} className={learning.includes(skill) ? 'selected' : ''} onClick={() => toggle(skill, 'learning')}>می‌خواهم یاد بگیرم</button></div></div>) : <p className="form-note">مهارت‌های تخصصی این حرفه هنوز در فهرست ثبت نشده‌اند.</p>}</section>)}
    {!selected.length && <p>ابتدا شغل‌های موردنظر را در حساب خود انتخاب کن.</p>}
    <label><span>مهارت‌های دیگر (اختیاری)</span><input value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} placeholder="مهارت‌های خارج از فهرست" /></label>
    {message && <p role="status" className="form-note">{message}</p>}
    <button className="btn btn-primary" disabled={busy}>{busy ? 'در حال ذخیره...' : 'ذخیره پروفایل حرفه‌ای'}</button>
  </form></div></main>
}
