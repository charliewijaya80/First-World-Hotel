const defaultRooms = [
  {
    id: 1,
    name: "Deluxe King Room",
    price: 750000,
    facilities: "King Bed, AC, Smart TV, Hot Shower, WiFi",
    available: true,
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Executive Suite",
    price: 1250000,
    facilities: "King Bed, Living Room, Bathtub, City View",
    available: true,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Presidential Suite",
    price: 2500000,
    facilities: "Master Bedroom, Private Balcony, Jacuzzi",
    available: true,
    img: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    name: "Family Garden Room",
    price: 1500000,
    facilities: "2 Queen Beds, Garden Access, Sofa Bed",
    available: true,
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
  },
];

let state = {
  currentView: "home",
  currentUser: JSON.parse(localStorage.getItem("fw_current_user")) || null,
  rooms: JSON.parse(localStorage.getItem("fw_rooms")) || defaultRooms,
  bookings: JSON.parse(localStorage.getItem("fw_bookings")) || [
    {
      id: "BK-9821",
      customerName: "Freddlie Lyn",
      email: "freddlie@mail.com",
      roomName: "Deluxe King Room",
      checkIn: "2026-06-10",
      checkOut: "2026-06-12",
      total: 1650000,
      status: "Confirmed",
      payment: "BCA Virtual Account",
    },
  ],
  refunds: JSON.parse(localStorage.getItem("fw_refunds")) || [],
  authRole: "customer",
  authMode: "login",
};

function saveState() {
  localStorage.setItem("fw_current_user", JSON.stringify(state.currentUser));
  localStorage.setItem("fw_rooms", JSON.stringify(state.rooms));
  localStorage.setItem("fw_bookings", JSON.stringify(state.bookings));
  localStorage.setItem("fw_refunds", JSON.stringify(state.refunds));
}

function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("fw_dark", isDark);
  document.getElementById("theme-icon").className = isDark
    ? "fa-solid fa-sun text-lg"
    : "fa-solid fa-moon text-lg";
}

if (localStorage.getItem("fw_dark") === "true") {
  document.documentElement.classList.add("dark");
  document.getElementById("theme-icon").className = "fa-solid fa-sun text-lg";
}

function navigateTo(viewId) {
  document
    .querySelectorAll(".view-section")
    .forEach((el) => el.classList.add("hidden"));
  document.getElementById(`view-${viewId}`).classList.remove("hidden");
  state.currentView = viewId;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewId === "home") renderRoomCatalog();
  if (viewId === "customer-dashboard") renderCustomerDashboard();
  if (viewId === "staff-dashboard") renderStaffDashboard();
  renderNavAuth();
}

function renderNavAuth() {
  const container = document.getElementById("auth-nav-container");
  const mainNav = document.getElementById("main-nav-links");

  if (!container || !mainNav) return;

  if (state.currentUser && state.currentUser.role === "staff") {
    mainNav.innerHTML = ``;
    container.innerHTML = `
      <button onclick="navigateTo('staff-dashboard')" class="px-3 py-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs rounded-xl border border-amber-500/20 hover:bg-amber-500/20 transition flex items-center space-x-1.5">
        <i class="fa-solid fa-user-shield"></i>
        <span>Staf Hotel</span>
      </button>
      <button onclick="handleLogout()" class="px-3 py-2 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl border border-rose-500/20 hover:bg-rose-500/20 transition flex items-center space-x-1.5" title="Keluar Akun">
        <i class="fa-solid fa-right-from-bracket"></i>
        <span class="hidden sm:inline">Keluar</span>
      </button>
    `;
  } else {
    mainNav.innerHTML = `
      <button onclick="navigateTo('home')" class="hover:text-primary-600 dark:hover:text-primary-400 transition">
        Beranda
      </button>
      <a href="#kamar" onclick="if(state.currentView !== 'home') { navigateTo('home'); setTimeout(() => { location.href='#kamar'; }, 100); }" class="hover:text-primary-600 dark:hover:text-primary-400 transition">
        Daftar Kamar
      </a>
      <a href="#fasilitas" onclick="if(state.currentView !== 'home') { navigateTo('home'); setTimeout(() => { location.href='#fasilitas'; }, 100); }" class="hover:text-primary-600 dark:hover:text-primary-400 transition">
        Fasilitas
      </a>
      <a href="#testimoni" onclick="if(state.currentView !== 'home') { navigateTo('home'); setTimeout(() => { location.href='#testimoni'; }, 100); }" class="hover:text-primary-600 dark:hover:text-primary-400 transition">
        Ulasan Tamu
      </a>
    `;

    if (state.currentUser) {
      container.innerHTML = `
        <button onclick="navigateTo('customer-dashboard')" class="px-3 py-2 bg-primary-600/10 text-primary-600 dark:text-primary-400 font-bold text-xs rounded-xl hover:bg-primary-600/20 transition flex items-center space-x-1.5">
          <i class="fa-solid fa-user-circle"></i>
          <span>${state.currentUser.name}</span>
        </button>
        <button onclick="handleLogout()" class="px-3 py-2 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl border border-rose-500/20 hover:bg-rose-500/20 transition flex items-center space-x-1.5" title="Keluar Akun">
          <i class="fa-solid fa-right-from-bracket"></i>
          <span class="hidden sm:inline">Keluar</span>
        </button>
      `;
    } else {
      container.innerHTML = `
        <button onclick="navigateTo('auth')" class="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-primary-600 text-white font-bold text-xs rounded-xl shadow-md hover:opacity-95 transition">
          Masuk / Daftar
        </button>
      `;
    }
  }
}

function renderRoomCatalog() {
  const grid = document.getElementById("room-catalog-grid");
  if (!grid) return;
  grid.innerHTML = "";
  state.rooms.forEach((room) => {
    const statusBadge = room.available
      ? '<span class="px-3 py-1 bg-emerald-500/10 text-emerald-600 font-bold text-xs rounded-full">Tersedia</span>'
      : '<span class="px-3 py-1 bg-rose-500/10 text-rose-600 font-bold text-xs rounded-full">Penuh</span>';

    const btnAction = room.available
      ? `<button onclick="openBookingModal(${room.id})" class="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs rounded-xl shadow transition">Pesan Kamar Ini</button>`
      : `<button disabled class="w-full py-3 bg-slate-300 dark:bg-slate-800 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed">Kamar Tidak Tersedia</button>`;

    grid.innerHTML += `
      <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
              <div class="h-48 overflow-hidden relative">
                  <img src="${room.img}" alt="${room.name}" class="w-full h-full object-cover hover:scale-105 transition duration-500">
                  <div class="absolute top-3 right-3">${statusBadge}</div>
              </div>
              <div class="p-6">
                  <h3 class="font-extrabold text-xl mb-1">${room.name}</h3>
                  <div class="text-primary-600 dark:text-primary-400 font-extrabold text-lg mb-3">Rp ${room.price.toLocaleString("id-ID")} <span class="text-xs font-normal text-slate-500">/ malam</span></div>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 flex items-center"><i class="fa-solid fa-circle-check text-primary-600 mr-2"></i> ${room.facilities}</p>
              </div>
          </div>
          <div class="p-6 pt-0">${btnAction}</div>
      </div>
    `;
  });
}

function handleSearchRooms() {
  const type = document.getElementById("search-type").value;
  const grid = document.getElementById("room-catalog-grid");
  const filtered =
    type === "all"
      ? state.rooms
      : state.rooms.filter((r) => r.name.includes(type));

  grid.innerHTML = "";
  filtered.forEach((room) => {
    const btnAction = room.available
      ? `<button onclick="openBookingModal(${room.id})" class="w-full py-3 bg-primary-600 text-white font-bold text-xs rounded-xl">Pesan Kamar Ini</button>`
      : `<button disabled class="w-full py-3 bg-slate-300 dark:bg-slate-800 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed">Kamar Tidak Tersedia</button>`;

    grid.innerHTML += `
      <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
              <div class="h-48 overflow-hidden relative">
                  <img src="${room.img}" alt="${room.name}" class="w-full h-full object-cover">
              </div>
              <div class="p-6">
                  <h3 class="font-extrabold text-xl mb-1">${room.name}</h3>
                  <div class="text-primary-600 dark:text-primary-400 font-extrabold text-lg mb-3">Rp ${room.price.toLocaleString("id-ID")} <span class="text-xs font-normal text-slate-500">/ malam</span></div>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mb-4"><i class="fa-solid fa-circle-check text-primary-600 mr-2"></i> ${room.facilities}</p>
              </div>
          </div>
          <div class="p-6 pt-0">
              ${btnAction}
          </div>
      </div>
    `;
  });
  window.scrollTo({ top: 600, behavior: "smooth" });
}

function switchAuthRole(role) {
  state.authRole = role;
  state.authMode = "login";
  const custBtn = document.getElementById("tab-role-customer");
  const staffBtn = document.getElementById("tab-role-staff");
  const modeSwitch = document.getElementById("customer-mode-switch");
  const nameField = document.getElementById("field-name-container");
  const phoneField = document.getElementById("field-phone-container");
  const submitBtn = document.getElementById("auth-submit-btn");
  const authTitle = document.getElementById("auth-title");
  const authSubtitle = document.getElementById("auth-subtitle");
  const authForm = document.getElementById("auth-form");
  const forgotForm = document.getElementById("forgot-password-form");
  const adminHint = document.getElementById("admin-credentials-hint");

  if (forgotForm) forgotForm.classList.add("hidden");
  if (authForm) authForm.classList.remove("hidden");

  if (role === "customer") {
    custBtn.className =
      "flex-1 py-2.5 rounded-lg bg-white dark:bg-slate-700 shadow-sm transition text-slate-900 dark:text-white";
    staffBtn.className =
      "flex-1 py-2.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white transition";
    if (modeSwitch) modeSwitch.classList.remove("hidden");
    if (authTitle) authTitle.innerText = "Masuk Akun Pelanggan";
    if (authSubtitle)
      authSubtitle.innerText = "Kelola reservasi hotel Anda dengan mudah";
    if (nameField) nameField.classList.add("hidden");
    if (phoneField) phoneField.classList.add("hidden");
    if (adminHint) adminHint.classList.add("hidden");
    if (submitBtn) submitBtn.innerText = "Masuk Akun";
  } else {
    staffBtn.className =
      "flex-1 py-2.5 rounded-lg bg-white dark:bg-slate-700 shadow-sm transition text-slate-900 dark:text-white";
    custBtn.className =
      "flex-1 py-2.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white transition";
    if (modeSwitch) modeSwitch.classList.add("hidden");
    if (authTitle) authTitle.innerText = "Login Staf / Admin";
    if (authSubtitle) authSubtitle.innerText = "Panel kontrol manajemen hotel";
    if (nameField) nameField.classList.add("hidden");
    if (phoneField) phoneField.classList.add("hidden");
    if (adminHint) adminHint.classList.remove("hidden");
    if (submitBtn) submitBtn.innerText = "Masuk sebagai Staf / Admin";

    const emailInput = document.getElementById("auth-email");
    const passInput = document.getElementById("auth-password");
    if (emailInput) emailInput.value = "admin@firstworld.com";
    if (passInput) passInput.value = "admin123";
  }
}

function switchAuthMode(mode) {
  state.authMode = mode;
  const loginBtn = document.getElementById("mode-btn-login");
  const regBtn = document.getElementById("mode-btn-register");
  const nameField = document.getElementById("field-name-container");
  const phoneField = document.getElementById("field-phone-container");
  const submitBtn = document.getElementById("auth-submit-btn");
  const authTitle = document.getElementById("auth-title");
  const authForm = document.getElementById("auth-form");
  const forgotForm = document.getElementById("forgot-password-form");

  if (forgotForm) forgotForm.classList.add("hidden");
  if (authForm) authForm.classList.remove("hidden");

  if (mode === "login") {
    if (loginBtn)
      loginBtn.className =
        "text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 pb-1";
    if (regBtn) regBtn.className = "hover:text-primary-600 pb-1 text-slate-500";
    if (authTitle) authTitle.innerText = "Masuk Akun Pelanggan";
    if (nameField) nameField.classList.add("hidden");
    if (phoneField) phoneField.classList.add("hidden");
    if (submitBtn) submitBtn.innerText = "Masuk Akun";
  } else {
    if (regBtn)
      regBtn.className =
        "text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 pb-1";
    if (loginBtn)
      loginBtn.className = "hover:text-primary-600 pb-1 text-slate-500";
    if (authTitle) authTitle.innerText = "Daftar Akun Baru";
    if (nameField) nameField.classList.remove("hidden");
    if (phoneField) phoneField.classList.remove("hidden");
    if (submitBtn) submitBtn.innerText = "Daftar Akun Baru";
  }
}

function showForgotPassword() {
  state.authMode = "forgot";
  document.getElementById("auth-form").classList.add("hidden");
  document.getElementById("customer-mode-switch").classList.add("hidden");
  document.getElementById("auth-role-switcher").classList.add("hidden");
  document.getElementById("forgot-password-form").classList.remove("hidden");
  document.getElementById("auth-title").innerText = "Lupa Kata Sandi";
  document.getElementById("auth-subtitle").innerText =
    "Pemulihan akses akun First World Hotel";
}

function backToLogin() {
  state.authMode = "login";
  document.getElementById("forgot-password-form").classList.add("hidden");
  document.getElementById("auth-form").classList.remove("hidden");
  document.getElementById("customer-mode-switch").classList.remove("hidden");
  document.getElementById("auth-role-switcher").classList.remove("hidden");
  document.getElementById("auth-title").innerText = "Masuk Akun Pelanggan";
  document.getElementById("auth-subtitle").innerText =
    "Kelola reservasi hotel Anda dengan mudah";
}

function handleForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById("forgot-email").value;
  alert(
    `Instruksi pemulihan kata sandi telah dikirim ke email: ${email}. Silakan periksa kotak masuk Anda.`,
  );
  backToLogin();
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("auth-email").value;
  const pass = document.getElementById("auth-password").value;

  if (state.authRole === "staff") {
    if (email === "admin@firstworld.com" && pass === "admin123") {
      state.currentUser = { name: "Admin Staf", email, role: "staff" };
      saveState();
      navigateTo("staff-dashboard");
    } else {
      alert("Login Staf Gagal! Periksa email dan password.");
    }
  } else {
    if (state.authMode === "register") {
      const name = document.getElementById("auth-name").value;
      const phone = document.getElementById("auth-phone").value;
      state.currentUser = { name, email, phone, role: "customer" };
      saveState();
      alert("Registrasi Berhasil! Anda otomatis masuk.");
      navigateTo("customer-dashboard");
    } else {
      state.currentUser = {
        name: email.split("@")[0],
        email,
        role: "customer",
      };
      saveState();
      navigateTo("customer-dashboard");
    }
  }
}

function handleLogout() {
  state.currentUser = null;
  saveState();
  navigateTo("home");
}

let selectedRoomForBooking = null;

function openBookingModal(roomId) {
  // TC-14: Cek apakah pelanggan sudah login sebelum bisa memesan kamar
  if (!state.currentUser || state.currentUser.role !== "customer") {
    alert(
      "Silakan masuk (login) terlebih dahulu untuk melakukan pemesanan kamar.",
    );
    navigateTo("auth");
    return;
  }

  selectedRoomForBooking = state.rooms.find((r) => r.id === roomId);
  if (!selectedRoomForBooking) return;

  document.getElementById("book-room-id").value = roomId;
  document.getElementById("modal-room-title").innerText =
    `Pesan: ${selectedRoomForBooking.name}`;

  if (state.currentUser) {
    document.getElementById("book-name").value = state.currentUser.name || "";
    document.getElementById("book-email").value = state.currentUser.email || "";
    document.getElementById("book-phone").value = state.currentUser.phone || "";
  }

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  document.getElementById("book-checkin").value = today;
  document.getElementById("book-checkout").value = tomorrow;

  calculateBookingTotal();
  document.getElementById("modal-booking").classList.remove("hidden");
}

function closeBookingModal() {
  document.getElementById("modal-booking").classList.add("hidden");
}

function calculateBookingTotal() {
  if (!selectedRoomForBooking) return;
  const checkin = new Date(document.getElementById("book-checkin").value);
  const checkout = new Date(document.getElementById("book-checkout").value);
  const diffTime = Math.abs(checkout - checkin);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  let baseTotal = selectedRoomForBooking.price * diffDays;
  let addOnsTotal = 0;

  if (document.getElementById("addon-breakfast").checked)
    addOnsTotal += 150000 * diffDays;
  if (document.getElementById("addon-extrabed").checked) addOnsTotal += 250000;
  if (document.getElementById("addon-shuttle").checked) addOnsTotal += 200000;

  const finalTotal = baseTotal + addOnsTotal;
  document.getElementById("booking-total-display").innerText =
    `Rp ${finalTotal.toLocaleString("id-ID")}`;
  document.getElementById("price-detail-text").innerText =
    `${diffDays} malam + layanan tambahan`;
  return finalTotal;
}

function confirmBooking(e) {
  e.preventDefault();
  const checkin = document.getElementById("book-checkin").value;
  const checkout = document.getElementById("book-checkout").value;
  const name = document.getElementById("book-name").value;
  const email = document.getElementById("book-email").value;
  const phone = document.getElementById("book-phone").value;
  const paymentMethod = document.querySelector(
    'input[name="payment_method"]:checked',
  ).value;
  const total = calculateBookingTotal();

  const newBooking = {
    id: "BK-" + Math.floor(1000 + Math.random() * 9000),
    customerName: name,
    email,
    phone,
    roomName: selectedRoomForBooking.name,
    checkIn: checkin,
    checkOut: checkout,
    total,
    status: "Confirmed",
    payment: paymentMethod,
  };

  state.bookings.unshift(newBooking);
  saveState();
  closeBookingModal();
  showEticket(newBooking);
}

function showEticket(booking) {
  const container = document.getElementById("eticket-content");
  container.innerHTML = `
    <p><b>ID Reservasi:</b> ${booking.id}</p>
    <p><b>Nama Tamu:</b> ${booking.customerName}</p>
    <p><b>Kamar:</b> ${booking.roomName}</p>
    <p><b>Check-In:</b> ${booking.checkIn} | <b>Check-Out:</b> ${booking.checkOut}</p>
    <p><b>Pembayaran:</b> ${booking.payment} (Lunas)</p>
    <p class="text-primary-600 font-bold mt-2">Total: Rp ${booking.total.toLocaleString("id-ID")}</p>
  `;
  document.getElementById("modal-eticket").classList.remove("hidden");
}

function closeEticketModal() {
  document.getElementById("modal-eticket").classList.add("hidden");
  if (state.currentUser && state.currentUser.role === "customer") {
    navigateTo("customer-dashboard");
  } else {
    navigateTo("home");
  }
}

function renderCustomerDashboard() {
  if (!state.currentUser) {
    navigateTo("auth");
    return;
  }
  document.getElementById("cust-welcome-title").innerText =
    `Selamat Datang, ${state.currentUser.name}!`;

  const listContainer = document.getElementById("customer-bookings-list");
  const myBookings = state.bookings.filter(
    (b) =>
      b.email === state.currentUser.email ||
      b.customerName === state.currentUser.name,
  );

  if (myBookings.length === 0) {
    listContainer.innerHTML = `<p class="text-slate-500 text-sm py-4 text-center">Belum ada riwayat pemesanan kamar.</p>`;
    return;
  }

  listContainer.innerHTML = "";
  myBookings.forEach((b) => {
    let actionBtn = "";
    if (b.status === "Confirmed") {
      actionBtn = `<button onclick="requestCancelBooking('${b.id}')" class="px-3 py-1.5 bg-rose-500/10 text-rose-600 font-bold text-xs rounded-xl hover:bg-rose-500/20">Batalkan Pemesanan</button>`;
    } else if (b.status === "Cancelled") {
      actionBtn = `<button onclick="requestRefund('${b.id}')" class="px-3 py-1.5 bg-primary-500/10 text-primary-600 font-bold text-xs rounded-xl hover:bg-primary-500/20">Ajukan Refund</button>`;
    } else if (b.status === "Refund Requested") {
      actionBtn = `<span class="text-xs font-bold text-primary-600">Refund Menunggu Diproses Staf</span>`;
    } else if (b.status === "Refund Completed") {
      actionBtn = `<span class="text-xs font-bold text-emerald-600">Refund Selesai</span>`;
    }

    listContainer.innerHTML += `
      <div class="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
              <div class="flex items-center space-x-2 mb-1">
                  <span class="font-bold text-sm">${b.roomName}</span>
                  <span class="px-2 py-0.5 bg-primary-500/10 text-primary-600 text-xs font-bold rounded">${b.id}</span>
              </div>
              <p class="text-xs text-slate-500">Check-In: ${b.checkIn} s.d. Check-Out: ${b.checkOut}</p>
              <p class="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">Total: Rp ${b.total.toLocaleString("id-ID")} (${b.payment})</p>
          </div>
          <div class="flex items-center space-x-3">
              <span class="px-3 py-1 rounded-full text-xs font-bold ${b.status === "Confirmed" ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"}">${b.status}</span>
              ${actionBtn}
          </div>
      </div>
    `;
  });
}

function requestCancelBooking(id) {
  const booking = state.bookings.find((b) => b.id === id);
  if (booking) {
    booking.status = "Cancelled";
    saveState();
    renderCustomerDashboard();
    alert(
      "Pemesanan berhasil dibatalkan sesuai ketentuan. Anda kini dapat mengajukan refund.",
    );
  }
}

function requestRefund(id) {
  const booking = state.bookings.find((b) => b.id === id);
  if (booking) {
    booking.status = "Refund Requested";
    state.refunds.push({
      id: booking.id,
      customerName: booking.customerName,
      amount: booking.total,
      reason: "Pembatalan sesuai kebijakan hotel",
      status: "Menunggu",
    });
    saveState();
    renderCustomerDashboard();
    alert("Pengajuan refund berhasil dikirim ke Admin/Staf hotel.");
  }
}

function switchStaffTab(tab) {
  document
    .querySelectorAll(".staff-tab-content")
    .forEach((el) => el.classList.add("hidden"));
  document.getElementById(`staff-content-${tab}`).classList.remove("hidden");

  ["rooms", "bookings", "refunds"].forEach((t) => {
    const btn = document.getElementById(`staff-tab-${t}`);
    if (t === tab) {
      btn.className =
        "py-4 px-6 border-b-2 border-primary-600 text-primary-600";
    } else {
      btn.className =
        "py-4 px-6 text-slate-500 hover:text-slate-900 dark:hover:text-white";
    }
  });
}

function renderStaffDashboard() {
  if (!state.currentUser || state.currentUser.role !== "staff") {
    navigateTo("auth");
    return;
  }

  document.getElementById("stat-total-rooms").innerText = state.rooms.length;
  document.getElementById("stat-avail-rooms").innerText = state.rooms.filter(
    (r) => r.available,
  ).length;
  document.getElementById("stat-total-bookings").innerText =
    state.bookings.length;
  const roomsTbody = document.getElementById("staff-rooms-table");
  roomsTbody.innerHTML = "";
  state.rooms.forEach((r, idx) => {
    roomsTbody.innerHTML += `
      <tr>
          <td class="p-3 font-bold flex items-center space-x-3">
              <img src="${r.img}" alt="${r.name}" class="w-12 h-10 object-cover rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex-shrink-0" onerror="this.src='https://placehold.co/100x80/2563eb/ffffff?text=Room'" />
              <span>${r.name}</span>
          </td>
          <td class="p-3">Rp ${r.price.toLocaleString("id-ID")}</td>
          <td class="p-3 text-xs text-slate-500">${r.facilities}</td>
          <td class="p-3">
              <span class="px-2 py-1 rounded text-xs font-bold ${r.available ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"}">${r.available ? "Tersedia" : "Penuh"}</span>
          </td>
          <td class="p-3 text-right space-x-2">
              <button onclick="editRoom(${idx})" class="px-3 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs rounded"><i class="fa-solid fa-pen-to-square mr-1"></i>Edit</button>
              <button onclick="toggleRoomAvail(${idx})" class="px-3 py-1 bg-primary-500/10 text-primary-600 font-bold text-xs rounded">Toggle Status</button>
              <button onclick="deleteRoom(${idx})" class="px-3 py-1 bg-rose-500/10 text-rose-600 font-bold text-xs rounded">Hapus</button>
          </td>
      </tr>
    `;
  });

  const bookTbody = document.getElementById("staff-bookings-table");
  bookTbody.innerHTML = "";
  state.bookings.forEach((b) => {
    bookTbody.innerHTML += `
      <tr>
          <td class="p-3 font-bold">${b.id}<br><span class="text-xs font-normal text-slate-500">${b.customerName}</span></td>
          <td class="p-3">${b.roomName}</td>
          <td class="p-3 text-xs">${b.checkIn} s.d. ${b.checkOut}</td>
          <td class="p-3 font-bold text-primary-600">Rp ${b.total.toLocaleString("id-ID")}</td>
          <td class="p-3"><span class="px-2 py-1 rounded text-xs font-bold bg-sky-500/10 text-sky-600">${b.status}</span></td>
          <td class="p-3 text-right">
              <button onclick="adminDeleteBooking('${b.id}')" class="px-3 py-1 bg-rose-500/10 text-rose-600 font-bold text-xs rounded">Hapus</button>
          </td>
      </tr>
    `;
  });

  const refundTbody = document.getElementById("staff-refunds-table");
  refundTbody.innerHTML = "";
  if (state.refunds.length === 0) {
    refundTbody.innerHTML = `<tr><td colspan="5" class="p-4 text-center text-slate-500 text-xs">Belum ada pengajuan refund.</td></tr>`;
  } else {
    state.refunds.forEach((ref, idx) => {
      refundTbody.innerHTML += `
        <tr>
            <td class="p-3 font-bold">${ref.id}</td>
            <td class="p-3">${ref.customerName}</td>
            <td class="p-3">Rp ${ref.amount.toLocaleString("id-ID")}<br><span class="text-xs text-slate-500">${ref.reason}</span></td>
            <td class="p-3"><span class="px-2 py-1 rounded text-xs font-bold bg-primary-500/10 text-primary-600">${ref.status}</span></td>
            <td class="p-3 text-right space-x-1">
                <button onclick="processRefund(${idx}, 'Disetujui')" class="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 font-bold text-xs rounded hover:bg-emerald-500/20">Setujui</button>
                <button onclick="processRefund(${idx}, 'Ditolak')" class="px-2.5 py-1 bg-rose-500/10 text-rose-600 font-bold text-xs rounded hover:bg-rose-500/20">Tolak</button>
                <button onclick="processRefund(${idx}, 'Selesai')" class="px-2.5 py-1 bg-sky-500/10 text-sky-600 font-bold text-xs rounded hover:bg-sky-500/20">Selesai</button>
            </td>
        </tr>
      `;
    });
  }
}

function toggleRoomAvail(idx) {
  state.rooms[idx].available = !state.rooms[idx].available;
  saveState();
  renderStaffDashboard();
}

function deleteRoom(idx) {
  state.rooms.splice(idx, 1);
  saveState();
  renderStaffDashboard();
}

function openAddRoomModal() {
  document.getElementById("form-room-id").value = "";
  document.getElementById("modal-room-form-title").innerText =
    "Tambah Kamar Baru";
  document.getElementById("form-room-submit-btn").innerText =
    "Simpan Kamar Baru";
  document.getElementById("form-room-name").value = "";
  document.getElementById("form-room-price").value = "";
  document.getElementById("form-room-facilities").value = "";

  const firstOpt = document.querySelector(".room-img-option");
  if (firstOpt) {
    selectRoomImage(
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
      firstOpt,
    );
  }
  document.getElementById("modal-room-form").classList.remove("hidden");
}

function editRoom(idx) {
  const room = state.rooms[idx];
  if (!room) return;
  document.getElementById("form-room-id").value = room.id;
  document.getElementById("modal-room-form-title").innerText =
    "Edit Informasi Kamar";
  document.getElementById("form-room-submit-btn").innerText =
    "Update Data Kamar";
  document.getElementById("form-room-name").value = room.name;
  document.getElementById("form-room-price").value = room.price;
  document.getElementById("form-room-facilities").value = room.facilities;

  const targetImg =
    room.img ||
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800";
  document.getElementById("form-room-img").value = targetImg;

  document.querySelectorAll(".room-img-option").forEach((el) => {
    el.classList.remove("border-primary-600", "selected");
    const imgEl = el.querySelector("img");
    if (imgEl && imgEl.src.includes(targetImg.split("?")[0])) {
      el.classList.add("border-primary-600", "selected");
    }
  });

  document.getElementById("modal-room-form").classList.remove("hidden");
}

function selectRoomImage(url, element) {
  document.getElementById("form-room-img").value = url;
  document.querySelectorAll(".room-img-option").forEach((el) => {
    el.classList.remove("border-primary-600", "selected");
    el.style.borderColor = "transparent";
  });
  element.classList.add("border-primary-600", "selected");
  element.style.borderColor = "#2563eb";
}

function closeRoomModal() {
  document.getElementById("modal-room-form").classList.add("hidden");
}

function saveRoomData(e) {
  e.preventDefault();
  const roomId = document.getElementById("form-room-id").value;
  const name = document.getElementById("form-room-name").value;
  const price = Number(document.getElementById("form-room-price").value);
  const facilities = document.getElementById("form-room-facilities").value;
  const img =
    document.getElementById("form-room-img").value ||
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800";

  if (roomId) {
    const targetIndex = state.rooms.findIndex((r) => r.id == roomId);
    if (targetIndex !== -1) {
      state.rooms[targetIndex].name = name;
      state.rooms[targetIndex].price = price;
      state.rooms[targetIndex].facilities = facilities;
      state.rooms[targetIndex].img = img;
    }
  } else {
    state.rooms.push({
      id: Date.now(),
      name,
      price,
      facilities,
      available: true,
      img,
    });
  }

  saveState();
  closeRoomModal();
  renderStaffDashboard();
  renderRoomCatalog();
}

function adminDeleteBooking(id) {
  state.bookings = state.bookings.filter((b) => b.id !== id);
  saveState();
  renderStaffDashboard();
}

function processRefund(idx, status) {
  state.refunds[idx].status = status;
  const refId = state.refunds[idx].id;
  const bk = state.bookings.find((b) => b.id === refId);
  if (bk) {
    bk.status = status === "Selesai" ? "Refund Completed" : "Refund Approved";
  }
  saveState();
  renderStaffDashboard();
}

function exportAdminCSV() {
  let csvContent =
    "data:text/csv;charset=utf-8,ID Reservasi,Nama Tamu,Kamar,CheckIn,CheckOut,Total,Status\n";
  state.bookings.forEach((b) => {
    csvContent += `${b.id},"${b.customerName}","${b.roomName}",${b.checkIn},${b.checkOut},${b.total},${b.status}\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "laporan_reservasi_first_world.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

window.onload = function () {
  renderRoomCatalog();
  renderNavAuth();
};
