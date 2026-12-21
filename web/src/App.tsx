import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  geocodeCity,
  fetchHourlyHeat,
  fetchAirQuality,
  fetchSunTimes,
  cityNowMin,
  type SunTimes,
  hoursInShift,
  type HourlyHeat,
  type AirQuality,
  type Workload,
  type Acclimatization,
} from "./lib/heat";
import {
  buildHazeOutlook,
  summarizeHazeOutlook,
  summarizeClearOutlook,
  type HazeOutlookResult,
} from "./lib/haze";
import { generatePlan, type PlanResult } from "./lib/plan";
import SafetyCard from "./components/SafetyCard";
import EmergencyShare from "./components/EmergencyShare";
import EmergencyNumbers from "./components/EmergencyNumbers";
import {
  detectLanguage,
  fill,
  hasSavedLanguage,
  saveLanguage,
  tr,
  type LangCode,
} from "./lib/i18n";
// Leaflet is heavy — split it out of the initial bundle; the outlook card
// only renders after a plan with live fire data exists.
const HazeOutlook = lazy(() => import("./components/HazeOutlook"));
import { SolaButton as Button } from "./components/ui/SolaButton";
import {
  FieldRow,
  NumberField,
  SelectField,
  TextField,
  TimeField,
} from "./components/ui/Field";
import { spring } from "./components/ui/motion";
import { WeatherCycler } from "./components/ui/HeatPanelSkeleton";
import { SolaPreloader } from "./components/ui/SolaPreloader";
import { CloudShader } from "./components/ui/cloud-shader";
import { TextReveal } from "./components/ui/text-reveal";
import { skyForPhase, phaseForSun, phaseForHour } from "./lib/sky";
import { SiteNav, CtaBand, SiteFooter } from "./components/site/Site";
import { HowItWorks, WhyItMatters } from "./components/site/Sections";
import HazeWheel from "./components/HazeWheel";

// Values stay English (backend payload); labels translate for display.
const JOB_TYPES = [
  "Delivery rider",
  "Construction worker",
  "Agricultural worker",
  "Outdoor maintenance worker",
  "Street vendor",
  "Other",
] as const;

const JOB_LABEL_KEYS = {
  "Delivery rider": "jobDelivery",
  "Construction worker": "jobConstruction",
  "Agricultural worker": "jobAgriculture",
  "Outdoor maintenance worker": "jobMaintenance",
  "Street vendor": "jobVendor",
  Other: "jobOther",
} as const;

/** Optional whole-year age; blank or invalid values stay out of the plan. */
function parseAge(value: string): number | undefined {
  if (!value.trim()) return undefined;
  const age = Number(value);
  return Number.isInteger(age) && age >= 1 && age <= 120 ? age : undefined;
}

export default function App() {
  const [city, setCity] = useState("");
  const [jobType, setJobType] = useState<string>(JOB_TYPES[0]);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [age, setAge] = useState("");
  const [workload, setWorkload] = useState<Workload>("moderate");
  const [acclim, setAcclim] = useState<Acclimatization>("used");
  const [customOccupation, setCustomOccupation] = useState("");
  // Emergency cards: language follows the device until the worker picks one.
  const [lang, setLang] = useState(detectLanguage);
  const [langIsAuto, setLangIsAuto] = useState(() => !hasSavedLanguage());
  const onLangChange = (code: LangCode) => {
    setLang(code);
    setLangIsAuto(false);
    saveLanguage(code);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [shiftHours, setShiftHours] = useState<HourlyHeat[]>([]);
  const [planResult, setPlanResult] = useState<PlanResult | null>(null);
  const [airQuality, setAirQuality] = useState<AirQuality | null>(null);
  const [hazeResult, setHazeResult] = useState<HazeOutlookResult | null>(null);
  const [sunTimes, setSunTimes] = useState<SunTimes | null>(null);
  const [, setSkyTick] = useState(0);
  const [shootingStar, setShootingStar] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setSkyTick((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, []);
  const [cityCoords, setCityCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);

  // Live temperature: debounced feels-like for the typed city, shown with
  // the preload effect while it calculates.
  const [liveTemp, setLiveTemp] = useState<{ place: string; hiC: number } | null>(null);
  const [liveTempLoading, setLiveTempLoading] = useState(false);
  const liveTempReq = useRef(0);

  useEffect(() => {
    const q = city.trim();
    if (q.length < 3) {
      setLiveTemp(null);
      setLiveTempLoading(false);
      return;
    }
    const reqId = ++liveTempReq.current;
    setLiveTempLoading(true);
    const t = setTimeout(async () => {
      try {
        const geo = await geocodeCity(q);
        const [hourly, sun] = await Promise.all([
          fetchHourlyHeat(geo.lat, geo.lon),
          fetchSunTimes(geo.lat, geo.lon),
        ]);
        if (reqId !== liveTempReq.current) return;
        if (sun) setSunTimes(sun);
        const nowHour = new Date().getHours();
        const current =
          hourly.find((h) => h.hour === nowHour) ?? hourly[hourly.length - 1];
        setLiveTemp({ place: geo.name, hiC: current.hiC });
      } catch {
        if (reqId !== liveTempReq.current) return;
        setLiveTemp(null);
      } finally {
        if (reqId === liveTempReq.current) setLiveTempLoading(false);
      }
    }, 550);
    return () => clearTimeout(t);
  }, [city]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setShiftHours([]);
    setPlaceName(null);
    setPlanResult(null);
    setAirQuality(null);
    setHazeResult(null);
    setCityCoords(null);

    if (!city.trim()) {
      setError(tr(lang, "errCityEmpty"));
      return;
    }

    setLoading(true);
    try {
      const geo = await geocodeCity(city.trim());
      const [aq, sun] = await Promise.all([
        fetchAirQuality(geo.lat, geo.lon),
        fetchSunTimes(geo.lat, geo.lon),
      ]);
      if (sun) setSunTimes(sun);
      setAirQuality(aq);
      setCityCoords({ lat: geo.lat, lon: geo.lon });
      // Live fire-hotspot outlook (NASA FIRMS). "clear" (no fires) also
      // renders — only "unavailable" (no key / fetch failed) hides.
      const haze = await buildHazeOutlook(geo.lat, geo.lon);
      setHazeResult(haze);
      const hourly = await fetchHourlyHeat(geo.lat, geo.lon);
      const startHour = Number(startTime.slice(0, 2));
      const endHour = Number(endTime.slice(0, 2));
      const slice = hoursInShift(hourly, startHour, endHour);
      if (slice.length === 0) {
        setError(tr(lang, "errNoHours"));
        setLoading(false);
        return;
      }
      setPlaceName(geo.name);
      setShiftHours(slice);

      const parsedAge = parseAge(age);

      const result = await generatePlan({
        city: geo.name,
        jobType,
        shiftStart: startTime,
        shiftEnd: endTime,
        hours: slice,
        age: parsedAge,
        customOccupation:
          jobType === "Other" ? customOccupation.trim() : undefined,
        aqi: aq?.aqi ?? undefined,
        hazeScore: aq?.hazeScore ?? undefined,
        hazeOutlook:
          haze.status === "fires"
            ? summarizeHazeOutlook(haze.outlook)
            : haze.status === "clear"
              ? summarizeClearOutlook()
              : undefined,
      });
      setPlanResult(result);
    } catch (err) {
      // Raw fetch/plan errors are English internals; show plain local text.
      setError(
        err instanceof Error &&
          err.message.startsWith("Could not find a city")
          ? fill(tr(lang, "errCityNotFound"), { city: city.trim() })
          : tr(lang, "errGeneric")
      );
    } finally {
      setLoading(false);
    }
  }

  const hasPlan = planResult && shiftHours.length > 0;
  const workerAge = parseAge(age);

  // Sky follows the selected city's local time (sunrise/sunset when known,
  // else device hour bands), washed by the plan's AQI haze.
  // Preview override (?sky=night) for checking each phase on demand.
  const skyOverride = new URLSearchParams(window.location.search).get("sky");
  const skyPhase = (
    ["dawn", "day", "golden", "dusk", "night"].includes(skyOverride ?? "")
      ? skyOverride
      : sunTimes
    ? phaseForSun(
        cityNowMin(sunTimes.utcOffsetSec),
        sunTimes.sunriseMin,
        sunTimes.sunsetMin
      )
      : phaseForHour(new Date().getHours())
  ) as ReturnType<typeof phaseForHour>;
  const sky = skyForPhase(airQuality?.aqi ?? null, skyPhase);

  // One subtle shooting star roughly every hour at night.
  useEffect(() => {
    if (skyPhase !== "night") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hide: ReturnType<typeof setTimeout>;
    const show = () => {
      setShootingStar(true);
      hide = setTimeout(() => setShootingStar(false), 1600);
    };
    const first = setTimeout(show, 15_000);
    const hourly = setInterval(show, 3_600_000);
    return () => {
      clearTimeout(first);
      clearTimeout(hide);
      clearInterval(hourly);
      setShootingStar(false);
    };
  }, [skyPhase]);

  // Paint root + body with the sky gradient END color. The in-page sky
  // layer only covers #top and fades into skyBottomColor at the footer;
  // overscroll / toolbar viewport quirks expose root/body beyond it.
  // A body gradient tiles and restarts with the saturated top color
  // below the footer (solid blue band) — solid end color matches the
  // footer exactly, so no band.
  useEffect(() => {
    document.documentElement.style.backgroundColor = sky.skyBottomColor;
    document.body.style.backgroundColor = sky.skyBottomColor;
    return () => {
      document.documentElement.style.backgroundColor = "";
      document.body.style.backgroundColor = "";
    };
  }, [sky.skyBottomColor]);

  return (
    <div id="top" data-sky-phase={skyPhase} className="grain relative overflow-x-clip">
      <SolaPreloader lang={lang} />
      {/* Full-page haze-reactive sky background. Absolute (in-flow): it scrolls
          with the page, so it never fights scroll or glitches captures the way
          viewport-locked layers do. Rendered at half resolution — soft clouds
          upscale cleanly and it's far cheaper on the GPU. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          background: `linear-gradient(to bottom, ${sky.skyTopColor}, ${sky.skyBottomColor})`,
          transition: "background 1.2s ease",
        }}
      >
        <div aria-hidden="true" className="starfield absolute inset-0" />
        {shootingStar && (
          <div aria-hidden="true" className="shooting-star" />
        )}
        <CloudShader
          className="absolute inset-0"
          speed={0.6}
          count={sky.count}
          resolutionScale={0.5}
          cloudColor={sky.cloudColor}
          skyTopColor={sky.skyTopColor}
          skyBottomColor={sky.skyBottomColor}
        />
        <div aria-hidden="true" className="sky-moon" />
        <div aria-hidden="true" className="night-clouds" />
      </div>
      <div className="relative z-10">
      <SiteNav lang={lang} onLangChange={onLangChange} />

      {/* ---------------- Hero ---------------- */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:pt-24">
        <div className="max-w-2xl">
          {/* Left — message + form */}
          <motion.div
            className="sky-hero"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              {tr(lang, "heroEyebrow")}
            </p>
            <TextReveal
              as="h1"
              per="word"
              preset="fade-in-blur"
              speedReveal={1.4}
              className="mt-4 font-display text-[clamp(2.75rem,7vw,4.5rem)] leading-[0.98] text-ink [overflow-wrap:anywhere]"
            >
              {tr(lang, "heroTitle")}
            </TextReveal>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              {tr(lang, "heroSub")}
            </p>

            {/* Hero form (mirrors #app; scrolls there on submit intent) */}
            <form
              onSubmit={onSubmit}
              className="mt-8 flex flex-col gap-5"
              id="app"
            >
              <TextField
                label={tr(lang, "formCity")}
                value={city}
                onChange={setCity}
                placeholder={tr(lang, "formCityPh")}
              />
              {/* Live temperature preload effect — calculates the current
                  feels-like as the city is typed. */}
              <div className="-mt-3 min-h-6" aria-live="polite">
                {liveTempLoading ? (
                  <WeatherCycler compact lang={lang} />
                ) : liveTemp ? (
                  <p className="text-sm text-ink-soft">
                    {fill(tr(lang, "feelsLike"), {
                      temp: String(Math.round(liveTemp.hiC)),
                      place: liveTemp.place,
                    })}
                  </p>
                ) : null}
              </div>
              <SelectField
                label={tr(lang, "formJob")}
                value={jobType}
                onChange={setJobType}
                options={JOB_TYPES.map((j) => ({
                  value: j,
                  label: tr(lang, JOB_LABEL_KEYS[j]),
                }))}
              />
              <AnimatePresence initial={false}>
                {jobType === "Other" && (
                  <motion.div
                    key="custom-occupation"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    <TextField
                      label={tr(lang, "formOccupation")}
                      value={customOccupation}
                      onChange={setCustomOccupation}
                      placeholder={tr(lang, "formOccupationPh")}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <NumberField
                label={tr(lang, "formAge")}
                value={age}
                onChange={setAge}
                placeholder={tr(lang, "formAgePh")}
              />
              <p className="-mt-3 text-[12px] leading-snug text-ink-soft">
                {tr(lang, "formAgeNote")}
              </p>
              <SelectField
                label={tr(lang, "formWorkload")}
                value={workload}
                onChange={(v) => setWorkload(v as Workload)}
                options={[
                  { value: "light", label: tr(lang, "workLight") },
                  { value: "moderate", label: tr(lang, "workModerate") },
                  { value: "heavy", label: tr(lang, "workHeavy") },
                ]}
              />
              <SelectField
                label={tr(lang, "formAcclim")}
                value={acclim}
                onChange={(v) => setAcclim(v as Acclimatization)}
                options={[
                  { value: "new", label: tr(lang, "acclimNew") },
                  { value: "returning", label: tr(lang, "acclimReturning") },
                  { value: "used", label: tr(lang, "acclimUsed") },
                ]}
              />
              <FieldRow>
                <TimeField
                  label={tr(lang, "formShiftStart")}
                  value={startTime}
                  onChange={setStartTime}
                />
                <TimeField
                  label={tr(lang, "formShiftEnd")}
                  value={endTime}
                  onChange={setEndTime}
                />
              </FieldRow>
              <div className="pt-1">
                <Button type="submit" disabled={loading}>
                  {loading ? tr(lang, "formLoading") : tr(lang, "formSubmit")}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={spring}
              className="mx-auto mt-8 flex max-w-md items-center gap-3 border-t border-line pt-6 text-ink lg:mx-0"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: "#DC2626" }}
              />
              <span className="text-[15px]">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading — preload effect while the plan builds */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 flex justify-center"
              aria-busy="true"
              aria-label={tr(lang, "loadingPlan")}
            >
              <WeatherCycler lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Context line */}
        {hasPlan && placeName && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-14 font-display text-sm font-medium text-ink/75"
          >
            {placeName}
            <span className="px-2 text-ink/50">/</span>
            {tr(lang, JOB_LABEL_KEYS[jobType as keyof typeof JOB_LABEL_KEYS]).toLowerCase()}
          </motion.p>
        )}

        {/* Plan */}
        {hasPlan && (
          <div className="mt-6">
            <SafetyCard
              plan={planResult.plan}
              source={planResult.source}
              hours={shiftHours}
              airQuality={airQuality}
              cityName={placeName ?? city}
              age={workerAge}
              workload={workload}
              acclim={acclim}
              lang={lang}
            />
            {hazeResult && hazeResult.status !== "unavailable" && cityCoords && (
              <div className="mt-6">
                <Suspense fallback={null}>
                  <HazeOutlook
                    result={hazeResult}
                    cityName={placeName ?? city}
                    cityLat={cityCoords.lat}
                    cityLon={cityCoords.lon}
                    lang={lang}
                  />
                </Suspense>
              </div>
            )}
            {/* Emergency GPS share: live map + WhatsApp/SMS link. The worker
                taps to start, so nothing is located or sent before then. */}
            <EmergencyShare
              cityName={placeName ?? city}
              jobType={
                jobType === "Other"
                  ? customOccupation.trim() || tr(lang, "outdoorWorker")
                  : tr(
                      lang,
                      JOB_LABEL_KEYS[jobType as keyof typeof JOB_LABEL_KEYS]
                    )
              }
              lang={lang}
            />
            <EmergencyNumbers
              key={placeName ?? ""}
              placeName={placeName}
              lang={lang}
              langIsAuto={langIsAuto}
              onLangChange={onLangChange}
            />
          </div>
        )}
      </section>

      {/* ---------------- Content sections ---------------- */}
      <HazeWheel city={city} lang={lang} />
      <HowItWorks lang={lang} />
      <WhyItMatters lang={lang} />

      <CtaBand lang={lang} />
      <SiteFooter lang={lang} />
      </div>
    </div>
  );
}
