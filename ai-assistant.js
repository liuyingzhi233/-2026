// 智能体悬浮窗功能

// 页面加载时初始化智能体悬浮窗
window.addEventListener('load', function() {
    // 创建智能体悬浮窗元素
    createAIChatElements();
    
    // 恢复智能体悬浮窗状态
    const savedChatState = localStorage.getItem('aiChatOpen');
    if (savedChatState === 'true') {
        const chatContainer = document.getElementById('chatContainer');
        if (chatContainer) {
            chatContainer.style.display = 'block';
            setTimeout(() => {
                chatContainer.classList.add('active');
            }, 10);
        }
    }
});

// 创建智能体悬浮窗元素
function createAIChatElements() {
    // 检查是否已经创建了悬浮窗元素
    if (document.getElementById('aiChatButton')) {
        return;
    }
    
    // 创建CSS样式
    const style = document.createElement('style');
    style.textContent = `
        /* 智能体聊天按钮 */
        .ai-chat-button {
            position: fixed;
            bottom: 30px;
            left: 30px;
            width: 65px;
            height: 65px;
            border-radius: 50%;
            background: linear-gradient(135deg, #8B0000 0%, #B22222 50%, #8B0000 100%);
            color: #FFE4E1;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(139, 0, 0, 0.4), 0 0 0 3px rgba(139, 0, 0, 0.2);
            z-index: 999;
            transition: all 0.3s ease;
            border: 2px solid #CD5C5C;
        }

        .ai-chat-button::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255,215,0,0.3) 0%, transparent 70%);
            animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.5; }
            50% { transform: scale(1.2); opacity: 0; }
        }

        .ai-chat-button:hover {
            background: linear-gradient(135deg, #B22222 0%, #8B0000 50%, #B22222 100%);
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 6px 20px rgba(139, 0, 0, 0.5), 0 0 0 4px rgba(139, 0, 0, 0.3);
        }

        .chat-icon {
            font-size: 26px;
            z-index: 1;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        /* 聊天界面 */
        .chat-container {
            position: fixed;
            bottom: 100px;
            left: 30px;
            width: 350px;
            height: 450px;
            min-width: 300px;
            min-height: 350px;
            max-width: 600px;
            max-height: 700px;
            background: linear-gradient(180deg, #FFF5F5 0%, #FFE4E1 100%);
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(139, 0, 0, 0.3), 0 0 0 2px #8B0000;
            z-index: 1000;
            overflow: hidden;
            display: none;
            opacity: 0;
            transform: scale(0.8) translateY(20px);
            transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .chat-container.active {
            opacity: 1;
            transform: scale(1) translateY(0);
        }

        .chat-header {
            background: linear-gradient(135deg, #8B0000 0%, #B22222 50%, #8B0000 100%);
            color: #FFE4E1;
            padding: 18px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: move;
            position: relative;
            border-bottom: 3px solid #CD5C5C;
        }

        .chat-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, transparent, #FFD700, transparent);
        }

        .chat-title {
            font-family: "ZCOOL XiaoWei", "Ma Shan Zheng", "FangSong", serif;
            font-size: 20px;
            letter-spacing: 4px;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .chat-close {
            cursor: pointer;
            font-size: 22px;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
            background: rgba(255,255,255,0.1);
        }

        .chat-close:hover {
            background: rgba(255,255,255,0.3);
            transform: rotate(90deg);
        }

        .chat-messages {
            height: calc(100% - 130px);
            overflow-y: auto;
            padding: 20px;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="1" fill="%23CD5C5C" opacity="0.1"/></svg>') repeat;
            background-size: 30px 30px;
            position: relative;
        }

        .chat-messages::-webkit-scrollbar {
            width: 8px;
        }

        .chat-messages::-webkit-scrollbar-track {
            background: #FFE4E1;
            border-radius: 4px;
        }

        .chat-messages::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #8B0000, #B22222);
            border-radius: 4px;
        }

        .chat-resize-handle {
            position: absolute;
            width: 20px;
            height: 20px;
            z-index: 10;
        }

        .chat-resize-handle.se {
            bottom: 0;
            right: 0;
            cursor: nwse-resize;
            background: linear-gradient(135deg, transparent 50%, #8B0000 50%);
            border-radius: 0 0 12px 0;
        }

        .chat-resize-handle.sw {
            bottom: 0;
            left: 0;
            cursor: nesw-resize;
            background: linear-gradient(225deg, transparent 50%, #8B0000 50%);
            border-radius: 0 0 0 12px;
        }

        .chat-resize-handle.ne {
            top: 0;
            right: 0;
            cursor: nesw-resize;
            background: linear-gradient(45deg, #8B0000 50%, transparent 50%);
            border-radius: 0 12px 0 0;
        }

        .chat-resize-handle.nw {
            top: 0;
            left: 0;
            cursor: nwse-resize;
            background: linear-gradient(135deg, #8B0000 50%, transparent 50%);
            border-radius: 12px 0 0 0;
        }

        .message {
            margin-bottom: 15px;
            max-width: 80%;
            padding: 12px 16px;
            border-radius: 16px;
            line-height: 1.6;
            animation: messageIn 0.3s ease;
        }

        @keyframes messageIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .user-message {
            background: linear-gradient(135deg, #8B0000, #B22222);
            color: #FFE4E1;
            margin-left: auto;
            border-bottom-right-radius: 4px;
            box-shadow: 0 2px 8px rgba(139, 0, 0, 0.3);
        }

        .ai-message {
            background: linear-gradient(135deg, #FFF5F5, #FFE4E1);
            border: 1px solid #CD5C5C;
            color: #5D4037;
            border-bottom-left-radius: 4px;
            box-shadow: 0 2px 8px rgba(139, 0, 0, 0.15);
        }

        .chat-input {
            display: flex;
            padding: 15px;
            border-top: 2px solid #CD5C5C;
            background: linear-gradient(180deg, #FFF5F5, #FFE4E1);
        }

        .chat-input input {
            flex: 1;
            padding: 12px 18px;
            border: 2px solid #CD5C5C;
            border-radius: 25px;
            outline: none;
            font-size: 14px;
            background: #FFFAFA;
            color: #5D4037;
            transition: all 0.3s ease;
        }

        .chat-input input:focus {
            border-color: #8B0000;
            box-shadow: 0 0 10px rgba(139, 0, 0, 0.2);
        }

        .chat-input input::placeholder {
            color: #CD5C5C;
        }

        .chat-input button {
            margin-left: 12px;
            padding: 12px 22px;
            background: linear-gradient(135deg, #8B0000, #B22222);
            color: #FFE4E1;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: "ZCOOL XiaoWei", "Ma Shan Zheng", "FangSong", serif;
            font-size: 14px;
            letter-spacing: 2px;
            box-shadow: 0 2px 8px rgba(139, 0, 0, 0.3);
        }

        .chat-input button:hover {
            background: linear-gradient(135deg, #B22222, #8B0000);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 0, 0, 0.4);
        }

        .typing-indicator {
            display: flex;
            align-items: center;
            padding: 12px 18px;
            background: linear-gradient(135deg, #FFF5F5, #FFE4E1);
            border: 1px solid #CD5C5C;
            border-radius: 16px;
            border-bottom-left-radius: 4px;
            margin-bottom: 15px;
            box-shadow: 0 2px 8px rgba(139, 0, 0, 0.15);
        }

        .typing-dot {
            width: 10px;
            height: 10px;
            background: linear-gradient(135deg, #8B0000, #B22222);
            border-radius: 50%;
            margin: 0 3px;
            animation: typing 1.4s infinite ease-in-out both;
        }

        .typing-dot:nth-child(1) {
            animation-delay: -0.32s;
        }

        .typing-dot:nth-child(2) {
            animation-delay: -0.16s;
        }

        @keyframes typing {
            0%, 80%, 100% {
                transform: scale(0);
            }
            40% {
                transform: scale(1);
            }
        }

        /* 欢迎界面 */
        .chat-welcome {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: linear-gradient(180deg, #FFF5F5 0%, #FFE4E1 100%);
            z-index: 5;
            transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .chat-welcome.hidden {
            opacity: 0;
            transform: scale(0.9);
            pointer-events: none;
        }

        .welcome-icon {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #8B0000, #B22222);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
            box-shadow: 0 4px 20px rgba(139, 0, 0, 0.3);
            animation: welcomePulse 2s ease-in-out infinite;
        }

        @keyframes welcomePulse {
            0%, 100% { transform: scale(1); box-shadow: 0 4px 20px rgba(139, 0, 0, 0.3); }
            50% { transform: scale(1.05); box-shadow: 0 6px 25px rgba(139, 0, 0, 0.4); }
        }

        .welcome-icon i {
            font-size: 40px;
            color: #FFE4E1;
        }

        .welcome-title {
            font-family: "ZCOOL XiaoWei", "Ma Shan Zheng", "FangSong", serif;
            font-size: 24px;
            color: #8B0000;
            margin-bottom: 10px;
            letter-spacing: 4px;
            text-shadow: 1px 1px 2px rgba(139, 0, 0, 0.2);
        }

        .welcome-subtitle {
            font-family: "FangSong", serif;
            font-size: 14px;
            color: #CD5C5C;
            margin-bottom: 25px;
            letter-spacing: 2px;
        }

        .welcome-suggestions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            max-width: 280px;
        }

        .suggestion-item {
            padding: 8px 16px;
            background: linear-gradient(135deg, #FFF5F5, #FFE4E1);
            border: 1px solid #CD5C5C;
            border-radius: 20px;
            font-size: 12px;
            color: #8B0000;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: "FangSong", serif;
        }

        .suggestion-item:hover {
            background: linear-gradient(135deg, #8B0000, #B22222);
            color: #FFE4E1;
            transform: translateY(-2px);
            box-shadow: 0 2px 8px rgba(139, 0, 0, 0.3);
        }
    `;
    document.head.appendChild(style);
    
    // 创建智能体聊天按钮
    const aiChatButton = document.createElement('div');
    aiChatButton.className = 'ai-chat-button';
    aiChatButton.id = 'aiChatButton';
    aiChatButton.innerHTML = '<i class="fas fa-robot chat-icon"></i>';
    document.body.appendChild(aiChatButton);
    
    // 创建聊天界面
    const chatContainer = document.createElement('div');
    chatContainer.className = 'chat-container';
    chatContainer.id = 'chatContainer';
    chatContainer.innerHTML = `
        <div class="chat-header" id="chatHeader">
            <div class="chat-title">智能建筑助手</div>
            <div class="chat-close" id="chatClose">×</div>
        </div>
        <div class="chat-messages" id="chatMessages">
            <div class="chat-welcome" id="chatWelcome">
                <div class="welcome-icon">
                    <i class="fas fa-landmark"></i>
                </div>
                <div class="welcome-title">营造华夏</div>
                <div class="welcome-subtitle">探索中国古代建筑之美</div>
                <div class="welcome-suggestions">
                    <div class="suggestion-item" data-query="故宫">故宫建筑</div>
                    <div class="suggestion-item" data-query="斗拱">斗拱结构</div>
                    <div class="suggestion-item" data-query="营造法式">营造法式</div>
                    <div class="suggestion-item" data-query="鲁班">建筑大师</div>
                    <div class="suggestion-item" data-query="长城">万里长城</div>
                    <div class="suggestion-item" data-query="榫卯">榫卯技艺</div>
                </div>
            </div>
        </div>
        <div class="chat-input">
            <input type="text" id="chatInput" placeholder="请输入您的问题...">
            <button id="sendButton">发送</button>
        </div>
        <div class="chat-resize-handle se" id="resizeSE"></div>
        <div class="chat-resize-handle sw" id="resizeSW"></div>
        <div class="chat-resize-handle ne" id="resizeNE"></div>
        <div class="chat-resize-handle nw" id="resizeNW"></div>
    `;
    document.body.appendChild(chatContainer);
    
    // 初始化聊天功能
    initChatFunctionality();
}

// 初始化聊天功能
function initChatFunctionality() {
    // 获取元素
    const chatButton = document.getElementById('aiChatButton');
    const chatContainer = document.getElementById('chatContainer');
    const chatClose = document.getElementById('chatClose');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendButton');
    const chatWelcome = document.getElementById('chatWelcome');
    
    // 显示/隐藏聊天界面（带动画）
    chatButton.addEventListener('click', function() {
        if (chatContainer.style.display === 'block') {
            chatContainer.classList.remove('active');
            setTimeout(() => {
                chatContainer.style.display = 'none';
                localStorage.setItem('aiChatOpen', 'false');
            }, 400);
        } else {
            chatContainer.style.display = 'block';
            setTimeout(() => {
                chatContainer.classList.add('active');
                localStorage.setItem('aiChatOpen', 'true');
            }, 10);
        }
    });
    
    // 关闭聊天界面（带动画）
    chatClose.addEventListener('click', function() {
        chatContainer.classList.remove('active');
        setTimeout(() => {
            chatContainer.style.display = 'none';
            localStorage.setItem('aiChatOpen', 'false');
        }, 400);
    });
    
    // 建议问题点击
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const query = this.getAttribute('data-query');
            chatInput.value = query;
            sendMessage();
        });
    });
    
    // 发送消息
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            hideWelcome();
            addMessage(message, 'user');
            chatInput.value = '';

            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                getAIResponse(message);
            }, 1000);
        }
    }
    
    sendButton.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // 隐藏欢迎界面
    function hideWelcome() {
        if (chatWelcome) {
            chatWelcome.classList.add('hidden');
        }
    }
    
    // 添加消息到聊天界面
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // 显示AI正在输入的指示器
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // 移除输入指示器
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // 模拟AI回复数据
    const mockAIResponses = {
        '故宫': '故宫，又称紫禁城，是中国明清两代的皇家宫殿，位于北京中轴线的中心。它是中国古代宫廷建筑之精华，是世界上现存规模最大、保存最为完整的木质结构古建筑之一。故宫始建于明永乐四年（1406年），永乐十八年（1420年）建成，是明清两朝二十四位皇帝的皇宫。',
        '斗拱': '斗拱是中国古代建筑中特有的一种结构。在立柱和横梁交接处，从柱顶上加的一层层探出成弓形的承重结构叫拱，拱与拱之间垫的方形木块叫斗，合称斗拱。斗拱不仅是中国古代建筑的重要组成部分，也是中国传统建筑的象征之一。',
        '营造法式': '《营造法式》是北宋时期李诫编修的一部建筑技术专著，是中国古代最完整的建筑技术书籍。它总结了当时的建筑技术和经验，对建筑设计、施工、材料等方面都有详细的规定和说明，是研究中国古代建筑的重要文献。',
        '鲁班': '鲁班（公元前507年-公元前444年），春秋时期鲁国人，是中国古代著名的建筑工匠和发明家。他被后世尊为木匠、石匠、泥瓦匠等行业的祖师爷，有许多发明创造，如曲尺、墨斗、刨子等工具，对中国古代建筑技术的发展做出了重要贡献。',
        '长城': '长城是中国古代的军事防御工程，是世界上最伟大的建筑之一。它始建于春秋战国时期，秦统一六国后将各国长城连接起来，形成了万里长城。长城的主要作用是防御北方游牧民族的入侵，是中国古代劳动人民智慧和勇气的象征。',
        '榫卯': '榫卯是中国古代建筑、家具及其它器械的主要结构方式，是在两个构件上采用凹凸部位相结合的一种连接方式。凸出部分叫榫（或叫榫头），凹进部分叫卯（或叫榫眼、榫槽）。榫卯结构不需要钉子和胶水，就能使两个构件牢固地连接在一起，体现了中国古代工匠的高超技艺。'
    };
    
    // 通用回复
    const defaultResponses = [
        '中国古代建筑是中华民族的瑰宝，承载着千年的历史和文化。',
        '中国古代建筑以其独特的木构体系、精美的装饰艺术和深厚的文化内涵而闻名于世。',
        '从宫殿到民居，从寺庙到园林，中国古代建筑展现了不同时期、不同地域的建筑风格和特色。',
        '中国古代建筑注重与自然环境的和谐统一，体现了"天人合一"的哲学思想。',
        '斗拱、榫卯、飞檐等中国古代建筑的特色元素，展示了中国古代工匠的智慧和创造力。'
    ];
    
    // 调用后端API获取AI回复
    function getAIResponse(userMessage) {
        // 直接使用模拟数据
        let response = '';
        
        // 检查是否有匹配的模拟回复
        for (const key in mockAIResponses) {
            if (userMessage.includes(key)) {
                response = mockAIResponses[key];
                break;
            }
        }
        
        // 如果没有匹配的模拟回复，使用默认回复
        if (!response) {
            const randomIndex = Math.floor(Math.random() * defaultResponses.length);
            response = defaultResponses[randomIndex];
        }
        
        addMessage(response, 'ai');
    }
    
    // 聊天界面拖拽功能
    let isDragging = false;
    let startX, startY, offsetX, offsetY;

    const chatHeader = document.getElementById('chatHeader');

    chatHeader.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        offsetX = chatContainer.offsetLeft;
        offsetY = chatContainer.offsetTop;
        chatHeader.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            chatContainer.style.left = (offsetX + dx) + 'px';
            chatContainer.style.top = (offsetY + dy) + 'px';
            chatContainer.style.bottom = 'auto';
        }
    });

    document.addEventListener('mouseup', function() {
        if (isDragging) {
            isDragging = false;
            chatHeader.style.cursor = 'move';
        }
    });
    
    // 聊天窗口四角调整大小功能
    let isResizing = false;
    let resizeDirection = '';
    let resizeStartX, resizeStartY, resizeStartWidth, resizeStartHeight, resizeStartLeft, resizeStartTop;

    const resizeHandles = {
        se: document.getElementById('resizeSE'),
        sw: document.getElementById('resizeSW'),
        ne: document.getElementById('resizeNE'),
        nw: document.getElementById('resizeNW')
    };

    const minW = 300, maxW = 600, minH = 350, maxH = 700;

    function initResize(direction) {
        return function(e) {
            e.stopPropagation();
            isResizing = true;
            resizeDirection = direction;
            resizeStartX = e.clientX;
            resizeStartY = e.clientY;
            resizeStartWidth = chatContainer.offsetWidth;
            resizeStartHeight = chatContainer.offsetHeight;
            resizeStartLeft = chatContainer.offsetLeft;
            resizeStartTop = chatContainer.offsetTop;
            e.preventDefault();
        };
    }

    if (resizeHandles.se) resizeHandles.se.addEventListener('mousedown', initResize('se'));
    if (resizeHandles.sw) resizeHandles.sw.addEventListener('mousedown', initResize('sw'));
    if (resizeHandles.ne) resizeHandles.ne.addEventListener('mousedown', initResize('ne'));
    if (resizeHandles.nw) resizeHandles.nw.addEventListener('mousedown', initResize('nw'));

    document.addEventListener('mousemove', function(e) {
        if (isResizing) {
            const dx = e.clientX - resizeStartX;
            const dy = e.clientY - resizeStartY;

            let newWidth = resizeStartWidth;
            let newHeight = resizeStartHeight;
            let newLeft = resizeStartLeft;
            let newTop = resizeStartTop;

            switch(resizeDirection) {
                case 'se':
                    newWidth = Math.min(Math.max(resizeStartWidth + dx, minW), maxW);
                    newHeight = Math.min(Math.max(resizeStartHeight + dy, minH), maxH);
                    break;
                case 'sw':
                    newWidth = Math.min(Math.max(resizeStartWidth - dx, minW), maxW);
                    newHeight = Math.min(Math.max(resizeStartHeight + dy, minH), maxH);
                    newLeft = resizeStartLeft + dx;
                    break;
                case 'ne':
                    newWidth = Math.min(Math.max(resizeStartWidth + dx, minW), maxW);
                    newHeight = Math.min(Math.max(resizeStartHeight - dy, minH), maxH);
                    newTop = resizeStartTop + dy;
                    break;
                case 'nw':
                    newWidth = Math.min(Math.max(resizeStartWidth - dx, minW), maxW);
                    newHeight = Math.min(Math.max(resizeStartHeight - dy, minH), maxH);
                    newLeft = resizeStartLeft + dx;
                    newTop = resizeStartTop + dy;
                    break;
            }

            chatContainer.style.width = newWidth + 'px';
            chatContainer.style.height = newHeight + 'px';
            chatContainer.style.left = newLeft + 'px';
            chatContainer.style.top = newTop + 'px';
            chatContainer.style.bottom = 'auto';
        }
    });

    document.addEventListener('mouseup', function() {
        isResizing = false;
    });
}
