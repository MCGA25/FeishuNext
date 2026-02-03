"use client";

import { useEffect, useState } from "react";

type Props = {
  src: string;
  alt?: string;
};

export function ImageLightbox({ src, alt }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt ?? ""}
        loading="lazy"
        className="feishu-img feishu-img-clickable"
        onClick={() => setOpen(true)}
      />
      {open ? (
        <div className="feishu-lightbox" onClick={() => setOpen(false)}>
          <div className="feishu-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt ?? ""} className="feishu-lightbox-img" />
          </div>
        </div>
      ) : null}
    </>
  );
}

