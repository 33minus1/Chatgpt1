import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main>
      <style>{`\n        .karzan-landing .hero-content { max-width: 940px; margin-inline: auto; padding-block: clamp(2rem, 6vh, 4rem); }\n        .karzan-landing .hero-copy { width: 100%; max-width: none; margin-inline: auto; text-align: center; }\n        .karzan-landing .hero-copy h1 { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.35; }\n        .karzan-role-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 28px; }\n        .karzan-role-grid .role-choice { width: 100%; min-height: 130px; text-align: right; text-decoration: none; }\n        @media (max-width: 640px) { .karzan-role-grid { grid-template-columns: 1fr; gap: 14px; } .karzan-role-grid .role-choice { min-height: 96px; } }\n      `}</style>
      <section className="karzan-landing" className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">کارزان | ویژه سقز</p>
            <h1>به کارزان خوش آمدید</h1>
            <p>سامانه فرصت‌های شغلی و جذب نیرو در سقز</p>
            <div className="karzan-role-grid">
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
