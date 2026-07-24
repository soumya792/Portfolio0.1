import { motion } from 'framer-motion';

function About({ data }) {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-24 md:px-10">
      <div className="absolute left-0 top-1/3 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl" />
      <div className="absolute right-0 top-1/4 h-56 w-56 rounded-full bg-violet-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="section-title text-center text-3xl font-bold text-white md:text-4xl"
        >
          About Me
        </motion.h2>

        <div className="mt-12 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="glass section-card p-8"
          >
            <p className="text-gray-300 leading-8">{data.summary}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Objective</p>
                <p className="mt-3 text-gray-300">{data.objective}</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Location</p>
                <p className="mt-3 text-gray-300">{data.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="glass section-card p-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Education & timeline</p>
            <div className="mt-8 space-y-6 timeline">
              {data.timeline.map((item, index) => (
                <div key={index} className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
                  <div className="absolute left-6 top-6 h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-400">{item.date}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-300">{item.subtitle}</p>
                  <p className="mt-4 text-gray-300">{item.details}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
