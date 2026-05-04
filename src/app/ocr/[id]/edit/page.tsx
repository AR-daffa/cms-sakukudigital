"use client";

export default function OcrEditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit Ocr {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
