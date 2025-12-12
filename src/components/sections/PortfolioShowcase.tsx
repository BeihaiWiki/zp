import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const PortfolioShowcase: React.FC = () => {
  const projects = [
    {
      title: 'AI 智能助手',
      description: '基于深度学习的对话系统，支持多轮对话和上下文理解',
      image: 'https://images.unsplash.com/photo-1677442135722-5f1a1d2a6c84?w=800&q=80',
      tech: ['React', 'Python', 'TensorFlow'],
      github: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: '数据可视化平台',
      description: '实时数据监控和分析平台，支持多种图表和交互式仪表盘',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      tech: ['Vue.js', 'D3.js', 'Node.js'],
      github: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: '电商管理系统',
      description: '全栈电商解决方案，包含商品管理、订单处理、数据分析等功能',
      image: 'https://images.unsplash.com/photo-1666875403005-155ace678fa7?w=800&q=80',
      tech: ['Next.js', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: '社交媒体应用',
      description: '创新的社交平台，支持实时聊天、内容分享和社区互动',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
      tech: ['React Native', 'Firebase', 'Redux'],
      github: 'https://github.com',
      demo: 'https://example.com'
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">精选作品展示</span>
          </h2>
          <p className="text-dark-text-secondary max-w-2xl mx-auto">
            从概念到实现，每个项目都是技术与创意的完美结合
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`group flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Mac 外框 - 放大版本 */}
              <div className="flex-1 w-full">
                <div className="relative max-w-3xl mx-auto">
                  {/* 屏幕 */}
                  <div className="relative bg-gray-900 rounded-t-3xl p-4 shadow-2xl">
                    {/* 顶部栏 */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-sm text-gray-400 font-medium">
                        {project.title}
                      </div>
                      <div className="w-20"></div>
                    </div>

                    {/* 项目截图 */}
                    <div className="relative overflow-hidden rounded-lg bg-black">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-80 object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* 底座 */}
                  <div className="bg-gray-800 h-6 rounded-b-lg"></div>
                  <div className="bg-gray-700 h-3 rounded-b-lg"></div>
                  <div className="flex justify-center">
                    <div className="bg-gray-600 h-6 w-48 rounded-b-lg"></div>
                  </div>
                </div>
              </div>

              {/* 项目信息 */}
              <div className="flex-1 w-full space-y-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-dark-text-primary mb-4 group-hover:text-accent-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-lg text-dark-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* 技术栈 */}
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 text-sm rounded-full glass text-dark-text-primary font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 链接 */}
                <div className="flex items-center space-x-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:shadow-lg transform hover:-translate-y-0.5 transition-all font-medium"
                  >
                    <span>查看演示</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg glass hover:bg-glass-border/20 transition-all font-medium"
                  >
                    <Github className="w-5 h-5" />
                    <span>源代码</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioShowcase;