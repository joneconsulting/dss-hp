import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Palette, Link, Shield, Zap, Clock } from 'lucide-react';

const FeatureCarousel = ({ language = 'ko' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const getContent = () => {
    const content = {
      ko: {
        title: 'DataSpider Servista의 핵심 강점',
        subtitle: '전문적인 데이터 통합 도구로서의 차별화된 가치',
        features: [
          {
            title: '직관적인 GUI 개발',
            description: '14,000라인의 복잡한 코딩을 단 13개의 아이콘으로 대체합니다. 개발 기간을 최대 75% 단축하고, 누구나 쉽게 데이터 통합을 구현할 수 있습니다.',
            icon: Palette,
            color: 'from-violet-500 to-purple-500',
            highlight: '75% 개발 시간 단축',
          },
          {
            title: '무한한 연결성',
            description: 'SAP, Salesforce, AWS, Excel 등 온프레미스와 클라우드를 가리지 않는 50종 이상의 전용 어댑터를 제공합니다. 어떤 시스템이든 연결하세요.',
            icon: Link,
            color: 'from-primary-500 to-blue-500',
            highlight: '50+ 연동 어댑터',
          },
          {
            title: '검증된 안정성',
            description: 'Global 500 기업 포함, 전 세계 4,700개 이상의 기업이 선택한 글로벌 표준 솔루션입니다. 미션 크리티컬한 환경에서도 안정적으로 운영됩니다.',
            icon: Shield,
            color: 'from-emerald-500 to-teal-500',
            highlight: '4,700+ 기업 도입',
          },
          {
            title: '대용량 데이터 처리',
            description: '병렬 스트리밍 기능으로 수작업 코딩 수준의 고속 처리 성능을 구현합니다. 대용량 데이터도 안정적이고 빠르게 처리합니다.',
            icon: Zap,
            color: 'from-accent-500 to-orange-500',
            highlight: '고속 병렬 처리',
          },
          {
            title: '자동화 & 스케줄링',
            description: '지정한 일정 또는 특정 이벤트 발생 시 데이터 연동 프로세스를 자동으로 실행하고 관리합니다. 완벽한 자동화를 경험하세요.',
            icon: Clock,
            color: 'from-pink-500 to-rose-500',
            highlight: '완전 자동화',
          },
        ],
      },
      en: {
        title: 'Core Strengths of DataSpider Servista',
        subtitle: 'Differentiated value as a professional data integration tool',
        features: [
          {
            title: 'Intuitive GUI Development',
            description: 'Replace 14,000 lines of complex coding with just 13 icons. Reduce development time by up to 75% and enable anyone to implement data integration easily.',
            icon: Palette,
            color: 'from-violet-500 to-purple-500',
            highlight: '75% Time Saved',
          },
          {
            title: 'Unlimited Connectivity',
            description: 'Provide 50+ dedicated adapters for SAP, Salesforce, AWS, Excel and more - supporting both on-premises and cloud. Connect any system.',
            icon: Link,
            color: 'from-primary-500 to-blue-500',
            highlight: '50+ Adapters',
          },
          {
            title: 'Proven Stability',
            description: 'Trusted by over 4,700 companies globally, including Global 500 enterprises. Operates reliably even in mission-critical environments.',
            icon: Shield,
            color: 'from-emerald-500 to-teal-500',
            highlight: '4,700+ Companies',
          },
          {
            title: 'Large-Scale Data Processing',
            description: 'Achieve high-speed processing performance equivalent to manual coding with parallel streaming. Handle large-scale data reliably and quickly.',
            icon: Zap,
            color: 'from-accent-500 to-orange-500',
            highlight: 'High-Speed Processing',
          },
          {
            title: 'Automation & Scheduling',
            description: 'Automatically execute and manage data integration processes at scheduled times or when specific events occur. Experience complete automation.',
            icon: Clock,
            color: 'from-pink-500 to-rose-500',
            highlight: 'Full Automation',
          },
        ],
      },
      ja: {
        title: 'DataSpider Servistaの核心的な強み',
        subtitle: '専門的なデータ統合ツールとしての差別化された価値',
        features: [
          {
            title: '直感的なGUI開発',
            description: '14,000行の複雑なコーディングをわずか13個のアイコンで代替します。開発期間を最大75%短縮し、誰でも簡単にデータ統合を実装できます。',
            icon: Palette,
            color: 'from-violet-500 to-purple-500',
            highlight: '75%開発時間短縮',
          },
          {
            title: '無限な接続性',
            description: 'SAP、Salesforce、AWS、Excelなど、オンプレミスとクラウドを区別しない50種以上の専用アダプタを提供します。どんなシステムでも接続します。',
            icon: Link,
            color: 'from-primary-500 to-blue-500',
            highlight: '50+アダプタ',
          },
          {
            title: '実証済みの安定性',
            description: 'Global 500企業を含む、世界中の4,700社以上の企業が選択したグローバルスタンダードソリューションです。',
            icon: Shield,
            color: 'from-emerald-500 to-teal-500',
            highlight: '4,700+社導入',
          },
          {
            title: '大規模データ処理',
            description: '並列ストリーミング機能により、手作業コーディング水準の高速処理性能を実現します。',
            icon: Zap,
            color: 'from-accent-500 to-orange-500',
            highlight: '高速並列処理',
          },
          {
            title: '自動化とスケジューリング',
            description: '指定した日程または特定のイベント発生時にデータ統合プロセスを自動実行・管理します。',
            icon: Clock,
            color: 'from-pink-500 to-rose-500',
            highlight: '完全自動化',
          },
        ],
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();
  const features = currentContent.features;

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentSlide((prev) => (prev + newDirection + features.length) % features.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = features[currentSlide].icon;

  return (
    <section id="product" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[100px]"></div>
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

        {/* Carousel */}
        <div className="relative">
          {/* Main Content */}
          <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden min-h-[400px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="w-full"
              >
                <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 lg:p-16">
                  {/* Left - Icon & Visual */}
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="relative"
                    >
                      {/* Glow Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${features[currentSlide].color} rounded-full blur-3xl opacity-30`}></div>

                      {/* Icon Container */}
                      <div className={`relative w-48 h-48 md:w-64 md:h-64 rounded-3xl bg-gradient-to-br ${features[currentSlide].color} flex items-center justify-center shadow-2xl`}>
                        <CurrentIcon size={80} className="text-white" />
                      </div>

                      {/* Floating Highlight Badge */}
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -bottom-4 -right-4 px-4 py-2 bg-white rounded-full shadow-lg"
                      >
                        <span className="text-slate-900 font-bold text-sm">
                          {features[currentSlide].highlight}
                        </span>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Right - Content */}
                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col justify-center"
                  >
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                      {features[currentSlide].title}
                    </h3>
                    <p className="text-slate-300 text-lg leading-relaxed mb-8">
                      {features[currentSlide].description}
                    </p>

                    {/* Feature Indicator */}
                    <div className="flex items-center space-x-2 text-slate-400">
                      <span className="text-sm font-medium">
                        {String(currentSlide + 1).padStart(2, '0')}
                      </span>
                      <div className="w-16 h-0.5 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 6, ease: 'linear' }}
                          key={currentSlide}
                          className={`h-full bg-gradient-to-r ${features[currentSlide].color}`}
                        />
                      </div>
                      <span className="text-sm font-medium">
                        {String(features.length).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={() => paginate(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => paginate(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {features.map((feature, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                className={`relative h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-8 bg-gradient-to-r ' + feature.color
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCarousel;
