import { motion } from 'framer-motion';

function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#02030a] text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-12 py-10 shadow-glow backdrop-blur-xl"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 text-3xl shadow-glow">
          ⌛
        </div>
        <p className="uppercase tracking-[0.3em] text-cyan-300">Loading premium portfolio</p>
      </motion.div>
    </div>
  );
}

export default Loading;
