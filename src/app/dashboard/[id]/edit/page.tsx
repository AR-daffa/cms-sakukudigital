"use client";

export default function DashboardEditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit Dashboard {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
