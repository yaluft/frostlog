import { useState, useEffect } from "react";

export interface LogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: "06:00 AM" | "12:00 PM" | "04:00 PM";
  shoveled: boolean;
  salted: boolean;
  notes?: string;
  completed: boolean;
  timestamp?: number; // When it was actually logged
}

const STORAGE_KEY = "frostlog_entries";

export const useLogStore = () => {
  const [entries, setEntries] = useState<LogEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setEntries(JSON.parse(stored));
    }
  }, []);

  const addEntry = (entry: Omit<LogEntry, "id" | "timestamp">) => {
    const newEntry: LogEntry = {
      ...entry,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    };
    
    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const getEntryForSlot = (date: string, slot: string) => {
    return entries.find(e => e.date === date && e.timeSlot === slot);
  };

  return { entries, addEntry, getEntryForSlot };
};
