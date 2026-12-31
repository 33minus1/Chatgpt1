import { FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend } from '../lib/backend'
import { getSession, type SeekerProfile } from '../lib/session'
import { jobTaxonomy } from '../data/jobTaxonomy'

const skillKey = (profession: string, skill: string) => profession + ' :: ' + skill
const hasSkill = (items: string[], profession: string, skill: string) => items.includes(skillKey(profession, skill)) || items.includes(skill)

const allProfessions = jobTaxonomy.flatMap(domain => domain.groups.flatMap(group => group.professions))

export function ProfessionalProfilePage() {
  const session = getSession()
  const [profile, setProfile] = useState<SeekerProfile | null>(null)
  const [known, setKnown] = useState<string[]>([])
  const [learning, setLearning] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [activeProfession, setActiveProfession] = useState('')
  const [message, setMessage] = useState('')
  useEffect(() => {
    loadSeekerProfile().then(p => {
      if (!p) return
      setProfile(p)
      setKnown(p.knownSkills ?? [])
      setLearning(p.learningSkills ?? [])
    }).catch(() => setMessage('بارگذاری پروفایل انجام نشد.'))
  }, [])
  function toggle(profession: string, skill: string, kind: 'known' | 'learning') {
    const key = skillKey(profession, skill)
    const remove = (items: string[]) => items.filter(x => x !== key && x !== skill)
    setKnown(v => kind === 'known' ? (hasSkill(v, profession, skill) ? remove(v) : [...remove(v), key]) : remove(v))
    setLearning(v => kind === 'learning' ? (hasSkill(v, profession, skill) ? remove(v) : [...remove(v), key]) : remove(v))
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
  const active = selected.find(p => p.name === activeProfession) ?? selected[0]
  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><h1>پروفایل حرفه‌ای</h1><p>مهارت‌های هر شغل را دقیق‌تر ثبت کن.</p><Link to="/account">بازگشت به ثبت‌نام آسان</Link><Link className="btn btn-secondary" to="/account/resume">ثبت رزومه و سوابق کاری</Link></div><form className="account-card simple-form" onSubmit={submit}>
    {selected.length > 1 && <div className="job-selected-tags" aria-label="انتخاب حرفه برای تکمیل مهارت‌ها">{selected.map(p => <button key={p.name} type="button" aria-pressed={active?.name === p.name} onClick={() => setActiveProfession(p.name)}>{p.name}</button>)}</div>}
    {active && [active].map(p => <section key={p.name} className="job-skill-profession"><h2>{p.name}</h2><p className="form-note">مهارت‌های ثبت‌شده: {p.skills.filter(skill => hasSkill(known, p.name, skill) || hasSkill(learning, p.name, skill)).length} از {p.skills.length}</p>{p.skills.length ? p.skills.map(skill => <div className="job-skill-row" key={skill}><strong>{skill}</strong><div><button type="button" aria-pressed={hasSkill(known, p.name, skill)} className={hasSkill(known, p.name, skill) ? 'selected' : ''} onClick={() => toggle(p.name, skill, 'known')}>بلدم</button><button type="button" aria-pressed={hasSkill(learning, p.name, skill)} className={hasSkill(learning, p.name, skill) ? 'selected' : ''} onClick={() => toggle(p.name, skill, 'learning')}>می‌خواهم یاد بگیرم</button></div></div>) : <p className="form-note">مهارت‌های تخصصی این حرفه هنوز در فهرست ثبت نشده‌اند.</p>}</section>)}
    {!selected.length && <p>ابتدا شغل‌های موردنظر را در حساب خود انتخاب کن.</p>}
    <label><span>مهارت‌های دیگر (اختیاری)</span><input value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} placeholder="مهارت‌های خارج از فهرست" /></label>
    {message && <p role="status" className="form-note">{message}</p>}
    <button className="btn btn-primary" disabled={busy}>{busy ? 'در حال ذخیره...' : 'ذخیره پروفایل حرفه‌ای'}</button>
  </form></div></main>
}
