"use client";

export default function User_managementEditPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h2>Edit User_management {params.id}</h2>
      <form>
        <input placeholder="Name" />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
