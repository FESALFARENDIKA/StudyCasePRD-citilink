import { useEffect, useRef, useState } from 'react';
import { FlaskConical, Monitor, Search, Smartphone, Tag } from 'lucide-react';
import PromoView from './components/PromoView';
import QuickEditModal from './components/QuickEditModal';
import SearchForm from './components/SearchForm';
import SearchStatusView from './components/SearchStatusView';
import SimulatorPanel from './components/SimulatorPanel';
import {
  generateFlightsForRoute,
  getOffsetDateString,
  shiftDateString,
  shouldAutoReturnNotFound,
  SIMULATION_MODES,
} from './data/flightData';

const STORAGE_KEY = 'citilink_mobile_search_params_v1';
const VIEW_STORAGE_KEY = 'citilink_prototype_view_v1';

function getDefaultSearchParams() {
  return {
    tripType: 'roundtrip',
    origin: 'CGK',
    destination: 'SUB',
    departDate: getOffsetDateString(7),
    returnDate: getOffsetDateString(10),
    passengers: 1,
  };
}

function loadSavedParams() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultSearchParams();
    const parsed = JSON.parse(raw);
    const todayStr = getOffsetDateString(0);
    const departDate =
      parsed.departDate && parsed.departDate >= todayStr
        ? parsed.departDate
        : getOffsetDateString(7);
    const returnDate =
      parsed.returnDate && parsed.returnDate >= departDate
        ? parsed.returnDate
        : shiftDateString(departDate, 3);
    return {
      ...getDefaultSearchParams(),
      ...parsed,
      departDate,
      returnDate,
    };
  } catch {
    return getDefaultSearchParams();
  }
}

function loadSavedView() {
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    return saved === 'web' || saved === 'mobile' ? saved : 'mobile';
  } catch {
    return 'mobile';
  }
}

export default function App() {
  const [prototypeView, setPrototypeView] = useState(loadSavedView); // 'mobile' | 'web'
  const [showWebSimulator, setShowWebSimulator] = useState(true);
  const [searchParams, setSearchParams] = useState(loadSavedParams);
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'promo' | 'simulator'
  const [viewMode, setViewMode] = useState('form'); // 'form' | 'status'
  const [searchStatus, setSearchStatus] = useState('searching'); // 'searching' | 'success' | 'not_found' | 'error'
  const [searchProgress, setSearchProgress] = useState({
    stepIndex: 0,
    percent: 15,
    elapsedSec: 0,
    isSlow: false,
  });
  const [results, setResults] = useState({ outbound: [], inbound: [] });
  const [attemptCount, setAttemptCount] = useState(0);
  const [searchRunId, setSearchRunId] = useState(0);
  const [simulationMode, setSimulationMode] = useState('auto');
  const [quickEditMode, setQuickEditMode] = useState(null); // 'route' | 'date' | null

  const timersRef = useRef([]);
  const intervalRef = useRef(null);

  const activeSimInfo = SIMULATION_MODES.find((m) => m.id === simulationMode);

  // Persist search params (FR-05 & Risk #4: preserve search data)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(searchParams));
    } catch {
      // ignore storage errors
    }
  }, [searchParams]);

  // Persist chosen prototype view
  useEffect(() => {
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, prototypeView);
    } catch {
      // ignore storage errors
    }
  }, [prototypeView]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => () => clearAllTimers(), []);

  const executeSearch = (params, nextAttemptNumber = 1) => {
    clearAllTimers();
    setActiveTab('search');
    setViewMode('status');
    setSearchStatus('searching');
    setAttemptCount(nextAttemptNumber);
    setSearchRunId((id) => id + 1);
    setResults({ outbound: [], inbound: [] });
    setSearchProgress({ stepIndex: 0, percent: 15, elapsedSec: 0, isSlow: false });

    let outcome = 'success';
    let totalDurationMs = 2600;

    if (simulationMode === 'success_fast') {
      outcome = 'success';
      totalDurationMs = 2500;
    } else if (simulationMode === 'success_slow') {
      outcome = 'success';
      totalDurationMs = 6600;
    } else if (simulationMode === 'not_found') {
      outcome = 'not_found';
      totalDurationMs = 2400;
    } else if (simulationMode === 'error_once') {
      outcome = nextAttemptNumber === 1 ? 'error' : 'success';
      totalDurationMs = nextAttemptNumber === 1 ? 3000 : 2500;
    } else if (simulationMode === 'error_persistent') {
      outcome = 'error';
      totalDurationMs = 3000;
    } else {
      if (shouldAutoReturnNotFound(params.origin, params.destination, params.departDate)) {
        outcome = 'not_found';
        totalDurationMs = 2500;
      } else {
        outcome = 'success';
        totalDurationMs = 2800;
      }
    }

    const startTime = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - startTime) / 1000);
      setSearchProgress((prev) => ({
        ...prev,
        elapsedSec,
        isSlow: elapsedSec >= 3,
      }));
    }, 300);

    const stepMarks = [
      { delay: Math.round(totalDurationMs * 0.22), stepIndex: 1, percent: 40 },
      { delay: Math.round(totalDurationMs * 0.52), stepIndex: 2, percent: 68 },
      { delay: Math.round(totalDurationMs * 0.78), stepIndex: 3, percent: 88 },
    ];

    stepMarks.forEach(({ delay, stepIndex, percent }) => {
      const t = setTimeout(() => {
        setSearchProgress((prev) => ({ ...prev, stepIndex, percent }));
      }, delay);
      timersRef.current.push(t);
    });

    const doneTimer = setTimeout(() => {
      clearAllTimers();
      if (outcome === 'success') {
        const outbound = generateFlightsForRoute(
          params.origin,
          params.destination,
          params.departDate
        );
        const inbound =
          params.tripType === 'roundtrip'
            ? generateFlightsForRoute(params.destination, params.origin, params.returnDate)
            : [];
        setResults({ outbound, inbound });
        setSearchProgress((prev) => ({ ...prev, stepIndex: 4, percent: 100 }));
        setSearchStatus('success');
      } else if (outcome === 'not_found') {
        setResults({ outbound: [], inbound: [] });
        setSearchStatus('not_found');
      } else {
        setResults({ outbound: [], inbound: [] });
        setSearchStatus('error');
      }
    }, totalDurationMs);

    timersRef.current.push(doneTimer);
  };

  const handleSubmitSearch = (params) => {
    setSearchParams(params);
    executeSearch(params, 1);
  };

  const handleRetry = () => {
    executeSearch(searchParams, attemptCount + 1);
  };

  const handleCancelAndBack = () => {
    clearAllTimers();
    setViewMode('form');
    setActiveTab('search');
  };

  const handleApplyQuickEdit = (updatedParams) => {
    setSearchParams(updatedParams);
    executeSearch(updatedParams, 1);
  };

  const handleQuickShiftDate = (deltaDays) => {
    const todayStr = getOffsetDateString(0);
    const nextDepart = shiftDateString(searchParams.departDate, deltaDays);
    if (nextDepart < todayStr) return;
    const nextReturn =
      searchParams.tripType === 'roundtrip'
        ? shiftDateString(searchParams.returnDate, deltaDays)
        : searchParams.returnDate;
    const updated = {
      ...searchParams,
      departDate: nextDepart,
      returnDate: nextReturn < nextDepart ? nextDepart : nextReturn,
    };
    setSearchParams(updated);
    executeSearch(updated, 1);
  };

  const handleResetSavedData = () => {
    clearAllTimers();
    const defaults = getDefaultSearchParams();
    setSearchParams(defaults);
    setSimulationMode('auto');
    setViewMode('form');
    setActiveTab('search');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleSwitchPrototype = (nextView) => {
    setPrototypeView(nextView);
    if (nextView === 'web' && activeTab === 'simulator') {
      setActiveTab('search');
      setShowWebSimulator(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Prototype Switcher Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-citilink-600 text-[11px] font-black text-[#c4f979]">
              QG
            </span>
            <div>
              <p className="text-xs font-extrabold text-slate-900">
                Prototipe Citilink — Transparansi Status Pencarian
              </p>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                Skenario aktif: <strong className="text-citilink-700">{activeSimInfo?.label}</strong>
              </p>
            </div>
          </div>

          {/* Prototype Mode Toggle: Mobile vs Website */}
          <div
            role="group"
            aria-label="Pilih Tipe Tampilan Prototipe"
            className="inline-flex rounded-2xl bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => handleSwitchPrototype('mobile')}
              aria-pressed={prototypeView === 'mobile'}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                prototypeView === 'mobile'
                  ? 'bg-citilink-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Tampilan Mobile
            </button>
            <button
              type="button"
              onClick={() => handleSwitchPrototype('web')}
              aria-pressed={prototypeView === 'web'}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                prototypeView === 'web'
                  ? 'bg-citilink-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Tampilan Website
            </button>
          </div>
        </div>
      </header>

      {/* ==================== MODE 1: TAMPILAN MOBILE ==================== */}
      {prototypeView === 'mobile' ? (
        <div className="lg:py-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-6 lg:flex-row lg:items-start lg:px-6">
            {/* Mobile App Frame */}
            <main className="relative flex min-h-[calc(100vh-56px)] w-full flex-col bg-[#f5f7f6] lg:h-[800px] lg:min-h-0 lg:w-[400px] lg:shrink-0 lg:overflow-hidden lg:rounded-[40px] lg:border-[8px] lg:border-slate-900 lg:shadow-2xl">
              <div className="no-scrollbar flex-1 overflow-y-auto pb-20">
                {activeTab === 'search' && viewMode === 'form' && (
                  <SearchForm
                    layoutMode="mobile"
                    searchParams={searchParams}
                    onChangeParams={setSearchParams}
                    onSubmitSearch={handleSubmitSearch}
                    onOpenPromo={() => setActiveTab('promo')}
                  />
                )}

                {activeTab === 'search' && viewMode === 'status' && (
                  <SearchStatusView
                    key={searchRunId}
                    layoutMode="mobile"
                    status={searchStatus}
                    searchParams={searchParams}
                    searchProgress={searchProgress}
                    results={results}
                    attemptCount={attemptCount}
                    onRetry={handleRetry}
                    onCancelAndBack={handleCancelAndBack}
                    onOpenQuickEdit={(mode) => setQuickEditMode(mode)}
                    onQuickShiftDate={handleQuickShiftDate}
                    onOpenPromo={() => setActiveTab('promo')}
                  />
                )}

                {activeTab === 'promo' && (
                  <PromoView
                    layoutMode="mobile"
                    searchParams={searchParams}
                    onBackToSearch={() => {
                      setActiveTab('search');
                      setViewMode('form');
                    }}
                  />
                )}

                {activeTab === 'simulator' && (
                  <SimulatorPanel
                    compact
                    simulationMode={simulationMode}
                    onChangeMode={setSimulationMode}
                    onResetSavedData={handleResetSavedData}
                  />
                )}
              </div>

              {/* Mobile Bottom Navigation */}
              <nav
                aria-label="Navigasi Utama Mobile"
                className="fixed right-0 bottom-0 left-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm lg:absolute"
              >
                <div className="mx-auto grid max-w-[420px] grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('search')}
                    className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
                      activeTab === 'search'
                        ? 'bg-citilink-50 text-citilink-700'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Search className="h-4 w-4" />
                    Cari Tiket
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('promo')}
                    className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
                      activeTab === 'promo'
                        ? 'bg-citilink-50 text-citilink-700'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Tag className="h-4 w-4" />
                    Info Promo
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('simulator')}
                    className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
                      activeTab === 'simulator'
                        ? 'bg-citilink-50 text-citilink-700'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <FlaskConical className="h-4 w-4" />
                    Simulasi UX
                  </button>
                </div>
              </nav>
            </main>

            {/* Desktop Side Panel for Mobile Usability Testing */}
            <aside className="hidden w-[380px] shrink-0 lg:block">
              <SimulatorPanel
                simulationMode={simulationMode}
                onChangeMode={setSimulationMode}
                onResetSavedData={handleResetSavedData}
              />
            </aside>
          </div>
        </div>
      ) : (
        /* ==================== MODE 2: TAMPILAN WEBSITE ==================== */
        <div className="min-h-[calc(100vh-56px)] bg-[#f5f7f6]">
          {/* Website Sub-Navigation */}
          <nav
            aria-label="Navigasi Website Citilink"
            className="border-b border-slate-200 bg-white"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('search')}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === 'search'
                      ? 'bg-citilink-50 text-citilink-700 ring-1 ring-citilink-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Search className="h-4 w-4" />
                  Cari Penerbangan
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('promo')}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === 'promo'
                      ? 'bg-citilink-50 text-citilink-700 ring-1 ring-citilink-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Tag className="h-4 w-4" />
                  Info Promo
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowWebSimulator((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  showWebSimulator
                    ? 'border-citilink-300 bg-citilink-50 text-citilink-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" />
                {showWebSimulator ? 'Sembunyikan Simulator' : 'Tampilkan Simulator UX'}
              </button>
            </div>
          </nav>

          {/* Website Main Container */}
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
            <div
              className={`grid grid-cols-1 items-start gap-6 ${
                showWebSimulator ? 'xl:grid-cols-12' : ''
              }`}
            >
              <main className={showWebSimulator ? 'xl:col-span-8' : 'mx-auto w-full max-w-5xl'}>
                {activeTab === 'search' && viewMode === 'form' && (
                  <SearchForm
                    layoutMode="web"
                    searchParams={searchParams}
                    onChangeParams={setSearchParams}
                    onSubmitSearch={handleSubmitSearch}
                    onOpenPromo={() => setActiveTab('promo')}
                  />
                )}

                {activeTab === 'search' && viewMode === 'status' && (
                  <SearchStatusView
                    key={searchRunId}
                    layoutMode="web"
                    status={searchStatus}
                    searchParams={searchParams}
                    searchProgress={searchProgress}
                    results={results}
                    attemptCount={attemptCount}
                    onRetry={handleRetry}
                    onCancelAndBack={handleCancelAndBack}
                    onOpenQuickEdit={(mode) => setQuickEditMode(mode)}
                    onQuickShiftDate={handleQuickShiftDate}
                    onOpenPromo={() => setActiveTab('promo')}
                  />
                )}

                {activeTab === 'promo' && (
                  <PromoView
                    layoutMode="web"
                    searchParams={searchParams}
                    onBackToSearch={() => {
                      setActiveTab('search');
                      setViewMode('form');
                    }}
                  />
                )}
              </main>

              {showWebSimulator && (
                <aside className="xl:sticky xl:top-20 xl:col-span-4">
                  <SimulatorPanel
                    simulationMode={simulationMode}
                    onChangeMode={setSimulationMode}
                    onResetSavedData={handleResetSavedData}
                  />
                </aside>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shared In-place Quick Edit Modal for Recovery Actions (FR-05) */}
      <QuickEditModal
        mode={quickEditMode}
        searchParams={searchParams}
        onApplyAndSearch={handleApplyQuickEdit}
        onClose={() => setQuickEditMode(null)}
      />
    </div>
  );
}
