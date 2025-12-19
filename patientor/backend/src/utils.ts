import zod from 'zod';
import { Gender, NewPatient } from "./types";

export const newPatientSchema = zod.object({
  name: zod.string(),
  dateOfBirth: zod.string().date(),
  ssn: zod.string(),
  gender: zod.enum(Gender),
  occupation: zod.string(),
});

const toNewPatient = (object: unknown): NewPatient => {
  if (!object || typeof object !== 'object') {
    throw new Error('Incorrect or missing data');
  }
  if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' in object && 'occupation' in object) {
    return newPatientSchema.parse(object);
  }
  throw new Error('Incorrect data: some fields are missing');
};

export default toNewPatient;