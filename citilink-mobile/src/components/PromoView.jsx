import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  MapPin,
  Tag,
  XCircle,
} from 'lucide-react';
import {
  evaluatePromoEligibility,
  formatDateFull,
  PROMOS,
} from '../data/flightData';
import SearchSummaryCard from './SearchSummaryCard';

export default function PromoView({ searchParams, onBackToSearch, layoutMode = 'mobile' }) {
  const [expandedId, setExpandedId] = useState(PROMOS[0].id);
  const [copiedCode, setCopiedCode] = useState('');
  const isWeb = layoutMode === 'web';

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className={isWeb ? 'space-y-5 pb-10' : 'space-y-4 pb-6'}>
      {/* Header */}
      <div
        className={`bg-gradient-to-br from-citilink-700 to-citilink-600 text-white ${
          isWeb ? 'rounded-3xl px-8 py-7 shadow-sm' : 'px-5 pt-5 pb-6'
        }`}
      >
        <div className="flex items-center gap-2">
          <Tag className="h-5 w-5 text-[#b7f366]" />
          <h1 className={isWeb ? 'text-xl font-extrabold' : 'text-base font-extrabold'}>
            Informasi Promo Penerbangan
          </h1>
        </div>
        <p className={`mt-1 text-citilink-100 ${isWeb ? 'text-sm' : 'text-xs'}`}>
          Ketentuan, periode berlaku, dan pengecekan otomatis terhadap data pencarian Anda saat ini.
        </p>
      </div>

      <div className={isWeb ? 'space-y-4' : 'space-y-3.5 px-4'}>
        <SearchSummaryCard
          searchParams={searchParams}
          compact
          onEdit={onBackToSearch}
          editLabel="Ubah Data"
        />

        <div className={isWeb ? 'grid grid-cols-1 gap-4 md:grid-cols-2' : 'space-y-3'}>
          {PROMOS.map((promo) => {
            const evaluation = evaluatePromoEligibility(promo, searchParams);
            const isExpanded = expandedId === promo.id;

            return (
              <div
                key={promo.id}
                className={`overflow-hidden rounded-2xl border bg-white shadow-2xs transition ${
                  evaluation.eligible ? 'border-citilink-300' : 'border-slate-200'
                }`}
              >
                <div className="p-4">
                  {/* Status Eligibility Pill (FR-07 + NFR-06: Icon + Text) */}
                  <div className="mb-2 flex items-center justify-between gap-2">
                    {evaluation.eligible ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Memenuhi Ketentuan Pencarian Anda
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                        <XCircle className="h-3.5 w-3.5 text-slate-500" />
                        Belum Sesuai Pencarian Saat Ini
                      </span>
                    )}
                  </div>

                  <h2 className="text-sm font-extrabold text-slate-900">{promo.title}</h2>
                  <p className="mt-0.5 text-xs font-bold text-citilink-700">{promo.discountLabel}</p>

                  {/* Validity & Route */}
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-citilink-600" />
                      <span>
                        <strong>Periode berlaku:</strong> {formatDateFull(promo.validFrom)} –{' '}
                        {formatDateFull(promo.validUntil)}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-citilink-600" />
                      <span>
                        <strong>Rute berlaku:</strong> {promo.eligibleRoutesLabel}
                      </span>
                    </div>
                  </div>

                  {/* Transparent Reason Why Eligible / Not Eligible */}
                  {!evaluation.eligible && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-2.5 text-[11px] text-amber-950">
                      <p className="font-bold">Alasan promo belum dapat digunakan:</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {evaluation.reasons.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Code & Expand Toggle */}
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(promo.code)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-citilink-400 bg-citilink-50 px-3 py-1.5 text-xs font-extrabold tracking-wide text-citilink-800 hover:bg-citilink-100"
                    >
                      <span>{promo.code}</span>
                      <Copy className="h-3.5 w-3.5" />
                      {copiedCode === promo.code && (
                        <span className="ml-1 text-[10px] font-bold text-emerald-700">Disalin!</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : promo.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-citilink-700"
                    >
                      Syarat & Ketentuan
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Terms */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                    <p className="mb-1.5 font-bold text-slate-800">Syarat & Ketentuan Berlaku:</p>
                    <ul className="list-disc space-y-1 pl-4">
                      {promo.terms.map((term) => (
                        <li key={term}>{term}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
