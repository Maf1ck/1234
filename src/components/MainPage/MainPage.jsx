import { useNavigate } from "react-router-dom";
import { useTranslation, Trans } from "react-i18next";
import { useState, useEffect } from "react";
import "./MainPage.css";

export default function Main() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [loggedIn, setLoggedIn] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setLoggedIn(false);
    } else {
      setLoggedIn(true);
    }
  }, []);

  return (
    <section className="main-page">
      <h1>
        <Trans i18nKey="MainPage.title">Почніть навчання</Trans>
      </h1>

      <div className="main-page-content-item">
        <h3>
          <Trans i18nKey="MainPage.studySection.title">Вивчення літер</Trans>
        </h3>
        <p>
          <Trans i18nKey="MainPage.studySection.description">
            Навчіться писати літери правильно, використовуючи інтерактивний
            режим малювання. Система проаналізує ваші спроби та дасть зворотний
            зв'язок щодо точності написання.
          </Trans>
        </p>
        <button
          className="syledButton"
          onClick={() => {
            if (!loggedIn) {
              return navigate("/auth");
            }
            return navigate("/select-language?sketch=true");
          }}
        >
          <Trans i18nKey="MainPage.startButton">Розпочати</Trans>
        </button>
      </div>
      <div className="main-page-content-item">
        <h3>
          <Trans i18nKey="MainPage.reviewSection.title">
            Закріплення вивченого
          </Trans>
        </h3>
        <p>
          <Trans i18nKey="MainPage.reviewSection.description">
            Практикуйте написання літер без підказок, щоб закріпити навички.
            Отримуйте детальний аналіз ваших результатів та покращуйте техніку
            написання.
          </Trans>
        </p>
        <button
          className="syledButton"
          onClick={() => {
            if (!loggedIn) {
              return navigate("/auth");
            }
            return navigate("/select-language?sketch=false");
          }}
        >
          <Trans i18nKey="MainPage.startButton">Розпочати</Trans>
        </button>
      </div>
      <div className="main-page-content-item">
        <h3>
          <Trans i18nKey="MainPage.compareSection.title">Вільний режим</Trans>
        </h3>
        <p>
          <Trans i18nKey="MainPage.compareSection.description">
            Завантажте власні зображення літер для практики. Ідеально підходить
            для роботи з конкретними літерами або спеціальними шрифтами.
          </Trans>
        </p>
        <button
          className="syledButton"
          onClick={() => {
            if (!loggedIn) {
              return navigate("/auth");
            }
            return navigate("/select-language?sketch=free");
          }}
        >
          <Trans i18nKey="MainPage.startButton">Розпочати</Trans>
        </button>
      </div>
    </section>
  );
}
