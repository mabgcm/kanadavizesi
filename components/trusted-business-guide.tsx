import Link from 'next/link';
import { GuideMobileToc } from './guide-mobile-toc';
import { GuideFaq } from './guide-faq';
import { JsonLd } from './json-ld';
import { trustedBusiness, SITE_URL } from '@/lib/content';
import { publisher, SOCIAL_IMAGE } from '@/lib/seo';

const sources = [
  [
    'Kanada Rekabet Bürosu — dolandırıcılıktan korunma',
    'https://competition-bureau.canada.ca/fraud-and-scams',
  ],
  [
    'Better Business Bureau — işletme profilleri ve şikâyetler',
    'https://www.bbb.org',
  ],
  [
    'Kanada Hükümeti — işletmeler ve tüketiciler için bilgiler',
    'https://www.canada.ca/en/services/business.html',
  ],
] as const;

const contents = [
  ['kisa-cevap', 'Kısa cevap'],
  ['arama-nereden', 'Aramaya nereden başlamalı?'],
  ['guven-isaretleri', 'Güven veren işaretler'],
  ['kirmizi-bayraklar', 'Dikkat: kırmızı bayraklar'],
  ['isletmeler-nasil-bulunuyor', 'İşletmeler yeni gelenlere nasıl ulaşıyor?'],
  ['kontrol-listesi', 'Kontrol listesi'],
  ['sss', 'Sık sorulan sorular'],
  ['kaynaklar', 'Yararlı kaynaklar'],
] as const;

const faqs = [
  {
    question: 'Kanada’da bir işletmenin güvenilir olduğunu nasıl anlarım?',
    answer:
      'En hızlı kontrol üçlüsüdür: işletmenin Google Haritalar profili güncel ve adresi gerçek mi, yorumlar yakın tarihli ve işletme yorumlara cevap veriyor mu, web sitesinde hizmetler ve fiyat yaklaşımı açıkça yazıyor mu? Bu üçü de sağlamsa işletme genellikle işini ciddiye alıyor demektir. Düzenlemeye tabi işlerde (göçmenlik danışmanlığı, finans, sağlık) lisans numarasını resmî kayıttan ayrıca doğrulayın.',
  },
  {
    question: 'Google yorumlarına ne kadar güvenmeliyim?',
    answer:
      'Tek tek yorumlara değil, örüntüye güvenin. Farklı tarihlerde yazılmış, ayrıntı içeren yorumlar ve işletmenin olumsuz yorumlara sakin ve çözüm odaklı verdiği cevaplar güçlü bir işarettir. Buna karşılık aynı hafta yazılmış, birbirine çok benzeyen övgüler veya hiç olumsuz yorumu olmayan kusursuz profiller temkinli yaklaşmayı gerektirir.',
  },
  {
    question: 'Yeni gelenler Kanada’da en çok hangi hizmetleri arıyor?',
    answer:
      'İlk aylarda en çok arananlar genellikle ev kiralama ve emlak, banka ve telefon hattı, sürücü kursu ve ehliyet işlemleri, muhasebeci, kuaför, nakliye ve depolama, çocuk bakım ve okul çevresi hizmetleridir. Bu aramaların büyük kısmı telefondan ve “yakınımda” (near me) kalıbıyla yapılır; bu yüzden bulunduğunuz şehirde arama yapmak, genel aramadan daha iyi sonuç verir.',
  },
  {
    question: 'Bir hizmet için kapora vermek normal mi?',
    answer:
      'Bazı sektörlerde (özel ders, tadilat, etkinlik ve benzeri) makul bir kapora yaygındır; ancak yazılı bir sözleşme veya en azından hizmeti, tutarı ve iptal koşulunu açıkça yazan bir onay olmadan büyük tutarları elden veya geri alınamaz yöntemlerle göndermeyin. Baskıyla “hemen şimdi” ödeme isteyen işletme, en güçlü kırmızı bayraklardan biridir.',
  },
] as const;

export function TrustedBusinessGuide() {
  const url = `${SITE_URL}${trustedBusiness.path}`;
  return (
    <main className="guide-page">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: trustedBusiness.seoTitle,
              description: trustedBusiness.description,
              mainEntityOfPage: url,
              inLanguage: 'tr-TR',
              author: publisher,
              publisher,
              image: SOCIAL_IMAGE.url,
              dateModified: trustedBusiness.reviewedAt,
              datePublished: trustedBusiness.publishedAt,
              isAccessibleForFree: true,
              publishingPrinciples: `${SITE_URL}/kaynak-politikasi`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                ['Ana Sayfa', '/'],
                ['Rehberler', '/rehberler'],
                ['Güvenilir İşletme ve Hizmet Bulmak', trustedBusiness.path],
              ].map(([name, path], i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name,
                item: `${SITE_URL}${path}`,
              })),
            },
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ],
        }}
      />
      <div className="container guide-shell">
        <nav className="article-breadcrumb" aria-label="İçerik yolu">
          <Link href="/">Ana Sayfa</Link> {' > '}
          <Link href="/rehberler">Rehberler</Link>
          {' > '}
          <span aria-current="page">Güvenilir İşletme ve Hizmet Bulmak</span>
        </nav>
        <div className="guide-layout">
          <article>
            <p className="article-category">Kanada’da Yaşam</p>
            <h1>{trustedBusiness.seoTitle}</h1>
            <span className="red-rule" />
            <p className="article-intro">
              Kanada’ya yeni gelen biri için ilk aylar, arka arkaya hizmet
              arama ayıdır: ev, banka, telefon, muhasebeci, sürücü kursu,
              kuaför, nakliyeci. İyi haber şu: Kanada’da güvenilir işletmeyi
              bulmak şansa bırakılmak zorunda değil. Nereye bakacağınızı ve
              hangi işaretleri okuyacağınızı bilirseniz, hem doğru hizmete
              ulaşır hem de dolandırıcılıktan korunursunuz. Bu rehber, aramanın
              iki tarafını da anlatır: siz işletmeyi nasıl bulursunuz ve iyi
              işletmeler size nasıl ulaşır?
            </p>
            <p>
              Bu sayfa genel bilgilendirme amaçlıdır. Kanada’daki ilk
              adımların tamamı için{' '}
              <Link href="/kanadada-yasam/kanadada-yasam-ve-ilk-90-gun">
                Kanada’da ilk 90 gün
              </Link>{' '}
              rehberine, dolandırıcılık türleri için{' '}
              <Link href="/rehberler/kanada-gocmenlik-dolandiriciliklari">
                göçmenlik dolandırıcılıkları
              </Link>{' '}
              rehberine bakın.
            </p>
            <div className="article-meta">
              <span>
                İlk yayın:{' '}
                {new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(
                  new Date(`${trustedBusiness.publishedAt}T12:00:00Z`),
                )}
              </span>
              <span>
                Son güncelleme:{' '}
                {new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(
                  new Date(`${trustedBusiness.reviewedAt}T12:00:00Z`),
                )}
              </span>
              <span>Yaklaşık okuma: 7 dakika</span>
              <span>Yazar: KanadaVizesi.ca İçerik Ekibi</span>
            </div>

            <section className="guide-callout" id="kisa-cevap">
              <h2>Kısa cevap</h2>
              <p>
                <strong>
                  Kanada’da güvenilir bir işletmeyi bulmanın en hızlı yolu,
                  işletmenin Google Haritalar profilini, yorumlarını ve web
                  sitesini birlikte kontrol etmektir.
                </strong>{' '}
                Adresi gerçek ve bilgileri tutarlı olan, yorumlara cevap veren
                ve hizmetlerini web sitesinde açıkça anlatan işletmeler
                genellikle güvenilirdir. Tersi de doğrudur: Kanada’daki iyi
                işletmeler, yeni gelenlerin kendilerini bulabilmesi için tam
                da bu görünürlüğe yatırım yapar. Yani aradığınız işaretler,
                iyi işletmelerin bilinçli olarak inşa ettiği işaretlerdir.
              </p>
            </section>

            <section id="arama-nereden">
              <h2>Aramaya nereden başlamalı?</h2>
              <p>
                Kanada’da hizmet araması neredeyse her zaman telefonda ve
                harita üzerinden başlar. “Near me” (yakınımda) aramaları,
                bulunduğunuz mahalledeki işletmeleri çalışma saatleri, yol
                tarifi ve yorumlarıyla birlikte listeler. Başlangıç için üç
                kanal yeterlidir:
              </p>
              <ul>
                <li>
                  <strong>Google Haritalar:</strong> Şehir veya mahalle adıyla
                  birlikte hizmeti yazın (örneğin “Barrie muhasebeci” veya
                  “Toronto sürücü kursu”). Mesafe, puan ve yorum sayısını
                  birlikte değerlendirin.
                </li>
                <li>
                  <strong>İşletmenin kendi web sitesi:</strong> Haritada
                  bulduğunuz işletmenin sitesine girin. Hizmet listesi, çalışma
                  saatleri ve iletişim bilgileri haritadaki bilgilerle aynı
                  olmalı.
                </li>
                <li>
                  <strong>Topluluk önerileri:</strong> Şehrinizdeki yeni gelen
                  toplulukları ve sosyal medya grupları, özellikle Türkçe
                  hizmet veren işletmeler için iyi bir ikinci kaynaktır; ancak
                  öneriyi yine harita ve web sitesiyle doğrulayın.
                </li>
              </ul>
            </section>

            <section id="guven-isaretleri">
              <h2>Güven veren işaretler</h2>
              <p>
                Bir işletmeyi beş dakikada elemek veya onaylamak için şu
                işaretlere bakın:
              </p>
              <ul>
                <li>
                  <strong>Tutarlı bilgiler:</strong> İşletme adı, adres ve
                  telefon; haritada, web sitesinde ve sosyal medyada aynı.
                </li>
                <li>
                  <strong>Canlı yorum profili:</strong> Farklı aylara yayılmış,
                  ayrıntılı yorumlar ve işletmenin verdiği nazik cevaplar.
                </li>
                <li>
                  <strong>Açık hizmet ve fiyat yaklaşımı:</strong> Ne sunduğu,
                  sürecin nasıl işlediği ve ücretlerin neye göre belirlendiği
                  sitede yazıyor.
                </li>
                <li>
                  <strong>Gerçek fotoğraflar:</strong> Ekip, mekân ve yapılan
                  işlere ait güncel görseller; yalnızca hazır stok fotoğraflar
                  değil.
                </li>
                <li>
                  <strong>Yazılı iletişim:</strong> Teklif ve onayların e-posta
                  veya mesajla yazılı verilmesi; sözlü vaatlerle yetinilmemesi.
                </li>
              </ul>
            </section>

            <section id="kirmizi-bayraklar">
              <h2>Dikkat: kırmızı bayraklar</h2>
              <p>
                Yeni gelenler, Kanada’daki dolandırıcılıkların öncelikli
                hedefidir; Rekabet Bürosu da bu konuda düzenli uyarılar
                yayımlar. Şu işaretlerden biri varsa durun ve ikinci bir
                kaynaktan doğrulayın:
              </p>
              <ul>
                <li>Yalnızca sosyal medya mesajıyla iletişim kuran, adresi ve web sitesi olmayan “işletme”.</li>
                <li>Resmî kurum adı veya logosu kullanarak kendini devlet dairesi gibi gösteren siteler.</li>
                <li>“Garanti sonuç” vaadi; vize, iş veya kira garantisi veren aracılar.</li>
                <li>Baskıyla, düşünme süresi tanımadan ödeme isteme.</li>
                <li>Piyasanın çok altında fiyat ve yalnızca nakit ya da iadesiz ödeme yöntemi ısrarı.</li>
              </ul>
              <p>
                Şüpheye düştüğünüzde işletmeyi Better Business Bureau
                kayıtlarında aramak ve Rekabet Bürosu’nun dolandırıcılık
                sayfasını incelemek iyi birer adımdır; bağlantılar bu
                rehberin kaynak bölümünde.
              </p>
            </section>

            <section id="isletmeler-nasil-bulunuyor">
              <h2>İşletmeler yeni gelenlere nasıl ulaşıyor?</h2>
              <p>
                Bu tablonun bir de öbür tarafı var ve Kanada’da iş kuran ya da
                müşteri arayan okuyucularımız için önemli: yeni gelenler sizi
                ancak bulabilirlerse seçer. Kanada’daki küçük işletmelerin
                büyümesi bugün büyük ölçüde üç şeye dayanır: güncel bir Google
                İşletme Profili, hızlı açılan ve hizmetleri net anlatan bir
                web sitesi ve düzenli, cevaplanan yorumlar. Türkçe gibi belirli
                bir dilde hizmet vermek de başlı başına bir bulunabilirlik
                avantajıdır; çünkü yeni gelenler ilk aramalarını çoğu zaman
                kendi dillerinde yapar.
              </p>
              <p>
                Bu site de aynı yoldan büyüyor. KanadaVizesi.ca’nın web
                tasarımı ve arama motorlarındaki görünürlüğü, Barrie merkezli
                dijital pazarlama ajansı Rav Link ile birlikte yürütülüyor.
                Siz bu rehberi bir arama sonucundan bulup okuyorsanız, o
                görünürlük çalışmasının sonucunu görüyorsunuz. Kendi
                işletmesi için benzer bir çalışma düşünenler,{' '}
                <a
                  href="https://ravlink.ca/services/website-design-barrie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rav Link’in web tasarım ve SEO hizmetlerini
                </a>{' '}
                inceleyebilir; ajansın kim olduğu ve nasıl çalıştığı hakkında
                ayrıntı için{' '}
                <a
                  href="https://ravlink.ca/about"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rav Link’in hakkımızda sayfasına
                </a>{' '}
                bakabilirsiniz.
              </p>
            </section>

            <section id="kontrol-listesi">
              <h2>Kontrol listesi</h2>
              <ul className="guide-checklist">
                <li>İşletmeyi Google Haritalar’da buldum; adres ve telefon doğru görünüyor.</li>
                <li>Yorumların tarih aralığına ve işletmenin cevaplarına baktım.</li>
                <li>Web sitesinde hizmetler, süreç ve iletişim bilgileri açıkça yazıyor.</li>
                <li>Düzenlemeye tabi bir hizmetse lisans numarasını resmî kayıttan doğruladım.</li>
                <li>Teklif ve koşulları yazılı olarak aldım; sözlü vaatle yetinmedim.</li>
                <li>Büyük bir ödeme öncesi işletmeyi BBB veya topluluk önerileriyle ikinci kez kontrol ettim.</li>
              </ul>
              <div className="guide-assessment">
                <h2>Kanada planınız için doğru rehberleri belirleyin</h2>
                <p>
                  Kanada’ya geliş amacınız ve mevcut durumunuz hakkında temel
                  bilgileri paylaşın. Formunuz incelendikten sonra ilgili
                  rehberler ve ihtiyaç halinde yararlanabileceğiniz profesyonel
                  destek seçenekleri hakkında bilgi alabilirsiniz.
                </p>
                <Link href="/on-degerlendirme">
                  Ön değerlendirme formunu doldurun
                </Link>
              </div>
            </section>

            <section id="sss">
              <h2>Sık sorulan sorular</h2>
              <GuideFaq
                items={faqs.map((f) => ({
                  question: f.question,
                  answer: <p>{f.answer}</p>,
                }))}
              />
            </section>

            <section>
              <h2>İlgili rehberler</h2>
              <div className="guide-related">
                {[
                  [
                    'Kanada’da İlk 90 Gün',
                    'SIN, sağlık kartı, banka, ev ve iş işlemlerinin sırası.',
                    '/kanadada-yasam/kanadada-yasam-ve-ilk-90-gun',
                  ],
                  [
                    'Kanada Göçmenliğinde Dolandırıcılıklar',
                    'Yanlış bilgiler, sahte vaatler ve korunma yolları.',
                    '/rehberler/kanada-gocmenlik-dolandiriciliklari',
                  ],
                  [
                    'Türkiye’den Kanada’da İş Bulmak',
                    'İş arama kanalları, Kanada formatı CV ve başvuru adımları.',
                    '/kanadada-calisma/turkiyeden-kanadada-is-bulmak',
                  ],
                  [
                    'Kanada’ya Gitmenin Yasal Yolları',
                    'Ziyaret, eğitim, çalışma ve kalıcı oturum yollarının karşılaştırması.',
                    '/rehberler/kanadaya-gitmenin-yasal-yollari',
                  ],
                ].map(([title, text, href]) => (
                  <article key={title}>
                    <h3>
                      <Link href={href}>{title}</Link>
                    </h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="guide-sources" id="kaynaklar">
              <h2>Yararlı kaynaklar</h2>
              <p>
                Bir işletmeyle çalışmadan önce aşağıdaki kaynaklardan ek
                doğrulama yapabilirsiniz. Bu rehber genel bilgilendirme
                amaçlıdır; hukuki tavsiye değildir.
              </p>
              <ul>
                {sources.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
          <aside className="guide-toc">
            <h2>Bu rehberde</h2>
            <ol>
              {contents.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
      <GuideMobileToc items={contents} />
    </main>
  );
}
