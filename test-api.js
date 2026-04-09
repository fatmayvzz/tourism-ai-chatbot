require('dotenv').config();
// API Anahtarı Test Scripti
// Kullanım: node test-api.js

const https = require('https');

const API_KEY = process.env.OPENAI_API_KEY;

const testApiKey = () => {
    console.log('🔍 API Anahtarı Test Ediliyor...\n');
    console.log('API Anahtarı:', API_KEY.substring(0, 20) + '...' + API_KEY.substring(API_KEY.length - 10));
    console.log('─'.repeat(60));

    const data = JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
            { role: 'system', content: 'Sadece "OK" yaz.' },
            { role: 'user', content: 'test' }
        ],
        max_tokens: 10,
        temperature: 0.3
    });

    const options = {
        hostname: 'api.openai.com',
        port: 443,
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Length': data.length
        }
    };

    const startTime = Date.now();

    const req = https.request(options, (res) => {
        const endTime = Date.now();
        const responseTime = endTime - startTime;

        console.log('\n📊 Test Sonuçları:');
        console.log('─'.repeat(60));
        console.log(`HTTP Durum Kodu: ${res.statusCode}`);
        console.log(`Yanıt Süresi: ${responseTime} ms`);

        let body = '';

        res.on('data', (chunk) => {
            body += chunk;
        });

        res.on('end', () => {
            try {
                const response = JSON.parse(body);

                if (res.statusCode === 200) {
                    console.log('\n✅ BAŞARILI - API Anahtarı Çalışıyor!');
                    console.log('─'.repeat(60));
                    console.log('Model:', response.model || 'N/A');
                    console.log('Kullanılan Token:', response.usage?.total_tokens || 'N/A');
                    console.log('Yanıt:', response.choices?.[0]?.message?.content || 'N/A');
                    console.log('\n💡 Bu API anahtarını uygulamanızda kullanabilirsiniz!');
                } else if (res.statusCode === 401) {
                    console.log('\n❌ HATA - Geçersiz API Anahtarı!');
                    console.log('─'.repeat(60));
                    console.log('API anahtarınız geçersiz veya süresi dolmuş.');
                    console.log('Lütfen OpenAI hesabınızdan yeni bir anahtar oluşturun.');
                } else if (res.statusCode === 429) {
                    console.log('\n⚠️  UYARI - Rate Limit Aşıldı!');
                    console.log('─'.repeat(60));
                    console.log('API limiti aşıldı. Lütfen birkaç dakika bekleyin.');
                    console.log('Detay:', response.error?.message || 'Çok fazla istek gönderildi');
                } else if (res.statusCode === 403) {
                    console.log('\n❌ HATA - Erişim İzni Yok!');
                    console.log('─'.repeat(60));
                    console.log('Bu API anahtarının erişim izni yok.');
                } else {
                    console.log(`\n❌ HATA - HTTP ${res.statusCode}`);
                    console.log('─'.repeat(60));
                    console.log('Hata Mesajı:', response.error?.message || body);
                }
            } catch (error) {
                console.log('\n❌ Yanıt Parse Hatası');
                console.log('─'.repeat(60));
                console.log('Raw Response:', body);
            }

            console.log('\n' + '═'.repeat(60));
        });
    });

    req.on('error', (error) => {
        console.log('\n❌ Bağlantı Hatası!');
        console.log('─'.repeat(60));
        console.log('Hata:', error.message);
        console.log('\n💡 İnternet bağlantınızı kontrol edin.');
        console.log('═'.repeat(60));
    });

    req.setTimeout(15000, () => {
        console.log('\n⏱️  Timeout - İstek zaman aşımına uğradı!');
        req.destroy();
    });

    req.write(data);
    req.end();
};

// Test'i çalıştır
console.log('═'.repeat(60));
console.log('  OpenAI API Anahtar Test Aracı');
console.log('═'.repeat(60));

testApiKey();

