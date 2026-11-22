import { useEffect, useState } from 'react';
import { ArrowUpDown, Calendar, MapPin, Search, X } from 'lucide-react';
import { getAirportByCode, getOffsetDateString } from '../data/flightData';
import AirportPickerModal from './AirportPickerModal';

export default function QuickEditModal({
  mode, // 'route' | 'date' | null
  searchParams,
  onApplyAndSearch,
  onClose,
}) {
  const [draft, setDraft] = useState(searchParams);
  const [pickerTarget, setPickerTarget] = useState(null); // 'origin' | 'destination' | null
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setDraft(searchParams);
    setErrorMsg('');
  }, [searchParams, mode]);

  if (!mode) return null;

  const todayStr = getOffsetDateString(0);
  const originAirport = getAirportByCode(draft.origin);
  const destAirport = getAirportByCode(draft.destination);

  const handleSwap = () => {
    setDraft((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.origin || !draft.destination) {
      setErrorMsg('Silakan pilih kota asal dan kota tujuan.');
      return;
    }
    if (draft.origin === draft.destination) {
      setErrorMsg('Kota asal dan tujuan tidak boleh sama.');
      return;
    }
    if (!draft.departDate || draft.departDate < todayStr) {
      setErrorMsg('Tanggal keberangkatan tidak boleh kurang dari hari ini.');
      return;
    }
    if (draft.tripType === 'roundtrip') {
      if (!draft.returnDate) {
        setErrorMsg('Silakan tentukan tanggal kepulangan untuk perjalanan Pulang-Pergi.');
        return;
      }
      if (draft.returnDate < draft.departDate) {
        setErrorMsg('Tanggal kepulangan harus sama atau setelah tanggal keberangkatan.');
        return;
      }
    }
    onApplyAndSearch(draft);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'route' ? 'Ubah Rute Penerbangan' : 'Ubah Tanggal Perjalanan'}
      >
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[420px] rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-citilink-50 text-citilink-600">
                {mode === 'route' ? <MapPin className="h-4 w-4" /> : <Calendar className="h-4 w-4" />}
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {mode === 'route' ? 'Ubah Rute Pencarian' : 'Ubah Tanggal Perjalanan'}
                </h2>
                <p className="text-xs text-slate-500">
                  Data lainnya tetap tersimpan agar Anda tidak perlu mengisi ulang.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              aria-label="Tutup"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {mode === 'route' ? (
            <div className="relative space-y-2.5">
              <button
                type="button"
                onClick={() => setPickerTarget('origin')}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-citilink-500"
              >
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Dari (Asal)</span>
                  <p className="text-sm font-bold text-slate-900">
                    {originAirport ? `${originAirport.city} (${originAirport.code})` : 'Pilih kota asal'}
                  </p>
                  {originAirport && (
                    <p className="text-xs text-slate-500">Bandara {originAirport.name}</p>
                  )}
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-citilink-700 ring-1 ring-slate-200">
                  Ubah
                </span>
              </button>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-citilink-500 hover:text-citilink-700"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  Tukar Asal & Tujuan
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPickerTarget('destination')}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-citilink-500"
              >
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Ke (Tujuan)</span>
                  <p className="text-sm font-bold text-slate-900">
                    {destAirport ? `${destAirport.city} (${destAirport.code})` : 'Pilih kota tujuan'}
                  </p>
                  {destAirport && (
                    <p className="text-xs text-slate-500">Bandara {destAirport.name}</p>
                  )}
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-citilink-700 ring-1 ring-slate-200">
                  Ubah
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Tanggal Keberangkatan
                </label>
                <input
                  type="date"
                  min={todayStr}
                  value={draft.departDate}
                  onChange={(e) => {
                    const nextDepart = e.target.value;
                    setDraft((prev) => ({
                      ...prev,
                      departDate: nextDepart,
                      returnDate:
                        prev.tripType === 'roundtrip' && prev.returnDate && prev.returnDate < nextDepart
                          ? nextDepart
                          : prev.returnDate,
                    }));
                    setErrorMsg('');
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-citilink-600 focus:bg-white focus:outline-none"
                />
              </div>

              {draft.tripType === 'roundtrip' && (
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Tanggal Kepulangan
                  </label>
                  <input
                    type="date"
                    min={draft.departDate || todayStr}
                    value={draft.returnDate}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, returnDate: e.target.value }));
                      setErrorMsg('');
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-citilink-600 focus:bg-white focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {errorMsg && (
            <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="mt-5 flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex flex-[1.6] items-center justify-center gap-2 rounded-2xl bg-citilink-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-citilink-700 active:scale-[0.99]"
            >
              <Search className="h-4 w-4" />
              Cari dengan Data Baru
            </button>
          </div>
        </form>
      </div>

      <AirportPickerModal
        isOpen={Boolean(pickerTarget)}
        title={pickerTarget === 'origin' ? 'Pilih Kota / Bandara Asal' : 'Pilih Kota / Bandara Tujuan'}
        selectedCode={pickerTarget === 'origin' ? draft.origin : draft.destination}
        disabledCode={pickerTarget === 'origin' ? draft.destination : draft.origin}
        onSelect={(code) => {
          setDraft((prev) => ({
            ...prev,
            [pickerTarget]: code,
          }));
          setErrorMsg('');
        }}
        onClose={() => setPickerTarget(null)}
      />
    </>
  );
}
