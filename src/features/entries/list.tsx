import React from "react";
import { Entry } from "./type";
import EntryItem from "./item";


type Props = {
  entries: Entry[];
  onEdit: (entry: Entry) => void;
  onDelete: (id: number) => void;
};

const EntryList = ({ entries, onEdit, onDelete }: Props) => {
  if (entries.length === 0) {
    return React.createElement("p", null, "No entries yet.");
  }

  return React.createElement(
    "div",
    null,
    entries.map(entry =>
      React.createElement(EntryItem, {
        key: entry.id,
        entry: entry,
        onEdit: onEdit,
        onDelete: onDelete
      })
    )
  );
};

export default EntryList;