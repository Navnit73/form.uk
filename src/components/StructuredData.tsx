import React from 'react';

type StructuredDataProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
};

export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so text inside the data can't close the script tag (Next.js JSON-LD guide).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
