import { motion } from 'framer-motion';
import { ArrowRight, Play, Database, Shield, Cloud } from 'lucide-react';

const HeroSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        badge: 'No-Code 데이터 통합 플랫폼',
        mainTitle: '강력한 데이터',
        highlight: '통합 솔루션',
        subTitle: '프로그래밍 없이 GUI 조작만으로 다양한 시스템과 데이터를 통합합니다.',
        description: '50종 이상의 어댑터로 엔터프라이즈급 데이터 통합을 구현하세요.',
        demoBtn: '데모 보기',
        proposalBtn: '무료 체험 시작',
        features: [
          { icon: Database, title: '데이터 통합', desc: '모든 데이터 소스 연결' },
          { icon: Shield, title: '보안 강화', desc: '엔터프라이즈급 보안' },
          { icon: Cloud, title: '클라우드 지원', desc: '하이브리드 환경 지원' },
        ],
      },
      en: {
        badge: 'No-Code Data Integration Platform',
        mainTitle: 'Powerful Digital',
        highlight: 'Solutions',
        subTitle: 'Integrate diverse systems and data with just GUI operations, no programming required.',
        description: 'Achieve enterprise-grade integration with 50+ adapters.',
        demoBtn: 'Watch Demo',
        proposalBtn: 'Start Free Trial',
        features: [
          { icon: Database, title: 'Data Integration', desc: 'Connect all data sources' },
          { icon: Shield, title: 'Enhanced Security', desc: 'Enterprise-grade security' },
          { icon: Cloud, title: 'Cloud Support', desc: 'Hybrid environment support' },
        ],
      },
      ja: {
        badge: 'ノーコードデータ統合プラットフォーム',
        mainTitle: '強力なデータ',
        highlight: '統合ソリューション',
        subTitle: 'プログラミング不要でGUI操作だけで多様なシステムとデータを統合します。',
        description: '50種以上のアダプタでエンタープライズ級のデータ統合を実現。',
        demoBtn: 'デモを見る',
        proposalBtn: '無料体験を開始',
        features: [
          { icon: Database, title: 'データ統合', desc: 'すべてのデータソースを接続' },
          { icon: Shield, title: 'セキュリティ強化', desc: 'エンタープライズ級セキュリティ' },
          { icon: Cloud, title: 'クラウドサポート', desc: 'ハイブリッド環境対応' },
        ],
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  // Floating data elements for background animation
  const floatingData = [
    // Row 1 - Top area
    { text: '{ "data": true }', left: '5%', top: '8%', duration: 25 },
    { text: 'SELECT * FROM users', left: '25%', top: '5%', duration: 30 },
    { text: 'fetch(url)', left: '45%', top: '10%', duration: 26 },
    { text: '0xA7F2B9C4', left: '65%', top: '6%', duration: 35 },
    { text: '<xml version="1.0"/>', left: '85%', top: '12%', duration: 28 },
    // Row 2
    { text: 'API.connect()', left: '8%', top: '22%', duration: 22 },
    { text: '{ id: 1024, type: "sync" }', left: '30%', top: '18%', duration: 32 },
    { text: 'async/await', left: '52%', top: '24%', duration: 24 },
    { text: 'INSERT INTO table', left: '75%', top: '20%', duration: 27 },
    // Row 3
    { text: 'db.query("SELECT")', left: '3%', top: '35%', duration: 28 },
    { text: 'Cloud.sync()', left: '22%', top: '32%', duration: 33 },
    { text: '{ status: 200 }', left: '42%', top: '38%', duration: 30 },
    { text: 'REST API v2', left: '62%', top: '34%', duration: 25 },
    { text: 'JSON.parse()', left: '82%', top: '36%', duration: 29 },
    // Row 4
    { text: 'Promise.all()', left: '10%', top: '48%', duration: 31 },
    { text: 'WHERE id = ?', left: '28%', top: '52%', duration: 27 },
    { text: 'OAuth2.token', left: '48%', top: '46%', duration: 34 },
    { text: '<data encoding="utf-8">', left: '68%', top: '50%', duration: 26 },
    { text: 'WebSocket.open()', left: '88%', top: '48%', duration: 30 },
    // Row 5
    { text: 'JOIN customers ON', left: '6%', top: '62%', duration: 29 },
    { text: '{ encrypted: true }', left: '24%', top: '58%', duration: 32 },
    { text: 'GraphQL query', left: '44%', top: '64%', duration: 28 },
    { text: 'middleware()', left: '64%', top: '60%', duration: 25 },
    { text: 'batch.process()', left: '84%', top: '66%', duration: 33 },
    // Row 6
    { text: 'ETL pipeline', left: '12%', top: '75%', duration: 27 },
    { text: 'cache.get(key)', left: '32%', top: '72%', duration: 31 },
    { text: '{ records: 4700 }', left: '52%', top: '78%', duration: 29 },
    { text: 'schema.validate()', left: '72%', top: '74%', duration: 26 },
    // Row 7 - Bottom area
    { text: 'stream.pipe()', left: '4%', top: '88%', duration: 30 },
    { text: 'UPDATE SET', left: '20%', top: '85%', duration: 28 },
    { text: 'transform(data)', left: '38%', top: '90%', duration: 32 },
    { text: '{ success: true }', left: '58%', top: '86%', duration: 25 },
    { text: 'integrate()', left: '78%', top: '92%', duration: 34 },
    { text: 'sync.complete()', left: '92%', top: '88%', duration: 27 },
  ];

  return (
    <section className="relative h-[850px] pt-20 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/80"></div>

        {/* Animated blurred color orbs */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 right-20 w-[500px] h-[500px] bg-accent/40 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -20, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-primary-dark/60 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -20, 40, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-white/10 rounded-full blur-[60px]"
        />

        {/* Floating geometric shapes - individual elements */}
        <motion.div
          animate={{ x: [0, 20, -10, 0], y: [0, -25, 15, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[30%] left-[5%] w-20 h-20 bg-white/5 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{ x: [0, -15, 25, 0], y: [0, 20, -30, 0], rotate: [0, -180, -360] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[20%] right-[10%] w-28 h-28 bg-accent/10 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 25, 0], rotate: [0, 90, 180] }}
          transition={{ duration: 38, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-[25%] right-[20%] w-16 h-16 bg-white/5 rounded-lg backdrop-blur-sm"
        />
        <motion.div
          animate={{ x: [0, -25, 15, 0], y: [0, 30, -20, 0] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[15%] left-[15%] w-24 h-24 bg-primary-dark/20 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{ x: [0, 15, -25, 0], y: [0, -15, 20, 0], rotate: [0, 45, 90] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute top-[40%] left-[55%] w-12 h-12 bg-accent/5 rounded-lg backdrop-blur-sm"
        />

        {/* Floating data text elements */}
        {floatingData.map((data, index) => (
          <motion.div
            key={index}
            animate={{
              x: [0, 40, -30, 20, 0],
              y: [0, -30, 20, -40, 0],
              opacity: [0.15, 0.25, 0.1, 0.2, 0.15],
            }}
            transition={{
              duration: data.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.5,
            }}
            className="absolute text-white/20 font-mono text-sm select-none pointer-events-none"
            style={{ left: data.left, top: data.top }}
          >
            {data.text}
          </motion.div>
        ))}

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                {currentContent.badge}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-white">{currentContent.mainTitle}</span>
              <br />
              <span className="text-accent-200">{currentContent.highlight}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/90 max-w-xl mb-4 mx-auto lg:mx-0"
            >
              {currentContent.subTitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base text-white/70 max-w-lg mb-8 mx-auto lg:mx-0"
            >
              {currentContent.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-semibold rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-600 transition-all duration-300"
              >
                <span>{currentContent.proposalBtn}</span>
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#product"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/30 hover:bg-white/20 transition-all duration-300"
              >
                <Play size={18} className="mr-2" />
                <span>{currentContent.demoBtn}</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Illustration/Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Main visual card */}
              <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <div className="space-y-6">
                  {/* Simulated dashboard elements */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                      <Database size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-white/30 rounded-full w-3/4 mb-2"></div>
                      <div className="h-2 bg-white/20 rounded-full w-1/2"></div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Shield size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-white/30 rounded-full w-2/3 mb-2"></div>
                      <div className="h-2 bg-white/20 rounded-full w-3/4"></div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Cloud size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-white/30 rounded-full w-4/5 mb-2"></div>
                      <div className="h-2 bg-white/20 rounded-full w-1/3"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-20 h-20 bg-accent rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span className="text-white font-bold text-2xl">50+</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-4 py-2 bg-white rounded-xl shadow-lg"
              >
                <span className="text-primary font-semibold text-sm">Enterprise Ready</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16"
        >
          <div className="grid md:grid-cols-3 gap-6">
            {currentContent.features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                      <IconComponent size={28} className="text-accent group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-primary mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom wave shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
