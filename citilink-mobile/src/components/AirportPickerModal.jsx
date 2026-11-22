import { useMemo, useState } from 'react';
import { MapPin, Plane, Search, X } from 'lucide-react';
import { AIRPORTS } from '../data/flightData';

export default function AirportPickerModal({
  isOpen,
  title,
  selectedCode,
  disabledCode,
  onSelect,
  onClose,
}) {
  const [query, setQuery] = useState('');

  const filteredAirports = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return AIRPORTS;
    return AIRPORTS.filter(
      (a) =>
        a.city.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.province.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (code) => {
    if (code === disabledCode) return;
    onSelect(code);
    setQuery('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="flex max-h-[85vh] w-full max-w-[420px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-citilink-50 text-citilink-600">
              <Plane className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">{title}</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onClose();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Tutup pilihan bandara"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="border-b border-slate-100 px-5 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kota, bandara, atau kode (mis. SUB, Bali)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-citilink-600 focus:bg-white focus:outline-none"
              autoFocus
            />
          </div>
        </div>

        {/* Airport List */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-3 py-2">
          {filteredAirports.length === 0 ? (
            <div className="py-10 text-center">
              <MapPin className="mx-auto mb-2 h-8 w-8 text-slate-300" />
              <p className="text-sm font-medium text-slate-600">Kota atau bandara tidak ditemukan</p>
              <p className="mt-1 text-xs text-slate-400">Coba kata kunci lain seperti Jakarta, Surabaya, atau CGK.</p>
            </div>
          ) : (
            <ul className="space-y-1">
              {filteredAirports.map((airport) => {
                const isSelected = airport.code === selectedCode;
                const isDisabled = airport.code === disabledCode;
                return (
                  <li key={airport.code}>
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleSelect(airport.code)}
                      className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left transition ${
                        isDisabled
                          ? 'cursor-not-allowed opacity-45'
                          : isSelected
                          ? 'bg-citilink-50 ring-1 ring-citilink-500/40'
                          : 'hover:bg-slate-50 active:bg-slate-100'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{airport.city}</span>
                          {airport.popular && !query && (
                            <span className="rounded-full bg-citilink-100 px-2 py-0.5 text-[10px] font-semibold text-citilink-700">
                              Populer
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          Bandara {airport.name} • {airport.province}
                        </p>
                        {isDisabled && (
                          <p className="mt-0.5 text-[11px] font-medium text-amber-700">
                            Sudah dipilih sebagai bandara pasangan
                          </p>
                        )}
                      </div>
                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-wide ${
                          isSelected
                            ? 'bg-citilink-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {airport.code}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
