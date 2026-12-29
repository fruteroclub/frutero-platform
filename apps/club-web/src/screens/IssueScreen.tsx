import { CardGrid, Section, StoryCard, StoryCover, Text } from "@frutero/ui";
import type { Article, Issue } from "../lib/issue";
import { paths } from "../lib/paths";
import { Frame, RegisterInvite, type ScreenProps, stack } from "./Frame";

/** One Issue: the lead on the cover, the other Articles below. Inicio is the latest Issue. */
export function IssueScreen({ issue, open, ...screen }: ScreenProps & { issue: Issue; open?: "home" }) {
  const { t } = screen;
  const [lead, ...others] = issue.articles;
  const story = ({ topic, title, summary, slug }: Article) => ({ topic, topicLabel: t.topics[topic], title, summary, href: paths.article(issue.date, slug) });
  return (
    <Frame {...screen} date={issue.date} open={open}>
      <Section ground="black" style={{ paddingTop: "var(--fc-space-4)" }}>
        <StoryCover as="h1" {...story(lead)} detail={t.newsroom} />
      </Section>
      <Section ground="paper">
        <div style={stack(12)}>
          {others.length > 0 && <Text look="section">{t.issue.more}</Text>}
          {others.length > 0 && <CardGrid items={others.map((a) => <StoryCard key={a.slug} {...story(a)} />)} />}
          <RegisterInvite t={t} />
        </div>
      </Section>
    </Frame>
  );
}
