/**
 * Maps a US AQI value to a CloudShader sky palette.
 *
 * True to life: haze washes the sky out toward a pale gray-white, it doesn't
 * darken it — so every palette here stays light enough for the panel's dark
 * ink text. `null` (no AQI yet / fetch failed) renders a clear default sky.
 */
export type SkyPalette = {
  skyTopColor: string;
  skyBottomColor: string;
  cloudColor: string;
  /** fewer, thinner clouds as the murk thickens */
  count: number;
};

const CLEAR: SkyPalette = {
  skyTopColor: "#2f6db3",
  skyBottomColor: "#8fc3ec",
  cloudColor: "#fbf8f2",
  count: 5,
};

export function skyForAqi(aqi: number | null | undefined): SkyPalette {
  if (aqi == null || !Number.isFinite(aqi)) return CLEAR;
  if (aqi <= 50)
    return CLEAR; // Good — vivid blue
  if (aqi <= 100)
    return {
      skyTopColor: "#5e8fc0",
      skyBottomColor: "#b4cfe6",
      cloudColor: "#f7f4ee",
      count: 5,
    }; // Moderate — softer blue
  if (aqi <= 150)
    return {
      skyTopColor: "#8fa3b8",
      skyBottomColor: "#cfd6d6",
      cloudColor: "#f1ede6",
      count: 4,
    }; // USG — pale blue-gray
  if (aqi <= 200)
    return {
      skyTopColor: "#a09a8e",
      skyBottomColor: "#d8d2c4",
      cloudColor: "#e9e2d4",
      count: 4,
    }; // Unhealthy — warm gray wash
  if (aqi <= 300)
    return {
      skyTopColor: "#8d867a",
      skyBottomColor: "#c9c2b2",
      cloudColor: "#ddd5c3",
      count: 3,
    }; // Very Unhealthy — gray-beige murk
  return {
    skyTopColor: "#7a7268",
    skyBottomColor: "#b5aa98",
    cloudColor: "#d3c9b5",
    count: 3,
  }; // Hazardous — heavy gray-tan
}

/** Time-of-day phase at the selected city, Apple Weather style. */
export type SkyPhase = "dawn" | "day" | "golden" | "dusk" | "night";

/** Phase from city-local minutes and that day's sunrise/sunset minutes. */
export function phaseForSun(
  nowMin: number,
  sunriseMin: number,
  sunsetMin: number
): SkyPhase {
  if (nowMin >= sunriseMin - 45 && nowMin < sunriseMin + 60) return "dawn";
  if (nowMin >= sunsetMin - 75 && nowMin < sunsetMin - 15) return "golden";
  if (nowMin >= sunsetMin - 15 && nowMin < sunsetMin + 45) return "dusk";
  if (nowMin >= sunriseMin + 60 && nowMin < sunsetMin - 75) return "day";
  return "night";
}

/** Fallback when sun times are unavailable: plain local hour bands. */
export function phaseForHour(hour: number): SkyPhase {
  if (hour >= 5 && hour < 7) return "dawn";
  if (hour >= 7 && hour < 16) return "day";
  if (hour >= 16 && hour < 18) return "golden";
  if (hour >= 18 && hour < 19) return "dusk";
  return "night";
}

const PHASE_SKY: Record<SkyPhase, SkyPalette> = {
  dawn: { skyTopColor: "#7d9fc4", skyBottomColor: "#f6c99b", cloudColor: "#fff1e0", count: 5 },
  day: CLEAR,
  golden: { skyTopColor: "#5f8fc0", skyBottomColor: "#f7b267", cloudColor: "#ffe8cf", count: 5 },
  dusk: { skyTopColor: "#4a5a8a", skyBottomColor: "#f2a56b", cloudColor: "#e8d9e8", count: 4 },
  night: { skyTopColor: "#16233f", skyBottomColor: "#3d5a80", cloudColor: "#aebfd6", count: 3 },
};

function mixHex(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return (
    "#" +
    pa
      .map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Sky for a time phase, washed toward haze gray as AQI climbs — so dawn
 * in clean air glows, and dawn in heavy haze stays murky.
 */
export function skyForPhase(
  aqi: number | null | undefined,
  phase: SkyPhase
): SkyPalette {
  const base = PHASE_SKY[phase];
  if (aqi == null || !Number.isFinite(aqi) || aqi <= 50) return base;
  const t = aqi <= 100 ? 0.15 : aqi <= 150 ? 0.35 : aqi <= 200 ? 0.5 : aqi <= 300 ? 0.65 : 0.75;
  const murk = "#b5aa98";
  return {
    skyTopColor: mixHex(base.skyTopColor, murk, t),
    skyBottomColor: mixHex(base.skyBottomColor, murk, t),
    cloudColor: mixHex(base.cloudColor, "#ddd5c3", t),
    count: Math.max(3, base.count - (aqi > 150 ? 1 : 0)),
  };
}
