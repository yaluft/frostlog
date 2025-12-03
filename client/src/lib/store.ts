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
  beforeImage?: string;
  afterImage?: string;
  
  // Volunteer fields
  volunteerStatus: 'none' | 'pending' | 'assigned';
  volunteerName?: string;
  
  // Time tracking
  imageTimestamp?: number; // Time extracted from photo metadata
  submissionTimestamp?: number; // Time when submit button was clicked
  isMetadataTime?: boolean; // True if the user chose to use the image timestamp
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
    
    // Update if exists, else add
    const existingIndex = entries.findIndex(e => e.date === entry.date && e.timeSlot === entry.timeSlot);
    let updated;
    
    if (existingIndex >= 0) {
      updated = [...entries];
      // Preserve ID and existing volunteer status if not explicitly overwritten
      updated[existingIndex] = { 
        ...updated[existingIndex], 
        ...newEntry, 
        id: updated[existingIndex].id,
        volunteerStatus: entry.volunteerStatus || updated[existingIndex].volunteerStatus,
        volunteerName: entry.volunteerName || updated[existingIndex].volunteerName
      }; 
    } else {
      updated = [newEntry, ...entries];
    }

    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const requestVolunteer = (date: string, slot: string, name: string) => {
    const existingEntry = getEntryForSlot(date, slot);
    if (existingEntry) {
      addEntry({ 
        ...existingEntry, 
        volunteerName: name, 
        volunteerStatus: 'pending' 
      });
    } else {
      addEntry({
        date,
        timeSlot: slot as any,
        shoveled: false,
        salted: false,
        completed: false,
        volunteerName: name,
        volunteerStatus: 'pending'
      });
    }
  };

  const acceptVolunteer = (date: string, slot: string) => {
    const existingEntry = getEntryForSlot(date, slot);
    if (existingEntry && existingEntry.volunteerStatus === 'pending') {
      addEntry({ 
        ...existingEntry, 
        volunteerStatus: 'assigned' 
      });
    }
  };

  const getEntryForSlot = (date: string, slot: string) => {
    return entries.find(e => e.date === date && e.timeSlot === slot);
  };

  return { entries, addEntry, getEntryForSlot, requestVolunteer, acceptVolunteer };
};
