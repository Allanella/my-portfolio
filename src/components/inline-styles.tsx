/** Avoid React SSR escaping of CSS quotes inside <style> children (hydration mismatch). */
export function InlineStyles({ css }: { css: string }) {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
