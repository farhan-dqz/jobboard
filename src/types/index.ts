export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Remote';
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  logo?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  fullName: string;
  email: string;
  phone: string;
  resume: string;
  coverLetter: string;
  appliedDate: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected';
}

export interface Stats {
  activeJobs: number;
  companies: number;
  jobSeekers: number;
  successRate: number;
}

export interface GoogleSheetsConfig {
  jobsSheetId: string;
  applicationsSheetId: string;
  apiKey: string;
}
