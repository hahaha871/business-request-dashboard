# 업무 요청 처리현황 관리 웹앱

Next.js로 만든 실습용 업무 대시보드입니다. 로그인, 데이터베이스, 외부 API 없이 브라우저 안에서만 작동합니다.

## 주요 기능

- 업무 요청 입력 및 목록 표시
- 전체, 진행중, 완료, 긴급 요청 수 카드
- 마감일이 오늘이거나 지난 요청 긴급 표시
- 중요도가 높고 마감일이 가까운 요청 우선순위 표시
- 오늘 먼저 처리할 요청 TOP 3
- 상태별 필터
- 요청 삭제
- localStorage 저장
- CSV 다운로드
- 모바일 반응형 화면

## 실행 준비

Windows 터미널에서 아래 명령어가 동작해야 합니다.

```powershell
node --version
npm --version
git --version
```

현재 PC에서 위 명령어가 인식되지 않으면 Node.js와 Git을 먼저 설치해야 합니다.

이 폴더에는 실습을 바로 할 수 있도록 포터블 Node.js와 Git을 사용하는 실행 파일도 준비되어 있습니다.

- `start-app.bat`: 앱 실행
- `use-local-tools.bat`: Node.js, npm, Git을 사용할 수 있는 명령 창 열기

## 실행 방법

```powershell
cd business-request-dashboard
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

PowerShell에서 `npm`이 보안 정책 때문에 막히면 `npm.cmd`를 사용하세요.

## GitHub에 올리기

```powershell
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin 본인_GitHub_저장소_주소
git push -u origin main
```

## Vercel 배포

1. Vercel에 로그인합니다.
2. Add New Project를 누릅니다.
3. GitHub 저장소를 선택합니다.
4. Framework Preset이 Next.js인지 확인합니다.
5. Deploy를 누릅니다.
