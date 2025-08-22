from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

# 간단한 메모리 기반 채팅 저장소
chat_history = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        message = data.get('message', '')
        user = data.get('user', 'Anonymous')
        
        if not message:
            return jsonify({'error': '메시지가 비어있습니다.'}), 400
        
        # 새 메시지 생성
        new_message = {
            'id': len(chat_history) + 1,
            'user': user,
            'message': message,
            'timestamp': datetime.now().isoformat()
        }
        
        chat_history.append(new_message)
        
        return jsonify({
            'success': True,
            'message': new_message
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/messages', methods=['GET'])
def get_messages():
    return jsonify(chat_history)

@app.route('/api/clear', methods=['POST'])
def clear_chat():
    global chat_history
    chat_history = []
    return jsonify({'success': True, 'message': '채팅 기록이 삭제되었습니다.'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
