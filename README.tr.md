# Görsel Arama Galerisi

React ve Vite ile geliştirilmiş responsive bir görsel arama uygulamasıdır. Uygulama, Unsplash üzerinde anahtar kelimeye göre arama yapar, sonuçları galeri yapısında gösterir, daha fazla sonuç yüklemeyi destekler ve seçilen görseli erişilebilir bir modal pencerede açar.

## Özellikler

- Unsplash API üzerinden anahtar kelime ile görsel arama
- Boş arama durumunda toast bildirimi
- Responsive galeri düzeni
- Görsellerde hover ve gölge efektleri
- Sayfalandırmalı "Daha Fazla Yükle" akışı
- Yükleme ve hata durumları
- Karanlık arka planlı görsel modalı
- Modalın `Esc` tuşu veya dış alana tıklama ile kapanması
- API anahtarının Vite ortam değişkeni ile yönetilmesi

## Kullanılan Teknolojiler

- React
- Vite
- Axios
- React Modal
- React Hot Toast
- React Spinners
- CSS Modules

## Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
```

Proje kök dizininde `.env` dosyası oluşturup Unsplash access key değerini ekleyin:

```env
VITE_UNSPLASH_ACCESS_KEY=unsplash_access_key_degeriniz
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Production build alın:

```bash
npm run build
```

Lint kontrolünü çalıştırın:

```bash
npm run lint
```

## Proje Yapısı

```txt
src/
  components/
    App/
    ErrorMessage/
    ImageCard/
    ImageGallery/
    ImageModal/
    LoadMoreBtn/
    Loader/
    SearchBar/
  image-api.js
  index.css
  main.jsx
```

Her arayüz bileşeni kendi klasörü içinde JSX dosyası ve CSS module dosyası ile tutulur.

## Ortam Değişkeni

Unsplash API anahtarı şu değişken üzerinden okunur:

```txt
VITE_UNSPLASH_ACCESS_KEY
```

Vercel üzerinde deploy alırken aynı değişkeni projenin Environment Variables bölümüne eklemek gerekir. Lokal `.env` dosyası Git tarafından takip edilmez.

## API Kullanımı

Uygulama Unsplash `search/photos` endpoint'ini kullanır. Galeri kartlarında `small`, modal pencerede ise `regular` görsel bağlantısı kullanılır.
