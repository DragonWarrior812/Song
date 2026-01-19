import { useEffect, useState } from "react";
import {
  getSongs,
  createSong,
  updateSong,
  deleteSong
} from "./api";

import SongForm from "./components/SongForm";
import SongList from "./components/SongList";

function App() {
  const [songs, setSongs] = useState([]);
  const [editingSong, setEditingSong] = useState(null);

  const loadSongs = async () => {
    const data = await getSongs();
    setSongs(data);
  };

  useEffect(() => {
    loadSongs();
  }, []);

  const handleCreate = async song => {
    await createSong(song);
    loadSongs();
  };

  const handleUpdate = async updatedSong => {
    await updateSong(editingSong.id, updatedSong);
    setEditingSong(null);
    loadSongs();
  };

  const handleDelete = async id => {
    await deleteSong(id);
    loadSongs();
  };

  return (
    <div>
      <h1>🎵 Song Lyrics</h1>

      <SongForm
        onSubmit={editingSong ? handleUpdate : handleCreate}
        initialData={editingSong}
        onCancel={() => setEditingSong(null)}
      />

      <SongList
        songs={songs}
        onDelete={handleDelete}
        onEdit={song => setEditingSong(song)}
      />
    </div>
  );
}

export default App;
