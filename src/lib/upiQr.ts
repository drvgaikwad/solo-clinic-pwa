import QRCode from 'qrcode';

export interface UpiPaymentParams {
  vpa: string;
  payeeName: string;
  amount: number;
  note?: string;
  currency?: string;
}

export function buildUpiUri({
  vpa,
  payeeName,
  amount,
  note = 'OPD Consultation',
  currency = 'INR'
}: UpiPaymentParams): string {
  const params = new URLSearchParams({
    pa: vpa.trim(),
    pn: payeeName.trim(),
    am: amount.toFixed(2),
    cu: currency,
    tn: note.trim()
  });
  return `upi://pay?${params.toString()}`;
}

export async function generateUpiQrDataUrl(params: UpiPaymentParams): Promise<string> {
  const uri = buildUpiUri(params);
  return await QRCode.toDataURL(uri, {
    width: 260,
    margin: 2,
    errorCorrectionLevel: 'M'
  });
}
