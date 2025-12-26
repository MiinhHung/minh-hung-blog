"use client";

import { useState } from "react";
import ContactCard from "@/components/ContactCard";
import QrModal from "@/components/QrModal";

export default function ContactClient() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ContactCard onOpenQr={() => setOpen(true)} />
      <QrModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}