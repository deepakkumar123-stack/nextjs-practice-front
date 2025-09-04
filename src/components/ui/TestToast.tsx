"use client";

import React, { useContext } from "react";
import Button from "./button";
import ToastProvider, { ToastContext } from "./toastContainer";

const Demo = () => {
  const toast = useContext(ToastContext);

  if (!toast) return null;

  return (
    <div className="p-10 flex gap-2 flex-wrap">
      <Button
        variant="success"
        onClick={() =>
          toast.addToast("Saved!", "success", "Your changes have been saved.")
        }
      >
        Show Success
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast.addToast("Error!", "error", "Something went wrong.")
        }
      >
        Show Error
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.addToast("Warning!", "warning", "Please check your input.")
        }
      >
        Show Warning
      </Button>
      <Button
        variant="primary"
        onClick={() =>
          toast.addToast("Info", "info", "This is an informational message.")
        }
      >
        Show Info
      </Button>
    </div>
  );
};

const Toast = () => (
  <ToastProvider>
    <Demo />
  </ToastProvider>
);

export default Toast;
