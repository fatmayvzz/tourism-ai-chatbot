# OpenAI API Test Script (PowerShell)
# Kullanım: .\test-api.ps1

$apiKey = $env:OPENAI_API_KEY

Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "  OpenAI API Anahtar Test Aracı" -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🔍 API Anahtarı Test Ediliyor..." -ForegroundColor Yellow
Write-Host ""
$maskedKey = $apiKey.Substring(0, 20) + "..." + $apiKey.Substring($apiKey.Length - 10)
Write-Host "API Anahtarı: $maskedKey" -ForegroundColor Gray
Write-Host "------------------------------------------------------------" -ForegroundColor Gray

$body = @{
    model = "gpt-3.5-turbo"
    messages = @(
        @{
            role = "system"
            content = "Sadece 'OK' yaz."
        },
        @{
            role = "user"
            content = "test"
        }
    )
    max_tokens = 10
    temperature = 0.3
} | ConvertTo-Json -Depth 10

$headers = @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $apiKey"
}

try {
    $startTime = Get-Date
    
    $response = Invoke-RestMethod -Uri "https://api.openai.com/v1/chat/completions" `
        -Method Post `
        -Headers $headers `
        -Body $body `
        -TimeoutSec 15 `
        -ErrorAction Stop
    
    $endTime = Get-Date
    $responseTime = ($endTime - $startTime).TotalMilliseconds
    
    Write-Host ""
    Write-Host "📊 Test Sonuçları:" -ForegroundColor Cyan
    Write-Host "------------------------------------------------------------" -ForegroundColor Gray
    Write-Host "HTTP Durum Kodu: 200 OK" -ForegroundColor Green
    Write-Host "Yanıt Süresi: $([math]::Round($responseTime, 0)) ms" -ForegroundColor Green
    Write-Host ""
    Write-Host "✅ BAŞARILI - API Anahtarı Çalışıyor!" -ForegroundColor Green
    Write-Host "------------------------------------------------------------" -ForegroundColor Gray
    Write-Host "Model: $($response.model)" -ForegroundColor White
    Write-Host "Kullanılan Token: $($response.usage.total_tokens)" -ForegroundColor White
    Write-Host "Yanıt: $($response.choices[0].message.content)" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 Bu API anahtarını uygulamanızda kullanabilirsiniz!" -ForegroundColor Cyan
    
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    
    Write-Host ""
    Write-Host "📊 Test Sonuçları:" -ForegroundColor Cyan
    Write-Host "------------------------------------------------------------" -ForegroundColor Gray
    
    if ($statusCode -eq 401) {
        Write-Host "HTTP Durum Kodu: 401 Unauthorized" -ForegroundColor Red
        Write-Host ""
        Write-Host "❌ HATA - Geçersiz API Anahtarı!" -ForegroundColor Red
        Write-Host "------------------------------------------------------------" -ForegroundColor Gray
        Write-Host "API anahtarınız geçersiz veya süresi dolmuş." -ForegroundColor Yellow
        Write-Host "Lütfen OpenAI hesabınızdan yeni bir anahtar oluşturun." -ForegroundColor Yellow
    }
    elseif ($statusCode -eq 429) {
        Write-Host "HTTP Durum Kodu: 429 Too Many Requests" -ForegroundColor Red
        Write-Host ""
        Write-Host "⚠️  UYARI - Rate Limit Aşıldı!" -ForegroundColor Yellow
        Write-Host "------------------------------------------------------------" -ForegroundColor Gray
        Write-Host "API limiti aşıldı. Lütfen birkaç dakika bekleyin." -ForegroundColor Yellow
        Write-Host ""
        Write-Host "💡 Çözüm: Uygulamanız otomatik olarak yerel veri moduna geçecek." -ForegroundColor Cyan
    }
    elseif ($statusCode -eq 403) {
        Write-Host "HTTP Durum Kodu: 403 Forbidden" -ForegroundColor Red
        Write-Host ""
        Write-Host "❌ HATA - Erişim İzni Yok!" -ForegroundColor Red
        Write-Host "------------------------------------------------------------" -ForegroundColor Gray
        Write-Host "Bu API anahtarının erişim izni yok." -ForegroundColor Yellow
    }
    else {
        Write-Host "HTTP Durum Kodu: $statusCode" -ForegroundColor Red
        Write-Host ""
        Write-Host "❌ HATA - Bağlantı Sorunu" -ForegroundColor Red
        Write-Host "------------------------------------------------------------" -ForegroundColor Gray
        Write-Host "Hata Mesajı: $($_.Exception.Message)" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "💡 İnternet bağlantınızı kontrol edin." -ForegroundColor Cyan
    }
}

Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan

