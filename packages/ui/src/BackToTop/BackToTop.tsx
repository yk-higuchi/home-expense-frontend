"use client";

import { type ReactElement, useEffect, useState } from "react";

import { ChevronUpIcon } from "../icons/icons";
import styles from "./BackToTop.module.css";

export interface BackToTopProps {
  watch?: string;
  focusTarget?: string;
  label?: string;
}

export const BackToTop = ({
  watch = "header",
  focusTarget,
  label = "ページの先頭へ",
}: BackToTopProps): ReactElement | null => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const target = document.querySelector(watch);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [watch]);
  if (!visible) return null;
  const handleClick = (): void => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (focusTarget)
      document.getElementById(focusTarget)?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      className={styles.button}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      <ChevronUpIcon size={20} />
    </button>
  );
};
