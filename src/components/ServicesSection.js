import { motion } from 'framer-motion';
import { Database, Shield, Cloud, ArrowRight } from 'lucide-react';

const ServicesSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        badge: '서비스',
        title: '모든 종류의 IT 서비스를',
        titleHighlight: '제공합니다',
        services: [
          {
            icon: Database,
            title: 'IT 솔루션',
            description: '기업 맞춤형 데이터 통합 솔루션으로 비즈니스 효율성을 극대화합니다.',
            features: ['실시간 데이터 동기화', 'ETL 자동화', '시스템 통합'],
            color: 'accent',
          },
          {
            icon: Shield,
            title: '보안 컨설팅',
            description: '엔터프라이즈급 보안으로 데이터 자산을 안전하게 보호합니다.',
            features: ['암호화 전송', '접근 제어', '감사 로그'],
            color: 'primary',
          },
          {
            icon: Cloud,
            title: '클라우드 서비스',
            description: '온프레미스와 클라우드 환경을 원활하게 연결합니다.',
            features: ['하이브리드 클라우드', 'AWS/Azure 지원', '자동 확장'],
            color: 'accent',
          },
        ],
        learnMore: '자세히 보기',
      },
      en: {
        badge: 'Services',
        title: 'We run all kinds of',
        titleHighlight: 'IT services',
        services: [
          {
            icon: Database,
            title: 'IT Solutions',
            description: 'Maximize business efficiency with customized enterprise data integration solutions.',
            features: ['Real-time data sync', 'ETL automation', 'System integration'],
            color: 'accent',
          },
          {
            icon: Shield,
            title: 'Cyber Security',
            description: 'Protect your data assets safely with enterprise-grade security.',
            features: ['Encrypted transfer', 'Access control', 'Audit logs'],
            color: 'primary',
          },
          {
            icon: Cloud,
            title: 'Cloud Services',
            description: 'Seamlessly connect on-premises and cloud environments.',
            features: ['Hybrid cloud', 'AWS/Azure support', 'Auto-scaling'],
            color: 'accent',
          },
        ],
        learnMore: 'Learn More',
      },
      ja: {
        badge: 'サービス',
        title: 'あらゆる種類のITサービスを',
        titleHighlight: '提供します',
        services: [
          {
            icon: Database,
            title: 'ITソリューション',
            description: 'カスタマイズされたエンタープライズデータ統合ソリューションでビジネス効率を最大化します。',
            features: ['リアルタイムデータ同期', 'ETL自動化', 'システム統合'],
            color: 'accent',
          },
          {
            icon: Shield,
            title: 'サイバーセキュリティ',
            description: 'エンタープライズ級のセキュリティでデータ資産を安全に保護します。',
            features: ['暗号化転送', 'アクセス制御', '監査ログ'],
            color: 'primary',
          },
          {
            icon: Cloud,
            title: 'クラウドサービス',
            description: 'オンプレミスとクラウド環境をシームレスに接続します。',
            features: ['ハイブリッドクラウド', 'AWS/Azure対応', '自動スケーリング'],
            color: 'accent',
          },
        ],
        learnMore: '詳細を見る',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge-accent mb-4 inline-block">{currentContent.badge}</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            {currentContent.title}{' '}
            <span className="text-accent">{currentContent.titleHighlight}</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {currentContent.services.map((service, index) => {
            const IconComponent = service.icon;
            const isAccent = service.color === 'accent';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="h-full bg-white rounded-2xl p-8 shadow-soft border border-gray-100 hover:shadow-card-hover hover:border-gray-200 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                    isAccent
                      ? 'bg-accent/10 group-hover:bg-accent'
                      : 'bg-primary/10 group-hover:bg-primary'
                  }`}>
                    <IconComponent size={32} className={`transition-colors duration-300 ${
                      isAccent
                        ? 'text-accent group-hover:text-white'
                        : 'text-primary group-hover:text-white'
                    }`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${isAccent ? 'bg-accent' : 'bg-primary'}`}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <a
                    href="#contact"
                    className={`inline-flex items-center text-sm font-semibold transition-colors ${
                      isAccent ? 'text-accent hover:text-accent-600' : 'text-primary hover:text-primary-dark'
                    }`}
                  >
                    {currentContent.learnMore}
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
