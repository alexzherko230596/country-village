import React, { useState } from "react";

export default function Consent() {
    const [hidden, setHidden] = useState(false);
    if (hidden) return null;
    return (
        <aside className="analytics-choice" aria-label="Настройки аналитики">
            <p>Разрешить Google Analytics и Яндекс Метрике собирать статистику посещений и кликов на этом сайте?</p>
            <button onClick={() => {
                window.dispatchEvent(new Event("analytics-consent"));
                setHidden(true);
            }}>Разрешить</button>
            <button onClick={() => setHidden(true)}>Отказаться</button>
        </aside>
    );
}
