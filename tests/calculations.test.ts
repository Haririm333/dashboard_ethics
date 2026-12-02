import { describe, expect, it } from 'vitest';
import { RISK_BENCHMARKS, SEED_EVIDENCE } from '../src/data/seed';
import {
  buildRiskRadarSeries,
  calcEwasteTargetGap,
  calcProjectedChemCapacity,
  calcReadingTimeMinutes,
  calcRecycledEwaste,
  calcRiskIndex,
  countWords,
} from '../src/utils/calculations';

describe('EthicsLens calculation utilities', () => {
  it('computes 2030 recycled e-waste volume from rate and 82 Mt total', () => {
    expect(calcRecycledEwaste(20, 82)).toBe(16.4);
    expect(calcRecycledEwaste(60, 82)).toBe(49.2);
    expect(calcRecycledEwaste(10, 82)).toBe(8.2);
  });

  it('computes gap to 60% e-waste target', () => {
    expect(calcEwasteTargetGap(20, 60, 82)).toBe(32.8);
    expect(calcEwasteTargetGap(60, 60, 82)).toBe(0);
  });

  it('computes projected chemical production capacity from multiplier and 2017 base', () => {
    expect(calcProjectedChemCapacity(2.0, 2.3)).toBe(4.6);
    expect(calcProjectedChemCapacity(1.0, 2.3)).toBe(2.3);
    expect(calcProjectedChemCapacity(2.5, 2.3)).toBe(5.75);
  });

  it('computes reading-time estimate at 130 words per minute', () => {
    expect(countWords('one two three four five')).toBe(5);
    expect(calcReadingTimeMinutes(130, 130)).toBe(1);
    expect(calcReadingTimeMinutes(195, 130)).toBe(1.5);
    expect(calcReadingTimeMinutes(0, 130)).toBe(0);
  });

  it('computes Risk Radar index capped at 100', () => {
    expect(calcRiskIndex(4.6, 5.0)).toBe(92);
    expect(calcRiskIndex(9.0, 10.0)).toBe(90);
    expect(calcRiskIndex(15, 10)).toBe(100);
    expect(calcRiskIndex(5, 0)).toBe(0);
  });

  it('builds 5-domain Risk Radar series from seed evidence', () => {
    const radar = buildRiskRadarSeries(SEED_EVIDENCE, RISK_BENCHMARKS);
    expect(radar).toHaveLength(5);
    expect(radar.map((r) => r.label)).toEqual([
      'Chemicals',
      'Health Impact',
      'Waste',
      'E-waste',
      'Governance',
    ]);
    expect(radar[0].index).toBe(92);
  });
});
