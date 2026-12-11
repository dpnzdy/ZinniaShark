# ZINNIASHARK 회사 웹사이트

기존 Astro 정적 사이트이며 공개 주소는 https://zinniashark.com/ 입니다. `npm run build`는 ignored `dist/`를 생성합니다. 원격 소스 반영과 실제 호스팅 배포 완료는 별도로 확인합니다.

## 앱 개인정보처리방침 연결

- 공식 원문은 제품 사이트에서 플랫폼별로 관리합니다. 회사 웹사이트 방침과 앱의 처리 범위는 구분합니다.
- Windows 방침 시행일은 2026-11-01입니다. 제품 사이트의 ko/app-privacy.html과 en/app-privacy.html에 연결합니다.
- Android 방침 v1.2의 시행일은 2026-12-09입니다. ko/android-app-privacy.html과 en/android-app-privacy.html에 연결합니다.
- 제품 사이트 주소는 `src/data/adequora-writer.ts`의 `productPage`에서 언어에 맞춰 구성합니다.
- 한·영 홈·제품·지원에서 Google Play 설치 링크를 제공합니다. 제품 상세의 Windows Free·Pro 버전과 Store 링크는 `src/data/adequora-writer.ts`에서 관리합니다.

## 검증

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 4174
python scripts/qa-privacy.py
```

기존 Playwright·Microsoft Edge 환경에서 한·영 정책/지원/제품 페이지를 320·390·768·1440px로 확인합니다. 결과·캡처는 ignored `.qa/privacy/`에 저장합니다. 메일을 보내거나 문의 정보를 제출하지 않습니다.
