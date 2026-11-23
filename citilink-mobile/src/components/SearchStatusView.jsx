import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CalendarX,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MapPin,
  Plane,
  RefreshCw,
  Search,
  Tag,
} from 'lucide-react';
import {
  evaluatePromoEligibility,
  formatDateShort,
  formatIDR,
  getAirportByCode,
  getOffsetDateString,
  PROMOS,
  shiftDateString,
} from '../data/flightData';
import SearchSummaryCard from './SearchSummaryCard';

const SEARCH_STEPS = [
  'Memeriksa kelengkapan rute dan tanggal perjalanan',
  'Mengecek ketersediaan jadwal penerbangan keberangkatan',
  'Mengecek jadwal kepulangan dan ketersediaan kursi',
  'Menyiapkan daftar jadwal dan tarif untuk ditampilkan',
];

export default function SearchStatusView({
  status, // 'searching' | 'success' | 'not_found' | 'error'
  searchParams,
  searchProgress, // { stepIndex, percent, elapsedSec, isSlow }
  results, // { outbound: [], inbound: [] }
  attemptCount,
  onRetry,
  onCancelAndBack,
  onOpenQuickEdit, // ('route' | 'date') => void
  onQuickShiftDate, // (deltaDays) => void
  onOpenPromo,
  layoutMode = 'mobile',
}) {
  const isWeb = layoutMode === 'web';
  const [activeLeg, setActiveLeg] = useState('outbound'); // 'outbound' | 'inbound'
  const [selectedOutbound, setSelectedOutbound] = useState(null);
  const [selectedInbound, setSelectedInbound] = useState(null);
  const [showTripModal, setShowTripModal] = useState(false);

  const isRoundTrip = searchParams.tripType === 'roundtrip';
  const originAirport = getAirportByCode(searchParams.origin);
  const destAirport = getAirportByCode(searchParams.destination);
  const todayStr = getOffsetDateString(0);

  const eligiblePromos = useMemo(
    () => PROMOS.filter((p) => evaluatePromoEligibility(p, searchParams).eligible),
    [searchParams]
  );

  // Reset selections when results change
  const activeFlights = activeLeg === 'outbound' ? results.outbound : results.inbound;

  const handleSelectFlight = (flight) => {
    if (activeLeg === 'outbound') {
      setSelectedOutbound(flight);
      if (isRoundTrip) {
        setActiveLeg('inbound');
      } else {
        setShowTripModal(true);
      }
    } else {
      setSelectedInbound(flight);
      setShowTripModal(true);
    }
  };

  // Status Banner Configuration (FR-02 + NFR-06: Icon + Explicit Text Label, never color alone)
  const statusBanner = {
    searching: {
      bg: 'bg-citilink-50 border-citilink-300',
      badgeBg: 'bg-citilink-600 text-white',
      titleColor: 'text-citilink-800',
      icon: <Loader2 className="h-4 w-4 animate-spin" />,
      badgeText: 'Status: Sedang Mencari',
      headline: 'Sistem sedang memproses pencarian jadwal penerbangan Anda',
    },
    success: {
      bg: 'bg-emerald-50 border-emerald-300',
      badgeBg: 'bg-emerald-700 text-white',
      titleColor: 'text-emerald-900',
      icon: <CheckCircle2 className="h-4 w-4" />,
      badgeText: 'Status: Pencarian Berhasil',
      headline: `Ditemukan ${results.outbound.length} jadwal pergi${
        isRoundTrip ? ` dan ${results.inbound.length} jadwal pulang` : ''
      }`,
    },
    not_found: {
      bg: 'bg-amber-50 border-amber-300',
      badgeBg: 'bg-amber-700 text-white',
      titleColor: 'text-amber-950',
      icon: <CalendarX className="h-4 w-4" />,
      badgeText: 'Status: Jadwal Tidak Ditemukan',
      headline: 'Pencarian selesai, namun belum ada jadwal yang sesuai',
    },
    error: {
      bg: 'bg-red-50 border-red-300',
      badgeBg: 'bg-red-700 text-white',
      titleColor: 'text-red-950',
      icon: <AlertTriangle className="h-4 w-4" />,
      badgeText: 'Status: Terjadi Kendala',
      headline: 'Proses pencarian belum dapat diselesaikan saat ini',
    },
  }[status];

  return (
    <div className={isWeb ? 'space-y-5 pb-10' : 'space-y-4 pb-6'}>
      {/* Top Bar */}
      <div
        className={
          isWeb
            ? 'flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-2xs'
            : 'sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-sm'
        }
      >
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onCancelAndBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
            aria-label="Kembali ke formulir pencarian"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className={`truncate font-extrabold text-slate-900 ${isWeb ? 'text-base' : 'text-sm'}`}>
              {status === 'searching'
                ? 'Memproses Pencarian'
                : status === 'success'
                ? 'Hasil Pencarian Penerbangan'
                : status === 'not_found'
                ? 'Jadwal Tidak Ditemukan'
                : 'Kendala Pencarian Tiket'}
            </h1>
            <p className="truncate text-[11px] text-slate-500">
              {searchParams.origin} {isRoundTrip ? '⇄' : '→'} {searchParams.destination} •{' '}
              {formatDateShort(searchParams.departDate)}
            </p>
          </div>
        </div>
        {isWeb && (
          <button
            type="button"
            onClick={onCancelAndBack}
            className="hidden rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
          >
            Kembali ke Formulir
          </button>
        )}
      </div>

      <div className={isWeb ? 'space-y-4' : 'space-y-3.5 px-4'}>
        {/* FR-06: Ringkasan Data Pencarian Selalu Terlihat */}
        <SearchSummaryCard
          searchParams={searchParams}
          compact
          onEdit={status !== 'searching' ? () => onOpenQuickEdit('route') : undefined}
          editLabel="Ubah Rute"
        />

        {/* FR-02: Banner Status Pencarian yang Jelas & Aksesibel */}
        {statusBanner && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-3.5 ${statusBanner.bg}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${statusBanner.badgeBg}`}
              >
                {statusBanner.icon}
                {statusBanner.badgeText}
              </span>
              {status === 'searching' && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-citilink-800">
                  <Clock className="h-3.5 w-3.5" />
                  {searchProgress.elapsedSec} detik
                </span>
              )}
            </div>
            <p className={`mt-2 text-xs font-bold ${statusBanner.titleColor}`}>
              {statusBanner.headline}
            </p>
          </div>
        )}

        {/* ==================== STATE 1: SEDANG MENCARI (FR-03) ==================== */}
        {status === 'searching' && (
          <div className="space-y-3.5 rounded-3xl border border-slate-200 bg-white p-4 shadow-xs">
            {/* Progress Bar */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Perkembangan Pencarian</span>
                <span className="font-extrabold text-citilink-700">{searchProgress.percent}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="animate-shimmer h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(12, searchProgress.percent)}%` }}
                />
              </div>
            </div>

            {/* Step-by-step Transparent Checklist */}
            <div className="space-y-2 pt-1">
              {SEARCH_STEPS.map((label, idx) => {
                const isDone = idx < searchProgress.stepIndex;
                const isActive = idx === searchProgress.stepIndex;
                return (
                  <div
                    key={label}
                    className={`flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs transition ${
                      isActive
                        ? 'bg-citilink-50 font-bold text-citilink-800 ring-1 ring-citilink-200'
                        : isDone
                        ? 'text-slate-600'
                        : 'text-slate-400'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-citilink-600" />
                      ) : isActive ? (
                        <Loader2 className="h-4 w-4 animate-spin text-citilink-600" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-slate-200" />
                      )}
                    </div>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>

            {/* Honest Slow-Search Reassurance (Addresses U1 Pain Point) */}
            {searchProgress.isSlow && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                <div>
                  <p className="font-bold">Pencarian masih berjalan</p>
                  <p className="mt-0.5 leading-relaxed text-sky-800">
                    Proses membutuhkan waktu sedikit lebih lama dari biasanya, namun sistem masih
                    memproses permintaan Anda. Mohon tunggu sebentar, atau Anda dapat membatalkan
                    tanpa kehilangan data pencarian.
                  </p>
                </div>
              </div>
            )}

            {/* Cancel without losing data */}
            <button
              type="button"
              onClick={onCancelAndBack}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Batalkan & Kembali ke Formulir (Data Tersimpan)
            </button>
          </div>
        )}

        {/* ==================== STATE 2: JADWAL TIDAK DITEMUKAN (FR-04 & FR-05) ==================== */}
        {status === 'not_found' && (
          <div className="space-y-4 rounded-3xl border border-amber-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <CalendarX className="h-7 w-7" />
              </div>
              <h2 className="mt-3 text-base font-extrabold text-slate-900">
                Belum Ada Jadwal untuk Kriteria Ini
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Proses pencarian berjalan normal dan selesai, namun belum ditemukan jadwal
                penerbangan Citilink untuk rute{' '}
                <strong className="text-slate-900">
                  {originAirport?.city} ({searchParams.origin}) – {destAirport?.city} (
                  {searchParams.destination})
                </strong>{' '}
                pada tanggal yang dipilih.
              </p>
            </div>

            {/* Distinction Notice */}
            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
              <p className="font-bold text-slate-800">Apa yang bisa Anda lakukan?</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>Coba geser tanggal keberangkatan 1–2 hari sebelum atau sesudahnya.</li>
                <li>Periksa kembali bandara asal/tujuan (misalnya Jakarta CGK atau HLP).</li>
                <li>Data pencarian sebelumnya tetap tersimpan agar Anda mudah mengubahnya.</li>
              </ul>
            </div>

            {/* Quick Date Shift Recovery Pills */}
            <div>
              <p className="mb-2 text-[11px] font-bold text-slate-500 uppercase">
                Coba Tanggal Terdekat
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={shiftDateString(searchParams.departDate, -1) < todayStr}
                  onClick={() => onQuickShiftDate(-1)}
                  className="rounded-xl border border-citilink-200 bg-citilink-50/70 px-3 py-2 text-xs font-bold text-citilink-800 transition hover:bg-citilink-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← 1 Hari Lebih Awal
                  <span className="block text-[10px] font-medium text-citilink-700">
                    {formatDateShort(shiftDateString(searchParams.departDate, -1))}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onQuickShiftDate(1)}
                  className="rounded-xl border border-citilink-200 bg-citilink-50/70 px-3 py-2 text-xs font-bold text-citilink-800 transition hover:bg-citilink-100"
                >
                  1 Hari Berikutnya →
                  <span className="block text-[10px] font-medium text-citilink-700">
                    {formatDateShort(shiftDateString(searchParams.departDate, 1))}
                  </span>
                </button>
              </div>
            </div>

            {/* FR-05 Recovery Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuickEdit('date')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-citilink-600 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-citilink-700"
              >
                <Calendar className="h-4 w-4" />
                Ubah Tanggal Perjalanan
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenQuickEdit('route')}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <MapPin className="h-3.5 w-3.5 text-citilink-600" />
                  Ubah Rute
                </button>
                <button
                  type="button"
                  onClick={onCancelAndBack}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-slate-500" />
                  Kembali ke Formulir
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== STATE 3: TERJADI KENDALA (FR-04 & FR-05) ==================== */}
        {status === 'error' && (
          <div className="space-y-4 rounded-3xl border border-red-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <h2 className="mt-3 text-base font-extrabold text-slate-900">
                Pencarian Mengalami Kendala
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Maaf, hasil penerbangan belum dapat ditampilkan karena proses pencarian tidak dapat
                diselesaikan. Sistem belum dapat memastikan penyebab kendala secara spesifik saat
                ini.
              </p>
            </div>

            {/* Risk #3 Mitigation: Honest message when retry also fails */}
            {attemptCount > 1 && (
              <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p className="leading-relaxed">
                  <strong>Percobaan ke-{attemptCount} juga belum berhasil.</strong> Pengulangan
                  pencarian tidak selalu langsung mengatasi kendala. Anda dapat menunggu beberapa
                  saat sebelum mencoba lagi, atau memeriksa kembali rute dan tanggal yang dipilih.
                </p>
              </div>
            )}

            {/* Helpful Guidance */}
            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
              <p className="font-bold text-slate-800">Langkah yang dapat Anda lakukan:</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>
                  Pilih <strong>Coba Pencarian Kembali</strong> untuk mengulangi pencarian tanpa
                  perlu mengisi ulang data rute dan tanggal.
                </li>
                <li>
                  Periksa kembali data pencarian Anda atau ubah rute/tanggal bila diperlukan.
                </li>
              </ul>
            </div>

            {/* FR-05 Full Recovery Actions */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={onRetry}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-citilink-600 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-citilink-700 active:scale-[0.99]"
              >
                <RefreshCw className="h-4 w-4" />
                Coba Pencarian Kembali
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenQuickEdit('route')}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <MapPin className="h-3.5 w-3.5 text-citilink-600" />
                  Ubah Rute
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuickEdit('date')}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <Calendar className="h-3.5 w-3.5 text-citilink-600" />
                  Ubah Tanggal
                </button>
              </div>

              <button
                type="button"
                onClick={onCancelAndBack}
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali ke Formulir Pencarian
              </button>
            </div>
          </div>
        )}

        {/* ==================== STATE 4: PENCARIAN BERHASIL ==================== */}
        {status === 'success' && (
          <div className="space-y-3">
            {/* Eligible Promo Pill (FR-07) */}
            {eligiblePromos.length > 0 && (
              <button
                type="button"
                onClick={onOpenPromo}
                className="flex w-full items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-left transition hover:bg-amber-50"
              >
                <div className="flex items-center gap-2 text-xs">
                  <Tag className="h-4 w-4 shrink-0 text-amber-700" />
                  <span className="font-bold text-amber-950">
                    {eligiblePromos.length} promo tersedia untuk rute & tanggal ini
                  </span>
                </div>
                <span className="text-[11px] font-bold text-amber-800 underline">Lihat Syarat</span>
              </button>
            )}

            {/* Round-Trip Leg Tabs */}
            {isRoundTrip && (
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setActiveLeg('outbound')}
                  className={`rounded-xl px-3 py-2 text-left transition ${
                    activeLeg === 'outbound'
                      ? 'bg-white text-citilink-700 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase">
                    1. Penerbangan Pergi {selectedOutbound ? '✓' : ''}
                  </span>
                  <span className="block truncate text-xs font-extrabold">
                    {searchParams.origin} → {searchParams.destination}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLeg('inbound')}
                  className={`rounded-xl px-3 py-2 text-left transition ${
                    activeLeg === 'inbound'
                      ? 'bg-white text-citilink-700 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase">
                    2. Penerbangan Pulang {selectedInbound ? '✓' : ''}
                  </span>
                  <span className="block truncate text-xs font-extrabold">
                    {searchParams.destination} → {searchParams.origin}
                  </span>
                </button>
              </div>
            )}

            {/* Flight Cards */}
            <div className="space-y-2.5">
              {activeFlights.map((flight) => {
                const isSelected =
                  (activeLeg === 'outbound' && selectedOutbound?.id === flight.id) ||
                  (activeLeg === 'inbound' && selectedInbound?.id === flight.id);

                return (
                  <div
                    key={flight.id}
                    className={`rounded-2xl border bg-white p-4 shadow-2xs transition ${
                      isSelected
                        ? 'border-citilink-600 ring-2 ring-citilink-500/20'
                        : 'border-slate-200 hover:border-citilink-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-citilink-600 text-[10px] font-black text-[#c4f979]">
                          QG
                        </span>
                        <span className="text-xs font-extrabold text-slate-900">
                          Citilink {flight.flightNumber}
                        </span>
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                          {flight.aircraft}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          flight.seatsLeft <= 4
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-citilink-50 text-citilink-700'
                        }`}
                      >
                        Sisa {flight.seatsLeft} kursi
                      </span>
                    </div>

                    {/* Times & Route */}
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-lg font-extrabold text-slate-900">{flight.departTime}</p>
                        <p className="text-xs font-bold text-slate-500">{flight.origin}</p>
                      </div>

                      <div className="flex flex-1 flex-col items-center px-2">
                        <span className="text-[11px] font-semibold text-slate-500">
                          {flight.durationLabel}
                        </span>
                        <div className="my-1 flex w-full items-center gap-1">
                          <div className="h-1.5 w-1.5 rounded-full bg-citilink-600" />
                          <div className="h-[2px] flex-1 bg-slate-200" />
                          <Plane className="h-3.5 w-3.5 text-citilink-600" />
                          <div className="h-[2px] flex-1 bg-slate-200" />
                          <div className="h-1.5 w-1.5 rounded-full bg-citilink-600" />
                        </div>
                        <span className="text-[10px] font-bold text-citilink-700">
                          {flight.transitLabel}
                        </span>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-extrabold text-slate-900">{flight.arriveTime}</p>
                        <p className="text-xs font-bold text-slate-500">{flight.destination}</p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3">
                      <div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <Briefcase className="h-3.5 w-3.5 text-citilink-600" />
                          <span>Bagasi {flight.baggage}</span>
                        </div>
                        <p className="mt-0.5 text-base font-extrabold text-citilink-700">
                          {formatIDR(flight.price)}
                          <span className="text-[10px] font-medium text-slate-400"> /org</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectFlight(flight)}
                        className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                          isSelected
                            ? 'bg-citilink-100 text-citilink-800'
                            : 'bg-citilink-600 text-white hover:bg-citilink-700'
                        }`}
                      >
                        {isSelected
                          ? 'Terpilih'
                          : activeLeg === 'outbound' && isRoundTrip
                          ? 'Pilih Pergi'
                          : 'Pilih Jadwal'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Action Footer */}
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuickEdit('date')}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Calendar className="h-3.5 w-3.5 text-citilink-600" />
                Ubah Tanggal
              </button>
              <button
                type="button"
                onClick={onCancelAndBack}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <Search className="h-3.5 w-3.5 text-citilink-600" />
                Cari Lagi
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selected Flight Summary Sheet (Out of Scope Notice for Payment) */}
      {showTripModal && (selectedOutbound || selectedInbound) && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ringkasan Jadwal Terpilih"
        >
          <div className="w-full max-w-[420px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Jadwal Penerbangan Dipilih
                </h2>
                <p className="text-xs text-slate-500">
                  Ringkasan pilihan untuk {searchParams.passengers} Dewasa
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {selectedOutbound && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="flex items-center justify-between font-bold text-citilink-700">
                    <span>Pergi • {formatDateShort(selectedOutbound.date)}</span>
                    <span>{selectedOutbound.flightNumber}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between font-extrabold text-slate-900">
                    <span className="inline-flex items-center gap-1">
                      {selectedOutbound.origin} ({selectedOutbound.departTime})
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      {selectedOutbound.destination} ({selectedOutbound.arriveTime})
                    </span>
                    <span>{formatIDR(selectedOutbound.price)}</span>
                  </div>
                </div>
              )}

              {isRoundTrip && selectedInbound && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="flex items-center justify-between font-bold text-citilink-700">
                    <span>Pulang • {formatDateShort(selectedInbound.date)}</span>
                    <span>{selectedInbound.flightNumber}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between font-extrabold text-slate-900">
                    <span className="inline-flex items-center gap-1">
                      {selectedInbound.origin} ({selectedInbound.departTime})
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      {selectedInbound.destination} ({selectedInbound.arriveTime})
                    </span>
                    <span>{formatIDR(selectedInbound.price)}</span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between rounded-2xl bg-citilink-50 px-3.5 py-3 text-sm font-extrabold text-citilink-800">
                <span>Estimasi Total</span>
                <span>
                  {formatIDR(
                    ((selectedOutbound?.price || 0) + (isRoundTrip ? selectedInbound?.price || 0 : 0)) *
                      searchParams.passengers
                  )}
                </span>
              </div>
            </div>

            <p className="mt-3 rounded-xl bg-slate-100 p-2.5 text-[11px] leading-relaxed text-slate-600">
              <strong>Catatan Ruang Lingkup PRD:</strong> Proses pemesanan akhir dan pembayaran
              berada di luar cakupan tahap pertama (fokus fitur ini adalah transparansi status
              pencarian & pemulihan kendala).
            </p>

            <button
              type="button"
              onClick={() => setShowTripModal(false)}
              className="mt-4 w-full rounded-2xl bg-citilink-600 py-3 text-sm font-bold text-white hover:bg-citilink-700"
            >
              Tutup Ringkasan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
