# 🇹🇷 Türkiye Seyahat Chatbotu

Modern ve akıllı Türkiye seyahat asistanı. GPT AI entegrasyonu ile gelişmiş yanıtlar sunar.

## 🚀 Özellikler

### 🤖 Hibrit AI Sistemi
- **GPT AI**: Gelişmiş ve kişiselleştirilmiş yanıtlar
- **Yerel Veri**: Hızlı ve güvenilir temel bilgiler
- **Otomatik Fallback**: AI başarısız olursa yerel veriye geçer

### 🏛️ Kapsamlı İçerik
- **5 Ana Şehir**: İstanbul, Kapadokya, Antalya, Efes, Pamukkale
- **Tarihi Yerler**: Detaylı tarih ve açıklamalar
- **Yerel Lezzetler**: Şehir bazlı yemek önerileri
- **Görülecek Yerler**: Pratik aktivite önerileri

### 💻 Modern Teknoloji
- Responsive tasarım
- Real-time chat
- Typing indicator
- Hızlı butonlar

## 🔧 Kurulum

### 1. Dosyaları İndirin
Tüm dosyaları aynı klasöre koyun:
- `index.html`
- `style.css`
- `script.js`
- `config.js`

### 2. API Anahtarını Ekleyin (Opsiyonel)
`config.js` dosyasını açın ve kendi OpenAI API anahtarınızı ekleyin:

```javascript
const API_CONFIG = {
    OPENAI_API_KEY: 'sk-your-actual-api-key-here',
    // ... diğer ayarlar
};
```

### 3. Chatbotu Çalıştırın
- `index.html` dosyasını tarayıcıda açın
- Veya bir web sunucusu kullanın

## 🎯 Kullanım

### API Anahtarı Olmadan
- Chatbot otomatik olarak yerel veri tabanını kullanır
- Tüm temel özellikler çalışır
- Ücretsiz ve hızlı

### API Anahtarı ile
- GPT AI'dan gelişmiş yanıtlar alırsınız
- Daha detaylı ve kişiselleştirilmiş bilgiler
- Daha doğal konuşma deneyimi

## 📱 Test Örnekleri

```
"İstanbul'da ne yapılır?"
"Kapadokya'da tarihi yerler"
"Antalya'da yemekler"
"Efes antik kenti"
"Pamukkale'de ne var?"
```

## ⚙️ Yapılandırma

`config.js` dosyasında şu ayarları değiştirebilirsiniz:

```javascript
const API_CONFIG = {
    OPENAI_API_KEY: 'your-key',     // API anahtarı
    MODEL: 'gpt-3.5-turbo',         // AI modeli
    MAX_TOKENS: 500,                // Maksimum token
    TEMPERATURE: 0.7,               // Yaratıcılık seviyesi
    USE_FALLBACK: true,             // Fallback kullan
    SHOW_API_STATUS: false          // API durumunu göster
};
```

## 🔒 Güvenlik

- API anahtarı güvenli şekilde saklanır
- localStorage kullanımı
- Fallback sistemi ile güvenilirlik
- Hata yönetimi

## 🌟 Avantajlar

### Kullanıcılar İçin
- ✅ Hiçbir kurulum gerekmez
- ✅ API anahtarı gerekmez
- ✅ Hızlı ve kullanıcı dostu
- ✅ Mobil uyumlu

### Geliştiriciler İçin
- ✅ Modüler yapı
- ✅ Kolay özelleştirme
- ✅ Genişletilebilir
- ✅ Temiz kod

## 🛠️ Geliştirme

### Yeni Şehir Ekleme
`script.js` dosyasındaki `travelData.cities` objesine yeni şehir ekleyin:

```javascript
newCity: {
    name: "Yeni Şehir",
    description: "Şehir açıklaması",
    historicalPlaces: [...],
    mustSee: [...],
    foods: [...]
}
```

### Yeni Özellik Ekleme
- HTML: Yeni UI elementleri
- CSS: Stil tanımlamaları
- JS: Fonksiyonellik

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. Tarayıcı konsolunu kontrol edin
2. API anahtarınızı doğrulayın
3. İnternet bağlantınızı kontrol edin

## 📄 Lisans

Bu proje açık kaynak kodludur ve özgürce kullanılabilir.

---

**🎉 İyi seyahatler!**


