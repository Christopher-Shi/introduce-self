import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'GitHub',
    icon: '🐙',
    href: 'https://github.com',
    color: 'hover:text-white',
  },
  {
    name: 'Email',
    icon: '📧',
    href: 'mailto:example@email.com',
    color: 'hover:text-red-400',
  },
  {
    name: 'LinkedIn',
    icon: '💼',
    href: 'https://linkedin.com',
    color: 'hover:text-blue-400',
  },
  {
    name: 'Twitter',
    icon: '🐦',
    href: 'https://twitter.com',
    color: 'hover:text-sky-400',
  },
];

export function Contact() {
  return (
    <section id="contact" className="min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-8"
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            联系我
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/70 text-lg mb-12"
        >
          有兴趣一起合作吗？随时可以通过以下方式联系我！
        </motion.p>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors ${link.color}`}
            >
              <span className="text-3xl">{link.icon}</span>
              <span className="text-sm text-white/70">{link.name}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <a
            href="mailto:example@email.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            <span>📨</span>
            发送邮件
          </a>
        </motion.div>
      </div>
    </section>
  );
}
