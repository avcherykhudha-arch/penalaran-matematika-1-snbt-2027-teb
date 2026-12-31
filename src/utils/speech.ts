export type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Membersihkan penanda markdown sederhana dan spasi ganda agar narasi lebih natural.
 */
export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Pilih suara paling natural untuk bahasa target (prioritas id-ID untuk bahasa Indonesia).
 */
export function pickVoiceForLang(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | undefined {
  if (!isSpeechSynthesisSupported()) return undefined;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  const prefix = lang.slice(0, 2).toLowerCase();
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (candidates.length === 0) return undefined;

  // Prioritaskan suara lokal / Google natural jika ada
  const preferred = candidates.find(
    (v) =>
      v.name.toLowerCase().includes('google') ||
      v.name.toLowerCase().includes('natural') ||
      v.name.toLowerCase().includes('indonesian') ||
      v.name.toLowerCase().includes('gadis') ||
      v.name.toLowerCase().includes('ardi')
  );
  return preferred ?? candidates[0];
}
