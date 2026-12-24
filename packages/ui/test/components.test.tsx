import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Avatar, BuilderCard, Button, MemberBadge, ProjectCard, projectColor, projectColors, ReviewStatus, Text, TextField, TextLink } from "../src/index";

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
