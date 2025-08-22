import streamlit as st
import json
from datetime import datetime
import time

# 페이지 설정
st.set_page_config(
    page_title="Streamlit 채팅앱",
    page_icon="💬",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 세션 상태 초기화
if 'messages' not in st.session_state:
    st.session_state.messages = []

if 'user_name' not in st.session_state:
    st.session_state.user_name = "사용자"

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
    
    # 채팅 기록 삭제
    if st.button("🗑️ 채팅 기록 삭제", type="secondary"):
        st.session_state.messages = []
        st.rerun()
    
    st.divider()
    
    # 앱 정보
    st.markdown("### 📱 앱 정보")
    st.markdown("**Streamlit 채팅앱**")
    st.markdown("간단한 실시간 채팅 애플리케이션입니다.")
    
    st.markdown("### 🚀 기능")
    st.markdown("- 실시간 메시지 전송")
    st.markdown("- 사용자별 메시지 구분")
    st.markdown("- 타임스탬프 표시")
    st.markdown("- 채팅 기록 관리")

# 메인 채팅 인터페이스
st.title("💬 Streamlit 채팅앱")
st.markdown("---")

# 채팅 메시지 표시 영역
chat_container = st.container()

with chat_container:
    # 기존 메시지들 표시
    for message in st.session_state.messages:
        with st.chat_message(message["role"]):
            st.markdown(f"**{message['user']}** ({message['timestamp']})")
            st.markdown(message["content"])
    
    # 새 메시지 입력
    if prompt := st.chat_input("메시지를 입력하세요..."):
        if prompt.strip():
            # 새 메시지 추가
            new_message = {
                "role": "user",
                "content": prompt,
                "user": st.session_state.user_name,
                "timestamp": datetime.now().strftime("%H:%M:%S")
            }
            
            st.session_state.messages.append(new_message)
            
            # 메시지 표시
            with st.chat_message("user"):
                st.markdown(f"**{new_message['user']}** ({new_message['timestamp']})")
                st.markdown(new_message["content"])
            
            # 자동 응답 (봇 시뮬레이션)
            time.sleep(0.5)  # 자연스러운 응답 지연
            
            bot_response = f"안녕하세요! '{prompt}'에 대한 응답입니다. 현재 시간은 {datetime.now().strftime('%H:%M:%S')}입니다."
            
            bot_message = {
                "role": "assistant",
                "content": bot_response,
                "user": "봇",
                "timestamp": datetime.now().strftime("%H:%M:%S")
            }
            
            st.session_state.messages.append(bot_message)
            
            with st.chat_message("assistant"):
                st.markdown(f"**{bot_message['user']}** ({bot_message['timestamp']})")
                st.markdown(bot_message["content"])

# 하단 정보
st.markdown("---")
col1, col2, col3 = st.columns(3)

with col1:
    st.metric("총 메시지 수", len(st.session_state.messages))

with col2:
    if st.session_state.messages:
        last_message_time = st.session_state.messages[-1]["timestamp"]
        st.metric("마지막 메시지", last_message_time)
    else:
        st.metric("마지막 메시지", "없음")

with col3:
    st.metric("현재 사용자", st.session_state.user_name)

# 푸터
st.markdown("---")
st.markdown(
    """
    <div style='text-align: center; color: #666;'>
        <p>Streamlit 채팅앱 • Made with ❤️</p>
    </div>
    """,
    unsafe_allow_html=True
)
