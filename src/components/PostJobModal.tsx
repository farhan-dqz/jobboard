import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import type { Job } from '@/types';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (job: Omit<Job, 'id' | 'postedDate'>) => void;
}

const PostJobModal = ({ isOpen, onClose, onSubmit }: PostJobModalProps) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    phone: '',
    gender: '',
    type: 'Full-time' as Job['type'],
    salary: '',
    description: '',
    requirements: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    onSubmit({
      ...formData,
      requirements: formData.requirements
        .split('\n')
        .filter(r => r.trim()),
      logo: 'blue',
    });

    setIsSubmitting(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        title: '',
        company: '',
        location: '',
        phone: '',
        gender: '',
        type: 'Full-time',
        salary: '',
        description: '',
        requirements: '',
      });
      onClose();
    }, 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">

            {isSuccess && (
              <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">
                  Job Posted Successfully!
                </h3>
              </div>
            )}

            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Post a Job</h2>
              <button onClick={onClose}>
                <X />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-150px)]"
            >
              <input
                type="text"
                name="title"
                placeholder="Job Title"
                required
                value={formData.title}
                onChange={handleChange}
                className="glass-input"
              />

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                required
                value={formData.company}
                onChange={handleChange}
                className="glass-input"
              />

              <input
                type="text"
                name="location"
                placeholder="Location"
                required
                value={formData.location}
                onChange={handleChange}
                className="glass-input"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Contact Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
                className="glass-input"
              />

              {/* Gender Styled Like Textbox */}
              <select
                name="gender"
                required
                value={formData.gender}
                onChange={handleChange}
                className="glass-input appearance-none"
              >
                <option value="" disabled>
                  Select Gender Preference
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Both">Both</option>
              </select>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="glass-input"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
              </select>

              <input
                type="text"
                name="salary"
                placeholder="Salary Range"
                required
                value={formData.salary}
                onChange={handleChange}
                className="glass-input"
              />

              <textarea
                name="description"
                placeholder="Job Description"
                required
                value={formData.description}
                onChange={handleChange}
                className="glass-input"
              />

              <textarea
                name="requirements"
                placeholder="Requirements (one per line)"
                value={formData.requirements}
                onChange={handleChange}
                className="glass-input"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full glass-btn-primary"
              >
                {isSubmitting ? 'Posting...' : 'Post Job'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PostJobModal;
