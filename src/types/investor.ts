export interface Investor {
  id: string;
  fullName: string;
  email: string;
  dateOfBirth: string;
  country: string;
  createdAt: string;
}

export interface CreateInvestorRequest {
  fullName: string;
  email: string;
  dateOfBirth: string;
  country: string;
}

export interface CreateInvestorResponse {
  investor: Investor;
}

export interface ApiErrorResponse {
  error: string;
  details?: string[];
}
