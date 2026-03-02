# Ghid de Instalare și Pornire - Ads Tracker

## 📋 Prezentare Generală

Ai acum o aplicație completă de monitorizare a reclamelor cu:

- **Backend**: API RESTful cu Node.js și Express
- **Frontend**: Interfață modernă cu React
- **Autentificare**: Sistem de login și register
- **Dashboard**: Vizualizare statistici și grafice
- **Managementul Reclamelor**: CRUD complet pentru reclame
- **Analytics**: Rapoarte detaliate de performanță

## 🚀 Instalare

### Pasul 1: Instalează Node.js

Dacă nu ai Node.js instalat, descarcă-l de aici: https://nodejs.org/
(Versiunea recomandată: 16.x sau mai nouă)

### Pasul 2: Instalează Backend

Deschide PowerShell în folderul `backend`:

```powershell
cd "C:\Users\parna\OneDrive\Desktop\Site Ads SPy\backend"
npm install
```

### Pasul 3: Instalează Frontend

Deschide o nouă fereastră PowerShell în folderul `frontend`:

```powershell
cd "C:\Users\parna\OneDrive\Desktop\Site Ads SPy\frontend"
npm install
```

## ▶️ Pornire Aplicație

### Pornește Backend (Terminal 1):

```powershell
cd "C:\Users\parna\OneDrive\Desktop\Site Ads SPy\backend"
npm start
```

Serverul va porni pe: **http://localhost:5000**

### Pornește Frontend (Terminal 2):

```powershell
cd "C:\Users\parna\OneDrive\Desktop\Site Ads SPy\frontend"
npm start
```

Aplicația se va deschide automat în browser la: **http://localhost:3000**

## 🎯 Cum să Folosești Aplicația

### 1. **Creează un Cont**

- Accesează http://localhost:3000
- Click pe "Înregistrează-te"
- Completează formularul de înregistrare

### 2. **Conectează-te**

- Folosește email-ul și parola
- Vei fi redirecționat către Dashboard

### 3. **Adaugă Prima Reclamă**

- Click pe "Adaugă Reclamă" din meniu
- Completează detaliile reclamei:
  - Titlu
  - Descriere
  - Platformă (Facebook, Instagram, Google, etc.)
  - URL imagine (opțional)
  - Buget
  - Setări de targeting

### 4. **Monitorizează Performanța**

- **Dashboard**: Vezi statistici generale
- **Reclame**: Lista completă cu toate reclamele
- **Analytics**: Rapoarte detaliate și grafice

### 5. **Actualizează Metrici**

- Click pe o reclamă pentru a vedea detalii
- Folosește butonul "Actualizează Metrici" pentru a simula performanța

## 📂 Structura Proiectului

```
Site Ads SPy/
├── backend/
│   ├── routes/          # Endpoint-uri API (auth, ads, analytics)
│   ├── middleware/      # Autentificare JWT
│   ├── utils/          # Funcții helper (storage)
│   ├── data/           # Fișiere JSON (generat automat)
│   ├── server.js       # Server principal
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/ # Componente reutilizabile (Navbar, Sidebar)
│   │   ├── pages/      # Pagini (Dashboard, AdsList, etc.)
│   │   ├── context/    # Context API pentru autentificare
│   │   ├── App.js      # Aplicație principală
│   │   └── index.js    # Entry point
│   └── package.json
│
└── README.md
```

## 🔧 Funcționalități Principale

### Backend API Endpoints:

**Autentificare:**

- `POST /api/auth/register` - Înregistrare utilizator
- `POST /api/auth/login` - Login

**Reclame:**

- `GET /api/ads` - Obține toate reclamele (cu filtre)
- `GET /api/ads/:id` - Obține o reclamă
- `POST /api/ads` - Creează reclamă nouă
- `PUT /api/ads/:id` - Actualizează reclamă
- `DELETE /api/ads/:id` - Șterge reclamă
- `PATCH /api/ads/:id/metrics` - Actualizează metrici

**Analytics:**

- `GET /api/analytics/dashboard` - Statistici dashboard
- `GET /api/analytics/performance` - Date de performanță

### Frontend Pagini:

- **Login/Register** - Autentificare
- **Dashboard** - Prezentare generală, grafice
- **Reclame** - Lista și managementul reclamelor
- **Detalii Reclamă** - Informații complete, editare
- **Adaugă Reclamă** - Formular de creare
- **Analytics** - Rapoarte detaliate

## 🎨 Personalizare

### Schimbă Culorile:

Editează fișierele `.css` din frontend pentru a modifica schema de culori.

### Adaugă Platforme Noi:

1. Backend: Actualizează validarea în `routes/ads.js`
2. Frontend: Adaugă opțiuni în select-urile din `CreateAd.js` și `AdDetails.js`

### Modifică JWT Secret:

În `backend/.env`, schimbă `JWT_SECRET` cu o cheie mai sigură în producție.

## 🔒 Securitate

**Importante pentru producție:**

1. Schimbă `JWT_SECRET` în `.env`
2. Folosește o bază de date reală (MongoDB, PostgreSQL)
3. Adaugă validări mai stricte
4. Implementează rate limiting
5. Folosește HTTPS

## 📊 Date

Datele sunt salvate în `backend/data/`:

- `users.json` - Utilizatori înregistrați
- `ads.json` - Reclamele create

**Notă**: Aceasta este o soluție simplă pentru dezvoltare. Pentru producție, recomandăm o bază de date reală.

## 🐛 Probleme Comune

**Backend nu pornește:**

- Verifică dacă portul 5000 este liber
- Rulează din nou `npm install` în folderul backend

**Frontend nu pornește:**

- Verifică dacă portul 3000 este liber
- Rulează din nou `npm install` în folderul frontend

**Erori de autentificare:**

- Asigură-te că backend-ul rulează
- Verifică că URL-ul API este corect (http://localhost:5000)

## 💡 Sfaturi

- Păstrează ambele terminale deschise (backend și frontend)
- Backend trebuie să ruleze mereu când folosești aplicația
- Datele sunt persistente între sesiuni
- Poți adăuga cât de multe reclame dorești

## 📝 Licență

Acest proiect este pentru uz personal. Nu include cod din Ads Spy original - este o implementare independentă.

---

**Întrebări?** Verifică console-ul browser-ului (F12) pentru erori sau verifică terminalele pentru mesaje de eroare.
