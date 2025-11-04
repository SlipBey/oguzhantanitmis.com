export type Lang = "tr" | "en";
export type Dict = Record<string, Record<Lang, string>>;

export const dict: Dict = {
  "nav.about": { tr: "Hakkımda", en: "About" },
  "nav.projects": { tr: "Projeler", en: "Projects" },
  "nav.contact": { tr: "İletişim", en: "Contact" },
  "hero.cta.featured": { tr: "Öne Çıkan Projeler", en: "Featured Projects" },
  "hero.cta.contact": { tr: "İletişime Geç", en: "Contact Me" },
  "hero.badge": {
    tr: "Yeni sistemler ve altyapılar geliştiriyorum",
    en: "Building new systems and infrastructures",
  },
  "hero.title": {
    tr: "Sistem Yöneticisi ve Network Uzmanı. Oyun altyapılarını ölçekliyorum.",
    en: "System Administrator & Network Specialist. Scaling gaming infrastructures.",
  },
  "hero.subtitle": {
    tr: "Sunucu yönetimi, ağ sistemleri ve oyun teknolojileri üzerine çalışıyorum. Performans, güvenlik ve sürdürülebilirlik odaklıyım.",
    en: "Focused on server management, network systems, and gaming technologies. Prioritizing performance, security, and sustainability.",
  },
  "home.kicker.featured": { tr: "Öne Çıkanlar", en: "Featured" },
  "home.title.featured": {
    tr: "Teknik projelerim ve yönetim deneyimlerim",
    en: "Technical projects and management experience",
  },
  "home.subtitle.featured": {
    tr: "Yüksek performanslı oyun altyapıları ve IT çözümleri.",
    en: "High-performance gaming infrastructures and IT solutions.",
  },
  "home.kicker.about": { tr: "Bio", en: "Bio" },
  "home.title.about": { tr: "Kısaca ben", en: "About me" },
  "home.subtitle.about": {
    tr: "Sistem yöneticiliği, ağ yönetimi ve oyun sunucusu mimarisi üzerine odaklanıyorum.",
    en: "I focus on system administration, network management, and game server architecture.",
  },
  "home.kicker.contact": { tr: "İletişim", en: "Contact" },
  "home.title.contact": {
    tr: "Birlikte çalışalım mı?",
    en: "Shall we work together?",
  },
  "home.subtitle.contact": {
    tr: "Teknik destek, proje danışmanlığı veya altyapı kurulumları için ulaşın.",
    en: "Reach out for technical support, project consulting, or infrastructure setups.",
  },
  "home.about.b1": {
    tr: "Sunucu yapılandırmalarını güvenli, optimize ve ölçeklenebilir şekilde kurarım.",
    en: "I build secure, optimized, and scalable server configurations.",
  },
  "home.about.b2": {
    tr: "Ağ sistemlerini tasarlar, izler ve performans odaklı optimize ederim.",
    en: "I design, monitor, and optimize network systems for performance.",
  },
  "home.about.b3": {
    tr: "Oyun altyapılarını yönlendirir, topluluk odaklı büyümeyi desteklerim.",
    en: "I manage gaming infrastructures and foster community-driven growth.",
  },
  "home.about.focus": { tr: "Uzmanlık Alanlarım", en: "Expertise Areas" },
  "home.contact.emailCta": { tr: "E-posta Gönder", en: "Send Email" },
  "home.contact.pageCta": { tr: "İletişim Sayfası", en: "Contact Page" },
  "projects.kicker": { tr: "Projeler", en: "Projects" },
  "projects.title": {
    tr: "Aktif ve geçmiş projeler",
    en: "Active and past projects",
  },
  "projects.morvadi.title": {
    tr: "Morvadi – Gelişmiş oyun sunucusu altyapısı",
    en: "Morvadi – Advanced Game Server Infrastructure",
  },
  "projects.morvadi.desc": {
    tr: "Aktif olarak yönettiğim yüksek performanslı Minecraft sunucusu projesi. Dağıtık yapı, Redis senkronizasyonu ve özel yönetim araçları içerir.",
    en: "My active project: a high-performance Minecraft server network featuring distributed architecture, Redis synchronization, and custom management tools.",
  },
  "projects.oyunlayici.title": {
    tr: "Oyunlayici.com – Teknik Birim Üyesi",
    en: "Oyunlayici.com – Technical Team Member",
  },
  "projects.oyunlayici.desc": {
    tr: "Oyun ve altyapı teknolojilerinde aktif olarak görev aldığım platform. Sunucu optimizasyonu, güvenlik yapılandırmaları ve ağ yönetimi sağlıyorum.",
    en: "A platform where I actively contribute to gaming and infrastructure technologies, handling server optimization, security configurations, and network management.",
  },

  "projects.lydoria.title": {
    tr: "Lydoria – Minecraft Sunucusu",
    en: "Lydoria – Minecraft Server",
  },
  "projects.lydoria.desc": {
    tr: "Tamamıyla özelleştirilmiş sistemler, eklentiler ve ekonomik yapı ile yönetilen bir oyun projesi.",
    en: "A custom-built Minecraft project managed with tailored systems, plugins, and economy design.",
  },
  "projects.soulcraft.title": {
    tr: "SoulCraft – Oyun Sunucusu",
    en: "SoulCraft – Game Server",
  },
  "projects.soulcraft.desc": {
    tr: "İlk yönetim deneyimlerimden biri; oyun içi ekonomi, performans ve topluluk odaklı bir yapı kuruldu.",
    en: "One of my first management experiences; built around performance, economy, and community focus.",
  },
  "about.kicker": { tr: "Hakkımda", en: "About" },
  "about.title": { tr: "Ben kimim?", en: "Who am I?" },
  "about.subtitle": {
    tr: "Sistem yöneticisi, network uzmanı ve oyun teknolojileri geliştiricisi.",
    en: "System administrator, network specialist, and game tech developer.",
  },
  "about.p1": {
    tr: "Oyun altyapıları, sunucu güvenliği ve ağ sistemleri üzerinde çalışıyorum. Oyunlayici.com teknik biriminde görev alarak profesyonel deneyim kazandım.",
    en: "I work on game infrastructures, server security, and network systems. I’ve gained professional experience as part of the technical team at Oyunlayici.com.",
  },
  "about.p2": {
    tr: "Lydoria ve SoulCraft projelerinde sistem yönetimi yaptım. Şu anda Morvadi projesinin tüm teknik altyapısını yönetiyorum.",
    en: "I’ve managed systems for projects like Lydoria and SoulCraft. Currently, I manage the entire technical infrastructure of the Morvadi project.",
  },
  "about.p3": {
    tr: "Hedefim, sürdürülebilir, yüksek performanslı ve güvenli altyapılar kurarak oyunculara en iyi deneyimi sunmak.",
    en: "My goal is to build sustainable, high-performance, and secure infrastructures that provide the best possible experience for players.",
  },
  "contact.kicker": { tr: "İletişim", en: "Contact" },
  "contact.title": { tr: "İletişime Geç", en: "Get in Touch" },
  "contact.subtitle": {
    tr: "Projeler, işbirlikleri veya danışmanlık için bana yazın.",
    en: "Contact me for collaborations, projects, or consulting.",
  },
  "contact.name": { tr: "İsim", en: "Name" },
  "contact.email": { tr: "E-posta", en: "Email" },
  "contact.message": { tr: "Mesaj", en: "Message" },
  "contact.placeholder.name": {
    tr: "Oğuzhan Tanıtmış",
    en: "Oguzhan Tanitmis",
  },
  "contact.placeholder.email": {
    tr: "oguzhan@tanitmis.com",
    en: "oguzhan@tanitmis.com",
  },
  "contact.placeholder.message": {
    tr: "Kısa bir mesaj yazın",
    en: "Write a short message",
  },
  "contact.submit": { tr: "E-posta Oluştur", en: "Create Email" },
  "contact.note": {
    tr: "Form, e-posta istemcinizi açar.",
    en: "Form opens your email client.",
  },
  "footer.madeby": {
    tr: "Tasarım ve geliştirme",
    en: "Design and development",
  },
  "footer.by": { tr: "tarafından yapıldı.", en: "by." },
  "footer.rights": { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
};
