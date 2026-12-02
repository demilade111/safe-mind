export type ScoringProfile = {
  homeCountry: string;
  hostUniversity: string | null;
  programType: string | null;
  arrivalYear: number | null;
};

export const WEIGHTS = {
  country: 0.4,
  university: 0.2,
  program: 0.2,
  arrivalYear: 0.2,
} as const;

function normalise(value: string | null): string | null {
  const trimmed = value?.trim().toLowerCase();
  return trimmed ? trimmed : null;
}

function sameValue(a: string | null, b: string | null): boolean {
  const left = normalise(a);
  return left !== null && left === normalise(b);
}

export function arrivalYearScore(studentYear: number | null, mentorYear: number | null): number {
  if (!studentYear || !mentorYear) return 0.04;
  const diff = Math.abs(studentYear - mentorYear);
  if (diff === 0) return WEIGHTS.arrivalYear;
  if (diff < 3) return 0.16;
  if (diff < 5) return 0.12;
  return 0.04;
}

export function scoreMatch(student: ScoringProfile, mentor: ScoringProfile): number {
  const country = sameValue(student.homeCountry, mentor.homeCountry) ? WEIGHTS.country : 0;
  const university = sameValue(student.hostUniversity, mentor.hostUniversity) ? WEIGHTS.university : 0;
  const program = sameValue(student.programType, mentor.programType) ? WEIGHTS.program : 0;
  const year = arrivalYearScore(student.arrivalYear, mentor.arrivalYear);
  return Number((country + university + program + year).toFixed(4));
}
