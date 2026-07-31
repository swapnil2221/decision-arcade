"use client";
import { openForm } from "@/lib/forms";

interface Props {
  url: string | null;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function FormButton({ url, children, className, style }: Props) {
  return (
    <button
      onClick={() => openForm(url)}
      className={className}
      style={style}
    >
      {children}
    </button>
  );
}
