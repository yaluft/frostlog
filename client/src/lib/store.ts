import { useState, useEffect } from "react";

export interface LogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // "06:00 AM" | "12:00 PM" | "04:00 PM" | Custom
  shoveled: boolean;
  salted: boolean;
  workerName: string;
  notes?: string;
  completed: boolean;
  timestamp?: number; // When it was actually logged
  isExtra?: boolean;
}

export interface TeamAlert {
  id: string;
  message: string;
  author: string;
  timestamp: number;
  type: "info" | "warning" | "urgent";
}

const STORAGE_KEY = "frostlog_entries";
const ALERTS_KEY = "frostlog_alerts";

export const useLogStore = () => {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [alerts, setAlerts] = useState<TeamAlert[]>([]);

  useEffect(() => {
    const storedEntries = localStorage.getItem(STORAGE_KEY);
    if (storedEntries) {
      setEntries(JSON.parse(storedEntries));
    }
    
    const storedAlerts = localStorage.getItem(ALERTS_KEY);
    if (storedAlerts) {
      setAlerts(JSON.parse(storedAlerts));
    } else {
      // Add a default welcome alert if empty
      const defaultAlert: TeamAlert = {
        id: "welcome",
        message: "Welcome to FrostLog. Report any issues here.",
        author: "System",
        timestamp: Date.now(),
        type: "info"
      };
      setAlerts([defaultAlert]);
    }
  }, []);

  const addEntry = (entry: Omit<LogEntry, "id" | "timestamp">) => {
    const newEntry: LogEntry = {
      ...entry,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    };
    
    // If updating an existing slot entry (not extra), replace it
    let updated;
    if (!entry.isExtra) {
      const existingIndex = entries.findIndex(e => e.date === entry.date && e.timeSlot === entry.timeSlot && !e.isExtra);
      if (existingIndex >= 0) {
        updated = [...entries];
        updated[existingIndex] = newEntry;
      } else {
        updated = [newEntry, ...entries];
      }
    } else {
      updated = [newEntry, ...entries];
    }

    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addAlert = (alert: Omit<TeamAlert, "id" | "timestamp">) => {
    const newAlert: TeamAlert = {
      ...alert,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    };
    const updated = [newAlert, ...alerts];
    setAlerts(updated);
    localStorage.setItem(ALERTS_KEY, JSON.stringify(updated));
  };

  const getEntryForSlot = (date: string, slot: string) => {
    return entries.find(e => e.date === date && e.timeSlot === slot && !e.isExtra);
  };
  
  const getExtraEntries = (date: string) => {
    return entries.filter(e => e.date === date && e.isExtra);
  };

  return { entries, alerts, addEntry, addAlert, getEntryForSlot, getExtraEntries };
};
