// ============================================================
//  config.js – Akdeniz Seyahat Chatbotu
//  API anahtarı buraya YAZILMAZ; kullanıcı arayüzden girer
//  ve tarayıcının localStorage'ına kaydedilir.
// ============================================================

// Geriye dönük uyumluluk için boş stub'lar
function getApiKey()    { return localStorage.getItem('openai_api_key') || null; }
function getApiConfig() { return {}; }
