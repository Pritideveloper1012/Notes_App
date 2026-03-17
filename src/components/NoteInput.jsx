
import React from "react";

const NoteInput = ({ note, setNote, handleAddNote }) => {
  return (
    <div className="input-section">
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your note here..."
      />
      <button onClick={handleAddNote}>Add Note</button>
    </div>
  );
};

export default NoteInput;