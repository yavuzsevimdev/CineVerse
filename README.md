# 🎬 CineVerse

CineVerse, **ASP.NET Core MVC (.NET 10)** ile katmanlı mimaride geliştirilmiş bir film platformudur. Ziyaretçiler filmleri keşfedip filtreleyebilir, detaylarını inceleyebilir ve yorum yapabilir. **OpenAI** destekli öneri sistemi sunar, **Türkçe ve İngilizce** olarak kullanılabilir ve tüm içerik kapsamlı bir yönetim panelinden yönetilir.

## 📑 İçindekiler

- [Özellikler](#-özellikler)
- [Kullanılan Teknolojiler](#️-kullanılan-teknolojiler)
- [Mimari](#️-mimari)
- [Veri Modeli](#️-veri-modeli)
- [Kurulum](#-kurulum)
- [Ekran Görüntüleri](#-ekran-görüntüleri)

## ✨ Özellikler

### Ziyaretçi Arayüzü
- Öne çıkan filmler slider'ı, trend, ilk 10, en yüksek puanlı ve son eklenen film bölümleri
- Arama, tür, yıl, puan, süre, ülke, dil, yaş sınırı ve kaliteye göre filtreleme
- Sıralama ve sayfalama
- Slug tabanlı film detay adresleri (`/Movies/Detail/{slug}`)
- Oyuncu kadrosu, galeri, fragman ve benzer filmler
- Puanlı ve spoiler işaretli yorum gönderme (giriş gerekli, admin onayından sonra yayınlanır)

### Yapay Zeka
- Yazdığınız isteğe göre katalogdaki filmlerden öneri
- Film detayında yapay zeka analizi: soru sorma, "izlemeli miyim?", benzer filmler, detaylar ve açıklama
- İstek sınırlama (rate limiting): öneri için dakikada 5, film analizi için dakikada 8 istek

### Yönetim Paneli
- İstatistik ve grafikler içeren kontrol paneli
- Film, kategori ve oyuncu yönetimi (ekleme, güncelleme, silme)
- Filme oyuncu kadrosu atama (karakter adı, sıra, başrol bilgisi)
- Film listesini **PDF** olarak indirme
- Yorum moderasyonu (onaylama, yayından kaldırma, tekrar yayınlama, silme)
- Kullanıcı yönetimi ve yeni admin oluşturma

### Genel
- Türkçe / İngilizce dil desteği (`.resx` kaynak dosyaları; arayüz, doğrulama mesajları, iş kuralları, JavaScript metinleri ve PDF)
- ASP.NET Core Identity ile kayıt, giriş ve rol bazlı yetkilendirme
- FluentValidation ile iş katmanında doğrulama

## 🛠️ Kullanılan Teknolojiler

| Alan | Teknoloji |
|---|---|
| Backend | C#, .NET 10, ASP.NET Core MVC |
| ORM | Entity Framework Core 10 (Code First, Migrations) |
| Veritabanı | MS SQL Server |
| Kimlik Doğrulama | ASP.NET Core Identity |
| Doğrulama | FluentValidation, Data Annotations |
| Yapay Zeka | OpenAI .NET SDK (Responses API) |
| Raporlama | QuestPDF (Community lisansı) |
| Çoklu Dil | ASP.NET Core Localization |
| Frontend | Razor, HTML, CSS, JavaScript, Bootstrap 5, Bootstrap Icons, Google Fonts |

**Kullanılan yapılar:** Katmanlı mimari, Generic Repository, servis/manager yapısı, Dependency Injection, View Components, Areas, DTO'lar.

## 🏗️ Mimari

```
CineVerse
├── CineVerse.EntityLayer         # Entity ve DTO sınıfları
├── CineVerse.DataAccessLayer     # DbContext, repository'ler, migration'lar
├── CineVerse.BusinessLayer       # Servisler, doğrulama kuralları, yapay zeka servisleri
└── CineVerse.PresentationLayer   # MVC arayüzü, Admin area, view component'ler, resx dosyaları
```

## 🗃️ Veri Modeli

| Tablo | Açıklama |
|---|---|
| Movie | Film bilgileri; bir kategoriye bağlıdır |
| Genre | Film kategorileri |
| Actor | Oyuncu bilgileri |
| MovieActor | Film ve oyuncu ilişkisi (çoka çok) |
| Review | Kullanıcı yorumları (her kullanıcı bir filme tek yorum) |
| AppUser | Identity tabanlı kullanıcılar |

## 🚀 Kurulum

### Gereksinimler
- .NET 10 SDK
- SQL Server
- Visual Studio 2026 veya .NET CLI
- OpenAI API anahtarı (**uygulamanın açılması için zorunludur**)

### 1. Projeyi klonlayın
```bash
git clone https://github.com/yavuzsevimdev/CineVerse.git
cd CineVerse
```

### 2. Veritabanı bağlantısını ayarlayın
`CineVerse.PresentationLayer/appsettings.json` içindeki `DefaultConnection` değerini kendi sunucunuza göre düzenleyin.

### 3. OpenAI anahtarını ekleyin
Anahtarı `appsettings.json` yerine User Secrets içinde saklayın:
```bash
cd CineVerse.PresentationLayer
dotnet user-secrets set "OpenAI:ApiKey" "API_ANAHTARINIZ"
dotnet user-secrets set "OpenAI:Model" "KULLANACAGINIZ_MODEL"
cd ..
```
`Model` ayarı isteğe bağlıdır; verilmezse koddaki varsayılan model kullanılır.

### 4. Veritabanını oluşturun
Visual Studio Package Manager Console:
```powershell
Update-Database -Project CineVerse.DataAccessLayer -StartupProject CineVerse.PresentationLayer
```

### 5. Uygulamayı çalıştırın
```bash
dotnet run --project CineVerse.PresentationLayer --launch-profile https
```
Adres: `https://localhost:7152`

### 6. İlk admin kullanıcısını tanımlayın
Yeni admin oluşturma ekranı yalnızca adminlere açıktır. Bu yüzden önce sitede normal bir kayıt oluşturun, ardından aşağıdaki sorguyu çalıştırın:

```sql
IF NOT EXISTS (SELECT 1 FROM AspNetRoles WHERE NormalizedName = 'ADMIN')
    INSERT INTO AspNetRoles (Id, Name, NormalizedName, ConcurrencyStamp)
    VALUES (NEWID(), 'Admin', 'ADMIN', NEWID());

INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.AppUserId, r.Id
FROM AppUser u
CROSS JOIN AspNetRoles r
WHERE u.Email = 'eposta@adresiniz.com' AND r.NormalizedName = 'ADMIN';
```
Çıkış yapıp tekrar giriş yaptığınızda yönetim paneline erişebilirsiniz.

## 📸 Ekran Görüntüleri

### 🌐 Ziyaretçi Arayüzü

#### Ana Sayfa

<img width="1910" height="4812" alt="localhost_7152_ (1)" src="https://github.com/user-attachments/assets/61e27552-1bcf-4f68-832e-c5049ab4751a" />


#### Yapay Zeka Film Önerisi
İsteğe göre film önerileri

<img width="1915" height="958" alt="image" src="https://github.com/user-attachments/assets/c56c40cf-6741-4a8d-9ea8-a29173dfeb4e" />


#### Filmler
Film kataloğu, filtreleme ve sıralama

<img width="1910" height="3743" alt="localhost_7152_Movies" src="https://github.com/user-attachments/assets/7db11e90-013e-40a8-a16e-96e75b7f8576" />


#### Film Detayı
Film bilgileri, oyuncular ve galeri

<img width="1910" height="5573" alt="localhost_7152_Movies_Detail_the-dark-knight" src="https://github.com/user-attachments/assets/21990f3f-9e32-4011-be49-e0ccaa281c3d" />


#### Film Detayı: Yapay Zeka Analizi
Seçilen film hakkında yapay zeka yanıtları

<img width="1915" height="960" alt="image" src="https://github.com/user-attachments/assets/4e7a35eb-3522-4c14-8043-9df6cb2261c3" />


#### Film Detayı: Yorumlar
Topluluk yorumları ve yorum formu

<img width="1902" height="671" alt="image" src="https://github.com/user-attachments/assets/d4c62164-d6b9-4709-b04c-d3e92fa2dc82" />
<img width="1903" height="919" alt="image" src="https://github.com/user-attachments/assets/96388485-4fdb-431f-a222-438163a4a911" />


### 🔐 Hesap

#### Giriş Yap
Kullanıcı girişi

<img width="1916" height="961" alt="image" src="https://github.com/user-attachments/assets/d8038d2a-df78-47a5-9a4b-7fe409a07567" />


#### Kayıt Ol
Yeni hesap oluşturma

<img width="1917" height="961" alt="image" src="https://github.com/user-attachments/assets/dba94e07-95c6-4ed6-922e-ed9814fed8f9" />


### ⚙️ Yönetim Paneli

#### Kontrol Paneli
İstatistikler ve grafikler

<img width="1919" height="959" alt="image" src="https://github.com/user-attachments/assets/b7184055-c54e-47a0-ad2a-31203e18c324" />
<img width="1914" height="959" alt="image" src="https://github.com/user-attachments/assets/0d47e365-2ad2-47aa-aaa8-d59abc203d3e" />

### 🎭 Oyuncu Yönetimi

#### Oyuncu Listesi
Tüm oyuncular

<img width="1919" height="960" alt="image" src="https://github.com/user-attachments/assets/1481335e-7ea4-4e14-b0fd-2702dca21de9" />


#### Oyuncu Ekle
Canlı önizlemeli oyuncu ekleme

<img width="1908" height="959" alt="image" src="https://github.com/user-attachments/assets/c24d68b3-9373-4659-b7ad-db14068128ba" />


#### Oyuncu Güncelle
Oyuncu düzenleme

<img width="1915" height="958" alt="image" src="https://github.com/user-attachments/assets/2a89eeb3-1ccd-4b81-bb59-b25edef4a6fd" />


### 🎞️ Film Yönetimi

#### Film Listesi
Tüm filmler

<img width="1916" height="961" alt="image" src="https://github.com/user-attachments/assets/8473a767-7806-4bd1-ace4-8ba30967faa9" />
<img width="1917" height="960" alt="image" src="https://github.com/user-attachments/assets/a6d55065-66e4-4d1b-b87a-e1540825252e" />


#### Film Ekle
Yeni film ve oyuncu kadrosu

<img width="1919" height="957" alt="image" src="https://github.com/user-attachments/assets/be5d717e-bb44-4b62-8523-7ded860fc2e0" />
<img width="1914" height="957" alt="image" src="https://github.com/user-attachments/assets/63819b8f-c030-4912-aa00-ce449d79cb1d" />


#### Film Güncelle
Film düzenleme

<img width="1916" height="958" alt="image" src="https://github.com/user-attachments/assets/8b678ca5-ddbd-43b6-b487-c0d4d9989ea3" />
<img width="1918" height="962" alt="image" src="https://github.com/user-attachments/assets/73a02049-5c9f-4790-9e8e-5a66add55925" />


#### PDF Raporu
İndirilen film listesi raporu

<img width="1120" height="904" alt="image" src="https://github.com/user-attachments/assets/ed8651da-74fb-45d2-a876-ca47cb04a58e" />


### 🏷️ Kategori Yönetimi

#### Kategori Listesi
Tüm kategoriler

<img width="1913" height="960" alt="image" src="https://github.com/user-attachments/assets/b1190e86-1e4a-43ca-b5aa-2dc9573a3b6f" />


#### Kategori Ekle
Yeni kategori

<img width="1919" height="958" alt="image" src="https://github.com/user-attachments/assets/eaf1eed8-fd60-44a3-90cc-b396bef3904f" />


#### Kategori Güncelle
Kategori düzenleme

<img width="1912" height="930" alt="image" src="https://github.com/user-attachments/assets/e3b9c8f3-da75-4a92-8be9-3fa9c8fcd124" />



### 💬 Yorum Yönetimi

#### Yorum Listesi
Onay bekleyen ve yayındaki yorumlar

<img width="1917" height="961" alt="image" src="https://github.com/user-attachments/assets/ddd0c14a-431b-4f6b-8965-d5a2ff374093" />


### 👥 Kullanıcı Yönetimi

#### Kullanıcı Listesi
Arama, filtreleme ve sıralama

<img width="1919" height="962" alt="image" src="https://github.com/user-attachments/assets/5b64b7ed-e56b-4cb6-bc62-fc3b1190c1c9" />


### 🌍 Dil Desteği

#### İngilizce Görünüm
Arayüzün İngilizce hali

<img width="1919" height="961" alt="image" src="https://github.com/user-attachments/assets/f5de7e3f-4b7c-40a2-bbbf-54c3d2d871ed" />


---

👤 **Geliştirici:** Yavuz Bahadır · [GitHub](https://github.com/yavuzsevimdev)
