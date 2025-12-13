import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Calendar, ArrowRight } from 'lucide-react';

const AboutSection: React.FC = () => {
  const experiences = [
    {
      title: "大数据应用开发省级二等奖",
      company: "主办方：江苏省教育厅",
      period: "2024.01 - 2024.09",
      description: "负责：数据处理与分析模块，开发可解释机器学习模型，精准识别潜在模式并实现业务预测",
      tech: ["Hadoop", "Spark", "数据处理", "数据分析", "数据挖掘", "机器学习"]
    },
    {
      title: "金砖国家机器学习与大数据赛项华东区域三等奖",
      company: "主办方：中华人民共和国教育部、金砖国家工商理事会",
      period: "2023.07 - 2023.11",
      description: "负责：大数据全链路：环境搭建与集群运维、数据建模与洞察分析、可视化呈现、机器学习建模与优化。",
      tech: ["Docker", "Spark", "Python", "Matplotlib", "Seaborn", "机器学习"]
    },
    {
      title: "大数据技术与应用省级二等奖",
      company: "主办方：江苏省教育厅",
      period: "2022.09 - 2023.05",
      description: "负责：数据处理与分析模块及 Flink 实时流计算，涵盖数据清洗、预处理、Hadoop 入库，以及 Hive ODS、DWD、DWS 分层建模与指标计算。",
      tech: ["Hadoop", "Spark", "Flink", "Sqoop", "Kafka", "Flume", "Hive"]
    }
  ];

  const skills = [
    {
      category: "前端技术栈",
      items: ["HTML5", "CSS3", "JavaScript", "React", "Vue", "TypeScript", "Tailwind CSS", "Pinia", "Vite"]
    },
    {
      category: "Java技术栈",
      items: ["Java", "SpringBoot", "SpringCloud", "Nacos", "OpenFeign", "Gateway", "Sentinel", "RocketMQ"]
    },
    {
      category: "数据库",
      items: ["MySQL", "MongoDB", "Redis", "PostgreSQL"]
    },
    {
      category: "大数据技术",
      items: ["Hadoop", "Spark", "Flink", "Hive", "Kafka", "Flume", "Azkaban", "Zookeeper", "Sqoop", "DolphinScheduler"]
    },
    {
      category: "AI工具",
      items: ["ClaudeCode", "Cursor", "Windsurf"]
    },
    {
      category: "工具&平台",
      items: ["Git", "Docker", "Nginx", "Ollma", "Hugging Face"]
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">关于我</span>
          </h2>
          <p className="text-dark-text-secondary max-w-2xl mx-auto">
            软件工程专业，热爱编程，享受创造的乐趣
          </p>
        </motion.div>

        {/* 个人介绍卡片 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4 text-dark-text-secondary">
              <User className="w-5 h-5 text-accent-purple" />
              <span>岳耀辉 / 全栈开发工程师</span>
            </div>
            <div className="flex items-center space-x-4 text-dark-text-secondary">
              <MapPin className="w-5 h-5 text-accent-purple" />
              <span>山东 / 中国</span>
            </div>
            <div className="flex items-center space-x-4 text-dark-text-secondary">
              <Calendar className="w-5 h-5 text-accent-purple" />
              <span>2026年毕业</span>
            </div>
            <p className="text-dark-text-primary leading-relaxed">
              热衷于将创意转化为优雅的代码。在前端开发、后端架构和AI应用领域有丰富的经验。
              相信技术的力量能够改变世界，擅长使用AI去创造提高生产力，致力于创造有趣的产品。
            </p>
            <a
              href="https://blog.beihai.wiki/about/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center group"
              data-cursor-hover
              data-cursor-text="了解更多"
            >
              了解更多
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="magnetic-border"
          >
            <div className="p-8">
              <h3 className="text-2xl font-bold text-dark-text-primary mb-6">技能概览</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skillGroup, index) => (
                  <div key={index} className="space-y-3">
                    <h4 className="font-semibold text-accent-purple">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs glass text-dark-text-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 经历时间线预览 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-dark-text-primary mb-8 text-center">经历概览</h3>
          <div className="space-y-6 max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="magnetic-border"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h4 className="text-lg font-semibold text-dark-text-primary">{exp.title}</h4>
                    <span className="text-sm text-dark-text-secondary mt-1 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-accent-purple mb-2">{exp.company}</p>
                  <p className="text-dark-text-secondary text-sm mb-3">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded bg-accent-purple/10 text-accent-purple"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;