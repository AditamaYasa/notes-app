class FooterBar extends HTMLElement {
  _shadowRoot = null;
  _style = null;

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');
  }

  _updateStyle() {
    this._style.textContent = `
        :host {
          display: block;
        }
   
        div {
          padding: 24px 20px;
   
          text-align: center;
        }
      `;
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = '';
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);

    const footerTemplate = document.createElement('template');
    footerTemplate.innerHTML = `
        <div>
          NotesApp &copy; 2024
        </div>
      `;

    this._shadowRoot.appendChild(footerTemplate.content.cloneNode(true));
  }
}

customElements.define('footer-bar', FooterBar);
