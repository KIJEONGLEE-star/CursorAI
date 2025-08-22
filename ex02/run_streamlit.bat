@echo off
echo Streamlit 채팅앱을 시작합니다...
echo.
echo 가상환경을 활성화하고 Streamlit 앱을 실행합니다.
echo 브라우저가 자동으로 열립니다.
echo.
echo 종료하려면 Ctrl+C를 누르세요.
echo.

REM 가상환경 활성화 (가상환경이 있는 경우)
if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
    echo 가상환경이 활성화되었습니다.
) else (
    echo 가상환경이 없습니다. 시스템 Python을 사용합니다.
)

REM Streamlit 앱 실행
python -m streamlit run streamlit_app.py

pause
