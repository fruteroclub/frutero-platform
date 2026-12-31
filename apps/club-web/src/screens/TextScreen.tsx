import { ArticleBody, Section, Text } from "@frutero/ui";
import { Frame, type ScreenProps, stack } from "./Frame";

/** A page that is only text, like Acerca de and Privacidad. */
export function TextScreen({ title, html, ...screen }: ScreenProps & { title: string; /** Trusted HTML. */ html: string }) {
  return (
    <Frame {...screen}>
      <Section ground="paper" width="reading" as="article">
        <div style={stack(8)}>
          <Text look="title" as="h1">{title}</Text>
          <ArticleBody dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </Section>
    </Frame>
  );
}
