"use client";

export default function AnalisisDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Detail for Analisis {params.id}</h2>
    </div>
  );
}
