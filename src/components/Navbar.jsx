import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skill', href: '#skills' },
  { name: 'Portfolio', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-transparent backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-white">
        <div className="font-semibold text-lg tracking-tight text-white">Portfolio</div>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.13 * index, duration: 0.55, ease: 'easeOut' }}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-cyan-200"
            >
              {link.name}
            </motion.a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
