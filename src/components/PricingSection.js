import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const PricingSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        badge: '가격 안내',
        title: '인기 있는',
        titleHighlight: '가격 패키지',
        subtitle: '비즈니스 규모에 맞는 최적의 플랜을 선택하세요',
        plans: [
          {
            name: 'Basic',
            price: '문의',
            period: '/월',
            description: '소규모 비즈니스를 위한 기본 플랜',
            features: [
              '기본 어댑터 10종',
              '월간 처리량 100GB',
              '이메일 지원',
              '기본 보안 기능',
            ],
            cta: '문의하기',
            popular: false,
          },
          {
            name: 'Professional',
            price: '문의',
            period: '/월',
            description: '성장하는 기업을 위한 전문 플랜',
            features: [
              '어댑터 30종 이상',
              '월간 처리량 500GB',
              '24/7 전화 지원',
              '고급 보안 기능',
              '사용자 정의 대시보드',
            ],
            cta: '문의하기',
            popular: true,
          },
          {
            name: 'Enterprise',
            price: '맞춤',
            period: '',
            description: '대기업을 위한 맞춤형 플랜',
            features: [
              '모든 어댑터 무제한',
              '무제한 처리량',
              '전담 기술 지원',
              '엔터프라이즈급 보안',
              'SLA 보장',
              '온프레미스 설치',
            ],
            cta: '문의하기',
            popular: false,
          },
        ],
        mostPopular: '가장 인기',
      },
      en: {
        badge: 'Pricing',
        title: 'Our popular',
        titleHighlight: 'pricing package',
        subtitle: 'Choose the optimal plan for your business size',
        plans: [
          {
            name: 'Basic',
            price: 'Contact',
            period: '/mo',
            description: 'Basic plan for small businesses',
            features: [
              '10 basic adapters',
              '100GB monthly processing',
              'Email support',
              'Basic security features',
            ],
            cta: 'Contact Us',
            popular: false,
          },
          {
            name: 'Professional',
            price: 'Contact',
            period: '/mo',
            description: 'Professional plan for growing companies',
            features: [
              '30+ adapters',
              '500GB monthly processing',
              '24/7 phone support',
              'Advanced security',
              'Custom dashboard',
            ],
            cta: 'Contact Us',
            popular: true,
          },
          {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'Custom plan for large enterprises',
            features: [
              'Unlimited adapters',
              'Unlimited processing',
              'Dedicated support',
              'Enterprise security',
              'SLA guarantee',
              'On-premises installation',
            ],
            cta: 'Contact Us',
            popular: false,
          },
        ],
        mostPopular: 'Most Popular',
      },
      ja: {
        badge: '価格',
        title: '人気の',
        titleHighlight: '価格パッケージ',
        subtitle: 'ビジネス規模に合った最適なプランをお選びください',
        plans: [
          {
            name: 'Basic',
            price: 'お問合せ',
            period: '/月',
            description: '小規模ビジネス向け基本プラン',
            features: [
              '基本アダプタ10種',
              '月間処理量100GB',
              'メールサポート',
              '基本セキュリティ機能',
            ],
            cta: 'お問い合わせ',
            popular: false,
          },
          {
            name: 'Professional',
            price: 'お問合せ',
            period: '/月',
            description: '成長企業向けプロフェッショナルプラン',
            features: [
              '30種以上のアダプタ',
              '月間処理量500GB',
              '24/7電話サポート',
              '高度なセキュリティ',
              'カスタムダッシュボード',
            ],
            cta: 'お問い合わせ',
            popular: true,
          },
          {
            name: 'Enterprise',
            price: 'カスタム',
            period: '',
            description: '大企業向けカスタムプラン',
            features: [
              '無制限アダプタ',
              '無制限処理量',
              '専任サポート',
              'エンタープライズセキュリティ',
              'SLA保証',
              'オンプレミス設置',
            ],
            cta: 'お問い合わせ',
            popular: false,
          },
        ],
        mostPopular: '一番人気',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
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
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {currentContent.subtitle}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {currentContent.plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center px-4 py-1.5 bg-accent text-white text-sm font-semibold rounded-full shadow-lg">
                    <Star size={14} className="mr-1 fill-current" />
                    {currentContent.mostPopular}
                  </span>
                </div>
              )}

              <div className={`h-full rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-primary text-white shadow-xl shadow-primary/20 border-2 border-accent'
                  : 'bg-white shadow-soft border border-gray-200'
              }`}>
                {/* Plan name */}
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-primary'}`}>
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-primary'}`}>
                    {plan.price}
                  </span>
                  <span className={`${plan.popular ? 'text-white/70' : 'text-gray-500'}`}>
                    {plan.period}
                  </span>
                </div>

                {/* Description */}
                <p className={`mb-6 ${plan.popular ? 'text-white/80' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.popular ? 'bg-accent' : 'bg-accent/10'
                      }`}>
                        <Check size={12} className={plan.popular ? 'text-white' : 'text-accent'} />
                      </div>
                      <span className={plan.popular ? 'text-white/90' : 'text-gray-600'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className={`block w-full py-4 text-center font-semibold rounded-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-accent text-white hover:bg-accent-600 shadow-lg'
                      : 'bg-primary text-white hover:bg-primary-dark'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
