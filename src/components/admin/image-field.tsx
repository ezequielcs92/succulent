"use client";

import Image from "next/image";
import { useRef, useState, type DragEvent } from "react";
import { uploadImage } from "@/lib/admin/upload-image";
import { IconUpload } from "./icons";

/**
 * Una foto con arrastrar y soltar. Se comprime y sube directo al bucket apenas se elige, y la URL
 * queda en un campo oculto `name` del formulario. Vacío = sin foto.
 */
export function ImageField({
  name,
  initial,
  folder,
  aspect = "aspect-[4/3]",
  help,
  onUploadingChange,
}: {
  name: string;
  initial: string | null;
  folder: string;
  /** Tailwind aspect class for the preview, close to how the photo is cropped on the site */
  aspect?: string;
  help?: string;
  onUploadingChange?: (name: string, uploading: boolean) => void;
}) {
  const [url, setUrl] = useState(initial ?? "");
  const [preview, setPreview] = useState(initial ?? "");
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [arrastrando, setArrastrando] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  async function elegir(archivo: File | undefined) {
    if (!archivo) return;
    setError(null);
    setPreview(URL.createObjectURL(archivo));
    setSubiendo(true);
    onUploadingChange?.(name, true);
    try {
      setUrl(await uploadImage(archivo, folder));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not upload the photo.");
      setPreview(url);
    } finally {
      setSubiendo(false);
      onUploadingChange?.(name, false);
    }
  }

  function soltar(evento: DragEvent<HTMLDivElement>) {
    evento.preventDefault();
    setArrastrando(false);
    elegir(evento.dataTransfer.files[0]);
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <div
        onDragOver={(evento) => {
          evento.preventDefault();
          setArrastrando(true);
        }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={soltar}
        onClick={() => !subiendo && input.current?.click()}
        className={`group relative flex ${aspect} w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed text-center transition ${
          arrastrando ? "border-[#F1774E] bg-[#FDF0EA]" : "border-[#1C1C1B]/15 hover:border-[#F1774E]/60 hover:bg-[#FAF8F3]"
        }`}
      >
        {preview ? (
          <>
            <Image src={preview} alt="" fill sizes="480px" className="object-cover" unoptimized />
            {subiendo ? (
              <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm font-bold text-[#DE6439]">Uploading…</span>
            ) : (
              <span className="absolute inset-x-0 bottom-0 bg-[#1C1C1B]/60 py-2 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
                Change photo
              </span>
            )}
          </>
        ) : (
          <div className="px-4 py-6">
            <IconUpload className="mx-auto size-8 text-[#B29A76]" />
            <p className="mt-2 text-sm font-bold text-[#DE6439]">{arrastrando ? "Drop the photo here" : "Drag a photo here or click to choose"}</p>
            <p className="mt-1 text-xs text-[#8F8A80]">It is optimised automatically before uploading.</p>
          </div>
        )}
        <input
          ref={input}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(evento) => {
            elegir(evento.target.files?.[0]);
            evento.target.value = "";
          }}
        />
      </div>

      <div className="mt-2 flex items-start justify-between gap-3">
        {help ? <p className="text-xs text-[#8F8A80]">{help}</p> : <span />}
        {url && !subiendo ? (
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setPreview("");
            }}
            className="shrink-0 text-xs font-bold text-red-600 hover:underline"
          >
            Remove photo
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{error}</p> : null}
    </div>
  );
}
