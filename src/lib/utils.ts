import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

//this is the demo file

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
