import React from 'react';
import { Mail, MessageSquare, ArrowRight, Phone } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="magnetic-border max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              <span className="text-gradient">让我们一起创造些什么</span>
            </h2>
            <p className="text-dark-text-secondary mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base px-4">
              无论您有项目想法、工作机会，还是只是想打个招呼，我都很期待听到您的声音。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <a
                href="mailto:blog@beihai.wiki"
                className="btn-primary group inline-flex items-center justify-center w-full sm:w-auto"
                data-cursor-hover
                data-cursor-text="发送邮件"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:rotate-12 transition-transform" />
                发送邮件
              </a>
              <a
                href="tel:+8613800138000"
                className="btn-secondary inline-flex items-center justify-center group w-full sm:w-auto"
                data-cursor-hover
                data-cursor-text="电话联系"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                电话联系
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;