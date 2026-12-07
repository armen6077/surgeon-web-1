export const navItems = [
  { key: "about", href: "/about" },
  { key: "procedures", href: "/procedures" },
  { key: "results", href: "/results" },
  { key: "prices", href: "/prices" },
  { key: "contacts", href: "/contacts" },
] as const;

export const bookingHref = "/contacts#booking";

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
