import React from "react";
import styles from "./Price.module.scss";

const Price = () => (
    <section className={styles.price} id="blockPrice" aria-labelledby="price-title">
        <div className="g-container">
            <h2 id="price-title">Стоимость</h2>
            <div className={styles.layout}>
                <div className={styles.house}>
                    <h3>Аренда дома</h3>
                    <dl>
                        <div>
                            <dt>Будни <small>Понедельник — четверг</small></dt>
                            <dd>280 <span>BYN</span></dd>
                        </div>
                        <div>
                            <dt>Выходные <small>Пятница — воскресенье</small></dt>
                            <dd>320 <span>BYN</span></dd>
                        </div>
                        <div>
                            <dt>Праздники</dt>
                            <dd className={styles.holiday}>По договорённости</dd>
                        </div>
                    </dl>
                    <a href="#BlockBook">Забронировать дом
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M3 12h17m-7-7 7 7-7 7" />
                        </svg>
                    </a>
                </div>
                <div className={styles.sauna}>
                    <img src={`${process.env.PUBLIC_URL}/gallery/4.webp`} loading="lazy" alt="Комната отдыха в бане" />
                    <span>Оплачивается отдельно</span>
                    <h3>Баня на дровах</h3>
                    <p>220 BYN <small>за сутки</small></p>
                </div>
            </div>
        </div>
    </section>
);

export default Price;
