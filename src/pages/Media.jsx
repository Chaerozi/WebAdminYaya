import { useState } from "react";
import MediaGallery from "../components/Media/MediaGallery";
import MediaUploadZone from "../components/Media/MediaUploadZone";

export default function Media() {
  const [mediaList, setMediaList] = useState([
    {
      id: 1,
      title: "Playgroup Activity",
      description: "Morning play session",
      category: "Playgroup",
      image: "https://images.unsplash.com/photo-1588072432836-e10032774350",
      isHero: false,
      createdAt: new Date(),
    },
    {
      id: 2,
      title: "Kindergarten A Class",
      description: "Learning together",
      category: "Kindergarten A",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
      isHero: false,
      createdAt: new Date(),
    },
  ]);

  // UPLOAD
  const handleUpload = (files, category) => {
    const newItems = files.map((file) => ({
      id: Date.now() + Math.random(),
      title: file.name,
      description: "New uploaded image",
      category,
      image: URL.createObjectURL(file),
      isHero: false,
      createdAt: new Date(),
    }));

    setMediaList((prev) => [...prev, ...newItems]);
  };

  // DELETE
  const handleDelete = (id) => {
    if (!window.confirm("Delete this image?")) return;
    setMediaList((prev) => prev.filter((item) => item.id !== id));
  };

  // EDIT
  const handleEdit = (updatedItem) => {
    setMediaList((prev) =>
      prev.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
  };

  // PIN HERO
  const handleHero = (id) => {
    setMediaList((prev) =>
      prev.map((item) => ({
        ...item,
        isHero: item.id === id,
      }))
    );
  };

  return (
    <div className="space-y-8">
      <MediaUploadZone onUpload={handleUpload} />
      <MediaGallery
        mediaList={mediaList}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onHero={handleHero}
      />
    </div>
  );
}
