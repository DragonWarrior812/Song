export default function SongList({ songs, onDelete, onEdit }) {
    return (
      <ul>
        {songs.map(song => (
          <li key={song.id}>
            <strong>{song.title}</strong> — {song.artist}
            <br />
            <small>{new Date(song.created_at).toLocaleString()}</small>
            <br />
  
            <button onClick={() => onEdit(song)}>Edit</button>
            <button onClick={() => onDelete(song.id)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  }
  