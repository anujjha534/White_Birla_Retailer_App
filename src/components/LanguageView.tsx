import React from 'react';
import { Globe, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { languageOptions } from '../data/translations';

export const LanguageView: React.FC = () => {
  const { language, setLanguage, setActiveTab, t, addToast } = useApp();

  return (
    <div className="space-y-4 pb-6 animate-fade-in w-full max-w-full">
      {/* Header Bar */}
      <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl shadow-xs border border-slate-200">
        <button
          onClick={() => setActiveTab('more')}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          title="Back to More"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-sm font-black text-slate-900">Select Language / भाषा चुनें</h2>
          <p className="text-[11px] text-slate-500">Choose your preferred language for the retailer platform</p>
        </div>
      </div>

      {/* Language Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {languageOptions.map((l) => {
          const isSelected = language === l.code;
          return (
            <div
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                addToast(`Language changed to ${l.name}`, 'success');
              }}
              className={`flex cursor-pointer items-center justify-between rounded-2xl p-4 transition-all border shadow-xs ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-600/30'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm ${
                    isSelected ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {l.code}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold truncate">{l.nativeName}</h3>
                  <p className={`text-xs truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                    {l.name}
                  </p>
                </div>
              </div>

              {isSelected && <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0 ml-2" />}
            </div>
          );
        })}
      </div>

      {/* Note Box */}
      <div className="rounded-2xl bg-slate-900 p-4 text-white text-xs border border-slate-800 space-y-1">
        <div className="flex items-center gap-2 text-amber-400 font-bold">
          <ShieldCheck className="h-4 w-4" />
          <span>Multilingual Support Note</span>
        </div>
        <p className="text-slate-300 text-[11px] leading-relaxed">
          {t.additionalLangsNote || 'All key invoices, dispatch notifications, schemes and SMS alerts will be generated in your selected language.'}
        </p>
      </div>
    </div>
  );
};
