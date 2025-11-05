// app.js - Main Application File
import { 
    createGrade, 
    getAllGrades, 
    getGradeById, 
    updateGrade, 
    deleteGrade, 
    listenToGrades,
    searchGrades 
  } from './grade-model.js';
  
  // ============= 1. CREATE - Tambah data baru =============
  async function tambahData() {
    try {
      const result = await createGrade({
        nim: "12345678",
        nama: "John Doe",
        mataKuliah: "Pemrograman Web",
        nilai: 85
      });
      
      if (result.success) {
        console.log("✅ Data berhasil ditambahkan dengan ID:", result.id);
        alert("Data berhasil ditambahkan!");
      } else {
        console.error("❌ Gagal menambahkan data:", result.error);
        alert("Gagal menambahkan data: " + result.error);
      }
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Terjadi kesalahan: " + error.message);
    }
  }
  
  // ============= 2. READ - Ambil semua data =============
  async function ambilSemuaData() {
    try {
      const grades = await getAllGrades();
      console.log("📊 Total data:", grades.length);
      console.log("📋 Data lengkap:", grades);
      
      // Tampilkan data di console dengan format tabel
      console.table(grades);
      
      return grades;
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Gagal mengambil data: " + error.message);
      return [];
    }
  }
  
  // ============= 3. READ - Ambil data berdasarkan ID =============
  async function ambilDataById(docId) {
    try {
      const grade = await getGradeById(docId);
      
      if (grade) {
        console.log("📄 Data ditemukan:", grade);
        return grade;
      } else {
        console.log("⚠️ Data tidak ditemukan");
        alert("Data dengan ID tersebut tidak ditemukan");
        return null;
      }
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Gagal mengambil data: " + error.message);
      return null;
    }
  }
  
  // ============= 4. UPDATE - Update data =============
  async function updateData(docId, updatedData) {
    try {
      const result = await updateGrade(docId, updatedData);
      
      if (result.success) {
        console.log("✅ Data berhasil diupdate");
        alert("Data berhasil diupdate!");
      } else {
        console.error("❌ Gagal mengupdate data:", result.error);
        alert("Gagal mengupdate data: " + result.error);
      }
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Terjadi kesalahan: " + error.message);
    }
  }
  
  // ============= 5. DELETE - Hapus data =============
  async function hapusData(docId) {
    try {
      // Konfirmasi sebelum menghapus
      const konfirmasi = confirm("Apakah Anda yakin ingin menghapus data ini?");
      
      if (!konfirmasi) {
        console.log("⏸️ Penghapusan dibatalkan");
        return;
      }
      
      const result = await deleteGrade(docId);
      
      if (result.success) {
        console.log("✅ Data berhasil dihapus");
        alert("Data berhasil dihapus!");
      } else {
        console.error("❌ Gagal menghapus data:", result.error);
        alert("Gagal menghapus data: " + result.error);
      }
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Terjadi kesalahan: " + error.message);
    }
  }
  
  // ============= 6. REALTIME LISTENER - Dengarkan perubahan data =============
  let unsubscribeListener = null;
  
  function setupRealtimeListener() {
    try {
      console.log("🔄 Memulai realtime listener...");
      
      unsubscribeListener = listenToGrades((grades) => {
        console.log("🔔 Data updated (realtime):", grades.length, "records");
        console.table(grades);
        
        // Update UI di sini
        updateUI(grades);
      });
      
      console.log("✅ Realtime listener aktif");
    } catch (error) {
      console.error("❌ Error setup listener:", error);
      alert("Gagal memulai realtime listener: " + error.message);
    }
  }
  
  // Fungsi untuk stop realtime listener
  function stopRealtimeListener() {
    if (unsubscribeListener) {
      unsubscribeListener();
      console.log("⏹️ Realtime listener dihentikan");
      unsubscribeListener = null;
    }
  }
  
  // ============= 7. SEARCH - Cari data =============
  async function cariData(searchTerm) {
    try {
      console.log("🔍 Mencari:", searchTerm);
      const results = await searchGrades(searchTerm);
      console.log("📊 Hasil pencarian:", results.length, "data ditemukan");
      console.table(results);
      
      return results;
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Gagal mencari data: " + error.message);
      return [];
    }
  }
  
  // ============= FUNGSI HELPER - Update UI =============
  function updateUI(grades) {
    // Contoh: Update tabel di HTML
    const tableBody = document.getElementById('tableBody');
    
    if (!tableBody) {
      console.log("⚠️ Element tableBody tidak ditemukan");
      return;
    }
    
    if (grades.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 20px;">
            Belum ada data
          </td>
        </tr>
      `;
      return;
    }
    
    // Render data ke tabel
    tableBody.innerHTML = grades.map((grade, index) => {
      const gradeValue = getGrade(grade.nilai);
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${grade.nim}</td>
          <td>${grade.nama}</td>
          <td>${grade.mataKuliah}</td>
          <td>${grade.nilai}</td>
          <td><span class="badge grade-${gradeValue}">${gradeValue}</span></td>
          <td>
            <button onclick="editData('${grade.id}')">Edit</button>
            <button onclick="deleteData('${grade.id}')">Hapus</button>
          </td>
        </tr>
      `;
    }).join('');
  }
  
  // Fungsi untuk menghitung grade
  function getGrade(nilai) {
    if (nilai >= 85) return 'A';
    if (nilai >= 70) return 'B';
    if (nilai >= 60) return 'C';
    if (nilai >= 50) return 'D';
    return 'E';
  }
  
  // ============= EXPORT FUNCTIONS =============
  // Export fungsi agar bisa dipanggil dari console atau file lain
  window.tambahData = tambahData;
  window.ambilSemuaData = ambilSemuaData;
  window.ambilDataById = ambilDataById;
  window.updateData = updateData;
  window.hapusData = hapusData;
  window.setupRealtimeListener = setupRealtimeListener;
  window.stopRealtimeListener = stopRealtimeListener;
  window.cariData = cariData;
  
  // ============= INISIALISASI SAAT HALAMAN DIMUAT =============
  document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Aplikasi dimuat');
    console.log('📦 Terhubung ke Firestore Database');
    
    // Setup realtime listener otomatis
    setupRealtimeListener();
    
    // Cleanup saat halaman ditutup
    window.addEventListener('beforeunload', () => {
      stopRealtimeListener();
    });
  });
  
  // ============= CONTOH PENGGUNAAN DI CONSOLE =============
  console.log(`
  📚 CARA PENGGUNAAN:
  
  1. Tambah Data:
     tambahData()
  
  2. Ambil Semua Data:
     ambilSemuaData()
  
  3. Ambil Data by ID:
     ambilDataById("document_id_disini")
  
  4. Update Data:
     updateData("document_id_disini", {
       nilai: 90,
       mataKuliah: "Basis Data"
     })
  
  5. Hapus Data:
     hapusData("document_id_disini")
  
  6. Setup Realtime Listener:
     setupRealtimeListener()
  
  7. Stop Realtime Listener:
     stopRealtimeListener()
  
  8. Cari Data:
     cariData("john")
  `);