'use strict';
const model={
  "categories": [
    {
      "id": 1,
      "slug": "is-elbiseleri",
      "name": "İş elbiseleri",
      "caption": "Yelek, mont, pantolon ve tulum",
      "cover": 2,
      "ids": [
        2,
        12,
        3,
        5,
        13
      ],
      "desc": "Ekibinizin beden dağılımını girin, kurumsal logo baskısı için fiyat isteyin."
    },
    {
      "id": 2,
      "slug": "kisisel-koruyucu-donanim",
      "name": "Koruyucu donanım",
      "caption": "Baret, iş botu, eldiven ve gözlük",
      "cover": 0,
      "ids": [
        7,
        0,
        4,
        1,
        14,
        15,
        6
      ],
      "desc": "Kişisel koruyucu donanım (KKD) için ürünleri karşılaştırın, ölçü ve adetleri listeleyin."
    },
    {
      "id": 3,
      "slug": "trafik-urunleri",
      "name": "Trafik ürünleri",
      "caption": "Koni, bariyer, levha ve delinatör",
      "cover": 10,
      "ids": [
        10,
        8,
        11,
        23,
        9
      ],
      "desc": "Yol ve otopark projeleriniz için ikaz ve yönlendirme ürünlerini ölçüleriyle birlikte listeleyin."
    },
    {
      "id": 4,
      "slug": "yuksekte-calisma",
      "name": "Yüksekte çalışma",
      "caption": "Emniyet kemeri ve bağlantı ekipmanı",
      "cover": 16,
      "ids": [
        16,
        17
      ],
      "desc": "Projenizde tanımlı ekipmanları seçin. Bağlantı ve sistem uyumunu teknik ekibinizle doğrulayın."
    },
    {
      "id": 5,
      "slug": "isg-levhalari",
      "name": "İSG levhaları",
      "caption": "Zorunluluk ve acil çıkış işaretleri",
      "cover": 18,
      "ids": [
        18,
        19
      ],
      "desc": "İş güvenliği levhaları için sembol, yön ve uygulama detaylarını teklifinize ekleyin."
    },
    {
      "id": 6,
      "slug": "santiye-ve-saha",
      "name": "Şantiye ve saha",
      "caption": "İkaz şeridi, ilk yardım ve yangın ekipmanı",
      "cover": 22,
      "ids": [
        20,
        21,
        22
      ],
      "desc": "Saha düzeni ve acil durum ekipmanı taleplerinizi bir araya getirin."
    }
  ],
  "products": [
    {
      "id": 0,
      "name": "Baret",
      "g": 2,
      "x": 47.5,
      "y": 6.4,
      "desc": "Beyaz iş bareti",
      "opts": null,
      "d": "M671 145L680 75Q703 -12 807 21Q839 33 852 76Q891 90 826 98L729 109L689 142Z",
      "unit": "adet",
      "opt": "Beden",
      "slug": "beyaz-is-guvenligi-bareti",
      "title": "Beyaz iş güvenliği bareti",
      "short": "Şantiye ve fabrika ekipleri için beyaz baret.",
      "copy": "Baş koruyucu seçerken sahadaki riskleri ve birlikte kullanılan gözlük ya da kulaklığı belirtin. İçlik ayarı ve çene bağı ihtiyacını satış ekibine iletin.",
      "terms": "Şantiye bareti, koruyucu kask, kafa koruyucu, iş güvenliği ekipmanı, baret fiyatları",
      "ask": "Renk, adet, baş ölçüsü ve istenen aksesuarlar",
      "type": "Baş koruma",
      "color": "Beyaz",
      "image": "gorseller/beyaz-is-guvenligi-bareti.webp",
      "relatedColors": []
    },
    {
      "id": 1,
      "name": "Koruyucu gözlük",
      "g": 2,
      "x": 61,
      "y": 11.7,
      "desc": "Şeffaf camlı iş gözlüğü",
      "opts": null,
      "d": "M703 121L786 99L852 104L852 136L819 130L798 141L768 138L751 119L720 134Z",
      "unit": "adet",
      "opt": "Beden",
      "slug": "seffaf-koruyucu-is-gozlugu",
      "title": "Şeffaf koruyucu iş gözlüğü",
      "short": "Atölye ve saha kullanımı için şeffaf iş güvenliği gözlüğü.",
      "copy": "Göz koruyucu seçimi için yapılan işlemi ve maruz kalınan riski açıklayın. Numaralı gözlük üzerine takılan bir modele ihtiyacınız varsa talebinize ekleyin.",
      "terms": "Koruyucu gözlük, şeffaf işçi gözlüğü, göz koruyucu",
      "ask": "Kullanım alanı, cam tercihi, diğer ekipmanlar ve adet",
      "type": "Göz koruma",
      "color": "Şeffaf",
      "image": "gorseller/seffaf-koruyucu-is-gozlugu.webp",
      "relatedColors": []
    },
    {
      "id": 2,
      "name": "Turuncu ikaz yeleği",
      "g": 1,
      "x": 47,
      "y": 36.5,
      "desc": "Turuncu, reflektör şeritli ikaz yeleği",
      "opts": [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL"
      ],
      "d": "M535 325Q568 232 672 216L788 343L805 283L867 251Q917 288 882 376L870 436L839 499L852 544L829 520L775 481L719 460L641 419Q669 336 595 252L559 285Z M523 483L613 480L576 524L497 594L502 542Z M845 549L859 592L839 629L752 619L752 561L784 615L824 607Z",
      "unit": "adet",
      "opt": "Beden",
      "slug": "turuncu-reflektorlu-ikaz-yelegi",
      "title": "Turuncu fosforlu ikaz yeleği",
      "short": "Reflektör şeritli turuncu iş yeleği. Toplu alımda beden ve logo seçeneklerini sorun.",
      "copy": "Yelekleri ekibinizin bedenlerine göre dağıtın. Göğüs ve sırt baskısı için logo konumunu ve ölçüsünü teklif notuna yazabilirsiniz.",
      "terms": "Turuncu reflektörlü yelek, fosforlu iş yeleği, güvenlik kıyafeti, iş güvenliği yeleği",
      "ask": "Renk, beden başına adet, cep ve logo baskısı tercihi",
      "type": "İkaz yelekleri",
      "color": "Turuncu",
      "image": "gorseller/turuncu-reflektorlu-ikaz-yelegi.webp",
      "relatedColors": [
        2,
        12
      ]
    },
    {
      "id": 3,
      "name": "İş montu",
      "g": 1,
      "x": 65.5,
      "y": 35.8,
      "desc": "Dik yakalı, fermuarlı iş montu",
      "opts": [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL"
      ],
      "d": "M593 250Q652 290 644 412L743 467L705 487L565 506Q497 509 518 392L543 310Z M888 278L970 310L1043 335L1155 336L1151 400L1049 420L891 403Z M670 212L690 175L850 213L870 252L781 321Z",
      "unit": "adet",
      "opt": "Beden",
      "slug": "siyah-is-montu",
      "title": "Siyah iş montu",
      "short": "Fermuarlı, dik yakalı iş elbisesi. Ekipler için beden bazında teklif alın.",
      "copy": "Mevsimlik iş ceketi ve kışlık iş montu taleplerinizde çalışma ortamını, iç katman tercihini ve bedenleri belirtin. Kurumsal iş kıyafeti için baskı alanını ve logo ölçüsünü paylaşın.",
      "terms": "Kışlık iş montu, işçi montu, kurumsal iş elbisesi",
      "ask": "İç veya dış mekân, mevsim, beden dağılımı ve baskı",
      "type": "Montlar",
      "color": "Siyah",
      "image": "gorseller/siyah-is-montu.webp",
      "relatedColors": []
    },
    {
      "id": 4,
      "name": "İş eldiveni",
      "g": 2,
      "x": 79,
      "y": 35.7,
      "desc": "Gri ve siyah koruyucu eldiven",
      "opts": [
        "7",
        "8",
        "9",
        "10",
        "11"
      ],
      "d": "M1144 381L1161 346L1204 342L1258 350L1288 389L1283 439L1250 427L1234 391L1224 416L1172 395Z M726 499L770 478L828 523L842 582L814 613L773 601L770 561Z",
      "unit": "çift",
      "opt": "Beden",
      "slug": "koruyucu-is-eldiveni",
      "title": "Koruyucu iş eldiveni",
      "short": "Gri ve siyah işçi eldiveni. Çift sayısına ve bedene göre teklif alın.",
      "copy": "Eldivenin kaplama ve koruma özellikleri yapılan işe göre değişir. Satış ekibine taşınan malzemeyi, temas edilen yüzeyi ve işyerinizin belirlediği koruma düzeyini iletin.",
      "terms": "İş güvenliği eldiveni, işçi eldiveni, el koruyucu",
      "ask": "Yapılan iş, istenen koruma düzeyi, beden ve çift sayısı",
      "type": "El koruma",
      "color": "Gri",
      "image": "gorseller/koruyucu-is-eldiveni.webp",
      "relatedColors": []
    },
    {
      "id": 5,
      "name": "İş pantolonu",
      "g": 1,
      "x": 37.8,
      "y": 59.6,
      "desc": "Kargo cepli iş pantolonu",
      "opts": [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL"
      ],
      "d": "M496 597L596 509L657 469L726 484L751 609L842 638L926 710L946 834L883 877L746 876L753 764L620 790L560 728L505 675Z",
      "unit": "adet",
      "opt": "Beden",
      "slug": "kargo-cepli-is-pantolonu",
      "title": "Kargo cepli iş pantolonu",
      "short": "Yan cepli siyah işçi pantolonu. İş kıyafeti takımları için beden seçin.",
      "copy": "Atölye veya şantiye ekibinizin iş pantolonlarında aradığı cep düzenini ve dizlik yuvası ihtiyacını belirtin. Takım siparişinde üst ve alt bedenleri ayrı bildirebilirsiniz.",
      "terms": "İş elbisesi altı, kargo iş pantolonu, cepli işçi pantolonu",
      "ask": "Bel ölçüsü, paça boyu, cep tercihi ve adet",
      "type": "Pantolonlar",
      "color": "Siyah",
      "image": "gorseller/kargo-cepli-is-pantolonu.webp",
      "relatedColors": []
    },
    {
      "id": 6,
      "name": "Koruyucu dizlik",
      "g": 2,
      "x": 57.8,
      "y": 77,
      "desc": "Diz koruyucu",
      "opts": [
        "S",
        "M",
        "L",
        "XL"
      ],
      "d": "M786 755L888 779L941 795L942 847L904 880L812 873L779 831Z M624 487L690 465L737 498L748 596L660 616L626 579Z",
      "unit": "çift",
      "opt": "Beden",
      "slug": "koruyucu-is-dizligi",
      "title": "Koruyucu iş dizliği",
      "short": "Zemin uygulamalarında kullanılan diz koruyucu. Çift olarak teklif alın.",
      "copy": "Döşeme ve montaj işlerinde kullanılan dizliklerde bağlantı biçimi önemlidir. Pantolon içine yerleştirilen veya dıştan kayışla takılan bir model aradığınızı belirtin.",
      "terms": "İşçi dizliği, inşaat dizliği, diz koruyucu",
      "ask": "Zemin türü, bağlantı biçimi, beden ve çift sayısı",
      "type": "Diz koruma",
      "color": "Siyah",
      "image": "gorseller/koruyucu-is-dizligi.webp",
      "relatedColors": []
    },
    {
      "id": 7,
      "name": "İş botu",
      "g": 2,
      "x": 46.8,
      "y": 89.8,
      "desc": "Bağcıklı, yüksek bilekli iş botu",
      "opts": [
        "36",
        "37",
        "38",
        "39",
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46",
        "47",
        "48"
      ],
      "d": "M631 800L731 766L749 850L799 895L842 919L845 966L802 983L639 954L615 928Z",
      "unit": "çift",
      "opt": "Numara",
      "slug": "is-guvenligi-botu",
      "title": "İş güvenliği botu",
      "short": "Bağcıklı siyah işçi botu. Numara dağılımına göre toplu fiyat isteyin.",
      "copy": "İş ayakkabısı veya yüksek bilekli bot seçerken saha koşullarını ve risk değerlendirmesinde belirlenen sınıfı paylaşın. Burun koruması veya taban özelliği gerekiyorsa model belgesinden doğrulayın.",
      "terms": "İş botu, işçi botu, koruyucu iş ayakkabısı",
      "ask": "Numara başına çift sayısı, zemin ve gereken koruma sınıfı",
      "type": "İş ayakkabısı ve bot",
      "color": "Siyah",
      "image": "gorseller/is-guvenligi-botu.webp",
      "relatedColors": []
    },
    {
      "id": 8,
      "name": "İkaz tabelası",
      "g": 3,
      "x": 19.3,
      "y": 56.8,
      "desc": "Üçgen yol çalışması levhası",
      "opts": [
        "60 cm",
        "75 cm",
        "90 cm"
      ],
      "d": "M106 695L273 364Q301 337 328 361L486 676Q498 709 469 714L128 733Q93 733 106 695Z M124 729L158 733L95 826L65 825Z M445 715L474 713L517 795L485 802Z",
      "unit": "adet",
      "opt": "Ölçü",
      "slug": "yol-calismasi-ikaz-tabelasi",
      "title": "Yol çalışması ikaz tabelası",
      "short": "Üçgen trafik levhası ve ayaklı yol çalışması tabelası için ölçü seçin.",
      "copy": "Geçici çalışma alanı için trafik uyarı levhası isterken projenizdeki sembolü, ebatları ve yansıtıcı yüzey beklentisini belirtin. Sabit direk ya da taşınabilir ayak talebinizi ekleyin.",
      "terms": "Yol çalışması levhası, üçgen uyarı tabelası, trafik işareti",
      "ask": "Levha kodu veya görseli, ebat, malzeme ve sabitleme biçimi",
      "type": "Trafik levhaları",
      "color": "Kırmızı beyaz",
      "image": "gorseller/yol-calismasi-ikaz-tabelasi.webp",
      "relatedColors": []
    },
    {
      "id": 9,
      "name": "İkaz lambası",
      "g": 3,
      "x": 19.6,
      "y": 25.6,
      "desc": "Sarı uyarı lambası",
      "opts": null,
      "d": "M259 251Q278 193 329 231Q369 292 311 307L320 349L268 347L275 299Q249 281 259 251Z",
      "unit": "adet",
      "opt": "Ölçü",
      "slug": "sari-ikaz-lambasi",
      "title": "Sarı ikaz lambası",
      "short": "Yol çalışmaları için sarı uyarı lambası ve trafik flaşörü seçenekleri.",
      "copy": "Trafik lambası ve ikaz flaşörü talebinizde nerede kullanacağınızı belirtin. Koni, levha veya bariyere takılacak ürünlerde bağlantı ölçüsünü ve enerji kaynağını birlikte kontrol edin.",
      "terms": "Sarı flaşör, yol ikaz lambası, trafik uyarı lambası",
      "ask": "Besleme türü, montaj yeri, ışık modu ve adet",
      "type": "İkaz lambaları",
      "color": "Sarı",
      "image": "gorseller/sari-ikaz-lambasi.webp",
      "relatedColors": []
    },
    {
      "id": 10,
      "name": "Trafik konisi",
      "g": 3,
      "x": 80.5,
      "y": 67.5,
      "desc": "Turuncu, reflektör şeritli trafik konisi",
      "opts": [
        "50 cm",
        "75 cm",
        "90 cm"
      ],
      "d": "M1220 398L1241 398L1268 444L1350 832L1400 852L1417 887L1381 909L1120 914L1088 895L1092 851L1134 829Z",
      "unit": "adet",
      "opt": "Ölçü",
      "slug": "reflektorlu-trafik-konisi",
      "title": "Reflektörlü trafik konisi",
      "short": "Turuncu beyaz trafik dubası. Yükseklik ve adede göre fiyat alın.",
      "copy": "Otopark, depo girişi ve çalışma alanları için koni siparişinde yükseklik, taban ağırlığı ve reflektif bant sayısını belirtin. Üzerine flaşör takacaksanız bağlantı uyumunu sorun.",
      "terms": "Trafik dubası, yol konisi, otopark dubası, reflektif koni",
      "ask": "Yükseklik, taban tipi, bant sayısı ve adet",
      "type": "Koni ve dubalar",
      "color": "Turuncu",
      "image": "gorseller/reflektorlu-trafik-konisi.webp",
      "relatedColors": []
    },
    {
      "id": 11,
      "name": "Trafik bariyeri",
      "g": 3,
      "x": 92,
      "y": 44.6,
      "desc": "Kırmızı beyaz yol bariyeri",
      "opts": null,
      "d": "M1327 430L1536 376L1536 681L1492 671L1497 637L1370 614L1369 644L1319 638L1345 602Z",
      "unit": "adet",
      "opt": "Ölçü",
      "slug": "kirmizi-beyaz-trafik-bariyeri",
      "title": "Kırmızı beyaz trafik bariyeri",
      "short": "Şantiye ve geçici alan ayrımı için taşınabilir yol bariyeri.",
      "copy": "Alan ayırma bariyeri için toplam uzunluğu, zemin tipini ve taşınabilirlik ihtiyacınızı paylaşın. Birleştirilecek modüllerin ölçülerini ve bağlantı tipini satış ekibiyle kontrol edin.",
      "terms": "Yol bariyeri, seyyar bariyer, şantiye çevre bariyeri",
      "ask": "Toplam hat uzunluğu, malzeme, ayak tipi ve adet",
      "type": "Bariyerler",
      "color": "Kırmızı beyaz",
      "image": "gorseller/kirmizi-beyaz-trafik-bariyeri.webp",
      "relatedColors": []
    },
    {
      "id": 12,
      "name": "Yeşil ikaz yeleği",
      "desc": "Reflektör şeritli, fosforlu yeşil iş yeleği. Logo baskısı için teklif alın.",
      "opts": [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL"
      ],
      "unit": "adet",
      "opt": "Beden",
      "slug": "yesil-fosforlu-ikaz-yelegi",
      "title": "Yeşil fosforlu ikaz yeleği",
      "short": "Reflektör şeritli, fosforlu yeşil iş yeleği. Logo baskısı için teklif alın.",
      "copy": "Yelek talebinizde baskının sırt veya göğüste olacağını belirtin. Farklı ekipler için turuncu ve yeşil yelekleri aynı listede ayrı ayrı planlayabilirsiniz.",
      "terms": "Yeşil reflektörlü yelek, fosforlu yeşil yelek, iş güvenliği yeleği, güvenlik kıyafeti",
      "ask": "Renk, beden dağılımı ve baskı yeri",
      "g": 1,
      "type": "İkaz yelekleri",
      "color": "Fosforlu yeşil",
      "image": "gorseller/yesil-fosforlu-ikaz-yelegi.webp",
      "relatedColors": [
        2,
        12
      ]
    },
    {
      "id": 13,
      "name": "İş tulumu",
      "desc": "Uzun kollu ve reflektör şeritli tek parça iş kıyafeti.",
      "opts": [
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "2XL",
        "3XL"
      ],
      "unit": "adet",
      "opt": "Beden",
      "slug": "lacivert-is-tulumu",
      "title": "Lacivert iş tulumu",
      "short": "Uzun kollu ve reflektör şeritli tek parça iş kıyafeti.",
      "copy": "İş tulumunu kullanacak ekibin bedenlerini, cep ihtiyacını ve mevsim tercihini paylaşın. Nakış veya baskı için logo konumunu bildirin.",
      "terms": "İşçi tulumu, reflektörlü tulum, kurumsal iş elbisesi",
      "ask": "Beden, adet, kumaş tercihi ve logo",
      "g": 1,
      "type": "Tulumlar",
      "color": "Lacivert",
      "image": "gorseller/lacivert-is-tulumu.webp",
      "relatedColors": []
    },
    {
      "id": 14,
      "name": "Koruyucu kulaklık",
      "desc": "Baş bantlı iş güvenliği kulaklığı için teklif alın.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "koruyucu-kulaklik",
      "title": "Gürültü önleyici kulaklık",
      "short": "Baş bantlı iş güvenliği kulaklığı için teklif alın.",
      "copy": "İşyerinizin istediği ses azaltma değerini ve baretle birlikte kullanım ihtiyacını bildirin. Modelin teknik belgesini isteyin.",
      "terms": "İş kulaklığı, kulak koruyucu, KKD kulaklık",
      "ask": "Gerekli ses azaltma değeri, kullanım biçimi ve adet",
      "g": 2,
      "type": "Kulak koruma",
      "color": "Siyah",
      "image": "gorseller/koruyucu-kulaklik.webp",
      "relatedColors": []
    },
    {
      "id": 15,
      "name": "Toz maskesi",
      "desc": "Solunum koruyucu maske talebinize istenen sınıfı ekleyin.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "toz-maskesi",
      "title": "Kupa tipi toz maskesi",
      "short": "Solunum koruyucu maske talebinize istenen sınıfı ekleyin.",
      "copy": "Toz maskesi için işyerinizde tanımlanan partikül türünü ve koruma sınıfını paylaşın. Teklifte model bilgisini ve ambalaj adedini kontrol edin.",
      "terms": "Partikül maskesi, solunum koruyucu, işçi maskesi",
      "ask": "Koruma sınıfı, model ve adet",
      "g": 2,
      "type": "Solunum koruma",
      "color": "Beyaz",
      "image": "gorseller/toz-maskesi.webp",
      "relatedColors": []
    },
    {
      "id": 16,
      "name": "Emniyet kemeri",
      "desc": "Tam vücut kemer talebiniz için kullanım alanını paylaşın.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "parasut-tipi-emniyet-kemeri",
      "title": "Paraşüt tipi emniyet kemeri",
      "short": "Tam vücut kemer talebiniz için kullanım alanını paylaşın.",
      "copy": "Bağlantı noktalarını, beden ihtiyacını ve mevcut sistemle uyum şartlarını iş güvenliği uzmanınızla belirleyin. Ürün belgesini ve model bilgisini isteyin.",
      "terms": "Yüksekte çalışma kemeri, tam vücut emniyet kemeri",
      "ask": "Sistem özellikleri, beden bilgisi ve adet",
      "g": 4,
      "type": "Emniyet kemerleri",
      "color": "Siyah",
      "image": "gorseller/parasut-tipi-emniyet-kemeri.webp",
      "relatedColors": []
    },
    {
      "id": 17,
      "name": "Çift kollu lanyard",
      "desc": "Çift kancalı bağlantı ekipmanı için fiyat isteyin.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "cift-kollu-lanyard",
      "title": "Çift kollu lanyard",
      "short": "Çift kancalı bağlantı ekipmanı için fiyat isteyin.",
      "copy": "Teklifte kanca açıklığı, istenen bağlantı uzunluğu ve sisteminizin gerektirdiği diğer bileşenleri belirtin. Görsel üzerinden uyum varsaymayın.",
      "terms": "Yüksekte çalışma bağlantı ekipmanı, çift kancalı lanyard",
      "ask": "Uzunluk, kanca tipi, sistem şartları ve adet",
      "g": 4,
      "type": "Bağlantı ekipmanı",
      "color": "Siyah",
      "image": "gorseller/cift-kollu-lanyard.webp",
      "relatedColors": []
    },
    {
      "id": 18,
      "name": "Baret levhası",
      "desc": "Mavi zeminli, dairesel baş koruyucu işareti.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "baret-tak-levhasi",
      "title": "Baret tak levhası",
      "short": "Mavi zeminli, dairesel baş koruyucu işareti.",
      "copy": "Levhanın monte edileceği yüzeyi ve istenen çapı yazın. İç ve dış mekân levhaları için malzeme seçeneklerini sorun.",
      "terms": "Baret takınız tabelası, zorunluluk işareti, iş güvenliği levhası",
      "ask": "Çap, montaj zemini, malzeme ve adet",
      "g": 5,
      "type": "Zorunluluk levhaları",
      "color": "Mavi",
      "image": "gorseller/baret-tak-levhasi.webp",
      "relatedColors": []
    },
    {
      "id": 19,
      "name": "Acil çıkış levhası",
      "desc": "Yeşil zeminli, sağ ok işaretli yönlendirme levhası.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "saga-acil-cikis-levhasi",
      "title": "Sağa yönlü acil çıkış levhası",
      "short": "Yeşil zeminli, sağ ok işaretli yönlendirme levhası.",
      "copy": "Planınızdaki yönleri ve her yön için gereken adedi bildirin. Farklı yüzey ve aydınlatma seçenekleri için proje detaylarını paylaşın.",
      "terms": "Acil çıkış tabelası, kaçış yönü levhası, sağ ok",
      "ask": "Yön, ebat, yüzey tipi ve adet",
      "g": 5,
      "type": "Acil çıkış levhaları",
      "color": "Yeşil",
      "image": "gorseller/saga-acil-cikis-levhasi.webp",
      "relatedColors": []
    },
    {
      "id": 20,
      "name": "İkaz şeridi",
      "desc": "Şantiye ve saha çevresi için rulo ikaz bandı.",
      "opts": null,
      "unit": "rulo",
      "opt": "Beden",
      "slug": "kirmizi-beyaz-ikaz-seridi",
      "title": "Kırmızı beyaz ikaz şeridi",
      "short": "Şantiye ve saha çevresi için rulo ikaz bandı.",
      "copy": "Toplam hat uzunluğunuzu ve kaç rulo istediğinizi belirtin. Fiyat karşılaştırması için her rulodaki metreyi sorun.",
      "terms": "Emniyet şeridi, uyarı bandı, şantiye şeridi",
      "ask": "En, rulo uzunluğu ve rulo sayısı",
      "g": 6,
      "type": "İkaz şeritleri",
      "color": "Kırmızı beyaz",
      "image": "gorseller/kirmizi-beyaz-ikaz-seridi.webp",
      "relatedColors": []
    },
    {
      "id": 21,
      "name": "İlk yardım dolabı",
      "desc": "İşyeri ve şantiyeler için beyaz ilk yardım dolabı.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "ilk-yardim-dolabi",
      "title": "Duvar tipi ilk yardım dolabı",
      "short": "İşyeri ve şantiyeler için beyaz ilk yardım dolabı.",
      "copy": "Beklediğiniz dolap ölçülerini ve raf düzenini paylaşın. Dolabın boş veya içeriğiyle birlikte fiyatlandırılmasını istediğinizi belirtin.",
      "terms": "Ecza dolabı, ilkyardım dolabı, şantiye dolabı",
      "ask": "Ebat, içerik tercihi ve adet",
      "g": 6,
      "type": "İlk yardım",
      "color": "Beyaz",
      "image": "gorseller/ilk-yardim-dolabi.webp",
      "relatedColors": []
    },
    {
      "id": 22,
      "name": "Yangın söndürücü",
      "desc": "Yangın söndürme cihazı için tip ve kapasiteye göre teklif alın.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "yangin-sondurucu",
      "title": "Taşınabilir yangın söndürücü",
      "short": "Yangın söndürme cihazı için tip ve kapasiteye göre teklif alın.",
      "copy": "Projenizde belirtilen söndürücü türünü, kapasiteyi ve adedi paylaşın. Duvar aparatı ve dolap gibi ek taleplerinizi belirtin.",
      "terms": "Yangın tüpü, yangın söndürme cihazı, yangın ekipmanı",
      "ask": "Söndürücü tipi, kapasite, aksesuarlar ve adet",
      "g": 6,
      "type": "Yangın ekipmanı",
      "color": "Kırmızı",
      "image": "gorseller/yangin-sondurucu.webp",
      "relatedColors": []
    },
    {
      "id": 23,
      "name": "Delinatör",
      "desc": "Reflektör şeritli, tabanlı şerit ayırıcı duba.",
      "opts": null,
      "unit": "adet",
      "opt": "Beden",
      "slug": "turuncu-delinator",
      "title": "Turuncu delinatör",
      "short": "Reflektör şeritli, tabanlı şerit ayırıcı duba.",
      "copy": "Otopark ve yol ayrımı için dikme yüksekliğini, zemin türünü ve toplam adedi paylaşın. Montaj aparatlarının teklife dahil olup olmadığını sorun.",
      "terms": "Esnek duba, yol dikmesi, şerit ayırıcı, trafik dubası",
      "ask": "Yükseklik, zemin, montaj ve adet",
      "g": 3,
      "type": "Koni ve dubalar",
      "color": "Turuncu",
      "image": "gorseller/turuncu-delinator.webp",
      "relatedColors": []
    }
  ],
  "featured": [
    2,
    7,
    0,
    10,
    12,
    4,
    3,
    8
  ],
  "presets": [
    [
      "Yol bakım ekibi",
      [
        2,
        0,
        7,
        4,
        10,
        8
      ]
    ],
    [
      "Atölye ekibi",
      [
        1,
        4,
        7,
        13,
        14
      ]
    ],
    [
      "Depo ekibi",
      [
        12,
        7,
        4,
        5
      ]
    ]
  ],
  "status": "Tasarım örnekleri. Stok, teknik belge, ürün modeli ve ölçüler için işletme onayı gerekir."
};
const {products,categories,presets,featured}=model, info=products;
const groups=['Tümü',...categories.map(c=>c.name)];
const iconLibrary={"search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","minus":"<path d=\"M5 12h14\"/>","list-plus":"<path d=\"M16 5H3\"/><path d=\"M11 12H3\"/><path d=\"M16 19H3\"/><path d=\"M18 9v6\"/><path d=\"M21 12h-6\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","trash-2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","store":"<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\"/><path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\"/><path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\"/>","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","navigation":"<polygon points=\"3 11 22 2 13 21 11 13 3 11\"/>","scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","at-sign":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8\"/>","shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>","hard-hat":"<path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\"/><path d=\"M14 6a6 6 0 0 1 6 6v3\"/><path d=\"M4 15v-3a6 6 0 0 1 6-6\"/><rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\"/>","traffic-cone":"<path d=\"M16.05 10.966a5 2.5 0 0 1-8.1 0\"/><path d=\"m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04\"/><path d=\"M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z\"/><path d=\"M9.194 6.57a5 2.5 0 0 0 5.61 0\"/>","book-open":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","external-link":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","building-2":"<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>","arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","zoom-in":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","sliders-horizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>"};
function ic(name){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconLibrary[name]+'</svg>'}

const assets={};
function img(id){const p=products[id];return '<img class="cutout" alt="" src="'+(assets[p.image]||p.image)+'">'}
const branches=[
{title:'İvedik OSB',district:'Yenimahalle',type:'Merkez',place:'Fora İş Merkezi',addr:'Serhat Mahallesi, 1354. Sokak No: 138/60, Fora İş Merkezi, İvedik OSB / Ostim, Yenimahalle, Ankara',lat:39.9937318,lon:32.7587539,query:'Akyol Trafik Fora İş Merkezi Yenimahalle Ankara',note:'Fora İş Merkezi’nde 138/60 numaralı mağazaya gelin.'},
{title:'Ahi Evran OSB',district:'Sincan',type:'Şube',place:'Sinova İş Merkezi',addr:'Ahi Evran OSB Mahallesi, Sinova İş Merkezi No: 4/39, Sincan, Ankara',lat:39.984156,lon:32.5558736,query:'Sinova İş Merkezi Ahi Evran OSB Sincan Ankara',note:'Harita Sinova İş Merkezi’ni gösterir. Mağaza numarası 4/39.'}];
const phone='tel:+905337067067', numText='0533 706 70 67';
const whatsapp=s=>'https://wa.me/905337067067?text='+encodeURIComponent(s||'Merhaba, ürünleriniz hakkında bilgi almak istiyorum.');
const directions=b=>'https://www.google.com/maps/dir/?api=1&destination='+b.lat+','+b.lon;
const official=['https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6331.htm',...['18540','18829'].map(k=>'https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo='+k+'&mevzuatTertip=5&mevzuatTur=KurumVeKurulusYonetmeligi')];
const pageData={
index:['Ana sayfa','Ankara İş Güvenliği, İş Elbiseleri ve Trafik Malzemeleri','Ankara’da iş elbiseleri, iş güvenliği malzemeleri ve trafik malzemeleri. İvedik OSB ve Sincan mağazalarında toptan ve perakende satış, logo baskı, adrese teslimat.'],
subelerimiz:['Şubelerimiz','Ankara Şubeleri | İvedik OSB ve Sincan','Akyol Trafik Yenimahalle Fora İş Merkezi ve Sincan Sinova İş Merkezi adresleri, konumları ve yol tarifi.'],
iletisim:['İletişim','İletişim | Telefon, WhatsApp ve Çalışma Saatleri','Akyol Trafik Ankara için 0533 706 70 67 numarasından arayın veya WhatsApp ile fiyat ve stok bilgisi isteyin.'],
hakkimizda:['Hakkımızda','Hakkımızda | Ankara’da Kurumsal Tedarik','Akyol Trafik’in Ankara’daki toptan ve perakende satış noktalarını, kurumsal iş kıyafeti ve saha malzemesi seçeneklerini keşfedin.'],
'is-guvenligi-mevzuati':['İSG rehberi','İş Güvenliği Mevzuatı | 6331 ve KKD Seçimi','İş güvenliği ekipmanları neye göre belirlenir? Risk değerlendirmesi, KKD seçimi ve işverenin sorumlulukları için kaynaklı rehber.'],
'ankara-is-guvenligi':['Ankara','Ankara İş Güvenliği Malzemeleri ve İş Elbiseleri','Sincan OSB ve İvedik OSB’de iş güvenliği ekipmanı, fosforlu yelek, iş botu, trafik levhası ve duba için şube seçin ve teklif isteyin.']};
info.forEach(p=>pageData[p.slug]=[p.title,p.title+' | Ankara',p.short+' Ankara İvedik ve Sincan mağazaları için fiyat ve stok bilgisi isteyin.']);
const menuKeys=Object.keys(pageData).slice(1,6);
// Ayrı sayfası olan ekranlar: bağlantı gerçek adresi gösterir, tıklayınca teklif listesi silinmesin diye sayfa içinde açılır
const ayriSayfa={iletisim:'/iletisim/',hakkimizda:'/hakkimizda/','is-guvenligi-mevzuati':'/is-guvenligi-rehberi/'};
const pageHref=key=>ayriSayfa[key]||'#'+key;
const navlink=(key,label='',cls='')=>`<a class="${cls}" href="${pageHref(key)}" data-page="${key}">${label||pageData[key][0]}</a>`;
const ext=(url,label,cl='')=>`<a class="${cl}" href="${url.replaceAll('&','&amp;')}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const smallTitle=label=>`<div class="eyebrow"><i></i>${label}</div>`;
const catalogLink=()=>`<button class="primary" data-open="catalog">${ic('layout-grid')}Ürünleri incele</button>`;
const WA='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21.5 11.8a9.4 9.4 0 0 1-14 8.3l-5 1.4 1.4-5a9.4 9.4 0 1 1 17.6-4.7Z"/><path fill="currentColor" stroke="none" d="M8 6.8c.6-.4 1.4-.2 1.6.2l1.1 2.5c.2.6-.8 1.3-1.1 1.7.7 1.4 1.9 2.6 3.5 3.2.6-.5 1.1-1.6 1.7-1.4l2.5 1.2c.4.3.1 1.4-.4 2-1.4 1.7-4.8.6-7.1-1.4C6.5 12 5.9 8.5 8 6.8Z"/></svg>';

function branchMap(){
 const streets=['M-15 233L90 235L172 247L230 247L309 276L417 261L538 211L698 217L860 198','M22 -5L99 97L149 100L174 127L145 176L132 247L138 273L115 346L124 500','M-10 356L177 337L277 301L368 288L512 308L652 364L855 401','M188 -10L207 103L261 160L278 306L296 385L276 500','M-10 428L175 415L274 378L470 365L638 377L851 407','M-10 102L180 160L247 155L359 147L460 196L582 144L833 114','M364 -40L393 88L396 144L442 254L453 304L450 500','M535 0L534 169L510 254L527 372L469 464','M480 335L693 297L787 245L841 260','M595 5L624 183L622 239L657 332L691 488','M825 333L573 286L423 427L341 477','M755 -10L735 168L753 242L820 482'];
 const big=['M-10 58Q143 54 217 84T388 119L546 156Q620 175 694 255L865 351','M311 -40Q310 82 301 117C295 200 351 239 338 287S329 412 379 515','M-20 302L112 286Q189 276 214 302L310 344L458 348Q562 348 660 390L861 459'];
 const pt=b=>[Math.round(420+(b.lon-32.657)*2200),Math.round(219-(b.lat-39.989)*3550)];
 return `<div class="map" id="theMap" data-active="0" aria-label="Ankara şubelerinin şematik haritası"><div class="mapCanvas">
 <svg viewBox="0 0 840 490" preserveAspectRatio="none" aria-hidden="true">
 <defs><pattern id="blocks" width="82" height="59" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="82" height="59" fill="#f1efeb"/><path fill="none" stroke="white" stroke-width="3" d="M0 0H82V59H0ZM34 0V59M0 30H82"/><path fill="#e4e2dc" d="M4 4H30V27H4zM39 6H76V23H39zM5 35H29V54H5zM40 34H53V53H40zM58 35H77V52H58z"/></pattern></defs>
 <rect width="840" height="490" fill="url(#blocks)"/>
 <path fill="#c4d8bd" d="M-5 0H280L295 70L212 99L157 83L44 88L0 66ZM340 0H630L592 73L508 100L402 92ZM301 184l58 3 76-24 23 35-47 46-101 6ZM507 265l89-7 23 19-79 18ZM3 430l128-15 111 78H-8ZM480 396l143-6 71 100H476Z"/>
 <path fill="#90c5d6" d="M335 221Q357 201 390 202T421 187L428 207Q408 223 374 222Z"/>
 <path d="M-4 393Q65 352 111 374T199 375T300 360Q355 377 410 372T502 386L610 405L861 432" fill="none" stroke="#96cbd7" stroke-width="5"/>
 <g fill="none" stroke-linejoin="round"><path stroke="#fff" stroke-width="7" d="${streets.join(' ')}"/><path stroke="#d4d2c9" stroke-width="15" d="${big.join(' ')}"/><path stroke="#fff" stroke-width="11" d="${big.join(' ')}"/><path stroke="#f3c476" stroke-width="6" d="${big.join(' ')}"/>
 <path d="M0 315L124 292L250 339L422 354L650 406L850 466" stroke="#899495" stroke-width="2.5" stroke-dasharray="8 5"/></g>
 <g font-family="Arial,sans-serif" font-weight="700" letter-spacing="1.5" fill="#596665" font-size="19" text-anchor="middle" paint-order="stroke" stroke="#fbfcf9" stroke-width="5"><text x="296" y="146">ERYAMAN</text><text x="172" y="348">SİNCAN</text><text x="424" y="385">ETİMESGUT</text><text x="545" y="269">BATIKENT</text><text x="687" y="320">OSTİM</text><text x="449" y="114" font-size="15" transform="rotate(12 438 105)">İSTANBUL YOLU</text><text x="394" y="235" font-size="15" fill="#405e5c">GÖKSU</text></g>
 </svg>
 ${branches.map((b,i)=>{const [x,y]=pt(b);return `<button class="pin" aria-pressed="${!i}" data-branch="${i}" aria-label="${b.district} şubesini seç" style="left:${100*x/840}%;top:${100*y/490}%"><span>${b.title}</span><i>${ic('store')}</i></button>`}).join('')}</div>
 <span class="mapcap">${ic('map-pin')} Ankara · Şematik harita</span><button class="recenter" data-open="reset" aria-label="İki şubeyi göster">${ic('scan')}</button></div>`
}
function place(b,i){
return `<div class="place ${i?'':'picked'}"><button data-branch="${i}" aria-pressed="${!i}">${ic('map-pin')}<span><small>${b.type} · ${b.district}</small><strong>${b.title}</strong></span>${ic('chevron-down')}</button>
<div class="placebody"><address>${b.addr}</address><p>${b.note}</p><div class="pair">${ext(directions(b),ic('navigation')+'Yol tarifi','primary')}${ext(whatsapp('Merhaba, '+b.district+' mağazanız hakkında bilgi almak istiyorum.'),WA+'WhatsApp','outline')}</div></div></div>`
}
function pageIntro(over,h,desc=''){return `<div class="intro">${smallTitle(over)}<h1>${h}</h1>${desc?'<p>'+desc+'</p>':''}</div>`}
function branchPage(){
return `${pageIntro('Ankara · 2 satış noktası','Şubelerimiz','Size yakın mağazayı haritadan seçin. Yol tarifi için Google Haritalar’ı açabilirsiniz.')}
<div class="locator">${branchMap()}<div class="locations">${branches.map(place).join('')}${navlink('iletisim',ic('clock')+' Çalışma saatleri ve iletişim','minor')}</div></div>`}
function contactPage(){
 return `${pageIntro('Akyol Trafik','İletişim')}
 <div class="contactgrid"><div class="profile"><div class="crop"></div><div class="profileinner"><div class="lineicon">${ic('store')}</div><h2>Akyol Trafik</h2><p>İş güvenliği ekipmanları ve trafik malzemeleri</p><div class="pair"><a class="dark" href="${phone}">${ic('phone')} Ara</a>${ext(whatsapp(),WA+'WhatsApp','primary')}${navlink('subelerimiz',ic('map-pin')+'Konum','outline')}</div>
 <div class="facts"><a href="${phone}">${ic('phone')}<span>Telefon ve WhatsApp<strong>${numText}</strong></span></a>${ext('https://www.instagram.com/akyoltrafik/',ic('at-sign')+'<span>Instagram<strong>@akyoltrafik</strong></span>') }${ext('https://www.akyoltrafik.com/',ic('globe')+'<span>Web sitesi<strong>www.akyoltrafik.com</strong></span>')}</div></div></div>
 <div class="detailsCol"><section class="timing"><h2>${ic('clock')} Çalışma saatleri</h2><div class="row">Pazartesi – Cuma<strong>08.30 – 19.00</strong></div><div class="row">Cumartesi<strong>08.30 – 15.00</strong></div><div class="row">Pazar<strong>Kapalı</strong></div><p>Resmî tatillerde gelmeden önce arayın.</p></section>
 ${branches.map(b=>`<section class="contactplace"><h3>${b.district} · ${b.title}</h3><address>${b.addr}</address>${ext(directions(b),ic('navigation')+' Yol tarifi al','minor')}</section>`).join('')}</div></div>`
}
function aboutPage(){
return `<div class="split"><div>${pageIntro('Hakkımızda','Ankara’da iki şube, <em>tek tedarik noktası.</em>')}
<p>Akyol Trafik olarak İvedik OSB ve Sincan Ahi Evran OSB’de iş elbiseleri, kişisel koruyucu donanımlar ve trafik malzemeleri satıyoruz. Tek bir çift iş botundan bir şantiyenin toplu ekipman listesine kadar farklı ölçekteki talepleri karşılıyoruz.</p>
<p>Satın alma ekibiniz bedenleri, adetleri ve teslim almak istediğiniz şubeyi bize iletebilir. Logo baskılı iş kıyafetleri ve firmanıza özel levhalar için de ölçü ve tasarım bilgileriyle teklif isteyebilirsiniz.</p>
<div class="pair">${navlink('subelerimiz','Şubelerimiz','primary')}${navlink('iletisim','İletişim','outline')}</div></div><div class="aboutphoto" role="img" aria-label="İş montları, baret, eldiven, ikaz yeleği ve koruyucu gözlük"></div></div>
<div class="guides">${[['shirt','İş giyimi','Yelek, mont ve pantolonları ekipteki bedenlere göre listeleyin.'],['hard-hat','Koruyucu donanım','İşyerinizin belirlediği koruma özelliklerini ve ürün ölçülerini paylaşın.'],['traffic-cone','Trafik ekipmanları','Koni, bariyer ve ikaz levhası için proje ölçülerini ekleyin.']].map(([icon,t,d],k)=>`<button data-cat="${k+1}">${ic(icon)}<b>${t}</b><span>${d}</span></button>`).join('')}</div>`
}
const lawSections=[
['Riskleri kim değerlendirir?','6331 sayılı Kanun · Madde 4, 5 ve 10','İşveren, işle ilgili tehlikeleri belirlemek için risk değerlendirmesi yapar veya yaptırır. Önce tehlikeyi giderecek ve kaynağında azaltacak önlemler alınır. Toplu koruma önlemleri kişisel korumadan önce gelir.','Bir depoda yaya ve araç trafiği kesişiyorsa güzergâhların ayrılması gibi önlemler önce değerlendirilir.'],
['Hangi ekipmanlar zorunlu?','KKD Kullanım Yönetmeliği · Madde 2, 5 ve 7','İşveren, diğer önlemlerle yeterince azaltılamayan risklere göre gerekli kişisel koruyucu donanımı (KKD) belirler. Her işyeri için geçerli tek bir ürün listesi yoktur. Özel bir koruma amacı taşımayan sıradan iş elbisesi ve üniforma bu yönetmelikte KKD sayılmaz.','Bir iş montunun koruyucu kıyafet olarak kullanılabilmesi için hedeflenen riske uygunluğu belgelerinden kontrol edilir.'],
['Seçim ve bakım kimin sorumluluğunda?','KKD Kullanım Yönetmeliği · Madde 6 ve 7','İşveren gereken KKD’yi ücretsiz sağlar. Donanım kullanıcıya, çalışma ortamına ve riske uygun olmalıdır. Birlikte kullanılan ekipmanların uyumu, CE işareti ve Türkçe kullanım kılavuzu kontrol edilir. Bakım ve onarım üretici talimatlarına göre yapılır.','Baret ve koruyucu gözlük birlikte takıldığında birinin diğerinin doğru oturmasını engellemediğini kontrol edin.'],
['Eğitim ve doğru kullanım nasıl sağlanır?','6331 sayılı Kanun · Madde 16, 17 ve 19','İşveren çalışanları riskler hakkında bilgilendirir, gerekli eğitimi ve KKD kullanımına ilişkin uygulamalı eğitimi sağlar. Çalışanlar da verilen donanımı eğitim ve talimatlara göre kullanır, korur ve koruyucu önlemlerdeki eksiklikleri bildirir.','Ekipman tesliminde ayarlama, kullanım ve kusur bildirme adımlarını çalışanla birlikte gözden geçirin.'],
['İşyerinde uyarı levhası ne zaman gerekir?','Sağlık ve Güvenlik İşaretleri Yönetmeliği · Madde 5 ve 6','Risk değerlendirmesinde tespit edilen ve diğer tedbirlerle yeterince azaltılamayan riskler için işveren uygun işaretleri bulundurur ve çalışanları anlamları konusunda bilgilendirir.','İşyerindeki levha seçimi ile kamu yolundaki trafik işaretleme projesini ayrı değerlendirin.']];
function lawPage(){return `${pageIntro('İSG rehberi','İş güvenliği mevzuatı','İş güvenliği için yasal olarak hangi ekipmanlar gerekir? Seçim, işyerinin risk değerlendirmesiyle başlar.')}
<div class="readgrid"><div class="laws">${lawSections.map(([q,m,t,e],i)=>`<details ${i===0?'open':''}><summary><span><small>${m}</small>${q}</span>${ic('chevron-down')}</summary><p>${t}</p><p class="example">${e}</p></details>`).join('')}</div>
<aside><div class="sources">${ic('book-open')}<h2>Resmî kaynaklar</h2>${['6331 sayılı İş Sağlığı ve Güvenliği Kanunu','Kişisel Koruyucu Donanımların İşyerlerinde Kullanılması Hakkında Yönetmelik','Sağlık ve Güvenlik İşaretleri Yönetmeliği'].map((s,i)=>ext(official[i],s+ic('external-link'))).join('')}</div><p class="disclaim">Bu özet genel bilgilendirme içindir. İşyerinize özel kararları, geçerli mevzuat ve risk değerlendirmesi doğrultusunda İSG uzmanınızla birlikte alın.</p></aside></div>`}
function localPage(){
return `${pageIntro('Sincan · İvedik OSB','Ankara iş güvenliği malzemeleri ve iş elbiseleri','İş kıyafeti, koruyucu ekipman ve trafik malzemesi arayanlar için Ankara’daki iki mağazamızdan teklif ve stok bilgisi alın.')}
<div class="localband">${branches.map((b,i)=>`<section><small>${ic('map-pin')}${b.place}</small><h2>${b.district} · ${b.title}</h2><p>${i?'Sincan OSB ve Etimesgut’tan toplu iş elbisesi alacak ekipler beden dağılımını, iş botu için numara listesini iletebilir.':'İvedik ve Ostim’deki atölyeler için koruyucu gözlük, iş eldiveni ve baret seçeneklerini Fora İş Merkezi’nde sorun.'}</p><address>${b.addr}</address>${ext(directions(b),ic('navigation')+' Yol tarifi','minor')}</section>`).join('')}</div>
<div class="localfaq"><h2>Ankara’da ne arıyorsunuz?</h2>${[['Şantiyem için toplu iş kıyafeti nasıl alabilirim?','Renk ve beden sayılarını ayrı yazın. Örneğin 40 turuncu ikaz yeleği için 20 M, 15 L ve 5 XL şeklinde bir liste hazırlayın. Yeşil fosforlu yelek veya logo baskısı için tercihinizi ayrıca belirtin.',[2,3,5]],['İş güvenliği ekipmanı fiyatı için hangi bilgiler gerekli?','İşyerinizin belirlediği koruma sınıfını, adetleri ve ölçüleri paylaşın. Örneğin 42 ve 44 numara iş botlarını ayrı ayrı listeleyin. Stok ve mağazadan teslim bilgisini aynı mesajda isteyin.',[0,1,4,7]],['Ankara’da trafik levhası ve duba nereden alınır?','İvedik ve Sincan satış noktalarımızla görüşebilirsiniz. Levhanın ölçüsünü, koninin yüksekliğini ve bariyerle ayrılacak alanın uzunluğunu belirtin.',[8,10,11]]].map(([q,a,items])=>`<div><h3>${q}</h3><p>${a}</p><div class="rel">${items.map(i=>navlink(info[i].slug,products[i].name)).join('')}</div></div>`).join('')}</div><div class="pair"><button class="primary" data-open="bulk">Toplu teklif al</button>${navlink('iletisim','İletişim','outline')}</div>`}

// Katalog ve ürün ekranları. Tüm seçimler aynı teklif listesine gider.
const catOf=id=>categories.find(c=>c.id===products[id].g);
const tone={'Fosforlu yeşil':'#bcea1f',Turuncu:'#ff671f',Siyah:'#22272d',Lacivert:'#24365b',Beyaz:'#fff',Gri:'#8c9199',Şeffaf:'#e9f3f6','Kırmızı beyaz':'linear-gradient(45deg,#e73430 50%,white 50%)',Mavi:'#256ab8',Kırmızı:'#cf261f',Yeşil:'#0a834c',Sarı:'#ffb627'};
const dot=c=>`<i class="tone" style="background:${tone[c]}"></i>`;
const allCat={id:0,slug:'tum-urunler',name:'Tüm ürünler',ids:categories.flatMap(c=>c.ids),desc:'Ürünleri kategoriye, renge veya ölçüye göre daraltın. Farklı grupları aynı teklife ekleyin.'};
const listCats=[allCat,...categories];
const catBySlug=k=>listCats.find(c=>c.slug===k);
const gear=k=>products.find(p=>p.slug===k);
pageData.katalog=['Katalog','İş Güvenliği ve Trafik Ürünleri Kataloğu','İş elbiseleri, koruyucu donanım, trafik ve şantiye malzemeleri için Ankara’da toplu teklif alın.'];
listCats.forEach(c=>pageData[c.slug]=[c.name,c.name+' | Ankara',c.desc]);
function trail(c,p){
 let a=[navlink('index'),c?navlink('katalog'):'Katalog'];
 if(c)a.push(p?navlink(c.slug):c.name);if(p)a.push(p.title);
 return `<div class="crumb crumbs">${a.map((x,i)=>`<span class="cr${a.length-i}">${x}</span>`).join(ic('chevron-right'))}</div>`
}
function groupTiles(){return `<div class="families">${categories.map(c=>navlink(c.slug,`<div><strong>${c.name}</strong><span>${c.caption}</span></div>${img(c.cover)}<b>${c.ids.length} ürün ${ic('arrow-up-right')}</b>`,'family')).join('')}</div>`}
function landing(){return `<div class="banner"><div>${smallTitle('Ankara · Toptan ve perakende')}<h1>Ürün <em>kataloğu.</em></h1>
<form id="finder" role="search">${ic('search')}<input aria-label="Katalogda ürün ara" type="search" placeholder="Yelek, iş botu, trafik konisi…" autocomplete="off"><button aria-label="Ara">${ic('arrow-right')}</button></form>
</div></div>
<div class="khead"><h2>Kategoriler</h2>${navlink('tum-urunler','Tüm ürünler ('+products.length+') '+ic('arrow-up-right'),'textlink')}</div>${groupTiles()}
<section class="kits"><div>${smallTitle('Toplu teklif')}<h2>Ekibiniz için liste hazırlayın.</h2><p>Ekibinizi seçin, kişi sayısını girin ve ürünleri düzenleyin.</p></div><div>${presets.map(([title,ids],i)=>`<button data-kit="${i}">${img(ids[0])}<span>${title}</span>${ic('arrow-up-right')}</button>`).join('')}</div></section>`}
const ordered=[...new Set(featured.concat(allCat.ids))];
function tile(id){
 const p=products[id];return `<article class="part">${navlink(p.slug,`<div class="partpic">${img(id)}</div><div class="partinfo"><small>${p.type}</small><strong>${p.title}</strong><span>${p.opts?(p.opt==='Ölçü'?p.opts.join(' / ').replaceAll(' cm /',' /'):p.opts[0]+' – '+p.opts.at(-1)+'  ·  '+p.opts.length+' '+p.opt.toLocaleLowerCase('tr')):p.color+' · '+(p.unit==='rulo'?'Rulo':'Adet')}</span></div>`)}<button aria-label="${p.title}, hızlı teklif" data-item="${id}" aria-haspopup="dialog" title="Hızlı teklif">${ic('plus')}</button></article>`
}
function listHead(c){
 return `${trail(c)}<div class="browseTop"><div><h1>${c.name}<em>.</em></h1><p>${c.desc}</p></div><button class="dark" data-open="bulk">${ic('layers')}Toplu teklif al</button></div>
 <div class="browse"><aside id="filters"></aside><div class="rig"><div class="toolsLine"><label class="find">${ic('search')}<input id="term" type="search" aria-label="Ürünlerde ara" placeholder="${c.id?'Kategoride ara':'Tüm ürünlerde ara'}"></label>
 <button id="openFilters">${ic('sliders-horizontal')}Filtrele <b></b></button><span id="total" role="status"></span><select id="sort" aria-label="Ürün sırası"><option value="suggest">Önerilen</option><option value="asc">Ad (A – Z)</option><option value="desc">Ad (Z – A)</option></select></div>
 <div id="chosen"></div><div class="shelf" id="grid"></div></div></div>
 <div class="bottomLink">${navlink('katalog',ic('chevron-left')+'Kategorilere dön','textlink')}${navlink('iletisim','Ürün sorun '+ic('arrow-up-right'),'textlink')}</div>`
}
function shot(p,scene=false){
 if(!scene)return img(p.id);
 return `<span class="useShot" style="background-position:${p.x}% ${p.y}%;background-size:${[0,1,4,6,9].includes(p.id)?260:190}%"></span>`
}
function detailBody(p){
 const c=catOf(p.id);
 let peers=[...new Set(c.ids.concat(({1:[0,4,7,10],2:[2,13,4,0],3:[20,2,0],4:[0,4,7],5:[8,20,10],6:[11,8,10]})[p.g]))].filter(id=>id!==p.id&&!p.relatedColors.includes(id)).slice(0,4);
 let variant=p.relatedColors.length?`<div class="optionbox"><div class="labelrow">Renk</div><div class="swatches">${p.relatedColors.map(id=>navlink(products[id].slug,dot(products[id].color)+products[id].color,id===p.id?'current':'')).join('')}</div></div>`:'';
 return `${trail(c,p)}<div class="viewproduct" data-view="${p.id}"><div class="gallery">
 <button class="stage" data-zoom aria-label="${p.title} görselini büyüt"><span class="art">${shot(p)}</span><b>${ic('zoom-in')}</b></button>
 <div class="thumbs">${(p.id<12?[false,true]:[false]).map((s,i)=>`<button data-photo="${i}" aria-label="${s?'Sahada görün':'Ürünü görün'}" aria-pressed="${!s}">${shot(p,s)}</button>`).join('')}<small>Görsel temsilidir.</small></div>
 </div><div class="orderbox">${smallTitle(c.name+'  /  '+p.type)}<h1>${p.title}</h1><p>${p.short}</p>${variant}
 <div class="optionbox"><div class="labelrow">${p.opts?p.opt+' dağılımı':'Miktar'} <span>${p.opts?`<label><input type="checkbox" id="later"> Sonra belirle</label>`:''}</span></div>
 <div id="amounts"></div></div>
 <div class="orderbar"><div><small>Toplam</small><strong id="qtyTotal" aria-live="polite"></strong></div><button class="primary" id="put" title="Teklif listenize ekleyin">${ic('list-plus')}Listeye ekle</button></div>
 <div class="askrow">${ext(whatsapp('Merhaba, '+p.title+' için fiyat ve stok bilgisi alabilir miyim?'),WA+' WhatsApp’tan sor')}${navlink('subelerimiz',ic('map-pin')+'Şubelerimiz')}</div>
 <div class="facts"><details open><summary>Ürün bilgileri ${ic('plus')}</summary><p>${p.copy}</p></details><details><summary>Teklif için ne gerekli? ${ic('plus')}</summary><p>${p.ask}. Ek bilgileri teklif notuna yazın. Fiyat, stok ve teknik özellikler satış ekibiyle teyit edilir.</p></details></div>
 </div></div>
 <div class="khead"><h2>İlgili ürünler</h2>${navlink(c.slug,'Kategoriye dön '+ic('arrow-up-right'),'textlink')}</div><div class="shelf relatedGrid">${peers.map(tile).join('')}</div>
 <div class="refline"><p><b>İlgili aramalar</b> ${p.terms}.</p>${navlink('ankara-is-guvenligi','Ankara’da toplu alım')}${navlink('is-guvenligi-mevzuati','İş güvenliği rehberi')}</div>`
}
function pageBody(k){
 if(k==='katalog')return landing();
 const c=catBySlug(k);if(c)return listHead(c);
 const p=gear(k);if(p)return detailBody(p);
 const build={subelerimiz:branchPage,iletisim:contactPage,hakkimizda:aboutPage,'is-guvenligi-mevzuati':lawPage,'ankara-is-guvenligi':localPage};
 return `<div class="crumb">${navlink('index')} ${ic('chevron-right')} ${pageData[k][0]}</div>`+build[k]();
}

