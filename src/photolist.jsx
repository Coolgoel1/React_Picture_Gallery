import React from "react";

const ListPhotos = ({ photos, deletePhoto, setEditPhoto }) => {
  function handleEdit(id) {
    const phto = photos.find((p) => p.id == id);
    setEditPhoto(phto);
  }

  function deleteconfirm(id) {
    if (window.confirm("Are you sure you want to delete?")) {
      deletePhoto(id);
    }
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {photos.map((data) => (
        <div
          key={data.id}
          style={{
            width: "200px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <img src={data?.thumbnailUrl} alt={data?.title} />
          <h4>{data?.title}</h4>
          <button onClick={() => handleEdit(data.id)}>Edit</button>
          <button onClick={() => deleteconfirm(data.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ListPhotos;
