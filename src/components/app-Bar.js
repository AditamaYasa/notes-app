class AppBar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const style = new CSSStyleSheet();
    style.replaceSync(`
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: "Poppins", sans-serif;
      }

      .sidebar {
        background: #f4f4f4;
        width: 220px;
        padding: 2rem 1rem;
        text-align: center;
      }

      .sidebar h2 {
        margin-bottom: 2rem;
        color: #1d2b53;
      }

      .nav-button {
        background-color: #1d2b53;
        color: white;
        border: none;
        padding: 0.8rem 1rem;
        border-radius: 8px;
        width: 100%;
        font-size: 1rem;
        cursor: pointer;
      }
    `);

    this.shadowRoot.adoptedStyleSheets = [style];

    const aside = document.createElement('aside');
    aside.classList.add('sidebar');

    const heading = document.createElement('h2');
    heading.textContent = 'Notes App';

    const button = document.createElement('button');
    button.classList.add('nav-button');
    button.textContent = 'Notes';

    aside.appendChild(heading);
    aside.appendChild(button);
    this.shadowRoot.appendChild(aside);
  }
}

customElements.define('app-bar', AppBar);
