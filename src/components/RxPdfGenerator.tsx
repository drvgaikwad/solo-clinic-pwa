import React, { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { FileDown, Share2 } from 'lucide-react';

export interface RxItem {
  drugName: string;
  dosage: string;
  frequency: string;
  timing: string;
  durationDays?: number;
}

interface RxPdfGeneratorProps {
  doctorName: string;
  qualifications: string;
  registrationNumber: string;
  clinicName: string;
  clinicAddress: string;
  patientName: string;
  patientMeta: string;
  diagnosis: string;
  items: RxItem[];
  advice?: string;
}

export const RxPdfGenerator: React.FC<RxPdfGeneratorProps> = ({
  doctorName,
  qualifications,
  registrationNumber,
  clinicName,
  clinicAddress,
  patientName,
  patientMeta,
  diagnosis,
  items,
  advice
}) => {
  const [busy, setBusy] = useState(false);

  const createPdfBytes = async (): Promise<Uint8Array> => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]);
    const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const teal = rgb(0.058, 0.462, 0.431);
    const dark = rgb(0.06, 0.09, 0.16);
    const muted = rgb(0.4, 0.45, 0.52);

    let y = 795;
    page.drawText(doctorName, { x: 40, y, size: 16, font: fontBold, color: teal });
    y -= 16;
    page.drawText(`${qualifications} | Reg: ${registrationNumber}`, { x: 40, y, size: 10, font: fontRegular, color: muted });
    y -= 14;
    page.drawText(`${clinicName} - ${clinicAddress}`, { x: 40, y, size: 9.5, font: fontRegular, color: muted });

    y -= 14;
    page.drawLine({ start: { x: 40, y }, end: { x: 555, y }, thickness: 1, color: teal });

    y -= 24;
    page.drawText(`Patient: ${patientName} (${patientMeta})`, { x: 40, y, size: 11, font: fontBold, color: dark });
    y -= 16;
    page.drawText(`Date: ${new Date().toLocaleDateString('en-IN')}   |   Diagnosis: ${diagnosis || 'OPD Evaluation'}`, {
      x: 40,
      y,
      size: 10,
      font: fontRegular,
      color: dark
    });

    y -= 28;
    page.drawText('Rx (Prescribed Medications)', { x: 40, y, size: 12, font: fontBold, color: teal });
    y -= 18;

    items.forEach((item, idx) => {
      if (y < 90) return;
      const dur = item.durationDays ? ` x ${item.durationDays}d` : '';
      page.drawText(`${idx + 1}. ${item.drugName} (${item.dosage})`, { x: 45, y, size: 10.5, font: fontBold, color: dark });
      y -= 14;
      page.drawText(`    Freq: ${item.frequency}  |  ${item.timing}${dur}`, { x: 45, y, size: 9.5, font: fontRegular, color: muted });
      y -= 18;
    });

    if (advice) {
      y -= 10;
      page.drawText('Advice & Follow-up:', { x: 40, y, size: 11, font: fontBold, color: dark });
      y -= 15;
      page.drawText(advice.slice(0, 120), { x: 40, y, size: 10, font: fontRegular, color: dark });
    }

    page.drawText('Generated via SoloClinic PWA', {
      x: 40,
      y: 35,
      size: 8.5,
      font: fontRegular,
      color: muted
    });

    return await pdfDoc.save();
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      const bytes = await createPdfBytes();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Rx_${patientName.replace(/\s+/g, '_')}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    setBusy(true);
    try {
      const bytes = await createPdfBytes();
      const file = new File([bytes.buffer as ArrayBuffer], `Rx_${patientName.replace(/\s+/g, '_')}.pdf`, {
        type: 'application/pdf'
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Prescription - ${patientName}`,
          text: `Prescription from ${doctorName} (${clinicName})`,
          files: [file]
        });
      } else {
        await handleDownload();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={handleDownload}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 active:scale-[0.99]"
      >
        <FileDown className="w-4 h-4" />
        PDF
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={handleShare}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white active:scale-[0.99]"
      >
        <Share2 className="w-4 h-4" />
        Share Rx
      </button>
    </div>
  );
};
