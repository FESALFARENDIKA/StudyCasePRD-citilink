import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  Calendar,
  ChevronRight,
  PlaneLanding,
  PlaneTakeoff,
  Search,
  Tag,
  Users,
} from 'lucide-react';
import {
  evaluatePromoEligibility,
  formatDateShort,
  getAirportByCode,
  getOffsetDateString,
  PROMOS,
} from '../data/flightData';
import AirportPickerModal from './AirportPickerModal';
import SearchSummaryCard from './SearchSummaryCard';

export default function SearchForm({
  searchParams,
  onChangeParams,
  onSubmitSearch,
  onOpenPromo,
  layoutMode = 'mobile',
}) {
  const isWeb = layoutMode === 'web';
  const [pickerTarget, setPickerTarget] = useState(null); // 'origin' | 'destination' | null
  const [validationError, setValidationError] = useState('');

  const todayStr = getOffsetDateString(0);
  const originAirport = getAirportByCode(searchParams.origin);
  const destAirport = getAirportByCode(searchParams.destination);
  const isRoundTrip = searchParams.tripType === 'roundtrip';

  const eligiblePromoCount = PROMOS.filter(
    (p) => evaluatePromoEligibility(p, searchParams).eligible
  ).length;

  const updateField = (patch) => {
    setValidationError('');
    onChangeParams({ ...searchParams, ...patch });
  };

  const handleSwap = () => {
    updateField({
      origin: searchParams.destination,
      destination: searchParams.origin,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchParams.origin || !searchParams.destination) {
      setValidationError('Mohon pilih kota asal dan kota tujuan terlebih dahulu.');
      return;
    }
    if (searchParams.origin === searchParams.destination) {
      setValidationError('Kota asal dan kota tujuan tidak boleh sama.');
      return;
    }
    if (!searchParams.departDate) {
      setValidationError('Mohon tentukan tanggal keberangkatan.');
      return;
    }
    if (searchParams.departDate < todayStr) {
      setValidationError('Tanggal keberangkatan tidak boleh lebih awal dari hari ini.');
      return;
    }
    if (isRoundTrip) {
      if (!searchParams.returnDate) {
        setValidationError('Mohon tentukan tanggal kepulangan untuk perjalanan Pulang-Pergi (PP).');
        return;
      }
      if (searchParams.returnDate < searchParams.departDate) {
        setValidationError('Tanggal kepulangan tidak boleh lebih awal dari tanggal keberangkatan.');
        return;
      }
    }
    setValidationError('');
    onSubmitSearch(searchParams);
  };

  return (
    <div className={isWeb ? 'space-y-6 pb-10' : 'space-y-4 pb-6'}>
      {/* Hero Banner */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-citilink-700 via-citilink-600 to-citilink-500 text-white shadow-md ${
          isWeb ? 'rounded-3xl px-8 pt-8 pb-16' : 'rounded-b-[28px] px-5 pt-5 pb-12'
        }`}
      >
        <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-citilink-500/40 blur-xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-[#8dc63f]/25 blur-xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-xs font-black tracking-tight text-[#b7f366] ring-1 ring-white/25">
                QG
              </span>
              <span className={isWeb ? 'text-2xl font-extrabold tracking-tight' : 'text-lg font-extrabold tracking-tight'}>
                Citilink
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
                {isWeb ? 'Web Booking' : 'Mobile'}
              </span>
            </div>
            <p className={`mt-1.5 text-citilink-100 ${isWeb ? 'text-sm' : 'text-xs'}`}>
              Cari jadwal penerbangan dengan status pencarian yang jelas & transparan.
            </p>
          </div>
        </div>
      </div>

      {/* Main Search Card overlapping hero */}
      <form onSubmit={handleSubmit} className={isWeb ? '-mt-12 px-6' : '-mt-9 px-4'}>
        <div
          className={`rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-slate-900/5 ${
            isWeb ? 'p-6' : 'p-4'
          }`}
        >
          {/* Trip Type Selector */}
          <div className={`mb-4 grid grid-cols-2 rounded-2xl bg-slate-100 p-1 ${isWeb ? 'max-w-xs' : ''}`}>
            <button
              type="button"
              onClick={() =>
                updateField({
                  tripType: 'roundtrip',
                  returnDate:
                    searchParams.returnDate && searchParams.returnDate >= searchParams.departDate
                      ? searchParams.returnDate
                      : searchParams.departDate,
                })
              }
              className={`rounded-xl py-2 text-xs font-bold transition ${
                isRoundTrip
                  ? 'bg-citilink-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pulang-Pergi (PP)
            </button>
            <button
              type="button"
              onClick={() => updateField({ tripType: 'oneway' })}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                !isRoundTrip
                  ? 'bg-citilink-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sekali Jalan
            </button>
          </div>

          {/* Origin & Destination with Swap Button */}
          <div className={isWeb ? 'grid grid-cols-1 gap-4 md:grid-cols-12' : ''}>
            <div
              className={
                isWeb
                  ? 'relative grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-6'
                  : 'relative space-y-2.5'
              }
            >
              <button
                type="button"
                onClick={() => setPickerTarget('origin')}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 text-left transition hover:border-citilink-500 hover:bg-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-citilink-50 text-citilink-600">
                  <PlaneTakeoff className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                    Kota / Bandara Asal
                  </span>
                  <p className="truncate text-sm font-extrabold text-slate-900">
                    {originAirport ? `${originAirport.city} (${originAirport.code})` : 'Pilih Kota Asal'}
                  </p>
                  {originAirport && (
                    <p className="truncate text-[11px] text-slate-500">Bandara {originAirport.name}</p>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Tukar kota asal dan tujuan"
                className={
                  isWeb
                    ? 'absolute top-1/2 left-1/2 z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-citilink-200 bg-white text-citilink-700 shadow-sm transition hover:bg-citilink-50 active:scale-95 sm:flex'
                    : 'absolute top-1/2 right-4 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-citilink-200 bg-white text-citilink-700 shadow-sm transition hover:bg-citilink-50 active:scale-95'
                }
              >
                <ArrowUpDown className={`h-4 w-4 ${isWeb ? 'rotate-90' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setPickerTarget('destination')}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 text-left transition hover:border-citilink-500 hover:bg-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-citilink-50 text-citilink-600">
                  <PlaneLanding className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                    Kota / Bandara Tujuan
                  </span>
                  <p className="truncate text-sm font-extrabold text-slate-900">
                    {destAirport ? `${destAirport.city} (${destAirport.code})` : 'Pilih Kota Tujuan'}
                  </p>
                  {destAirport && (
                    <p className="truncate text-[11px] text-slate-500">Bandara {destAirport.name}</p>
                  )}
                </div>
              </button>
            </div>

            {/* Dates */}
            <div
              className={`${isWeb ? 'md:col-span-4' : 'mt-3'} grid gap-2.5 ${
                isRoundTrip ? 'grid-cols-2' : 'grid-cols-1'
              }`}
            >
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 focus-within:border-citilink-600 focus-within:bg-white">
                <label
                  htmlFor="depart-date"
                  className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-slate-400 uppercase"
                >
                  <Calendar className="h-3 w-3 text-citilink-600" />
                  Berangkat
                </label>
                <input
                  id="depart-date"
                  type="date"
                  min={todayStr}
                  value={searchParams.departDate}
                  onChange={(e) => {
                    const nextDepart = e.target.value;
                    updateField({
                      departDate: nextDepart,
                      returnDate:
                        isRoundTrip && searchParams.returnDate && searchParams.returnDate < nextDepart
                          ? nextDepart
                          : searchParams.returnDate,
                    });
                  }}
                  className="mt-1 w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                />
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {formatDateShort(searchParams.departDate)}
                </p>
              </div>

              {isRoundTrip && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 focus-within:border-citilink-600 focus-within:bg-white">
                  <label
                    htmlFor="return-date"
                    className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-slate-400 uppercase"
                  >
                    <Calendar className="h-3 w-3 text-citilink-600" />
                    Pulang
                  </label>
                  <input
                    id="return-date"
                    type="date"
                    min={searchParams.departDate || todayStr}
                    value={searchParams.returnDate}
                    onChange={(e) => updateField({ returnDate: e.target.value })}
                    className="mt-1 w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                  />
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {formatDateShort(searchParams.returnDate)}
                  </p>
                </div>
              )}
            </div>

            {/* Passengers */}
            <div
              className={`${
                isWeb ? 'md:col-span-2' : 'mt-3'
              } flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-citilink-600" />
                <div>
                  <span className="block text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                    Penumpang
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {searchParams.passengers} Dewasa
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateField({ passengers: Math.max(1, searchParams.passengers - 1) })
                  }
                  disabled={searchParams.passengers <= 1}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-700 disabled:opacity-40"
                  aria-label="Kurangi penumpang"
                >
                  −
                </button>
                <span className="w-4 text-center text-xs font-bold text-slate-900">
                  {searchParams.passengers}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField({ passengers: Math.min(7, searchParams.passengers + 1) })
                  }
                  disabled={searchParams.passengers >= 7}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-700 disabled:opacity-40"
                  aria-label="Tambah penumpang"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Validation Error */}
          {validationError && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Primary Search CTA */}
          <div className={isWeb ? 'mt-5 flex justify-end' : 'mt-4'}>
            <button
              type="submit"
              className={`flex items-center justify-center gap-2 rounded-2xl bg-citilink-600 py-3.5 text-sm font-extrabold text-white shadow-md shadow-citilink-600/25 transition hover:bg-citilink-700 active:scale-[0.99] ${
                isWeb ? 'w-full px-8 sm:w-auto' : 'w-full'
              }`}
            >
              <Search className="h-4 w-4" />
              Cari Penerbangan
            </button>
          </div>
        </div>
      </form>

      {/* FR-06 & FR-07: Summary + Promo */}
      <div className={isWeb ? 'grid grid-cols-1 gap-4 px-6 lg:grid-cols-12' : 'space-y-4 px-4'}>
        <div className={isWeb ? 'lg:col-span-7' : ''}>
          <SearchSummaryCard searchParams={searchParams} />
        </div>

        <div className={isWeb ? 'lg:col-span-5' : ''}>
          <button
            type="button"
            onClick={onOpenPromo}
            className="flex h-full w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-2xs transition hover:border-citilink-400"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Tag className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold text-slate-900">
                    Info Promo & Ketentuan
                  </span>
                  <span className="rounded-full bg-citilink-100 px-2 py-0.5 text-[10px] font-bold text-citilink-700">
                    {eligiblePromoCount} sesuai rute
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                  Lihat syarat, periode berlaku, dan kecocokan promo dengan perjalanan Anda.
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
          </button>
        </div>
      </div>

      <AirportPickerModal
        isOpen={Boolean(pickerTarget)}
        title={pickerTarget === 'origin' ? 'Pilih Kota / Bandara Asal' : 'Pilih Kota / Bandara Tujuan'}
        selectedCode={pickerTarget === 'origin' ? searchParams.origin : searchParams.destination}
        disabledCode={pickerTarget === 'origin' ? searchParams.destination : searchParams.origin}
        onSelect={(code) => updateField({ [pickerTarget]: code })}
        onClose={() => setPickerTarget(null)}
      />
    </div>
  );
}
