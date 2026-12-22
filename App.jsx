import React, { useState } from "react";
import { clinic, services } from "./config";

const content = {
  fr: {
    nav: ["Accueil", "Services", "À propos", "Galerie", "Contact"],
    kicker: "CABINET VÉTÉRINAIRE · BATNA",
    title: "La santé de vos animaux, notre priorité.",
    intro: "Une attention attentive, des conseils clairs et des soins adaptés pour vos compagnons, à chaque étape de leur vie.",
    book: "Demander un rendez-vous", servicesBtn: "Découvrir nos services",
    open: "Disponible 24h/24 · 7j/7",
    serviceK: "NOS SOINS", serviceH: "Une prise en charge complète",
    serviceP: "Des services vétérinaires pensés pour accompagner la santé et le bien-être de vos animaux.",
    aboutK: "À PROPOS", aboutH: "La confiance au cœur des soins",
    aboutP: "Le Cabinet Vétérinaire Batna du Dr Merad Sofiane vous accueille pour accompagner la santé de vos animaux. Chaque visite est l’occasion de vous écouter, de vous conseiller et de proposer une prise en charge adaptée.",
    values: ["Écoute et attention pour chaque propriétaire", "Explications claires et conseils utiles", "Suivi adapté aux besoins de chaque animal"],
    galleryK: "LA VIE DU CABINET", galleryH: "Nos patients en images",
    galleryP: "Quelques compagnons accueillis au cabinet.",
    contactK: "NOUS CONTACTER", contactH: "Besoin d’un conseil ou d’un rendez-vous ?",
    contactP: "Contactez directement le cabinet. Votre demande de rendez-vous sera préparée dans WhatsApp.",
    address: "Adresse", phone: "Téléphone", hours: "Disponibilité", map: "Ouvrir Google Maps",
    name: "Votre nom", pet: "Nom de votre animal", service: "Service souhaité", date: "Date souhaitée", message: "Votre message",
    choose: "Choisir un service", send: "Envoyer la demande sur WhatsApp",
    note: "WhatsApp s’ouvrira avec votre message prérempli. Vérifiez-le puis appuyez sur Envoyer.",
    social: "Retrouvez le cabinet", footer: "Tous droits réservés.",
    aboutTag: "Une présence attentive, jour et nuit"
  },
  ar: {
    nav: ["الرئيسية", "الخدمات", "من نحن", "معرض الصور", "اتصل بنا"],
    kicker: "عيادة بيطرية · باتنة",
    title: "صحة حيواناتكم أولويتنا.",
    intro: "اهتمام ورعاية ونصائح واضحة وتكفل مناسب بحيواناتكم في مختلف مراحل حياتها.",
    book: "طلب موعد", servicesBtn: "اكتشف خدماتنا",
    open: "متوفرون 24 ساعة · 7 أيام في الأسبوع",
    serviceK: "خدماتنا", serviceH: "رعاية بيطرية متكاملة",
    serviceP: "خدمات بيطرية لمرافقة صحة حيواناتكم وراحتها.",
    aboutK: "من نحن", aboutH: "الثقة أساس الرعاية",
    aboutP: "تستقبلكم العيادة البيطرية بباتنة للدكتور مراد سفيان لمرافقة صحة حيواناتكم. نحرص في كل زيارة على الاستماع إليكم وتقديم النصائح والتكفل المناسب بكل حالة.",
    values: ["اهتمام وإصغاء لكل صاحب حيوان", "تفسيرات واضحة ونصائح مفيدة", "متابعة حسب احتياجات كل حيوان"],
    galleryK: "حياة العيادة", galleryH: "مرضانا بالصور",
    galleryP: "بعض الحيوانات التي استقبلتها العيادة.",
    contactK: "اتصلوا بنا", contactH: "هل تحتاجون إلى نصيحة أو موعد؟",
    contactP: "تواصلوا مباشرة مع العيادة. سيتم تجهيز طلب الموعد في واتساب.",
    address: "العنوان", phone: "الهاتف", hours: "التوفر", map: "افتح الموقع في خرائط Google",
    name: "اسمك", pet: "اسم الحيوان", service: "الخدمة المطلوبة", date: "التاريخ المقترح", message: "رسالتك",
    choose: "اختر الخدمة", send: "إرسال الطلب عبر واتساب",
    note: "سيفتح واتساب برسالتك جاهزة. راجعها ثم اضغط إرسال.",
    social: "تابعوا العيادة", footer: "جميع الحقوق محفوظة.",
    aboutTag: "رعاية واهتمام ليلاً ونهاراً"
  },
  en: {
    nav: ["Home", "Services", "About", "Gallery", "Contact"],
    kicker: "VETERINARY CLINIC · BATNA",
    title: "Your animals’ health comes first.",
    intro: "Attentive care, clear advice and thoughtful veterinary support for your companions at every stage of life.",
    book: "Request an appointment", servicesBtn: "Explore our services",
    open: "Available 24 hours · 7 days a week",
    serviceK: "OUR CARE", serviceH: "Complete veterinary support",
    serviceP: "Veterinary services designed to support the health and well-being of your animals.",
    aboutK: "ABOUT US", aboutH: "Trust at the heart of every visit",
    aboutP: "Dr Merad Sofiane’s Veterinary Clinic in Batna welcomes you to support your animals’ health. Every visit is an opportunity to listen, advise and provide care suited to each case.",
    values: ["Attentive listening to every owner", "Clear explanations and useful advice", "Follow-up adapted to each animal"],
    galleryK: "LIFE AT THE CLINIC", galleryH: "Our patients in pictures",
    galleryP: "A few companions welcomed at the clinic.",
    contactK: "CONTACT US", contactH: "Need advice or an appointment?",
    contactP: "Contact the clinic directly. Your appointment request will be prepared in WhatsApp.",
    address: "Address", phone: "Phone", hours: "Availability", map: "Open Google Maps",
    name: "Your name", pet: "Your pet’s name", service: "Service needed", date: "Preferred date", message: "Your message",
    choose: "Choose a service", send: "Send request on WhatsApp",
    note: "WhatsApp will open with your message ready. Review it and press Send.",
    social: "Find the clinic", footer: "All rights reserved.",
    aboutTag: "Attentive care, day and night"
  }
};

const photos = [
  { src: "/images/patient-chien-1.webp", alt: "Chien accueilli au cabinet vétérinaire" },
  { src: "/images/patient-chat.webp", alt: "Chat accueilli au cabinet vétérinaire" },
  { src: "/images/patient-chien-2.webp", alt: "Chiot accueilli au cabinet vétérinaire" },
  { src: "/images/patient-chien-3.webp", alt: "Chien examiné au cabinet vétérinaire" }
];

export default function App() {
  const [lang, setLang] = useState("fr");
  const [form, setForm] = useState({ name: "", pet: "", service: "", date: "", message: "" });
  const t = content[lang];
  const rtl = lang === "ar";
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  const waText = (data) => [
    "Bonjour, je souhaite prendre un rendez-vous pour mon animal.",
    `Nom : ${data.name}`, `Animal : ${data.pet}`, `Service : ${data.service}`,
    `Date souhaitée : ${data.date}`, `Message : ${data.message}`
  ].join("\n");
  const submit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(waText(form))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={rtl ? "app rtl" : "app"} dir={rtl ? "rtl" : "ltr"}>
      <header className="header">
        <a className="brand" href="#home" aria-label={clinic.name}>
          <span className="brand-symbol">✚</span>
          <span className="brand-copy"><strong>Cabinet Vétérinaire</strong><small>BATNA · DR MERAD SOFIANE</small></span>
        </a>
        <nav className="nav">
          {t.nav.map((label, i) => <a key={label} href={`#${["home","services","about","gallery","contact"][i]}`}>{label}</a>)}
        </nav>
        <div className="head-actions">
          <div className="languages" aria-label="Language selector">
            {["fr","ar","en"].map(code => <button key={code} className={lang === code ? "active" : ""} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
          </div>
          <a className="header-cta" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer">{t.book}</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg-orb orb-one"></div><div className="hero-bg-orb orb-two"></div>
          <div className="hero-content">
            <div className="eyebrow"><span></span>{t.kicker}</div>
            <h1>{t.title}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#contact">{t.book}<span>↗</span></a>
              <a className="btn btn-outline" href="#services">{t.servicesBtn}</a>
            </div>
            <div className="open-pill"><span className="pulse"></span>{t.open}</div>
          </div>
          <div className="hero-visual">
            <div className="photo-frame">
              <img src="/images/patient-chien-1.webp" alt="Patient du cabinet vétérinaire" />
              <div className="photo-caption"><span className="caption-icon">♡</span><span><b>Care with kindness</b><small>Dr Merad · Batna</small></span></div>
            </div>
            <div className="floating-note"><span>✦</span><div><b>24/7</b><small>Always here for you</small></div></div>
            <div className="decor-ring"></div>
          </div>
          <div className="hero-bottom"><span>01 — 05</span><span className="bottom-line"></span><span>VETERINARY CARE</span></div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div><div className="eyebrow dark"><span></span>{t.serviceK}</div><h2>{t.serviceH}</h2></div>
            <p>{t.serviceP}</p>
          </div>
          <div className="service-grid">
            {services.map((item, i) => <article className="service-card" key={item.title.fr}>
              <div className="service-top"><span className="service-icon">{item.icon}</span><span className="service-number">0{i+1}</span></div>
              <h3>{item.title[lang]}</h3><p>{item.desc[lang]}</p>
              <span className="service-line"></span>
            </article>)}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-image">
            <img src="/images/patient-chat.webp" alt="Chat patient à la clinique" />
            <div className="about-stamp"><span>♡</span><b>Animal<br/>well-being</b></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span></span>{t.aboutK}</div>
            <h2>{t.aboutH}</h2>
            <p>{t.aboutP}</p>
            <ul>{t.values.map(v => <li key={v}><span>✓</span>{v}</li>)}</ul>
            <div className="about-tag"><span>✦</span>{t.aboutTag}</div>
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="section-heading">
            <div><div className="eyebrow dark"><span></span>{t.galleryK}</div><h2>{t.galleryH}</h2></div>
            <p>{t.galleryP}</p>
          </div>
          <div className="gallery-grid">
            {photos.map((photo, i) => <figure className={`gallery-item gallery-${i+1}`} key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>Cabinet Vétérinaire Batna</figcaption>
            </figure>)}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-intro">
            <div className="eyebrow"><span></span>{t.contactK}</div>
            <h2>{t.contactH}</h2><p>{t.contactP}</p>
            <div className="contact-detail"><span className="detail-icon">⌖</span><div><small>{t.address}</small><b>{clinic.address}</b><a href={clinic.maps} target="_blank" rel="noreferrer">{t.map} ↗</a></div></div>
            <div className="contact-detail"><span className="detail-icon">☎</span><div><small>{t.phone}</small><b>{clinic.phone}</b><a href={`tel:${clinic.phone.replaceAll(" ","")}`}>{clinic.phone}</a></div></div>
            <div className="contact-detail"><span className="detail-icon">◷</span><div><small>{t.hours}</small><b>{clinic.hours}</b></div></div>
            <div className="socials"><span>{t.social}</span><a href={clinic.facebook} target="_blank" rel="noreferrer">Facebook ↗</a><a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={`mailto:${clinic.email}`}>Email ↗</a></div>
          </div>
          <form className="booking-form" onSubmit={submit}>
            <div className="form-title">{t.book}</div>
            <label>{t.name}<input required value={form.name} onChange={e=>set("name",e.target.value)} /></label>
            <label>{t.pet}<input required value={form.pet} onChange={e=>set("pet",e.target.value)} /></label>
            <label>{t.service}<select value={form.service} onChange={e=>set("service",e.target.value)} required><option value="">{t.choose}</option>{services.map(s=><option key={s.title.fr} value={s.title[lang]}>{s.title[lang]}</option>)}</select></label>
            <label>{t.date}<input type="date" value={form.date} onChange={e=>set("date",e.target.value)} /></label>
            <label>{t.message}<textarea rows="3" value={form.message} onChange={e=>set("message",e.target.value)} /></label>
            <button className="btn btn-gold submit-btn" type="submit">{t.send}<span>↗</span></button>
            <small className="form-note">{t.note}</small>
          </form>
        </section>

        <section className="map-section">
          <iframe title="Localisation Cabinet Vétérinaire Batna" src="https://www.google.com/maps?q=H53C%2BJVF%2C%20Batna%2C%20Algeria&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-symbol">✚</span><span className="brand-copy"><strong>Cabinet Vétérinaire</strong><small>BATNA · DR MERAD SOFIANE</small></span></a>
        <span>© {new Date().getFullYear()} · {t.footer}</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      <a className="whatsapp-float" href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite prendre un rendez-vous pour mon animal.")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">☏<span>WhatsApp</span></a>
    </div>
  );
}