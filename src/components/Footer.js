import { motion } from 'framer-motion';
import { Heart, ExternalLink, Linkedin, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = ({ language = 'ko' }) => {
  const currentYear = new Date().getFullYear();

  const getContent = () => {
    const content = {
      ko: {
        product: '제품',
        support: '지원',
        company: '회사',
        policy: '정책',
        features: '기능',
        pricing: '가격 안내',
        demo: '데모 신청',
        docs: '문서 & 매뉴얼',
        techSupport: '기술 지원',
        faq: 'FAQ',
        about: '회사 소개',
        careers: '채용 정보',
        news: '뉴스',
        privacy: '개인정보처리방침',
        terms: '서비스 약관',
        cookies: '쿠키 정책',
        rights: '모든 권리 보유',
        madeWith: '만들어진',
        tagline: '노코드로 완성하는 데이터 통합의 혁신',
      },
      en: {
        product: 'Product',
        support: 'Support',
        company: 'Company',
        policy: 'Policy',
        features: 'Features',
        pricing: 'Pricing',
        demo: 'Request Demo',
        docs: 'Documentation',
        techSupport: 'Technical Support',
        faq: 'FAQ',
        about: 'About Us',
        careers: 'Careers',
        news: 'News',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        cookies: 'Cookie Policy',
        rights: 'All Rights Reserved',
        madeWith: 'Made with',
        tagline: 'Innovation in data integration with no-code',
      },
      ja: {
        product: '製品',
        support: 'サポート',
        company: '企業',
        policy: 'ポリシー',
        features: '機能',
        pricing: '価格',
        demo: 'デモ申請',
        docs: 'ドキュメント',
        techSupport: '技術サポート',
        faq: 'よくあるご質問',
        about: '企業について',
        careers: '採用',
        news: 'ニュース',
        privacy: 'プライバシーポリシー',
        terms: 'サービス利用規約',
        cookies: 'クッキーポリシー',
        rights: 'すべての権利を保有',
        madeWith: 'つくられた',
        tagline: 'ノーコードで実現するデータ統合の革新',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  const footerLinks = [
    {
      title: currentContent.product,
      links: [
        { label: currentContent.features, href: '#features' },
        { label: currentContent.pricing, href: '#pricing' },
        { label: currentContent.demo, href: '#contact' },
      ],
    },
    {
      title: currentContent.support,
      links: [
        { label: currentContent.docs, href: '#', external: true },
        { label: currentContent.techSupport, href: '#', external: true },
        { label: currentContent.faq, href: '#' },
      ],
    },
    {
      title: currentContent.company,
      links: [
        { label: currentContent.about, href: '#about' },
        { label: currentContent.careers, href: '#' },
        { label: currentContent.news, href: '#' },
      ],
    },
    {
      title: currentContent.policy,
      links: [
        { label: currentContent.privacy, href: '#' },
        { label: currentContent.terms, href: '#' },
        { label: currentContent.cookies, href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-600' },
    { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-sky-500' },
    { icon: Facebook, label: 'Facebook', href: '#', color: 'hover:text-blue-700' },
    { icon: Youtube, label: 'YouTube', href: '#', color: 'hover:text-red-600' },
  ];

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-8 mb-12 pb-12 border-b border-white/10">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">DS</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white">DataSpider</span>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              {currentContent.tagline}
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 transition-all duration-300 ${social.color} hover:bg-white/20`}
                    title={social.label}
                  >
                    <IconComponent size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="group text-white/70 hover:text-accent transition-colors text-sm flex items-center space-x-1"
                    >
                      <span>{link.label}</span>
                      {link.external && (
                        <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-white/50 text-sm mb-4 md:mb-0">
            {currentYear} DataSpider Servista. {currentContent.rights}.
          </p>

          <div className="flex items-center space-x-1 text-white/50 text-sm">
            <span>{currentContent.madeWith}</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              <Heart size={16} className="text-red-500 fill-red-500" />
            </motion.div>
            <span>for data integration excellence</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
