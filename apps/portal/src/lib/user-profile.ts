export type UserProfile = {
  displayName: string;
  email: string;
  avatarDataUrl: string | null;
};

const STORAGE_KEY = "aomi-user-profile-v1";
const MAX_AVATAR_BYTES = 1.5 * 1024 * 1024;
const profileListeners = new Set<() => void>();

function emitUserProfileChange() {
  profileListeners.forEach((listener) => listener());
}

export function subscribeUserProfile(onStoreChange: () => void) {
  profileListeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onStoreChange();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    profileListeners.delete(onStoreChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export const defaultUserProfile: UserProfile = {
  displayName: "Gordian Etim",
  email: "etimgordian@gmail.com",
  avatarDataUrl: null,
};

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getShortName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

// getSnapshot must return a stable reference between store changes,
// so cache the parsed profile keyed on the raw localStorage string.
let profileCache: { raw: string | null; value: UserProfile } | null = null;

export function loadUserProfile(): UserProfile {
  if (typeof window === "undefined") return defaultUserProfile;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (profileCache && profileCache.raw === raw) return profileCache.value;

  let value = defaultUserProfile;
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<UserProfile>;
      value = {
        displayName: parsed.displayName ?? defaultUserProfile.displayName,
        email: parsed.email ?? defaultUserProfile.email,
        avatarDataUrl:
          typeof parsed.avatarDataUrl === "string" ? parsed.avatarDataUrl : null,
      };
    } catch {
      value = defaultUserProfile;
    }
  }
  profileCache = { raw, value };
  return value;
}

export function saveUserProfile(profile: UserProfile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  emitUserProfileChange();
}

export function readAvatarFile(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(new Error("Please choose an image file (PNG, JPG, or WebP)."));
  }
  if (file.size > MAX_AVATAR_BYTES) {
    return Promise.reject(new Error("Image must be under 1.5 MB."));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read image."));
    };
    reader.onerror = () => reject(new Error("Could not read image."));
    reader.readAsDataURL(file);
  });
}
