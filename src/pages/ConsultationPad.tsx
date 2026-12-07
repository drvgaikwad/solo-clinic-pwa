import React, { useState } from 'react';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { RxPdfGenerator, RxItem } from '../components/RxPdfGenerator';

const QUICK_MACROS: { label: string; diagnosis: string; advice: string; items: RxItem[] }[] = [
  {
    label: 'Acute Viral / Fever',
    diagnosis: 'Acute Febrile Illness (Presumed Viral)',
    advice: 'Adequate hydration, tepid sponging if fever >101F, review in 48 hours or earlier if red flags.',
    items: [
      { drugName: 'Tab. Paracetamol', dosage: '650 mg', frequency: '1-0-1 SOS', timing: 'After food', durationDays: 3 },
      { drugName: 'Tab. Pantoprazole', dosage: '40 mg', frequency: '1-0-0', timing: 'Before breakfast', durationDays: 5 }
    ]
  },
  {
    label: 'Post-Minor Procedure',
    diagnosis: 'Post-Op Wound Care',
    advice: 'Keep dressing dry, watch for redness/discharge/pain, dressing check in 48 hours.',
    items: [
      { drugName: 'Cap. Amoxicillin + Clavulanate', dosage: '625 mg', frequency: '1-0-1', timing: 'After food', durationDays: 5 },
      { drugName: 'Tab. Aceclofenac + Paracetamol', dosage: '100/325 mg', frequency: '1-0-1 SOS', timing: 'After food', durationDays: 3 }
    ]
  }
];

export const ConsultationPad: React.FC = () => {
  const [patientName, setPatientName] = useState('Ramesh Kulkarni');
  const [patientMeta, setPatientMeta] = useState('54y / M');
  const [clinicName, setClinicName] = useState('OPD Clinic - Thane');
  const [diagnosis, setDiagnosis] = useState('');
  const [advice, setAdvice] = useState('');
  const [items, setItems] = useState<RxItem[]>([
    { drugName: '', dosage: '500 mg', frequency: '1-0-1', timing: 'After food', durationDays: 5 }
  ]);

  const applyMacro = (macroIndex: number) => {
    const m = QUICK_MACROS[macroIndex];
    if (!m) return;
    setDiagnosis(m.diagnosis);
    setAdvice(m.advice);
    setItems(m.items.map((x) => ({ ...x })));
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { drugName: '', dosage: '', frequency: '1-0-1', timing: 'After food', durationDays: 5 }
    ]);
  };

  const updateItem = (index: number, field: keyof RxItem, value: string | number) => {
    setItems((prev) => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const validItems = items.filter((i) => i.drugName.trim().length > 0);

  return (
    <div className="max-w-xl mx-auto p-4 pb-24 space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{clinicName}</p>
            <h1 className="text-lg font-bold text-slate-900">
              {patientName} <span className="text-sm font-normal text-slate-500">({patientMeta})</span>
            </h1>
          </div>
          <select
            aria-label="Select clinic"
            value={clinicName}
            onChange={(e) => setClinicName(e.target.value)}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium bg-slate-50"
          >
            <option value="OPD Clinic - Thane">Clinic 1 (Thane)</option>
            <option value="Visiting Polyclinic - Mumbai">Clinic 2 (Visiting)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Patient full name"
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={patientMeta}
            onChange={(e) => setPatientMeta(e.target.value)}
            placeholder="Age / Sex (e.g. 45y / F)"
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-teal-700" /> Quick Clinical Macros
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_MACROS.map((macro, idx) => (
              <button
                key={macro.label}
                type="button"
                onClick={() => applyMacro(idx)}
                className="rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-semibold text-teal-800 active:bg-teal-100"
              >
                + {macro.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <label className="block text-xs font-semibold text-slate-700">
          Diagnosis / Clinical Impression
          <input
            type="text"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="Enter diagnosis or provisional impression"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
          />
        </label>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Medications (Rx)</span>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800"
            >
              <Plus className="w-3.5 h-3.5" /> Add Drug
            </button>
          </div>

          {items.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={item.drugName}
                  onChange={(e) => updateItem(idx, 'drugName', e.target.value)}
                  placeholder="Drug name (e.g. Tab. Metformin)"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                />
                <input
                  type="text"
                  value={item.dosage}
                  onChange={(e) => updateItem(idx, 'dosage', e.target.value)}
                  placeholder="Dose"
                  className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                />
                {items.length > 1 && (
                  <button
                    type="button"
                    aria-label="Remove medication"
                    onClick={() => removeItem(idx)}
                    className="p-1.5 text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={item.frequency}
                  onChange={(e) => updateItem(idx, 'frequency', e.target.value)}
                  placeholder="1-0-1"
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                />
                <input
                  type="text"
                  value={item.timing}
                  onChange={(e) => updateItem(idx, 'timing', e.target.value)}
                  placeholder="After food"
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={item.durationDays ?? ''}
                  onChange={(e) => updateItem(idx, 'durationDays', Number(e.target.value))}
                  placeholder="Days"
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        <label className="block text-xs font-semibold text-slate-700">
          Advice & Follow-up
          <textarea
            rows={2}
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
            placeholder="Diet, precautions, next visit..."
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal"
          />
        </label>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-200 p-3">
        <div className="max-w-xl mx-auto">
          <RxPdfGenerator
            doctorName="Dr. Consultant, MS"
            qualifications="MBBS, MS (General Surgery)"
            registrationNumber="MMC-REG-XXXX"
            clinicName={clinicName}
            clinicAddress="Maharashtra, India"
            patientName={patientName}
            patientMeta={patientMeta}
            diagnosis={diagnosis}
            items={validItems}
            advice={advice}
          />
        </div>
      </div>
    </div>
  );
};
