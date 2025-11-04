import { IconType } from "react-icons";
import { FaDiscord } from "react-icons/fa6";
import { FiGithub, FiInstagram, FiMail } from "react-icons/fi";

export type Project = {
  id: string;
  href: string;
  image: string;
  tags?: string[];
};

export type Social = { href: string; label: string; icon: IconType };
export type PageLink = { key: "about" | "projects" | "contact"; href: string };

export const email = "mail@oguzhantanitmis.com";

export const pages: PageLink[] = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
];

export const socials: Social[] = [
  { href: "https://discord.gg/zutYQQ4K4Y", label: "Discord", icon: FaDiscord },
  {
    href: "https://github.com/oguzhantanitmis",
    label: "GitHub",
    icon: FiGithub,
  },
  {
    href: "https://www.instagram.com/oguzhantanitmis/",
    label: "Instagram",
    icon: FiInstagram,
  },
  { href: `mailto:${email}`, label: "E-Mail", icon: FiMail },
];

export const projects: Project[] = [
  {
    id: "morvadi",
    href: "https://morvadi.tr/",
    tags: ["Game", "Redis", "Infrastructure"],
    image: "/projects/morvadi.png",
  },
  {
    id: "oyunlayici",
    href: "https://oyunlayici.com/",
    tags: ["Gaming", "Security", "Networking"],
    image: "/projects/oyunlayici.png",
  },
  {
    id: "lydoria",
    href: "https://lydoria.net/",
    tags: ["Minecraft", "Economy", "Plugins"],
    image: "/projects/lydoria.png",
  },
  {
    id: "soulcraft",
    href: "https://soulcraft.network/",
    tags: ["Game", "Community", "Performance"],
    image: "/projects/soulcraft.png",
  },
];
