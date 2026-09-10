import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";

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
  saveProfile: (profile: Partial<UserProfile>) => Promise<void>;
  saveProgress: (progress: Partial<UserProfile>) => Promise<void>;
  loadingProfile: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { user: authUser } = useAuth();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Load user data from Supabase when auth state changes
  const loadUserData = useCallback(async () => {
    if (!authUser) {
      setUser(null);
      setLoadingProfile(false);
      return;
    }

    setLoadingProfile(true);
    try {
      const [{ data: profile }, { data: progress }] = await Promise.all([
        supabase.from("profiles").select("*").eq("user_id", authUser.id).single(),
        supabase.from("user_progress").select("*").eq("user_id", authUser.id).single(),
      ]);

      if (profile?.onboarding_completed) {
        setUser({
          fullName: profile.full_name || "",
          fieldOfInterest: (profile.field_of_interest as FieldOfInterest) || "Tech",
          specialty: profile.specialty || "",
          currentLevel: (profile.current_level as CurrentLevel) || "Beginner",
          topSkills: profile.top_skills || [],
          quizScore: progress?.quiz_score ?? undefined,
          quizAnswers: progress?.quiz_answers ?? undefined,
          skillGaps: progress?.skill_gaps ?? undefined,
          interviewScore: progress?.interview_score ?? undefined,
          cvGenerated: progress?.cv_generated ?? false,
        });
      }
    } catch (err) {
      console.error("Error loading user data:", err);
    } finally {
      setLoadingProfile(false);
    }
  }, [authUser]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const saveProfile = async (profile: Partial<UserProfile>) => {
    if (!authUser) return;
    await supabase.from("profiles").update({
      full_name: profile.fullName,
      field_of_interest: profile.fieldOfInterest,
      specialty: profile.specialty,
      current_level: profile.currentLevel,
      top_skills: profile.topSkills,
      onboarding_completed: true,
    }).eq("user_id", authUser.id);
  };

  const saveProgress = async (progress: Partial<UserProfile>) => {
    if (!authUser) return;
    const updates: Record<string, unknown> = {};
    if (progress.quizScore !== undefined) updates.quiz_score = progress.quizScore;
    if (progress.quizAnswers !== undefined) updates.quiz_answers = progress.quizAnswers;
    if (progress.skillGaps !== undefined) updates.skill_gaps = progress.skillGaps;
    if (progress.interviewScore !== undefined) updates.interview_score = progress.interviewScore;
    if (progress.cvGenerated !== undefined) updates.cv_generated = progress.cvGenerated;

    if (Object.keys(updates).length > 0) {
      await supabase.from("user_progress").update(updates).eq("user_id", authUser.id);
    }
  };

  return (
    <AppContext.Provider value={{ user, setUser, saveProfile, saveProgress, loadingProfile }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};
