// The four main screens of the magazine, with sample data. They prove that @frutero/ui is enough to build them.
// The only styles here are gaps between components: those belong to the page.
import type { CSSProperties, ReactNode } from "react";
import { ArticleBody, ArticleHeader, BuilderCard, BuilderHeader, Button, CardGrid, Invite, ProjectCard, Section, SectionTabs, SiteFooter, SiteHeader, SourceLink, StoryCard, StoryCover, Takeaway, Text } from "@frutero/ui";

const brand = { name: "Frutero Club", href: "/ejemplos/inicio/", logo: "/favicon.svg" };
const today = { label: "Fecha de la edición", dateTime: "2026-12-24" };
const newsroom = { kind: "newsroom", name: "Redacción Frutero Club", href: "#acerca" } as const;
const art = "/ejemplos/arte.svg";
const gap = (size: 6 | 8 | 12): CSSProperties => ({ display: "grid", gap: `var(--fc-space-${size})` });

function Page({ open, children }: { open?: "inicio" | "directorio"; children: ReactNode }) {
  const links = [
    { label: "Inicio", href: "/ejemplos/inicio/", current: open === "inicio" },
    { label: "Ediciones", href: "#ediciones" },
    { label: "Directorio", href: "/ejemplos/directorio/", current: open === "directorio" },
  ];
  return (
    <>
      <SiteHeader brand={brand} navLabel="Secciones" links={links} date={today} account={{ label: "Entrar", href: "#entrar" }} skip={{ label: "Ir al contenido", href: "#contenido" }} />
      <main id="contenido">{children}</main>
      <SiteFooter brand={brand} line="Una línea que dice qué es la revista." navLabel="Pie de página" links={[{ label: "Acerca de", href: "#acerca" }, { label: "Privacidad", href: "#privacidad" }]} note="Página de ejemplo. Todos los datos son de muestra." />
    </>
  );
}

const register = <Invite title="Regístrate como builder" text="Aparece en el directorio y muestra lo que construyes. Un editor revisa cada perfil." action={<Button href="#registro">Regístrate</Button>} />;

export function Inicio() {
  const card = { summary: "El resumen dice en dos renglones qué pasó y por qué le importa a un builder.", detail: "Redacción Frutero Club", href: "/ejemplos/nota/" };
  return (
    <Page open="inicio">
      <Section ground="black" style={{ paddingTop: "var(--fc-space-4)" }}>
        <StoryCover as="h1" topic="club" topicLabel="El club" title="El titular de la nota principal va aquí" summary="Un resumen corto que cuenta la noticia completa, para quien solo tiene un minuto." detail="Redacción Frutero Club" href="/ejemplos/nota/" art={art} />
      </Section>
      <Section ground="paper">
        <div style={gap(12)}>
          <Text look="section">También en esta edición</Text>
          <CardGrid items={[
            <StoryCard key="1" {...card} topic="tools" topicLabel="Herramientas" title="Una herramienta nueva que puedes usar esta semana" art={art} />,
            <StoryCard key="2" {...card} topic="money" topicLabel="Dinero y mercado" title="Una noticia de dinero explicada sin rodeos" art={art} />,
            <StoryCard key="3" {...card} topic="calls" topicLabel="Convocatorias" title="Una convocatoria abierta y su fecha de cierre" art={art} />,
            <StoryCard key="4" {...card} topic="members" topicLabel="Miembros" title="Lo que publicó un miembro del club" />,
            <StoryCard key="5" {...card} topic="tools" topicLabel="Herramientas" title="Otra herramienta, en una nota sin imagen" />,
            <StoryCard key="6" {...card} topic="club" topicLabel="El club" title="Una nota corta sobre el club" />,
          ]} />
          {register}
        </div>
      </Section>
    </Page>
  );
}

export function Nota() {
  return (
    <Page>
      <Section ground="paper" width="reading" as="article">
        <div style={gap(8)}>
          <ArticleHeader topic="tools" topicLabel="Herramientas" title="El titular de la nota, claro y sin exagerar" summary="El resumen cuenta la noticia en dos o tres renglones, para decidir si vale la pena seguir." by={newsroom} date={today} art={art} />
          <ArticleBody topic="tools">
            <p>El primer párrafo dice qué pasó. Usa frases cortas y <a href="#fuente">enlaza la fuente</a> donde aparece el dato.</p>
            <h2>Un subtítulo que avanza la historia</h2>
            <p>El texto va en una sola columna. La letra es grande y el renglón corto, para leer bien en el teléfono.</p>
            <ul><li>Una lista cuando hay pasos o condiciones.</li><li>Cada punto es una idea completa.</li></ul>
            <blockquote>Una cita que merece espacio propio.</blockquote>
            <p>Un comando va así: <code>pnpm run docs</code>.</p>
          </ArticleBody>
          <Takeaway topic="tools" label="Para ti"><p>Lo que puedes hacer hoy con esta noticia, en uno o dos renglones.</p></Takeaway>
          <SourceLink label="Fuente" name="Nombre de la fuente" href="#fuente" />
        </div>
      </Section>
      <Section ground="black" width="reading">
        <div style={gap(6)}>
          <Text look="section">Sigue leyendo</Text>
          <StoryCard topic="money" topicLabel="Dinero y mercado" title="El titular de la siguiente nota" summary="Su resumen, en uno o dos renglones." href="#nota" />
        </div>
      </Section>
    </Page>
  );
}

const offers = { label: "Puedo ayudar con", items: ["Diseño de producto", "Entrevistas con usuarios", "Astro"] };
const needs = { label: "Busco ayuda con", items: ["Ventas", "Contabilidad"] };
const builder = { name: "Nombre Apellido", href: "/ejemplos/builder/", country: "México" };

export function Directorio({ tab }: { tab: "builders" | "proyectos" }) {
  const people = [
    <BuilderCard key="1" {...builder} as="h2" handle="usuario" memberLabel="Miembro" bio="Una biografía corta: qué construye, desde dónde y para quién." offers={offers} needs={needs} />,
    <BuilderCard key="2" {...builder} as="h2" handle="otro" offers={offers} />,
    <BuilderCard key="3" {...builder} as="h2" handle="tercero" bio="Una biografía de un renglón." needs={needs} />,
  ];
  const project = { tagline: "Una línea que dice qué hace y para quién.", href: "#proyecto", builder, as: "h2" as const };
  const projects = [
    <ProjectCard key="1" {...project} projectId="p1" name="Nombre corto" image="/ejemplos/proyecto.svg" logo="/ejemplos/logo.svg" builder={{ ...builder, memberLabel: "Miembro" }} />,
    <ProjectCard key="2" {...project} projectId="p2" name="Un proyecto con un nombre más largo" image="/ejemplos/proyecto.svg" />,
    <ProjectCard key="3" {...project} projectId="p3" name="Sin imagen" logo="/ejemplos/logo.svg" />,
    <ProjectCard key="4" {...project} projectId="p4" name="Sin imagen ni logo" />,
    <ProjectCard key="5" {...project} projectId="p5" name="Con todo" image="/ejemplos/proyecto.svg" logo="/ejemplos/logo.svg" />,
    <ProjectCard key="6" {...project} projectId="p7" name="El sexto" image="/ejemplos/proyecto.svg" logo="/ejemplos/logo.svg" />,
  ];
  return (
    <Page open="directorio">
      <Section ground="black">
        <div style={gap(8)}>
          <Text look="cover">Directorio</Text>
          <SectionTabs label="Directorio" items={[
            { label: "Builders", href: "/ejemplos/directorio/", count: people.length, current: tab === "builders" },
            { label: "Proyectos", href: "/ejemplos/proyectos/", count: projects.length, current: tab === "proyectos" },
          ]} />
        </div>
      </Section>
      <Section ground="paper"><CardGrid items={tab === "builders" ? people : projects} invite={register} /></Section>
    </Page>
  );
}

export function Builder() {
  return (
    <Page>
      <Section ground="paper">
        <div style={gap(12)}>
          <BuilderHeader name="Nombre Apellido" handle="usuario" country="México" memberLabel="Miembro" bio="Una biografía corta: qué construye, desde dónde y para quién. Dos o tres renglones bastan." links={[{ label: "Sitio", href: "#sitio" }, { label: "GitHub", href: "#github" }]} calendar={{ label: "Agenda una llamada", href: "#agenda" }} offers={offers} needs={needs} />
          <div style={gap(6)}>
            <Text look="section">Proyectos</Text>
            <CardGrid items={[
              <ProjectCard key="1" projectId="p1" name="Nombre corto" tagline="Una línea que dice qué hace y para quién." href="#p" image="/ejemplos/proyecto.svg" logo="/ejemplos/logo.svg" />,
              <ProjectCard key="2" projectId="p5" name="Otro proyecto" tagline="Sin imagen, la tarjeta es un bloque de color." href="#p" />,
            ]} />
          </div>
        </div>
      </Section>
    </Page>
  );
}
