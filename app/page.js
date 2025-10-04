"use client";

import { useEffect, useState } from "react";

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch notes
  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add or update note
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      const res = await fetch("/api/notes", {
        method: "PUT",
        body: JSON.stringify({ id: editId, title }),
      });
      await res.json();
    } else {
      const res = await fetch("/api/notes", {
        method: "POST",
        body: JSON.stringify({ title }),
      });
      await res.json();
    }
    setTitle("");
    setEditId(null);
    fetchNotes();
  };

  // Delete note
  const handleDelete = async (id) => {
    await fetch("/api/notes", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchNotes();
  };

  // Edit note
  const handleEdit = (note) => {
    setTitle(note.title);
    setEditId(note.id);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Notes App</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Enter note"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border rounded p-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex justify-between items-center mb-2 p-2 bg-gray-100 rounded">
           <span>{note.title}</span>
            <div className="flex gap-2">
              <button
                className="bg-yellow-400 px-2 rounded"
                onClick={() => handleEdit(note)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-2 rounded"
                onClick={() => handleDelete(note.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
