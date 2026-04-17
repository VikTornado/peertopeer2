import HeroSection from '../components/sections/HeroSection';
import { useNews, usePrograms, useAlbums } from '../api/queries';

export default function HomePage() {
  const { data: programs, isLoading: isProgramsLoading } = usePrograms();
  const { data: news, isLoading: isNewsLoading } = useNews();
  const { data: albums } = useAlbums();

  return (
    <div>
      <HeroSection />

      {/* PROGRAMS */}
      <div className="section">
        <div className="section-label">Наші напрямки</div>
        <div className="section-title">Програми та послуги</div>
        <div className="section-sub">Комплексна соціальна підтримка для різних категорій населення Закарпаття.</div>
        
        {isProgramsLoading ? (
          <div className="text-gray-500">Завантаження програм...</div>
        ) : (
          <div className="programs-grid">
            {programs?.map((prog, idx) => (
              <div key={prog.id} className="program-card">
                <div className={`prog-icon prog-icon-${idx % 6}`}>{prog.icon || '📌'}</div>
                <h3>{prog.title_uk}</h3>
                <p>{prog.description_uk}</p>
              </div>
            ))}
            {(!programs || programs.length === 0) && (
              <div className="program-card"><p>Програми поки не додані.</p></div>
            )}
          </div>
        )}
      </div>

      {/* NEWS */}
      <div className="section-alt">
        <div className="section-alt-inner">
          <div className="section-label">Актуальне</div>
          <div className="section-title">Новини організації</div>
          <div className="section-sub">Останні події, звіти та оголошення від ЗОБА «Рівний-рівному».</div>
          
          {isNewsLoading ? (
            <div className="text-gray-500">Завантаження новин...</div>
          ) : (
            <div className="news-grid">
              {news?.slice(0, 3).map((item) => (
                <div key={item.id} className="news-card">
                  {item.cover_image ? (
                    <img src={item.cover_image} loading="lazy" alt={item.title_uk} className="news-img" />
                  ) : (
                    <div className="news-img-placeholder">📋</div>
                  )}
                  <div className="news-body">
                    <div className="news-tag">{item.category?.name_uk || 'Новина'}</div>
                    <h3>{item.title_uk}</h3>
                    <p>{item.excerpt}</p>
                    <div className="news-date">{new Date(item.created_at).toLocaleDateString('uk-UA')}</div>
                  </div>
                </div>
              ))}
              {(!news || news.length === 0) && (
                <p className="text-gray-500">Ще немає опублікованих новин.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* GALLERY PREVIEW */}
      <div className="section">
        <div className="section-label">Наша діяльність</div>
        <div className="section-title">Фотогалерея</div>
        <div className="section-sub">Моменти з нашої роботи — заходи, тренінги, волонтерство.</div>
        <div className="gallery-grid">
          {albums?.slice(0, 8).map((album, idx) => (
            <div key={album.id} className="gallery-item">
              <div className="gallery-placeholder">📸</div>
            </div>
          ))}
          {(!albums || albums.length === 0) && (
             <div className="gallery-item" style={{background:'#dbeafe'}}>📸</div>
          )}
        </div>
      </div>

      {/* ABOUT / LEGAL STRIP */}
      <div className="section-alt">
        <div className="section-alt-inner">
          <div className="section-label">Про організацію</div>
          <div className="section-title">Юридична інформація</div>
          <div className="about-strip" style={{marginTop:0}}>
            <div className="about-block">
              <h3>Повна назва</h3>
              <p>Закарпатська обласна благодійна асоціація «РІВНИЙ-РІВНОМУ»</p>
            </div>
            <div className="about-block">
              <h3>ЄДРПОУ / Реєстрація</h3>
              <p>33485057 · зареєстровано 30.03.2005<br/>Стан: <span style={{color:'#0f8c6e', fontWeight:500}}>Зареєстровано</span></p>
            </div>
            <div className="about-block">
              <h3>Керівник</h3>
              <p>Сивохоп Ярослав Михайлович</p>
            </div>
            <div className="about-block">
              <h3>Контакти</h3>
              <p>+38 (050) 948-12-40<br/>+38 (0312) 23-43-32<br/>м. Ужгород, вул. Волошина</p>
            </div>
          </div>
        </div>
      </div>

      {/* DONATE BANNER */}
      <div className="donate-banner">
        <h2>Допоможи нам допомагати</h2>
        <p>Ваш внесок підтримує сотні людей, які потребують допомоги прямо зараз.</p>
        <div className="donate-amounts">
          <div className="amount-chip">100 ₴</div>
          <div className="amount-chip active">500 ₴</div>
          <div className="amount-chip">1 000 ₴</div>
          <div className="amount-chip">Своя сума</div>
        </div>
        <button className="btn-primary" style={{fontSize:'14px'}}>Пожертвувати зараз</button>
      </div>
    </div>
  );
}
