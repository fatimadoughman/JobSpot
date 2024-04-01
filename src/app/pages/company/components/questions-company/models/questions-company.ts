export interface AboutCompany {
    companyName: string;
    yearFounded: string;
    jobDomain: string;
    jobLocation: string;
}

export interface PayAndBenefits {
    minPay: string;
    paymentUnit: string;
    benefits: string;
}

export interface OnlinePresence {
    logo: File;
    images :File[];
    linkedIn: string;
    facebook: string;
    others: string;
}

export interface AdditionalInfo {
    companySize: string;
    website: string;
    description: string;
}