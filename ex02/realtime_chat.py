import streamlit as st
import requests
import json
from datetime import datetime
import time

# Flask 서버 URL
FLASK_SERVER_URL = "http://localhost:5000"

# 페이지 설정
st.set_page_config(
    page_title="실시간 채팅앱",
    page_icon="💬",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 세션 상태 초기화
if 'user_name' not in st.session_state:
    st.session_state.user_name = "사용자"
if 'last_message_count' not in st.session_state:
    st.session_state.last_message_count = 0

# 사이드바 설정
with st.sidebar:
    st.title("⚙️ 설정")
    
    # 사용자 이름 입력
    new_user_name = st.text_input(
        "사용자 이름",
        value=st.session_state.user_name,
        key="user_name_input"
    )
    
    if new_user_name != st.session_state.user_name:
        st.session_state.user_name = new_user_name
        st.rerun()
    
    st.divider()
    
    # Flask 서버 상태 확인
    try:
        response = requests.get(f"{FLASK_SERVER_URL}/api/messages", timeout=2)
        if response.status_code == 200:
            st.success("✅ Flask 서버 연결됨")
        else:
            st.error("❌ Flask 서버 응답 오류")
    except:
        st.error("❌ Flask 서버 연결 실패")
        st.info("Flask 서버를 먼저 실행해주세요: `python app.py`")
    
    st.divider()
    
    # 채팅 기록 삭제
    if st.button("🗑️ 채팅 기록 삭제", type="secondary"):
        try:
            response = requests.post(f"{FLASK_SERVER_URL}/api/clear")
            if response.status_code == 200:
                st.success("채팅 기록이 삭제되었습니다!")
                st.session_state.last_message_count = 0
                st.rerun()
            else:
                st.error("채팅 기록 삭제 실패")
        except:
            st.error("서버 연결 오류")
    
    st.divider()
    
    # 앱 정보
    st.markdown("### 📱 앱 정보")
    st.markdown("**실시간 채팅앱**")
    st.markdown("Flask 백엔드 + Streamlit 프론트엔드")
    
    st.markdown("### 🚀 기능")
    st.markdown("- 실시간 메시지 업데이트")
    st.markdown("- Flask 서버와 통신")
    st.markdown("- 사용자별 메시지 구분")
    st.markdown("- 자동 새로고침")

# Flask 서버에서 메시지 불러오기
def load_messages():
    try:
        response = requests.get(f"{FLASK_SERVER_URL}/api/messages")
        if response.status_code == 200:
            return response.json()
        else:
            return []
    except:
        return []

# 메시지 전송
def send_message(message, user):
    try:
        response = requests.post(
            f"{FLASK_SERVER_URL}/api/chat",
            json={"message": message, "user": user},
            headers={"Content-Type": "application/json"}
        )
        if response.status_code == 200:
            return response.json()
        else:
            return None
    except:
        return None

# 메인 채팅 인터페이스
st.title("💬 실시간 채팅앱")
st.markdown("---")

# 실시간 업데이트를 위한 자동 새로고침
messages = load_messages()
current_message_count = len(messages)

# 새 메시지가 있으면 자동 새로고침
if current_message_count != st.session_state.last_message_count:
    st.session_state.last_message_count = current_message_count
    st.rerun()

# 채팅 메시지 표시 영역
chat_container = st.container()

with chat_container:
    # 기존 메시지들 표시
    for msg in messages:
        # 사용자 메시지인지 확인
        is_current_user = msg['user'] == st.session_state.user_name
        
        with st.chat_message("user" if is_current_user else "assistant"):
            st.markdown(f"**{msg['user']}** ({msg['timestamp'][:19]})")
            st.markdown(msg['message'])
    
    # 새 메시지 입력
    if prompt := st.chat_input("메시지를 입력하세요..."):
        if prompt.strip():
            # 메시지 전송
            result = send_message(prompt, st.session_state.user_name)
            
            if result and result.get('success'):
                # 성공적으로 전송된 경우 페이지 새로고침
                st.session_state.last_message_count += 1
                st.rerun()
            else:
                st.error("메시지 전송에 실패했습니다.")

# 하단 정보
st.markdown("---")
col1, col2, col3 = st.columns(3)

with col1:
    st.metric("총 메시지 수", len(messages))

with col2:
    if messages:
        last_message_time = messages[-1]["timestamp"][:19]
        st.metric("마지막 메시지", last_message_time)
    else:
        st.metric("마지막 메시지", "없음")

with col3:
    st.metric("현재 사용자", st.session_state.user_name)

# 실시간 업데이트 안내
st.info("💡 새 메시지가 자동으로 업데이트됩니다!")

# 푸터
st.markdown("---")
st.markdown(
    """
    <div style='text-align: center; color: #666;'>
        <p>실시간 채팅앱 • Flask + Streamlit • Made with ❤️</p>
    </div>
    """,
    unsafe_allow_html=True
)
