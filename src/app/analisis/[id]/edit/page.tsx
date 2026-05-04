"use client";

export default function AnalisisEditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit Analisis {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
