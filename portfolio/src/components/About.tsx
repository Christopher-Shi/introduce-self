import { motion } from 'framer-motion';
import { skills } from '../data/skills';

export function About() {
  const frontendSkills = skills.filter((s) => s.category === 'frontend');
  const backendSkills = skills.filter((s) => s.category === 'backend');
  const toolSkills = skills.filter((s) => s.category === 'tools');

  const skillSections = [
    { title: '前端', skills: frontendSkills },
    { title: '后端', skills: backendSkills },
    { title: '工具', skills: toolSkills },
  ];

  return (
    <section id="about" className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            关于我
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-white">你好！</h3>
            <p className="text-white/70 leading-relaxed mb-6">
              我是一名热爱技术的全栈工程师，拥有多年开发经验。
              专注于构建高质量的 Web 应用程序，擅长使用现代技术栈解决复杂问题。
            </p>
            <p className="text-white/70 leading-relaxed">
              空闲时间我喜欢学习新技术、贡献开源项目，
              也喜欢分享技术博客帮助更多开发者成长。
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {skillSections.map((section) => (
              <div key={section.title}>
                <h4 className="text-lg font-medium mb-3 text-white/90">
                  {section.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {section.skills.map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
