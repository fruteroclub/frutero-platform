"""Docs diagrams, made with Manim Community (https://github.com/ManimCommunity/manim).

Each scene shows one idea and ends on a complete frame, which is also the poster.
Render all: pnpm diagrams
"""
import json
import os
from pathlib import Path
from manim import *

# The colours come from the design tokens. LEAD marks what is ours, GREEN the working path, LATER what comes next.
TOKENS = json.loads((Path(__file__).parents[3] / "packages/ui/src/tokens.json").read_text())
BG, PANEL = TOKENS["ground"]["black"], TOKENS["ground"]["graphite"]
PAPER, MUTED = TOKENS["text"]["on-black"], TOKENS["text"]["on-black-soft"]
LEAD, GREEN, LATER = (TOKENS["color"][c]["fill"] for c in (TOKENS["role"]["primary"], "green", "yellow"))
config.background_color = BG
for f in (Path(__file__).parent / "fonts").glob("*.ttf"):
    import manimpango
    manimpango.register_font(str(f))
FONT = "Geist"

# The scenes are written in English. DOCS_LANG=es draws the Spanish text.
ES = {
    "Today: two records of one person": "Hoy: dos registros de la misma persona",
    "Platform: one person, many products": "Plataforma: una persona, varios productos",
    "one account": "una sola cuenta",
    "Magazine": "Revista",
    "Platform API": "API de plataforma",
    "people and projects": "personas y proyectos",
    "platform data": "datos compartidos",
    "live today": "en producción",
    "Budi data": "datos de Budi",
    "later: shared accounts": "después: cuentas compartidas",
    "proves who you are": "confirma quién eres",
    "in the browser": "en el navegador",
    "verifies each request": "verifica cada petición",
    "sign in": "inicia sesión",
    "request + token": "petición + token",
    "valid token: find the person": "token válido: encuentra a la persona",
} if os.environ.get("DOCS_LANG") == "es" else {}


def txt(s, size=30, color=PAPER, weight=NORMAL):
    return Text(ES.get(s, s), font=FONT, font_size=size, color=color, weight=weight)


def box(title, sub=None, w=3.4, h=1.4, color=PAPER, dashed=False):
    r = Rectangle(width=w, height=h, stroke_color=color, stroke_width=4, fill_color=PANEL, fill_opacity=1)
    edge = DashedVMobject(r.copy().set_fill(opacity=0), num_dashes=34) if dashed else r
    label = VGroup(txt(title, 32, weight=BOLD))
    if sub:
        label.add(txt(sub, 24, MUTED))
    label.arrange(DOWN, buff=0.14)
    if label.width > w - 0.4:
        label.scale_to_fit_width(w - 0.4)
    label.move_to(r)
    return VGroup(edge, label)


def link(a, b, color=PAPER, dashed=False):
    line = Arrow(a, b, buff=0.12, color=color, stroke_width=5, max_tip_length_to_length_ratio=0.14, tip_length=0.22)
    if not dashed:
        return line
    return VGroup(DashedLine(line.get_start(), line.get_end(), color=color, stroke_width=5, dash_length=0.14), line.tip.copy())


class OnePerson(Scene):
    def construct(self):
        head = txt("Today: two records of one person", 38).to_edge(UP, buff=0.6)
        club = box("Frutero Club", w=3.6).move_to([-3.2, 1, 0])
        budi = box("Budi", w=3.6).move_to([3.2, 1, 0])
        def record(x):
            return VGroup(Circle(0.42, color=LEAD, fill_opacity=0.9, stroke_width=0), txt("Ana", 26, weight=BOLD)).move_to([x, -1.1, 0])
        r1, r2 = record(-3.2), record(3.2)
        self.play(FadeIn(head), Create(club[0]), Create(budi[0]), FadeIn(club[1], budi[1]))
        l1, l2 = link(club.get_bottom(), r1.get_top()), link(budi.get_bottom(), r2.get_top())
        self.play(GrowArrow(l1), GrowArrow(l2), FadeIn(r1, r2))
        self.wait(1.2)
        head2 = txt("Platform: one person, many products", 38).to_edge(UP, buff=0.6)
        camp = box("AgentCamp", w=3.6).move_to([4.4, 1, 0])
        one = record(0).scale(1.35).move_to([0, -1.75, 0])
        self.play(FadeOut(l1, l2), Transform(head, head2), club.animate.move_to([-4.4, 1, 0]), budi.animate.move_to([0, 1, 0]), FadeIn(camp))
        self.play(ReplacementTransform(r1, one), ReplacementTransform(r2, one.copy().set_opacity(0)), run_time=1.4)
        links = [link(b.get_bottom(), one.get_top() + [dx, 0, 0], GREEN) for b, dx in ((club, -0.35), (budi, 0), (camp, 0.35))]
        self.play(*[GrowArrow(a) for a in links])
        self.play(FadeIn(txt("one account", 28, MUTED).next_to(one, DOWN, buff=0.25)))
        self.wait(1.5)


class System(Scene):
    def construct(self):
        def zone(name, w, x):
            r = Rectangle(width=w, height=6.1, stroke_color=MUTED, stroke_width=2).move_to([x, -0.45, 0])
            return VGroup(r, txt(name, 28, MUTED).next_to(r, UP, buff=0.15))
        cf, rw = zone("Cloudflare", 4.2, -4.6), zone("Railway", 8.2, 2.5)
        mag = box("Magazine", "fruteroclub.com", w=3.6).move_to([-4.6, 1, 0])
        api = box("Platform API", "people and projects", w=3.7, color=LEAD).move_to([0.6, 1, 0])
        db = box("Postgres", "platform data", w=2.9, color=LEAD).move_to([4.8, 1, 0])
        bapi = box("Budi API", "live today", w=3.7).move_to([0.6, -2, 0])
        bdb = box("Postgres", "Budi data", w=2.9).move_to([4.8, -2, 0])
        self.play(Create(cf[0]), Create(rw[0]), FadeIn(cf[1], rw[1]))
        self.play(FadeIn(bapi, bdb), GrowArrow(link(bapi.get_right(), bdb.get_left())))
        self.play(FadeIn(mag, shift=RIGHT * 0.2))
        self.play(GrowArrow(link(mag.get_right(), api.get_left(), GREEN)), FadeIn(api))
        self.play(GrowArrow(link(api.get_right(), db.get_left(), GREEN)), FadeIn(db))
        self.wait(0.6)
        later = link(bapi.get_top(), api.get_bottom(), LATER, dashed=True)
        self.play(FadeIn(later), FadeIn(txt("later: shared accounts", 24, LATER).next_to(later, RIGHT, buff=0.2)))
        self.wait(1.5)


class SignIn(Scene):
    def construct(self):
        privy = box("Privy", "proves who you are", w=4).move_to([0, 2.3, 0])
        mag = box("Magazine", "in the browser", w=3.8).move_to([-4.5, -1.2, 0])
        api = box("Platform API", "verifies each request", w=3.9, color=LEAD).move_to([4.4, -1.2, 0])
        self.play(FadeIn(privy, mag, api))
        def step(n, s, pos):
            c = VGroup(Circle(0.26, color=LEAD, fill_opacity=1, stroke_width=0), txt(str(n), 24, BG, BOLD))
            return VGroup(c, txt(s, 26)).arrange(RIGHT, buff=0.18).move_to(pos)
        a1 = link(mag.get_top() + LEFT * 0.5, privy.get_left() + UP * 0.25)
        a2 = link(privy.get_bottom() + LEFT * 0.9, mag.get_top() + RIGHT * 1.1)
        a3 = link(mag.get_right(), api.get_left(), GREEN)
        self.play(GrowArrow(a1), FadeIn(step(1, "sign in", [-5.1, 1.6, 0])))
        self.play(GrowArrow(a2), FadeIn(step(2, "token", [-0.5, 0.55, 0])))
        token = Dot(a3.get_start(), radius=0.16, color=LATER)
        self.play(GrowArrow(a3), FadeIn(step(3, "request + token", [0, -0.75, 0])))
        self.play(FadeIn(token)); self.play(token.animate.move_to(a3.get_end()), run_time=1); self.play(FadeOut(token))
        self.play(FadeIn(step(4, "valid token: find the person", [0, -2.75, 0])), Indicate(api[0], color=GREEN, scale_factor=1.04))
        self.wait(1.5)
