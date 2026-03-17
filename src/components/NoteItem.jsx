
import React from "react";

const NoteItem = ({ note, handleDeleteNote, handleEditNote }) => {
  return (
    <li>
      <span>{note.text} ({note.timestamp})</span>
      <div>
        <button onClick={() => handleEditNote(note.id)}>Edit</button>
        <button className="delete-btn" onClick={() => handleDeleteNote(note.id)}>Delete</button>
      </div>
    </li>
  );
};

export default NoteItem;