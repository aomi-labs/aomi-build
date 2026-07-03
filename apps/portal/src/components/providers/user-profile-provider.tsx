"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultUserProfile,
  getShortName,
  loadUserProfile,
  saveUserProfile,
  subscribeUserProfile,
  type UserProfile,
} from "@/lib/user-profile";

type UserProfileContextValue = {
  profile: UserProfile;
  shortName: string;
  setDisplayName: (displayName: string) => void;
  setAvatarDataUrl: (avatarDataUrl: string | null) => void;
  updateProfile: (patch: Partial<Pick<UserProfile, "displayName" | "avatarDataUrl">>) => void;
};

const UserProfileContext = createContext<UserProfileContextValue | null>(null);

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) {
    throw new Error("useUserProfile must be used within UserProfileProvider");
  }
  return ctx;
}

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const profile = useSyncExternalStore(
    subscribeUserProfile,
    loadUserProfile,
    () => defaultUserProfile
  );

  const setDisplayName = useCallback(
    (displayName: string) => {
      saveUserProfile({
        ...profile,
        displayName: displayName.trim() || defaultUserProfile.displayName,
      });
    },
    [profile]
  );

  const setAvatarDataUrl = useCallback(
    (avatarDataUrl: string | null) => {
      saveUserProfile({ ...profile, avatarDataUrl });
    },
    [profile]
  );

  const updateProfile = useCallback(
    (patch: Partial<Pick<UserProfile, "displayName" | "avatarDataUrl">>) => {
      saveUserProfile({ ...profile, ...patch });
    },
    [profile]
  );

  const value = useMemo(
    () => ({
      profile,
      shortName: getShortName(profile.displayName),
      setDisplayName,
      setAvatarDataUrl,
      updateProfile,
    }),
    [profile, setDisplayName, setAvatarDataUrl, updateProfile]
  );

  return (
    <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>
  );
}
