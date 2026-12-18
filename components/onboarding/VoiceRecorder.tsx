"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Mic, 
  Square, 
  Play, 
  Pause, 
  RotateCcw, 
  Check, 
  AlertCircle, 
  Volume2, 
  FileText,
  Loader2
} from "lucide-react";

interface VoiceRecorderProps {
  onRecordingComplete: (blob: Blob, durationSeconds: number, transcript?: string) => void;
  onCancel?: () => void;
  promptTitle?: string;
  promptDescription?: string;
}

export function VoiceRecorder({
  onRecordingComplete,
  onCancel,
  promptTitle,
  promptDescription
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [transcript, setTranscript] = useState("");
  const [micError, setMicError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  // Setup Web Speech API if supported
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = 
        (window as any).SpeechRecognition || 
        (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-US";

          recognition.onresult = (event: any) => {
            let currentTranscript = "";
            for (let i = 0; i < event.results.length; i++) {
              currentTranscript += event.results[i][0].transcript + " ";
            }
            setTranscript(currentTranscript.trim());
          };

          recognition.onerror = (event: any) => {
            console.warn("[SPEECH RECOGNITION] Notice:", event.error);
          };

          recognitionRef.current = recognition;
        } catch (err) {
          console.warn("[SPEECH RECOGNITION] Init error:", err);
        }
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // Start recording
  const startRecording = async () => {
    setMicError(null);
    setAudioUrl(null);
    setAudioBlob(null);
    setDuration(0);
    setTranscript("");
    audioChunksRef.current = [];

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Audio recording is not supported in this browser environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Determine mime type
      let mimeType = "audio/webm";
      if (typeof MediaRecorder.isTypeSupported === "function") {
        if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
          mimeType = "audio/webm;codecs=opus";
        } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
          mimeType = "audio/mp4";
        } else if (MediaRecorder.isTypeSupported("audio/ogg")) {
          mimeType = "audio/ogg";
        }
      }

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const fullBlob = new Blob(audioChunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(fullBlob);
        setAudioBlob(fullBlob);
        setAudioUrl(url);

        // Stop all audio tracks to release microphone hardware
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start(250); // Slice every 250ms
      setIsRecording(true);
      setIsPaused(false);

      // Start duration timer
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);

      // Start speech recognition if available
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          // Already started or busy
        }
      }
    } catch (err: any) {
      console.error("[VOICE RECORDER] Mic access error:", err);
      setMicError(
        err.name === "NotAllowedError" || err.name === "PermissionDeniedError"
          ? "Microphone access was denied. Please allow microphone permissions in your browser settings."
          : `Unable to access microphone: ${err.message || "Device unavailable"}`
      );
      setIsRecording(false);
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    }
  };

  // Retake recording
  const retakeRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setAudioBlob(null);
    setDuration(0);
    setTranscript("");
    setIsPlaying(false);
  };

  // Save / Attach recording
  const handleConfirm = () => {
    if (!audioBlob) return;
    onRecordingComplete(audioBlob, duration, transcript);
  };

  return (
    <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-xs transition-all">
      {/* Prompt Header */}
      {promptTitle && (
        <div className="mb-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-coral font-bold">
            <Volume2 size={13} />
            <span>NOVAERA Guided Voice Assistant</span>
          </div>
          <h4 className="font-display font-bold text-base text-brand-black mt-1">
            {promptTitle}
          </h4>
          {promptDescription && (
            <p className="text-zinc-600 text-xs mt-1 leading-relaxed">
              {promptDescription}
            </p>
          )}
        </div>
      )}

      {/* Mic Error Notice */}
      {micError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 mb-4 flex items-start gap-2">
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span>{micError}</span>
        </div>
      )}

      {/* Active Recording State */}
      {isRecording && (
        <div className="py-6 flex flex-col items-center justify-center space-y-4 bg-coral/5 border border-coral/20 rounded-2xl animate-in fade-in">
          {/* Animated Waveform Indicator */}
          <div className="flex items-center gap-1.5 h-10">
            <span className="w-1.5 bg-coral rounded-full animate-bounce h-4" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 bg-coral rounded-full animate-bounce h-8" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 bg-coral rounded-full animate-bounce h-10" style={{ animationDelay: "300ms" }} />
            <span className="w-1.5 bg-coral rounded-full animate-bounce h-6" style={{ animationDelay: "450ms" }} />
            <span className="w-1.5 bg-coral rounded-full animate-bounce h-3" style={{ animationDelay: "600ms" }} />
          </div>

          <div className="font-mono text-2xl font-black text-coral tracking-wider">
            {formatTime(duration)}
          </div>

          <p className="text-zinc-500 text-xs font-mono animate-pulse">
            Speaking... speak naturally at your own pace.
          </p>

          <button
            type="button"
            onClick={stopRecording}
            className="bg-brand-black hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <Square size={13} className="fill-white" />
            <span>Finish Recording</span>
          </button>
        </div>
      )}

      {/* Review & Listen Back State */}
      {!isRecording && audioUrl && (
        <div className="space-y-4 bg-zinc-50/70 border border-zinc-200 rounded-2xl p-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs font-bold text-zinc-800">
                Voice Note Ready ({formatTime(duration)})
              </span>
            </div>
            <button
              type="button"
              onClick={retakeRecording}
              className="text-zinc-400 hover:text-red-600 font-mono text-xs flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Retake</span>
            </button>
          </div>

          {/* HTML5 Audio Player */}
          <audio
            ref={audioPlayerRef}
            src={audioUrl}
            controls
            className="w-full h-10 rounded-lg outline-hidden"
          />

          {/* Real-time Transcription Preview if available */}
          {transcript && (
            <div className="bg-white border border-zinc-200 rounded-xl p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[10px] uppercase font-bold">
                <FileText size={11} />
                <span>Speech Transcript</span>
              </div>
              <p className="text-zinc-700 italic font-sans leading-relaxed">
                &ldquo;{transcript}&rdquo;
              </p>
            </div>
          )}

          {/* Confirm & Save Button */}
          <div className="flex justify-end gap-2 pt-2">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="font-mono text-xs text-zinc-500 hover:text-black py-2 px-3 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              onClick={handleConfirm}
              className="bg-coral hover:bg-coral/90 text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <Check size={14} />
              <span>Save &amp; Attach Recording</span>
            </button>
          </div>
        </div>
      )}

      {/* Initial Idle State: Start Recording Button */}
      {!isRecording && !audioUrl && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-coral/10 text-coral flex items-center justify-center shrink-0">
              <Mic size={18} />
            </div>
            <div>
              <span className="font-display font-bold text-xs text-brand-black block">
                Record Voice Note
              </span>
              <span className="text-zinc-500 text-[11px] block">
                Answer verbally in your own words. We will attach the audio for our team.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="font-mono text-xs text-zinc-400 hover:text-zinc-700 py-2 px-3 rounded-xl cursor-pointer"
              >
                Close
              </button>
            )}
            <button
              type="button"
              onClick={startRecording}
              className="bg-coral hover:bg-coral/90 text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all shadow-xs cursor-pointer"
            >
              <Mic size={14} />
              <span>Start Speaking</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
