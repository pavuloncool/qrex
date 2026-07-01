export const site = {
  name: "QRex",
  domain: "qrex.pl",
  tagline: "Nieznikające kody QR i proste linki dla małych firm.",
  description:
    "Prosty system do trwałych kodów QR, krótkich linków i mierzenia skuteczności materiałów offline.",
  nav: [
    { label: "Kod QR", href: "/kod-qr" },
    { label: "Generator", href: "/generator-kodow-qr" },
    { label: "Crash course", href: "/poradnik" },
    { label: "Waitlist", href: "/waitlist" },
  ],
  footer: [
    { label: "Polityka prywatności", href: "/privacy" },
    { label: "Regulamin", href: "/terms" },
    { label: "Dla kogo", href: "/dla-kogo" },
    { label: "Funkcje", href: "/funkcje" },
  ],
  links: {
    home: "/",
    login: "/login",
    register: "/register",
    account: "/account",
    waitlist: "/waitlist",
    course: "/poradnik/qr-crash-course",
  },
} as const;

export type SiteNavItem = (typeof site.nav)[number];
