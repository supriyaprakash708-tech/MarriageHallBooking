const API = '/api/bookings';
const $ = id => document.getElementById(id);
let bookings = [];
let deleteId = null;
const bookingModal = new bootstrap.Modal($('bookingModal'));
const deleteModal = new bootstrap.Modal($('deleteModal'));

function showAlert(message, type='danger', target='pageAlert') {
  $(target).innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
async function api(url, options={}) {
  const response = await fetch(url, options);
  if (response.status === 204) return null;
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    const message = data?.message || data?.error || (typeof data === 'string' ? data : `Request failed (${response.status})`);
    throw new Error(message);
  }
  return data;
}
function money(value) {
  return '₹' + Number(value || 0).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
}
function badge(status) {
  const s = String(status || 'PENDING').toUpperCase();
  return `<span class="status status-${s.toLowerCase()}">${escapeHtml(s)}</span>`;
}
function render() {
  const q = $('searchBox').value.trim().toLowerCase();
  const shown = bookings.filter(b => `${b.customerName} ${b.hallName} ${b.bookingStatus}`.toLowerCase().includes(q));
  $('bookingRows').innerHTML = shown.map(b => `
    <tr>
      <td class="fw-semibold">${escapeHtml(b.bookingId)}</td>
      <td>${escapeHtml(b.customerName)}</td><td>${escapeHtml(b.hallName)}</td>
      <td>${escapeHtml(b.eventDate)}</td><td class="text-end">${escapeHtml(b.hallCapacity)}</td>
      <td class="text-end">${money(b.rentAmount)}</td><td>${badge(b.bookingStatus)}</td>
      <td><button class="btn btn-sm btn-outline-primary action-btn" data-action="edit" data-id="${escapeHtml(b.bookingId)}">Edit</button><button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${escapeHtml(b.bookingId)}">Delete</button></td>
    </tr>`).join('');
  $('emptyMessage').classList.toggle('d-none', shown.length !== 0);
  $('bookingRows').classList.toggle('d-none', shown.length === 0);
  $('totalCount').textContent = bookings.length;
  $('pendingCount').textContent = bookings.filter(b => String(b.bookingStatus).toUpperCase()==='PENDING').length;
  $('confirmedCount').textContent = bookings.filter(b => String(b.bookingStatus).toUpperCase()==='CONFIRMED').length;
  $('totalRent').textContent = money(bookings.filter(b => String(b.bookingStatus).toUpperCase()!=='CANCELLED').reduce((s,b)=>s+Number(b.rentAmount||0),0));
}
async function loadBookings() {
  try {
    bookings = await api(API) || [];
    render();
  } catch (e) {
    $('bookingRows').innerHTML = '<tr><td colspan="8" class="text-center text-danger py-4">Could not load bookings.</td></tr>';
    showAlert(e.message);
  }
}
function openForm(b=null) {
  $('bookingForm').reset();
  $('formAlert').innerHTML = '';
  $('bookingId').value = b ? b.bookingId : '';
  $('modalHeading').textContent = b ? `Edit booking #${b.bookingId}` : 'Create booking';
  $('eventDate').min = new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  if (b) {
    $('customerName').value = b.customerName || '';
    $('hallName').value = b.hallName || '';
    $('eventDate').value = b.eventDate || '';
    $('hallCapacity').value = b.hallCapacity ?? '';
    $('rentAmount').value = b.rentAmount ?? '';
    $('bookingStatus').value = b.bookingStatus || 'PENDING';
  }
  bookingModal.show();
}
$('addBookingBtn').addEventListener('click', () => openForm());
$('refreshBtn').addEventListener('click', loadBookings);
$('searchBox').addEventListener('input', render);

$('bookingForm').addEventListener('submit', async e => {
  e.preventDefault();
  const date = $('eventDate').value;
  const today = new Date(); today.setHours(0,0,0,0);
  const selected = new Date(date + 'T00:00:00');
  if (!date || selected <= today) { showAlert('Event date must be after today.', 'warning', 'formAlert'); return; }
  if (Number($('hallCapacity').value) <= 50) { showAlert('Hall capacity must be greater than 50.', 'warning', 'formAlert'); return; }
  if (Number($('rentAmount').value) <= 0) { showAlert('Rent amount must be greater than zero.', 'warning', 'formAlert'); return; }

  const id = $('bookingId').value;
  const payload = {
    customerName: $('customerName').value.trim(),
    hallName: $('hallName').value.trim(),
    eventDate: date,
    hallCapacity: Number($('hallCapacity').value),
    rentAmount: Number($('rentAmount').value),
    bookingStatus: $('bookingStatus').value
  };
  if (!payload.customerName || !payload.hallName) { showAlert('Enter customer name and hall name.', 'warning', 'formAlert'); return; }
  $('saveBtn').disabled = true;
  try {
    await api(id ? `${API}/${id}` : API, {
      method: id ? 'PUT' : 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    bookingModal.hide();
    showAlert(id ? 'Booking updated successfully.' : 'Booking created successfully.', 'success');
    await loadBookings();
  } catch (err) { showAlert(err.message, 'danger', 'formAlert'); }
  finally { $('saveBtn').disabled = false; }
});

$('bookingRows').addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const b = bookings.find(x => String(x.bookingId) === btn.dataset.id);
  if (!b) return;
  if (btn.dataset.action === 'edit') openForm(b);
  else {
    deleteId = b.bookingId;
    $('deleteMessage').textContent = `Delete booking #${b.bookingId} for ${b.customerName} at ${b.hallName}?`;
    deleteModal.show();
  }
});
$('confirmDeleteBtn').addEventListener('click', async () => {
  if (deleteId == null) return;
  $('confirmDeleteBtn').disabled = true;
  try {
    await api(`${API}/${deleteId}`, {method:'DELETE'});
    deleteModal.hide();
    showAlert('Booking deleted successfully.', 'success');
    await loadBookings();
  } catch (err) { deleteModal.hide(); showAlert(err.message); }
  finally { deleteId = null; $('confirmDeleteBtn').disabled = false; }
});
loadBookings();
