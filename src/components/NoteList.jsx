
import React from "react";
import NoteItem from "./NoteItem";

const NoteList = ({ notesList, handleDeleteNote, handleEditNote }) => {
  return (
    <ul className="notes-list">
      {notesList.map((n) => (
        <NoteItem
          key={n.id}
          note={n}
          handleDeleteNote={handleDeleteNote}
          handleEditNote={handleEditNote}
        />
      ))}
    </ul>
  );
};

export default NoteList;