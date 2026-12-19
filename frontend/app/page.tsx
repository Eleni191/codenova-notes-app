"use client";
import { useEffect } from "react";
import { useState } from "react";
type Note={
  id:number;
  title:string;
  content:string|null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fetchNotes = async () => {
    try {
      setError(null);
      const res = await fetch(`${API_URL}/notes`);
      if (!res.ok) throw new Error("Failed to load notes");
      const data = await res.json();
      setNotes(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);
    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    setError(null);

    const payload = { title, content };
    const url = editingId ? `${API_URL}/notes/${editingId}` : `${API_URL}/notes`;
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to save note");
      }

      setTitle("");
      setContent("");
      setEditingId(null);
      await fetchNotes();
    } catch (err: any) {
      setError(err.message || "Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };
    const handleDelete = async (id: number) => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete note");
      await fetchNotes();
    } catch (err: any) {
      setError(err.message || "Failed to delete note");
    }
  };
    const startEdit = (note: Note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content || "");
  };
   return (
    <main className="min-h-screen bg-blue-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-blue-900">My Notes</h1>
          <p className="text-slate-600 mt-1">
            Capture your thoughts, ideas, and tasks in one place.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-bold">
              ✕
            </button>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-blue-100 p-6 mb-8 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Content
            </label>
            <textarea
              rows={3}
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? "Saving..." : editingId ? "Update Note" : "Add Note"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setContent("");
                }}
                className="bg-gray-200 hover:bg-gray-300 text-slate-700 font-medium py-2.5 px-4 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="grid gap-4 sm:grid-cols-2">
          {notes.length === 0 && (
            <p className="text-slate-500 text-center col-span-full py-8">
              No notes yet. Add your first note above.
            </p>
          )}

          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-xl shadow-sm border border-blue-100 p-5 flex flex-col justify-between hover:border-blue-300 transition-colors"
            >
              <div>
                <h2 className="text-lg font-semibold text-blue-900 mb-1">
                  {note.title}
                </h2>
                <p className="text-slate-600 text-sm whitespace-pre-wrap">
                  {note.content || "No content"}
                </p>
              </div>

              <div className="flex gap-3 mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => startEdit(note)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );

}
       