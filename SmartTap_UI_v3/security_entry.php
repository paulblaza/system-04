<!doctype html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Security — SmartTap</title><link rel="stylesheet" href="assets/css/ui.css"></head>
<body>
  <div class="entry-card card">
    <h2>Security Entry</h2>
    <input id="scanInput" placeholder="Tap or enter student number (e.g. S-2025-001)" autofocus />
    <div id="studentDisplay" style="display:none;text-align:center;margin-top:12px">
      <img id="studentPhoto" src="photos/default.jpg" style="width:180px;height:180px;border-radius:8px;object-fit:cover"/>
      <h2 id="studentName"></h2>
      <div id="studentSection" class="muted"></div>
      <div id="studentTime" style="font-weight:bold;color:#2563eb;margin-top:8px"></div>
    </div>
  </div>
<script src="assets/js/app.js"></script>
</body>
</html>