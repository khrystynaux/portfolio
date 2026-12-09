"use client";

import { useEffect } from "react";
import { EXPERIENCE_COOKIE, type Experience } from "@/lib/routes";

/** Visiting an experience makes it the visitor's default for next time (1 year) */
export default function RememberExperience({ value }: { value: Experience }) {
  useEffect(() => {
    document.cookie = `${EXPERIENCE_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`;
  }, [value]);
  return null;
}
