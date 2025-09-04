"use client";

import { useState } from "react";
import { MotionAlertDialog } from "./dailog";
import Button from "./button";

export default function DemoMotionDialog() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6 space-y-4">
      <Button onClick={() => setOpen(true)} variant="primary">
        Show Success Dialog
      </Button>

      <MotionAlertDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Success!"
        description="Your operation completed successfully."
        variant="warning"
        // confirmText="Great"
        // cancelText="Close"
        onConfirm={() => console.log("Confirmed!")}
      />
    </div>
  );
}
