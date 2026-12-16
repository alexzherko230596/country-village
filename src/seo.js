import pages from "./pages.json";

const origin = "https://syla.by";
export const page = pages.find(item => item.path === window.location.pathname.replace(/\/?$/, "/")) || pages[0];

export function setMetadata() {
    const url = origin + page.path;
    const image = origin + "/preview.jpg";
    document.title = page.title;
    document.querySelector('meta[name="description"]').content = page.description;
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url;
    document.head.append(canonical);
    const tags = {
        "og:type": "website", "og:locale": "ru_BY", "og:site_name": "Избушка в Янушках",
        "og:url": url, "og:title": page.title, "og:description": page.description,
        "og:image": image, "og:image:width": "1200", "og:image:height": "630",
        "og:image:alt": "Дом в Янушках у леса", "twitter:card": "summary_large_image",
        "twitter:title": page.title, "twitter:description": page.description, "twitter:image": image
    };
    Object.entries(tags).forEach(([key, value]) => {
        const tag = document.createElement("meta");
        tag.setAttribute(key.startsWith("og:") ? "property" : "name", key);
        tag.content = value;
        document.head.append(tag);
    });
    const data = document.createElement("script");
    data.type = "application/ld+json";
    data.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "LodgingBusiness", "@id": origin + "/#house", name: "Избушка в Янушках",
                url: origin + "/", image, telephone: ["+375293482358", "+375296516568"],
                email: "pavelkminsk@gmail.com", priceRange: "от 280 BYN",
                address: { "@type": "PostalAddress", addressLocality: "Янушки", addressRegion: "Минская область", addressCountry: "BY" },
                geo: { "@type": "GeoCoordinates", latitude: 53.643926, longitude: 26.79025 },
                petsAllowed: "По договорённости за дополнительную плату"
            },
            {
                "@type": "WebPage", name: page.title, url, description: page.description,
                inLanguage: "ru", about: { "@id": origin + "/#house" }
            }
        ]
    });
    document.head.append(data);
}
