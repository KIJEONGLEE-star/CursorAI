# Flask & Streamlit 채팅앱

간단한 채팅 애플리케이션을 Flask와 Streamlit으로 구현한 프로젝트입니다.

## 🚀 기능

- **Flask 백엔드**: RESTful API를 통한 메시지 처리
- **Streamlit 프론트엔드**: 직관적인 채팅 인터페이스
- **실시간 채팅**: 메시지 전송 및 수신
- **사용자 관리**: 사용자별 메시지 구분
- **타임스탬프**: 메시지 전송 시간 기록
- **채팅 기록**: 메시지 저장 및 관리

## 📁 프로젝트 구조

```
ex02/
├── app.py                 # Flask 백엔드 서버
├── streamlit_app.py       # Streamlit 채팅앱
├── templates/
│   └── index.html        # Flask용 HTML 템플릿
├── requirements.txt       # Python 패키지 의존성
└── README.md             # 프로젝트 설명서
```

## 🛠️ 설치 및 실행

### 1. 가상환경 생성 및 활성화

```bash
# 가상환경 생성
python -m venv venv

# 가상환경 활성화 (Windows)
venv\Scripts\activate

# 가상환경 활성화 (macOS/Linux)
source venv/bin/activate
```

### 2. 패키지 설치

```bash
pip install -r requirements.txt
```

### 3. Flask 앱 실행

```bash
python app.py
```

Flask 앱이 `http://localhost:5000`에서 실행됩니다.

### 4. Streamlit 앱 실행

```bash
streamlit run streamlit_app.py
```

Streamlit 앱이 `http://localhost:8501`에서 실행됩니다.

## 🔧 사용법

### Flask 채팅앱

1. 브라우저에서 `http://localhost:5000` 접속
2. 사용자 이름 입력
3. 메시지 입력 후 전송
4. 채팅 기록 확인 및 관리

### Streamlit 채팅앱

1. 터미널에서 `streamlit run streamlit_app.py` 실행
2. 브라우저에서 자동으로 열리는 페이지 확인
3. 사이드바에서 사용자 이름 설정
4. 채팅 입력창에 메시지 입력
5. 자동 봇 응답 확인

## 📡 API 엔드포인트 (Flask)

- `GET /` - 메인 페이지
- `POST /api/chat` - 메시지 전송
- `GET /api/messages` - 모든 메시지 조회
- `POST /api/clear` - 채팅 기록 삭제

## 🎨 주요 특징

- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **현대적 UI**: 그라데이션과 그림자 효과
- **실시간 업데이트**: 메시지 즉시 반영
- **사용자 경험**: 직관적인 인터페이스
- **에러 처리**: 안전한 메시지 처리

## 🔮 향후 개선 사항

- [ ] 데이터베이스 연동 (SQLite/PostgreSQL)
- [ ] 사용자 인증 시스템
- [ ] 실시간 웹소켓 통신
- [ ] 파일 업로드 기능
- [ ] 이모지 지원
- [ ] 다국어 지원

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여

버그 리포트나 기능 제안은 언제든 환영합니다!
