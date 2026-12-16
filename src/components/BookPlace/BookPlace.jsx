import React, {useState, useRef} from "react";
import classes from './BookPlace.module.scss'
import emailjs from '@emailjs/browser';

const serviceId = process.env.REACT_APP_MAIL_TEMPLATE
const templateId = process.env.REACT_APP_MESSAGE_TEMPLATE
const publicKey = process.env.REACT_APP_USER_NAME

const BookPlace = () => {

    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [isFormSend, setFormSend] = useState(false)
    const [loadingForm, setLoadingForm] = useState(false)
    const [errorText, setErrorText] = useState('')
    const sending = useRef(false)

    const handleForm = async (event) => {
        event.preventDefault()
        if (sending.current) return

        const contactMessage = 'Позвоните нам или напишите в Telegram.'

        if (!serviceId || !templateId || !publicKey) {
            setErrorText('Онлайн-заявки временно недоступны. ' + contactMessage)
            return
        }

        sending.current = true
        setErrorText('')
        setLoadingForm(true)
        let timer
        const timeoutError = new Error('Booking request timed out')
        try {
            const timeout = new Promise((_, reject) => {
                timer = setTimeout(() => reject(timeoutError), 15000)
            })
            await Promise.race([
                emailjs.send(serviceId, templateId, { name, phone }, publicKey),
                timeout
            ])
            setFormSend(true)
        } catch (error) {
            const message = error === timeoutError
                ? 'Не удалось подтвердить отправку заявки. '
                : 'Не удалось отправить заявку. '
            setErrorText(message + contactMessage)
        } finally {
            clearTimeout(timer)
            sending.current = false
            setLoadingForm(false)
        }
    }

    const sendFormAgain = () => {
        setFormSend(false)
        setName('')
        setPhone('')
    }

    return (
        <section className={classes.book} id="BlockBook">
            <div className="g-container">
                <div className={classes.panel}>
                    <img className={classes.photo} src={process.env.PUBLIC_URL + "/gallery/7.webp"} alt="Беседка у пруда на хуторе" loading="lazy" />
                    <div className={classes.contact}>
                        {isFormSend ? (
                            <div role="status">
                                <h3>Спасибо за заявку!</h3>
                                <p>Мы перезвоним, чтобы уточнить даты и условия проживания.</p>
                                <button onClick={sendFormAgain}>Новая заявка</button>
                            </div>
                        ) : (
                            <form onSubmit={handleForm}>
                                <h2>Забронировать дом</h2>
                                <p>Оставьте имя и телефон. Мы перезвоним, чтобы уточнить даты и стоимость.</p>
                                <label>Имя
                                    <input required placeholder="Ваше имя" autoComplete="name" value={name} maxLength={40}
                                        onChange={e => setName(e.target.value)} />
                                </label>
                                <label>Телефон
                                    <input required type="tel" placeholder="+375 (__) ___-__-__" autoComplete="tel" value={phone} maxLength={24}
                                        onChange={e => setPhone(e.target.value)} />
                                </label>
                                {errorText && <p role="alert">{errorText}</p>}
                                <button disabled={loadingForm || !name.trim() || !phone.trim()}>
                                    {loadingForm ? "Отправляем…" : "Отправить заявку"}
                                </button>
                            </form>
                        )}
                        <div className={classes.links}>
                            <a href="https://t.me/paphnutiy1976">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M2 11 21 3q1.6-.6 1.1 1.6L19 20q-.3 1.6-2 .6l-7-5.2 7.6-7.1q.7-.8-.4-.3L7.5 14 2 12.3q-1.6-.6 0-1.3Z"/>
                                </svg>
                                @paphnutiy1976
                            </a>
                            <div>
                                <a href="tel:+375293482358">+375 29 348-23-58</a>
                                <a href="tel:+375296516568">+375 29 651-65-68</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BookPlace
