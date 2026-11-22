import { CheckCircle2, FlaskConical, RotateCcw, Sliders } from 'lucide-react';
import { SIMULATION_MODES } from '../data/flightData';

const PRD_CHECKLIST = [
  { id: 'FR-01', label: 'Formulir pencarian PP + validasi rute & tanggal' },
  { id: 'FR-02', label: '4 Status pencarian terpisah & transparan' },
  { id: 'FR-03', label: 'Indikator proses bertahap (bukan loading kosong)' },
  { id: 'FR-04', label: 'Pesan kendala sederhana & jujur tanpa kode teknis' },
  { id: 'FR-05', label: 'Pemulihan: Coba lagi, Ubah rute/tanggal, Kembali' },
  { id: 'FR-06', label: 'Ringkasan data pencarian sebelum & saat mencari' },
  { id: 'FR-07', label: 'Info promo dengan syarat, periode & alasan cocok' },
];

export default function SimulatorPanel({
  simulationMode,
  onChangeMode,
  onResetSavedData,
  compact = false,
}) {
  return (
    <div
      className={`${
        compact
          ? 'space-y-4 pb-6'
          : 'flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm'
      }`}
    >
      <div className={compact ? 'bg-slate-900 px-5 py-5 text-white' : ''}>
        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xl ${
              compact ? 'bg-citilink-600 text-white' : 'bg-citilink-50 text-citilink-700'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
          </div>
          <div>
            <h2 className={`text-sm font-extrabold ${compact ? 'text-white' : 'text-slate-900'}`}>
              Simulator Pengujian UX (PRD)
            </h2>
            <p className={`text-[11px] ${compact ? 'text-slate-300' : 'text-slate-500'}`}>
              Pilih skenario untuk menguji seluruh kondisi pencarian & pemulihan.
            </p>
          </div>
        </div>
      </div>

      <div className={compact ? 'space-y-4 px-4' : 'space-y-4'}>
        {/* Scenario Picker */}
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
            <Sliders className="h-3.5 w-3.5" />
            Skenario Pencarian Aktif
          </div>
          <div className="space-y-2">
            {SIMULATION_MODES.map((mode) => {
              const isActive = simulationMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onChangeMode(mode.id)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    isActive
                      ? 'border-citilink-600 bg-citilink-50/80 ring-1 ring-citilink-500/30'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900">{mode.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? 'bg-citilink-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {mode.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {mode.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* PRD Traceability Checklist */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
          <p className="mb-2 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
            Cakupan PRD v1.0 Terimplementasi
          </p>
          <ul className="space-y-1.5">
            {PRD_CHECKLIST.map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-[11px] text-slate-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-citilink-600" />
                <span>
                  <strong className="text-slate-900">{item.id}:</strong> {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reset Data Button */}
        <button
          type="button"
          onClick={onResetSavedData}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Data Pencarian ke Default
        </button>
      </div>
    </div>
  );
}
