/**
 * Generates an in-memory PCM WAV Blob featuring a warm harmonium-style
 * C# (Kali 1) Alankar demonstration melody over a gentle Sa-Pa tanpura drone.
 * Total duration: 24 seconds (so the hero audio player displays real MM:SS / 00:24 progress).
 */
export function createAlankarIntroAudioUrl(): string {
  const sampleRate = 22050;
  const durationSec = 24;
  const numSamples = sampleRate * durationSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  // C#4 = 277.18 Hz (Kali 1) Bilawal Thaat ratios
  const sa = 277.18;
  const re = sa * (9 / 8);
  const ga = sa * (5 / 4);
  const ma = sa * (4 / 3);
  const pa = sa * (3 / 2);
  const dha = sa * (5 / 3);
  const ni = sa * (15 / 8);
  const saHigh = sa * 2;

  // Classic Day 1 & Day 2 Alankar phrases across 24 seconds
  const phraseA = [sa, re, ga, ma, pa, dha, ni, saHigh, saHigh, ni, dha, pa, ma, ga, re, sa];
  const phraseB = [
    sa, re, ga,
    re, ga, ma,
    ga, ma, pa,
    ma, pa, dha,
    pa, dha, ni,
    dha, ni, saHigh,
    saHigh, ni, dha,
    ni, dha, pa,
    dha, pa, ma,
    pa, ma, ga,
    ma, ga, re,
    ga, re, sa,
  ];
  const sequence = [...phraseA, ...phraseB, ...phraseA.slice(0, 12), sa];
  const noteDur = durationSec / sequence.length;

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const noteIdx = Math.min(sequence.length - 1, Math.floor(t / noteDur));
    const localT = t - noteIdx * noteDur;
    const freq = sequence[noteIdx];

    // Smooth harmonium reed envelope
    const attack = Math.min(1, localT / 0.035);
    const release = Math.min(1, (noteDur - localT) / 0.06);
    const env = attack * release;

    // Warm reed timbre (fundamental + gentle 2nd/3rd harmonics)
    const reed =
      0.62 * Math.sin(2 * Math.PI * freq * t) +
      0.24 * Math.sin(2 * Math.PI * freq * 2 * t) +
      0.1 * Math.sin(2 * Math.PI * freq * 3 * t) +
      0.04 * Math.sin(2 * Math.PI * freq * 4 * t);

    // Subtle Sa-Pa drone underneath
    const drone =
      0.11 * Math.sin(2 * Math.PI * (sa / 2) * t) +
      0.06 * Math.sin(2 * Math.PI * (pa / 2) * t);

    // Gentle fade in/out on whole track
    const masterFade = Math.min(1, t / 0.3) * Math.min(1, (durationSec - t) / 0.6);
    const sample = Math.max(-1, Math.min(1, (reed * env * 0.45 + drone) * masterFade));
    view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}
