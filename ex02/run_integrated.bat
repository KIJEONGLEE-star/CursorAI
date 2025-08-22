@echo off
echo 통합 채팅앱을 시작합니다...
echo.
echo 1. Flask 서버를 백그라운드에서 실행합니다.
echo 2. Streamlit 통합 앱을 실행합니다.
echo.
echo 브라우저가 자동으로 열립니다.
echo.
echo 종료하려면 Ctrl+C를 누르세요.
echo.

REM Flask 서버를 백그라운드에서 실행
start /B python app.py

REM 잠시 대기 (서버 시작 시간)
timeout /t 3 /nobreak > nul

REM Streamlit 통합 앱 실행
python -m streamlit run integrated_chat.py

pause
