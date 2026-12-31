import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-content" style={{ maxWidth: 680, marginInline: 'auto', textAlign: 'center', paddingBlock: 'clamp(2rem, 8vh, 5rem)' }}>
          <div className="hero-copy" style={{ width: '100%' }}>
            <p className="eyebrow">کارزان | ویژه سقز</p>
            <h1>کار مناسب خودت را پیدا کن</h1>
            <p>چه شاغل باشی، چه دنبال کار، در کارزان می‌توانی فرصت‌های مناسب را ببینی و پروفایل کاری بسازی.</p>
            <div style={{ display: 'grid', gap: 12, marginTop: 28 }}>
              <Link className="btn btn-primary btn-large" to="/login" style={{ width: '100%', justifyContent: 'center' }}>ثبت‌نام و ساخت پروفایل کاری</Link>
              <Link className="btn btn-secondary btn-large" to="/login" style={{ width: '100%', justifyContent: 'center' }}>مشاهده فرصت‌های شغلی پس از ثبت پروفایل</Link>
            </div>
            <div style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid #dfe5ef' }}>
              <p style={{ marginBottom: 10 }}>کارفرما هستی؟</p>
              <Link className="text-link" to="/login">ورود کارفرما و ثبت فرصت شغلی</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
