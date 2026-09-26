import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Two-digit ordinal for numbered rows and eyebrows: 1 -> "01". */
export function ordinal(n: number) {
  return String(n).padStart(2, "0");
}

/** Lowercase ASCII slug for derived ids: "L’enjeu du projet" -> "l-enjeu-du-projet". */
export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
