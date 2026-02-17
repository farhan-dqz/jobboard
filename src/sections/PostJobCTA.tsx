import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase, ArrowRight, Sparkles, Users, Zap } from 'lucide-react';

interface PostJobCTAProps {
  onPostJob: () => void;
}

const PostJobCTA = ({ onPostJob }: PostJobCTAProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const benefits = [
    { icon: Users, text: 'Reach 50K+ job seekers' },
    { icon: Zap, text: 'Post in under 5 minutes' },
    { icon: Sparkles, text: 'Free to get started' },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-yellow-50/30 to-white relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large Blob */}
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(249, 211, 66, 0.25) 0%, rgba(249, 211, 66, 0.05) 50%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Second Blob */}
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245, 199, 26, 0.2) 0%, rgba(245, 199, 26, 0.05) 50%, transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Floating Circles */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-yellow-400/40"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-yellow-500/30"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="glass-container relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Shimmer Effect */}
          <div className="absolute inset-0 animate-shimmer pointer-events-none" />
          
          {/* Content */}
          <div className="relative z-10 text-center">
            {/* Badge */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/20 text-yellow-700 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                For Employers
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Ready to Hire{' '}
              <span className="text-gradient">Top Talent?</span>
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Post your job opening and reach thousands of qualified candidates today. 
              Our platform makes hiring simple, fast, and effective.
            </motion.p>

            {/* Benefits */}
            <motion.div
              className="flex flex-wrap justify-center gap-6 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 text-gray-700"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                >
                  <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                    <benefit.icon className="w-4 h-4 text-yellow-600" />
                  </div>
                  <span className="text-sm font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.5, ease: [0.68, -0.55, 0.265, 1.55] }}
            >
              <motion.button
                onClick={onPostJob}
                className="glass-btn-primary text-lg px-10 py-4 flex items-center justify-center gap-2 mx-auto group"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 40px rgba(249, 211, 66, 0.6)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Briefcase className="w-5 h-5" />
                Post a Job for Free
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>

            {/* Trust Badge */}
            <motion.p
              className="mt-6 text-sm text-gray-500"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 1, duration: 0.5 }}
            >
              No credit card required. Set up in minutes.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PostJobCTA;
