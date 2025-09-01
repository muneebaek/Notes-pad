import React, { useState } from "react";
import "./notepad.css";
import Input from "../components/NoteInput";
import { Button } from "../components/notesBtn";
import { AiOutlineDelete } from "react-icons/ai";

export const NotesPad = () => {
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([]);

  const addNotes = () => {
    setItems([...items, { list: notes, id: Date.now() }]);
    setNotes("");
  };

  const onDelete = (id) => {
    setItems(items.filter((data) => data.id !== id));
  };

  console.log(items);

  return (
    <>
      <div className="note-pad">
        <div className="container">
          <h1>📝Notes Pad</h1>
          <div className="type-notes">
            <Input
              type="text"
              placeholder="Enter Notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <Button type="submit" text="ADD" onClick={addNotes} />
          </div>

          <div className="note-list">
            <ul>
              {items.map((data, index) => (
                <li className="list">
                  <div className="note-list" key={index}>{data.list}</div>
                  <span className="d-inline-block-svg">
                    <AiOutlineDelete
                      onClick={() => onDelete(data.id)}
                      className="icons"
                      id="delete"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
