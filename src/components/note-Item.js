const noteItemStylesheet = new CSSStyleSheet();
noteItemStylesheet.replaceSync(`
  * {
    box-sizing: border-box;
    font-family: "Poppins", sans-serif;
  }

  .note {
    background: white;
    border-radius: 12px;
    padding: 1rem;
    width: 250px;
    height: 270px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    transition: box-shadow 0.3s ease;
  }

  .note:hover {
    box-shadow: 0 6px 12px rgba(0,0,0,0.15);
  }

  .note h4 {
    padding: 1rem;
    margin-bottom: 0.5rem;
    color: #1d2b53;
    font-size: 1rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .note p {
    font-size: 0.9rem;
    color: #333;
    flex-grow: 1;
    overflow-y: auto;
    max-height: 150px;
    line-height: 1.4;
  }

  .note-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.5rem;
    font-size: 0.8rem;
    color: #777;
  }

  .note-actions {
    display: flex;
    gap: 0.5rem;
  }

  .note-actions button {
    border: none;
    padding: 0.25rem 0.6rem;
    border-radius: 12px;
    cursor: pointer;
    font-size: 0.7rem;
    color: white;
    transition: all 0.2s ease;
  }

  .note-actions .delete-btn {
    background-color: #f44336;
  }

  .note-actions .delete-btn:hover {
    background-color: #d32f2f;
  }

  .note-actions .archive-btn {
    background-color: #2196f3;
  }

  .note-actions .archive-btn:hover {
    background-color: #1976d2;
  }
`);

class NoteItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._listeners = {};
    this.applyStylesheet();
  }

  applyStylesheet() {
    this.shadowRoot.adoptedStyleSheets = [noteItemStylesheet];
    if (this.isConnected) {
      this.render();
    }
  }

  static get observedAttributes() {
    return ['title', 'body', 'createdat', 'note-id', 'archived'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.removeEventListeners();
  }

  removeEventListeners() {
    if (this._listeners.delete) {
      this.shadowRoot
        .querySelector('.delete-btn')
        ?.removeEventListener('click', this._listeners.delete);
    }
    if (this._listeners.archive) {
      this.shadowRoot
        .querySelector('.archive-btn')
        ?.removeEventListener('click', this._listeners.archive);
    }
  }

  sanitizeText(text) {
    if (!text) return '';
    const element = document.createElement('div');
    element.textContent = text;
    return element.innerHTML;
  }

  render() {
    this.removeEventListeners();

    const title = this.sanitizeText(this.getAttribute('title') || '');
    const body = this.sanitizeText(this.getAttribute('body') || '');
    const noteId = this.getAttribute('note-id');
    const isArchived = this.getAttribute('archived') === 'true';

    let createdAt = '';
    const createdAtAttr = this.getAttribute('createdat');
    if (createdAtAttr) {
      try {
        createdAt = new Date(createdAtAttr).toLocaleDateString();
      } catch (e) {
        createdAt = createdAtAttr;
      }
    }

    this.shadowRoot.innerHTML = `
      <div class="note">
        <h5>${title}</h5>
        <p>${body}</p>
        <div class="note-footer">
          <span>${createdAt}</span>
          <div class="note-actions">
            <button class="archive-btn">${isArchived ? 'Unarchive' : 'Archive'}</button>
            <button class="delete-btn">Delete</button>
          </div>
        </div>
      </div>
    `;

    this._listeners.delete = () => {
      const confirmed = confirm(
        'Apakah kamu yakin ingin menghapus catatan ini?'
      );
      if (confirmed && noteId) {
        this.dispatchEvent(
          new CustomEvent('delete', {
            bubbles: true,
            composed: true,
            detail: noteId,
          })
        );
      }
    };

    this._listeners.archive = () => {
      if (noteId) {
        this.dispatchEvent(
          new CustomEvent('archive', {
            bubbles: true,
            composed: true,
            detail: { id: noteId, archived: isArchived },
          })
        );
      }
    };

    this.shadowRoot
      .querySelector('.delete-btn')
      ?.addEventListener('click', this._listeners.delete);
    this.shadowRoot
      .querySelector('.archive-btn')
      ?.addEventListener('click', this._listeners.archive);
  }
}

customElements.define('note-item', NoteItem);
