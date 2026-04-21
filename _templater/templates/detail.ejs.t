---
to: src/app/<%= name %>/[id]/detail/page.tsx
---
"use client";

export default function <%= Name %>DetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Detail for <%= Name %> {params.id}</h2>
    </div>
  );
}
