# Discord Müzik Botu

Bu, Node.js ve discord.js kullanılarak oluşturulmuş basit bir Discord müzik botudur. YouTube üzerinden müzik çalma, durdurma, geçme ve kuyraklama özelliklerine sahiptir.

## Kurulum ve Çalıştırma

1.  **Gereksinimler**:
    *   Node.js (LTS sürümü)
    *   FFmpeg (Otomatik olarak `ffmpeg-static` ile kurulur, ancak sisteminizde olması tavsiye edilir)
    *   Bir Discord Bot Token'ı

2.  **Yapılandırma**:
    *   `.env` dosyasını açın ve `DISCORD_TOKEN` kısmına bot tokeninizi yapıştırın.
    *   `config.json` dosyasından botun önekinin (varsayılan: `!`) değiştirebilirsiniz.

3.  **Botu Başlatma**:
    Terminali açın ve proje klasöründe şu komutu çalıştırın:
    ```bash
    node index.js
    ```

## Komutlar

*   `!play <şarkı adı veya link>`: Bir şarkıyı arar ve çalar (veya kuyruğa ekler).
*   `!skip`: Çalan şarkıyı geçer.
*   `!stop`: Müziği durdurur ve kuyruğu temizler.
*   `!pause`: Çalan şarkıyı duraklatır.
*   `!resume`: Duraklatılan şarkıyı devam ettirir.
*   `!queue`: Müzik kuyruğunu gösterir.
*   `!ping`: Botun gecikme süresini ölçer.

## Notlar
*   Yüksek kaliteli ses için Opus kütüphanesi (`libsodium-wrappers`) kullanılmıştır.
*   YouTube yasaklarını aşmak için `play-dl` kütüphanesi kullanılmıştır.
