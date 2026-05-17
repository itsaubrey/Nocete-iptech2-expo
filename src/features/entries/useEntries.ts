import { useState, useEffect } from "react";
import { Entry } from "./type";


const STORAGE_KEY = "things-i-learned";

export const useEntries = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [editing, setEditing] = useState<Entry | null>(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: Entry) => {
    setEntries(prev => [entry, ...prev]);
  };

  const updateEntry = (updated: Entry) => {
    setEntries(prev =>
      prev.map(e => (e.id === updated.id ? updated : e))
    );
    setEditing(null);
  };

  const deleteEntry = (id: number) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return {
    entries,
    editing,
    setEditing,
    addEntry,
    updateEntry,
    deleteEntry
  };
};