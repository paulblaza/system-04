<!doctype html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Teacher — SmartTap</title>
<link rel="stylesheet" href="assets/css/ui.css"></head>
<body>
  <div class="layout">
    <aside class="sidebar"><h3>Teacher</h3>
      <ul><li><a href="#" id="teacherDashboardLink">Dashboard</a></li><li><a href="#" id="teacherEntryLink">Student Entry</a></li></ul>
    </aside>
    <main class="main">
      <h2>Teacher — Student Entry</h2>
      <div>
        <label>Section: <select id="teacherSection"><option value="">All</option><option>11 - STEM</option><option>11 - HUMSS</option><option>11 - TVL</option><option>12 - ABM</option></select></label>
        <input id="teacherSearch" placeholder="Search by name or student number" />
      </div>
      <div id="teacherResults" style="margin-top:12px"></div>
    </main>
  </div>
<script src="assets/js/app.js"></script>
</body>
</html>
