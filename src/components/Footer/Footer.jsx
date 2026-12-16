import React from "react";
import styles from "./Footer.module.scss";
import logo from "../../img/logo.svg";

const Footer = () => (
    <footer className={styles.footer}>
        <div className="g-container">
            <div className={styles.links}>
                <div>
                    <a href="#top"><img src={logo} alt="Избушка в Янушках" /></a>
                    <a href="#BlockMap">Деревня Янушки ↗</a>
                </div>
                <nav aria-label="Разделы сайта">
                    <a href="#BlockAbout">О доме</a>
                    <a href="#blockPrice">Стоимость</a>
                    <a href="#BlockPhoto">Фотографии</a>
                    <a href="#BlockBook">Бронирование</a>
                </nav>
                <div>
                    <a href="tel:+375293482358">+375 29 348-23-58</a>
                    <a href="tel:+375296516568">+375 29 651-65-68</a>
                    <a href="mailto:pavelkminsk@gmail.com">pavelkminsk@gmail.com</a>
                    <a href="https://t.me/paphnutiy1976">Telegram · @paphnutiy1976</a>
                </div>
            </div>
            <div className={styles.bottom}>
                <small>© {new Date().getFullYear()} «Избушка в Янушках»</small>
                <a href="#top">Наверх ↑</a>
            </div>
        </div>
    </footer>
);

export default Footer;
