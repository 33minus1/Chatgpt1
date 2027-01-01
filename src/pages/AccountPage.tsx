import { FormEvent, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend, signOutBackend } from '../lib/backend'
import { assertAccountNotDeleted } from '../lib/deletedAccount'
import { clearSession, getSession, type SeekerProfile } from '../lib/session'
import { cleanShortText } from '../lib/validation'
import { jobTaxonomy } from '../data/jobTaxonomy'

const allJobs = jobTaxonomy.flatMap(d => d.groups.flatMap(g => g.professions.map(p => ({ name: p.name, domain: d.name, group: g.name }))))
const domainIcons: Record<string, string> = { 'تولید و صنعت': '🏭', 'فروش و بازرگانی': '🛍️', 'ساختمان و عمران': '🏗️', 'تعمیرات و خدمات فنی': '🛠️', 'حمل‌ونقل و لجستیک': '🚚', 'رستوران و صنایع غذایی': '🍽️', 'آموزش': '📚', 'سلامت و درمان': '🏥', 'کشاورزی': '🌱', 'فناوری اطلاعات': '💻', 'خدمات': '🤝' }
const jobIcon = (name: string) => domainIcons[allJobs.find(p => p.name === name)?.domain ?? ''] ?? '💼'
const durations = ['بدون سابقه', 'کمتر از ۱ سال', '۱ تا ۳ سال', 'بیشتر از ۳ سال']
const emptyProfile = (phone: string): SeekerProfile => ({ fullName: '', phone, city: 'سقز', experience: '', skills: '', selectedProfessions: [], professionExperience: {}, professionAbility: {} })

export function AccountPage() {
  const navigate = useNavigate()
  const session = getSession()
  const [profile, setProfile] = useState<SeekerProfile>(() => emptyProfile(session?.phone ?? ''))
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [domain, setDomain] = useState('')
  const [group, setGroup] = useState('')
  const [completed, setCompleted] = useState(false)
  const [editingJob, setEditingJob] = useState<string | null>(null)
  const dialogRef = useRef<HTMLElement | null>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let active = true
    assertAccountNotDeleted().then(() => loadSeekerProfile()).then(p => {
      if (!active) return
      if (p) {
        setProfile({ ...emptyProfile(session?.phone ?? ''), ...p, city: 'سقز' })
        setCompleted(Boolean(p.fullName && p.selectedProfessions?.length && p.selectedProfessions.every(n => p.professionAbility?.[n] && (p.professionAbility[n] === 'learning' || p.professionExperience?.[n]))))
      }
    }).catch(e => { if (active) setError(e instanceof Error ? e.message : 'بارگذاری حساب انجام نشد.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [session?.phone])

  useEffect(() => {
    if (!editingJob) return
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setEditingJob(null) }
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 0)
    document.addEventListener('keydown', handleKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.clearTimeout(focusTimer); document.removeEventListener('keydown', handleKey); document.body.style.overflow = previous; returnFocusRef.current?.focus() }
  }, [editingJob])

  if (!session) return <main className="page-shell container"><div className="empty-state"><h1>ابتدا وارد شو</h1><Link className="btn btn-primary" to="/login?role=seeker">ورود با موبایل</Link></div></main>
  if (session.role !== 'seeker') return <main className="page-shell container"><Link to="/employer">ورود به حساب کارفرما</Link></main>

  const selected = profile.selectedProfessions ?? []
  const ability = profile.professionAbility ?? {}
  const experience = profile.professionExperience ?? {}
  const matches = search.trim() ? allJobs.filter(p => (p.name + ' ' + p.group + ' ' + p.domain).includes(search.trim())).slice(0, 12) : []
  const currentDomain = jobTaxonomy.find(d => d.name === domain)
  const currentGroup = currentDomain?.groups.find(g => g.name === group)
  const valid = profile.fullName.trim().length >= 2 && selected.length > 0 && selected.every(n => ability[n] === 'learning' || (ability[n] === 'known' && Boolean(experience[n])))

  function addJob(name: string) {
    if (!allJobs.some(p => p.name === name)) return
    setProfile(p => ({ ...p, selectedProfessions: (p.selectedProfessions ?? []).includes(name) ? p.selectedProfessions : [...(p.selectedProfessions ?? []), name] }))
    setSearch(''); setError(''); setSaved(false); setEditingJob(name)
  }
  function removeJob(name: string) {
    setProfile(p => {
      const nextAbility = { ...p.professionAbility }; delete nextAbility[name]
      const nextExperience = { ...p.professionExperience }; delete nextExperience[name]
      return { ...p, selectedProfessions: (p.selectedProfessions ?? []).filter(n => n !== name), professionAbility: nextAbility, professionExperience: nextExperience }
    })
    setSaved(false)
  }
  function changeAbility(name: string, value: 'known' | 'learning') {
    setProfile(p => {
      const nextExperience = { ...p.professionExperience }
      if (value === 'learning') delete nextExperience[name]
      return { ...p, professionAbility: { ...p.professionAbility, [name]: value }, professionExperience: nextExperience }
    })
    setSaved(false)
  }
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('')
    if (!valid) return setError('نام، حداقل یک شغل و وضعیت هر شغل را کامل کن.')
    setBusy(true)
    try {
      await assertAccountNotDeleted()
      const fullName = cleanShortText(profile.fullName, 80)
      await saveSeekerProfileBackend({ ...profile, fullName, phone: session!.phone, city: 'سقز', selectedProfessions: selected, professionAbility: ability, professionExperience: Object.fromEntries(selected.filter(n => ability[n] === 'known' && experience[n]).map(n => [n, experience[n]])) })
      setProfile(p => ({ ...p, fullName })); setSaved(true); setCompleted(true)
    } catch (e) { setError(e instanceof Error ? e.message : 'ذخیره اطلاعات انجام نشد.') }
    finally { setBusy(false) }
  }
  async function logout() { try { await signOutBackend() } finally { clearSession(); navigate('/') } }

  return <main className="account-page page-shell"><div className="container account-wrap">
    <div className="account-head"><h1>{completed ? 'حساب کارجوی من' : 'ثبت‌نام آسان'}</h1><p>شهر فعالیت: سقز. شغل‌هایت را انتخاب کن و وضعیت هرکدام را مشخص کن.</p></div>
    {loading ? <div className="empty-state">در حال بارگذاری...</div> : <>
      {completed && <div className="account-card"><p>پروفایل اولیه ثبت شده است. می‌توانی اطلاعاتت را ویرایش کنی یا فرصت‌های شغلی را ببینی.</p><Link className="btn btn-primary" to="/jobs">مشاهده فرصت‌های شغلی</Link> <Link className="btn btn-secondary" to="/account/professional">تکمیل پروفایل حرفه‌ای</Link></div>}
      <form className="account-card simple-form karzan-onboarding" onSubmit={submit}>
        <label><span>نام و نام خانوادگی</span><input maxLength={80} required value={profile.fullName} onChange={e => { setProfile(p => ({ ...p, fullName: e.target.value })); setSaved(false) }} placeholder="نام و نام خانوادگی" /></label>
        <p className="form-note">شماره تأییدشده: <b dir="ltr">{session.phone}</b></p>
        <section className="job-picker" aria-label="انتخاب شغل">
          <div className="job-picker-heading"><h2>انتخاب شغل</h2><p>شغل موردنظرت را پیدا کن؛ جزئیات آن در یک کادر جدا باز می‌شود.</p></div>
          {selected.length > 0 && <div className="job-picker-selected" aria-live="polite"><h3>شغل‌های انتخابی ({selected.length})</h3>
            {selected.map(name => <div className="job-picker-entry karzan-selected-job" key={name}>
              <span aria-hidden="true" style={{ fontSize: 26 }}>{jobIcon(name)}</span>
              <div className="karzan-selected-job-copy"><strong>{name}</strong><small style={{ display: 'block' }}>{ability[name] === 'learning' ? 'می‌خواهم یاد بگیرم' : ability[name] === 'known' ? 'بلدم — ' + (experience[name] || 'سابقه مشخص نشده') : 'نیازمند تکمیل'}</small></div>
              <button className="karzan-job-edit" type="button" onClick={() => setEditingJob(name)}>ویرایش</button>
              <button className="karzan-job-remove" type="button" onClick={() => { removeJob(name); if (editingJob === name) setEditingJob(null) }} aria-label={'حذف شغل ' + name}>حذف</button>
            </div>)}
          </div>}
          <div className="job-picker-add"><h3>افزودن شغل</h3>
            <label><span>جستجوی شغل</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="مثلاً چرخکار، راننده یا فروشنده" /></label>
            {matches.length > 0 && <div className="job-picker-results karzan-job-grid">{matches.map(p => <button key={p.domain + p.group + p.name} type="button" disabled={selected.includes(p.name)} onClick={() => addJob(p.name)}><strong><span aria-hidden="true">{jobIcon(p.name)} </span>{p.name}</strong><small>{p.group}{selected.includes(p.name) ? ' — انتخاب شده' : ''}</small></button>)}</div>}
            <details className="job-picker-browse"><summary>انتخاب از دسته‌بندی شغل‌ها</summary><div className="job-picker-fields">
              <label><span>حوزه کاری</span><select value={domain} onChange={e => { setDomain(e.target.value); setGroup('') }}><option value="">انتخاب حوزه</option>{jobTaxonomy.map(d => <option key={d.name}>{d.name}</option>)}</select></label>
              {domain && <label><span>گروه شغلی</span><select value={group} onChange={e => setGroup(e.target.value)}><option value="">انتخاب گروه</option>{currentDomain?.groups.map(g => <option key={g.name}>{g.name}</option>)}</select></label>}
              {group && <div><span>حرفه</span><div className="job-picker-results karzan-job-grid">{currentGroup?.professions.map(p => <button type="button" key={p.name} disabled={selected.includes(p.name)} onClick={() => addJob(p.name)}><span aria-hidden="true">{jobIcon(p.name)} </span>{p.name}{selected.includes(p.name) ? ' ✓' : ' + '}</button>)}</div></div>}
            </div></details>
          </div>
        </section>
        {editingJob && selected.includes(editingJob) && <div className="karzan-job-overlay" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setEditingJob(null) }} >
          <section className="karzan-job-dialog" role="dialog" aria-modal="true" aria-labelledby="job-dialog-title" tabIndex={-1} ref={dialogRef}>
            <div className="karzan-dialog-head">
              <h2 id="job-dialog-title"><span aria-hidden="true">{jobIcon(editingJob)} </span>{editingJob}</h2>
              <button type="button" className="btn btn-secondary" onClick={() => setEditingJob(null)} aria-label="بستن جزئیات شغل">✕</button>
            </div>
            <p className="form-note">وضعیت خودت را در این شغل مشخص کن.</p>
            <fieldset className="karzan-ability-options"><legend>آیا این شغل را بلدی؟</legend>
              <label className="karzan-ability-option"><input type="radio" name="job-modal-ability" checked={ability[editingJob] === 'known'} onChange={() => changeAbility(editingJob, 'known')} /> بلدم</label>
              <label className="karzan-ability-option"><input type="radio" name="job-modal-ability" checked={ability[editingJob] === 'learning'} onChange={() => changeAbility(editingJob, 'learning')} /> می‌خواهم یاد بگیرم</label>
            </fieldset>
            {ability[editingJob] === 'known' && <label><span>سابقه کار در این شغل</span><select value={experience[editingJob] ?? ''} onChange={e => { const name = editingJob; setProfile(p => ({ ...p, professionExperience: { ...p.professionExperience, [name]: e.target.value } })); setSaved(false) }}><option value="">انتخاب سابقه</option>{durations.map(v => <option key={v}>{v}</option>)}</select></label>}
            <button type="button" className="btn btn-primary btn-large karzan-dialog-submit" disabled={!ability[editingJob] || (ability[editingJob] === 'known' && !experience[editingJob])} onClick={() => setEditingJob(null)}>تأیید جزئیات شغل</button>
            <p className="form-note">این انتخاب‌ها هنگام ثبت‌نام نهایی ذخیره می‌شوند.</p>
          </section>
        </div>}
        {error && <p className="field-error" role="alert">{error}</p>}
        {saved && <p className="inline-success" role="status">اطلاعات با موفقیت ذخیره شد.</p>}
        <button className="btn btn-primary btn-large" disabled={busy || !valid}>{busy ? 'در حال ذخیره...' : completed ? 'ذخیره تغییرات' : 'ثبت‌نام و ورود به حساب'}</button>
      </form>
      {completed && <button className="btn btn-secondary logout-btn" onClick={logout}>خروج از حساب</button>}
    </>}
  </div></main>
}
