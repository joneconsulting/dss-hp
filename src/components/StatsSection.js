import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Building2, Award, HeartHandshake } from 'lucide-react';

const StatsSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        title: '신뢰할 수 있는 실적',
        subtitle: '글로벌 기업들이 선택한 데이터 통합의 표준',
        stats: [
          {
            number: '4,782+',
            label: '기업 도입 실적',
            description: '전 세계 기업들이 신뢰하는 솔루션',
            Icon: Building2,
            color: 'from-primary-500 to-primary-400',
          },
          {
            number: '111',
            label: 'Fortune Global 500',
            description: '글로벌 500대 기업 도입',
            Icon: Award,
            color: 'from-accent-500 to-accent-400',
          },
          {
            number: '94.6%',
            label: '1차 문의 해결률',
            description: '전문적인 기술 지원 서비스',
            Icon: HeartHandshake,
            color: 'from-emerald-500 to-emerald-400',
          },
          {
            number: '75%',
            label: '개발 기간 단축',
            description: '압도적인 생산성 향상',
            Icon: TrendingUp,
            color: 'from-violet-500 to-violet-400',
          },
        ],
      },
      en: {
        title: 'Proven Track Record',
        subtitle: 'The standard for data integration chosen by global enterprises',
        stats: [
          {
            number: '4,782+',
            label: 'Enterprise Customers',
            description: 'Trusted by companies worldwide',
            Icon: Building2,
            color: 'from-primary-500 to-primary-400',
          },
          {
            number: '111',
            label: 'Fortune Global 500',
            description: 'Top global companies adoption',
            Icon: Award,
            color: 'from-accent-500 to-accent-400',
          },
          {
            number: '94.6%',
            label: 'First Contact Resolution',
            description: 'Professional technical support',
            Icon: HeartHandshake,
            color: 'from-emerald-500 to-emerald-400',
          },
          {
            number: '75%',
            label: 'Development Time Saved',
            description: 'Overwhelming productivity gains',
            Icon: TrendingUp,
            color: 'from-violet-500 to-violet-400',
          },
        ],
      },
      ja: {
        title: '実証された実績',
        subtitle: 'グローバル企業が選んだデータ統合の標準',
        stats: [
          {
            number: '4,782+',
            label: '企業導入実績',
            description: '世界中の企業に信頼されるソリューション',
            Icon: Building2,
            color: 'from-primary-500 to-primary-400',
          },
          {
            number: '111',
            label: 'Fortune Global 500',
            description: 'グローバル500大企業が導入',
            Icon: Award,
            color: 'from-accent-500 to-accent-400',
          },
          {
            number: '94.6%',
            label: '初回問い合わせ解決率',
            description: '専門的な技術サポートサービス',
            Icon: HeartHandshake,
            color: 'from-emerald-500 to-emerald-400',
          },
          {
            number: '75%',
            label: '開発期間短縮',
            description: '圧倒的な生産性向上',
            Icon: TrendingUp,
            color: 'from-violet-500 to-violet-400',
          },
        ],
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
        staggerChildren: 0.15,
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
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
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
            {currentContent.subtitle}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {currentContent.stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <stat.Icon size={24} className="text-white" />
                </div>

                {/* Number */}
                <div className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${stat.color} mb-2`}>
                  {stat.number}
                </div>

                {/* Label */}
                <h3 className="text-white font-semibold text-lg mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
