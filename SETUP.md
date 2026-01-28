# DataSpider Servista 웹사이트 - 설정 및 실행 가이드

## 🚀 빠른 시작 가이드

### 1단계: 환경 설정

```bash
# 프로젝트 폴더로 이동
cd /Users/edowon/Desktop/Projects/32.Bespinglobal/dss

# Node.js와 npm 설치 확인
node --version  # v14 이상 필요
npm --version
```

### 2단계: 의존성 설치

```bash
npm install
```

설치되는 패키지:
- `react` (18.2.0) - UI 프레임워크
- `react-dom` (18.2.0) - React DOM 렌더링
- `tailwindcss` (3.3.0) - 유틸리티-퍼스트 CSS
- `framer-motion` (10.16.0) - 애니메이션 라이브러리
- `lucide-react` (0.263.0) - 아이콘 라이브러리
- `react-scripts` (5.0.1) - Create React App 빌드 도구

### 3단계: 개발 서버 실행

```bash
npm start
```

- 자동으로 브라우저가 열리며 [http://localhost:3000](http://localhost:3000)으로 접속됩니다.
- 파일을 수정하면 자동으로 새로고침됩니다 (Hot Reload).

### 4단계: 프로덕션 빌드

```bash
npm run build
```

- `build/` 폴더에 최적화된 프로덕션 파일이 생성됩니다.
- 모든 파일이 압축되고 성능 최적화가 적용됩니다.

## 📁 파일 구조 설명

```
dss/
├── public/
│   ├── index.html              # HTML 진입점
│   └── images/                 # 제품 이미지 폴더
│       ├── main_header.png     # 히어로 섹션 이미지
│       ├── network_connected_*.jpg
│       ├── coding_*.jpg
│       ├── data_*.jpg
│       └── ... (38개 이상의 이미지)
│
├── src/
│   ├── components/             # React 컴포넌트
│   │   ├── Header.js           # 상단 네비게이션 헤더
│   │   ├── HeroSection.js      # 메인 히어로 섹션
│   │   ├── FeatureCarousel.js  # 5가지 특징 캐러셀 슬라이드
│   │   ├── KeyFeaturesSection.js  # 3가지 핵심 기능 탭
│   │   ├── CoreValueSection.js    # 3가지 핵심 가치 카드
│   │   ├── CaseStudiesSection.js  # 도입 사례 및 활용 사례
│   │   ├── ContactSection.js      # 문의 폼
│   │   └── Footer.js              # 푸터
│   │
│   ├── utils/
│   │   └── components.js       # 재사용 가능한 컴포넌트 유틸
│   │
│   ├── App.js                  # 메인 App 컴포넌트
│   ├── index.js                # React 앱 진입점
│   └── index.css               # 전역 스타일
│
├── package.json                # 프로젝트 설정 및 의존성
├── tailwind.config.js          # Tailwind CSS 설정
├── tsconfig.json               # TypeScript 설정
├── README.md                   # 프로젝트 설명서
├── SETUP.md                    # 이 파일
└── .gitignore                  # Git 무시 파일 목록
```

## 🎨 커스터마이제이션 가이드

### 색상 변경

`tailwind.config.js`에서 색상을 변경할 수 있습니다:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#0056B3',        // 메인 블루
      'primary-light': '#E1ECF4', // 연한 스카이 블루
      'accent': '#FF8C00',       // 다크 오렌지
      'dark-blue': '#001f3f',    // 어두운 블루
    },
  },
},
```

### 텍스트 콘텐츠 수정

각 컴포넌트의 JSX 부분에서 텍스트를 직접 수정할 수 있습니다:

```javascript
// Header.js에서
<span className="text-xl font-bold text-primary">
  DataSpider<span className="text-gray-700"> Servista</span>
</span>
```

### 이미지 경로 변경

`/public/images/` 폴더에서 이미지를 선택하거나 새로운 이미지를 추가합니다:

```javascript
// FeatureCarousel.js에서
<img
  src="/images/coding_5.jpg"  // 이미지 경로 수정
  alt="DataSpider Studio"
  className="w-full h-auto rounded-lg object-cover"
/>
```

### 폼 필드 추가/제거

`ContactSection.js`에서:

```javascript
const [formData, setFormData] = useState({
  name: '',
  company: '',
  email: '',
  phone: '',
  // 필요하면 새 필드 추가
  department: '',
  message: '',
});
```

## 🔧 트러블슈팅

### 문제: npm install 실패

**해결책:**
```bash
# npm 캐시 정리
npm cache clean --force

# package-lock.json 삭제 후 재설치
rm package-lock.json
npm install
```

### 문제: 포트 3000이 이미 사용 중

**해결책:**
```bash
# 다른 포트에서 실행
PORT=3001 npm start
```

### 문제: 이미지가 표시되지 않음

**확인사항:**
1. `/public/images/` 폴더에 이미지 파일이 있는지 확인
2. 이미지 경로가 정확한지 확인 (`/images/filename.jpg`)
3. 파일 이름의 대소문자가 일치하는지 확인
4. 브라우저 개발자 도구에서 콘솔 에러 확인

### 문제: 애니메이션이 작동하지 않음

**해결책:**
```bash
# Framer Motion 재설치
npm install framer-motion@latest
```

## 📱 브라우저 호환성

- ✅ Chrome (최신)
- ✅ Firefox (최신)
- ✅ Safari (최신)
- ✅ Edge (최신)
- ✅ 모바일 브라우저

## 🚀 배포 옵션

### Vercel (권장)

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### Netlify

```bash
# Netlify CLI 설치
npm install -g netlify-cli

# 배포
netlify deploy --prod --dir=build
```

### GitHub Pages

```bash
# package.json에 추가
"homepage": "https://yourusername.github.io/dataspider",

# 빌드 및 배포
npm run build
npm install --save-dev gh-pages
```

## 🔐 보안 고려사항

1. **폼 데이터**: 실제 배포 시 백엔드 API로 폼 데이터를 전송하도록 수정하세요.

```javascript
// ContactSection.js의 handleSubmit 함수
const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  // 응답 처리
};
```

2. **환경 변수**: `.env.local` 파일 생성

```
REACT_APP_API_URL=https://api.example.com
REACT_APP_CONTACT_EMAIL=contact@example.com
```

3. **CORS**: 백엔드 API 호출 시 CORS 설정 필요

## 📊 성능 최적화

### 1. 이미지 최적화

```bash
# 이미지 압축 도구 설치
npm install image-webpack-loader

# 또는 온라인 도구 사용
# https://imagecompressor.com/
```

### 2. 코드 분할

```javascript
// 필요시 동적 import 사용
const FeatureCarousel = React.lazy(() => import('./components/FeatureCarousel'));
```

### 3. 성능 측정

```javascript
// App.js에서
import { Profiler } from 'react';

<Profiler id="app" onRender={(id, phase, actualDuration) => {
  console.log(actualDuration);
}}>
  {/* 컴포넌트 */}
</Profiler>
```

## 📚 참고 문서

- [React 공식 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Framer Motion 문서](https://www.framer.com/motion/)
- [Lucide React 아이콘](https://lucide.dev)

## 🆘 추가 지원

문제가 발생하면:

1. 브라우저 콘솔 에러 확인 (F12)
2. `node_modules` 폴더 삭제 후 `npm install` 재실행
3. npm 버전 업데이트: `npm install -g npm@latest`

## 📝 라이센스

DataSpider Servista 제품 홍보 웹사이트 - 상업용 이용 불가

---

**시작하기:** `npm install && npm start`

**질문이 있으신가요?** 프로젝트 담당자에게 문의하세요.
