import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend, signOutBackend } from '../lib/backend'
import { assertAccountNotDeleted } from '../lib/deletedAccount'
import { clearSession, getSession, getSeekerProfile, type SeekerProfile } from '../lib/session'
import { cleanShortText } from '../lib/validation'
import { jobTaxonomy } from '../data/jobTaxonomy'

export function AccountPage() {
  const navigate = useNavigate()
  const session = getSession()
  const [profile, setProfile] = useState<SeekerProfile>({ fullName: '', phone: session?.phone ?? '', city: 'سقز', experience: '', skills: '' })
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [search, setSearch] = useState('')
  const [domain, setDomain] = useState('')
  const [group, setGroup] = useState('')
  const [profession, setProfession] = useState('')
  const [experience, setExperience] = useState('')
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([])
  const [professionExperience, setProfessionExperience] = useState<Record<string,string>>({})
  const allJobs = jobTaxonomy.flatMap(d => d.groups.flatMap(g => g.professions.map(p => ({ name: p.name, domain: d.name, group: g.name }))))
  const matches = search.trim() ? allJobs.filter(p => (p.name + ' ' + p.group + ' ' + p.domain).includes(search.trim())).slice(0, 12) : []
  const currentDomain = jobTaxonomy.find(d => d.name === domain)
  const currentGroup = currentDomain?.groups.find(g => g.name === group)
  function chooseJob(name: string) {
    const found = allJobs.find(p => p.name === name)
    if (!found) return
    setProfession(name); setDomain(found.domain); setGroup(found.group)
    setExperience(professionExperience[name] ?? '')
    setSearch('')
  }
  function addJob() {
    if (!profession || !experience) return setError('شغل و سابقه آن را مشخص کن.')
    setSelectedProfessions(v => v.includes(profession) ? v : [...v, profession])
    setProfessionExperience(v => ({ ...v, [profession]: experience }))
    setProfession(''); setExperience(''); setSearch(''); setError('')
  }
  function removeJob(name: string) {
    setSelectedProfessions(v => v.filter(x => x !== name))
    setProfessionExperience(v => { const next = { ...v }; delete next[name]; return next })
  }

  useEffect(() => {
    assertAccountNotDeleted()
      .then(() => loadSeekerProfile())
      .then((p) => { if (p) { const local = getSeekerProfile(); setProfile({ ...p, skills: local?.skills ?? p.skills, city: p.city || 'سقز' }); setSelectedProfessions(local?.selectedProfessions ?? p.selectedProfessions ?? []); setProfessionExperience(p.professionExperience ?? local?.professionExperience ?? {}) } })
      .catch((err) => setError(err instanceof Error ? err.message : 'بارگذاری حساب انجام نشد.'))
      .finally(() => setLoading(false))
  }, [])

  if (!session) return <main className="page-shell container"><div className="empty-state"><h1>هنوز وارد نشده‌ای</h1><p>برای نگهداری اطلاعات و پیگیری درخواست‌ها وارد حساب شو.</p><Link className="btn btn-primary" to="/login">ورود با شماره موبایل</Link></div></main>
  if (session.role === 'employer') return <main className="page-shell container"><div className="empty-state"><h1>با حساب کارفرما وارد شده‌ای</h1><p>برای مدیریت شرکت و آگهی‌ها وارد بخش کارفرما شو.</p><Link className="btn btn-primary" to="/employer">رفتن به بخش کارفرما</Link></div></main>

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('')
    const fullName = cleanShortText(profile.fullName, 80)
    if (fullName.length < 2) return setError('نام و نام خانوادگی را کامل‌تر وارد کن.')
    
    if (selectedProfessions.length === 0) return setError('حداقل یک شغل انتخاب کن.')
    if (profession && experience) return setError('ابتدا شغل انتخاب‌شده را به فهرست اضافه کن.')
    if (selectedProfessions.some(name => !professionExperience[name])) return setError('سابقه کار هر شغل انتخاب‌شده را مشخص کن.')
    setBusy(true)
    try {
      await assertAccountNotDeleted()
      await saveSeekerProfileBackend({ ...profile, fullName, city: 'سقز', professionExperience: Object.fromEntries(selectedProfessions.map(name => [name, professionExperience[name]])), selectedProfessions, phone: session!.phone })
      setProfile((prev) => ({ ...prev, fullName })); setSaved(true); window.setTimeout(() => setSaved(false), 2200)
    } catch (err) { setError(err instanceof Error ? err.message : 'ذخیره اطلاعات انجام نشد.') }
    finally { setBusy(false) }
  }

  async function logout() { try { await signOutBackend() } finally { clearSession(); navigate('/') } }

  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><div><span className="status-badge">کارجو</span><h1>حساب من</h1><p>اطلاعاتی که کارفرما هنگام درخواست می‌بیند.</p></div></div>{loading ? <div className="empty-state"><p>در حال بارگذاری اطلاعات...</p></div> : <form className="account-card simple-form" onSubmit={submit}><label><span>نام و نام خانوادگی</span><input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} /></label><label><span>شماره موبایل</span><input dir="ltr" value={session.phone} disabled /></label><p className="form-note">محدوده فعالیت: سقز</p><section aria-label="انتخاب شغل و سابقه کار" className="job-picker">
<div className="job-picker-heading"><h2>شغل‌های من</h2><p>شغلی که بلدی یا می‌خواهی انجام بدهی را انتخاب کن و سابقه‌ات را مشخص کن.</p></div>
{selectedProfessions.length > 0 && <div className="job-picker-selected"><h3>شغل‌های ثبت‌شده ({selectedProfessions.length})</h3>{selectedProfessions.map(name => <div className="job-picker-entry" key={name}><div><strong>{name}</strong><span>{professionExperience[name] || 'سابقه مشخص نشده'}</span></div><button type="button" onClick={() => chooseJob(name)}>ویرایش</button><button type="button" onClick={() => removeJob(name)} aria-label={'حذف ' + name}>حذف</button></div>)}</div>}
<div className="job-picker-add"><h3>{profession ? 'ثبت سابقه شغل انتخاب‌شده' : 'افزودن شغل'}</h3>
<label><span>جستجوی نام شغل</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="مثلاً خیاط، راننده، فروشنده..." /></label>
{matches.length > 0 && <div className="job-picker-results">{matches.map((p,i) => <button key={p.domain + p.group + p.name + i} type="button" onClick={() => chooseJob(p.name)}><strong>{p.name}</strong><small>{p.group}</small></button>)}</div>}
<details className="job-picker-browse"><summary>یا انتخاب از دسته‌بندی شغل‌ها</summary><div className="job-picker-fields"><label><span>حوزه کاری</span><select value={domain} onChange={e => {setDomain(e.target.value);setGroup('');setProfession('');setExperience('')}}><option value="">انتخاب حوزه</option>{jobTaxonomy.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}</select></label><label><span>گروه شغلی</span><select value={group} disabled={!domain} onChange={e => {setGroup(e.target.value);setProfession('');setExperience('')}}><option value="">انتخاب گروه</option>{currentDomain?.groups.map(g => <option key={g.name} value={g.name}>{g.name}</option>)}</select></label><label><span>حرفه</span><select value={profession} disabled={!group} onChange={e => {setProfession(e.target.value);setExperience(professionExperience[e.target.value] ?? '')}}><option value="">انتخاب شغل</option>{currentGroup?.professions.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}</select></label></div></details>
{profession && <div className="job-picker-confirm"><p>شغل انتخاب‌شده: <strong>{profession}</strong></p><label><span>سابقه کار در این شغل</span><select value={experience} onChange={e => setExperience(e.target.value)}><option value="">انتخاب سابقه</option><option>بدون سابقه</option><option>کمتر از ۱ سال</option><option>۱ تا ۳ سال</option><option>بیشتر از ۳ سال</option></select></label><button className="btn btn-secondary" type="button" disabled={!experience} onClick={addJob}>{selectedProfessions.includes(profession) ? 'به‌روزرسانی سابقه' : '+ افزودن به شغل‌های من'}</button></div>}
</div>
</section>{saved && <div className="inline-success">✓ اطلاعات ذخیره شد</div>}{error && <p className="field-error">{error}</p>}<button disabled={busy} className="btn btn-primary">{busy ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</button></form>}<div className="account-professional-link"><p>برای ثبت اطلاعات تکمیلی، می‌توانی بعداً پروفایل حرفه‌ای را تکمیل کنی.</p><Link to="/account/professional">رفتن به پروفایل حرفه‌ای ←</Link></div><button className="btn btn-secondary logout-btn" onClick={logout}>خروج از حساب</button></div></main>
}
