---
to: src/app/<%= name %>/[id]/edit/page.tsx
---
"use client";

export default function <%= Name %>EditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit <%= Name %> {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
