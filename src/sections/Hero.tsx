import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowRight } from 'lucide-react';

interface HeroProps {
  onPostJob: () => void;
  onFindJobs: () => void;
}

const Hero = ({ onPostJob, onFindJobs }: HeroProps) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative w-full bg-[#fffdf7] overflow-hidden">
      {/* SCALE WRAPPER */}
      <div className="origin-top scale-[0.92] md:scale-[0.9]">
        <div className="max-w-6xl mx-auto px-6 pt-10 pb-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center min-h-[calc(100vh-120px)]">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-left"
              style={{
                fontFamily:
                  'Futura, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
              }}
            >
              <p className="text-sm text-gray-600 mb-4 tracking-wide">
                A modern job consultancy
              </p>

              <h1 className="text-[32px] sm:text-[38px] lg:text-[44px] font-semibold text-gray-900 leading-snug mb-5">
                Connecting work with the right people
              </h1>

              <p className="text-[15px] text-gray-700 max-w-xl mb-8 leading-relaxed">
                We connect skilled individuals with verified employers and help
                businesses hire with confidence, clarity, and dignity.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onPostJob}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#f2ca00] text-black text-sm font-medium rounded-md hover:bg-[#e6bd00] transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  Post a Job
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onFindJobs}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors"
                >
                  Find Jobs
                </button>
              </div>
            </motion.div>

            {/* RIGHT VIDEO / IMAGE */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <video
                className="w-full max-w-[88%]"
                src="/heroo-video.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </motion.div>

          </div>
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#fffdf7] to-transparent" />
    </section>
  );
};

export default Hero;
