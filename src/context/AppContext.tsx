import React, { createContext, useContext, useState, ReactNode } from "react";

export type FieldOfInterest = "Tech" | "Business" | "Creative" | "Healthcare" | "Education";
export type CurrentLevel = "Beginner" | "Intermediate" | "Expert / Senior";

export interface UserProfile {
  fullName: string;
  fieldOfInterest: FieldOfInterest;
  specialty: string;
  currentLevel: CurrentLevel;
  topSkills: string[];
  quizScore?: number;
  quizAnswers?: number[];
  skillGaps?: string[];
  interviewScore?: number;
  cvGenerated?: boolean;
}

interface AppContextType {
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};
