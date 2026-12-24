import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, MemberBadge, ReviewStatus, Text, TextField, TextLink } from "../src/index";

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
