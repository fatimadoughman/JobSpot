export interface PostedJobs {
    id: number
    JobTitle: string;
    JobType: string;
    candidates: number;
    expiryDate: string;
    status?: string;
    description: string
    salary: string
    role: string
    filterTable?: string
}