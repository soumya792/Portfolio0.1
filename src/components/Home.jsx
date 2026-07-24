import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FaLinkedin, FaEnvelope, FaTwitter, FaGithub } from 'react-icons/fa';
import heroImage from '../assets/hero.png';

function Home({ data }) {
  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    if (typedRef.current) {
      typedInstance.current = new Typed(typedRef.current, {
        strings: ['Web Designer', 'Frontend Developer', 'Backend Developer'],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1700,
        loop: true,
        showCursor: true,
        cursorChar: '|',
      });
    }

    return () => {
      typedInstance.current?.destroy();
    };
  }, []);

  return (
      <section
      id="home"
      className="relative min-h-screen bg-dark bg-cover bg-center px-6 pt-28 text-white"
      style={{ backgroundImage: `url('${heroImage}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col justify-center gap-10 py-12">
        <div className="space-y-6 md:space-y-8">
          <p className="inline-block rounded-full border border-cyan-300/30 px-4 py-2 text-sm text-cyan-100/90 shadow-glow animate-[slideRight_0.9s_ease-out_both]">
            Hello, It's Me
          </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl animate-[slideLeft_0.9s_ease-out_both]">
              {data.name}
          </h1>
          <div className="space-y-2">
            <p className="text-xl text-cyan-100/90 md:text-2xl animate-[slideTop_0.9s_ease-out_both]">
              And I'm a <span className="font-semibold text-white"> <span ref={typedRef} /></span>
            </p>
            <p className="max-w-2xl text-base text-gray-300 md:text-lg animate-[slideBottom_0.9s_ease-out_both]">
              Backend-focused developer with experience in Java, Spring Boot, React, Node.js, and building scalable APIs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-cyan-500 hover:text-slate-950"
            >
              <FaLinkedin className="text-xl transition duration-300 group-hover:text-slate-950" />
            </a>
            <a
              href={`mailto:${data.email}`}
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-cyan-500 hover:text-slate-950"
            >
              <FaEnvelope className="text-xl transition duration-300 group-hover:text-slate-950" />
            </a>
            <a
              href="#"
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-cyan-500 hover:text-slate-950"
            >
              <FaTwitter className="text-xl transition duration-300 group-hover:text-slate-950" />
            </a>
            <a
              href="#"
              className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-cyan-500 hover:text-slate-950"
            >
              <FaGithub className="text-xl transition duration-300 group-hover:text-slate-950" />
            </a>
          </div>

          <div className="mt-8 animate-[fadeIn_0.9s_ease-out_both]">
            <a
              href="#about"
              className="btn-glow inline-flex items-center justify-center rounded-full border border-cyan-400/40 bg-white/5 px-8 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(14,239,255,0.15)] transition duration-300 hover:border-cyan-300 hover:bg-cyan-500/20 hover:shadow-[0_0_40px_rgba(14,239,255,0.35)]"
            >
              More About Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
