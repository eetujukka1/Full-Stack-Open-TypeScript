"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.newPatientSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const types_1 = require("./types");
exports.newPatientSchema = zod_1.default.object({
    name: zod_1.default.string(),
    dateOfBirth: zod_1.default.string().date(),
    ssn: zod_1.default.string(),
    gender: zod_1.default.enum(types_1.Gender),
    occupation: zod_1.default.string(),
});
const toNewPatient = (object) => {
    if (!object || typeof object !== 'object') {
        throw new Error('Incorrect or missing data');
    }
    if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' in object && 'occupation' in object) {
        return exports.newPatientSchema.parse(exports.newPatientSchema);
    }
    throw new Error('Incorrect data: some fields are missing');
};
exports.default = toNewPatient;
