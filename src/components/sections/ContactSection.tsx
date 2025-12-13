import React, { useState } from 'react';
import { Mail, Send, User, MessageSquare } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 构建邮件内容
    const subject = encodeURIComponent(`来自 ${formData.name} 的联系邮件`);
    const body = encodeURIComponent(`
姓名: ${formData.name}
邮箱: ${formData.email}

留言内容:
${formData.message}
    `);

    // 打开邮件客户端
    window.location.href = `mailto:beihaiwiki@163.com?subject=${subject}&body=${body}`;

    // 模拟发送延迟
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="magnetic-border max-w-3xl mx-auto">
          <div className="p-5 sm:p-6">
            {/* 标题部分 */}
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3">
                <span className="text-gradient">让我们一起创造些什么</span>
              </h2>
              <p className="text-dark-text-secondary max-w-xl mx-auto text-sm px-4">
                无论您有项目想法、工作机会，还是只是想打个招呼，我都很期待听到您的声音。
              </p>
            </div>

            {/* 左右排版的内容 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              {/* 左侧 - 联系信息 */}
              <div className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-dark-text-primary mb-4 text-gradient">联系信息</h3>
                  <div className="space-y-4">
                    <div className="magnetic-border p-3.5">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center flex-shrink-0">
                          <Mail className="w-4.5 h-4.5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-dark-text-secondary mb-1">邮箱地址</p>
                          <a
                            href="mailto:beihaiwiki@163.com"
                            className="text-base font-medium text-accent-purple hover:text-accent-emerald transition-colors"
                          >
                            beihaiwiki@163.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="magnetic-border p-3.5 bg-gradient-to-br from-accent-purple/5 to-accent-blue/5">
                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-accent-emerald/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-accent-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-dark-text-primary mb-1">快速响应</h4>
                      <p className="text-dark-text-secondary text-sm leading-relaxed">
                        我会尽快回复您的邮件，通常在24小时内。期待与您的合作！
                      </p>
                    </div>
                  </div>
                </div>

                {/* 社交媒体链接 */}
                <div>
                  <h4 className="text-base font-semibold text-dark-text-primary mb-2">在社交媒体上找到我</h4>
                  <div className="flex space-x-2">
                    <a
                      href="https://github.com/BeihaiWiki"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2 rounded-lg glass hover:bg-glass-border/30 transition-all duration-300"
                      data-cursor-hover
                      data-cursor-text="GitHub"
                    >
                      <svg className="w-5 h-5 text-dark-text-secondary group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* 右侧 - 联系表单 */}
              <div>
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-dark-text-primary mb-1.5 text-gradient">发送消息</h3>
                  <p className="text-dark-text-secondary text-sm">填写下面的表单，我会尽快回复您</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="magnetic-border">
                    <label className="block text-dark-text-primary text-sm font-medium mb-1 px-3.5 pt-2">
                      您的姓名
                    </label>
                    <div className="px-3.5 pb-2">
                      <div className="relative">
                        <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-200 peer-focus:text-accent-purple ${
                          formData.name ? 'text-accent-purple' : 'text-accent-purple/60'
                        }`} />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full pl-9 pr-3 py-1.5 transition-all duration-200 text-sm rounded-lg focus:outline-none resize-none peer ${
                            formData.name
                              ? 'bg-dark-bg/70 border border-accent-purple/50 text-white'
                              : 'bg-dark-bg/30 border border-glass-border/30 text-white placeholder-dark-text-secondary/60'
                          } focus:bg-dark-bg/70 focus:border-accent-purple/50`}
                          placeholder="请输入您的姓名"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="magnetic-border">
                    <label className="block text-dark-text-primary text-sm font-medium mb-1 px-3.5 pt-2">
                      您的邮箱
                    </label>
                    <div className="px-3.5 pb-2">
                      <div className="relative">
                        <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-200 peer-focus:text-accent-purple ${
                          formData.email ? 'text-accent-purple' : 'text-accent-purple/60'
                        }`} />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full pl-9 pr-3 py-1.5 transition-all duration-200 text-sm rounded-lg focus:outline-none resize-none peer ${
                            formData.email
                              ? 'bg-dark-bg/70 border border-accent-purple/50 text-white'
                              : 'bg-dark-bg/30 border border-glass-border/30 text-white placeholder-dark-text-secondary/60'
                          } focus:bg-dark-bg/70 focus:border-accent-purple/50`}
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="magnetic-border">
                    <label className="block text-dark-text-primary text-sm font-medium mb-1 px-3.5 pt-2">
                      留言内容
                    </label>
                    <div className="px-3.5 pb-2">
                      <div className="relative">
                        <MessageSquare className={`absolute left-3 top-1.5 w-4 h-4 transition-colors duration-200 peer-focus:text-accent-purple ${
                          formData.message ? 'text-accent-purple' : 'text-accent-purple/60'
                        }`} />
                        <textarea
                          required
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className={`w-full pl-9 pr-3 py-1.5 transition-all duration-200 text-sm rounded-lg focus:outline-none resize-none peer ${
                            formData.message
                              ? 'bg-dark-bg/70 border border-accent-purple/50 text-white'
                              : 'bg-dark-bg/30 border border-glass-border/30 text-white placeholder-dark-text-secondary/60'
                          } focus:bg-dark-bg/70 focus:border-accent-purple/50`}
                          placeholder="请输入您的留言..."
                        />
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-blue rounded-lg blur-lg opacity-30"></div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full bg-gradient-to-r from-accent-purple to-accent-blue text-white font-semibold py-2 px-5 rounded-lg hover:shadow-lg hover:shadow-accent-purple/25 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group text-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2 inline-block"></div>
                          发送中...
                        </>
                      ) : submitStatus === 'success' ? (
                        <>
                          <span className="text-green-400">✓</span>
                          <span className="ml-2">邮件已打开</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2 inline-block group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          发送邮件
                        </>
                      )}
                    </button>
                  </div>

                  {/* 提示信息 */}
                  <p className="text-sm text-dark-text-secondary flex items-center justify-center mt-2">
                    <svg className="w-4 h-4 mr-2 text-accent-purple/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    点击发送后将打开您的邮件客户端
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;