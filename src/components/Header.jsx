import { motion } from 'framer-motion';

function Header() {
  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 glass flex justify-center gap-8 py-4 animate-fade-down shadow-glow">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="text-sm md:text-base font-medium text-gray-300 hover:text-white transition-colors"
        >
          {link.name}
        </a>
      ))}
    </header>
  );
}

export default Header;