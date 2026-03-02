# 🎯 Ads Spy Tool - Monitorizare Reclame Competitori

O platformă completă pentru **explorarea, analiza și salvarea reclamelor competitorilor** din Facebook Ads Library și alte platforme publicitare.

## 🌟 Caracteristici Principale

### 🔍 **Ads Spy - Explorare Reclame**

- Caută reclame după **keywords, brand-uri, industrii**
- Filtrare avansată: **țară, status, tip, platformă**
- Vezi reclame **trending** și populare
- Analizează **metrici** (impresii, cheltuieli, audiență)
- Informații complete despre **advertiser** și **targeting**

### ⭐ **Salvează Favorite**

- Salvează reclamele interesante cu **un click**
- Adaugă **notițe personale** pentru fiecare reclamă
- Organizare ușoară a reclamelor salvate
- Link direct către **reclama originală** în Ads Library

### 📊 **Dashboard & Analytics**

- Statistici complete despre toate reclamele
- Grafice interactive de performanță
- Analiza pe platforme (Facebook, Instagram, Google, etc.)
- Top reclame performante

### 🎨 **Managementul Propriilor Campanii**

- Creează și gestionează propriile reclame
- Tracking metrici în timp real
- Editare și actualizare detalii
- Export date și rapoarte

---

## 🚀 Instalare și Pornire

### Cerințe:

- Node.js 16+ ([Download](https://nodejs.org/))

### Instalare:

```bash
# Backend
cd backend
npm install

# Frontend (în alt terminal)
cd frontend
npm install
```

### Pornire:

```bash
# Terminal 1 - Backend
cd backend
npm start
# Server pornit pe: http://localhost:5000

# Terminal 2 - Frontend
cd frontend
npm start
# Aplicație disponibilă pe: http://localhost:3000
```

---

## 📖 Ghid Rapid de Utilizare

### 1️⃣ **Creează Cont**

- Accesează http://localhost:3000
- Înregistrează-te cu email și parolă
- Conectează-te la aplicație

### 2️⃣ **Explorează Reclame**

- Click pe **"Explorează Spy"** în meniu
- Caută după keywords: "fitness", "fashion", "tech", etc.
- Aplică filtre pentru rezultate mai bune
- Browse prin reclamele găsite

### 3️⃣ **Salvează & Analizează**

- Click pe ⭐ pentru a salva reclame interesante
- Adaugă notițe personale în secțiunea **"Salvate"**
- Analizează ce funcționează pentru competitori
- Inspiră-te pentru propriile campanii

### 4️⃣ **Vezi Analytics**

- Dashboard cu statistici generale
- Grafice de performanță
- Top reclame și tendințe

---

## 📂 Structura Proiectului

```
Site Ads SPy/
├── backend/                 # Server Node.js + Express
│   ├── routes/             # API endpoints
│   │   ├── auth.js         # Autentificare
│   │   ├── ads.js          # Propriile reclame
│   │   ├── analytics.js    # Statistici
│   │   └── adsLibrary.js   # Ads Spy features ⭐
│   ├── services/
│   │   └── adsLibrary.js   # Integrare Ads Library
│   ├── middleware/         # Auth JWT
│   ├── utils/             # Storage helpers
│   └── data/              # Date JSON (auto-generat)
│
├── frontend/              # React App
│   ├── src/
│   │   ├── pages/
│   │   │   ├── ExploreAds.js    # 🔍 Explorare reclame ⭐
│   │   │   ├── SavedAds.js      # ⭐ Reclame salvate ⭐
│   │   │   ├── Dashboard.js     # Dashboard
│   │   │   ├── AdsList.js       # Reclamele mele
│   │   │   └── Analytics.js     # Analytics
│   │   ├── components/    # Componente reutilizabile
│   │   └── context/       # Auth context
│   └── public/
│
├── GHID_COMPLET_ADS_SPY.md    # 📚 Documentație completă
└── README.md                   # Acest fișier
```

---

## 💡 Use Cases

### **Pentru E-commerce:**

- Descoperă ce produse promovează competitorii
- Analizează strategiile de discount
- Vezi ce copy funcționează în industrie

### **Pentru SaaS:**

- Identifică USP-urile folosite de competitori
- Analizează landing pages
- Vezi strategiile de trial/demo

### **Pentru Agenții de Marketing:**

- Cercetare competitivă pentru clienți
- Creează rapoarte cu insights
- Benchmarking industrie

---

## 📚 Documentație Completă

Pentru ghid detaliat cu exemple, strategii și best practices:
👉 **[GHID_COMPLET_ADS_SPY.md](GHID_COMPLET_ADS_SPY.md)**

---

**🎉 Explorează, Analizează, Învață din Competitori! 🚀**
