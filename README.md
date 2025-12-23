# Medeva Technical Test (Fullstack)

Repositori ini berisi implementasi Tes Teknis Fullstack untuk Medeva, yang terdiri dari Backend Express.js dan Frontend React + TypeScript.

## 📂 Struktur Proyek

- **/backend**: Server menggunakan Express JS dengan Arsitektur MVC.
- **/frontend**: Aplikasi Client menggunakan React, Vite, dan TypeScript.

## 📋 Persyaratan Sistem

- **Node.js**: v16 atau yang lebih baru.
- **NPM**: Biasanya sudah terinstall bersama Node.js.

---

## 🚀 Cara Menjalankan Aplikasi

Ikuti langkah-langkah berikut untuk menjalankan aplikasi secara lokal.

### 1. Menjalankan Backend (Server)

Backend bertanggung jawab untuk menangani API, autentikasi, dan manajemen data karyawan.

```bash
cd backend
npm install
npm start
```

*   Server akan berjalan di: `http://localhost:3000`

### 2. Menjalankan Frontend (Client)

Frontend adalah antarmuka pengguna (UI) yang dibangun dengan desain "Medeva Mint".

```bash
cd frontend
npm install
npm run dev
```

*   Aplikasi akan berjalan di: `http://localhost:5173`

---

## 🔑 Akun Uji Coba (Credentials)

Gunakan akun berikut untuk login ke aplikasi:

| Role | Username | Password | Deskripsi |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Akses penuh (Lihat, Tambah, Edit Data Karyawan) |
| **User** | `user` | `user123` | Akses terbatas (Hanya lihat Dashboard) |

---

## 📚 Dokumentasi API (Endpoints)

Berikut adalah daftar endpoint API yang tersedia di Backend.

### 1. Autentikasi

#### **Login**
Digunakan untuk masuk dan mendapatkan token akses.

*   **URL**: `POST /auth/login`
*   **Body (JSON)**:
    ```json
    {
      "username": "admin",
      "password": "admin123"
    }
    ```
*   **Response**: Mengembalikan token JWT dan data user.

### 2. Data Karyawan (Protected)

Semua endpoint ini memerlukan Header: `Authorization: Bearer <TOKEN>`.

#### **Ambil Semua Karyawan**
Mengambil daftar karyawan dengan fitur pencarian dan paginasi.

*   **URL**: `GET /employees`
*   **Query Params**:
    *   `q`: Pencarian (Nama/Username)
    *   `page`: Halaman ke-n (Default: 1)
    *   `limit`: Jumlah data per halaman (Default: 10)
    *   `status`: Filter status (`Aktif` / `Non-Aktif`)

#### **Tambah Karyawan (Admin Only)**
Menambahkan data karyawan baru.

*   **URL**: `POST /employees`
*   **Body (JSON)**:
    ```json
    {
      "fullName": "Budi Santoso",
      "nik": "320112345678",
      "username": "budisantoso",
      "email": "budi@example.com",
      "password": "password123",
      "gender": "Laki-laki",
      "birthPlace": "Jakarta",
      "birthDate": "1990-01-01",
      "phone": "08123456789",
      "address": "Jl. Sudirman No. 1",
      "roles": ["Manager"],
      "department": "IT",
      "contractStart": "2023-01-01",
      "contractEnd": "2024-01-01",
      "status": "Aktif"
    }
    ```

#### **Update Karyawan (Admin Only)**
Memperbarui data karyawan berdasarkan ID.

*   **URL**: `PUT /employees/:id`
*   **Contoh URL**: `PUT /employees/550e8400-e29b-41d4-a716-446655440000`
*   **Body (JSON)**:
    ```json
    {
      "fullName": "Budi Santoso Edit",
      "department": "HRD"
    }
    ```

---

## 🛠️ Teknologi yang Digunakan

### Backend
*   **Express.js**: Framework server.
*   **JSONWebToken (JWT)**: Untuk autentikasi aman.
*   **BcryptJS**: Hashing password.
*   **Arsitektur MVC**: Controller, Service, Route terpisah.

### Frontend
*   **React 18**: Library UI.
*   **TypeScript**: Keamanan tipe data.
*   **Vite**: Build tool yang cepat.
*   **Axios**: HTTP Client dengan Interceptors (Otomatis logout jika 401).
*   **Yup**: Validasi form.
*   **CSS Modules/Inline**: Styling tanpa framework CSS berat (sesuai request).

## 📝 Catatan Penting
*   **Environment Variables**: Untuk tes teknis ini, `SECRET_KEY` di-hardcode di `authMiddleware.js` untuk kemudahan pengujian. Di produksi, variabel ini harus dipindahkan ke file `.env`.
*   **Mock Data**: Data disimpan di memori (`mockData.js`), sehingga akan reset setiap kali server di-restart.
