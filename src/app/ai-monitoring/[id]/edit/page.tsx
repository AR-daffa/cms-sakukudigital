"use client";

export default function Ai-monitoringEditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit Ai-monitoring {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
