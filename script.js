/* =====================
   ADMIN LOGIN
===================== */

const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

const adminForm = document.getElementById("adminLoginForm");
const adminMsg = document.getElementById("adminMsg");

if (adminForm) {
  adminForm.addEventListener("submit", e => {
    e.preventDefault();

    if (
      adminUser.value === ADMIN_USER &&
      adminPass.value === ADMIN_PASS
    ) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "admin.html";
    } else {
      adminMsg.innerText = "❌ פרטי מנהל שגויים";
    }
  });
}

/* =====================
   ADMIN DASHBOARD
===================== */

const adminList = document.getElementById("adminBookingList");

if (adminList) {
  if (localStorage.getItem("isAdmin") !== "true") {
    window.location.href = "admin-login.html";
  }

  const bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.forEach(b => {
    const li = document.createElement("li");
    li.innerText = `${b.name} | ${b.phone} | ${b.date} | ${b.time}`;
    adminList.appendChild(li);
  });
}

function logoutAdmin() {
  localStorage.removeItem("isAdmin");
  window.location.href = "admin-login.html";
}

/* =====================
   USER LOGIN
===================== */

const userForm = document.getElementById("userLoginForm");
const userMsg = document.getElementById("userMsg");

if (userForm) {
  userForm.addEventListener("submit", e => {
    e.preventDefault();

    const phone = userPhone.value;
    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const exists = bookings.find(b => b.phone === phone);

    if (exists) {
      userMsg.innerText = "✅ התחברת בהצלחה";
      localStorage.setItem("userLogged", phone);
    } else {
      userMsg.innerText =
        "❌ אין הרשמה פעילה עם מספר זה";
    }
  });
}


