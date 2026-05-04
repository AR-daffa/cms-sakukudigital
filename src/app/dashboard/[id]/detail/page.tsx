"use client";

export default function DashboardDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Detail for Dashboard {params.id}</h2>
    </div>
  );
}
