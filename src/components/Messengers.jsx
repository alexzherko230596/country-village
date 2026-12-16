import React from "react";
import styles from "./Messengers.module.scss";

const channels = [
    {
        name: "Telegram",
        url: "https://t.me/paphnutiy1976",
        icon: <path d="M3 11.4 20.5 4c1-.4 1.6.1 1.4 1.2l-3 14c-.2 1.1-.9 1.3-1.8.7l-6-4.4c-.5-.4-.5-.7 0-1.2l6.5-6c.4-.4.1-.6-.4-.3l-9.1 5.7c-.4.2-.8.3-1.4.1L3 12.6q-1.5-.5 0-1.2Z" />
    },
    {
        name: "MAX",
        url: "https://max.ru/u/f9LHodD0cOIan0nFv2xv_i9uLR0_JRSccKmsiyuRP8hok_KUe6lvetg1PVo",
        icon: <path fillRule="evenodd" d="M12 2a10 10 0 1 1-5.2 18.55c-1.2.6-2.7.95-4.3.8.8-2.1.5-4.4.05-6.65C.9 7.7 5.8 2 12 2Zm0 4.7a5.3 5.3 0 0 0-5.2 6.4c.3 1.5 1.2 3.2 2 3.9l.4-1a5.3 5.3 0 1 0 2.8-9.3Z" />
    },
    {
        name: "WhatsApp",
        url: "https://wa.me/375296516568?s=t",
        icon: <>
            <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M4.1 16.7a9.3 9.3 0 1 1 3.3 3.2L2.8 21Z" />
            <path d="M8 6.8q1-.5 1.6.3l1.2 2.6c.2.6-.4 1-1 1.7a8.6 8.6 0 0 0 3.8 3.3l1.2-1.4q.3-.4.8-.1l2.4 1.2c.4.3.1 1.5-.4 2.1-1.1 1.3-3.1 1.1-5.6-.3-2.6-1.4-5.3-4.6-5.3-6.9 0-1 .6-2 1.3-2.5Z" />
        </>
    }
];

export default function Messengers({ compact = false }) {
    return (
        <div className={compact ? styles.compact : styles.buttons}>
            {channels.map(({ name, url, icon }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                    <span className={styles[name]}>
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
                    </span>
                    {name}
                </a>
            ))}
        </div>
    );
}
