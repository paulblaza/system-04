// assets/js/app.js (FULL updated)
const API_BASE = '/SmartTap_UI_v3/api/';

async function api(path, method='GET', body=null){
  const opts = { method, headers:{} };
  if (body) { opts.headers['Content-Type']='application/json'; opts.body = JSON.stringify(body); }
  const res = await fetch(API_BASE + path, opts);
  return res.json();
}

// ---------- LOGIN PAGE ----------
if (document.getElementById('btnLogin')) {
  const toggle = document.getElementById('togglePwd');
  toggle.addEventListener('click', ()=> {
    const p = document.getElementById('password');
    if (p.type === 'password') { p.type = 'text'; toggle.textContent = 'Hide'; }
    else { p.type = 'password'; toggle.textContent = 'Show'; }
  });

  // Prefill username if remembered
  const remembered = localStorage.getItem('st_user');
  if (remembered) document.getElementById('username').value = remembered;

  document.getElementById('btnLogin').addEventListener('click', async () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const remember = document.getElementById('rememberMe').checked;
    if (!username || !password) { document.getElementById('loginMsg').textContent = 'Enter credentials'; return; }
    const res = await api('login.php','POST',{username,password});
    if (res.success) {
      if (remember) localStorage.setItem('st_user', username);
      else localStorage.removeItem('st_user');
      if (role === 'admin') window.location = '/SmartTap_UI_v3/admin_dashboard.php';
      else if (role === 'teacher') window.location = '/SmartTap_UI_v3/teacher_dashboard.php';
      else window.location = '/SmartTap_UI_v3/security_entry.php';
    } else {
      document.getElementById('loginMsg').textContent = res.message || 'Login failed';
    }
  });
}

// ---------- ADMIN DASHBOARD (users, devices, students) ----------
if (document.getElementById('openUserMgmt')) {
  document.getElementById('openUserMgmt').addEventListener('click', async (e) => {
    e.preventDefault();
    const content = document.getElementById('content');
    content.innerHTML = `<h3>User Management</h3>
      <div style="display:flex;gap:8px;align-items:center">
        <input id="newUserName" placeholder="username/email" />
        <input id="newUserFull" placeholder="Full name" />
        <select id="newUserRole"><option value="admin">admin</option><option value="teacher">teacher</option><option value="security">security</option></select>
        <input id="newUserPass" placeholder="password" />
        <button id="addUserBtn">Add User</button>
      </div>
      <div id="userList" style="margin-top:10px"></div>`;
    // load users
    const r = await api('get_user_list.php');
    if (r.success) {
      const ul = document.getElementById('userList');
      ul.innerHTML = '<table style="width:100%"><tr><th>Username</th><th>Role</th><th>Full Name</th><th>Action</th></tr>' +
        r.users.map(u=>`<tr><td>${u.username}</td><td>${u.role}</td><td>${u.full_name || ''}</td><td><button data-id="${u.user_id}" class="delUser">Remove</button></td></tr>`).join('') +
        '</table>';
      ul.querySelectorAll('.delUser').forEach(b=>b.addEventListener('click', async ev=>{
        if (!confirm('Remove user?')) return;
        const id = b.dataset.id;
        await api('delete_user.php','POST',{user_id:id});
        b.closest('tr').remove();
      }));
    }
    document.getElementById('addUserBtn').addEventListener('click', async ()=>{
      const u = document.getElementById('newUserName').value.trim();
      const p = document.getElementById('newUserPass').value;
      const rrole = document.getElementById('newUserRole').value;
      const fn = document.getElementById('newUserFull').value.trim();
      if (!u||!p) return alert('username & password required');
      const rr = await api('add_user.php','POST',{username:u,password:p,role:rrole,full_name:fn});
      if (rr.success) { alert('User added'); document.getElementById('openUserMgmt').click(); }
      else alert(rr.message||'Failed');
    });
  });
}

// Device management
if (document.getElementById('openDeviceMgmt')) {
  document.getElementById('openDeviceMgmt').addEventListener('click', async (e)=>{
    e.preventDefault();
    const content = document.getElementById('content');
    content.innerHTML = `<h3>Device Management</h3>
      <div style="display:flex;gap:8px;align-items:center">
        <input id="dName" placeholder="Device name" />
        <input id="dType" placeholder="Type" />
        <input id="dLoc" placeholder="Location" />
        <button id="addDeviceBtn">Add Device</button>
      </div>
      <div id="deviceList" style="margin-top:10px"></div>`;
    const r = await api('get_devices.php');
    if (r.success) {
      const dl = document.getElementById('deviceList');
      dl.innerHTML = '<table style="width:100%"><tr><th>Name</th><th>Type</th><th>Location</th><th>Action</th></tr>' +
        r.devices.map(d=>`<tr><td>${d.device_name}</td><td>${d.device_type}</td><td>${d.location}</td><td><button data-id="${d.device_id}" class="delDev">Remove</button></td></tr>`).join('') +
        '</table>';
      dl.querySelectorAll('.delDev').forEach(b=>b.addEventListener('click', async ev=>{
        if (!confirm('Remove device?')) return;
        const id = b.dataset.id;
        await api('delete_device.php','POST',{device_id:id});
        b.closest('tr').remove();
      }));
    }
    document.getElementById('addDeviceBtn').addEventListener('click', async ()=>{
      const n=document.getElementById('dName').value.trim(), t=document.getElementById('dType').value.trim(), l=document.getElementById('dLoc').value.trim();
      if(!n) return alert('Name required');
      const rr = await api('add_device.php','POST',{device_name:n,device_type:t,location:l});
      if (rr.success) { alert('Added'); document.getElementById('openDeviceMgmt').click(); } else alert(rr.message||'Failed');
    });
  });
}

// Student Entry (Admin)
if (document.getElementById('openStudentEntry')) {
  document.getElementById('openStudentEntry').addEventListener('click', async (e)=>{
    e.preventDefault();
    const content = document.getElementById('content');
    content.innerHTML = `<h3>Student Entry</h3>
      <div style="display:flex;gap:8px">
        <input id="adminSearch" placeholder="Search student or number" />
        <select id="adminSection"><option value="">All Sections</option><option>11 - STEM</option><option>11 - HUMSS</option><option>11 - TVL</option><option>12 - ABM</option></select>
        <button id="adminSearchBtn">Search</button>
      </div>
      <div id="adminResults" style="margin-top:12px"></div>
      <div id="studentProfile" style="margin-top:12px"></div>`;
    document.getElementById('adminSearchBtn').addEventListener('click', async ()=>{
      const q=document.getElementById('adminSearch').value.trim();
      const s=document.getElementById('adminSection').value;
      const res = await api(`search_students.php?q=${encodeURIComponent(q)}&section=${encodeURIComponent(s)}`);
      const rDiv=document.getElementById('adminResults');
      if (res.success) {
        rDiv.innerHTML = res.students.map(st => `<div style="display:flex;align-items:center;gap:8px;border-bottom:1px solid #eee;padding:8px"><img src="${st.photo}" style="width:60px;height:60px;object-fit:cover;border-radius:6px"><div style="flex:1"><strong>${st.full_name}</strong><div>${st.stud_number} • ${st.stud_classification}</div></div><button data-num="${st.stud_number}" class="viewProfile">View</button></div>`).join('');
        rDiv.querySelectorAll('.viewProfile').forEach(b=>b.addEventListener('click', async ev=>{
          const num = b.dataset.num;
          const sres = await fetch(API_BASE + 'get_student.php?stud_number=' + encodeURIComponent(num));
          const j = await sres.json();
          if (j.success) {
            const p = document.getElementById('studentProfile');
            p.innerHTML = `<div class="card" style="display:flex;gap:12px;padding:12px"><img src="${j.student.photo}" style="width:140px;height:140px;object-fit:cover;border-radius:6px"><div><h3>${j.student.stud_firstname} ${j.student.stud_lastname}</h3><div>Year & Section: ${j.student.stud_classification}</div><div>Student Number: ${j.student.stud_number}</div><div style="margin-top:8px"><button id="manualCheckIn" data-num="${j.student.stud_number}">Manual Check In</button></div></div></div>`;
            document.getElementById('manualCheckIn').addEventListener('click', async ()=>{
              const rr = await fetch(API_BASE + 'do_scan.php', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({stud_number:j.student.stud_number})});
              const jj = await rr.json();
              if (jj.success) alert('Logged: '+jj.direction+' at '+jj.timestamp);
            });
          } else alert(j.message||'No student');
        }));
      } else rDiv.innerHTML = 'No students';
    });
  });
}

// ---------- TEACHER PAGE (search + section filter) ----------
if (document.getElementById('teacherEntryLink')) {
  document.getElementById('teacherEntryLink').addEventListener('click', ()=>document.getElementById('teacherSection').focus());
}
const teacherSearch = document.getElementById('teacherSearch');
if (teacherSearch) {
  async function teacherDoSearch(){
    const q = document.getElementById('teacherSearch').value.trim();
    const s = document.getElementById('teacherSection').value;
    const r = await api(`search_students.php?q=${encodeURIComponent(q)}&section=${encodeURIComponent(s)}`);
    if (r.success) {
      document.getElementById('teacherResults').innerHTML = r.students.map(st=>`<div style="display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #eee"><img src="${st.photo}" style="width:60px;height:60px;object-fit:cover;border-radius:6px"><div style="flex:1"><strong>${st.full_name}</strong><div>${st.stud_number} • ${st.stud_classification}</div></div><button data-num="${st.stud_number}" class="teachCheck">Check</button></div>`).join('');
      document.querySelectorAll('.teachCheck').forEach(b=>b.addEventListener('click', async ()=>{
        const num = b.dataset.num;
        const rr = await fetch(API_BASE + 'do_scan.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stud_number:num})});
        const jj = await rr.json();
        if (jj.success) alert('Logged: '+jj.direction+' at '+jj.timestamp);
      }));
    } else document.getElementById('teacherResults').innerHTML = 'No results';
  }
  document.getElementById('teacherSection').addEventListener('change', teacherDoSearch);
  teacherSearch.addEventListener('keyup', ()=>teacherDoSearch());
}

// ---------- SECURITY PAGE (scan + logs) ----------
const scanInput = document.getElementById('scanInput');
if (scanInput) {
  scanInput.addEventListener('keypress', async e=>{
    if (e.key === 'Enter') {
      const v = scanInput.value.trim(); if (!v) return;
      const res = await fetch(API_BASE + 'do_scan.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stud_number:v})});
      const j = await res.json();
      if (j.success) {
        document.getElementById('studentDisplay').style.display='block';
        document.getElementById('studentPhoto').src = j.photo;
        document.getElementById('studentName').textContent = j.student_name;
        document.getElementById('studentSection').textContent = j.stud_section;
        document.getElementById('studentTime').textContent = `${j.direction.toUpperCase()} at ${j.timestamp}`;
        scanInput.value = '';
        // also refresh a small logs area if present
        if (document.getElementById('smallLogs')) loadSmallLogs();
        setTimeout(()=>document.getElementById('studentDisplay').style.display='none',5000);
      } else alert(j.message||'Scan failed');
    }
  });
  async function loadSmallLogs(){
    const r = await api('get_logs.php?limit=6');
    if (r.success) {
      const el = document.getElementById('smallLogs');
      if (el) el.innerHTML = r.logs.map(l=>`<div>${l.timestamp} — ${l.student_name} (${l.student_number})</div>`).join('');
    }
  }
  // initial
  loadSmallLogs();
}

// ---------- ADMIN STATS (on load) ----------
const statsEl = document.getElementById('stats');
if (statsEl) {
  (async ()=>{
    const c = await api('get_counts.php');
    if (c.success) {
      statsEl.innerHTML = `<div class="card"><h3>Students</h3><div>${c.students}</div></div>
        <div class="card"><h3>Logs</h3><div>${c.logs}</div></div>
        <div class="card"><h3>Users</h3><div>${c.users}</div></div>`;
    }
  })();
}
