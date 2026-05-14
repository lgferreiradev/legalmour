"use client";

import { forwardRef, useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/* ── Input editorial — DESIGN_SYSTEM.md §7.3 ──
   Sem background, sem border-radius, borda inferior 1px.
   Foco: borda inferior 2px bordeaux + label flutua. */

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    const isFloating = focused || hasValue;

    return (
      <div className={cn("relative pt-5", className)}>
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-0 transition-all duration-base ease-out-expo pointer-events-none",
            "font-body text-lg-pearl-dim",
            isFloating
              ? "top-0 text-micro text-lg-bordeaux-glow"
              : "top-5 text-body"
          )}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full bg-transparent pb-3 pt-1",
            "font-body text-body text-lg-pearl",
            "border-b transition-colors duration-base ease-out-expo",
            "outline-none",
            focused
              ? "border-b-2 border-lg-bordeaux"
              : "border-b border-lg-pearl-dim",
            error && "border-lg-error"
          )}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(!!e.target.value);
            props.onBlur?.(e);
          }}
          onChange={(e) => {
            setHasValue(!!e.target.value);
            props.onChange?.(e);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-2 text-micro text-lg-error font-body"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    const isFloating = focused || hasValue;

    return (
      <div className={cn("relative pt-5", className)}>
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-0 transition-all duration-base ease-out-expo pointer-events-none",
            "font-body text-lg-pearl-dim",
            isFloating
              ? "top-0 text-micro text-lg-bordeaux-glow"
              : "top-5 text-body"
          )}
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "w-full bg-transparent pb-3 pt-1 resize-y min-h-[120px]",
            "font-body text-body text-lg-pearl",
            "border-b transition-colors duration-base ease-out-expo",
            "outline-none",
            focused
              ? "border-b-2 border-lg-bordeaux"
              : "border-b border-lg-pearl-dim",
            error && "border-lg-error"
          )}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(!!e.target.value);
            props.onBlur?.(e);
          }}
          onChange={(e) => {
            setHasValue(!!e.target.value);
            props.onChange?.(e);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-2 text-micro text-lg-error font-body"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Input, Textarea };
export type { InputProps, TextareaProps };
