import React from 'react';
import { Mail, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactSection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="magnetic-border max-w-4xl mx-auto">
          <div className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient">让我们一起创造些什么</span>
            </h2>
            <p className="text-dark-text-secondary mb-8 max-w-2xl mx-auto">
              无论您有项目想法、工作机会，还是只是想打个招呼，我都很期待听到您的声音。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-primary group inline-flex items-center justify-center"
                data-cursor-hover
                data-cursor-text="联系我"
              >
                <Mail className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                联系我
              </Link>
              <a
                href="mailto:your.email@example.com"
                className="btn-secondary inline-flex items-center justify-center group"
                data-cursor-hover
                data-cursor-text="发送邮件"
              >
                <MessageSquare className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                发送邮件
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;