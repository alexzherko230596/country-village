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
                            <svg aria-hidden="true" viewBox="0 0 116 54" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M3 49Q38 22 111 12M23 36Q30 19 52 5M37 30L68 4M54 25L83 5M70 20L98 6M86 17L108 9M24 36Q40 34 62 47M40 29L78 41M56 24L94 34M73 19L103 26M88 16L112 19" />
                            </svg>
                            <em>в Янушках</em>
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
