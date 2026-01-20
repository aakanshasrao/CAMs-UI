export type LoanStatus = 'Draft' | 'Risk Review' | 'Credit Committee Review' | 'Approved' | 'Rejected';

export interface Customer {
  id: string;
  name: string;
  businessName: string;
  businessType: 'Private Limited' | 'Proprietorship' | 'Partnership' | 'LLP';
  industry: string;
  gstNumber: string;
  panNumber: string;
  udyamNumber?: string;
  location: string;
  yearsInBusiness: number;
  contactEmail: string;
  contactPhone: string;
}

export interface Financials {
  turnover: number; // In INR
  profitAfterTax: number; // In INR
  existingLoans: number; // In INR
  creditScore: number; // CIBIL
}

export interface Document {
  id: string;
  name: string;
  type: 'ITR' | 'GST' | 'Bank Statement' | 'KYC' | 'Collateral' | 'Other';
  status: 'Verified' | 'Pending' | 'Rejected';
  uploadDate: string;
}

export interface LoanApplication {
  id: string;
  applicationDate: string;
  amountRequested: number;
  purpose: string;
  status: LoanStatus;
  internalRiskRating?: string; // e.g., "IB1", "IB2", "IB3", "IB3+"
  customer: Customer;
  financials: Financials;
  documents: Document[];
  assignedRM: string;
  notes: string[];
}
