const ga = process.env.REACT_APP_GA_ID;
const counter = Number(process.env.REACT_APP_METRIKA_ID);

function load(src) {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.append(script);
}

export function startAnalytics() {
    if (!ga && !counter) return;
    window.addEventListener("analytics-consent", () => {
        if (/^G-[A-Z0-9]+$/.test(ga)) {
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer.push(arguments); };
            window.gtag("js", new Date());
            window.gtag("config", ga);
            load("https://www.googletagmanager.com/gtag/js?id=" + ga);
        }
        if (Number.isSafeInteger(counter) && counter > 0) {
            window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
            window.ym.l = Date.now();
            window.ym(counter, "init", { webvisor: false });
            load("https://mc.yandex.ru/metrika/tag.js");
        }
    }, { once: true });
    document.addEventListener("click", event => {
        const href = event.target.closest("a")?.getAttribute("href") || "";
        if (href.startsWith("tel:")) track("phone_click");
        if (href.startsWith("https://t.me/")) track("telegram_click");
        if (href.startsWith("https://max.ru/")) track("max_click");
        if (href.startsWith("https://wa.me/")) track("whatsapp_click");
        if (href.includes("google.com/maps/dir/")) track("route_click");
    });
}

export function track(name) {
    window.gtag?.("event", name);
    if (counter) window.ym?.(counter, "reachGoal", name);
}
