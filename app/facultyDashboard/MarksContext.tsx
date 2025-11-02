import React, { createContext, useState, useEffect } from "react";
import useApi from "../../scripts/UseApi";

// Define the shape of context
interface Student {
  id: number;
  name: string;
  rollNo: string;
  CLA1: number;
  CLA2: number;
  CLA3: number;
  A1: number;
  A2: number;
  A3: number;
  Internal: number;
  Semester: number;
  Final: number;
}

interface MarksContextType {
  students: Record<string, Student[]>; // all subjects
  setStudents: React.Dispatch<React.SetStateAction<Record<string, Student[]>>>;
}

export const MarksContext = createContext<MarksContextType>({
  students: {},
  setStudents: () => {},
});

export const MarksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Record<string, Student[]>>({});

  useEffect(() => {
    // Example initial data for multiple subjects
    const subjects = ["Data Structures", "Database Systems", "AI"];
    const initialData: Record<string, Student[]> = {};

    subjects.forEach(subj => {
      initialData[subj] = Array.from({ length: 10 }).map((_, i) => ({
        id: i + 1,
        name: `Student ${i + 1}`,
        rollNo: `IT${i + 1}`,
        CLA1: Math.floor(Math.random() * 50),
        CLA2: Math.floor(Math.random() * 50),
        CLA3: Math.floor(Math.random() * 50),
        A1: Math.floor(Math.random() * 50),
        A2: Math.floor(Math.random() * 50),
        A3: Math.floor(Math.random() * 50),
        Internal: Math.floor(Math.random() * 30),
        Semester: Math.floor(Math.random() * 50),
        Final: Math.floor(Math.random() * 50),
      }));
    });

    setStudents(initialData);
  }, []);

  return (
    <MarksContext.Provider value={{ students, setStudents }}>
      {children}
    </MarksContext.Provider>
  );
};
