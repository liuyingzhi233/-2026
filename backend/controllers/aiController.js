const axios = require('axios');

// 豆包API调用
const getAIResponse = async (req, res) => {
    try {
        const { message } = req.body;
        
        // 豆包API配置
        const apiKey = process.env.DOUBAO_API_KEY;
        const apiUrl = 'https://ark.cn-beijing.volces.com/api/v3/chat/completions';
        
        // 构建请求数据
        const requestData = {
            model: 'ep-20260321160747-n4ql5',
            messages: [
                {
                    role: 'system',
                    content: '你是一个中国古代建筑文化专家，专注于解答关于中国古代建筑的各种问题。请以专业、友好的语气回答用户的问题，提供详细且准确的信息。'
                },
                {
                    role: 'user',
                    content: message
                }
            ],
            temperature: 0.7,
            max_tokens: 1000
        };
        
        // 发送请求到豆包API
        const response = await axios.post(apiUrl, requestData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            }
        });
        
        // 提取AI回复
        const aiResponse = response.data.choices[0].message.content;
        
        res.status(200).json({ response: aiResponse });
    } catch (error) {
        console.error('AI API Error:', error);
        // 出错时返回默认回复
        res.status(200).json({
            response: '抱歉，我暂时无法回答您的问题。请稍后再试，或者尝试询问其他关于中国古代建筑的问题。'
        });
    }
};

module.exports = {
    getAIResponse
};