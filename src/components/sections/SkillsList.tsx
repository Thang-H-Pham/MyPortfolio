import { Column, Grid, Icon, Row, Tag, Text } from "@once-ui-system/core";
import { about } from "@/resources";
import { SectionHeader } from "./SectionHeader";

// Every skill from the About page (about.technical.skills in content.tsx), grouped as on the resume.
export function SkillsList() {
  const groups = about.technical.skills.filter((group) => group.tags && group.tags.length > 0);
  if (groups.length === 0) return null;

  return (
    <Column fillWidth gap="16">
      <SectionHeader title="Skills" link={{ href: `${about.path}#${encodeURIComponent(about.technical.title)}`, label: "More about me" }} />
      <Grid fillWidth columns={2} gap="16" s={{ columns: 1 }}>
        {groups.map((group) => (
          <Column
            key={String(group.title)}
            fillWidth
            gap="12"
            padding="20"
            radius="l"
            border="neutral-alpha-weak"
            background="surface"
          >
            <Text textVariant="heading-strong-s">{group.title}</Text>
            <Row wrap gap="8">
              {group.tags!.map((tag) => (
                <Tag key={tag.name} size="l">
                  <Row gap="8" vertical="center">
                    {tag.icon && <Icon name={tag.icon} size="xs" onBackground="brand-medium" />}
                    <Text textVariant="label-default-s">{tag.name}</Text>
                  </Row>
                </Tag>
              ))}
            </Row>
          </Column>
        ))}
      </Grid>
    </Column>
  );
}
