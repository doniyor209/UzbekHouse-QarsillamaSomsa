import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './App.css';
import './i18n.js'

function Home() {
  const { t, i18n } = useTranslation();

  const openLocation = () => {
    window.open(
      'https://www.google.com/maps/place/%D9%85%D8%B7%D8%B9%D9%85+%D8%A7%D9%88%D8%B2%D8%A8%D9%83+%D9%87%D8%A7%D9%88%D8%B3+%7C+Uzbek+House+Restaurant,+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%AB%D9%88%D8%A8%D8%A7%D9%86+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%8C+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D8%A9,+Makkah+24352,+%D0%A1%D0%B0%D1%83%D0%B4%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F+%D0%90%D1%80%D0%B0%D0%B2%D0%B8%D1%8F%E2%80%AD/@21.3718888,39.8353625,16z/data=!4m6!3m5!1s0x15c20550dc23da97:0x8bd14c89b55a41a3!8m2!3d21.3718888!4d39.8353625!16s%2Fg%2F11ysl1vbxx',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div className="app-container">
      {/* Переключатель языка */}


      <div className="card">
        <div className="lang-container">
          <select
            value={i18n.language}
            onChange={changeLanguage}
            className="lang-select"
          >
            <option value="ru">Русский (RU)</option>
            <option value="uz">O'zbek (UZ)</option>
            <option value="en">English (EN)</option>
          </select>
        </div>
        <h1>UzbekHouse & QarsillamaSomsa</h1>
        <p className="subtitle">{t('subtitle')}</p>

        <div className="links">
          <a
            href="https://www.instagram.com/uzbekhouse.ksa"
            target="_blank"
            rel="noopener noreferrer"
            className="btn instagram"
          >
            <span className="icon">
              <img
                src="./a.JPG"
                alt="Instagram UzbekHouse"
                width="32"
                height="32"
              />
            </span>
            {t('instagram_uzbekhouse')}
          </a>

          <a
            href="https://www.instagram.com/qarsillamasomsa.ksa"
            target="_blank"
            rel="noopener noreferrer"
            className="btn instagram"
          >
            <span className="icon">
              <img
                src="https://avatars.mds.yandex.net/get-altay/14165812/2a000001928bb613d236257e9651d8d56e86/L_height"
                alt="Instagram QarsillamaSomsa"
                width="32"
                height="32"
              />
            </span>
            {t('instagram_qarsillama')}
          </a>

          <a
            href="https://t.me/Qarsillamasomsa_uz"
            target="_blank"
            rel="noopener noreferrer"
            className="btn telegram"
          >
            <span className="icon">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Telegram_logo.svg/2048px-Telegram_logo.svg.png"
                alt="Telegram"
                width="32"
                height="32"
              />
            </span>
            {t('telegram')}
          </a>

          <button onClick={openLocation} className="btn location">
            <span className="icon">
              <img
                src="https://img.icons8.com/ios-filled/50/000000/marker.png"
                alt="Location"
                width="32"
                height="32"
              />
            </span>
            {t('location')}
          </button>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="app-container">
      <div className="card">
        <h1>404</h1>
        <p>{t('not_found')}</p>
        <div className="back-link">
          <Link to="/" className="link-text">
            {t('back_home')}
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;