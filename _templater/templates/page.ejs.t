---
to: src/app/<%= name %>/page.tsx
---
"use client";

import Example from "./component/Example";

export default function <%= Name %>Page() {
  return (
    <div>
      <h1><%= Name %> Page</h1>
      <Example />
    </div>
  );
}
