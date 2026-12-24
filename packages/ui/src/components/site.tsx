import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";

type NavLink = { label: string; href: string; current?: boolean };
type Brand = { name: string; href: string; logo?: string };

const links = (items: NavLink[]) => (
  <ul>{items.map(({ label, href, current }) => <li key={href}><a href={href} aria-current={current ? "page" : undefined}>{label}</a></li>)}</ul>
);
const brandLink = ({ name, href, logo }: Brand) => (
  <a href={href} className="fc-brand">{logo && <img src={logo} alt="" width={32} height={32} />}{name}</a>
);

export type SiteHeaderProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  brand: Brand;
  /** Names the navigation for screen readers. */
  navLabel: string;
  links: NavLink[];
  /** The date of the Issue on the page. */
  date?: { label: string; dateTime: string };
  /** "Entrar", or the Panel for a Person with a session. */
  account?: { label: string; href: string };
  /** The first link for a keyboard: it jumps over the navigation. */
  skip?: { label: string; href: string };
};

/** It needs no script: on a phone the sections go to a second row instead of behind a menu button. */
export function SiteHeader({ brand, navLabel, links: items, date, account, skip, className, ...props }: SiteHeaderProps) {
  return (
    <header {...props} className={cx("fc-site-header", "fc-black", className)}>
      {skip && <a href={skip.href} className="fc-skip">{skip.label}</a>}
      <div className="fc-width">
        {brandLink(brand)}
        <nav aria-label={navLabel}>{links(items)}</nav>
        {date && <time dateTime={date.dateTime}>{date.label}</time>}
        {account && <a href={account.href} className="fc-account">{account.label}</a>}
      </div>
    </header>
  );
}

export type SiteFooterProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  brand: Brand;
  /** One line that says what the site is. */
  line?: string;
  navLabel: string;
  links: NavLink[];
  note?: string;
};

export function SiteFooter({ brand, line, navLabel, links: items, note, className, ...props }: SiteFooterProps) {
  return (
    <footer {...props} className={cx("fc-site-footer", "fc-black", className)}>
      <div className="fc-width">
        <div>{brandLink(brand)}{line && <p>{line}</p>}</div>
        <nav aria-label={navLabel}>{links(items)}</nav>
        {note && <small>{note}</small>}
      </div>
    </footer>
  );
}

export type SectionTabsProps = Omit<HTMLAttributes<HTMLElement>, "children"> & { label: string; items: (NavLink & { count?: number })[] };

/** Tabs that are links, so each one has its own address and works without a script. */
export function SectionTabs({ label, items, className, ...props }: SectionTabsProps) {
  return (
    <nav {...props} aria-label={label} className={cx("fc-tabs", className)}>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}{item.count !== undefined && <> <small>{item.count}</small></>}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export type SectionProps = HTMLAttributes<HTMLElement> & {
  ground: "black" | "paper";
  /** "reading" is one column for text. */
  width?: "page" | "reading";
  as?: "section" | "main" | "div" | "article";
};

/** A full-width band of the page with its content in the centre. */
export function Section({ ground, width = "page", as: Tag = "section", className, children, ...props }: SectionProps) {
  return <Tag {...props} className={cx("fc-section", `fc-${ground}`, className)}><div className={cx("fc-width", width === "reading" ? "fc-width-reading" : undefined)}>{children}</div></Tag>;
}
