import React from "react";
import { Entry } from "./type";

type Props = {
  entry: Entry;
  onEdit: (entry: Entry) => void;
  onDelete: (id: number) => void;
};

const EntryItem = ({ entry, onEdit, onDelete }: Props) => {
  return React.createElement(
    "div",
    {
      style: {
        border: "1px solid gray",
        margin: "10px",
        padding: "10px"
      }
    },
    [
      React.createElement("h3", { key: "title" }, entry.title),

      React.createElement("p", { key: "desc" }, entry.description),

      React.createElement("small", { key: "date" }, entry.date),

      React.createElement("br", { key: "br" }),

      React.createElement(
        "button",
        {
          key: "edit",
          onClick: () => onEdit(entry)
        },
        "Edit"
      ),

      React.createElement(
        "button",
        {
          key: "delete",
          onClick: () => onDelete(entry.id)
        },
        "Delete"
      )
    ]
  );
};

export default EntryItem;