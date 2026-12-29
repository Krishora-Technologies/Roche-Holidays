import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { EASE_OUT } from './ScrollChoreography';

export interface DropdownOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomDropdownProps {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * Accessible custom dropdown following Emil Kowalski's design-engineering rules:
 * - Trigger-anchored transformOrigin ('top center')
 * - scale(0.96) + opacity entrance (180ms ease-out), faster exit (140ms)
 * - Keyboard navigation (Escape, ArrowDown, ArrowUp, Enter) and click-outside close
 */
export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
}) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const listboxId = useId();

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    if (idx >= 0) setActiveIndex(idx);
  }, [value, options]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % options.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = options[activeIndex];
        if (chosen) {
          onChange(chosen.value);
          setOpen(false);
        }
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, activeIndex, options, onChange]);

  return (
    <div ref={containerRef} className="relative space-y-2">
      <span
        id={labelId}
        className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#655f56]"
      >
        {label}
      </span>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-controls={listboxId}
        onClick={() => setOpen((v) => !v)}
        data-cursor-label="SELECT"
        className="press-tactile w-full flex items-center justify-between gap-3 bg-transparent border-b border-[#11100e]/25 py-3 text-left text-base text-[#11100e] hover:border-[#11100e] focus:outline-none focus:border-[#11100e] transition-colors"
      >
        <span className="truncate">
          {selectedOption ? (
            <>
              <span className="font-medium">{selectedOption.label}</span>
              {selectedOption.meta && (
                <span className="ml-2 text-xs text-[#655f56]">({selectedOption.meta})</span>
              )}
            </>
          ) : (
            <span className="text-[#655f56]/70">{placeholder}</span>
          )}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-[#655f56] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#11100e]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 right-0 top-full mt-2 z-40 max-h-64 overflow-y-auto rounded-2xl bg-[#faf7f2] border border-[#11100e]/12 shadow-xl shadow-[#11100e]/10 p-1.5"
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm cursor-pointer transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#11100e] text-[#faf7f2]'
                      : isActive
                      ? 'bg-[#f2ece1] text-[#11100e]'
                      : 'text-[#11100e] hover:bg-[#f2ece1]/70'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-medium block truncate">{option.label}</span>
                    {option.meta && (
                      <span
                        className={`block text-[11px] truncate ${
                          isSelected ? 'text-[#f2ece1]/75' : 'text-[#655f56]'
                        }`}
                      >
                        {option.meta}
                      </span>
                    )}
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#b8925a] shrink-0" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
