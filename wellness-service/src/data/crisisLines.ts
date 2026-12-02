export const crisisLines: Record<string, { name: string; number: string; url?: string }> = {
  Nigeria: { name: "SURPIN", number: "0800-567-8000" },
  Ghana: { name: "Mental Health Authority Ghana", number: "0800-111-222" },
  Kenya: { name: "Befrienders Kenya", number: "+254 722 178 177" },
  India: { name: "iCall", number: "9152987821" },
  Pakistan: { name: "Umang Pakistan", number: "0317-4288665" },
  Bangladesh: { name: "Kaan Pete Roi", number: "01779-554391" },
  "Sri Lanka": { name: "Sumithrayo", number: "+94 11 2696666" },
  Nepal: { name: "TPOF Nepal", number: "1166" },
  China: { name: "Beijing Crisis Line", number: "010-82951332" },
  Indonesia: { name: "Into The Light Indonesia", number: "119 ext 8" },
  Philippines: { name: "Hopeline Philippines", number: "2919" },
  Vietnam: { name: "Vietnam Crisis Line", number: "1800 599 920" },
  Brazil: { name: "CVV Brazil", number: "188" },
  Mexico: { name: "SAPTEL Mexico", number: "55 5259-8121" },
  Colombia: { name: "Linea 106 Colombia", number: "106" },
  Argentina: { name: "Centro de Asistencia al Suicida", number: "135" },
  Egypt: { name: "Egypt Crisis Line", number: "08008880700" },
  Ethiopia: { name: "Yenege Tesfa", number: "+251 116 663 324" },
  Tanzania: { name: "Tanzania Crisis Line", number: "116" },
  "South Africa": { name: "SADAG", number: "0800 456 789" },
  Turkey: { name: "Turkey Crisis Line", number: "182" },
  Ukraine: { name: "Ukraine Crisis Line", number: "7333" },
  Poland: { name: "Telefon Zaufania", number: "116 123" },
  Myanmar: { name: "Myanmar Crisis Line", number: "1333" },
  "United Kingdom": { name: "Samaritans", number: "116 123" },
  Canada: { name: "Talk Suicide Canada", number: "988" },
  "United States": { name: "988 Suicide & Crisis Lifeline", number: "988" },
  Australia: { name: "Lifeline Australia", number: "13 11 14" },
  Germany: { name: "Telefonseelsorge", number: "0800 111 0 111" },
  France: { name: "Numéro National Prévention Suicide", number: "3114" },
};

export const DEFAULT_LINE = { name: "International Association for Suicide Prevention", number: "", url: "https://www.iasp.info/resources/Crisis_Centres/" };

export type CrisisLine = { name: string; number: string; url?: string };

const byLowerName = new Map(
  Object.entries(crisisLines).map(([country, line]) => [country.toLowerCase(), line])
);

export function getCrisisLine(country: string): CrisisLine {
  return byLowerName.get(country.trim().toLowerCase()) ?? DEFAULT_LINE;
}
