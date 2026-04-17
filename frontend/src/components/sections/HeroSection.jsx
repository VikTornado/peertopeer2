export default function HeroSection() {
  return (
    <div className="hero">
      <div className="hero-badge">
        <span style={{width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', display: 'inline-block'}}></span>
        Зареєстровано з 2005 · ЄДРПОУ 33485057
      </div>
      <h1>Підтримуємо тих, хто потребує допомоги разом</h1>
      <p>Закарпатська обласна благодійна асоціація «Рівний-рівному» — соціальна підтримка, освіта та залучення громади в Ужгороді та регіоні.</p>
      <div className="hero-cta">
        <button className="btn-primary">Підтримати проєкт</button>
        <button className="btn-outline">Дізнатися більше</button>
      </div>
      <div className="hero-stats">
        <div className="stat-item"><div className="stat-num">20+</div><div className="stat-lbl">років діяльності</div></div>
        <div className="stat-item"><div className="stat-num">5 000+</div><div className="stat-lbl">людей отримали допомогу</div></div>
        <div className="stat-item"><div className="stat-num">15+</div><div className="stat-lbl">активних програм</div></div>
        <div className="stat-item"><div class="stat-num">88.99</div><div className="stat-lbl">КВЕД · соціальна допомога</div></div>
      </div>
    </div>
  );
}
