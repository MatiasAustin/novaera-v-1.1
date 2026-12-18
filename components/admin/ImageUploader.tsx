"use client";

import React, { useRef, useState } from "react";
import { Upload, X, Image as ImageIcon, Link2, CheckCircle2, Loader2, Sparkles, ArrowLeft, ArrowRight } from "lucide-react";
import { compressImageFile, CompressedImageResult } from "@/lib/image-compress";

interface SingleImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
  required?: boolean;
}

export function SingleImageUploader({
  label,
  value,
  onChange,
  helperText,
  required,
}: SingleImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [stats, setStats] = useState<CompressedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const handleFile = async (file: File) => {
    setError(null);
    setIsCompressing(true);
    try {
      const result = await compressImageFile(file, {
        maxWidth: 1440,
        maxHeight: 1440,
        initialQuality: 0.84,
        maxSizeKB: 220,
      });
      setStats(result);
      onChange(result.dataUrl);
    } catch (err: any) {
      setError(err?.message || "Failed to compress image.");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-zinc-400 uppercase text-[9px] font-mono tracking-wider">
          {label} {required && "*"}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[9px] font-mono uppercase text-zinc-500 hover:text-coral transition-colors cursor-pointer bg-transparent border-0"
        >
          <Link2 size={10} />
          {showUrlInput ? "Hide URL Input" : "Or Paste URL"}
        </button>
      </div>

      {/* Dropzone + Preview */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed transition-all p-3 bg-zinc-50 ${
          isDragging ? "border-coral bg-coral/5" : "border-zinc-250 hover:border-zinc-400"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />

        {value ? (
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative w-full sm:w-36 aspect-video bg-zinc-200 overflow-hidden border border-zinc-200 shrink-0">
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setStats(null);
                }}
                title="Remove image"
                className="absolute top-1 right-1 bg-black/80 hover:bg-red-600 text-white p-1 cursor-pointer border-0 transition-colors"
              >
                <X size={11} />
              </button>
            </div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={isCompressing}
                  className="inline-flex items-center gap-1.5 bg-black hover:bg-coral text-white font-mono text-[9px] uppercase tracking-wider px-3 py-1.5 cursor-pointer border-0 transition-colors"
                >
                  {isCompressing ? <Loader2 size={11} className="animate-spin" /> : <Upload size={11} />}
                  Replace & Auto-Compress
                </button>
                {stats && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 font-mono text-[9px] font-bold">
                    <Sparkles size={10} />
                    {stats.originalSizeKB}KB → {stats.compressedSizeKB}KB
                    {stats.reductionPercent > 0 ? ` (-${stats.reductionPercent}%)` : ""} • {stats.format} ({stats.width}×{stats.height})
                  </span>
                )}
              </div>
              <p className="text-[10px] text-zinc-500 font-sans truncate">
                {value.startsWith("data:") ? "Auto-compressed WebP/JPEG asset ready for instant save" : value}
              </p>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isCompressing}
            className="w-full py-5 flex flex-col items-center justify-center gap-2 text-center cursor-pointer bg-transparent border-0"
          >
            {isCompressing ? (
              <>
                <Loader2 size={20} className="text-coral animate-spin" />
                <span className="font-mono text-[10px] uppercase text-zinc-600 font-bold">
                  Compressing & Optimizing to WebP...
                </span>
              </>
            ) : (
              <>
                <div className="w-9 h-9 bg-white border border-zinc-200 flex items-center justify-center text-zinc-500">
                  <Upload size={16} />
                </div>
                <div className="space-y-0.5">
                  <p className="font-mono text-[10px] uppercase font-bold text-black">
                    Drop image here or click to upload
                  </p>
                  <p className="font-sans text-[11px] text-zinc-500">
                    Auto-compressed to crisp WebP (&lt; 220KB, max 1440px)
                  </p>
                </div>
              </>
            )}
          </button>
        )}
      </div>

      {showUrlInput && (
        <input
          type="text"
          placeholder="https://... or /showcase/image.webp"
          value={value}
          onChange={(e) => {
            setStats(null);
            onChange(e.target.value);
          }}
          className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
        />
      )}

      {error && <p className="text-[10px] text-red-600 font-mono">{error}</p>}
      {helperText && !error && <p className="text-[10px] text-zinc-400 font-sans">{helperText}</p>}
    </div>
  );
}

interface MultiImageUploaderProps {
  label: string;
  values: string[];
  onChange: (urls: string[]) => void;
  maxImages?: number;
}

export function MultiImageUploader({
  label,
  values,
  onChange,
  maxImages = 8,
}: MultiImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [lastSummary, setLastSummary] = useState<string | null>(null);
  const [urlDraft, setUrlDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | File[]) => {
    setError(null);
    const files = Array.from(fileList).slice(0, Math.max(0, maxImages - values.length));
    if (files.length === 0) {
      setError(`Maximum ${maxImages} gallery images allowed.`);
      return;
    }

    setIsCompressing(true);
    try {
      const compressedResults: CompressedImageResult[] = [];
      for (const f of files) {
        const res = await compressImageFile(f, {
          maxWidth: 1440,
          maxHeight: 1440,
          initialQuality: 0.82,
          maxSizeKB: 200,
        });
        compressedResults.push(res);
      }

      const newUrls = compressedResults.map((r) => r.dataUrl);
      onChange([...values, ...newUrls]);

      const totalBefore = compressedResults.reduce((sum, r) => sum + r.originalSizeKB, 0);
      const totalAfter = compressedResults.reduce((sum, r) => sum + r.compressedSizeKB, 0);
      const savedPct = totalBefore > totalAfter ? Math.round(((totalBefore - totalAfter) / totalBefore) * 100) : 0;
      setLastSummary(
        `Added ${compressedResults.length} image(s): ${totalBefore}KB → ${totalAfter}KB (-${savedPct}% WebP)`
      );
    } catch (err: any) {
      setError(err?.message || "Failed to compress one or more images.");
    } finally {
      setIsCompressing(false);
    }
  };

  const removeAt = (idx: number) => {
    onChange(values.filter((_, i) => i !== idx));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= values.length) return;
    const copy = [...values];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onChange(copy);
  };

  const addManualUrl = () => {
    const trimmed = urlDraft.trim();
    if (!trimmed) return;
    if (values.length >= maxImages) {
      setError(`Maximum ${maxImages} gallery images allowed.`);
      return;
    }
    onChange([...values, trimmed]);
    setUrlDraft("");
    setError(null);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="block text-zinc-400 uppercase text-[9px] font-mono tracking-wider">
          {label} ({values.length}/{maxImages})
        </label>
        {lastSummary && (
          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-700 font-bold">
            <CheckCircle2 size={10} />
            {lastSummary}
          </span>
        )}
      </div>

      {/* Multi Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed p-3 bg-zinc-50 transition-all ${
          isDragging ? "border-coral bg-coral/5" : "border-zinc-250 hover:border-zinc-400"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-left">
            <div className="w-8 h-8 bg-white border border-zinc-200 flex items-center justify-center text-zinc-500 shrink-0">
              {isCompressing ? <Loader2 size={14} className="animate-spin text-coral" /> : <ImageIcon size={14} />}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase font-bold text-black">
                {isCompressing ? "Auto-Compressing Gallery Images..." : "Upload Multiple Gallery Images"}
              </p>
              <p className="font-sans text-[10px] text-zinc-500">
                Drag & drop multiple files — automatically resized & compressed to WebP
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isCompressing || values.length >= maxImages}
            onClick={() => inputRef.current?.click()}
            className="bg-black hover:bg-coral disabled:bg-zinc-300 text-white font-mono text-[9px] uppercase tracking-wider px-3.5 py-2 cursor-pointer border-0 transition-colors shrink-0 inline-flex items-center gap-1.5"
          >
            <Upload size={11} />
            Add Images
          </button>
        </div>

        {/* Thumbnails Grid */}
        {values.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-zinc-200">
            {values.map((url, idx) => (
              <div key={idx} className="group relative aspect-video bg-zinc-200 border border-zinc-200 overflow-hidden">
                <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                <div className="absolute top-1 left-1 bg-black/75 text-white font-mono text-[8px] px-1.5 py-0.5">
                  #{idx + 1}
                </div>
                <div className="absolute top-1 right-1 flex gap-1">
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      title="Move left"
                      className="bg-black/75 hover:bg-black text-white p-1 border-0 cursor-pointer"
                    >
                      <ArrowLeft size={9} />
                    </button>
                  )}
                  {idx < values.length - 1 && (
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      title="Move right"
                      className="bg-black/75 hover:bg-black text-white p-1 border-0 cursor-pointer"
                    >
                      <ArrowRight size={9} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeAt(idx)}
                    title="Remove"
                    className="bg-black/75 hover:bg-red-600 text-white p-1 border-0 cursor-pointer"
                  >
                    <X size={9} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Optional URL quick add */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Or paste image URL and click Add..."
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addManualUrl();
            }
          }}
          className="flex-1 bg-zinc-50 border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
        />
        <button
          type="button"
          onClick={addManualUrl}
          className="px-3 py-1.5 bg-zinc-200 hover:bg-black hover:text-white font-mono text-[9px] uppercase font-bold cursor-pointer border-0 transition-colors"
        >
          + Add URL
        </button>
      </div>

      {error && <p className="text-[10px] text-red-600 font-mono">{error}</p>}
    </div>
  );
}
