import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Link2, Shield, ArrowRight } from 'lucide-react';

const CoreValueSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        title: '핵심 가치',
        description: '데이터 연동의 새로운 표준을 정의합니다',
        values: [
          {
            title: '압도적인 생산성',
            subtitle: 'Speed',
            metrics: '14,000라인의 복잡한 코딩을 단 13개의 아이콘으로 대체',
            benefit: '개발 기간을 최대 75% 단축합니다',
            icon: Zap,
            color: 'from-accent-500 to-orange-600',
            stat: '75%',
            statLabel: '개발 시간 단축',
          },
          {
            title: '무한한 연결성',
            subtitle: 'Connectivity',
            metrics: 'SAP, Salesforce, AWS, Excel 등 온프레미스와 클라우드를 가리지 않는',
            benefit: '50종 이상의 전용 어댑터 제공',
            icon: Link2,
            color: 'from-primary-500 to-blue-600',
            stat: '50+',
            statLabel: '연동 어댑터',
          },
          {
            title: '검증된 안정성',
            subtitle: 'Reliability',
            metrics: 'Global 500 기업을 포함, 전 세계',
            benefit: '4,700개 이상의 기업이 선택한 글로벌 표준 솔루션',
            icon: Shield,
            color: 'from-emerald-500 to-teal-600',
            stat: '4,700+',
            statLabel: '글로벌 고객사',
          },
        ],
        cta: '자세한 정보 보기',
        ctaDescription: 'GUI의 사용 편의성을 유지하면서도 Java 개발과 동등한 수준의 성능을 제공합니다.',
        ctaHighlight: '개발 비용을 1/4 수준으로 단축',
      },
      en: {
        title: 'Core Values',
        description: 'Defining new standards in data integration',
        values: [
          {
            title: 'Overwhelming Productivity',
            subtitle: 'Speed',
            metrics: 'Replace 14,000 lines of complex coding with just 13 icons',
            benefit: 'Reduce development time by up to 75%',
            icon: Zap,
            color: 'from-accent-500 to-orange-600',
            stat: '75%',
            statLabel: 'Time Saved',
          },
          {
            title: 'Unlimited Connectivity',
            subtitle: 'Connectivity',
            metrics: 'Support for SAP, Salesforce, AWS, Excel and more across on-premises and cloud',
            benefit: '50+ dedicated adapters provided',
            icon: Link2,
            color: 'from-primary-500 to-blue-600',
            stat: '50+',
            statLabel: 'Adapters',
          },
          {
            title: 'Proven Reliability',
            subtitle: 'Reliability',
            metrics: 'Trusted by Global 500 companies and',
            benefit: '4,700+ companies worldwide - the global standard solution',
            icon: Shield,
            color: 'from-emerald-500 to-teal-600',
            stat: '4,700+',
            statLabel: 'Customers',
          },
        ],
        cta: 'Learn More',
        ctaDescription: 'Provides Java-level performance while maintaining GUI ease of use.',
        ctaHighlight: 'Reduce development costs to 1/4',
      },
      ja: {
        title: 'コア価値',
        description: 'データ統合の新しい標準を定義します',
        values: [
          {
            title: '圧倒的な生産性',
            subtitle: '速度',
            metrics: '14,000行の複雑なコーディングをわずか13個のアイコンで代替',
            benefit: '開発期間を最大75%短縮します',
            icon: Zap,
            color: 'from-accent-500 to-orange-600',
            stat: '75%',
            statLabel: '時間短縮',
          },
          {
            title: '無限な接続性',
            subtitle: '接続性',
            metrics: 'SAP、Salesforce、AWS、Excelなどオンプレミスとクラウドを区別しない',
            benefit: '50種以上の専用アダプタを提供',
            icon: Link2,
            color: 'from-primary-500 to-blue-600',
            stat: '50+',
            statLabel: 'アダプタ',
          },
          {
            title: '実証済みの信頼性',
            subtitle: '信頼性',
            metrics: 'Global 500企業を含む世界中の',
            benefit: '4,700社以上が選択したグローバルスタンダードソリューション',
            icon: Shield,
            color: 'from-emerald-500 to-teal-600',
            stat: '4,700+',
            statLabel: '顧客',
          },
        ],
        cta: '詳細を見る',
        ctaDescription: 'GUIの使いやすさを維持しながらJava開発と同等の性能を提供します。',
        ctaHighlight: '開発コストを1/4に削減',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {currentContent.title}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {currentContent.description}
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {currentContent.values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="relative h-full p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent size={28} className="text-white" />
                    </div>

                    {/* Stat Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4">
                      <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${value.color}`}>
                        {value.stat}
                      </span>
                      <span className="text-slate-400 text-xs ml-2">
                        {value.statLabel}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {value.title}
                    </h3>
                    <p className="text-slate-400 text-sm font-medium mb-4">
                      {value.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-slate-400 mb-3 leading-relaxed">
                      {value.metrics}
                    </p>
                    <p className="text-slate-300 font-semibold">
                      {value.benefit}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
            <p className="text-slate-300 text-lg mb-6">
              {currentContent.ctaDescription}{' '}
              <span className="font-bold text-primary-400">{currentContent.ctaHighlight}</span>
              {language === 'ko' ? '한 실적이 다수 있습니다.' : language === 'ja' ? 'の実績が多数あります。' : ' with proven track record.'}
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300"
            >
              <span>{currentContent.cta}</span>
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreValueSection;
