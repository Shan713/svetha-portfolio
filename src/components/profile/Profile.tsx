"use client";

import { useState } from "react";
import { Digicam } from "./Digicam";
import { ProfileDialog } from "./ProfileDialog";
import { SectionHeading } from "@/components/SectionHeading";

export function Profile() {
  const [open, setOpen] = useState(false);
  return (
    <section id="profile" aria-labelledby="profile-heading" className="relative overflow-clip px-[var(--gutter)] py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        <SectionHeading id="profile-heading" index="02" kicker="Profile" title="Profile Cam" className="text-center [&>p]:justify-center" />
        <Digicam onOpenProfile={() => setOpen(true)} />
        <p className="osd -mt-4 flex items-center gap-2 text-[12px] text-pearl-dim">
          <span aria-hidden className="size-1.5 animate-blink rounded-full bg-rec" />
          Click on the camera to view my profile
        </p>
      </div>
      <ProfileDialog open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
