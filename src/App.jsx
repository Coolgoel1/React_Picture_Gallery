import React, { useEffect, useState } from "react";
import ListPhotos from "./photolist";
import Form from "./forms";

const App = () => {
  const [photos, setPhotos] = useState([]);
  const [isModalActive, isActive] = useState(false);
  const [editPhoto, setEditPhoto] = useState({});

  async function getPhotos() {
    const res = await fetch("https://jsonplaceholder.typicode.com/photos");
    const data = await res.json();
    setPhotos(data.slice(0, 5));
  }

  useEffect(() => {
    getPhotos();
  }, []);

  function addPhoto(data) {
    data.id = photos.length + 1;
    setPhotos((ph) => [data, ...ph]);
    isActive(false);
    window.alert("Image added successfully!");
  }

  function updatePhoto(updatedData) {
    updatedData.id = editPhoto.id;
    const ind = photos.findIndex((p) => p.id == editPhoto.id);
    photos.splice(ind, 1, updatedData);
    setPhotos(photos);
    setEditPhoto({});
    window.alert("Image edited successfully!");
  }

  const deletePhoto = (id) => {
    setPhotos(photos.filter((p) => p.id !== id));
  };

  function closeModal() {
    isActive(false);
    setEditPhoto({});
  }

  if(photos.length==0){
    window.confirm('No photos to display. Add one now!');
  }
  

  return (
    <div>
      <h2>Album</h2>
      <button onClick={() => isActive(true)}>Add</button>
      {isModalActive && <Form addPhoto={addPhoto} closeModal={closeModal} />}
      {editPhoto.id && (
        <Form
          closeModal={closeModal}
          editPhoto={editPhoto}
          updatePhoto={updatePhoto}
        />
      )}
      <br />
      <br />
      <ListPhotos
        photos={photos}
        deletePhoto={deletePhoto}
        setEditPhoto={setEditPhoto}
      />
    </div>
  );
};

export default App;
