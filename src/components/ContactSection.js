import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const ContactSection = ({ language = 'ko' }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    category: 'general',
  });

  const [submitted, setSubmitted] = useState(false);

  const getContent = () => {
    const content = {
      ko: {
        badge: '문의하기',
        title: '제품',
        titleHighlight: '문의',
        subtitle: 'DataSpider Servista에 대해 궁금하신 점이 있으신가요?',
        formTitle: '상담 신청',
        formDesc: '아래 정보를 입력하시면 담당자가 연락드리겠습니다.',
        labels: {
          name: '이름',
          company: '회사명',
          email: '이메일',
          phone: '전화번호',
          category: '문의 유형',
          message: '문의 내용',
          submit: '전송하기',
        },
        placeholders: {
          name: '이름을 입력하세요',
          company: '회사명을 입력하세요',
          email: '이메일을 입력하세요',
          phone: '전화번호를 입력하세요',
          message: '문의 내용을 상세히 입력하세요',
        },
        categories: {
          general: '일반 문의',
          demo: '데모 신청',
          trial: '무료 체험',
          support: '기술 지원',
        },
        submitted: '문의가 완료되었습니다!',
        submittedDesc: '빠른 시간 내에 담당자가 연락드리겠습니다.',
      },
      en: {
        badge: 'Contact',
        title: 'Product',
        titleHighlight: 'Inquiry',
        subtitle: 'Do you have questions about DataSpider Servista?',
        formTitle: 'Consultation Request',
        formDesc: 'Fill in the information below and we\'ll contact you.',
        labels: {
          name: 'Name',
          company: 'Company',
          email: 'Email',
          phone: 'Phone',
          category: 'Inquiry Type',
          message: 'Message',
          submit: 'Send Message',
        },
        placeholders: {
          name: 'Enter your name',
          company: 'Enter your company',
          email: 'Enter your email',
          phone: 'Enter your phone',
          message: 'Describe your inquiry',
        },
        categories: {
          general: 'General Inquiry',
          demo: 'Demo Request',
          trial: 'Free Trial',
          support: 'Technical Support',
        },
        submitted: 'Your inquiry has been submitted!',
        submittedDesc: 'Our team will contact you shortly.',
      },
      ja: {
        badge: 'お問い合わせ',
        title: '製品',
        titleHighlight: 'お問い合わせ',
        subtitle: 'DataSpider Servistaについてご不明な点はございますか？',
        formTitle: '相談申請',
        formDesc: '以下の情報をご入力ください。担当者がご連絡させていただきます。',
        labels: {
          name: 'お名前',
          company: '会社名',
          email: 'メール',
          phone: '電話番号',
          category: '種類',
          message: '内容',
          submit: '送信する',
        },
        placeholders: {
          name: 'お名前を入力',
          company: '会社名を入力',
          email: 'メールを入力',
          phone: '電話番号を入力',
          message: '内容を詳しく入力',
        },
        categories: {
          general: '一般問合せ',
          demo: 'デモ申請',
          trial: '無料体験',
          support: '技術サポート',
        },
        submitted: 'お問い合わせが完了しました！',
        submittedDesc: 'すぐに担当者がご連絡いたします。',
      },
    };
    return content[language] || content.ko;
  };

  const currentContent = getContent();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', company: '', email: '', phone: '', message: '', category: 'general' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: language === 'ko' ? '이메일' : language === 'ja' ? 'メール' : 'Email',
      info: 'sales@dataspider.kr',
      href: 'mailto:sales@dataspider.kr',
    },
    {
      icon: Phone,
      title: language === 'ko' ? '전화' : language === 'ja' ? '電話' : 'Phone',
      info: '+82-2-1234-5678',
      href: 'tel:+821234567890',
    },
    {
      icon: MapPin,
      title: language === 'ko' ? '위치' : language === 'ja' ? '住所' : 'Location',
      info: language === 'ko' ? '서울, 대한민국' : language === 'ja' ? 'ソウル、韓国' : 'Seoul, South Korea',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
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
          <p className="text-gray-600 text-lg">{currentContent.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <motion.a
                  key={index}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <IconComponent size={24} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{info.title}</h4>
                    <p className="text-gray-600">{info.info}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-gray-50 rounded-2xl p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-primary mb-2">{currentContent.formTitle}</h3>
                    <p className="text-gray-600 text-sm">{currentContent.formDesc}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.name} *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-light" placeholder={currentContent.placeholders.name} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.company} *</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange} required className="input-light" placeholder={currentContent.placeholders.company} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.email} *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-light" placeholder={currentContent.placeholders.email} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.phone}</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-light" placeholder={currentContent.placeholders.phone} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.category}</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="input-light">
                      <option value="general">{currentContent.categories.general}</option>
                      <option value="demo">{currentContent.categories.demo}</option>
                      <option value="trial">{currentContent.categories.trial}</option>
                      <option value="support">{currentContent.categories.support}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.labels.message} *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" className="input-light resize-none" placeholder={currentContent.placeholders.message}></textarea>
                  </div>

                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-accent text-white font-semibold rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-600 transition-all duration-300">
                    <span>{currentContent.labels.submit}</span>
                    <Send size={18} />
                  </motion.button>
                </form>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{currentContent.submitted}</h3>
                  <p className="text-gray-600">{currentContent.submittedDesc}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
