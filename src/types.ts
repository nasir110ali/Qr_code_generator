export type QrType = 'url' | 'text' | 'wifi' | 'email' | 'phone' | 'vcard';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QrOptions {
  fgColor: string;
  bgColor: string;
  size: number;
  errorCorrection: ErrorCorrectionLevel;
  margin: number;
}

export type PageId = 'about' | 'contact' | 'privacy' | 'terms';

export interface RecentQrItem {
  id: string;
  type: QrType;
  title: string;
  rawValue: string;
  dataUrl: string;
  fgColor: string;
  bgColor: string;
  timestamp: number;
  metadata?: {
    url?: string;
    text?: string;
    wifiSsid?: string;
    wifiPassword?: string;
    wifiEncryption?: 'WPA' | 'WEP' | 'nopass';
    wifiHidden?: boolean;
    emailTo?: string;
    emailSubject?: string;
    emailBody?: string;
    phoneNumber?: string;
    vcardName?: string;
    vcardPhone?: string;
    vcardEmail?: string;
    vcardOrg?: string;
  };
}

