# 🎯 Ads Spy Tool - Ghid Complet de Utilizare

## Ce este Ads Spy Tool?

Ads Spy Tool este o platformă completă pentru **monitorizarea și analiza reclamelor competitorilor**. Permite explorarea reclamelor active din Facebook Ads Library și alte platforme, salvarea celor interesante și analiza propriilor campanii.

---

## 🚀 Instalare Rapidă

### 1. **Instalează dependențele Backend**

```powershell
cd backend
npm install
```

### 2. **Instalează dependențele Frontend**

```powershell
cd frontend
npm install
```

### 3. **Pornește aplicația**

**Terminal 1 - Backend:**

```powershell
cd backend
npm start
```

✅ Backend pornit pe: http://localhost:5000

**Terminal 2 - Frontend:**

```powershell
cd frontend
npm start
```

✅ Frontend pornit pe: http://localhost:3000

---

## 📱 Funcționalități Principale

### 🔍 **1. Explorează Reclame (Ads Spy)**

Descoperă ce reclame folosesc competitorii tăi:

#### **Căutare Avansată:**

- 🔎 Caută după **keywords, brand-uri, industrii**
- 🌍 Filtrează după **țară** (US, RO, UK, DE, etc.)
- 📊 Filtrează după **status** (Active/Inactive)
- 🎨 Filtrează după **tip** (Image, Video, Carousel)
- 📱 Filtrează după **platformă** (Facebook, Instagram)

#### **Trending Ads:**

- Vezi reclamele cele mai populare
- Descoperă tendințe în advertising
- Inspirație pentru propriile campanii

#### **Pentru fiecare reclamă vezi:**

- 📸 Imaginea/Video-ul reclamei
- 📝 Text și titlu
- 💰 Estimări cheltuieli ($)
- 👁️ Estimări impresii
- 🎯 Platforme unde rulează
- 📅 Data lansării
- 🌍 Țara țintă
- 🏢 Advertiser-ul (nume pagină)
- 🏭 Industria

---

### ⭐ **2. Salvează Favorite**

Salvează reclamele interesante pentru referință viitoare:

- ⭐ **Salvare cu un click** - buton de favorite pe fiecare reclamă
- 📝 **Adaugă notițe personale** - observațiile tale despre fiecare reclamă
- 🏷️ **Organizare ușoară** - găsește rapid reclamele salvate
- 🔗 **Link către original** - vezi reclama în Ads Library
- 📊 **Păstrează toate datele** - metrici, audiență, etc.

#### **Sfaturi pentru notițe:**

```
Exemple de ce să notezi:
- "CTA puternic - 50% discount"
- "Design minimalist, conversie bună"
- "Targeting similar cu al nostru"
- "Video engaging în primele 3 secunde"
```

---

### 📊 **3. Dashboard Analytics**

Vezi statistici complete despre toate reclamele:

- 📈 **Total Impresii/Click-uri/Cheltuieli**
- 🎯 **CTR Mediu** și **CPC Mediu**
- 📉 **Grafice de performanță** (ultimele 7/30 zile)
- 🏆 **Top Reclame Performante**
- 🌐 **Statistici pe platforme**

---

### 🎨 **4. Reclamele Mele**

Gestionează propriile campanii:

- ➕ **Creează reclame noi**
- ✏️ **Editează detaliile**
- 📊 **Tracking metrici**
- 🎯 **Setări de targeting**
- 🗑️ **Șterge campanii**

---

## 🎯 Cum să Folosești Ads Spy

### **Pas cu Pas:**

#### **1. Creează Cont și Conectează-te**

```
📧 Email: exemplu@email.com
🔒 Parolă: (minim 6 caractere)
```

#### **2. Explorează Reclame**

1. Click pe **"Explorează Spy"** în meniu
2. Folosește bara de căutare:
   - Caută "fitness supplements"
   - Caută "fashion store"
   - Caută "saas software"
3. Aplică filtre după nevoie
4. Răsfoiește rezultatele

#### **3. Salvează Reclamele Interesante**

- Click pe butonul ⭐ **Salvează**
- Reclama apare acum în secțiunea **"Salvate"**

#### **4. Adaugă Notițe**

1. Du-te la **"Salvate"**
2. Click pe **"Editează"** lângă notițe
3. Scrie observațiile tale
4. Click **"Salvează"**

#### **5. Analizează Competitorii**

Pentru fiecare reclamă salvată, analizează:

- ✅ Ce mesaj folosesc?
- ✅ Ce imagini/video-uri funcționează?
- ✅ Ce CTA au?
- ✅ Cât cheltuie?
- ✅ Ce audiență țintesc?

---

## 💡 Strategii de Utilizare

### **Pentru E-commerce:**

```
1. Caută competitorii direcți
2. Salvează reclamele cu oferte speciale
3. Analizează ce produse promovează
4. Notează strategiile de discount
5. Identifică perioadele de campanii
```

### **Pentru SaaS/Tech:**

```
1. Caută keywords din industrie
2. Identifică USP-urile folosite
3. Analizează landing pages
4. Notează strategiile de trial/demo
5. Vezi targetingul audiențelor
```

### **Pentru Agenții:**

```
1. Cercetează competitorii clienților
2. Creează rapoarte competitive
3. Găsește inspirație pentru campanii
4. Benchmarking pentru rezultate
5. Prezintă insights clienților
```

---

## 🔄 Workflow Recomandat

### **Weekly Routine:**

```
📅 Luni:
- Căutare 3 competitori noi
- Salvează top 10 reclame

📅 Miercuri:
- Review reclame salvate
- Adaugă notițe detaliate

📅 Vineri:
- Analizează tendințe
- Planifică propriile campanii
```

---

## 📊 Integrarea cu Ads Library (Viitor)

### **Pentru Ads Library real (Facebook):**

Momentan, aplicația folosește **date mock/simulate** pentru demonstrație. Pentru a conecta la Facebook Ads Library real:

1. **Obține Access Token:**

   - Accesează [Facebook Developers](https://developers.facebook.com/)
   - Creează o aplicație
   - Obține token cu permisiuni `ads_read`

2. **Configurează în `.env`:**

```env
FACEBOOK_ACCESS_TOKEN=your_token_here
```

3. **Activează API-ul real:**
   - În `backend/services/adsLibrary.js`
   - Decomentează apelurile API reale
   - Comentează generarea de date mock

---

## 🎨 Interfața Aplicației

### **Secțiuni Meniu:**

```
🏠 Dashboard       → Prezentare generală + statistici
🔍 Explorează Spy  → Căutare și browse reclame externe
⭐ Salvate         → Reclamele tale favorite
📄 Reclamele Mele  → Propriile campanii
➕ Adaugă Reclamă  → Creează campanie nouă
📊 Analytics       → Rapoarte detaliate
```

---

## 🔧 Funcționalități Tehnice

### **Backend API:**

```
POST   /api/adslibrary/search          → Caută reclame
GET    /api/adslibrary/trending        → Reclame trending
GET    /api/adslibrary/advertiser/:id  → Reclame pe advertiser
GET    /api/adslibrary/details/:id     → Detalii reclamă
POST   /api/adslibrary/save            → Salvează reclamă
GET    /api/adslibrary/saved           → Reclamele salvate
DELETE /api/adslibrary/saved/:id       → Șterge salvată
PATCH  /api/adslibrary/saved/:id       → Update notițe
```

### **Date Stocate:**

```
📁 backend/data/
  ├── users.json      → Utilizatori
  ├── ads.json        → Reclamele tale
  └── savedAds.json   → Reclame salvate din explorare
```

---

## 🚨 Troubleshooting

### **Backend nu pornește:**

```powershell
# Verifică dacă portul 5000 e liber
netstat -ano | findstr :5000

# Reinstalează dependențele
cd backend
Remove-Item -Recurse -Force node_modules
npm install
```

### **Frontend nu pornește:**

```powershell
# Verifică dacă portul 3000 e liber
netstat -ano | findstr :3000

# Reinstalează dependențele
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
```

### **Erori de autentificare:**

- Asigură-te că backend-ul rulează
- Verifică console-ul (F12) pentru erori
- Șterge localStorage și încearcă din nou

---

## 🎯 Roadmap Viitor

### **Planificat:**

- [ ] Integrare reală Facebook Ads Library API
- [ ] Scraping pentru TikTok Ads
- [ ] Scraping pentru Google Ads
- [ ] Export PDF cu rapoarte competitive
- [ ] Alerte pentru reclame noi de la competitori
- [ ] AI pentru analiza copy-ului reclamelor
- [ ] Bază de date MongoDB
- [ ] Multi-user collaboration

---

## 📚 Resurse Utile

### **Facebook Ads Library:**

- [Ads Library Search](https://www.facebook.com/ads/library/)
- [API Documentation](https://developers.facebook.com/docs/marketing-api/reference/ads-archive/)

### **Best Practices:**

- Analizează minim 10-20 reclame înainte de a lansa campanie
- Salvează reclamele care rulează de mult timp (sunt profitabile)
- Notează patterns în copy, design, oferte
- Compară metrici între industrii

---

## 💬 Suport

**Probleme sau întrebări?**

- Verifică console-ul browser (F12) pentru erori
- Verifică terminalele backend/frontend pentru logs
- Citește secțiunea Troubleshooting

---

## 📄 Licență

Proiect pentru uz personal. Nu include cod din Ads Spy comercial.

---

**🎉 Succes cu explorarea reclamelor competitorilor! 🚀**
