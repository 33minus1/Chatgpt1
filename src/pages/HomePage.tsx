import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main>
      <style>{`
        .karzan-landing .hero-content {
          display: block;
          width: min(100% - 32px, 940px);
          max-width: 940px;
          margin-inline: auto;
          padding-block: clamp(2rem, 6vh, 4rem);
        }
        .karzan-landing .hero-copy {
          display: block;
          width: 100%;
          max-width: 100%;
          margin-inline: auto;
          text-align: center;
        }
        .karzan-landing .hero-copy h1 {
          font-size: clamp(2rem, 3.4vw, 3rem);
          line-height: 1.35;
        }
        .karzan-role-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          margin-top: 28px;
        }
        .karzan-role-grid .role-choice {
          display: flex;
          align-items: center;
          width: 100%;
          min-width: 0;
          min-height: 132px;
          padding: 22px;
          gap: 16px;
          text-align: right;
          text-decoration: none;
          box-sizing: border-box;
        }
        .karzan-role-grid .role-choice > div {
          flex: 1;
          min-width: 0;
        }
        @media (max-width: 640px) {
          .karzan-role-grid { grid-template-columns: 1fr; gap: 14px; }
          .karzan-role-grid .role-choice { min-height: 96px; padding: 16px; }
        }
      `}</style>
      <section className="hero karzan-landing">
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
