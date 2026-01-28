# DataSpider Servista 제품 홍보 웹사이트

**만들지 말고, 연결하십시오.** 노코드로 완성하는 데이터 통합의 혁신

## 📋 프로젝트 개요

DataSpider Servista는 ETL, 데이터 연결, 변환 관리 솔루션으로, 코딩 없이 클릭만으로 데이터를 연결할 수 있는 No-Code 플랫폼입니다. 이 프로젝트는 한국에서의 제품 홍보를 위한 현대적이고 스타일리시한 단일 페이지 웹사이트입니다.

## 🎯 핵심 가치 제안

- **코딩 불필요**: 직관적인 GUI로 통합 시나리오 구성 (개발 시간 단축)
- **무한한 연결성**: 50종 이상의 어댑터로 온프레미스 & 클라우드 연동
- **검증된 안정성**: 4,782개 이상의 기업이 선택한 글로벌 표준 솔루션

## 🚀 주요 특징

### 1. 압도적인 생산성
- 14,000라인의 복잡한 코딩을 단 13개의 아이콘으로 대체
- 개발 기간을 최대 **75% 단축**

### 2. 무한한 연결성
- SAP, Salesforce, AWS, Azure, Excel, Oracle, MySQL 등 50종 이상의 어댑터
- 온프레미스와 클라우드를 가리지 않는 원활한 통합

### 3. 검증된 안정성
- Global 500 기업 포함 111개 기업 도입
- 94.6% 1차 문의 해결률

## 🛠 기술 스택

- **React 18**: 고성능 UI 프레임워크
- **Tailwind CSS**: 현대적이고 반응형 디자인
- **Framer Motion**: 부드러운 애니메이션 효과
- **Lucide React**: 미니멀한 아이콘 라이브러리

## 📦 설치 및 실행

### 필수 요구사항
- Node.js 14 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하세요.

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `build/` 폴더에 생성됩니다.

---

## ☁️ AWS 배포 가이드

### 방법 1: AWS S3 + CloudFront (권장)

정적 웹사이트를 위한 가장 비용 효율적이고 확장 가능한 방법입니다.

#### 1단계: S3 버킷 생성

```bash
# AWS CLI 설치 확인
aws --version

# S3 버킷 생성 (버킷 이름은 전역적으로 고유해야 함)
aws s3 mb s3://dataspider-servista-website --region ap-northeast-2
```

#### 2단계: 정적 웹사이트 호스팅 설정

```bash
# 정적 웹사이트 호스팅 활성화
aws s3 website s3://dataspider-servista-website \
  --index-document index.html \
  --error-document index.html
```

#### 3단계: 버킷 정책 설정

`bucket-policy.json` 파일 생성:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::dataspider-servista-website/*"
    }
  ]
}
```

정책 적용:

```bash
aws s3api put-bucket-policy \
  --bucket dataspider-servista-website \
  --policy file://bucket-policy.json
```

#### 4단계: 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# S3에 배포
aws s3 sync build/ s3://dataspider-servista-website --delete
```

#### 5단계: CloudFront 배포 생성 (HTTPS 지원)

```bash
# CloudFront 배포 생성
aws cloudfront create-distribution \
  --origin-domain-name dataspider-servista-website.s3.ap-northeast-2.amazonaws.com \
  --default-root-object index.html
```

CloudFront 콘솔에서 추가 설정:
- **Price Class**: 아시아 리전 선택
- **Custom SSL Certificate**: ACM에서 인증서 발급 후 연결
- **Default Cache Behavior**: CachingOptimized 정책 사용

---

### 방법 2: AWS Amplify (가장 간편)

CI/CD 파이프라인이 자동 구성되어 Git 푸시만으로 배포됩니다.

#### 1단계: Amplify CLI 설치

```bash
npm install -g @aws-amplify/cli
amplify configure
```

#### 2단계: Amplify 초기화

```bash
amplify init
```

#### 3단계: 호스팅 추가

```bash
amplify add hosting
# Manual deployment 또는 CI/CD 선택
```

#### 4단계: 배포

```bash
amplify publish
```

#### Amplify Console에서 배포 (GUI 방식)

1. [AWS Amplify Console](https://console.aws.amazon.com/amplify) 접속
2. "New app" → "Host web app" 클릭
3. Git 저장소 연결 (GitHub, GitLab, Bitbucket, CodeCommit)
4. 빌드 설정 확인:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: build
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

5. "Save and deploy" 클릭

---

### 방법 3: AWS Elastic Beanstalk

Node.js 서버 환경이 필요한 경우 사용합니다.

#### 1단계: EB CLI 설치

```bash
pip install awsebcli
```

#### 2단계: 애플리케이션 초기화

```bash
eb init -p node.js dataspider-servista --region ap-northeast-2
```

#### 3단계: 환경 생성 및 배포

```bash
eb create dataspider-production
eb deploy
```

---

### 방법 4: Docker + ECS/ECR

컨테이너 기반 배포를 위한 Dockerfile:

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

`nginx.conf` 파일:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }

        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

Docker 빌드 및 ECR 푸시:

```bash
# Docker 이미지 빌드
docker build -t dataspider-servista .

# ECR 로그인
aws ecr get-login-password --region ap-northeast-2 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com

# ECR 리포지토리 생성
aws ecr create-repository --repository-name dataspider-servista --region ap-northeast-2

# 태그 및 푸시
docker tag dataspider-servista:latest <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/dataspider-servista:latest
docker push <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/dataspider-servista:latest
```

---

## 🔧 배포 스크립트

프로젝트 루트에 `deploy.sh` 파일 생성:

```bash
#!/bin/bash

# 배포 스크립트 - S3 + CloudFront
set -e

BUCKET_NAME="dataspider-servista-website"
DISTRIBUTION_ID="YOUR_CLOUDFRONT_DISTRIBUTION_ID"

echo "🔨 Building production bundle..."
npm run build

echo "📤 Uploading to S3..."
aws s3 sync build/ s3://$BUCKET_NAME --delete

echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"

echo "✅ Deployment complete!"
echo "🌐 Website: https://your-domain.com"
```

실행 권한 부여:

```bash
chmod +x deploy.sh
./deploy.sh
```

---

## 🌐 커스텀 도메인 설정

### Route 53 + CloudFront

1. Route 53에서 호스팅 영역 생성
2. ACM에서 SSL 인증서 발급 (us-east-1 리전 필수)
3. CloudFront 배포에 대체 도메인(CNAME) 추가
4. Route 53에서 A 레코드 생성 (Alias → CloudFront 배포)

---

## 📁 프로젝트 구조

```
dss/
├── public/
│   ├── index.html
│   └── images/           # 제품 이미지 폴더
├── src/
│   ├── components/
│   │   ├── Header.js              # 네비게이션 헤더
│   │   ├── HeroSection.js         # 히어로 섹션 (데이터 애니메이션)
│   │   ├── ServicesSection.js     # 서비스 소개
│   │   ├── AboutSection.js        # 회사 소개 (20+ 경력)
│   │   ├── KeyFeaturesSection.js  # 핵심 기능 (Studio/Server/Trigger)
│   │   ├── CaseStudiesSection.js  # 도입 사례
│   │   ├── CTABanner.js           # CTA 배너
│   │   ├── PricingSection.js      # 가격 플랜
│   │   ├── FAQSection.js          # FAQ 아코디언
│   │   ├── ContactSection.js      # 문의 폼
│   │   └── Footer.js              # 푸터
│   ├── App.js
│   ├── index.js
│   └── index.css
├── build/                 # 프로덕션 빌드 결과물
├── tailwind.config.js
├── package.json
├── Dockerfile            # Docker 배포용
├── nginx.conf            # Nginx 설정
├── deploy.sh             # 배포 스크립트
└── README.md
```

## 🎨 디자인 색상 팔레트

- **Primary (메인)**: `#1E3A5F` (다크 블루) - 전문성과 신뢰
- **Accent (포인트)**: `#F97316` (오렌지) - CTA 버튼
- **Background**: `#FFFFFF` (화이트) - 깔끔한 배경

## 📱 반응형 디자인

모든 섹션은 **모바일**, **태블릿**, **데스크톱**에서 최적화되어 있습니다.

## ✨ 주요 기능

- ✅ 흐르는 데이터 애니메이션 배경 (히어로 섹션)
- ✅ 탭 기반 기능 전환
- ✅ 부드러운 스크롤 애니메이션
- ✅ 호버 인터랙션 효과
- ✅ 모바일 친화적 메뉴
- ✅ 반응형 폼 검증
- ✅ 다국어 지원 (한국어/영어/일본어)
- ✅ FAQ 아코디언
- ✅ 가격 플랜 카드

## 📝 환경 변수 (선택사항)

`.env` 파일 생성:

```env
REACT_APP_API_URL=https://api.example.com
REACT_APP_GA_TRACKING_ID=UA-XXXXXXXXX-X
```

## 🔗 참고 자료

- 일본 본사 웹사이트: [https://tetracom.co.jp/business_service/data_linkage/](https://tetracom.co.jp/business_service/data_linkage/)
- AWS Amplify 문서: [https://docs.amplify.aws/](https://docs.amplify.aws/)
- AWS S3 정적 호스팅: [https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)

## 📝 라이센스

본 웹사이트는 DataSpider Servista의 공식 제품 홍보 페이지입니다.

---

**만들지 말고, 연결하십시오!** 🚀
