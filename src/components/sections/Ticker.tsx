import { Icon, Row, Text } from "@once-ui-system/core";
import { home } from "@/resources";
import styles from "./Ticker.module.scss";
import { TickerTrack } from "./TickerTrack";

export function Ticker() {
  if (!home.ticker || home.ticker.length === 0) return null;
  const highlights = new Set(home.tickerHighlights ?? []);

  const words = (copy: number) =>
    home.ticker!.map((word) => (
      <Row key={`${copy}-${word}`} gap="48" vertical="center" paddingRight="48">
        <Text
          textVariant="display-default-xs"
          onBackground={highlights.has(word) ? "brand-medium" : "neutral-strong"}
          weight={highlights.has(word) ? "strong" : undefined}
          wrap="nowrap"
        >
          {word}
        </Text>
        <Icon name="sparkle" size="s" onBackground="brand-medium" aria-hidden />
      </Row>
    ));

  return (
    <Row fillWidth paddingY="24" borderTop borderBottom>
      <div className={styles.viewport} role="marquee" aria-label="What I do">
        {/* The list twice, so the loop is seamless; the copy is hidden from screen readers */}
        <TickerTrack>
          <Row vertical="center">{words(0)}</Row>
          <Row vertical="center" aria-hidden>
            {words(1)}
          </Row>
        </TickerTrack>
      </div>
    </Row>
  );
}
