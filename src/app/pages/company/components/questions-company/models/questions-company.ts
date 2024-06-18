export interface AboutCompany {
    companyName: string;
    yearFounded: string;
    jobDomain: string;
    jobLocation: string;
}

export interface PayAndBenefits {
    minPay: string;
    paymentUnit: string;
    healthInsurance: boolean;
    teamSummits: boolean;
    commuterBenefits: boolean;
    performanceBonus: boolean;
}

export interface OnlinePresence {
    linkedIn: string;
    facebook: string;
    others: string;
}

export interface AdditionalInfo {
    companySize: string;
    website: string;
    description: string;
}
