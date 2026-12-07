import Dexie, { Table } from 'dexie';

export interface OfflinePatient {
  id: string;
  doctor_id: string;
  uhid: string;
  full_name: string;
  age_years?: number;
  sex?: 'Male' | 'Female' | 'Other';
  phone: string;
  allergies: string[];
  chronic_conditions: string[];
  consent_given: boolean;
  consent_timestamp?: string;
  sync_status: 'synced' | 'pending';
  updated_at: string;
}

export interface OfflineEncounter {
  id: string;
  doctor_id: string;
  patient_id: string;
  clinic_id?: string;
  visit_date: string;
  visit_type: 'new' | 'follow_up' | 'procedure' | 'emergency';
  chief_complaints?: string;
  diagnosis?: string;
  general_advice?: string;
  sync_status: 'synced' | 'pending';
}

export class ClinicOfflineDB extends Dexie {
  patients!: Table<OfflinePatient, string>;
  encounters!: Table<OfflineEncounter, string>;

  constructor() {
    super('SoloClinicOfflineDB');
    this.version(1).stores({
      patients: 'id, doctor_id, phone, full_name, sync_status',
      encounters: 'id, doctor_id, patient_id, clinic_id, visit_date, sync_status'
    });
  }
}

export const offlineDb = new ClinicOfflineDB();

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
    return await navigator.storage.persist();
  }
  return false;
}
