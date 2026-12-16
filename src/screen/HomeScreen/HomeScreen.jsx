import Stay from './Stay';
import React from "react";
import classes from './HomeScreen.module.scss'
import { Header } from "../../components/Header/Header";
import Gallery from "../../components/Gallery/Gallery";
import { Map } from "../../components/Map/Map";
import BookPlace from "../../components/BookPlace/BookPlace";
import Footer from "../../components/Footer/Footer";
import Price from "../../components/Price/Price";
export const HomeScreen = () => {
    return(
        <div className={classes.home}>
            <div className="g-wrapperScreens">
                <Header />
                <section className={classes.hero} id="top">
                    <div className="g-container">
                        <h1>
                            Избушка{' '}
                            <em>в Янушках
                                <svg aria-hidden="true" viewBox="0 0 64 58" fill="none" stroke="currentColor"
                                    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 32 28 11l25 21M9 27v25h38V27M4 52h51M36 17v-6h7v12" />
                                    <path d="M39 6c-3-5 5-2 8-4M23 52V35h10v17M15 33h4m-4 6h4m-4 6h4m18-12h4m-4 6h4m-4 6h4" />
                                    <circle cx="28" cy="25" r="3" />
                                </svg>
                            </em>
                        </h1>
                        <p>Уютный дом у реки Сулы на опушке соснового леса</p>
                        <span>58 км от МКАД · До 6 гостей · Баня на дровах</span>
                        <div className={classes.actions}>
                            <a href="#BlockBook">Забронировать</a>
                            <a href="#BlockPhoto">Смотреть фото</a>
                        </div>
                    </div>
                </section>
                <section id="BlockAbout" className={classes.about}>
                    <div className="g-container">
                        <dl>
                            <div><dt>Площадь дома</dt><dd>70 м²</dd></div>
                            <div><dt>Участок</dt><dd>25 соток</dd></div>
                            <div><dt>До леса</dt><dd>50 м</dd></div>
                            <div><dt>До реки Сулы</dt><dd>70 м</dd></div>
                        </dl>
                        <div className={classes.welcome}>
                            <img src={process.env.PUBLIC_URL + "/welcome.webp"} alt="Гамак и беседка у леса" loading="lazy" />
                            <div>
                                <h2>Добро пожаловать на наш хутор!</h2>
                                <p>От Минска до Янушек меньше часа езды. За домом начинается сосновый лес, а в нескольких минутах ходьбы течёт Сула.</p>
                                <p>Дом и участок будут только в вашем распоряжении. Здесь можно провести день у воды, растопить баню и собраться вечером у камина.</p>
                            </div>
                        </div>
                        <Stay />
                    </div>
                </section>
                <Price />
               <Gallery />
               <Map />
               <BookPlace />
               <Footer />
            </div>
        </div>
    )
}
