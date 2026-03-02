# 🎯 Ghid Complet: Facebook Ads Library API Setup

## ⚠️ IMPORTANT: Diferența dintre API-uri

| Marketing API | Ads Library API |
|---------------|-----------------|
| Pentru propriul cont ads | Pentru TOATE ads publice |
| Folosește `ads_read` | NU folosește `ads_read` |
| Merge în Dev Mode | **NU merge în Dev Mode** |
| User Token | **User Access Token special** |
| Fără verificare | **Necesită Business Verification** |

**TU folosești Ads Library API** pentru a vedea toate reclamele publice!

---

## 📋 Pași OBLIGATORII pentru Ads Library API

### ✅ Pasul 1: Acceptă Termenii Ads Library API

1. **Mergi pe**: https://www.facebook.com/ads/library/api
2. Click pe **"Get Started"**
3. **Citește și acceptă** termenii și condițiile
4. **Confirmă identitatea** dacă îți cere (ID, pașaport, selfie)
5. Așteaptă confirmarea (instant sau câteva ore)

### ✅ Pasul 2: Verificare Business (Dacă e cerută)

1. În **Meta Developers** → App Dashboard
2. Mergi la **"Settings"** → **"Business Verification"**
3. Completează:
   - Business Name
   - Business Address  
   - Business Phone
   - Website (dacă ai)
4. Upload documente (Business Registration sau Tax ID)
5. Așteaptă aprobare (1-3 zile)

### ✅ Pasul 3: Adaugă-te ca Admin/Developer în App

1. În **App Dashboard** → **"Roles"** (sidebar stânga)
2. Click **"Add People"**
3. Introdu **email-ul tău Facebook**
4. Selectează rol: **"Administrator"** sau **"Developer"**
5. Acceptă invitația din email

### ✅ Pasul 4: Generează USER Access Token CORECT

**⚠️ ATENȚIE**: NU folosi `APP_ID|APP_SECRET` - nu funcționează pentru Ads Library!

#### În Graph API Explorer:

1. Mergi la: **https://developers.facebook.com/tools/explorer/**
2. Dropdown **"Facebook App"** → Selectează **"Ads Spy Tool"** (aplicația ta)
3. Dropdown **"User or Page"** → Selectează **user-ul tău** (nu Page)
4. Click pe **"Get Token"** → **"Get User Access Token"**
5. În fereastra de permisiuni:
   - ✅ **Bifează**: `ads_read` (chiar dacă pentru Ads Library e mai mult simbolic)
   - ✅ Bifează: `public_profile`
6. Click **"Generate Access Token"**
7. **Autentifică-te** cu contul Facebook (dacă îți cere)
8. **COPIAZĂ** token-ul lung (începe cu `EAAxxxx...`)

#### Verifică Token-ul:

1. Mergi la: **https://developers.facebook.com/tools/debug/accesstoken/**
2. Lipește token-ul generat
3. Click **"Debug"**
4. Verifică:
   - ✅ **App ID** = ID-ul aplicației tale
   - ✅ **User ID** = ID-ul tău
   - ✅ **Valid** = `true`
   - ✅ **Expires** = data viitoare (1-2 luni)

### ✅ Pasul 5: Adaugă Token-ul în `.env`

1. Deschide fișierul `.env` din folder-ul `backend`
2. Înlocuiește linia:
   ```
   FACEBOOK_ACCESS_TOKEN=
   ```
   cu token-ul tău COMPLET:
   ```
   FACEBOOK_ACCESS_TOKEN=EAAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. **Salvează** fișierul

### ✅ Pasul 6: Setează Aplicația în LIVE Mode (Dacă e necesar)

**Ads Library API nu funcționează în Development Mode!**

1. În **App Dashboard** → **"Settings"** → **"Basic"**
2. Scroll jos la **"App Mode"**
3. Dacă vezi **"Development"**, schimbă-l în **"Live"**
4. Click switch-ul **"OFF"** → **"ON"**

⚠️ **ATENȚIE**: Pentru Live Mode poate fi nevoie de:
- Privacy Policy URL
- Terms of Service URL
- App Icon
- Category selectată

### ✅ Pasul 7: Test și Verificare

1. **Restart backend-ul**:
   ```bash
   cd backend
   npm start
   ```

2. **Deschide frontend-ul**: http://localhost:3000

3. **Autentifică-te** și mergi la **"Explorează Spy"**

4. **Caută reclame**:
   - Caută keyword: `"fashion"`, `"tech"`, `"shoes"`, etc.
   - Selectează țara: **România**, **US**, etc.
   - Apasă **"Caută"**

5. **Verifică console-ul backend**:
   - ✅ Ar trebui să vezi: `"✅ Successfully fetched X REAL ads from Facebook!"`
   - ❌ Dacă vezi erori, vezi secțiunea Troubleshooting

---

## 🔥 Troubleshooting Erori Comune

### Error: "Application does not have permission" (code 10, subcode 2332002)

**Cauză**: Nu ai parcurs pașii de onboarding pentru Ads Library API

**Soluție**:
1. Mergi pe https://www.facebook.com/ads/library/api
2. Click "Get Started" și acceptă termenii
3. Confirmă identitatea dacă îți cere

### Error: "App role required" (code 10, subcode 2332004)

**Cauză**: Token-ul nu aparține unui user cu rol în aplicație

**Soluție**:
1. Verifică că ești adăugat ca Admin/Developer în app (Roles)
2. Regenerează token-ul cu ACELAȘI cont care are rol
3. Verifică în Token Debugger că User ID corespunde

### Error: "The parameter ad_reached_countries is required" (code 100)

**Cauză**: Parametrul țării lipsește sau e în format greșit

**Soluție**: ✅ REZOLVAT în cod - țara e setată automat la US dacă selectezi "Toate"

### Error: "Invalid OAuth access token" (code 190)

**Cauză**: Token-ul a expirat sau e invalid

**Soluție**:
1. Generează un token NOU din Graph API Explorer
2. Înlocuiește în `.env`
3. Restart backend

### Error: "Rate limit exceeded"

**Cauză**: Prea multe cereri (limită: 200/oră)

**Soluție**:
- Așteaptă 1 oră
- Reduce frecvența căutărilor
- Implementează caching

---

## 📊 Limitări Ads Library API

| Limitare | Valoare |
|----------|---------|
| **Rate Limit** | 200 requests/oră per token |
| **Rezultate per request** | Max 200 ads |
| **Istorique ads** | Ultimele 7 ani (de obicei) |
| **Date disponibile** | Limitate (fără targeting detaliat) |
| **Țări** | Trebuie specificată (nu poate fi 'ALL') |

### Ce POȚI vedea:
- ✅ Ad creative (text, imagine, titlu)
- ✅ Page name (advertiser)
- ✅ Platforms (Facebook, Instagram)
- ✅ Date de start/stop
- ✅ Spend estimate (range)
- ✅ Impressions estimate (range)

### Ce NU poți vedea:
- ❌ Targeting exact (vârstă, gen, interese)
- ❌ Metrics detaliate (CTR, CPC, conversii)
- ❌ Ads din conturi private
- ❌ Ads mai vechi de 7 ani

---

## 🎯 Exemple de Requests Valide

### Caută ads despre "fashion" în US:
```
GET https://graph.facebook.com/v19.0/ads_archive
  ?search_terms=fashion
  &ad_reached_countries=["US"]
  &ad_active_status=ALL
  &limit=25
  &access_token=YOUR_TOKEN
```

### Caută ads ACTIVE despre "tech" în România:
```
GET https://graph.facebook.com/v19.0/ads_archive
  ?search_terms=tech
  &ad_reached_countries=["RO"]
  &ad_active_status=ACTIVE
  &limit=50
  &access_token=YOUR_TOKEN
```

### Trending ads din US (fără keyword):
```
GET https://graph.facebook.com/v19.0/ads_archive
  ?search_terms=
  &ad_reached_countries=["US"]
  &ad_active_status=ACTIVE
  &limit=20
  &access_token=YOUR_TOKEN
```

---

## ✅ Checklist Final

Înainte să testezi, asigură-te că:

- [ ] Am parcurs onboarding-ul de pe facebook.com/ads/library/api
- [ ] Am verificat Business-ul (dacă a fost cerut)
- [ ] Sunt adăugat ca Admin/Developer în aplicație
- [ ] Am generat USER Access Token din Graph API Explorer
- [ ] Token-ul e valid (verificat în Token Debugger)
- [ ] Token-ul e adăugat corect în `.env`
- [ ] Aplicația e în LIVE mode (nu Development)
- [ ] Backend-ul rulează fără erori
- [ ] Am testat o căutare simplă (ex: "fashion" în US)

---

## 📞 Resurse Oficiale

- **Ads Library API Docs**: https://developers.facebook.com/docs/marketing-api/reference/ads-archive/
- **Onboarding Page**: https://www.facebook.com/ads/library/api
- **Graph API Explorer**: https://developers.facebook.com/tools/explorer/
- **Token Debugger**: https://developers.facebook.com/tools/debug/accesstoken/
- **Public Ads Library**: https://www.facebook.com/ads/library/ (manual search)

---

**💡 Sfat Final**: 

Ads Library API are restricții stricte. Dacă primești rejection sau erori persistente după ce ai urmat toți pașii, consideră:
1. **Așteaptă 24-48h** pentru verificări
2. **Contactează Facebook Support** din App Dashboard
3. **Folosește Public Ads Library** (manual) ca alternativă temporară

**Mult succes!** 🚀
