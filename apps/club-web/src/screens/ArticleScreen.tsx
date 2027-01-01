import { ArticleBody, ArticleHeader, Section, SourceLink, StoryCard, Takeaway, Text } from "@frutero/ui";
import { type Article, dateLabel, type Issue, nextArticle } from "../lib/issue";
import { paths } from "../lib/paths";
import { Frame, RegisterInvite, type ScreenProps, stack } from "./Frame";

export function ArticleScreen({ issue, article, ...screen }: ScreenProps & { issue: Issue; article: Article }) {
  const { t, locale } = screen;
  const { topic, title, summary, html, takeaway, source, invite } = article;
  const next = nextArticle(issue, article.slug);
  return (
    <Frame {...screen} date={issue.date}>
      <Section ground="paper" width="reading" as="article">
        <div style={stack(8)}>
          <ArticleHeader topic={topic} topicLabel={t.topics[topic]} title={title} summary={summary} by={{ kind: "newsroom", name: t.newsroom, href: paths.about }} date={{ label: dateLabel(issue.date, locale), dateTime: issue.date }} />
          {html && <ArticleBody topic={topic} dangerouslySetInnerHTML={{ __html: html }} />}
          {takeaway && <Takeaway topic={topic} label={t.article.takeaway}><p>{takeaway}</p></Takeaway>}
          {source && <SourceLink label={t.article.source} {...source} />}
          {invite && <RegisterInvite t={t} />}
        </div>
      </Section>
      {next && (
        <Section ground="black" width="reading">
          <div style={stack(6)}>
            <Text look="section">{t.article.next}</Text>
            <StoryCard topic={next.topic} topicLabel={t.topics[next.topic]} title={next.title} summary={next.summary} href={paths.article(issue.date, next.slug)} />
          </div>
        </Section>
      )}
    </Frame>
  );
}
