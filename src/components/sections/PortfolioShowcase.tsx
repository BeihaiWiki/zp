import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const PortfolioShowcase: React.FC = () => {
  const projects = [
    {
      title: '基于多模态融合的电影推荐系统',
      description: '基于用户画像和多模态数据（文本、图像、音频）进行个性化电影推荐，并且制作了美观的前端界面',
      image: 'https://piccode.beihai.wiki/image/project/movie-recommender/movie_01.webp',
      tech: ['SpringBoot', 'Redis', 'Mysql', 'Minio', 'FFmpeg', 'LLM', 'Python', 'Flask', 'Vue3', 'Pinia'],
      github: 'https://github.com',
      demo: 'https://blog.beihai.wiki'
    },
    {
      title: 'Delirium-LLM 辅助医疗诊断系统',
      description: '基于MIMIC和eICU数据进行，训练LightGBM模型，用于辅助医生进行谵妄分类诊断',
      image: 'https://piccode.beihai.wiki/image/project/delirium-ai/delirium_02.webp',
      tech: ['Python', 'LightGBM', 'Shap', 'Flask', 'Vue3'],
      github: 'https://github.com/BeihaiWiki/DeliriumQuadClassifier',
      demo: 'https://delirium.icu'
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
      title: 'UptimeMonitor 站点监控系统',
      description: '一个开源、美观、易用的网站状态监控解决方案，实时展示您的网站可用性和性能数据。',
      image: 'https://monitor.beihai.wiki/test.webp',
      tech: ['React Native', 'Firebase', 'Redux'],
      github: 'https://github.com',
      demo: 'https://example.com'
    }
  ];

  return (
    <section id="projects" className="py-16 md:py-20 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">精选作品展示</span>
          </h2>
          <p className="text-dark-text-secondary max-w-2xl mx-auto text-sm sm:text-base px-4">
            从构思到实现与部署，所有项目均由本人独立完成，兼顾实用性与可维护性。
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-20 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`group flex flex-col xl:flex-row items-center gap-8 lg:gap-12 ${index % 2 === 1 ? 'xl:flex-row-reverse' : ''
                }`}
            >
              {/* Mac 显示器 */}
              <div className="flex-1 w-full order-1 xl:order-none">
                <div className="w-full h-full flex flex-col justify-center px-2 sm:px-4">
                  {/* 显示器阴影 */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-[95%] h-12 bg-black/20 blur-3xl rounded-full"></div>

                  {/* 显示器主体 */}
                  <div className="relative w-full">
                    {/* 屏幕 */}
                    <div className="relative bg-black rounded-t-2xl shadow-2xl overflow-hidden">
                      {/* Mac 顶部控制条 */}
                      <div className="bg-gray-900/90 backdrop-blur px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer"></div>
                        </div>
                        <div className="text-xs text-gray-400 font-medium truncate flex-1 text-center px-4">
                          {project.title}
                        </div>
                        <div className="w-16 sm:w-24"></div>
                      </div>

                      {/* 项目截图 - 使用padding-top实现16:9比例 */}
                      <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-contain bg-black"
                          whileHover={{ scale: 1.03 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>

                    {/* 显示器下巴 */}
                    <div className="bg-gray-800 h-4 sm:h-6 rounded-b-xl sm:rounded-b-2xl shadow-xl"></div>

                    {/* 支架 */}
                    <div className="flex justify-center mt-1 sm:mt-2">
                      <div className="w-24 sm:w-32 h-3 sm:h-4 bg-gray-700 rounded-b-lg"></div>
                    </div>

                    {/* 底座 */}
                    <div className="flex justify-center mt-1 sm:mt-2">
                      <div className="w-32 sm:w-40 h-2 bg-gray-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 项目信息 */}
              <div className="flex-1 w-full space-y-4 md:space-y-6 mt-8 xl:mt-0 order-2 xl:order-none">
                <div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark-text-primary mb-3 md:mb-4 group-hover:text-accent-emerald transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-base md:text-lg text-dark-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* 技术栈 */}
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 md:px-4 md:py-2 text-xs md:text-sm rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-gray-300 font-medium hover:bg-gray-700/50 hover:text-gray-200 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 链接 */}
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-white hover:bg-gray-700/50 transition-all font-medium w-full sm:w-auto text-sm"
                  >
                    <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>查看演示</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-white hover:bg-gray-700/50 transition-all font-medium w-full sm:w-auto text-sm"
                  >
                    <Github className="w-4 h-4 sm:w-5 sm:h-5" />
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