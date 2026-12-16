import React from "react";
import { GuideLinks } from "../../Guide";
import Messengers from "../Messengers";
import styles from "./Footer.module.scss";
import logo from "../../img/logo.svg";

const Footer = () => (
    <footer className={styles.footer}>
        <div className="g-container">
            <div className={styles.columns}>
                <div className={styles.brand}>
                    <a href="#top"><img src={logo} alt="Избушка в Янушках" /></a>
                </div>
                <nav aria-label="Разделы сайта">
                    <h2>Об усадьбе</h2>
                    <a href="#BlockAbout">О доме</a>
                    <a href="#blockPrice">Стоимость</a>
                    <a href="#BlockPhoto">Фотографии</a>
                </nav>
                <div className={styles.contacts}>
                    <h2>Контакты</h2>
                    <a href="tel:+375293482358">+375 29 348-23-58</a>
                    <a href="tel:+375296516568">+375 29 651-65-68</a>
                    <a href="mailto:pavelkminsk@gmail.com">pavelkminsk@gmail.com</a>
                </div>
                <div>
                    <h2>Мессенджеры</h2>
                    <Messengers compact />
                </div>
            </div>
            <div className={styles.bottom}>
                <small>© {new Date().getFullYear()} «Избушка в Янушках»</small>
                <GuideLinks />
                <a href="#top">Наверх <span aria-hidden="true">↑</span></a>
            </div>
        </div>
    </footer>
);

export default Footer;
