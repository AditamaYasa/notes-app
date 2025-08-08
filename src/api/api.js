import Swal from 'sweetalert2';

const BASE_URL = 'https://notes-api.dicoding.dev/v2';

function showError(message) {
  Swal.fire({
    icon: 'error',
    title: 'Oops!',
    text: message,
  });
}

export async function getAllNotes() {
  try {
    const response = await fetch(`${BASE_URL}/notes`);
    const result = await response.json();
    return result.data.filter(note => !note.archived);
  } catch (error) {
    console.error('Gagal mengambil catatan aktif:', error);
    showError('Gagal mengambil catatan aktif.');
    return [];
  }
}

export async function getAllRawNotes() {
  try {
    const response = await fetch(`${BASE_URL}/notes`);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Gagal mengambil semua catatan:', error);
    showError('Gagal mengambil semua catatan.');
    return [];
  }
}

export async function createNote({ title, body }) {
  try {
    const response = await fetch(`${BASE_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body }),
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Gagal menambahkan catatan:', error);
    showError('Gagal menambahkan catatan.');
  }
}

export async function deleteNote(id) {
  try {
    const response = await fetch(`${BASE_URL}/notes/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();
    return result.message;
  } catch (error) {
    console.error('Gagal menghapus catatan:', error);
    showError('Gagal menghapus catatan.');
  }
}

export async function archiveNote(id) {
  try {
    const response = await fetch(`${BASE_URL}/notes/${id}/archive`, {
      method: 'POST',
    });
    const result = await response.json();
    return result.message;
  } catch (error) {
    console.error('Gagal mengarsipkan catatan:', error);
    showError('Gagal mengarsipkan catatan.');
  }
}

export async function unarchiveNote(id) {
  try {
    const response = await fetch(`${BASE_URL}/notes/${id}/unarchive`, {
      method: 'POST',
    });
    const result = await response.json();
    return result.message;
  } catch (error) {
    console.error('Gagal membatalkan arsip catatan:', error);
    showError('Gagal membatalkan arsip catatan.');
  }
}

export async function getArchivedNotes() {
  try {
    const response = await fetch(`${BASE_URL}/notes/archived`);
    const result = await response.json();
    return result.data.filter(note => note.archived);
  } catch (error) {
    console.error('Gagal mengambil catatan yang diarsipkan:', error);
    showError('Gagal mengambil catatan yang diarsipkan.');
    return [];
  }
}
