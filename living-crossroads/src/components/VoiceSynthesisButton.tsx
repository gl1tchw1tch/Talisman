import React, { useState } from "react";
import { Volume2, Loader2, Square } from "lucide-react";

interface VoiceSynthesisButtonProps {
  text: string;
  label?: string;
  voiceName?: "Charon" | "Kore" | "Fenrir" | "Puck" | "Zephyr";
  stylePrompt?: string;
}

export const VoiceSynthesisButton: React.FC<VoiceSynthesisButtonProps> = ({
  text,
  label = "Synthesize Voice",
  voiceName = "Charon",
  stylePrompt = "Solemn, resonant, authoritative ritual invocation",
}) => {
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);

  const handleSynthesize = async () => {
    if (playing && audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
      setPlaying(false);
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          voiceName,
          style: stylePrompt,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        throw new Error(data.error || "Failed to generate audio");
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      setAudioEl(audio);
      setPlaying(true);

      audio.onended = () => {
        setPlaying(false);
      };
      audio.onerror = () => {
        setPlaying(false);
        setErrorMsg("Audio playback error.");
      };

      await audio.play();
    } catch (err: any) {
      setErrorMsg(err?.message || "TTS request failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleSynthesize}
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase border border-[#d4a843]/60 bg-[#16100a] text-[#f0c060] hover:bg-[#d4a843]/15 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
      >
        {loading ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Generating Audio...</span>
          </>
        ) : playing ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop Audio</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            <span>{label}</span>
          </>
        )}
      </button>
      {errorMsg && <span className="text-xs text-[#b22222]">{errorMsg}</span>}
    </div>
  );
};
