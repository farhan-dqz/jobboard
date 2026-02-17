import { useState, useEffect, useCallback } from 'react';
import type { Job, JobApplication } from '@/types';

/* 🔴 YOUR GOOGLE APPS SCRIPT WEB APP URL */
const GOOGLE_SHEET_API =
  'https://script.google.com/macros/s/AKfycbwpjs7hat0jgD4yjAG4PFvKHOX_xQMVjk-zYR_41MlcvOqwKcW7mw2KOUsBcOFmBGF5-g/exec';

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ---------------- FETCH JOBS ---------------- */
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(GOOGLE_SHEET_API);
      const data = await response.json();

      const formattedJobs: Job[] = data.map((job: any) => ({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        type: job.type,
        salary: job.salary,
        description: job.description,
        requirements: job.requirements
          ? String(job.requirements).split(';')
          : [],
        postedDate: job.postedDate,
        logo: job.logo || '',
      }));

      setJobs(formattedJobs);
    } catch (err) {
      console.error(err);
      setError('Failed to load jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------------- ADD JOB ---------------- */
  const addJob = useCallback(
    async (jobData: Omit<Job, 'id' | 'postedDate'>) => {
      const newJob = {
        id: Date.now().toString(),
        ...jobData,
        postedDate: new Date().toISOString().split('T')[0],
      };

      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        body: JSON.stringify(newJob), // ❌ NO HEADERS
      });


      await fetchJobs();
      return newJob;
    },
    [fetchJobs]
  );

  /* ---------------- DELETE JOB ---------------- */
  const deleteJob = useCallback(
    async (id: string) => {
      await fetch(`${GOOGLE_SHEET_API}?id=${id}`, {
        method: 'DELETE',
      });

      await fetchJobs();
    },
    [fetchJobs]
  );

  /* ---------------- APPLY FOR JOB ---------------- */
  const applyForJob = useCallback(
    async (application: Omit<JobApplication, 'id' | 'appliedDate' | 'status'>) => {
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        body: JSON.stringify(application), // ❌ NO HEADERS
      });

      return application;
    },
    []
  );


  /* ---------------- FILTER ---------------- */
  const filterJobs = useCallback(
    (filters: {
      search?: string;
      type?: string;
      location?: string;
    }) => {
      return jobs.filter(job => {
        const matchesSearch =
          !filters.search ||
          job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.company.toLowerCase().includes(filters.search.toLowerCase());

        const matchesType =
          !filters.type || filters.type === 'all' || job.type === filters.type;

        const matchesLocation =
          !filters.location ||
          filters.location === 'all' ||
          job.location.toLowerCase().includes(filters.location.toLowerCase());

        return matchesSearch && matchesType && matchesLocation;
      });
    },
    [jobs]
  );

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  return {
    jobs,
    loading,
    error,
    fetchJobs,
    addJob,
    deleteJob,
    applyForJob,
    filterJobs,
  };
};

export default useJobs;
