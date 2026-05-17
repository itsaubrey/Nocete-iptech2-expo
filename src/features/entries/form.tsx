import React, { useState, useEffect } from "react";
import { Entry } from "./type";

type Props = {
  addEntry: (entry: Entry) => void;
  updateEntry: (entry: Entry) => void;
  editingEntry: Entry | null;
};

const EntryForm = ({ addEntry, updateEntry, editingEntry }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingEntry) {
      setTitle(editingEntry.title);
      setDescription(editingEntry.description);
    }
  }, [editingEntry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const entry: Entry = {
      id: editingEntry ? editingEntry.id : Date.now(),
      title,
      description,
      date: new Date().toLocaleString()
    };

    if (editingEntry) {
      updateEntry(entry);
    } else {
      addEntry(entry);
    }

    setTitle("");
    setDescription("");
  };

  return React.createElement(
    "form",
    { onSubmit: handleSubmit },
    [
      React.createElement("input", {
        key: "title",
        value: title,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value),
        placeholder: "Title",
        required: true
      }),

      React.createElement("input", {
        key: "description",
        value: description,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setDescription(e.target.value),
        placeholder: "What did you learn?",
        required: true
      }),

      React.createElement(
        "button",
        { key: "button", type: "submit" },
        editingEntry ? "Update" : "Add"
      )
    ]
  );
};

export default EntryForm;