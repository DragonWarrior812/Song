import { useEffect, useState } from "react";

export default function SongForm({ onSubmit, initialData, onCancel }) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [lyrics, setLyrics] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setArtist(initialData.artist);
      setLyrics(initialData.lyrics);
    }
  }, [initialData]);

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ title, artist, lyrics });
    setTitle("");
    setArtist("");
    setLyrics("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{initialData ? "Edit Song" : "Add New Song"}</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <input
        placeholder="Artist"
        value={artist}
        onChange={e => setArtist(e.target.value)}
        required
      />

      <textarea
        placeholder="Lyrics"
        value={lyrics}
        onChange={e => setLyrics(e.target.value)}
        required
      />

      <button type="submit">
        {initialData ? "Update Song" : "Create Song"}
      </button>

      {initialData && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
