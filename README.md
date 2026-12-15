# Dokuz Can · İstanbul

[![Play Now](https://img.shields.io/badge/🎮_PLAY_NOW-Play_in_Browser-success?style=for-the-badge)](https://eraydmry.github.io/Dokuz-Can-Istanbul/)

Karaköy’de akşam oluyor. İstavrit kasaları boş, son vapurun düdüğü duyuluyor. Balıkçı Nuri bugün Pati’yi çağırmadı. Onu en son gören beyaz kedinin adı Martı.

![Karaköy sokaklarından bir oyun görüntüsü](docs/Karakoy.jpg)

## Oynamak için

[Dokuz Can.html](dist/Dokuz%20Can.html) sayfasındaki **Download raw file** düğmesiyle oyunu indir. Dosyayı WebGL 2 destekleyen güncel bir masaüstü tarayıcısında aç. Three.js, dokular, sesler ve yazı tipleri dosyaya dahildir. İnternet bağlantısı gerekmez. Performans düşükse Ayarlar bölümünden Akıcı modunu seç. Mobil cihazlarda yatay ekran daha geniş bir görüş alanı sunar.

| Hareket | Tuş |
| --- | --- |
| Yürü ve koş | W A S D ve Shift |
| Etrafına bak | Fareyi sürükle veya ok tuşlarını kullan |
| Yaklaş ve uzaklaş | Fare tekerleği |
| Etkileşime gir veya sonraki basamağa atla | E |
| Zıpla | Boşluk |
| Miyavla | F |
| Koku izi ara | Q |
| Sessizce yürü | C basılı |
| Otur | X |
| Harita ve günlük | M |
| Fotoğraf modu | P |
| Fotoğraf modunda kadrajı yükselt veya alçalt | Yukarı ve aşağı okları |
| Fotoğraf düğmelerini gizle | H |
| Fotoğrafı PNG olarak kaydet | Enter |
| Duraklat veya geri dön | Esc |

İlerleme tarayıcıdaki yerel depolamaya kaydedilir. Oyunu aynı dosya konumunda ve aynı tarayıcı profilinde aç. Gizli pencerede kayıtlar pencere kapanınca kaybolabilir. Ana menüde ve duraklatma ekranında Ayarlar üzerinden yeni oyuna dönülebilir. Sıkışırsan duraklatma menüsündeki **Güvenli yere dön** seçeneğini kullan.

## Mahalle sırları

- M ile haritayı aç. Haritaya tıklayarak kendi hedefini belirle. Q kısa süreli bir koku izi gösterir.
- Rıhtıma bakan cephelerdeki ahşap kasalardan çatılara çıkılır. E ile her seferinde bir basamak ilerle. Çatılar arasında dar ahşap köprüler bulunur.
- Haritadaki yeşil halkalarda üç süreli parkur başlar. Pembe noktalar manzara, mavi noktalar nazar boncuğudur.
- Her iki iskelede de balık tutabilirsin. Balık altın halkanın ortasındayken üç kez isabet ettir. Teslimata ara vermek için duraklatma menüsünden **Tasmalar ve balık defteri** seçeneğine gir.
- Galata’daki kırmızı tramvaya binmek için yanına yaklaş. Yolculuktan E veya Boşluk ile ayrıl.
- Haritanın sağ üstündeki iskelenin en ucundan Kız Kulesi’ne vapur kalkar. Ana görevler burada bekler. Zamanlı parkur, teslimat veya eşlik görevi varsa önce onu tamamla. Adanın iskelesinden geri dönebilirsin.
- Hikâyeden sonra mektupların ipuçlarını günlükte bulabilirsin. Yeni tüy renkleri, saat ve hava seçenekleri Pati’nin defterinde açılır.

Sokaklar, mesafeler, tramvay ve vapur güzergâhları oyun için kurgulandı. İstanbul’un birebir coğrafi modelini temsil etmez.

## Geliştirme

Kaynak paketinin kökünde Node.js ve npm ile aşağıdaki komutları çalıştır.

```sh
npm ci
npm run build
```

Oynanabilir dosya `dist/Dokuz Can.html` konumunda oluşur. Kaynak kod ortak bir JavaScript kapsamını paylaşır. Derleme sırası `build.cjs` dosyasındadır.

| Dosyalar | İçerik |
| --- | --- |
| index.html, ui.js, main.js | Türkçe arayüz, giriş denetimleri, menüler ve oyun döngüsü |
| render.js, world.js, city.js, skyline.js | Sahne, ışıklar, gölgeler, su, binalar ve hareketli sokaklar |
| anatomy.js, cat.js | Kedi anatomisi, tüyler, eklemler ve yürüyüş |
| paths.js, play.js | Çarpışmalar, hareket, kamera, koku izi ve kayıt |
| tale.js, letters.js, side.js | Hikâye, günlük, keşif, balık ve ödüller |
| tram.js, ada.js, mirrors.js | Tramvay, vapur, Kız Kulesi ve ışık bulmacası |
| sound.js | Web Audio ile üretilen müzik ve ses efektleri |
| assets | Proje için oluşturulmuş görseller ve malzeme dokuları |

Three.js MIT, Cormorant Garamond ve Manrope SIL Open Font License ile dağıtılır. Lisans metinleri derlenen HTML dosyasının sonunda ve kaynak paketindeki lisans klasöründedir.
