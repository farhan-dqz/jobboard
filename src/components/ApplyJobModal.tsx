import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  User,
  Mail,
  Phone,
  MapPin,
  Check,
  Briefcase,
} from 'lucide-react';
import type { Job } from '@/types';

interface ApplyJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (application: {
    jobId: string;
    jobTitle: string;
    jobLocation: string;
    candidateLocation: string;
    fullName: string;
    email: string;
    phone: string;
  }) => Promise<any>;
  job: Job | null;
}

const ApplyJobModal = ({
  isOpen,
  onClose,
  onSubmit,
  job,
}: ApplyJobModalProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [candidateLocation, setCandidateLocation] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!job) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!job.id) {
      console.error("Job ID missing!");
      return;
    }

    setIsSubmitting(true);

    const applicationData = {
      jobId: String(job.id), // 🔥 force string
      jobTitle: job.title,
      jobLocation: job.location,
      candidateLocation,
      fullName,
      email,
      phone,
    };

    try {
      await onSubmit(applicationData); // ✅ WAIT for API call
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setFullName('');
        setEmail('');
        setPhone('');
        setCandidateLocation('');
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Application failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.92, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 40, opacity: 0 }}
          >
            {/* SUCCESS */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold">
                    Application Submitted
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Our team will connect you soon
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            {/* JOB INFO */}
            <div className="p-6 bg-yellow-50 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center">
                <Briefcase className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {job.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Job ID: {job.id}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                  <span>₹ {job.salary}</span>
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-220px)]"
            >
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="glass-input pl-12"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input pl-12"
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="glass-input pl-12"
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  required
                  placeholder="Your Location"
                  value={candidateLocation}
                  onChange={(e) => setCandidateLocation(e.target.value)}
                  className="glass-input pl-12"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ApplyJobModal;
