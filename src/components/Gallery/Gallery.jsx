import React, { useEffect, useRef, useState } from "react";
import styles from "./Gallery.module.scss";

const groups = {
    Дом: [29, 28, 30, 35, 33, 18],
    Интерьер: [14, 9, 10, 16, 11, 1],
    Баня: [4, 17],
    Территория: [22, 24, 3, 8, 0, 12, 13, 23, 26, 7, 2, 25, 6, 5],
    Зима: [20, 15, 34, 27, 31, 32],
};

const photos = [
    [29, "Дом в Янушках летом"],
    [28, "Дом в вечернем солнце"],
    [30, "Подъезд к дому"],
    [35, "Клумба под окнами"],
    [33, "Дом на опушке леса"],
    [18, "Сад вдоль дома"],
    [14, "Гостиная с кухней"],
    [9, "Кресла у панорамных окон"],
    [10, "Обеденный стол рядом с камином"],
    [16, "Столовая и печь-камин"],
    [11, "Спальня в солнечный день"],
    [1, "Спальня с красным покрывалом"],
    [4, "Комната отдыха в бане"],
    [17, "Душевая в бане"],
    [22, "Беседка с занавесками"],
    [24, "Деревянная мебель в беседке"],
    [3, "Мангал под навесом"],
    [8, "Гриль на участке"],
    [0, "Беседка у леса"],
    [12, "Беседка и качели у воды"],
    [13, "Гамак у беседки на закате"],
    [23, "Вид от дома на беседку"],
    [26, "Лужайка у пруда"],
    [7, "Вид на беседку и пруд"],
    [2, "Мостик на пруду"],
    [25, "Камень с надписью"],
    [6, "Сосновый лес рядом с хутором"],
    [5, "Сосны на фоне неба"],
    [20, "Пруд зимой"],
    [15, "Лебеди на зимней реке"],
    [34, "Дом под снегом"],
    [27, "Новогодняя ель во дворе"],
    [31, "Зимний вечер на хуторе"],
    [32, "Праздничная подсветка сада"],
].map(([id, alt]) => ({
    id,
    src: `${process.env.PUBLIC_URL}/gallery/${id}.webp`,
    alt,
}));

const featured = [29, 14, 7, 4, 31].map(id => photos.find(photo => photo.id === id));

export default function Gallery() {
    const dialog = useRef(null);
    const touch = useRef(null);
    const [group, setGroup] = useState("Все");
    const [index, setIndex] = useState(null);
    const [opened, setOpened] = useState(false);
    const [zoom, setZoom] = useState(false);
    const items = group === "Все" ? photos : photos.filter(p => groups[group].includes(p.id));
    const current = items[index];

    useEffect(() => {
        const element = dialog.current;
        return () => element.close();
    }, []);

    function select(next) {
        setZoom(false);
        setIndex(next);
    }

    function open(photo) {
        setGroup("Все");
        select(photo ? photos.indexOf(photo) : null);
        setOpened(true);
        dialog.current.showModal();
    }

    function move(step) {
        select((index + step + items.length) % items.length);
    }

    function swipe(event) {
        const start = touch.current;
        touch.current = null;
        if (!start || zoom) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) move(dx < 0 ? 1 : -1);
    }

    return (
        <section id="BlockPhoto" className={styles.gallery}>
            <div className="g-container">
                <h2>Фотографии хутора</h2>
                <div className={styles.preview}>
                    {featured.map(photo => (
                        <button key={photo.id} onClick={() => open(photo)}>
                            <img src={photo.src} alt={photo.alt} loading="lazy" />
                        </button>
                    ))}
                </div>
                <button className={styles.show} onClick={() => open()}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z" />
                    </svg>
                    Показать все {photos.length} фото
                </button>
            </div>
            <dialog onClose={() => setOpened(false)} ref={dialog} className={styles.dialog} aria-label="Фотографии хутора"
                onKeyDown={event => {
                    if (!current || zoom) return;
                    if (event.key === "ArrowRight") move(1);
                    if (event.key === "ArrowLeft") move(-1);
                }}>
                <div className={styles.toolbar}>
                    {current ? <button onClick={() => select(null)}>
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 4 8 12l8 8" />
                        </svg>
                        К фото
                    </button> : <strong>Фотографии</strong>}
                    {current && <span aria-live="polite">{index + 1} / {items.length}</span>}
                    {current && <button aria-label={zoom ? "Уменьшить" : "Увеличить"} onClick={() => setZoom(!zoom)}>{zoom ? "−" : "+"}</button>}
                    <button aria-label="Закрыть" onClick={() => dialog.current.close()}>×</button>
                </div>
                {current ? <>
                    <div className={styles.stage} key={current.id} data-zoom={zoom}
                        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
                        onTouchEnd={swipe}>
                        <img src={current.src} alt={current.alt} onClick={() => setZoom(!zoom)} />
                    </div>
                    <div className={styles.controls}>
                        <button aria-label="Предыдущее фото" onClick={() => move(-1)}>
                            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 4 8 12l8 8" />
                            </svg>
                        </button>
                        <span>{current.alt}</span>
                        <button aria-label="Следующее фото" onClick={() => move(1)}>
                            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M8 4l8 8-8 8" />
                            </svg>
                        </button>
                    </div>
                </> : <>
                    <div className={styles.filters}>
                        {["Все", ...Object.keys(groups)].map(name => (
                            <button key={name} aria-pressed={group === name} onClick={() => setGroup(name)}>{name}</button>
                        ))}
                    </div>
                    <div className={styles.grid} key={group}>
                        {opened && items.map((photo, i) => (
                            <button key={photo.id} onClick={() => select(i)}>
                                <img src={photo.src} alt={photo.alt} loading="lazy" />
                            </button>
                        ))}
                    </div>
                </>}
            </dialog>
        </section>
    );
}
