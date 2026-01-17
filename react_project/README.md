# Jobi - React Template

Bu proje, Jobi HTML template'inin React (JSX) formatına dönüştürülmüş versiyonudur.

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Asset dosyalarını kopyalayın:
   - `jobihtml-10/jobihtml-10/Jobi - Responsive Job Board HTML Template/Template/jobi/css/` klasörünü `public/css/` klasörüne kopyalayın
   - `jobihtml-10/jobihtml-10/Jobi - Responsive Job Board HTML Template/Template/jobi/images/` klasörünü `public/images/` klasörüne kopyalayın
   - `jobihtml-10/jobihtml-10/Jobi - Responsive Job Board HTML Template/Template/jobi/fonts/` klasörünü `public/fonts/` klasörüne kopyalayın
   - `jobihtml-10/jobihtml-10/Jobi - Responsive Job Board HTML Template/Template/jobi/vendor/` klasörünü `public/vendor/` klasörüne kopyalayın
   - `jobihtml-10/jobihtml-10/Jobi - Responsive Job Board HTML Template/Template/jobi/js/` klasörünü `public/js/` klasörüne kopyalayın

3. Projeyi çalıştırın:
```bash
npm start
```

## Proje Yapısı

```
src/
├── components/          # Ortak bileşenler (Header, Footer, Preloader, vb.)
├── pages/              # Sayfa bileşenleri
│   ├── jobs/          # İş sayfaları
│   ├── candidates/    # Aday sayfaları
│   ├── company/       # Şirket sayfaları
│   ├── blog/          # Blog sayfaları
│   └── dashboard/     # Dashboard sayfaları
└── App.jsx            # Ana uygulama ve routing
```

## Dönüştürülen Sayfalar

Tüm HTML sayfaları React bileşenlerine (.jsx) dönüştürülmüştür:

- ✅ Ana sayfa (Home) - Tam dönüşüm yapıldı
- ✅ Tüm sayfa bileşenleri oluşturuldu (placeholder olarak)
- ✅ Routing yapılandırıldı
- ✅ Ortak bileşenler (Header, Footer, Preloader, ScrollTop) oluşturuldu

## Notlar

- Ana sayfa (Home.jsx) tam olarak dönüştürülmüştür
- Diğer sayfalar placeholder olarak oluşturulmuştur ve HTML içeriklerinin dönüştürülmesi gerekmektedir
- Tüm `<a href>` etiketleri `<Link to>` olarak değiştirilmiştir
- Tüm `class` öznitelikleri `className` olarak değiştirilmiştir
- Görsel yolları `/images/` olarak güncellenmiştir

## Sonraki Adımlar

1. Asset dosyalarını kopyalayın (yukarıdaki kurulum adımlarına bakın)
2. Her sayfa bileşenini ilgili HTML dosyasından içerikle doldurun
3. JavaScript işlevselliğini React hooks'a dönüştürün
4. Test edin ve gerekli düzeltmeleri yapın
