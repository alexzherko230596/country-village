import React from "react";
import pages from "./pages.json";
import "./Guide.scss";

export function GuideLinks({ current }) {
    return (
        <nav className="guide-links" aria-label="Полезное для гостей">
            {pages.slice(1).filter(page => page !== current).map(page =>
                <a key={page.path} href={page.path}>{page.label} ↗</a>
            )}
        </nav>
    );
}

export function Guide({ page }) {
    return (
        <main className="guide">
            <a href="/">← Избушка в Янушках</a>
            <h1>{page.heading}</h1>
            <img src={'/gallery/' + page.image + '.webp'} alt={page.alt} />
            {page.sections.map(([title, body]) => (
                <section key={title}><h2>{title}</h2><p>{body}</p></section>
            ))}
            <a className="guide-book" href="/#BlockBook">Уточнить свободные даты</a>
            <GuideLinks current={page} />
        </main>
    );
}
