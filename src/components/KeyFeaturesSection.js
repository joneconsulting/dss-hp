import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Server, Timer, CheckCircle, ArrowRight } from 'lucide-react';

const KeyFeaturesSection = ({ language = 'ko' }) => {
  const [activeTab, setActiveTab] = useState('studio');

  const getContent = () => {
    const content = {
      ko: {
        badge: '주요 기능',
        title: '모든 IT 문제를',
        titleHighlight: '해결하는 방법',
        features: {
          studio: {
            title: 'Studio',
            subtitle: '개발',
            description: '드래그 앤 드롭으로 설계하는 직관적인 연동 프로세스. 코드 없이도 복잡한 데이터 통합을 쉽게 구현합니다.',
            details: [
              '시각적인 프로세스 디자이너',
              '코드 작성 불필요',
              '실시간 테스트 및 디버깅',
              'HTML 사양서 자동 생성',
            ],
            icon: Layers,
          },
          server: {
            title: 'Server',
            subtitle: '운영',
            description: '대용량 데이터를 고속으로 처리하는 병렬 스트리밍 엔진. 엔터프라이즈급 안정성을 제공합니다.',
            details: [
              '병렬 스트리밍 처리',
              '고속 성능 (수작업 코딩 수준)',
              '메모리 최적화',
              '안정적인 배치 처리',
            ],
            icon: Server,
          },
          trigger: {
            title: 'Trigger',
            subtitle: '자동화',
            description: '스케줄, 파일 감지, DB 변경 등 다양한 조건에 따른 자동 연동으로 완벽한 자동화를 실현합니다.',
            details: [
              '시간 기반 스케줄링',
              '파일 감시 트리거',
              'DB 변경 감지',
              '이벤트 기반 실행',
            ],
            icon: Timer,
          },
        },
        adaptersTitle: '50종 이상의 연동 어댑터',
        adaptersSubtitle: '클라우드, 온프레미스, SaaS 등 모든 시스템과 연결',
        viewMore: '더 많은 어댑터 보기',
      },
      en: {
        badge: 'Features',
        title: 'How we can resolve',
        titleHighlight: 'every IT problem',
        features: {
          studio: {
            title: 'Studio',
            subtitle: 'Development',
            description: 'Intuitive integration process designed with drag-and-drop. Easily implement complex data integration without code.',
            details: [
              'Visual process designer',
              'No coding required',
              'Real-time testing and debugging',
              'Auto-generated HTML specification',
            ],
            icon: Layers,
          },
          server: {
            title: 'Server',
            subtitle: 'Operations',
            description: 'Parallel streaming engine for high-speed large-scale data processing. Provides enterprise-grade stability.',
            details: [
              'Parallel streaming processing',
              'High performance (manual coding level)',
              'Memory optimization',
              'Stable batch processing',
            ],
            icon: Server,
          },
          trigger: {
            title: 'Trigger',
            subtitle: 'Automation',
            description: 'Automatic integration based on various conditions like schedules and file detection for complete automation.',
            details: [
              'Time-based scheduling',
              'File monitoring triggers',
              'Database change detection',
              'Event-based execution',
            ],
            icon: Timer,
          },
        },
        adaptersTitle: '50+ Integration Adapters',
        adaptersSubtitle: 'Connect with cloud, on-premises, SaaS, and all systems',
        viewMore: 'View More Adapters',
      },
      ja: {
        badge: '主な機能',
        title: 'すべてのIT問題を',
        titleHighlight: '解決する方法',
        features: {
          studio: {
            title: 'Studio',
            subtitle: '開発',
            description: 'ドラッグ・アンド・ドロップで設計する直感的な統合プロセス。コードなしで複雑なデータ統合を簡単に実装。',
            details: [
              'ビジュアルプロセスデザイナー',
              'コーディング不要',
              'リアルタイムテストとデバッグ',
              'HTML仕様書自動生成',
            ],
            icon: Layers,
          },
          server: {
            title: 'Server',
            subtitle: '運用',
            description: '大規模データを高速処理する並列ストリーミングエンジン。エンタープライズ級の安定性を提供。',
            details: [
              '並列ストリーミング処理',
              '高速性能（手作業コーディング水準）',
              'メモリ最適化',
              '安定したバッチ処理',
            ],
            icon: Server,
          },
          trigger: {
            title: 'Trigger',
            subtitle: '自動化',
            description: 'スケジュール、ファイル検出、DB変更など様々な条件での自動統合で完璧な自動化を実現。',
            details: [
              '時間ベースのスケジューリング',
              'ファイル監視トリガー',
              'データベース変更検出',
              'イベントベースの実行',
            ],
            icon: Timer,
          },
        },
        adaptersTitle: '50種以上の連携アダプタ',
        adaptersSubtitle: 'クラウド、オンプレミス、SaaSなど全てのシステムと接続',
        viewMore: 'その他のアダプタを見る',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();
  const features = currentContent.features;

  const adapters = [
    { name: 'SAP', color: 'bg-blue-100 text-blue-700' },
    { name: 'Salesforce', color: 'bg-sky-100 text-sky-700' },
    { name: 'AWS', color: 'bg-orange-100 text-orange-700' },
    { name: 'Azure', color: 'bg-blue-100 text-blue-700' },
    { name: 'Oracle', color: 'bg-red-100 text-red-700' },
    { name: 'SQL Server', color: 'bg-gray-100 text-gray-700' },
    { name: 'MySQL', color: 'bg-blue-100 text-blue-700' },
    { name: 'PostgreSQL', color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Kintone', color: 'bg-green-100 text-green-700' },
    { name: 'Excel', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Slack', color: 'bg-purple-100 text-purple-700' },
    { name: 'ServiceNow', color: 'bg-teal-100 text-teal-700' },
  ];

  const currentFeature = features[activeTab];
  const CurrentIcon = currentFeature.icon;

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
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

        {/* Feature Tabs */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {Object.entries(features).map(([key, feature]) => {
              const FeatureIcon = feature.icon;
              const isActive = activeTab === key;
              return (
                <motion.button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-accent text-white shadow-lg shadow-accent/30'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FeatureIcon size={22} />
                  <span>{feature.title}</span>
                  <span className="text-sm opacity-80">({feature.subtitle})</span>
                </motion.button>
              );
            })}
          </div>

          {/* Feature Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-200"
            >
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* Left - Visual */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-center justify-center"
                >
                  <div className="relative">
                    <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl bg-gradient-to-br from-accent to-accent-400 flex items-center justify-center shadow-lg shadow-accent/30">
                      <CurrentIcon size={80} className="text-white" />
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/10 rounded-xl"></div>
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-accent/20 rounded-full"></div>
                  </div>
                </motion.div>

                {/* Right - Content */}
                <motion.div
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col justify-center space-y-6"
                >
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {currentFeature.title}
                      <span className="text-gray-500 text-xl ml-2">
                        ({currentFeature.subtitle})
                      </span>
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {currentFeature.description}
                    </p>
                  </div>

                  <ul className="space-y-4">
                    {currentFeature.details.map((detail, index) => (
                      <motion.li
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <CheckCircle size={14} className="text-accent" />
                        </div>
                        <span className="text-gray-700 font-medium">{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Adapters Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              {currentContent.adaptersTitle}
            </h3>
            <p className="text-gray-600">
              {currentContent.adaptersSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {adapters.map((adapter, index) => (
              <motion.div
                key={adapter.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="group"
              >
                <div className={`p-4 rounded-xl ${adapter.color} text-center font-semibold transition-all duration-300 hover:shadow-md`}>
                  {adapter.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* More adapters link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 text-accent hover:text-accent-600 font-medium transition-colors"
            >
              <span>{currentContent.viewMore}</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default KeyFeaturesSection;
