"use client";
import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer(targetMs: number, active: boolean) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const decisionTimesRef = useRef<number[]>([]);
  const decisionStartRef = useRef<number>(Date.now());

  const start = useCallback(() => {
    startTimeRef.current = Date.now();
    decisionStartRef.current = Date.now();
  }, []);

  const recordDecision = useCallback(() => {
    const dt = Date.now() - decisionStartRef.current;
    decisionTimesRef.current.push(dt);
    decisionStartRef.current = Date.now();
    return dt;
  }, []);

  useEffect(() => {
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active]);

  // Pause when tab hidden for >15 seconds
  useEffect(() => {
    if (!active) return;
    let hiddenAt: number | null = null;
    const handleVisibility = () => {
      if (document.hidden) {
        hiddenAt = Date.now();
      } else {
        if (hiddenAt && Date.now() - hiddenAt > 15000) {
          startTimeRef.current += Date.now() - hiddenAt;
        }
        hiddenAt = null;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [active]);

  const pct = Math.min(100, (elapsedMs / targetMs) * 100);
  const withinTarget = elapsedMs <= targetMs;

  return {
    elapsedMs,
    targetMs,
    pct,
    withinTarget,
    decisionTimes: decisionTimesRef.current,
    start,
    recordDecision,
  };
}
