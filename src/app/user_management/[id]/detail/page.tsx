"use client";

export default function User_managementDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Detail for User_management {params.id}</h2>
    </div>
  );
}
