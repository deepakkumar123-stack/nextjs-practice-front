"use client";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  errorMessage?: string;
  variant?: "default" | "success" | "error" | "warning";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { label, errorMessage, variant = "default", className = "", ...props },
    ref
  ) => {
    const baseStyles =
      "w-full rounded-md border px-3 py-2 text-sm outline-none transition-colors";

    const variantStyles: Record<string, string> = {
      default:
        "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
      success:
        "border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200",
      error:
        "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200",
      warning:
        "border-yellow-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200",
    };

    return (
      <div className="flex flex-col space-y-1">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
          {...props}
        />
        {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
