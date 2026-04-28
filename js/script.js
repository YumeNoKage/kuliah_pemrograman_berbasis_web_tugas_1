// ========================================
// SHARED FUNCTIONS - SITTA Universitas Terbuka
// ========================================

// ========================================
// 1. Greeting Function - Based on Time
// ========================================
function getGreeting() {
  const now = new Date();
  const hour = now.getHours();
  
  if (hour >= 5 && hour < 12) {
    return "Selamat Pagi";
  } else if (hour >= 12 && hour < 15) {
    return "Selamat Siang";
  } else if (hour >= 15 && hour < 18) {
    return "Selamat Sore";
  } else {
    return "Selamat Malam";
  }
}

function updateGreeting() {
  const greetingElement = document.getElementById('greeting-text');
  if (greetingElement) {
    const waktu = getGreeting();
    greetingElement.textContent = `${waktu},`;
  }
}

// ========================================
// 2. Modal Functions
// ========================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking overlay
document.addEventListener('DOMContentLoaded', function() {
  const modals = document.querySelectorAll('.modal-overlay');
  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  });
});

// ========================================
// 3. Login Validation
// ========================================
function validateLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  
  if (!email || !password) {
    alert('Mohon isi email dan password terlebih dahulu!');
    return false;
  }

  // Cek data dummy dari data.js
  if (typeof dataPengguna === 'undefined') {
    alert('Data pengguna tidak ditemukan. Pastikan file data.js sudah terhubung.');
    return false;
  }

  const user = dataPengguna.find(u => u.email === email && u.password === password);

  if (user) {
    // Simpan session user
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
    return false;
  } else {
    alert('User belum terdaftar atau email/password salah!');
    return false;
  }
}

// ========================================
// 4. Logout Function
// ========================================
function logout() {
  if (confirm('Apakah Anda yakin ingin keluar?')) {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  }
}

// ========================================
// 5. Check Authentication
// ========================================
function checkAuth() {
  const currentUser = sessionStorage.getItem('currentUser');
  if (!currentUser && !window.location.href.includes('login.html')) {
    window.location.href = '../login.html';
    return false;
  }
  return true;
}

// ========================================
// 6. Get Current User
// ========================================
function getCurrentUser() {
  const userStr = sessionStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

// ========================================
// 7. Display User Info
// ========================================
function displayUserInfo() {
  const user = getCurrentUser();
  if (user) {
    const nameElement = document.getElementById('user-name');
    const roleElement = document.getElementById('user-role');
    const avatarElement = document.getElementById('user-avatar');
    
    if (nameElement) nameElement.textContent = user.nama;
    if (roleElement) roleElement.textContent = user.role + ' - ' + user.lokasi;
    if (avatarElement) avatarElement.textContent = user.nama.charAt(0);
  }
}

// ========================================
// 8. Format Date
// ========================================
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

// ========================================
// 9. Format Currency
// ========================================
function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(amount);
}

// ========================================
// 10. Get Stock Status Badge
// ========================================
function getStockBadge(stok) {
  if (stok >= 300) {
    return '<span class="stock-badge high">Tersedia</span>';
  } else if (stok >= 100) {
    return '<span class="stock-badge medium">Terbatas</span>';
  } else {
    return '<span class="stock-badge low">Habis</span>';
  }
}

// ========================================
// 11. Search Tracking
// ========================================
function searchTracking() {
  const nomorDO = document.getElementById('search-input').value.trim();
  const resultContainer = document.getElementById('tracking-result');
  
  if (!nomorDO) {
    alert('Mohon masukkan nomor Delivery Order!');
    return;
  }
  
  const data = dataTracking[nomorDO];
  
  if (!data) {
    resultContainer.innerHTML = `
      <div class="alert alert-danger">
        <strong>Data tidak ditemukan!</strong><br>
        Nomor DO ${nomorDO} tidak ditemukan dalam sistem.
      </div>
    `;
    return;
  }
  
  // Calculate progress percentage
  let progressPercent = 0;
  let statusClass = 'warning';
  
  switch (data.status) {
    case 'Menunggu':
      progressPercent = 20;
      statusClass = 'warning';
      break;
    case 'Dalam Perjalanan':
      progressPercent = 60;
      statusClass = '';
      break;
    case 'Dikirim':
      progressPercent = 100;
      statusClass = 'success';
      break;
    default:
      progressPercent = 0;
      statusClass = '';
  }
  
  // Build timeline HTML
  let timelineHTML = '';
  data.perjalanan.forEach((item, index) => {
    timelineHTML += `
      <div class="timeline-item">
        <div class="timeline-time">${item.waktu}</div>
        <div class="timeline-content">
          <p>${item.keterangan}</p>
        </div>
      </div>
    `;
  });
  
  // Render result
  resultContainer.innerHTML = `
    <div class="tracking-result animate-slideUp">
      <div class="tracking-header">
        <div class="tracking-id">${data.nomorDO}</div>
        <h3>${data.nama}</h3>
        <p>Status: <strong>${data.status}</strong></p>
      </div>
      <div class="tracking-body">
        <div class="progress mb-3">
          <div class="progress-bar ${statusClass}" style="width: ${progressPercent}%">
            ${progressPercent}%
          </div>
        </div>
        
        <div class="tracking-info">
          <div class="info-card">
            <div class="info-label">Ekspedisi</div>
            <div class="info-value">${data.ekspedisi}</div>
          </div>
          <div class="info-card">
            <div class="info-label">Tanggal Kirim</div>
            <div class="info-value">${formatDate(data.tanggalKirim)}</div>
          </div>
          <div class="info-card">
            <div class="info-label">Jenis Paket</div>
            <div class="info-value">${data.paket}</div>
          </div>
          <div class="info-card">
            <div class="info-label">Total Pembayaran</div>
            <div class="info-value">${data.total}</div>
          </div>
        </div>
        
        <h4 class="mb-2">Riwayat Pengiriman</h4>
        <div class="timeline">
          ${timelineHTML}
        </div>
      </div>
    </div>
  `;
}

// ========================================
// 12. Render Stock Table
// ========================================
function renderStockTable() {
  const tableBody = document.getElementById('stock-table-body');
  if (!tableBody) return;
  
  let html = '';
  dataBahanAjar.forEach((item, index) => {
    const badge = getStockBadge(item.stok);
    html += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.kodeLokasi}</td>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.edisi}</td>
        <td>${item.stok}</td>
        <td>${badge}</td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="editRow(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteRow(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });
  
  tableBody.innerHTML = html;
}

// ========================================
// 13. Add New Stock Row
// ========================================
function addStockRow() {
  const kodeLokasi = document.getElementById('add-kode-lokasi').value;
  const kodeBarang = document.getElementById('add-kode-barang').value;
  const namaBarang = document.getElementById('add-nama-barang').value;
  const jenisBarang = document.getElementById('add-jenis-barang').value;
  const edisi = document.getElementById('add-edisi').value;
  const stok = document.getElementById('add-stok').value;
  
  if (!kodeLokasi || !kodeBarang || !namaBarang || !jenisBarang || !edisi || !stok) {
    alert('Mohon isi semua field!');
    return;
  }
  
  const newItem = {
    kodeLokasi: kodeLokasi,
    kodeBarang: kodeBarang,
    namaBarang: namaBarang,
    jenisBarang: jenisBarang,
    edisi: edisi,
    stok: parseInt(stok),
    cover: "img/default.jpg"
  };
  
  dataBahanAjar.push(newItem);
  renderStockTable();
  closeModal('add-modal');
  clearAddForm();
  
  alert('Data berhasil ditambahkan!');
}

// ========================================
// 14. Clear Add Form
// ========================================
function clearAddForm() {
  document.getElementById('add-kode-lokasi').value = '';
  document.getElementById('add-kode-barang').value = '';
  document.getElementById('add-nama-barang').value = '';
  document.getElementById('add-jenis-barang').value = 'BMP';
  document.getElementById('add-edisi').value = '1';
  document.getElementById('add-stok').value = '';
}

// ========================================
// 15. Edit Row (Placeholder)
// ========================================
function editRow(index) {
  alert('Fitur edit untuk baris ' + (index + 1) + ' - Fitur ini bisa dikembangkan lebih lanjut.');
}

// ========================================
// 16. Delete Row
// ========================================
function deleteRow(index) {
  if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
    dataBahanAjar.splice(index, 1);
    renderStockTable();
    alert('Data berhasil dihapus!');
  }
}

// ========================================
// 17. Forgot Password (Dummy)
// ========================================
function forgotPassword() {
  const email = prompt('Masukkan email Anda untuk reset password:');
  if (email) {
    const user = dataPengguna.find(u => u.email === email);
    if (user) {
      alert(`Password Anda adalah: ${user.password}\n\n(Catatan: Ini hanya untuk pengembangan)`);
    } else {
      alert('Email tidak ditemukan!');
    }
  }
}

// ========================================
// 18. Register (Dummy)
// ========================================
function registerUser() {
  const nama = document.getElementById('reg-nama').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const confirmPassword = document.getElementById('reg-confirm-password').value;
  
  if (!nama || !email || !password || !confirmPassword) {
    alert('Mohon isi semua field!');
    return;
  }
  
  if (password !== confirmPassword) {
    alert('Password dan Konfirmasi Password tidak sama!');
    return;
  }
  
  // Check if email already exists
  const existingUser = dataPengguna.find(u => u.email === email);
  if (existingUser) {
    alert('Email sudah terdaftar!');
    return;
  }
  
  // Add new user
  const newUser = {
    id: dataPengguna.length + 1,
    nama: nama,
    email: email,
    password: password,
    role: "Pengguna",
    lokasi: "Baru"
  };
  
  dataPengguna.push(newUser);
  closeModal('register-modal');
  clearRegisterForm();
  
  alert('Registrasi berhasil! Silakan login dengan email dan password Anda.');
}

// ========================================
// 19. Clear Register Form
// ========================================
function clearRegisterForm() {
  document.getElementById('reg-nama').value = '';
  document.getElementById('reg-email').value = '';
  document.getElementById('reg-password').value = '';
  document.getElementById('reg-confirm-password').value = '';
}

// ========================================
// 20. Initialize Page
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  // Update greeting on dashboard
  updateGreeting();
  
  // Display user info if logged in
  displayUserInfo();
  
  // Render stock table if on stock page
  if (document.getElementById('stock-table-body')) {
    renderStockTable();
  }
});