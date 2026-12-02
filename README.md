# Portofolio Web - Achmad Labib Haikal Ilyasin

Project UTS Pemrograman Web berupa website portofolio pribadi. Data profil, riwayat proyek, dan daftar skill disimpan di file `data.json` lalu dibaca dan ditampilkan ke halaman utama menggunakan Flask.

## Teknologi yang Digunakan
- Python & Flask
- HTML, CSS, dan JavaScript
- JSON (`data.json`)

## Cara Menjalankan di Lokal

1. Masuk ke folder proyek:
   ```bash
   cd portofolio
   ```

2. Aktifkan virtual environment:
   ```bash
   # Windows (PowerShell)
   .\.venv\Scripts\Activate.ps1
   ```

3. Install paket yang dibutuhkan:
   ```bash
   pip install -r requirements.txt
   ```

4. Jalankan server Flask:
   ```bash
   python app.py
   ```

5. Buka browser dan akses `http://127.0.0.1:5000`.