// resources/js/Pages/NotesPage.jsx

import React, { useState } from "react";
import RichTextEditor from "@/Components/RichTextEditor";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

// Mock data
const initialNotes = [
  {
    id: 1,
    title: "Setup Laravel",
    content: "pdfpodfigposdifpgosifgposfigposi",
  },
  {
    id: 2,
    title: "React Tips",
    content: "<p>Use <code>useEffect</code> for side effects</p>",
  },
];

export default function NotesPage() {
  const [notes, setNotes] = useState(initialNotes);
  const [selectedNoteId, setSelectedNoteId] = useState(1);

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || {
    id: null,
    title: "",
    content: "",
  };

  // Add new note
  const addNewNote = () => {
    const newId = Math.max(...notes.map((n) => n.id), 0) + 1;
    const newNote = {
      id: newId,
      title: `Untitled Note ${newId}`,
      content: "",
    };

    setNotes((prev) => [...prev, newNote]);
    setSelectedNoteId(newId);
  };

  // Update note content
  const handleContentChange = (html) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === selectedNoteId ? { ...note, content: html } : note,
      ),
    );
  };

  // Update note title
  const handleTitleChange = (id, newTitle) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, title: newTitle || `Untitled Note ${note.id}` }
          : note,
      ),
    );
  };

  return (
    <AuthenticatedLayout
      header={<h2 className="text-xl font-semibold text-gray-800">Notes</h2>}>
      <div className="flex min-h-[95vh] max-h-[95vh] px-4 gap-2 py-4">
        {/* Sidebar */}
        <div className="w-64 bg-white rounded-lg shadow-sm border flex-shrink-0 flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-700">All Notes</h3>
            <button
              onClick={addNewNote}
              className="flex items-center justify-center w-6 h-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow transition-colors"
              aria-label="Add new note">
              +
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto">
            {notes.map((note) => {
              const isSelected = selectedNoteId === note.id;
              const [isEditing, setIsEditing] = useState(false);

              return (
                <li
                  key={note.id}
                  className={`relative px-4 py-3 hover:bg-gray-100 cursor-pointer ${
                    isSelected ? "bg-gray-100 font-semibold" : ""
                  }`}
                  onClick={() => {
                    if (!isEditing) {
                      setSelectedNoteId(note.id);
                    }
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setIsEditing(true);
                  }}>
                  {isEditing ? (
                    <input
                      type="text"
                      value={note.title}
                      onChange={(e) =>
                        setNotes((prev) =>
                          prev.map((n) =>
                            n.id === note.id
                              ? { ...n, title: e.target.value }
                              : n,
                          ),
                        )
                      }
                      autoFocus
                      onBlur={(e) => {
                        setIsEditing(false);
                        if (!e.target.value.trim()) {
                          setNotes((prev) =>
                            prev.map((n) =>
                              n.id === note.id
                                ? { ...n, title: `Untitled Note ${n.id}` }
                                : n,
                            ),
                          );
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") e.target.blur();
                        if (e.key === "Escape") setIsEditing(false);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-transparent border-none outline-none text-sm focus:bg-white focus:border focus:border-blue-300 rounded px-1"
                    />
                  ) : (
                    <span className="block truncate">{note.title}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Editor */}
        <div className="flex-1 flex flex-col ">

            {/* Optional: Show note title above editor */}
            <div className="px-4 py-2 ">
              <h2 className="text-lg font-medium text-gray-700">
                {selectedNote.title}
              </h2>



            <RichTextEditor
              value={selectedNote.content}
              onChange={handleContentChange}
            />

          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
