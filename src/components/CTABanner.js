import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CTABanner = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        title: '비즈니스에 필요한',
        titleHighlight: 'IT 솔루션이 필요하신가요?',
        description: '지금 바로 무료 상담을 받아보세요. 전문 컨설턴트가 맞춤형 솔루션을 제안해 드립니다.',
        cta: '무료 상담 신청',
      },
      en: {
        title: 'Need any kind of IT solution',
        titleHighlight: 'for your business?',
        description: 'Get a free consultation now. Our expert consultants will propose customized solutions.',
        cta: 'Get Free Consultation',
      },
      ja: {
        title: 'ビジネスに必要な',
        titleHighlight: 'ITソリューションをお探しですか？',
        description: '今すぐ無料相談を受けてください。専門コンサルタントがカスタマイズされたソリューションをご提案します。',
        cta: '無料相談を申請',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary-light to-primary"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark/30 rounded-full blur-2xl"></div>

          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              {currentContent.title}{' '}
              <span className="text-accent-300">{currentContent.titleHighlight}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white/80 text-lg max-w-2xl mx-auto mb-8"
            >
              {currentContent.description}
            </motion.p>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-8 py-4 bg-accent text-white font-semibold rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-600 transition-all duration-300"
            >
              <span>{currentContent.cta}</span>
              <ArrowRight size={18} className="ml-2" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
