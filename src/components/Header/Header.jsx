import React, { useEffect, useRef, useState } from "react";
import styles from "./Header.module.scss";
import logo from "../../img/logo.svg";

const links = [
    ["BlockAbout", "О доме"], ["blockPrice", "Стоимость"],
    ["BlockPhoto", "Фото"], ["BlockMap", "Карта"], ["BlockBook", "Бронирование"],
];

export const Header = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const toggle = useRef(null);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    return (
        <header className={styles.header} data-solid={open || scrolled}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
            onKeyDown={e => {
                if (open && e.key === "Escape") {
                    setOpen(false);
                    toggle.current.focus();
                }
            }}>
            <div className={styles.bar}>
                <a href="#top" onClick={() => setOpen(false)}><img src={logo} alt="Избушка в Янушках — на главную" /></a>
                <button ref={toggle} aria-expanded={open} aria-controls="navigation"
                    aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(!open)}>
                    <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d={open ? "M5 5L19 19M19 5L5 19" : "M2 5H22M2 12H22M2 19H22"} />
                    </svg>
                </button>
                <nav id="navigation" aria-label="Основное меню" data-open={open}>
                    {links.map(([id, label]) => (
                        <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
                    ))}
                </nav>
            </div>
        </header>
    );
};
