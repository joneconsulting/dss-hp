import { motion } from 'framer-motion';
import { CheckCircle, Award, Users, Globe } from 'lucide-react';

const AboutSection = ({ language = 'ko', backgroundImage = '/images/about-bg.jpg' }) => {
  const getContent = () => {
    const content = {
      ko: {
        badge: '회사 소개',
        title: '우리는 모든 문제를',
        titleHighlight: '해결할 수 있습니다',
        description: 'DataSpider Servista는 20년 이상의 경험을 바탕으로 글로벌 4,700개 이상의 기업에 데이터 통합 솔루션을 제공해왔습니다. 복잡한 비즈니스 요구사항을 간단하게 해결합니다.',
        experience: {
          number: '20+',
          label: '년의 경험',
        },
        stats: [
          { icon: Award, number: '4,700+', label: '글로벌 고객사' },
          { icon: Users, number: '500+', label: 'Fortune 500 기업' },
          { icon: Globe, number: '50+', label: '연동 어댑터' },
        ],
        features: [
          '노코드 기반 직관적인 인터페이스',
          'Java 수준의 고성능 데이터 처리',
          '글로벌 표준 보안 인증',
          '24/7 전문 기술 지원',
        ],
        cta: '더 알아보기',
      },
      en: {
        badge: 'About Us',
        title: 'We believe that every problem',
        titleHighlight: 'has a solution',
        description: 'DataSpider Servista has been providing data integration solutions to over 4,700 companies globally based on 20+ years of experience. We simplify complex business requirements.',
        experience: {
          number: '20+',
          label: 'Years Experience',
        },
        stats: [
          { icon: Award, number: '4,700+', label: 'Global Customers' },
          { icon: Users, number: '500+', label: 'Fortune 500' },
          { icon: Globe, number: '50+', label: 'Adapters' },
        ],
        features: [
          'Intuitive no-code interface',
          'Java-level high-performance processing',
          'Global standard security certification',
          '24/7 professional technical support',
        ],
        cta: 'Learn More',
      },
      ja: {
        badge: '会社概要',
        title: 'すべての問題には',
        titleHighlight: '解決策があります',
        description: 'DataSpider Servistaは20年以上の経験を基に、世界4,700社以上の企業にデータ統合ソリューションを提供してきました。複雑なビジネス要件を簡単に解決します。',
        experience: {
          number: '20+',
          label: '年の経験',
        },
        stats: [
          { icon: Award, number: '4,700+', label: 'グローバル顧客' },
          { icon: Users, number: '500+', label: 'Fortune 500' },
          { icon: Globe, number: '50+', label: 'アダプタ' },
        ],
        features: [
          'ノーコードベースの直感的なインターフェース',
          'Javaレベルの高性能データ処理',
          'グローバル標準セキュリティ認証',
          '24/7プロフェッショナル技術サポート',
        ],
        cta: '詳細を見る',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main image container - reduced size */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Background image with overlay */}
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage: `url(${backgroundImage})`,
                }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-accent/70"></div>

                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 20.59l2.83-2.83 1.41 1.41L1.41 22H0v-1.41zM0 2.59l2.83-2.83 1.41 1.41L1.41 4H0V2.59zM38.59 40L40 38.59V40h-1.41zM20.59 40l2.83-2.83 1.41 1.41L22 41.41 20.59 40zM38.59 20.59L40 22v-1.41l-1.41-1.41-2.83 2.83 1.41 1.41zM38.59 2.59L40 4V2.59l-1.41-1.41L35.76 4l1.41 1.41L38.59 4zM20.59 2.59L22 4V2.59l-1.41-1.41L17.76 4l1.41 1.41L20.59 4z'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}></div>
                </div>

                {/* Content overlay - 20+ badge positioned */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    {/* 20+ Badge - smaller, positioned */}
                    <div className="inline-block bg-white/15 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/20">
                      <span className="text-5xl md:text-6xl font-bold text-white">{currentContent.experience.number}</span>
                      <p className="text-lg mt-1 text-white/90">{currentContent.experience.label}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Stats cards - positioned below */}
            <div className="mt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="grid grid-cols-3 gap-4"
              >
                {currentContent.stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="bg-white rounded-xl p-4 shadow-lg text-center hover:shadow-xl transition-all duration-300"
                    >
                      <IconComponent size={24} className="text-accent mx-auto mb-2" />
                      <div className="text-xl font-bold text-primary">{stat.number}</div>
                      <div className="text-xs text-gray-600">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:pl-8"
          >
            <span className="badge-accent mb-4 inline-block">{currentContent.badge}</span>

            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              {currentContent.title}{' '}
              <span className="text-accent">{currentContent.titleHighlight}</span>
            </h2>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {currentContent.description}
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {currentContent.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={16} className="text-accent" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-8 py-4 bg-accent text-white font-semibold rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-600 transition-all duration-300"
            >
              {currentContent.cta}
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
