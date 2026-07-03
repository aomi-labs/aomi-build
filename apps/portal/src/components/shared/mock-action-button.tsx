"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";

type MockActionButtonProps = Omit<ButtonProps, "asChild" | "onClick"> & {
  /** Toast shown on click. Defaults to a generic mock notice. */
  toastMessage?: string;
  toastVariant?: "default" | "success" | "error";
};

/**
 * Button for actions that are not backed by a real API yet.
 * Gives immediate mock feedback instead of silently doing nothing.
 */
export function MockActionButton({
  toastMessage = "This action will be available once the backend lands.",
  toastVariant = "default",
  children,
  ...props
}: MockActionButtonProps) {
  const { toast } = useToast();

  return (
    <Button {...props} onClick={() => toast(toastMessage, toastVariant)}>
      {children}
    </Button>
  );
}
