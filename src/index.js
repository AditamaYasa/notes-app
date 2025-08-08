import './style/styles.css';
import './components/main.js';
import Swal from 'sweetalert2';
import anime from 'animejs';
import {
  getAllNotes,
  getArchivedNotes,
  createNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from './api/api.js';

document.addEventListener('DOMContentLoaded', () => {
  const notesList = document.getElementById('notes-list');
  const archivedNotesList = document.getElementById('archived-notes-list');
  const loading = document.getElementById('loading-spinner');

  async function renderNotes() {
    loading.show();
    notesList.innerHTML = '';

    try {
      const notes = await getAllNotes();

      notes.forEach(note => {
        const noteEl = document.createElement('note-item');
        noteEl.setAttribute('title', note.title);
        noteEl.setAttribute('body', note.body);
        noteEl.setAttribute('createdat', note.createdAt);
        noteEl.setAttribute('note-id', note.id);
        noteEl.setAttribute('archived', String(note.archived));

        noteEl.addEventListener('delete', async e => {
          loading.show();
          try {
            anime({
              targets: noteEl,
              opacity: [1, 0],
              translateX: [0, -30],
              duration: 300,
              easing: 'easeInQuad',
              complete: async () => {
                await deleteNote(e.detail);
                await renderNotes();
                await renderArchivedNotes();
                Swal.fire('Berhasil!', 'Catatan berhasil dihapus.', 'success');
              },
            });
          } catch (err) {
            console.error('Gagal menghapus catatan:', err);
            Swal.fire('Gagal!', 'Catatan tidak dapat dihapus.', 'error');
            loading.hide();
          }
        });

        noteEl.addEventListener('archive', async e => {
          loading.show();
          const { id, archived } = e.detail;
          try {
            if (archived) {
              await unarchiveNote(id);
              Swal.fire(
                'Berhasil!',
                'Catatan dipindahkan ke daftar aktif.',
                'success'
              );
            } else {
              await archiveNote(id);
              Swal.fire('Berhasil!', 'Catatan telah diarsipkan.', 'success');
            }
            await renderNotes();
            await renderArchivedNotes();
          } catch (err) {
            console.error('Gagal mengarsipkan/unarsipkan catatan:', err);
            Swal.fire(
              'Gagal!',
              'Tidak dapat mengubah status arsip catatan.',
              'error'
            );
            loading.hide();
          }
        });

        noteEl.style.opacity = 0;
        noteEl.style.transform = 'translateY(20px)';
        notesList.appendChild(noteEl);

        anime({
          targets: noteEl,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
          easing: 'easeOutQuad',
        });
      });
    } catch (error) {
      notesList.innerHTML = '<p>Gagal memuat catatan.</p>';
      Swal.fire('Error', 'Gagal memuat catatan aktif.', 'error');
      console.error('Render error:', error);
    } finally {
      loading.hide();
    }
  }

  async function renderArchivedNotes() {
    archivedNotesList.innerHTML = '';

    try {
      const archived = await getArchivedNotes();

      archived.forEach(note => {
        const noteEl = document.createElement('note-item');
        noteEl.setAttribute('title', note.title);
        noteEl.setAttribute('body', note.body);
        noteEl.setAttribute('createdat', note.createdAt);
        noteEl.setAttribute('note-id', note.id);
        noteEl.setAttribute('archived', String(note.archived));

        noteEl.addEventListener('delete', async e => {
          loading.show();
          try {
            anime({
              targets: noteEl,
              opacity: [1, 0],
              translateX: [0, -30],
              duration: 300,
              easing: 'easeInQuad',
              complete: async () => {
                await deleteNote(e.detail);
                await renderNotes();
                await renderArchivedNotes();
                Swal.fire('Berhasil!', 'Catatan berhasil dihapus.', 'success');
              },
            });
          } catch (err) {
            console.error('Gagal menghapus catatan arsip:', err);
            Swal.fire('Gagal!', 'Catatan arsip tidak dapat dihapus.', 'error');
            loading.hide();
          }
        });

        noteEl.addEventListener('archive', async e => {
          loading.show();
          const { id, archived } = e.detail;
          try {
            if (archived) {
              await unarchiveNote(id);
              Swal.fire(
                'Berhasil!',
                'Catatan dipindahkan ke daftar aktif.',
                'success'
              );
            } else {
              await archiveNote(id);
              Swal.fire('Berhasil!', 'Catatan telah diarsipkan.', 'success');
            }
            await renderNotes();
            await renderArchivedNotes();
          } catch (err) {
            console.error('Gagal update arsip:', err);
            Swal.fire('Gagal!', 'Tidak dapat mengubah status arsip.', 'error');
            loading.hide();
          }
        });

        noteEl.style.opacity = 0;
        noteEl.style.transform = 'translateY(20px)';
        archivedNotesList.appendChild(noteEl);

        anime({
          targets: noteEl,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
          easing: 'easeOutQuad',
        });
      });
    } catch (error) {
      archivedNotesList.innerHTML = '<p>Gagal memuat catatan arsip.</p>';
      Swal.fire('Error', 'Gagal memuat catatan arsip.', 'error');
    }
  }

  document.addEventListener('add-note', async e => {
    const { title, body } = e.detail;
    loading.show();

    try {
      const result = await createNote({ title, body });

      if (!result) {
        Swal.fire('Gagal!', 'Catatan tidak dapat ditambahkan.', 'error');
        return;
      }

      await renderNotes();
      await renderArchivedNotes();
      document.dispatchEvent(new CustomEvent('reset-note-form'));
      Swal.fire('Berhasil!', 'Catatan berhasil ditambahkan.', 'success');
    } catch (error) {
      console.error('Gagal menambahkan catatan:', error);
      Swal.fire(
        'Error',
        'Terjadi kesalahan saat menambahkan catatan.',
        'error'
      );
    } finally {
      loading.hide();
    }
  });

  renderNotes();
  renderArchivedNotes();
});
