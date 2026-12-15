"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  /** Whether the project has a case study page to link to. */
  hasContent: boolean;
  description: string;
  avatars: { src: string; "aria-label"?: string }[];
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  hasContent,
  description,
  avatars,
  link,
}) => {
  return (
    <Column fillWidth gap="m">
      <Carousel
        style={{ maxWidth: "600px", marginInline: "auto" }}
        sizes="(max-width: 768px) 100vw, 600px"
        items={images.map((image) => ({
          slide: image,
          alt: title,
        }))}
      />
      {/* Caption: same width as the image above it, stacked, so it sits balanced under it */}
      <Flex
        direction="column"
        fillWidth
        style={{ maxWidth: "600px", marginInline: "auto" }}
        paddingTop="8"
        paddingBottom="24"
        gap="12"
      >
        {title && (
          <Flex>
            {/* A card title, not a section of the page: keep it out of "On this page" */}
            <Heading as="h2" wrap="balance" textVariant="heading-strong-l" data-exclude-nav>
              {title}
            </Heading>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || hasContent) && (
          <Column gap="12">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="pretty" textVariant="body-default-m" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            <Flex gap="24" wrap>
              {hasContent && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text textVariant="body-default-s">Read case study</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text textVariant="body-default-s">View project</Text>
                </SmartLink>
              )}
            </Flex>
          </Column>
        )}
      </Flex>
    </Column>
  );
};
