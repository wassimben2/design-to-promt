"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadArea() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const previewUrl = useMemo(() => {
    if (!file || !file.type.startsWith("image/")) {
      return null;
    }

    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const updateFile = (nextFile: File | null) => {
    setFile(nextFile);
    setIsDragging(false);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateFile(event.target.files?.[0] ?? null);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    updateFile(event.dataTransfer.files?.[0] ?? null);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(56,189,248,0.08)] backdrop-blur-xl">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/80">
            Upload
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Add your design reference
          </h2>
        </div>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
          PNG, JPG, WEBP
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <label
            className={[
              "flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 text-center transition",
              isDragging
                ? "border-cyan-300 bg-cyan-400/10 shadow-[0_0_35px_rgba(34,211,238,0.18)]"
                : "border-fuchsia-400/30 bg-black/30 hover:border-fuchsia-300 hover:bg-white/[0.07]",
            ].join(" ")}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-fuchsia-400/30 bg-fuchsia-500/10 text-2xl text-fuchsia-200">
              +
            </div>
            <p className="text-lg font-medium text-white">
              Drag and drop your design here
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">
              Drop a UI screenshot, landing page mockup, or product flow. You can
              also click to browse files locally.
            </p>
            <span className="mt-6 inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-zinc-200">
              Upload design
            </span>
          </label>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-300">Preview</p>
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
              Placeholder
            </p>
          </div>

          <div className="relative mt-4 flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-fuchsia-500/10 via-transparent to-cyan-400/10">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Selected design preview"
                fill
                unoptimized
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="space-y-3 px-6 text-center">
                <div className="mx-auto h-16 w-16 rounded-2xl border border-white/10 bg-white/5" />
                <p className="text-sm text-zinc-300">Your uploaded design will appear here.</p>
                <p className="text-xs text-zinc-500">
                  No backend logic yet. This is a frontend preview only.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/3 p-4 text-sm text-zinc-300">
            <p className="font-medium text-white">
              {file ? file.name : "No file selected"}
            </p>
            <p className="mt-1 text-zinc-500">
              {file ? formatFileSize(file.size) : "Choose an image to see a local preview."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}