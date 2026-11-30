"use client";

import { useState, useCallback, useRef, useEffect, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

interface MenuItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface FloatingMenuProps {
  items?: MenuItem[];
}

function MenuButton({
  item,
  onSelect,
  isOpen,
  index,
}: {
  item: MenuItem;
  onSelect: () => void;
  isOpen: boolean;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingLeave = useRef(false);
  const chars = Array.from(item.label);
  const lockDuration = 30 * chars.length + 300;

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  const handleEnter = useCallback(() => {
    pendingLeave.current = false;
    if (hovered || reduceMotion) return;
    setHovered(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      if (pendingLeave.current) setHovered(false);
    }, lockDuration);
  }, [hovered, lockDuration, reduceMotion]);

  const handleLeave = useCallback(() => {
    if (timer.current !== null) pendingLeave.current = true;
    else setHovered(false);
  }, []);

  const props = {
    onClick: onSelect,
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
    "aria-label": item.label,
    className: "liquid-menu-item inline-flex min-h-11 items-center justify-center px-3 text-[#f7f1ed] text-[24px] uppercase leading-none",
    style: { fontFamily: "'Trobika', 'Barlow Condensed', sans-serif", letterSpacing: "-0.03em" },
    animate: { opacity: isOpen ? 1 : 0 },
    transition: { duration: reduceMotion ? 0 : 0.4, delay: isOpen && !reduceMotion ? 0.4 + 0.08 * index : 0, ease },
  };
  const letters = (
    <span className="flex justify-center" aria-hidden="true">
      {chars.map((char, i) => (
        <span key={i} className="inline-block h-[1em] overflow-hidden whitespace-pre">
          <span
            className="flex flex-col"
            style={{
              transitionProperty: "transform",
              transitionDuration: hovered ? "800ms" : "0ms",
              transitionDelay: hovered ? `${30 * i}ms` : "0ms",
              transform: hovered ? "translateY(-50%)" : "translateY(0%)",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <span className="block h-[1em] leading-none">{char}</span>
            <span className="block h-[1em] leading-none">{char}</span>
          </span>
        </span>
      ))}
    </span>
  );

  return item.href
    ? <motion.a href={item.href} {...props}>{letters}</motion.a>
    : <motion.button type="button" {...props}>{letters}</motion.button>;
}

const defaultItems: MenuItem[] = [
  { label: "Home" },
  { label: "Works" },
  { label: "Contact" },
];

export default function FloatingMenu({ items = defaultItems }: FloatingMenuProps) {
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const color = isOpen ? "#f7f1ed" : "#242424";

  useEffect(() => {
    if (!isOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  return (
    <motion.nav
      ref={containerRef}
      aria-label="Main navigation"
      className="liquid-menu fixed left-1/2 z-[100]"
      style={{ x: "-50%" }}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <motion.div
        className="liquid-menu-shell relative flex flex-col overflow-hidden"
        animate={{ width: isOpen ? 280 : 150, height: isOpen ? 260 : 48, borderRadius: isOpen ? 32 : 72 }}
        whileHover={isOpen || reduceMotion ? undefined : { scale: 1.05 }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          ease,
          height: { duration: reduceMotion ? 0 : isOpen ? 0.8 : 0.15, ease },
          scale: { duration: reduceMotion ? 0 : 0.25, ease },
        }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[#FFE862]"
          aria-hidden="true"
          animate={{ borderColor: isOpen ? "#FFE862" : "#d1bb3b" }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
          style={{ borderWidth: 1, borderStyle: "solid", borderRadius: "inherit" }}
        />
        <motion.div
          className="pointer-events-none absolute left-1/2 bg-[#242424]"
          aria-hidden="true"
          style={{ width: "200%", height: "200%", borderRadius: "50%", x: "-50%" }}
          animate={{ bottom: isOpen ? "-20%" : "-200%" }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: isOpen && !reduceMotion ? 0.1 : 0, ease }}
        />
        <motion.button
          ref={toggleRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="liquid-menu-toggle relative z-10 order-2 flex w-full shrink-0 cursor-pointer items-center justify-between"
          onClick={() => setIsOpen(!isOpen)}
          animate={{ paddingInline: isOpen ? 24 : 20, paddingBottom: isOpen ? 12 : 0, color }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
        >
          <span className="text-[14px] leading-none md:text-[20px]">Menu</span>
          <span className="relative flex h-6 w-6 items-center justify-center" aria-hidden="true">
            {[-1, 1].map((direction) => (
              <motion.span
                key={direction}
                className="absolute block h-[2px] w-[18px] rounded-full bg-current"
                animate={{ rotate: isOpen ? direction * -45 : 0, y: isOpen ? 0 : direction * 3 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, ease }}
              />
            ))}
          </span>
        </motion.button>
        <div id={panelId} inert={!isOpen} className="relative z-10 min-h-0 flex-1 overflow-y-auto">
          <div className="flex min-h-full flex-col items-center justify-center gap-6 px-4 py-3">
            {items.map((item, index) => (
              <MenuButton
                key={item.label}
                item={item}
                isOpen={isOpen}
                index={index}
                onSelect={() => {
                  setIsOpen(false);
                  const destination = item.href?.startsWith("#")
                    ? document.getElementById(item.href.slice(1))
                    : null;
                  if (destination) destination.focus({ preventScroll: true });
                  else if (!item.href) toggleRef.current?.focus();
                  item.onClick?.();
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}
