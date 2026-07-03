"use client";

import { useUserProfile } from "@/components/providers/user-profile-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/user-profile";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
  size?: "sm" | "md" | "lg";
  shape?: "square" | "circle";
};

const sizeClass = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-8 w-8 text-[12px]",
  lg: "h-16 w-16 text-lg",
} as const;

const shapeClass = {
  square: "rounded-md",
  circle: "rounded-full",
} as const;

export function UserAvatar({
  className,
  imageClassName,
  fallbackClassName,
  size = "sm",
  shape = "square",
}: UserAvatarProps) {
  const { profile } = useUserProfile();
  const initials = getInitials(profile.displayName);
  const radius = shapeClass[shape];

  return (
    <Avatar className={cn(sizeClass[size], radius, className)}>
      {profile.avatarDataUrl ? (
        <AvatarImage
          src={profile.avatarDataUrl}
          alt={profile.displayName}
          className={cn("object-cover", imageClassName)}
        />
      ) : null}
      <AvatarFallback className={cn(radius, "bg-surface-2 text-subtle", fallbackClassName)}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
