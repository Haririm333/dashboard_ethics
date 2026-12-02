import { SCENARIO_CONSTANTS, TOPIC_COLORS } from '../data/seed';
import type { EvidenceRecord, RiskBenchmark, SlideCard } from '../data/seed';

export function getHatchFillForDomain(domain: keyof typeof TOPIC_COLORS): string {
  switch (domain) {
    case 'Chemicals':
      return 'url(#hatch-chemicals)';
    case 'Pollution/health':
      return 'url(#hatch-health)';
    case 'Waste':
      return 'url(#hatch-waste)';
    case 'E-waste':
      return 'url(#hatch-ewaste)';
    case 'Governance':
      return 'url(#hatch-governance)';
    case 'Ethics':
      return 'url(#hatch-ethics)';
  }
}

/**
 * Calculates 2030 formally recycled e-waste volume in Mt from rate (%) and total projected Mt.
 */
export function calcRecycledEwaste(ratePercent: number, projected2030TotalMt: number): number {
  return Number(((ratePercent / 100) * projected2030TotalMt).toFixed(1));
}

/**
 * Calculates gap in Mt between a target recycling rate (default 60%) and current slider rate.
 */
export function calcEwasteTargetGap(
  ratePercent: number,
  targetPercent: number,
  projected2030TotalMt: number
): number {
  const current = calcRecycledEwaste(ratePercent, projected2030TotalMt);
  const target = calcRecycledEwaste(targetPercent, projected2030TotalMt);
  return Number(Math.max(0, target - current).toFixed(1));
}

/**
 * Calculates projected chemical production capacity from a multiplier and 2017 base capacity.
 */
export function calcProjectedChemCapacity(multiplier: number, base2017CapacityBnT: number): number {
  return Number((multiplier * base2017CapacityBnT).toFixed(2));
}

/**
 * Risk Radar formula: index = min(100, (value / benchmark) * 100), rounded to 1 decimal place.
 */
export function calcRiskIndex(value: number, benchmark: number): number {
  if (benchmark <= 0) return 0;
  const raw = (value / benchmark) * 100;
  return Number(Math.min(100, Math.max(0, raw)).toFixed(1));
}

export interface RiskRadarDatum {
  domain: RiskBenchmark['domain'];
  label: string;
  index: number;
  value: number;
  benchmark: number;
  unit: string;
  formulaText: string;
}

export function buildRiskRadarSeries(
  evidence: EvidenceRecord[],
  benchmarks: RiskBenchmark[]
): RiskRadarDatum[] {
  return benchmarks.map((bm) => {
    const rec = evidence.find((e) => e.id === bm.evidenceId);
    const val = rec ? rec.value : 0;
    const index = calcRiskIndex(val, bm.benchmark);
    return {
      domain: bm.domain,
      label: bm.label,
      index,
      value: val,
      benchmark: bm.benchmark,
      unit: bm.unit,
      formulaText: `index = ${val} / ${bm.benchmark} × 100 = ${index} (capped at 100, derived)`,
    };
  });
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Calculates speaking time in minutes given word count and words-per-minute (default 130 wpm).
 */
export function calcReadingTimeMinutes(
  wordCount: number,
  wpm: number = SCENARIO_CONSTANTS.readingWpm
): number {
  if (wordCount <= 0 || wpm <= 0) return 0;
  return Number((wordCount / wpm).toFixed(2));
}

export function formatMinutesReadable(minutes: number): string {
  const totalSeconds = Math.round(minutes * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export function isMilestoneStale(lastCheckedIso: string, referenceDate: Date = new Date()): boolean {
  if (!lastCheckedIso) return true;
  const checkedMs = Date.parse(lastCheckedIso);
  if (Number.isNaN(checkedMs)) return true;
  const diffDays = (referenceDate.getTime() - checkedMs) / (1000 * 60 * 60 * 24);
  return diffDays >= 30;
}

export function getEvidenceValue(
  evidence: EvidenceRecord[],
  id: string,
  fallback = 0
): number {
  return evidence.find((e) => e.id === id)?.value ?? fallback;
}

export function getEvidenceRecord(
  evidence: EvidenceRecord[],
  id: string
): EvidenceRecord | undefined {
  return evidence.find((e) => e.id === id);
}

export function toCsvString(headers: string[], rows: (string | number | boolean)[][]): string {
  const escapeCell = (cell: string | number | boolean) => {
    const str = String(cell ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  return [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => r.map(escapeCell).join(',')),
  ].join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function slidesToMarkdown(slides: SlideCard[]): string {
  const sorted = [...slides].sort((a, b) => a.order - b.order);
  const lines = [
    '# Presentation Speaker Notes — EthicsLens Capstone',
    '',
    ...sorted.flatMap((s) => {
      const words = countWords(s.speakerNotes);
      const mins = calcReadingTimeMinutes(words);
      return [
        `## ${s.order}. ${s.title} (${s.column} · ${words} words · ${formatMinutesReadable(mins)})`,
        '',
        s.speakerNotes || '_No speaker notes recorded._',
        '',
      ];
    }),
  ];
  return lines.join('\n');
}
