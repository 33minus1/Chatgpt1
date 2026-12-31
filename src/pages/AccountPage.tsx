import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadSeekerProfile, saveSeekerProfileBackend, signOutBackend } from '../lib/backend'
import { assertAccountNotDeleted } from '../lib/deletedAccount'
import { clearSession, getSession, type SeekerProfile } from '../lib/session'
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
  const [domainSearch, setDomainSearch] = useState('')
  const [domain, setDomain] = useState('')
  const [group, setGroup] = useState('')
  const [profession, setProfession] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [learningSkills, setLearningSkills] = useState<string[]>([])
  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([])
  const currentDomain = jobTaxonomy.find((d) => d.name === domain)
  const currentGroup = currentDomain?.groups.find((g) => g.name === group)
  const currentProfession = currentGroup?.professions.find((p) => p.name === profession)
  const addProfession = () => { if (profession) setSelectedProfessions((v) => v.includes(profession) ? v : [...v, profession]) }

  useEffect(() => {
    assertAccountNotDeleted()
      .then(() => loadSeekerProfile())
      .then((p) => { if (p) setProfile({ ...p, city: p.city || 'سقز' }) })
      .catch((err) => setError(err instanceof Error ? err.message : 'بارگذاری حساب انجام نشد.'))
      .finally(() => setLoading(false))
  }, [])

  if (!session) return <main className="page-shell container"><div className="empty-state"><h1>هنوز وارد نشده‌ای</h1><p>برای نگهداری اطلاعات و پیگیری درخواست‌ها وارد حساب شو.</p><Link className="btn btn-primary" to="/login">ورود با شماره موبایل</Link></div></main>
  if (session.role === 'employer') return <main className="page-shell container"><div className="empty-state"><h1>با حساب کارفرما وارد شده‌ای</h1><p>برای مدیریت شرکت و آگهی‌ها وارد بخش کارفرما شو.</p><Link className="btn btn-primary" to="/employer">رفتن به بخش کارفرما</Link></div></main>

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('')
    const fullName = cleanShortText(profile.fullName, 80)
    if (fullName.length < 2) return setError('نام و نام خانوادگی را کامل‌تر وارد کن.')
    
    if (!profile.experience) return setError('سابقه کار را انتخاب کن.')
    setBusy(true)
    try {
      await assertAccountNotDeleted()
      await saveSeekerProfileBackend({ ...profile, fullName, city: 'سقز', skills: cleanShortText([...selectedProfessions, ...selectedSkills, ...learningSkills.map((x) => `علاقه به یادگیری: ${x}`), profile.skills].filter(Boolean).join('، '), 180), phone: session!.phone })
      setProfile((prev) => ({ ...prev, fullName })); setSaved(true); window.setTimeout(() => setSaved(false), 2200)
    } catch (err) { setError(err instanceof Error ? err.message : 'ذخیره اطلاعات انجام نشد.') }
    finally { setBusy(false) }
  }

  async function logout() { try { await signOutBackend() } finally { clearSession(); navigate('/') } }

  return <main className="account-page page-shell"><div className="container account-wrap"><div className="account-head"><div><span className="status-badge">کارجو</span><h1>حساب من</h1><p>اطلاعاتی که کارفرما هنگام درخواست می‌بیند.</p></div></div>{loading ? <div className="empty-state"><p>در حال بارگذاری اطلاعات...</p></div> : <form className="account-card simple-form" onSubmit={submit}><label><span>نام و نام خانوادگی</span><input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} /></label><label><span>شماره موبایل</span><input dir="ltr" value={session.phone} disabled /></label><p className="form-note">محدوده فعالیت: سقز</p><label><span>سابقه کار</span><select value={profile.experience} onChange={(e) => setProfile({ ...profile, experience: e.target.value })}><option value="">انتخاب کن</option><option>بدون سابقه</option><option>کمتر از ۱ سال</option><option>۱ تا ۳ سال</option><option>بیشتر از ۳ سال</option></select></label><section aria-label="انتخاب کلیکی حرفه و مهارت" style={{display:'grid',gap:12}}><h2>حرفه‌ها و مهارت‌های من</h2><p className="form-note">می‌توانی چند حرفه انتخاب کنی؛ مهارت‌هایی که بلدی با علاقه به یادگیری جدا هستند.</p><div><label htmlFor="domain-search">جستجوی حوزه کاری</label><input id="domain-search" value={domainSearch} onChange={(e)=>setDomainSearch(e.target.value)} placeholder="مثلاً پوشاک، ساختمان، رانندگی..." /><div role="group" aria-label="حوزه‌های کاری" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(155px,1fr))',gap:8,maxHeight:300,overflowY:'auto',marginTop:10}}>{jobTaxonomy.filter(d=>(d.name+' '+d.groups.map(g=>g.name).join(' ')).includes(domainSearch.trim())).map(d=><button key={d.name} type="button" aria-pressed={domain===d.name} onClick={()=>{setDomain(d.name);setGroup('');setProfession('')}} style={{border:'1px solid '+(domain===d.name?'#2563eb':'#dce2ea'),borderRadius:12,padding:'12px 8px',background:domain===d.name?'#eff6ff':'white',color:'#172033',cursor:'pointer',fontWeight:domain===d.name?700:400,textAlign:'center'}}>{d.name}</button>)}</div>{domain&&<p className="form-note">حوزه انتخاب‌شده: {domain}</p>}</div><label><span>گروه شغلی</span><select value={group} onChange={(e)=>{setGroup(e.target.value);setProfession('')}}><option value="">انتخاب گروه</option>{currentDomain?.groups.map(g=><option key={g.name}>{g.name}</option>)}</select></label><label><span>حرفه</span><select value={profession} onChange={(e)=>setProfession(e.target.value)}><option value="">انتخاب حرفه</option>{currentGroup?.professions.map(p=><option key={p.name}>{p.name}</option>)}</select></label><button type="button" className="btn btn-secondary" disabled={!profession} onClick={addProfession}>افزودن حرفه</button>{selectedProfessions.length>0&&<div>{selectedProfessions.map(p=><button type="button" key={p} className="btn btn-secondary" style={{margin:4}} onClick={()=>setSelectedProfessions(v=>v.filter(x=>x!==p))}>{p} ×</button>)}</div>}{currentProfession&&currentProfession.skills.length>0&&<fieldset><legend>مهارت‌های {profession}</legend>{currentProfession.skills.map(skill=><div key={skill} style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}><span>{skill}</span><button type="button" className="btn btn-secondary" aria-pressed={selectedSkills.includes(skill)} onClick={()=>{setSelectedSkills(v=>v.includes(skill)?v.filter(x=>x!==skill):[...v,skill]);setLearningSkills(v=>v.filter(x=>x!==skill))}}>{selectedSkills.includes(skill)?'✓ بلدم':'بلدم'}</button><button type="button" className="btn btn-secondary" aria-pressed={learningSkills.includes(skill)} onClick={()=>{setLearningSkills(v=>v.includes(skill)?v.filter(x=>x!==skill):[...v,skill]);setSelectedSkills(v=>v.filter(x=>x!==skill))}}>{learningSkills.includes(skill)?'✓ مایلم یاد بگیرم':'مایلم یاد بگیرم'}</button></div>)}</fieldset>}</section><label><span>مهارت‌های دیگر <small>اختیاری</small></span><input value={profile.skills} onChange={(e) => setProfile({ ...profile, skills: e.target.value })} placeholder="مهارتی که در فهرست نبود" /></label>{saved && <div className="inline-success">✓ اطلاعات ذخیره شد</div>}{error && <p className="field-error">{error}</p>}<button disabled={busy} className="btn btn-primary">{busy ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</button></form>}<button className="btn btn-secondary logout-btn" onClick={logout}>خروج از حساب</button></div></main>
}
