import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-content" style={{ maxWidth: 680, marginInline: 'auto', textAlign: 'center', paddingBlock: 'clamp(2rem, 8vh, 5rem)' }}>
          <div className="hero-copy" style={{ width: '100%' }}>
            <p className="eyebrow">کارزان | ویژه سقز</p>
            <h1>به کارزان خوش آمدید</h1>
            <p>سامانه فرصت‌های شغلی و جذب نیرو در سقز</p>
            <div style={{ display: 'grid', gap: 14, marginTop: 28 }}>
              <Link className="role-choice" to="/login?role=seeker" style={{ textAlign: 'right', textDecoration: 'none', minHeight: 88 }}>
                <span aria-hidden="true">👤</span>
                <div><strong>دنبال کار یا فرصت بهتر هستم</strong><small>ساخت پروفایل، معرفی مهارت‌ها و دریافت پیشنهادهای شغلی</small></div>
              </Link>
              <Link className="role-choice" to="/login?role=employer" style={{ textAlign: 'right', textDecoration: 'none', minHeight: 88 }}>
                <span aria-hidden="true">🏢</span>
                <div><strong>می‌خواهم نیرو استخدام کنم</strong><small>ثبت فرصت شغلی و جذب نیروی مناسب</small></div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
