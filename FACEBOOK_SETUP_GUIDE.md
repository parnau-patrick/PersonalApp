# 🔑 Ghid Obținere Facebook Access Token pentru Ads Library API

## 📝 Pași Detaliați

### 1️⃣ Creează un Facebook Developer Account

1. Mergi pe **https://developers.facebook.com/**
2. Loghează-te cu contul tău de Facebook
3. Acceptă termenii și condițiile pentru dezvoltatori

### 2️⃣ Creează o Aplicație Facebook

1. Click pe **"My Apps"** (din meniul de sus dreapta)
2. Click pe **"Create App"**
3. Alege **"Business"** ca tip de aplicație
4. Completează:
   - **App Display Name**: `Ads Spy Tool` (sau orice nume)
   - **App Contact Email**: Email-ul tău
5. Click **"Create App"**

### 3️⃣ Adaugă Ads Library API Product

1. În dashboard-ul aplicației tale, scroll jos la **"Add Products to Your App"**
2. Găsește **"Ads Library"** și click **"Set Up"**
3. Acceptă termenii de utilizare pentru Ads Library

### 4️⃣ Obține Access Token

#### Metoda 1: Graph API Explorer (Token Temporar - 1-2 luni)

1. Mergi la **https://developers.facebook.com/tools/explorer/**
2. Din dropdown **"Facebook App"**, selectează aplicația ta
3. Din dropdown **"User or Page"**, selectează **"Get User Access Token"**
4. În fereastra care apare, bifează permisiunea:
   - ✅ **`ads_read`**
5. Click **"Generate Access Token"**
6. **COPIAZĂ** token-ul afișat (începe cu `EAAxxxx...`)

#### Metoda 2: Access Token Permanent (Recomandat pentru producție)

1. Obține User Token ca mai sus
2. Mergi la **https://developers.facebook.com/tools/debug/accesstoken/**
3. Lipește token-ul tău și click **"Debug"**
4. Click pe **"Extend Access Token"** (va extinde la ~60 zile)
5. Pentru token permanent:
   - Creează un **Page Access Token** de la o pagină Facebook
   - Sau folosește **App Access Token**: `<APP_ID>|<APP_SECRET>`

### 5️⃣ Adaugă Token-ul în Aplicație

1. Deschide fișierul `.env` din folderul `backend`
2. Înlocuiește linia:
   ```
   FACEBOOK_ACCESS_TOKEN=
   ```
   cu:
   ```
   FACEBOOK_ACCESS_TOKEN=EAAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. **Salvează** fișierul

### 6️⃣ Restart Backend-ul

Oprește și repornește serverul backend pentru a încărca noul token:

```bash
# Oprește procesele node
Get-Process -Name node | Stop-Process -Force

# Pornește backend-ul
cd backend
npm start
```

## ⚠️ Notițe Importante

### Limitări Facebook Ads Library API:

- **Rate Limits**:
  - 200 requests/oră per token
  - 200 ads per request (max)
- **Restricții Date**:
  - Nu poți vedea toate reclamele (doar cele active/recent active)
  - Datele de targeting sunt limitate
  - Nu ai acces la toate metricsurile
- **Token Expiration**:
  - User tokens expiră în 1-2 luni
  - Trebuie regenerat periodic

### Verificare Token:

Testează dacă token-ul funcționează:

```bash
curl "https://graph.facebook.com/v19.0/ads_archive?access_token=YOUR_TOKEN&search_terms=fashion&ad_reached_countries=US&limit=5"
```

## 🆘 Troubleshooting

### Error: "Invalid OAuth access token"

- Token-ul a expirat → Generează unul nou
- Token-ul nu are permisiunea `ads_read` → Regenerează cu permisiunea corectă

### Error: "Application does not have the capability to make this API call"

- Asigură-te că ai adăugat **Ads Library** product în app

### Error: "Rate limit exceeded"

- Ai făcut prea multe cereri → Așteaptă 1 oră
- Folosește un fallback la date mock

### Nu vezi date reale / vezi doar mock:

- Verifică că `.env` conține token-ul corect
- Restart backend după modificarea `.env`
- Verifică console-ul backend pentru mesaje: "🌐 Fetching REAL ads..."

## 🎯 Fallback la Mock Data

Aplicația va folosi automat **date mock (false)** dacă:

- Nu există `FACEBOOK_ACCESS_TOKEN` în `.env`
- Token-ul este invalid sau expirat
- API-ul Facebook returnează eroare

Vei vedea în console:

- ✅ "Successfully fetched X REAL ads" → Date reale
- ⚠️ "Using MOCK data" → Date false pentru testare

## 📚 Resurse Utile

- **Facebook Ads Library API Docs**: https://developers.facebook.com/docs/marketing-api/reference/ads-archive
- **Graph API Explorer**: https://developers.facebook.com/tools/explorer/
- **Access Token Debugger**: https://developers.facebook.com/tools/debug/accesstoken/
- **Facebook Ads Library Public Search**: https://www.facebook.com/ads/library/

---

**💡 Tip**: Pentru testare rapidă, poți folosi date mock (fără token). Pentru producție și date reale, configurează token-ul Facebook!
