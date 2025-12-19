import zod from 'zod';
import { newPatientSchema } from './utils';

export enum Gender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
}

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
};

export type NewPatient = zod.infer<typeof newPatientSchema>;

export interface Patient extends NewPatient { id: string };

export type NonSensitivePatient = Omit<Patient, 'ssn'>;