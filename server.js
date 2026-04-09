const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Serve static files (frontend)
app.use(express.static(__dirname));

// Health check
app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

// Rate limiting için son istek zamanını tut
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 5000; // 5 saniye

// Proxy endpoint for GPT chat
app.post('/api/chat', async (req, res) => {
	try {
		// Rate limiting kontrolü
		const now = Date.now();
		const timeSinceLastRequest = now - lastRequestTime;
		
		if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
			const waitTime = Math.ceil((MIN_REQUEST_INTERVAL - timeSinceLastRequest) / 1000);
			console.log(`⚠️  Rate limit koruması: ${waitTime} saniye beklenmeli`);
			return res.status(429).json({ 
				error: 'rate_limit_protection',
				message: `Lütfen ${waitTime} saniye bekleyin`,
				retryAfter: waitTime
			});
		}
		
		const apiKey = process.env.OPENAI_API_KEY;
		if (!apiKey) {
			console.error('❌ OPENAI_API_KEY bulunamadı!');
			return res.status(500).json({ error: 'OPENAI_API_KEY is not set on server' });
		}
		
		const { messages, model = 'gpt-4o-mini', max_tokens = 320, temperature = 0.6 } = req.body || {};
		
		if (!Array.isArray(messages) || messages.length === 0) {
			return res.status(400).json({ error: 'messages array required' });
		}

		console.log(`🔄 OpenAI API'ye istek gönderiliyor... Model: ${model}`);
		lastRequestTime = now;
		
		const response = await fetch('https://api.openai.com/v1/chat/completions', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${apiKey}`
			},
			body: JSON.stringify({ model, messages, max_tokens, temperature })
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			console.error(`❌ OpenAI API Hatası: ${response.status}`, errorData);
			
			if (response.status === 429) {
				return res.status(429).json({ 
					error: 'openai_rate_limit',
					message: 'OpenAI rate limit aşıldı. Lütfen birkaç dakika bekleyin.',
					status: response.status,
					details: errorData
				});
			}
			
			return res.status(response.status).json({ 
				error: 'OpenAI error', 
				status: response.status,
				details: errorData
			});
		}

		const data = await response.json();
		console.log(`✅ OpenAI yanıt başarılı! Token: ${data.usage?.total_tokens || 'N/A'}`);
		return res.json(data);
		
	} catch (err) {
		console.error('❌ Proxy error:', err);
		return res.status(500).json({ 
			error: 'server_error',
			message: err.message
		});
	}
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
