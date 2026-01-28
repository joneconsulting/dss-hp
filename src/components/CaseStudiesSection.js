import { motion } from 'framer-motion';
import { Factory, ShoppingCart, Ship, FileSpreadsheet, Database, RefreshCw } from 'lucide-react';

const CaseStudiesSection = ({ language = 'ko' }) => {
  const getContent = () => {
    const content = {
      ko: {
        badge: '성공 사례',
        title: '20년 이상의',
        titleHighlight: 'IT 솔루션 경험',
        subtitle: '다양한 산업 분야에서 검증된 데이터 통합 솔루션',
        cases: [
          {
            title: '제조업 SCM 시스템 연동',
            description: '공급망 관리 시스템에서 발주, 입고, 생산 데이터를 실시간으로 수집',
            benefit: '가시성 40% 향상',
            icon: Factory,
          },
          {
            title: '소매 업체 매출 데이터 통합',
            description: '다중 채널 매출 데이터를 통합 데이터 웨어하우스로 수집',
            benefit: '분석 시간 70% 단축',
            icon: ShoppingCart,
          },
          {
            title: '해양 조선 데이터 시스템',
            description: '해양 조선 기업의 복잡한 생산 데이터를 실시간으로 통합 관리',
            benefit: '운영 효율성 35% 증가',
            icon: Ship,
          },
          {
            title: 'Excel 보고서 자동화',
            description: 'ERP 데이터 조회에서 Excel 템플릿 입력, 보고서 생성까지 자동화',
            benefit: '수작업 80% 감소',
            icon: FileSpreadsheet,
          },
          {
            title: 'DB 마이그레이션',
            description: 'Oracle DB에서 PostgreSQL로 데이터 추출, 정제, 변환 및 적재',
            benefit: '마이그레이션 60% 단축',
            icon: Database,
          },
          {
            title: '클라우드 CRM-ERP 연동',
            description: 'Salesforce 고객 데이터와 ERP 데이터베이스를 실시간 동기화',
            benefit: '의사결정 가속화',
            icon: RefreshCw,
          },
        ],
        stats: [
          { number: '4,700+', label: '글로벌 고객사' },
          { number: '75%', label: '개발 시간 단축' },
          { number: '50+', label: '연동 어댑터' },
          { number: '99.9%', label: '가동률' },
        ],
      },
      en: {
        badge: 'Case Studies',
        title: '20+ Years of Delivering',
        titleHighlight: 'IT Solutions',
        subtitle: 'Proven data integration solutions across various industries',
        cases: [
          {
            title: 'Manufacturing SCM Integration',
            description: 'Collect purchase orders, receiving, and production data in real-time',
            benefit: '40% visibility improvement',
            icon: Factory,
          },
          {
            title: 'Retail Sales Data Aggregation',
            description: 'Aggregate multi-channel sales data into integrated data warehouse',
            benefit: '70% faster analysis',
            icon: ShoppingCart,
          },
          {
            title: 'Marine Shipbuilding Integration',
            description: 'Integrate complex production data in real-time for marine shipbuilding',
            benefit: '35% efficiency increase',
            icon: Ship,
          },
          {
            title: 'Excel Report Automation',
            description: 'Complete automation from ERP data query to Excel report generation',
            benefit: '80% manual work reduction',
            icon: FileSpreadsheet,
          },
          {
            title: 'Database Migration',
            description: 'Seamlessly handle data extraction, cleansing from Oracle to PostgreSQL',
            benefit: '60% faster migration',
            icon: Database,
          },
          {
            title: 'Cloud CRM-ERP Integration',
            description: 'Synchronize Salesforce customer data with ERP database in real-time',
            benefit: 'Accelerated decisions',
            icon: RefreshCw,
          },
        ],
        stats: [
          { number: '4,700+', label: 'Global Customers' },
          { number: '75%', label: 'Dev Time Saved' },
          { number: '50+', label: 'Adapters' },
          { number: '99.9%', label: 'Uptime' },
        ],
      },
      ja: {
        badge: '導入事例',
        title: '20年以上の',
        titleHighlight: 'ITソリューション経験',
        subtitle: '様々な産業分野で検証されたデータ統合ソリューション',
        cases: [
          {
            title: '製造業SCMシステム連携',
            description: 'サプライチェーン管理システムから発注、入庫、生産データをリアルタイムで収集',
            benefit: '可視性40%向上',
            icon: Factory,
          },
          {
            title: '小売業売上データ統合',
            description: 'マルチチャネル売上データを統合データウェアハウスに収集',
            benefit: '分析時間70%短縮',
            icon: ShoppingCart,
          },
          {
            title: '海洋造船データシステム',
            description: '海洋造船企業の複雑な生産データをリアルタイムで統合管理',
            benefit: '運営効率35%向上',
            icon: Ship,
          },
          {
            title: 'Excelレポート自動化',
            description: 'ERPデータ照会からExcelテンプレート入力、レポート生成まで自動化',
            benefit: '手作業80%削減',
            icon: FileSpreadsheet,
          },
          {
            title: 'データベースマイグレーション',
            description: 'OracleからPostgreSQLへのデータ抽出、クレンジング、変換、投入',
            benefit: 'マイグレーション60%短縮',
            icon: Database,
          },
          {
            title: 'クラウドCRM-ERP連携',
            description: 'Salesforce顧客データとERPデータベースをリアルタイムで同期',
            benefit: '意思決定を加速',
            icon: RefreshCw,
          },
        ],
        stats: [
          { number: '4,700+', label: 'グローバル顧客' },
          { number: '75%', label: '開発時間短縮' },
          { number: '50+', label: 'アダプタ' },
          { number: '99.9%', label: '稼働率' },
        ],
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section id="cases" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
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

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {currentContent.cases.map((caseItem, index) => {
            const IconComponent = caseItem.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-card-hover hover:border-accent/20 transition-all duration-300">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <IconComponent size={28} className="text-accent group-hover:text-white transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-primary mb-2">
                    {caseItem.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {caseItem.description}
                  </p>

                  {/* Benefit Badge */}
                  <span className="inline-flex items-center px-3 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                    {caseItem.benefit}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-gray-100"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {currentContent.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
