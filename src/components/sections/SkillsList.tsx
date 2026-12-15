import { Column, Icon, Row, SmartLink, Tag, Text } from "@once-ui-system/core";
import { about, home } from "@/resources";
import { SectionHeader } from "./SectionHeader";

// A short highlight of top skills (home.featuredSkills); the full list stays on the About page.
export function SkillsList() {
  const allTags = about.technical.skills.flatMap((group) => group.tags ?? []);
  const featured = (home.featuredSkills ?? [])
    .map((name) => allTags.find((tag) => tag.name === name))
    .filter((tag): tag is NonNullable<typeof tag> => Boolean(tag));
  if (featured.length === 0) return null;

  const aboutSkills = `${about.path}#${encodeURIComponent(about.technical.title)}`;

  return (
    <Column fillWidth gap="16">
      <SectionHeader title="Skills" />
      <Column
        fillWidth
        gap="16"
        padding="20"
        radius="l"
        border="neutral-alpha-weak"
        background="surface"
      >
        <Row wrap gap="8">
          {featured.map((tag) => (
            <Tag key={tag.name} size="l">
              <Row gap="8" vertical="center">
                {tag.icon && <Icon name={tag.icon} size="xs" onBackground="brand-medium" />}
                <Text textVariant="label-default-m">{tag.name}</Text>
              </Row>
            </Tag>
          ))}
        </Row>
        <SmartLink href={aboutSkills} suffixIcon="arrowRight" style={{ width: "fit-content", margin: 0 }}>
          <Text textVariant="label-default-m">See all {allTags.length} skills</Text>
        </SmartLink>
      </Column>
    </Column>
  );
}
