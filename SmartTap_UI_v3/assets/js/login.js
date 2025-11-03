// login.js — SmartTap_UI_v3 Frontend Logic

let state = { currentUser: null };

const menuEl = document.getElementById('menu');
const mainEl = document.getElementById('main');

// Login popup actions
document.getElementById('openLogin').addEventListener('click', () => document.getElementById('loginOverlay').style.display = 'flex');
document.getElementById('closeLogin').addEventListener('click', () => document.getElementById('loginOverlay').style.display = 'none');
document.getElementById('loginBtn').addEventListener('click', login);
// Enable Enter key to trigger login
document.getElementById('loginPass').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    login();
  }
});
document.getElementById('loginUser').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    login();
  }
});


// Simple API wrapper
async function api(path, method = 'GET', body = null) {
  const opts = { method, headers: {} };
  if (body) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch('/SmartTap_UI_v3/api/' + path, opts);
  const text = await res.text();
  try { return JSON.parse(text); }
  catch (e) { console.error('Non-JSON response:', text); throw new Error('Server error'); }
}

// Login process
async function login() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value;
  if (!user || !pass) return alert('Enter username and password');

  try {
    const res = await api('login.php', 'POST', { username: user, password: pass });
    if (res.success) {
      state.currentUser = res.user;
      document.getElementById('loginOverlay').style.display = 'none';
      document.getElementById('currentRoleText').textContent = res.user.role;
      renderPage('entry');
    } else {
      alert(res.message || 'Login failed');
    }
  } catch (err) {
    alert(err.message);
  }
}

// Navigation
function renderPage(page) {
  if (page === 'entry') renderEntry();
  else if (page === 'guidance') renderGuidance();
  else if (page === 'broadcast') renderBroadcast();
}

// =========================
// Security Entry
// =========================
function renderEntry() {
  mainEl.innerHTML = `
    <h3>Security Entry</h3>
    <div class="card">
      <div class="small">Tap Student ID or Enter Student Number</div>
      <input id="scanInput" placeholder="e.g. S-2025-001" autofocus />
      <div id="studentDisplay" style="margin-top:15px;display:none;text-align:center;">
        <img id="studentPhoto" src="" style="width:120px;height:120px;object-fit:cover;border-radius:50%;border:3px solid #2563eb;margin-bottom:10px;">
        <h2 id="studentName"></h2>
        <div id="studentSection" class="small muted"></div>
        <div id="checkTime" style="margin-top:6px;font-weight:bold;color:#2563eb;"></div>
      </div>
    </div>
  `;

  const input = document.getElementById('scanInput');
  const display = document.getElementById('studentDisplay');

  input.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
      const val = input.value.trim();
      if (!val) return;
      try {
        const res = await api('do_scan.php', 'POST', { stud_number: val });
        if (res.success) {
          display.style.display = 'block';
          document.getElementById('studentPhoto').src = res.photo;
          document.getElementById('studentName').textContent = res.student_name;
          document.getElementById('studentSection').textContent = res.stud_section;
          document.getElementById('checkTime').textContent = `${res.direction.toUpperCase()} at ${res.timestamp}`;
          input.value = '';
          setTimeout(() => display.style.display = 'none', 4000);
        } else alert(res.message);
      } catch (err) {
        alert(err.message);
      }
    }
  });
}

// =========================
// Guidance
// =========================
async function renderGuidance() {
  mainEl.innerHTML = `
    <h3>🎓 Guidance Counselor Contacts</h3>
    <div class="card" style="padding:10px;">
      <input id="gName" placeholder="Full Name" />
      <input id="gPhone" placeholder="Phone Number (+639...)" />
      <input id="gEmail" placeholder="Email (optional)" />
      <button id="gAdd">Add Counselor</button>
      <div id="gMsg"></div>
    </div>
    <div id="gList" style="margin-top:20px;"></div>
  `;

  async function loadGC() {
    const res = await api('get_guidance.php', 'GET');
    const list = document.getElementById('gList');
    if (res.guidance && res.guidance.length) {
      list.innerHTML = '<table><tr><th>Name</th><th>Phone</th><th>Email</th></tr>' +
        res.guidance.map(g => `
          <tr><td>${g.gc_name}</td><td>${g.gc_phone}</td><td>${g.gc_email || ''}</td></tr>
        `).join('') + '</table>';
    } else list.innerHTML = '<p>No guidance counselors found.</p>';
  }

  document.getElementById('gAdd').addEventListener('click', async () => {
    const name = document.getElementById('gName').value.trim();
    const phone = document.getElementById('gPhone').value.trim();
    const email = document.getElementById('gEmail').value.trim();
    if (!name || !phone) return alert('Please fill in name and phone.');
    const res = await api('add_guidance.php', 'POST', { name, phone, email });
    document.getElementById('gMsg').innerHTML = res.success
      ? `<p style="color:green">✅ Added successfully!</p>`
      : `<p style="color:red">❌ Failed to add contact.</p>`;
    await loadGC();
  });

  await loadGC();
}

// =========================
// Broadcast (for testing)
// =========================
async function renderBroadcast() {
  mainEl.innerHTML = `
    <h3>📢 Broadcast Notice</h3>
    <textarea id="bMessage" placeholder="Type your message here..." rows="6" style="width:100%;"></textarea>
    <button id="bSend">Send Broadcast</button>
    <div id="bResult"></div>
  `;

  document.getElementById('bSend').addEventListener('click', async () => {
    const msg = document.getElementById('bMessage').value.trim();
    if (!msg) return alert('Enter a message.');
    const res = await api('broadcast.php', 'POST', { message: msg });
    document.getElementById('bResult').innerHTML = res.success
      ? `<p style="color:green">✅ Broadcast sent!</p>`
      : `<p style="color:red">❌ ${res.message || 'Failed to send.'}</p>`;
  });
}
