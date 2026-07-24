function Contact({ data }) {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20 animate-fade-up">
      <div className="glass p-10 md:p-14 text-center max-w-md w-full section-card">
        <h2 className="text-3xl font-bold gradient-text mb-4 section-title">Let's Connect</h2>
        <p className="text-gray-300 mb-2">{data.email}</p>
        <p className="text-gray-300 mb-6">{data.phone}</p>
        <div className="flex justify-center gap-4">
          <a
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full glass hover:bg-indigo-500/20 transition btn-glow btn-secondary"
          >
            LinkedIn
          </a>
          <a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full glass hover:bg-pink-500/20 transition btn-glow btn-secondary"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;