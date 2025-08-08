class NoteInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._listeners = {};
  }

  connectedCallback() {
    this.render();
    this.setupValidation();
  }

  disconnectedCallback() {
    this.removeEventListeners();
  }

  removeEventListeners() {
    if (this._listeners.input) {
      const titleInput = this.shadowRoot.querySelector('#note-title');
      const contentInput = this.shadowRoot.querySelector('#note-content');
      if (titleInput)
        titleInput.removeEventListener('input', this._listeners.input);
      if (contentInput)
        contentInput.removeEventListener('input', this._listeners.input);
    }

    if (this._listeners.addButton) {
      const addButton = this.shadowRoot.querySelector('#add-btn');
      if (addButton)
        addButton.removeEventListener('click', this._listeners.addButton);
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: "Poppins", sans-serif;
        }

        .add-note {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          margin-bottom: 2rem;
          transition: box-shadow 0.3s ease;
        }
        
        .add-note:focus-within {
          box-shadow: 0 6px 12px rgba(0,0,0,0.15);
        }

        .add-note h3 {
          margin-bottom: 1rem;
          color: #1d2b53;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .add-note input,
        .add-note textarea {
          width: 100%;
          padding: 0.8rem;
          margin-top: 0.5rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 0.95rem;
          transition: border-color 0.3s ease;
        }
        
        .add-note input:focus,
        .add-note textarea:focus {
          outline: none;
          border-color: #1d2b53;
        }

        .add-note textarea {
          resize: vertical;
          min-height: 100px;
        }

        .error {
          color: #f44336;
          font-size: 0.75rem;
          margin-top: 0.25rem;
          margin-bottom: 0.5rem;
          display: none;
          transition: opacity 0.3s ease;
        }
        
        .error.visible {
          display: block;
        }

        #add-btn {
          background-color: #1d2b53;
          color: white;
          border: none;
          padding: 0.7rem 1.2rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }
        
        #add-btn:hover:not(:disabled) {
          background-color: #2a3e78;
          transform: translateY(-2px);
        }

        #add-btn:disabled {
          background-color: #999;
          cursor: not-allowed;
        }
        
        .btn-container {
          display: flex;
          justify-content: flex-end;
          margin-top: 1rem;
        }
      </style>

      <section class="add-note">
        <h3>Tambah Sebuah Catatan</h3>
        
        <div class="form-group">
          <input type="text" id="note-title" placeholder="Judul" required minlength="4" />
          <small id="title-error" class="error">Judul minimal 4 karakter</small>
        </div>

        <div class="form-group">
          <textarea id="note-content" placeholder="Tambahkan Deskripsi..." required minlength="4"></textarea>
          <small id="content-error" class="error">Deskripsi minimal 4 karakter</small>
        </div>

        <div class="btn-container">
          <button id="add-btn" disabled>Tambah Catatan</button>
        </div>
      </section>
    `;
  }

  validateInputs() {
    const titleInput = this.shadowRoot.querySelector('#note-title');
    const contentInput = this.shadowRoot.querySelector('#note-content');
    const titleError = this.shadowRoot.querySelector('#title-error');
    const contentError = this.shadowRoot.querySelector('#content-error');
    const addButton = this.shadowRoot.querySelector('#add-btn');

    const titleValid = titleInput.value.trim().length >= 4;
    const contentValid = contentInput.value.trim().length >= 4;

    titleError.classList.toggle(
      'visible',
      !titleValid && titleInput.value.trim().length > 0
    );
    contentError.classList.toggle(
      'visible',
      !contentValid && contentInput.value.trim().length > 0
    );

    addButton.disabled = !(titleValid && contentValid);

    return { titleValid, contentValid };
  }

  setupValidation() {
    const titleInput = this.shadowRoot.querySelector('#note-title');
    const contentInput = this.shadowRoot.querySelector('#note-content');
    const addButton = this.shadowRoot.querySelector('#add-btn');

    this._listeners.input = () => {
      this.validateInputs();
    };

    titleInput.addEventListener('input', this._listeners.input);
    contentInput.addEventListener('input', this._listeners.input);

    this._listeners.addButton = e => {
      e.preventDefault();

      const { titleValid, contentValid } = this.validateInputs();

      if (titleValid && contentValid) {
        const newNote = {
          title: titleInput.value.trim(),
          body: contentInput.value.trim(),
          createdAt: new Date().toISOString(),
        };

        this.dispatchEvent(
          new CustomEvent('add-note', {
            bubbles: true,
            composed: true,
            detail: newNote,
          })
        );

        titleInput.value = '';
        contentInput.value = '';
        addButton.disabled = true;
      }
    };
  
    addButton.addEventListener('click', this._listeners.addButton);
  }
}

customElements.define('note-input', NoteInput);
