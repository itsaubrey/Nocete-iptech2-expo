import React from "react";
import EntryForm from "../features/entries/form";
import EntryList from "../features/entries/list";
import { useEntries } from "../features/entries/useEntries";

const HomeScreen = () => {
  const {
    entries,
    editing,
    setEditing,
    addEntry,
    updateEntry,
    deleteEntry
  } = useEntries();

  return React.createElement(
    "div",
    { style: { padding: "20px" } },
    [
      React.createElement(
        "h1",
        { key: "title" },
        "Things I Learned Today"
      ),

      React.createElement(EntryForm, {
        key: "form",
        addEntry: addEntry,
        updateEntry: updateEntry,
        editingEntry: editing
      }),

      React.createElement(EntryList, {
        key: "list",
        entries: entries,
        onEdit: setEditing,
        onDelete: deleteEntry
      })
    ]
  );
};

export default HomeScreen;