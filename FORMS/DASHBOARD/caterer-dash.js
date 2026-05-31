document.addEventListener('DOMContentLoaded', () => {
  const bookings = [
    {client:'A. Sharma', date:'2025-08-05', event:'Conference', status:'Confirmed'},
    {client:'R. Singh', date:'2025-07-30', event:'Wedding', status:'Pending'},
  ];
  const packages = [
    {name:'Veg Feast', price:'$20/pp', type:'Buffet'},
    {name:'Continental Deluxe', price:'$35/pp', type:'Plated'},
  ];
  const invoices = [
    {client:'A. Sharma', amount:'$3000', status:'Paid'},
    {client:'R. Singh', amount:'$5000', status:'Due'},
  ];
  const tasks = [];

  const populate = () => {
    const bl = document.getElementById('booking-list');
    bookings.forEach(b => {
      const tr=document.createElement('tr');
      tr.innerHTML = `<td>${b.client}</td><td>${b.date}</td><td>${b.event}</td><td>${b.status}</td><td><button onclick="alert('View booking')">View</button></td>`;
      bl.appendChild(tr);
    });
    const pl = document.getElementById('package-list');
    packages.forEach(p=>{
      const tr=document.createElement('tr');
      tr.innerHTML = `<td>${p.name}</td><td>${p.price}</td><td>${p.type}</td><td><button onclick="alert('Edit')">Edit</button></td>`;
      pl.appendChild(tr);
    });
    const il = document.getElementById('invoice-list');
    invoices.forEach(i=>{
      const tr=document.createElement('tr');
      tr.innerHTML = `<td>${i.client}</td><td>${i.amount}</td><td>${i.status}</td>`;
      il.appendChild(tr);
    });
  };

  document.getElementById('add-task').onclick = () => {
    const input = document.getElementById('task-input');
    if(!input.value.trim()) return;
    const li = document.createElement('li');
    li.textContent = input.value;
    const btn = document.createElement('button');
    btn.textContent = 'Done';
    btn.onclick = () => li.remove();
    li.appendChild(btn);
    document.getElementById('task-list').appendChild(li);
    input.value = '';
  };

  document.getElementById('settings-form').onsubmit = e=>{
    e.preventDefault();
    alert('Settings saved');
  };

  populate();
});
