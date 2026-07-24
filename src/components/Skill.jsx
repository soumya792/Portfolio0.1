import { motion } from 'framer-motion';

function Skills({ data }) {
  return (
    <section id="skills" className="min-h-screen flex flex-col items-center justify-center px-6 py-24 animate-fade-up">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold gradient-text mb-12 section-title"
      >
        Skills
      </motion.h2>

      <div className="w-full max-w-6xl grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        {/* Technical Skills with Progress Bars */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          {data.skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm md:text-base font-semibold text-white">{skill.name}</span>
                <span className="text-xs text-cyan-300 font-medium">{skill.level}%</span>
              </div>
              <div className="h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills Grid */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="glass p-6 md:p-8 flex flex-col justify-center"
        >
          <h3 className="text-lg md:text-xl font-semibold gradient-text mb-4">Soft Skills</h3>
          <div className="grid grid-cols-2 gap-3">
            {data.softSkills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 border border-cyan-400/20 rounded-lg p-3 text-center hover:bg-white/10 transition-colors"
              >
                <p className="text-sm text-cyan-300 font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;