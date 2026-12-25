"use client";

import { ImagePlus, X, FileImage } from "lucide-react";

import { useEffect, useRef, useState, type ChangeEvent } from "react";

const MAX_FILE_SIZE = 4 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ReferenceUpload() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];

    setError("");

    if (!selectedFile) {
      setFile(null);
      setPreview("");
      return;
    }

    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError("Please select a JPG, PNG or WEBP image.");

      setFile(null);
      setPreview("");
      event.target.value = "";

      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Your image must be smaller than 4 MB.");

      setFile(null);
      setPreview("");
      event.target.value = "";

      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  }

  function removeImage() {
    setFile(null);
    setPreview("");
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="referenceImage"
          className="text-sm font-medium text-neutral-300"
        >
          Reference image
        </label>

        <span className="text-xs text-neutral-500">Optional</span>
      </div>

      <input
        ref={inputRef}
        id="referenceImage"
        name="referenceImage"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="sr-only"
      />

      {!preview ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="
            flex w-full flex-col items-center
            justify-center gap-3 rounded-xl
            border border-dashed border-white/20
            bg-dark px-4 py-7 text-center
            transition hover:border-gold/50
            hover:bg-gold/5
          "
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-gold/10">
            <ImagePlus size={23} className="text-gold" />
          </div>

          <div>
            <p className="text-sm font-medium text-gold">
              Upload reference image
            </p>

            <p className="mt-2 text-xs text-neutral-400">
              Choose a tattoo design or inspiration photo.
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              JPG, PNG or WEBP · Maximum 4 MB
            </p>
          </div>
        </button>
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-dark">
          <div className="relative flex h-60 items-center justify-center bg-black/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Selected tattoo reference"
              className="h-full w-full object-contain"
            />

            <button
              type="button"
              onClick={removeImage}
              aria-label="Remove reference image"
              className="
                absolute right-3 top-3
                flex size-9 items-center
                justify-center rounded-full
                border border-white/10
                bg-black/80 text-white
                transition hover:bg-red-600
              "
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 p-4">
            <FileImage size={20} className="shrink-0 text-gold" />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{file?.name}</p>

              <p className="mt-1 text-xs text-neutral-500">
                {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="shrink-0 text-xs font-medium text-gold hover:underline"
            >
              Change
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}

      <p className="text-xs leading-relaxed text-neutral-500">
        Share a design you like so I can better understand your tattoo idea.
      </p>
    </div>
  );
}
