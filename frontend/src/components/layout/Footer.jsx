import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <div className="footer-wrapper">
      <div className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="logo-area" style={{textDecoration: 'none'}}>
              <div className="logo-icon">P2P</div>
              <div>
                <div className="logo-text">Рівний-рівному</div>
                <div className="logo-sub">ЗОБА · з 2005 року</div>
              </div>
            </Link>
            <p>Надання соціальної допомоги без забезпечення проживання. Працюємо для людей Закарпатської області.</p>
          </div>
          <div className="footer-col">
            <h4>Навігація</h4>
            <Link to="/about">Про організацію</Link>
            <Link to="/programs">Програми</Link>
            <Link to="/news">Новини</Link>
            <Link to="/gallery">Галерея</Link>
          </div>
          <div className="footer-col">
            <h4>Підтримка</h4>
            <Link to="/contact">Контакти</Link>
            <a href="#">Стати волонтером</a>
            <a href="#">Партнерство</a>
          </div>
          <div className="footer-col">
            <h4>Контакти</h4>
            <a href="#">+38 (050) 948-12-40</a>
            <a href="#">+38 (0312) 23-43-32</a>
            <a href="#">м. Ужгород</a>
            <a href="#">вул. Волошина</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ЗОБА «Рівний-рівному» · ЄДРПОУ 33485057 · Усі права захищено</p>
          <div className="legal-info">
            <span className="legal-chip">КВЕД 88.99</span>
            <span class="legal-chip">Благодійна організація</span>
            <span className="legal-chip">Зареєстровано 2005</span>
          </div>
        </div>
      </div>
    </div>
  );
}
