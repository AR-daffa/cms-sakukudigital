---
to: src/app/<%= name %>/create/page.tsx
---
"use client";

export default function <%= Name %>CreatePage() {
  return (
    <div>
      <h2>Create <%= Name %></h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
