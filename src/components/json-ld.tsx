/**
 * Renders schema.org JSON-LD. Only server-side generated, trusted data is
 * passed in. `<` is escaped so the payload cannot break out of the script tag.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
