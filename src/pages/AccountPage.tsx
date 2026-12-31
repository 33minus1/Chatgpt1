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
  const [wizardStep, setWizardStep] = useState(0)
  const [domainSearch, setDomainSearch] = useState('')
  const [domain, setDomain] = useState('')
  const [group, setGroup] = useState('')
  const [profession, setProfession] = useState('')
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([])
  const [professionExperience, setProfessionExperience] = useState<Record<string,string>>({})
  const currentDomain = jobTaxonomy.find((d) => d.name === domain)
  const currentGroup = currentDomain?.groups.find((g) => g.name === group)
  const selectedProfessionDetails = selectedProfessions.map(name => jobTaxonomy.flatMap(d => d.groups.flatMap(g => g.professions)).find(p => p.name === name)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const addProfession = () => { if (profession) setSelectedProfessions((v) => v.includes(profession) ? v : [...v, profession]) }
  const addAnotherProfession = () => { setDomain(''); setGroup(''); setProfession(''); setDomainSearch(''); setWizardStep(0) }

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

  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><div><span className="status-badge">کارجو</span><h1>حساب من</h1><p>اطلاعاتی که کارفرما هنگام درخواست می‌بیند.</p></div></div>{loading ? <div className="empty-state"><p>در حال بارگذاری اطلاعات...</p></div> : <form className="account-card simple-form" onSubmit={submit}><label><span>نام و نام خانوادگی</span><input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} /></label><label><span>شماره موبایل</span><input dir="ltr" value={session.phone} disabled /></label><p className="form-note">محدوده فعالیت: سقز</p><section aria-label="انتخاب مرحله‌ای شغل و سابقه کار" className="job-wizard">
<div className="job-wizard-head"><h2>شغل‌های موردنظر من</h2>{selectedProfessions.length>0&&<p className="form-note">تعداد شغل‌های انتخاب‌شده: {selectedProfessions.length}</p>}<p>شغل‌های موردنظر و سابقه کار هرکدام را ثبت کن.</p><div className="job-wizard-progress">{['حوزه کاری','حرفه','سابقه کار'].map((title,i)=><button type="button" key={title} className={'job-wizard-step '+(wizardStep===i?'active ':'')+(wizardStep>i?'done':'')} onClick={()=>setWizardStep(i)}><span>{wizardStep>i?'✓':i+1}</span>{title}</button>)}</div></div>
{wizardStep===0&&<div className="job-wizard-panel"><h3>در چه حوزه‌ای می‌خواهی فعالیت کنی؟</h3><input aria-label="جستجوی حوزه کاری" value={domainSearch} onChange={e=>setDomainSearch(e.target.value)} placeholder="جستجو: پوشاک، ساختمان، رانندگی..." /><div className="job-domain-grid">{jobTaxonomy.filter(d=>(d.name+' '+d.groups.map(g=>g.name).join(' ')).includes(domainSearch.trim())).map((d,i)=><button type="button" key={d.name} aria-pressed={domain===d.name} className={'job-domain-card '+(domain===d.name?'selected':'')} onClick={()=>{setDomain(d.name);setGroup('');setProfession('')}}><span className="job-domain-symbol" aria-hidden="true">{['🏭','🛍️','🏗️','🔧','🚚','🍽️','🌱','🏥','📚','💻','🎨','📊','💼','⚖️','✂️','🏠','🛡️','🏨','🏅','🌳','🤝','📡','⚡','📦'][i]}</span><span>{d.name}</span>{domain===d.name&&<span className="job-domain-check">✓</span>}</button>)}</div></div>}
{wizardStep===1&&<div className="job-wizard-panel"><h3>گروه و حرفه را انتخاب کن</h3><p className="form-note">حوزه انتخابی: {domain}</p><label><span>گروه شغلی</span><select value={group} onChange={e=>{setGroup(e.target.value);setProfession('')}}><option value="">انتخاب گروه</option>{currentDomain?.groups.map(g=><option key={g.name}>{g.name}</option>)}</select></label><div className="job-profession-grid">{currentGroup?.professions.map(p=><button key={p.name} type="button" aria-pressed={profession===p.name} className={'job-profession-card '+(profession===p.name?'selected':'')} onClick={()=>setProfession(p.name)}>{p.name}{profession===p.name?' ✓':''}</button>)}</div><button type="button" className="btn btn-secondary" disabled={!profession} onClick={addProfession}>افزودن حرفه انتخاب‌شده</button>{selectedProfessions.length>0&&<button type="button" className="btn btn-secondary" onClick={addAnotherProfession}>+ افزودن شغل دیگر از هر حوزه</button>}{selectedProfessions.length>0&&<div className="job-selected-tags">{selectedProfessions.map(p=><button type="button" key={p} onClick={()=>setSelectedProfessions(v=>v.filter(x=>x!==p))}>{p} ×</button>)}</div>}</div>}
{wizardStep===2&&<div className="job-wizard-panel"><h3>سابقه هر شغل را مشخص کن</h3>{selectedProfessionDetails.map(p=><div key={p.name} className="job-skill-profession"><h4>{p.name}</h4><label><span>سابقه کار در شغل «{p.name}»</span><select value={professionExperience[p.name] ?? ""} onChange={e=>setProfessionExperience(prev=>({...prev,[p.name]:e.target.value}))}><option value="">انتخاب کن</option><option>بدون سابقه</option><option>کمتر از ۱ سال</option><option>۱ تا ۳ سال</option><option>بیشتر از ۳ سال</option></select></label></div>)}{selectedProfessionDetails.length===0&&<p className="form-note">ابتدا در مرحله قبل شغلی اضافه کن.</p>}{selectedProfessions.length>0&&<button type="button" className="btn btn-secondary" onClick={addAnotherProfession}>+ افزودن شغل دیگر</button>}</div>}
<div className="job-wizard-actions"><button type="button" className="btn btn-secondary" disabled={wizardStep===0} onClick={()=>setWizardStep(v=>Math.max(0,v-1))}>مرحله قبل</button>{wizardStep<2&&<button type="button" className="btn btn-primary" disabled={wizardStep===0?!domain:!selectedProfessions.length} onClick={()=>setWizardStep(v=>Math.min(2,v+1))}>ادامه</button>}</div>
</section>{saved && <div className="inline-success">✓ اطلاعات ذخیره شد</div>}{error && <p className="field-error">{error}</p>}<button disabled={busy} className="btn btn-primary">{busy ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</button></form>}<div className="account-professional-link"><p>برای ثبت اطلاعات تکمیلی، می‌توانی بعداً پروفایل حرفه‌ای را تکمیل کنی.</p><Link to="/account/professional">رفتن به پروفایل حرفه‌ای ←</Link></div><button className="btn btn-secondary logout-btn" onClick={logout}>خروج از حساب</button></div></main>
}
