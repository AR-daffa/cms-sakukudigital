"use client";

export default function OcrDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Detail for Ocr {params.id}</h2>
    </div>
  );
}
