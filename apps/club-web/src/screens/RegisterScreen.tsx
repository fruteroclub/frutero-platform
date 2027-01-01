import { Button, Section, Text, TextField, TextLink } from "@frutero/ui";
import { paths } from "../lib/paths";
import { limits, trap } from "../lib/registration";
import { Frame, type ScreenProps, stack } from "./Frame";

/** The form works without JavaScript. The script of the page only keeps what the person wrote when something fails. */
export function RegisterScreen(screen: ScreenProps) {
  const t = screen.t.register;
  return (
    <Frame {...screen}>
      <Section ground="paper" width="reading">
        <div style={stack(8)}>
          <div style={stack(6)}>
            <Text look="title">{t.title}</Text>
            <Text look="body">{t.text}</Text>
          </div>
          <form id="registro" method="post" action={paths.registerAction} style={stack(6)}>
            <TextField id="name" name="name" label={t.name} autoComplete="name" maxLength={limits.name} required />
            <TextField id="email" name="email" type="email" label={t.email} hint={t.emailHint} autoComplete="email" maxLength={limits.email} required />
            <TextField id="project" name="project" label={t.project} hint={t.projectHint} maxLength={limits.project} required />
            <TextField id="link" name="link" label={t.link} hint={t.linkHint} inputMode="url" autoCapitalize="none" spellCheck={false} maxLength={limits.link} />
            <TextField id="country" name="country" label={t.country} autoComplete="country-name" maxLength={limits.country} required />
            <div hidden>
              <label>{t.trap}<input name={trap} tabIndex={-1} autoComplete="off" /></label>
            </div>
            <Text look="detail">{t.privacy} <TextLink href={paths.privacy}>{t.privacyLink}</TextLink>.</Text>
            <p id="registro-error" role="alert" className="fc-text fc-text-body" style={{ whiteSpace: "pre-line", fontWeight: 600 }} data-failed={t.failed} />
            <Button type="submit" style={{ justifySelf: "start" }}>{t.action}</Button>
          </form>
        </div>
      </Section>
    </Frame>
  );
}

export function RegisteredScreen(screen: ScreenProps) {
  const { title, text, action } = screen.t.registered;
  return (
    <Frame {...screen}>
      <Section ground="paper" width="reading">
        <div style={{ ...stack(6), justifyItems: "start" }}>
          <Text look="title">{title}</Text>
          <Text look="body">{text}</Text>
          <Button href={paths.home}>{action}</Button>
        </div>
      </Section>
    </Frame>
  );
}
