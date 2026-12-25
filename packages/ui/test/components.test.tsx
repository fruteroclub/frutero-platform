import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ArticleHeader, Avatar, BuilderCard, BuilderHeader, Button, CardGrid, MemberBadge, ProjectCard, projectColor, projectColors, ReviewNotice, ReviewStatus, SectionTabs, SiteHeader, StoryCard, StoryCover, Text, TextField, TextLink } from "../src/index";

const html = (el: ReactElement) => renderToStaticMarkup(el);
const attr = (s: string, name: string) => s.match(new RegExp(` ${name}="([^"]*)"`))?.[1];

describe("Button", () => {
  it("is a link when it has somewhere to go", () => {
    expect(html(<Button href="/registro">Regístrate</Button>)).toBe('<a href="/registro" class="fc-button fc-button-primary">Regístrate</a>');
  });
  it("does not submit a form unless asked", () => {
    expect(attr(html(<Button>Guardar</Button>), "type")).toBe("button");
    expect(attr(html(<Button type="submit">Guardar</Button>), "type")).toBe("submit");
  });
  it("keeps the classes of the app next to its own", () => {
    expect(attr(html(<Button kind="quiet" className="mine">x</Button>), "class")).toBe("fc-button fc-button-quiet mine");
  });
});

describe("TextField", () => {
  it("connects the label, the hint and the error to the input", () => {
    const s = html(<TextField label="Enlace" hint="Con https" error="Falta https://" />);
    const input = s.match(/<input[^>]*>/)![0];
    const id = attr(input, "id")!;
    expect(attr(s, "for")).toBe(id);
    expect(attr(input, "aria-invalid")).toBe("true");
    const described = attr(input, "aria-describedby")!.split(" ");
    expect(described).toHaveLength(2);
    for (const d of described) expect(s).toContain(`<p id="${d}"`);
  });
  it("is not invalid and describes nothing when there is nothing to say", () => {
    const s = html(<TextField label="Nombre" />);
    expect(s).not.toContain("aria-");
  });
  it("gives two fields different ids", () => {
    const ids = [...html(<><TextField label="a" /><TextField label="b" /></>).matchAll(/<input[^>]* id="([^"]*)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(2);
  });
});

describe("Text", () => {
  it("has a default element, and `as` changes it without changing the look", () => {
    expect(html(<Text look="section">x</Text>)).toBe('<h2 class="fc-text fc-text-section">x</h2>');
    expect(html(<Text look="section" as="h3">x</Text>)).toBe('<h3 class="fc-text fc-text-section">x</h3>');
  });
});

describe("badges", () => {
  it("always show their word, and hide the icon from screen readers", () => {
    for (const s of [html(<MemberBadge label="Miembro" />), html(<ReviewStatus state="rejected" label="Rechazado" />)]) {
      expect(s).toMatch(/<svg[^>]*aria-hidden="true"/);
      expect(s).toMatch(/(Miembro|Rechazado)<\/span>$/);
    }
  });
  it("each review state has its own icon", () => {
    const icons = (["pending", "approved", "rejected", "unpublished"] as const).map((state) => html(<ReviewStatus state={state} label="x" />).match(/ d="([^"]*)"/)![1]);
    expect(new Set(icons).size).toBe(4);
  });
});

it("TextLink keeps the attributes of a link", () => {
  expect(html(<TextLink href="/x" hrefLang="es">x</TextLink>)).toBe('<a href="/x" hrefLang="es" class="fc-link">x</a>');
});

describe("project colour", () => {
  it("never changes for the same id", () => {
    // Fixed values: if this fails, published Projects would change colour.
    expect(["p1", "p2", "p3"].map(projectColor)).toEqual(["violet", "orange", "magenta"]);
  });
  it("uses the five colours about equally", () => {
    const count = Map.groupBy(Array.from({ length: 5000 }, (_, i) => projectColor(`project-${i}`)), (c) => c);
    for (const c of projectColors) expect(count.get(c)!.length).toBeGreaterThan(800);
  });
});

describe("Avatar", () => {
  it("shows two initials without a photo, accents included", () => {
    expect(html(<Avatar name=" ángel de la o " />)).toContain(">ÁD<");
  });
});

describe("ProjectCard", () => {
  const base = { projectId: "p1", name: "Proyecto", tagline: "Qué hace", href: "/proyectos/p1" };
  it("has one link to the Project, and one to the Builder when there is a page", () => {
    const links = (s: string) => [...s.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
    expect(links(html(<ProjectCard {...base} builder={{ name: "Nombre" }} />))).toEqual(["/proyectos/p1"]);
    expect(links(html(<ProjectCard {...base} builder={{ name: "Nombre", href: "/b/x" }} />))).toEqual(["/proyectos/p1", "/b/x"]);
  });
  it("shows the image and the logo, and falls back to the block and the initials", () => {
    const full = html(<ProjectCard {...base} image="/i.png" logo="/l.png" />);
    expect([...full.matchAll(/<img[^>]*src="([^"]*)"/g)].map((m) => m[1])).toEqual(["/i.png", "/l.png"]);
    const bare = html(<ProjectCard {...base} />);
    expect(bare).not.toContain("<img");
    expect(bare).toMatch(/fc-avatar-square">P<\/span>/);
    expect(attr(full, "data-color")).toBe(attr(bare, "data-color"));
  });
  it("shows the badge only for a Member, and no foot without a Builder", () => {
    expect(html(<ProjectCard {...base} builder={{ name: "Nombre", memberLabel: "Miembro" }} />)).toContain("fc-badge-member");
    expect(html(<ProjectCard {...base} builder={{ name: "Nombre" }} />)).not.toContain("fc-badge");
    expect(html(<ProjectCard {...base} />)).not.toContain("fc-card-foot");
  });
});

describe("BuilderCard", () => {
  const base = { name: "Nombre Apellido", handle: "usuario", href: "/b/usuario" };
  it("draws only what the Builder filled in", () => {
    const s = html(<BuilderCard {...base} offers={{ label: "Puedo ayudar con", items: [] }} />);
    expect(s).toContain("@usuario");
    expect(s).not.toContain("Puedo ayudar con");
    expect(s).not.toContain("fc-card-text");
  });
  it("names each help list, so the colour is not the only sign", () => {
    const s = html(<BuilderCard {...base} offers={{ label: "Puedo ayudar con", items: ["Diseño"] }} needs={{ label: "Busco ayuda con", items: ["Ventas"] }} />);
    expect(s).toMatch(/fc-card-offer"><p>Puedo ayudar con<\/p>.*fc-card-need"><p>Busco ayuda con<\/p>/);
  });
});

describe("stories", () => {
  const base = { topic: "tools", topicLabel: "Herramientas", title: "Titular", href: "/n" } as const;
  it("name their topic and link once", () => {
    for (const s of [html(<StoryCover {...base} />), html(<StoryCard {...base} />)]) {
      expect(s).toContain(">Herramientas</span>");
      expect(s.match(/<a /g)).toHaveLength(1);
      expect(s).not.toContain("<img");
    }
  });
});

describe("ArticleHeader", () => {
  const base = { topic: "club", topicLabel: "El club", title: "Titular" } as const;
  it("an Author has a face", () => {
    expect(html(<ArticleHeader {...base} by={{ kind: "author", name: "Nombre Apellido" }} />)).toContain("fc-avatar");
  });
  it("the Newsroom has none, and links to its explanation", () => {
    const s = html(<ArticleHeader {...base} by={{ kind: "newsroom", name: "Redacción Frutero Club", href: "/acerca" }} date={{ label: "24 de diciembre", dateTime: "2026-12-24" }} />);
    expect(s).not.toContain("fc-avatar");
    expect(attr(s, "href")).toBe("/acerca");
    expect(s).toContain('<time dateTime="2026-12-24">');
  });
});

describe("BuilderHeader", () => {
  const base = { name: "Nombre Apellido", handle: "usuario" };
  it("draws only what the Builder filled in", () => {
    const s = html(<BuilderHeader {...base} offers={{ label: "Puedo ayudar con", items: [] }} />);
    for (const part of ["fc-help", "fc-profile-links", "fc-badge", "<img"]) expect(s).not.toContain(part);
  });
  it("marks the links a Builder wrote as not endorsed", () => {
    const s = html(<BuilderHeader {...base} links={[{ label: "Sitio", href: "https://example.com" }]} calendar={{ label: "Agenda", href: "https://example.com/cal" }} />);
    expect(s.match(/rel="ugc nofollow noopener"/g)).toHaveLength(2);
  });
});

it("ReviewNotice carries the reason in the Editor's words", () => {
  const s = html(<ReviewNotice state="rejected" label="Rechazado" title="Corrige y envía otra vez." reason={{ label: "Motivo", text: "El enlace no abre." }} />);
  expect(s).toContain("<blockquote>El enlace no abre.</blockquote>");
  expect(html(<ReviewNotice state="pending" label="En revisión" title="x" />)).not.toContain("blockquote");
});

it("navigation tells screen readers which page is open", () => {
  const links = [{ label: "Builders", href: "/a", current: true }, { label: "Proyectos", href: "/b" }];
  for (const s of [html(<SectionTabs label="Directorio" items={links} />), html(<SiteHeader brand={{ name: "Frutero Club", href: "/" }} navLabel="Secciones" links={links} />)]) {
    expect(s.match(/aria-current="page"/g)).toHaveLength(1);
    expect(s).toMatch(/<nav aria-label="(Directorio|Secciones)"/);
  }
});

describe("CardGrid", () => {
  const cards = (n: number) => Array.from({ length: n }, (_, i) => <article key={i}>c</article>);
  it("invites while the Directory has fewer than six cards", () => {
    expect(html(<CardGrid items={cards(0)} invite="Regístrate" />)).toContain("Regístrate");
    expect(html(<CardGrid items={cards(5)} invite="Regístrate" />)).toContain("fc-grid-few");
    const six = html(<CardGrid items={cards(6)} invite="Regístrate" />);
    expect(six).not.toContain("Regístrate");
    expect(six).not.toContain("fc-grid-few");
  });
});
