import {
  Mail,
  MapPin,
  Phone,
  Send
} from "lucide-react";
import portrait from "../../../assets/portrait.jpg";
import { profile } from "../../../portfolio";
import "./Hero.less";

function SocialLinks() {
  return (
    <div
      className="social-links"
      aria-label="Способы связи"
    >
      <a
        className="icon-button"
        href={profile.telegram}
        target="_blank"
        rel="noreferrer"
        aria-label="Telegram"
        title="Telegram"
      >
        <Send aria-hidden="true" />
      </a>
      <a
        className="icon-button"
        href={`mailto:${profile.email}`}
        aria-label="Электронная почта"
        title="Электронная почта"
      >
        <Mail aria-hidden="true" />
      </a>
      <a
        className="icon-button"
        href={profile.phoneLink}
        aria-label="Позвонить"
        title="Позвонить"
      >
        <Phone aria-hidden="true" />
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section
      className="hero section"
      aria-labelledby="hero-heading"
    >
      <div className="container hero-inner">
        <div className="hero-content">
          <h1 id="hero-heading">
            Привет, я{" "}
            <span className="hero-name">
              Мухаммад{" "}
              <span
                className="wave"
                aria-hidden="true"
              >
                👋
              </span>
            </span>
          </h1>
          <p>
            Я фронтенд-разработчик.
            Создаю веб-интерфейсы на
            React/TypeScript и мобильные
            приложения на React Native.
            Сейчас развиваю
            B2B-приложение с
            микрофронтендами и работаю
            над производительностью
            интерфейса.
          </p>
          <ul className="hero-meta">
            <li>
              <MapPin
                size={22}
                aria-hidden="true"
              />
              {profile.city}
            </li>
            <li>
              <span
                className="status-icon"
                aria-hidden="true"
              />
              {profile.format}
            </li>
          </ul>
          <SocialLinks />
        </div>
        <div className="portrait portrait-hero">
          <img
            src={portrait}
            width="231"
            height="500"
            alt={profile.name}
          />
        </div>
      </div>
    </section>
  );
}
