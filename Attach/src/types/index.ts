export interface User {
  id: string;
  name: string;
  idProof: string;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  symbol: string;
}

export interface VerificationState {
  irisVerified: boolean;
  fingerprintVerified: boolean;
  documentVerified: boolean;
}