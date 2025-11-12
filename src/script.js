const page = location.pathname.split('/').pop();
const dataKey = 'blueData';           // <-- DATA REPORT (TETAP ADA)
const loginKey = 'login';             // <-- CUMA INI YANG DIHAPUS PAS LOGOUT
let data = JSON.parse(localStorage.getItem(dataKey) || '[]');

if (page === 'index.html' || page === '') {
  if (localStorage.getItem(loginKey)) location.replace('dashboard.html');
  window.login = () => {
    if (document.getElementById('u').value === 'schva' && document.getElementById('p').value === 'snickers69') {
      localStorage.setItem(loginKey, '1');
      location.replace('dashboard.html');
    } else alert('salah bro');
  };
}

if (page === 'dashboard.html' || page === 'report.html' || page === 'detail.html') {
  if (!localStorage.getItem(loginKey)) location.replace('index.html');

  // LOGOUT: HAPUS CUMA LOGIN, DATA TETAP!
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.includes('Logout') || btn.textContent.includes('logout')) {
      btn.onclick = () => {
        localStorage.removeItem(loginKey);  // cuma login yang ilang
        location.href = 'index.html';
      };
    }
  });

  if (page === 'dashboard.html') {
    const list = document.getElementById('list');
    list.innerHTML = data.map((d, i) => `
      <tr class="border-b border-blue-900">
        <td class="p-4">${i+1}</td>
        <td class="p-4">${d.r}</td>
        <td class="p-4">${d.t}</td>
        <td class="p-4">${d.j} pcs</td>
        <td class="p-4">
          <a href="detail.html?id=${i}" class="text-blue-400 hover:underline">Detail</a>
          <button onclick="hapus(${i})" class="ml-4 text-red-400">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  if (page === 'report.html') {
    document.getElementById('t').valueAsDate = new Date();
    window.simpan = () => {
      data.unshift({
        r: document.getElementById('r').value || 'Schva',
        t: document.getElementById('t').value,
        j: document.getElementById('j').value
      });
      localStorage.setItem(dataKey, JSON.stringify(data));
      confetti({particleCount:200, spread:70, origin:{y:0.6}});
      setTimeout(() => location.href = 'dashboard.html', 1500);
    };
  }

  if (page === 'detail.html') {
    const url = new URL(location.href);
    const id = url.searchParams.get('id');
    const d = data[id];
    if (d) {
      document.getElementById('detail').innerHTML = `
        <p><span class="font-bold">Reporter:</span> ${d.r}</p>
        <p><span class="font-bold">Tanggal:</span> ${d.t}</p>
        <p><span class="font-bold">Terjual:</span> ${d.j} pcs</p>
      `;
    }
  }

  window.hapus = (i) => {
    if (confirm('Yakin?')) {
      data.splice(i, 1);
      localStorage.setItem(dataKey, JSON.stringify(data));
      location.reload();
    }
  };
}