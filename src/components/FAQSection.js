import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQSection = ({ language = 'ko' }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const getContent = () => {
    const content = {
      ko: {
        badge: 'FAQ',
        title: '자주 묻는',
        titleHighlight: '질문',
        faqs: [
          {
            question: 'DataSpider Servista는 어떤 솔루션인가요?',
            answer: 'DataSpider Servista는 코딩 없이 GUI 기반으로 다양한 시스템과 데이터를 연동할 수 있는 No-Code 데이터 통합 플랫폼입니다. 50종 이상의 어댑터를 제공하여 ERP, CRM, 클라우드 서비스 등 다양한 시스템을 쉽게 연결할 수 있습니다.',
          },
          {
            question: '도입에 필요한 시간은 얼마나 걸리나요?',
            answer: '기본적인 설치와 구성은 1-2일 내에 완료됩니다. 복잡한 연동 프로젝트의 경우에도 기존 코딩 방식 대비 75% 이상 개발 시간을 단축할 수 있습니다.',
          },
          {
            question: '기술 지원은 어떻게 받을 수 있나요?',
            answer: '이메일, 전화, 원격 지원 등 다양한 채널을 통해 기술 지원을 제공합니다. Enterprise 플랜의 경우 전담 기술 지원 담당자가 배정됩니다.',
          },
          {
            question: '보안은 어떻게 보장되나요?',
            answer: '엔터프라이즈급 보안 기능을 제공합니다. 데이터 암호화, 접근 제어, 감사 로그 등 다양한 보안 기능을 통해 데이터를 안전하게 보호합니다.',
          },
          {
            question: '무료 체험이 가능한가요?',
            answer: '네, 무료 체험 버전을 제공합니다. 문의 양식을 통해 신청하시면 담당자가 체험 환경을 안내해 드립니다.',
          },
        ],
      },
      en: {
        badge: 'FAQ',
        title: 'Frequently asked',
        titleHighlight: 'questions',
        faqs: [
          {
            question: 'What is DataSpider Servista?',
            answer: 'DataSpider Servista is a No-Code data integration platform that allows you to connect various systems and data through a GUI-based interface without coding. It provides 50+ adapters to easily connect ERP, CRM, cloud services, and more.',
          },
          {
            question: 'How long does implementation take?',
            answer: 'Basic installation and configuration can be completed within 1-2 days. Even for complex integration projects, development time can be reduced by more than 75% compared to traditional coding methods.',
          },
          {
            question: 'How can I get technical support?',
            answer: 'We provide technical support through various channels including email, phone, and remote support. Enterprise plan customers are assigned a dedicated technical support representative.',
          },
          {
            question: 'How is security ensured?',
            answer: 'We provide enterprise-grade security features including data encryption, access control, and audit logs to protect your data safely.',
          },
          {
            question: 'Is a free trial available?',
            answer: 'Yes, we offer a free trial version. Please submit an inquiry through our contact form and a representative will guide you through the trial environment.',
          },
        ],
      },
      ja: {
        badge: 'FAQ',
        title: 'よくある',
        titleHighlight: 'ご質問',
        faqs: [
          {
            question: 'DataSpider Servistaはどのようなソリューションですか？',
            answer: 'DataSpider Servistaは、コーディングなしでGUIベースで様々なシステムとデータを連携できるノーコードデータ統合プラットフォームです。50種以上のアダプタを提供し、ERP、CRM、クラウドサービスなど様々なシステムを簡単に接続できます。',
          },
          {
            question: '導入にかかる時間はどのくらいですか？',
            answer: '基本的なインストールと設定は1〜2日以内に完了します。複雑な連携プロジェクトでも、従来のコーディング方式と比較して75%以上開発時間を短縮できます。',
          },
          {
            question: '技術サポートはどのように受けられますか？',
            answer: 'メール、電話、リモートサポートなど様々なチャネルを通じて技術サポートを提供しています。Enterpriseプランの場合、専任の技術サポート担当者が割り当てられます。',
          },
          {
            question: 'セキュリティはどのように保証されますか？',
            answer: 'エンタープライズ級のセキュリティ機能を提供しています。データ暗号化、アクセス制御、監査ログなど様々なセキュリティ機能でデータを安全に保護します。',
          },
          {
            question: '無料体験は可能ですか？',
            answer: 'はい、無料体験版を提供しています。お問い合わせフォームからお申し込みいただければ、担当者が体験環境をご案内いたします。',
          },
        ],
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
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

        {/* FAQ Items */}
        <div className="space-y-4">
          {currentContent.faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <HelpCircle size={20} className="text-accent" />
                  </div>
                  <span className="font-semibold text-primary">{faq.question}</span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-gray-500" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-20 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
