import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  MapPin,
  Clock,
  ArrowRight,
  Search,
  Filter,
  Briefcase,
} from 'lucide-react';
import type { Job } from '@/types';

interface FeaturedJobsProps {
  jobs: Job[];
  onApply: (job: Job) => void;
  onViewAll: () => void;
}

const jobTypeColors: Record<string, string> = {
  'Full-time': 'bg-green-100 text-green-700',
  'Part-time': 'bg-blue-100 text-blue-700',
  Contract: 'bg-purple-100 text-purple-700',
  Internship: 'bg-orange-100 text-orange-700',
  Remote: 'bg-cyan-100 text-cyan-700',
};

/* ---------- Helpers ---------- */
const formatDate = (date: string) => {
  const d = new Date(date);
  return `${String(d.getDate()).padStart(2, '0')}/${String(
    d.getMonth() + 1
  ).padStart(2, '0')}/${d.getFullYear()}`;
};

/* ---------- Job Card ---------- */
const JobCard = ({
  job,
  index,
  onApply,
}: {
  job: Job;
  index: number;
  onApply: (job: Job) => void;
}) => {
  return (
    <motion.div
      className="relative rounded-xl bg-white border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      {/* Title + Type */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-yellow-100 flex items-center justify-center">
            <Briefcase className="w-4 h-4 text-yellow-700" />
          </div>
          <h3 className="text-base font-semibold text-gray-900 leading-snug">
            {job.title}
          </h3>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${jobTypeColors[job.type] ||
            'bg-gray-100 text-gray-700'
            }`}
        >
          {job.type}
        </span>
      </div>

      {/* Meta */}
      <div className="space-y-1.5 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          {job.location}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">₹</span>
          {job.salary}
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Posted {formatDate(job.postedDate)}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
        {job.description}
      </p>

      {/* Apply Button */}
      <button
        onClick={() => onApply(job)}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-black font-semibold text-sm transition"
      >
        Apply Now
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

/* ---------- Main Section ---------- */
const FeaturedJobs = ({
  jobs,
  onApply,
  onViewAll,
}: FeaturedJobsProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const jobTypes = ['all', ...Array.from(new Set(jobs.map(j => j.type)))];

  const filteredJobs = jobs
    .filter(job => {
      const matchesSearch =
        !searchTerm ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        selectedType === 'all' || job.type === selectedType;

      return matchesSearch && matchesType;
    })
    .slice(0, 6);

  return (
    <section ref={ref} className="py-14 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row justify-between gap-6 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="inline-block mb-3 px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
              Current Hiring
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
              Featured <span className="text-yellow-500">Jobs</span>
            </h2>

            <p className="text-sm text-gray-600">
              Handpicked opportunities just for you
            </p>
          </div>

          <button
            onClick={onViewAll}
            className="self-start md:self-center px-5 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold hover:border-yellow-400 transition flex items-center gap-2"
          >
            View All Jobs
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search job roles or locations"
              className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-white border border-gray-200 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="pl-11 pr-8 py-2.5 rounded-lg bg-white border border-gray-200 focus:outline-none appearance-none cursor-pointer"
            >
              {jobTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredJobs.map((job, index) => (
              <JobCard
                key={job.id}
                job={job}
                index={index}
                onApply={onApply}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <Briefcase className="w-9 h-9 text-gray-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold">No jobs found</h3>
            <p className="text-sm text-gray-500">
              Try a different keyword
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedJobs;
