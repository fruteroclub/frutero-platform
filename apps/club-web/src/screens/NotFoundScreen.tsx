import { Button, Section, Text } from "@frutero/ui";
import { paths } from "../lib/paths";
import { Frame, type ScreenProps, stack } from "./Frame";

export function NotFoundScreen(screen: ScreenProps) {
  const { title, text, action } = screen.t.notFound;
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
