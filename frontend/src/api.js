const API_URL = "http://localhost:5000/api/songs";

export const getSongs = async () =>
  fetch(API_URL).then(res => res.json());

export const createSong = async (song) =>
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(song),
  });

export const updateSong = async (id, song) =>
  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(song),
  });

export const deleteSong = async (id) =>
  fetch(`${API_URL}/${id}`, { method: "DELETE" });
