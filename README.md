# 🏥 We Healthy - Mobile Queue & Healthcare Service App

Aplikasi mobile untuk **antrean online fasilitas kesehatan** dengan fitur SOS darurat, pengaduan layanan, dan manajemen antrean real-time.

---

## 📋 Daftar Isi
- [Fitur Utama](#-fitur-utama)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Cara Install & Setup](#-cara-install--setup)
- [Cara Menjalankan](#-cara-menjalankan)
- [Environment Variables](#-environment-variables)
- [Struktur Project](#-struktur-project)
- [API Endpoints](#-api-endpoints)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Fitur Utama

### 1. **Ambil Antrean Online**
- Pilih fasilitas kesehatan terdekat
- Pilih jenis layanan (Poli Umum, Poli Gigi, dll)
- Dapatkan nomor antrean otomatis

### 2. **Antrean Saya**
- Lihat semua antrean (aktif & history)
- Status real-time (Menunggu, Dipanggil, Selesai)
- Batalkan antrean yang belum dipanggil

### 3. **SOS / Darurat**
- Panggilan darurat ke 119, 110, 113
- Deteksi lokasi otomatis
- Lihat fasilitas kesehatan terdekat (radius 10km)
- Hubungi fasilitas dengan 1-tap

### 4. **Layanan Pengaduan**
- Buat pengaduan terkait layanan
- Track status pengaduan (Pending, Reviewed, Resolved)
- Lihat tanggapan dari admin

### 5. **Autentikasi**
- Register dengan nama, email, password
- Login dengan validasi
- Token-based authentication (JWT)

---

## 🛠 Tech Stack

### **Frontend (Mobile)**
- **React Native** - Framework mobile
- **Expo** - Development platform
- **React Navigation** - Custom navigator
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **Expo Location** - GPS/Location services

### **Backend (Server)**
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

---

## 📦 Prerequisites

Sebelum install, pastikan sudah punya:

### 1. **Node.js & npm**
```bash
# Cek versi (minimal Node.js v16+)
node -v
npm -v
```
- Download: https://nodejs.org/

### 2. **MongoDB**
- **Opsi 1**: MongoDB Compass (lokal) - https://www.mongodb.com/products/compass
- **Opsi 2**: MongoDB Atlas (cloud) - https://www.mongodb.com/cloud/atlas

### 3. **Expo Go App** (di HP)
- Android: https://play.google.com/store/apps/details?id=host.exp.exponent
- iOS: https://apps.apple.com/app/expo-go/id982107779

### 4. **Git** (opsional)
```bash
git --version
```

---

## 🚀 Cara Install & Setup

### **Step 1: Clone/Download Project**
```bash
# Kalau pakai Git
git clone <repository-url>
cd JKT_86 MOBILEAPPS

# Atau download ZIP, lalu extract
```

### **Step 2: Setup Backend**

1. **Masuk ke folder backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Buat file `.env`**
```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

4. **Edit file `.env`** dengan text editor:
```env
MONGO_URI=mongodb://localhost:27017/wehealthy
JWT_SECRET=weHealthySecretKey2024
PORT=5000
```

> **Catatan**:
> - Kalau pakai **MongoDB Atlas** (cloud), ganti `MONGO_URI` dengan connection string dari Atlas
> - Ganti `JWT_SECRET` dengan string random yang lebih secure untuk production

5. **Seed database** (data fasilitas kesehatan dummy)
```bash
node seedFacilities.js
```

### **Step 3: Setup Frontend**

1. **Masuk ke folder frontend** (dari root project)
```bash
cd ../frontend
# atau dari backend: cd ../frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Update API URL** (edit `frontend/src/services/api.js`):
```javascript
// Line 4-5
const API_URL = 'http://192.168.X.X:5000/api'; // Ganti dengan IP komputer Anda
```

> **Cara cek IP komputer**:
> - Windows: `ipconfig` (lihat IPv4 Address)
> - Mac/Linux: `ifconfig` atau `ip addr`
> - Contoh: `192.168.1.10`

---

## ▶️ Cara Menjalankan

### **Step 1: Jalankan Backend Server**

Buka terminal/cmd di folder `backend`:
```bash
cd backend
npm run dev
```

✅ **Output sukses**:
```
Server started on port 5000
MongoDB Connected: localhost
```

> **Biarkan terminal ini tetap berjalan!**

### **Step 2: Jalankan Frontend (Expo)**

Buka terminal **BARU**, masuk ke folder `frontend`:
```bash
cd frontend
npx expo start --tunnel
```

✅ **Output sukses**: Muncul **QR Code** di terminal

### **Step 3: Scan QR Code di HP**

1. Buka **Expo Go** app di HP
2. **Scan QR Code** yang muncul di terminal
3. Tunggu aplikasi loading
4. ✅ **Done!** Aplikasi siap dipakai

---

## 🔐 Environment Variables

### **Backend** (`backend/.env`)

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/wehealthy` |
| `JWT_SECRET` | Secret key untuk JWT | `weHealthySecretKey2024` |
| `PORT` | Port backend server | `5000` |

### **Frontend** (`frontend/src/services/api.js`)

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `API_URL` | Backend API URL | `http://192.168.1.10:5000/api` |

---

## 📁 Struktur Project

```
JKT_86 MOBILEAPPS/
├── backend/                  # Backend Node.js + Express
│   ├── controllers/          # Business logic
│   ├── models/              # MongoDB models
│   ├── routes/              # API routes
│   ├── middleware/          # Auth middleware
│   ├── config/              # Database config
│   ├── .env                 # Environment variables
│   ├── index.js             # Entry point
│   ├── seedFacilities.js    # Seed data script
│   └── package.json
│
├── frontend/                # Frontend React Native
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # Auth context
│   │   ├── navigation/      # Custom navigator
│   │   ├── screens/         # App screens
│   │   │   ├── LoginScreen.js
│   │   │   ├── RegisterScreen.js
│   │   │   ├── HomeScreen.js
│   │   │   ├── FacilityListScreen.js
│   │   │   ├── QueueFormScreen.js
│   │   │   ├── MyQueueScreen.js
│   │   │   ├── SOSScreen.js
│   │   │   ├── ComplaintListScreen.js
│   │   │   └── ...
│   │   └── services/        # API services
│   ├── App.js              # Root component
│   └── package.json
│
└── README.md               # Dokumentasi ini
```

---

## 🌐 API Endpoints

### **Authentication**
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user

### **Facilities**
- `GET /api/facilities` - Get semua fasilitas
- `GET /api/facilities/nearby?lat=&lng=&radius=` - Get fasilitas terdekat

### **Queues**
- `POST /api/queues` - Buat antrean baru
- `GET /api/queues/my` - Get antrean saya
- `DELETE /api/queues/:id` - Batalkan antrean

### **Complaints**
- `POST /api/complaints` - Buat pengaduan
- `GET /api/complaints` - Get pengaduan saya

> **Auth Required**: Semua endpoint kecuali `/auth/register` dan `/auth/login` butuh header `x-auth-token`

---

## 🐛 Troubleshooting

### **1. Backend tidak connect ke MongoDB**
```
Error: connect ECONNREFUSED
```
**Solusi**:
- Pastikan MongoDB sudah running
- Windows: Buka MongoDB Compass
- Cek `MONGO_URI` di `.env` sudah benar

### **2. Frontend tidak bisa connect ke backend**
```
Network Error / Cannot connect
```
**Solusi**:
- Pastikan backend sudah running
- Cek `API_URL` di `frontend/src/services/api.js`
- Ganti dengan IP komputer yang benar
- HP dan komputer harus **1 jaringan WiFi**

### **3. Expo QR tidak muncul**
**Solusi**:
```bash
# Stop expo (Ctrl+C), lalu jalankan ulang
npx expo start --tunnel --clear
```

### **4. Aplikasi crash saat buka SOS**
**Solusi**:
- Izinkan akses lokasi di HP
- Aktifkan GPS/Location di HP
- Restart aplikasi

### **5. Cannot find module 'xxx'**
**Solusi**:
```bash
# Hapus node_modules, install ulang
rm -rf node_modules
npm install
```

---

## 👤 Default User untuk Testing

Setelah register, atau gunakan user dummy:

| Email | Password | Role |
|-------|----------|------|
| test@example.com | password123 | User |

> **Note**: Untuk testing, buat user baru via screen Register

---

## 📝 Notes Penting

1. **IP Address**: Selalu update `API_URL` di frontend sesuai IP komputer
2. **Same Network**: HP dan komputer harus di jaringan WiFi yang sama
3. **Firewall**: Kalau tidak bisa connect, matikan firewall sementara
4. **Port 5000**: Pastikan port 5000 tidak dipakai app lain
5. **MongoDB**: Backup data penting sebelum development

---

## 📞 Contact & Support

Untuk pertanyaan atau issue:
- **Email**: [your-email@example.com]
- **GitHub**: [repository-url]

---

## 📄 License

MIT License - Feel free to use for educational purposes

---

**Made with ❤️ for WeHealthy Project**
