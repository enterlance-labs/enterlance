import vpn from "./assets/projects/vpn.webp";
import dvizh from "./assets/projects/dvizh.webp";
import shop from "./assets/projects/shop.webp";
import tennis from "./assets/projects/tennis.webp";
import paste from "./assets/projects/paste.webp";
import contacts from "./assets/projects/contacts.webp";
import ripper from "./assets/projects/ripper.webp";
import atlant from "./assets/projects/atlant.webp";

export const projects = [
  {
    id: "vpn",
    name: "Enterlance VPN",
    category: "VPN service",
    description:
      "A VPN for phones, tablets and desktops. The website introduces the app, and the Telegram channel keeps subscribers up to date. We also published an open-source guide to running a Telegram proxy.",
    previews: [{ src: vpn, alt: "Enterlance VPN website with the mobile app" }],
    links: [
      { label: "Visit website", href: "https://enterlancevpn.com" },
      { label: "Telegram channel", href: "https://t.me/enterlancevpn" },
      {
        label: "MTProxy guide",
        href: "https://github.com/enterlance-vpn/mtproxy",
      },
    ],
  },
  {
    id: "dvizh",
    name: "DVIZH VDK",
    category: "Website & shop",
    description:
      "A home for a community of music fans in Vladivostok. The site pairs a photo diary with a map of past meetups. Members can find the next event, buy tickets and order merchandise in the shop.",
    previews: [
      { src: dvizh, alt: "DVIZH VDK community homepage" },
      { src: shop, alt: "DVIZH VDK ticket and merchandise shop" },
    ],
    links: [
      { label: "Community website", href: "https://dvizhvdk.com" },
      { label: "Visit shop", href: "https://shop.dvizhvdk.com" },
    ],
  },
  {
    id: "tennis",
    name: "Simon Kolbasko",
    category: "Personal website",
    description:
      "A personal website for a tennis and padel coach in Khabarovsk. Players can explore Simon’s approach, compare training formats and book a session directly through Telegram.",
    previews: [{ src: tennis, alt: "Simon Kolbasko’s coaching website" }],
    links: [{ label: "Visit website", href: "https://kolbasko.com" }],
  },
  {
    id: "paste",
    name: "Enterlance Paste",
    category: "Web app",
    description:
      "A quick way to move text, code and files from Telegram to a browser. Send a message to the Paste bot, then open it in your browser inbox on another device.",
    previews: [
      { src: paste, alt: "The inbox and reading pane in Enterlance Paste" },
    ],
    links: [{ label: "Open Paste", href: "https://paste.enterlance.com" }],
  },
  {
    id: "sender",
    name: "Enterlance Sender",
    category: "Telegram bot",
    description:
      "A messaging bot for Telegram. The project lives in a private Enterlance Labs repository. Get in touch if you’d like to know more about it.",
    links: [
      { label: "Contact us", href: "https://t.me/vlascut" },
      {
        label: "Private repository",
        href: "https://github.com/enterlance-labs/senderbot",
        private: true,
      },
    ],
  },
  {
    id: "contacts",
    name: "VCF Converter",
    category: "Web tool",
    description:
      "Turn a vCard address book into a list of phone numbers. Upload a .vcf file and choose between a CSV for spreadsheets and a single line of plain text.",
    previews: [{ src: contacts, alt: "VCF Converter file and output options" }],
    links: [
      { label: "Open converter", href: "https://vcf-converter.enterlance.com" },
    ],
  },
  {
    id: "logger",
    name: "Telegram Logger",
    category: "Open source",
    description:
      "Enterlance Telegram User Logger collects activity from chats and groups in a dedicated Telegram group. It keeps a timeline of events in one place so you can review changes across conversations.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/enterlance-labs/etul",
      },
    ],
  },
  {
    id: "currency",
    name: "Currency API",
    category: "Open source",
    description:
      "A small Go API built for Enterlance VPN. It reads official exchange rates from the Bank of Russia and converts amounts between currencies so each app doesn’t need its own conversion logic.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/enterlance-labs/enterlance-currency",
      },
    ],
  },
  {
    id: "archive",
    name: "Archive",
    category: "3 projects",
    description:
      "Earlier projects we no longer maintain. Ripper tracked Minecraft server activity and player reviews. Atlant RP was the website for a private Minecraft roleplay community.",
    previews: [
      { src: ripper, alt: "Enterlance Ripper server directory" },
      { src: atlant, alt: "Atlant RP Minecraft community website" },
    ],
    links: [
      { label: "Enterlance Ripper", href: "https://ripper.enterlance.com" },
      { label: "Atlant RP", href: "https://atlantrp.vercel.app" },
      { label: "Enterlance Stormtrooper" },
    ],
  },
];
