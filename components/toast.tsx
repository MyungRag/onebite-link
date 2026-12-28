"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
};

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-20 flex justify-center px-6">
      <p
        role="alert"
        className="max-w-[400px] rounded-[8px] border border-[var(--error)] bg-[var(--surface)] px-4 py-3 text-sm leading-[1.4] text-[var(--danger)]"
      >
        {message}
      </p>
    </div>
  );
}
