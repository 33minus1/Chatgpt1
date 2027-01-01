import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend, signOutBackend } from '../lib/backend'
import { assertAccountNotDeleted } from '../lib/deletedAccount'
import { clearSession, getSession, type SeekerProfile } from '../lib/session'
import { cleanShortText } from '../lib/validation'
import { jobTaxonomy } from '../data/jobTaxonomy'

const allJobs = jobTaxonomy.flatMap(d => d.groups.flatMap(g => g.professions.map(p => ({ name: p.name, domain: d.name, group: g.name }))))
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
    setSearch(''); setError(''); setSaved(false)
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
      <form className="account-card simple-form" onSubmit={submit}>
        <label><span>نام و نام خانوادگی</span><input maxLength={80} required value={profile.fullName} onChange={e => { setProfile(p => ({ ...p, fullName: e.target.value })); setSaved(false) }} placeholder="نام و نام خانوادگی" /></label>
        <p className="form-note">شماره تأییدشده: <b dir="ltr">{session.phone}</b></p>
        <section className="job-picker" aria-label="انتخاب شغل">
          <div className="job-picker-heading"><h2>شغل‌های من</h2><p>چند شغل را می‌توانی انتخاب کنی. انتخاب‌ها همیشه اینجا دیده می‌شوند.</p></div>
          {selected.length > 0 && <div className="job-picker-selected" aria-live="polite"><h3>شغل‌های انتخابی ({selected.length})</h3>
            {selected.map(name => <div className="job-picker-entry" key={name}><div style={{ flex: 1 }}><strong>{name}</strong>
              <fieldset style={{ border: 0, padding: '8px 0' }}><legend>وضعیت من در این شغل</legend>
                <label style={{ display: 'inline-flex', marginInlineEnd: 16, gap: 5 }}><input type="radio" name={'ability-' + name} checked={ability[name] === 'known'} onChange={() => changeAbility(name, 'known')} /> بلدم</label>
                <label style={{ display: 'inline-flex', gap: 5 }}><input type="radio" name={'ability-' + name} checked={ability[name] === 'learning'} onChange={() => changeAbility(name, 'learning')} /> می‌خواهم یاد بگیرم</label>
              </fieldset>
              {ability[name] === 'known' && <label><span>سابقه در این شغل</span><select required value={experience[name] ?? ''} onChange={e => { setProfile(p => ({ ...p, professionExperience: { ...p.professionExperience, [name]: e.target.value } })); setSaved(false) }}><option value="">انتخاب سابقه</option>{durations.map(v => <option key={v}>{v}</option>)}</select></label>}
              {!ability[name] && <small>برای تکمیل، یکی از وضعیت‌ها را انتخاب کن.</small>}
            </div><button type="button" onClick={() => removeJob(name)} aria-label={'حذف شغل ' + name}>حذف</button></div>)}
          </div>}
          <div className="job-picker-add"><h3>افزودن شغل</h3>
            <label><span>جستجوی شغل</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="مثلاً چرخکار، راننده یا فروشنده" /></label>
            {matches.length > 0 && <div className="job-picker-results">{matches.map(p => <button key={p.domain + p.group + p.name} type="button" disabled={selected.includes(p.name)} onClick={() => addJob(p.name)}><strong>{p.name}</strong><small>{p.group}{selected.includes(p.name) ? ' — انتخاب شده' : ''}</small></button>)}</div>}
            <details className="job-picker-browse"><summary>انتخاب از دسته‌بندی شغل‌ها</summary><div className="job-picker-fields">
              <label><span>حوزه کاری</span><select value={domain} onChange={e => { setDomain(e.target.value); setGroup('') }}><option value="">انتخاب حوزه</option>{jobTaxonomy.map(d => <option key={d.name}>{d.name}</option>)}</select></label>
              {domain && <label><span>گروه شغلی</span><select value={group} onChange={e => setGroup(e.target.value)}><option value="">انتخاب گروه</option>{currentDomain?.groups.map(g => <option key={g.name}>{g.name}</option>)}</select></label>}
              {group && <div><span>حرفه</span><div className="job-picker-results">{currentGroup?.professions.map(p => <button type="button" key={p.name} disabled={selected.includes(p.name)} onClick={() => addJob(p.name)}>{p.name}{selected.includes(p.name) ? ' ✓' : ' + '}</button>)}</div></div>}
            </div></details>
          </div>
        </section>
        {error && <p className="field-error" role="alert">{error}</p>}
        {saved && <p className="inline-success" role="status">اطلاعات با موفقیت ذخیره شد.</p>}
        <button className="btn btn-primary btn-large" disabled={busy || !valid}>{busy ? 'در حال ذخیره...' : completed ? 'ذخیره تغییرات' : 'ثبت‌نام و ورود به حساب'}</button>
      </form>
      {completed && <button className="btn btn-secondary logout-btn" onClick={logout}>خروج از حساب</button>}
    </>}
  </div></main>
}
