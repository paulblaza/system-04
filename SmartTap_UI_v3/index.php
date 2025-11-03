<?php
// index.php simple login page that posts to api/login.php via JS
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>SmartTap_v3 — Login</title>
  <link rel="stylesheet" href="assets/css/ui.css">
</head>
<body>
  <div class="page-center">
    <div class="card login-card">
      <h2>SmartTap</h2>
      <input id="username" placeholder="Username (admin)"/>
      <input id="password" type="password" placeholder="Password (admin)"/>
      <select id="role">
        <option value="admin">Admin</option>
        <option value="teacher">Teacher</option>
        <option value="security">Security</option>
      </select>
      <button id="btnLogin">Sign in</button>
      <div id="loginMsg" class="muted"></div>
    </div>
  </div>
<script src="assets/js/app.js"></script>
</body>
</html>
