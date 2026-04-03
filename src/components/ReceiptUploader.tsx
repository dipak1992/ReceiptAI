"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, Camera, FileText, Loader2, Sparkles } from "lucide-react";
import { ParsedReceipt } from "@/lib/types";

interface ReceiptUploaderProps {
  onReceiptParsed: (receipt: ParsedReceipt) => void;
}

export default function ReceiptUploader({ onReceiptParsed }: ReceiptUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [manualText, setManualText] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processImage = useCallback(
    async (file: File) => {
      setIsProcessing(true);
      setPreviewUrl(URL.createObjectURL(file));

      try {
        const reader = new FileReader();
        const base64 = await new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });

        const res = await fetch("/api/parse-receipt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: base64 }),
        });

        if (!res.ok) throw new Error("Failed to parse receipt");
        const data: ParsedReceipt = await res.json();
        onReceiptParsed(data);
      } catch (err) {
        console.error(err);
        alert("Failed to parse receipt. Try again or enter manually.");
      } finally {
        setIsProcessing(false);
        setPreviewUrl(null);
      }
    },
    [onReceiptParsed]
  );

  const processText = async () => {
    if (!manualText.trim()) return;
    setIsProcessing(true);

    try {
      const res = await fetch("/api/parse-receipt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: manualText }),
      });

      if (!res.ok) throw new Error("Failed to parse receipt");
      const data: ParsedReceipt = await res.json();
      onReceiptParsed(data);
      setManualText("");
      setManualMode(false);
    } catch (err) {
      console.error(err);
      alert("Failed to parse. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        processImage(file);
      }
    },
    [processImage]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImage(file);
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setManualMode(false)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            !manualMode
              ? "bg-[var(--accent-green)] text-black"
              : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-white"
          }`}
        >
          <Camera size={16} />
          Scan Receipt
        </button>
        <button
          onClick={() => setManualMode(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            manualMode
              ? "bg-[var(--accent-green)] text-black"
              : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-white"
          }`}
        >
          <FileText size={16} />
          Enter Manually
        </button>
      </div>

      {!manualMode ? (
        /* Image Upload Zone */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`upload-zone rounded-2xl p-10 text-center cursor-pointer transition-all ${
            isDragging ? "dragging" : ""
          } ${isProcessing ? "pointer-events-none opacity-60" : ""}`}
        >
          {isProcessing ? (
            <div className="flex flex-col items-center gap-4">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="Receipt preview"
                  className="w-32 h-40 object-cover rounded-lg opacity-50"
                />
              )}
              <Loader2 className="w-10 h-10 text-[var(--accent-green)] animate-spin" />
              <div>
                <p className="text-lg font-semibold">Analyzing receipt...</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  AI is extracting details & finding deductions
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent-green-dim)] flex items-center justify-center">
                <Upload className="w-8 h-8 text-[var(--accent-green)]" />
              </div>
              <div>
                <p className="text-lg font-semibold">
                  Drop receipt image here or click to upload
                </p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Supports JPG, PNG, HEIC — AI extracts everything automatically
                </p>
              </div>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        /* Manual Entry */
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <textarea
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder={`Paste or type receipt details, e.g.:\n\nStarbucks\nDate: 2024-03-15\nTotal: $12.50\nCoffee meeting with client`}
            className="w-full h-40 bg-[var(--bg-secondary)] rounded-xl p-4 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] border border-[var(--border-color)] focus:border-[var(--accent-green)] focus:outline-none resize-none transition-colors"
          />
          <button
            onClick={processText}
            disabled={isProcessing || !manualText.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-[var(--accent-green)] text-black font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40"
          >
            {isProcessing ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Sparkles size={18} />
            )}
            Parse with AI
          </button>
        </div>
      )}
    </div>
  );
}
