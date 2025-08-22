# 유다키's 슈팅게임 by 아빠 🎮

## 📱 스마트폰에서 실행하기

### 1. GitHub Pages 배포 방법

1. **GitHub 계정 생성**
   - github.com 접속
   - "Sign up" 클릭하여 계정 생성

2. **새 저장소 생성**
   - GitHub에서 "New repository" 클릭
   - Repository name: `shooting-game` 입력
   - Public 선택
   - "Create repository" 클릭

3. **파일 업로드**
   - 생성된 저장소에서 "uploading an existing file" 클릭
   - 다음 파일들을 드래그 앤 드롭:
     - `index.html`
     - `style.css`
     - `game.js`
     - `manifest.json`
     - `sw.js`
   - "Commit changes" 클릭

4. **GitHub Pages 활성화**
   - 저장소 페이지에서 "Settings" 탭 클릭
   - 왼쪽 메뉴에서 "Pages" 클릭
   - Source에서 "Deploy from a branch" 선택
   - Branch에서 "main" 선택
   - "Save" 클릭

5. **게임 접속**
   - 5분 후 `https://사용자명.github.io/shooting-game` 접속
   - 스마트폰에서 바로 게임 플레이 가능!

### 2. 모바일에서 게임 설치하기

1. **Chrome 브라우저에서 접속**
2. **주소창 옆 "설치" 버튼 클릭**
3. **"홈 화면에 추가" 선택**
4. **이제 앱처럼 사용 가능!**

## 🎮 게임 조작법

### 데스크톱:
- **방향키**: 플레이어 이동
- **스페이스바**: 총알 발사
- **R키**: 게임 재시작

### 모바일:
- **왼쪽 조이스틱**: 플레이어 이동
- **오른쪽 🔥 버튼**: 총알 발사

## 🎯 게임 목표
- 적들을 모두 물리치고 높은 점수를 얻으세요!
- 보스를 처치하면 게임 클리어!
- 생명이 0이 되면 게임 오버!

## 📁 파일 구조
```
shooting-game/
├── index.html      # 메인 HTML 파일
├── style.css       # 스타일시트
├── game.js         # 게임 로직
├── manifest.json   # PWA 설정
├── sw.js          # 서비스 워커
└── README.md      # 이 파일
```

## 🌟 특징
- ✅ 반응형 디자인 (모바일 최적화)
- ✅ 터치 컨트롤 지원
- ✅ PWA 지원 (앱처럼 설치 가능)
- ✅ 오프라인 플레이 가능
- ✅ 다양한 적 패턴
- ✅ 보스 전투
- ✅ 폭발 효과

## 🔧 문제 해결

### 게임이 로드되지 않는 경우:
1. 브라우저 캐시 삭제
2. 다른 브라우저로 시도
3. 인터넷 연결 확인

### 터치가 안 되는 경우:
1. 모바일 브라우저 사용
2. 화면 회전 방지 설정 확인
3. 브라우저 새로고침

## 📞 지원
문제가 있으면 GitHub Issues에 문의해주세요!
