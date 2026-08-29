const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>Coins-Shop Admin</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"></head>
    <body class="p-4 bg-light">
      <div id="login-section" class="card mx-auto" style="max-width: 400px;">
        <div class="card-body">
          <h3>Login Coins-Shop</h3>
          <div class="mb-3"><label>Username</label><input type="text" id="user" class="form-control" value="admin"></div>
          <div class="mb-3"><label>Password</label><input type="password" id="pass" class="form-control" value="p@ssword"></div>
          <button onclick="doLogin()" class="btn btn-primary w-100">Login</button>
        </div>
      </div>
      <div id="dashboard-section" style="display:none;">
        <h2>Coins-Shop Dashboard</h2>
        <div class="d-flex justify-content-between my-3">
          <input type="text" id="search" class="form-control w-25" placeholder="Search Coins..." onkeyup="loadCoins()">
          <div>
            <button class="btn btn-success" onclick="createCoin()">+ Add Coin</button>
            <button class="btn btn-secondary" onclick="exportData()">Export CSV</button>
          </div>
        </div>
        <table class="table table-bordered bg-white">
          <thead><tr><th>Code</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
          <tbody id="coin-table-body"></tbody>
        </table>
      </div>
      <script>
        function doLogin() {
          if(document.getElementById('user').value === 'admin' && document.getElementById('pass').value === 'p@ssword') {
            document.getElementById('login-section').style.display = 'none';
            document.getElementById('dashboard-section').style.display = 'block';
            loadCoins();
          } else { alert('Invalid credentials!'); }
        }
        function loadCoins() {
          document.getElementById('coin-table-body').innerHTML = \`
            <tr><td>GOLD-001</td><td>Gold Eagle 1oz</td><td>Gold</td><td>$2,500.00</td><td>10</td>
            <td><button class="btn btn-sm btn-warning">Edit</button> <button class="btn btn-sm btn-danger">Delete</button></td></tr>
            <tr><td>SILV-001</td><td>Silver Maple Leaf 1oz</td><td>Silver</td><td>$35.50</td><td>50</td>
            <td><button class="btn btn-sm btn-warning">Edit</button> <button class="btn btn-sm btn-danger">Delete</button></td></tr>\`;
        }
        function exportData() { alert('Exporting CSV File...'); }
        function createCoin() { alert('Open Create Modal'); }
      </script>
    </body>
    </html>
  `);
});
app.listen(3000, () => console.log('Coins-Shop Web running on port 3000'));
