// Hash-based router for GitHub Pages
export class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.container = document.getElementById('view-container');

    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  register(path, handler) {
    this.routes[path] = handler;
  }

  handleRoute() {
    const hash = window.location.hash.slice(1) || '/start';
    const route = this.routes[hash] || this.routes['/start'];

    if (route) {
      this.currentRoute = hash;
      this.render(route);
    }
  }

  async render(handler) {
    if (!this.container) return;

    try {
      const content = await handler();
      this.container.innerHTML = content;

      // Dispatch custom event for views to initialize
      window.dispatchEvent(new CustomEvent('viewLoaded', {
        detail: { route: this.currentRoute }
      }));
    } catch (error) {
      console.error('Router error:', error);
      this.container.innerHTML = `
        <div class="view">
          <h1>ERROR</h1>
          <p>Failed to load view: ${error.message}</p>
          <button onclick="window.location.hash = '/start'">Back to Start</button>
        </div>
      `;
    }
  }

  navigate(path) {
    window.location.hash = path;
  }
}

export default Router;
