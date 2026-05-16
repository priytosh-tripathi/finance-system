"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

export function useDemoToast() {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const t = setTimeout(() => {
      toast("🎭 Demo mode", {
        description: "All numbers are mocked. Plug in real APIs anytime.",
      });
    }, 600);
    return () => clearTimeout(t);
  }, []);
}
