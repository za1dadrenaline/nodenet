// components/JsonLd.tsx
// Renders a JSON-LD <script>. Escaping "<" stops any text inside the data from closing the tag early.

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
