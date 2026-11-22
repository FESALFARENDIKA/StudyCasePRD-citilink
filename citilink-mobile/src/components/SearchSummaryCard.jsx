import { ArrowLeftRight, ArrowRight, Calendar, Edit3, Users } from 'lucide-react';
import { formatDateShort, getAirportByCode } from '../data/flightData';

export default function SearchSummaryCard({
  searchParams,
  compact = false,
  onEdit,
  editLabel = 'Ubah',
}) {
  const originAirport = getAirportByCode(searchParams.origin);
  const destAirport = getAirportByCode(searchParams.destination);
  const isRoundTrip = searchParams.tripType === 'roundtrip';

  if (compact) {
    return (
      <div className="rounded-2xl border border-citilink-200/70 bg-white p-3.5 shadow-xs">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <span>{originAirport ? `${originAirport.city} (${originAirport.code})` : '-'}</span>
              {isRoundTrip ? (
                <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-citilink-600" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-citilink-600" />
              )}
              <span>{destAirport ? `${destAirport.city} (${destAirport.code})` : '-'}</span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-citilink-600" />
                <span>
                  {formatDateShort(searchParams.departDate)}
                  {isRoundTrip ? ` – ${formatDateShort(searchParams.returnDate)}` : ''}
                </span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {searchParams.passengers} Dewasa • {isRoundTrip ? 'Pulang-Pergi (PP)' : 'Sekali Jalan'}
                </span>
              </span>
            </div>
          </div>

          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-citilink-200 bg-citilink-50 px-2.5 py-1.5 text-xs font-bold text-citilink-700 transition hover:bg-citilink-100"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-citilink-200 bg-citilink-50/70 p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-wider text-citilink-700 uppercase">
          Ringkasan Data Pencarian
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-citilink-700 ring-1 ring-citilink-200">
          {isRoundTrip ? 'Pulang-Pergi (PP)' : 'Sekali Jalan'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-white p-2.5 shadow-2xs">
          <p className="text-[10px] font-medium text-slate-400 uppercase">Kota Asal</p>
          <p className="mt-0.5 font-bold text-slate-900">
            {originAirport ? `${originAirport.city} (${originAirport.code})` : 'Belum dipilih'}
          </p>
          {originAirport && (
            <p className="truncate text-[11px] text-slate-500">{originAirport.name}</p>
          )}
        </div>

        <div className="rounded-xl bg-white p-2.5 shadow-2xs">
          <p className="text-[10px] font-medium text-slate-400 uppercase">Kota Tujuan</p>
          <p className="mt-0.5 font-bold text-slate-900">
            {destAirport ? `${destAirport.city} (${destAirport.code})` : 'Belum dipilih'}
          </p>
          {destAirport && (
            <p className="truncate text-[11px] text-slate-500">{destAirport.name}</p>
          )}
        </div>

        <div className="rounded-xl bg-white p-2.5 shadow-2xs">
          <p className="text-[10px] font-medium text-slate-400 uppercase">Tanggal Berangkat</p>
          <p className="mt-0.5 font-bold text-slate-900">{formatDateShort(searchParams.departDate)}</p>
        </div>

        <div className="rounded-xl bg-white p-2.5 shadow-2xs">
          <p className="text-[10px] font-medium text-slate-400 uppercase">Tanggal Pulang</p>
          <p className="mt-0.5 font-bold text-slate-900">
            {isRoundTrip ? formatDateShort(searchParams.returnDate) : 'Tidak dipilih'}
          </p>
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-slate-600">
        Pastikan rute dan tanggal di atas sudah sesuai dengan rencana perjalanan Anda sebelum mencari.
      </p>
    </div>
  );
}
