export interface EmployerProfile {
    companyName: string;
    profilePhoto: File;
    email: string;
    websiteLink: string;
    linkeIn: string;
    location: string;
    desc: string;
    founded: number;
    domain: string;
    size: number;
}

export interface EmployerEditProfile {
    companyName:string;
    website:string;
    linkedIn:string;
    phone:string;
    email:string;
    location:string;
}