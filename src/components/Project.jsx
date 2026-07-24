function Projects({ data }) {
  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-12">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        {data.projects.map((proj, i) => (
          <a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noreferrer"
            className="glass p-7 block hover:border-white/30 transition card-float"
          >
            <h3 className="text-xl font-semibold gradient-text mb-3">{proj.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{proj.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;