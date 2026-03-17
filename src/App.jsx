
import React, { useState, useEffect } from "react";
import "./App.css";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";

function App() {
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState([]);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"));
    if (storedNotes) setNotesList(storedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notesList));
  }, [notesList]);

  const handleAddNote = () => {
    if (!note.trim()) return;
    setNotesList([...notesList, { text: note, id: Date.now(), timestamp: new Date().toLocaleString() }]);
    setNote("");
  };

  const handleDeleteNote = (id) => {
    setNotesList(notesList.filter((n) => n.id !== id));
  };

  const handleEditNote = (id) => {
    const noteToEdit = notesList.find((n) => n.id === id);
    const updatedText = prompt("Edit your note:", noteToEdit.text);
    if (updatedText && updatedText.trim() !== "") {
      setNotesList(notesList.map((n) => (n.id === id ? { ...n, text: updatedText } : n)));
    }
  };

  return (
    <div className="app-container">
      <h1>Notes App</h1>
      <NoteInput note={note} setNote={setNote} handleAddNote={handleAddNote} />
      <NoteList
        notesList={notesList}
        handleDeleteNote={handleDeleteNote}
        handleEditNote={handleEditNote}
      />
    </div>
  );
}

export default App;