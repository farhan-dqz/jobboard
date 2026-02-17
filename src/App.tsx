import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import Stats from '@/sections/Stats';
import HowItWorks from '@/sections/HowItWorks';
import FeaturedJobs from '@/sections/FeaturedJobs';
import PostJobCTA from '@/sections/PostJobCTA';
import Footer from '@/sections/Footer';
import PostJobModal from '@/components/PostJobModal';
import ApplyJobModal from '@/components/ApplyJobModal';
import { useJobs } from '@/hooks/useJobs';
import type { Job } from '@/types';
import { Toaster, toast } from 'sonner';

/* 🔴 YOUR GOOGLE APPS SCRIPT WEB APP URL */
const GOOGLE_SHEET_API =
  'https://script.google.com/macros/s/AKfycbwpjs7hat0jgD4yjAG4PFvKHOX_xQMVjk-zYR_41MlcvOqwKcW7mw2KOUsBcOFmBGF5-g/exec';

function App() {
  const { jobs, addJob, applyForJob } = useJobs();

  /* Modals */
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  /* View */
  const [currentView, setCurrentView] =
    useState<'home' | 'jobs'>('home');
  const jobsRef = useRef<HTMLDivElement>(null);

  const scrollToJobs = () => {
    setCurrentView('jobs');
    jobsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  /* POST JOB (UNCHANGED) */
  const handlePostJob = async (jobData: Omit<Job, 'id' | 'postedDate'>) => {
    await addJob(jobData);

    toast.success('Job posted successfully!', {
      description: `${jobData.title} is now live.`,
      icon: <Check className="w-4 h-4" />,
    });

    setIsPostJobModalOpen(false);
  };

  /* ✅ APPLY FOR JOB → GOOGLE SHEET (UPDATED) */
  const handleApply = async (application: {
    jobId: string;
    jobTitle: string;
    jobLocation: string;
    candidateLocation: string;
    fullName: string;
    email: string;
    phone: string;
  }) => {
    try {
      // Optional local save
      await applyForJob(application as any);

      // 🔥 SEND FULL OBJECT EXACTLY AS RECEIVED
      await fetch(GOOGLE_SHEET_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(application), // ✅ IMPORTANT
      });

      toast.success('Application submitted!', {
        description: 'Our team will connect you soon.',
        icon: <Check className="w-4 h-4" />,
      });

      setIsApplyModalOpen(false);
      setSelectedJob(null);
    } catch (error) {
      console.error('Apply error:', error);
      toast.error('Something went wrong');
    }
  };

  const openApplyModal = (job: Job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />

      <Navigation
        onPostJob={() => setIsPostJobModalOpen(true)}
        onFindJobs={scrollToJobs}
      />

      <main>
        {currentView === 'home' ? (
          <>
            <Hero
              onPostJob={() => setIsPostJobModalOpen(true)}
              onFindJobs={scrollToJobs}
            />

            <Stats />

            <HowItWorks />

            <div ref={jobsRef} id="jobs">
              <FeaturedJobs
                jobs={jobs}
                onApply={openApplyModal}
                onViewAll={() => { }}
              />
            </div>

            <PostJobCTA
              onPostJob={() => setIsPostJobModalOpen(true)}
            />
          </>
        ) : (
          <div className="pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4">
              <button
                onClick={() => setCurrentView('home')}
                className="mb-4 text-gray-500"
              >
                ← Back
              </button>

              <div className="grid md:grid-cols-3 gap-6">
                {jobs.map(job => (
                  <div
                    key={job.id}
                    className="bg-white border rounded-xl p-6"
                  >
                    <h3 className="font-semibold mb-3">
                      {job.title}
                    </h3>
                    <button
                      onClick={() => openApplyModal(job)}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-xl"
                    >
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      <PostJobModal
        isOpen={isPostJobModalOpen}
        onClose={() => setIsPostJobModalOpen(false)}
        onSubmit={handlePostJob}
      />

      <ApplyJobModal
        isOpen={isApplyModalOpen}
        onClose={() => {
          setIsApplyModalOpen(false);
          setSelectedJob(null);
        }}
        onSubmit={handleApply}
        job={selectedJob}
      />

      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-yellow-400 md:hidden"
        onClick={() => setIsPostJobModalOpen(true)}
      >
        <Plus />
      </motion.button>
    </div>
  );
}

export default App;
