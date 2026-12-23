/* Runs one prototype page: the markup is in <template id="page">, the behaviour in the page's own Component class.
   {{ name }} is filled from renderVals(); <sc-if value> and <sc-for list as> show and repeat markup.
   State is kept in this browser only (localStorage), so changes made in the admin survive a reload. Nothing is sent anywhere. */
(function () {
  const { h, render, Fragment, Component: Base } = preact;
  const get = (scope, path) => path.trim().split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  const BOOLEAN = ['required', 'disabled', 'checked', 'multiple'];
  let page;

  function text(source) {
    const whole = source.match(/^\s*\{\{([^}]*)\}\}\s*$/);
    if (whole) return (s) => get(s, whole[1]);
    if (!source.includes('{{')) return () => source;
    const parts = source.split(/\{\{(.*?)\}\}/);
    return (s) => parts.map((p, i) => (i % 2 ? get(s, p) ?? '' : p)).join('');
  }

  function compile(node) {
    if (node.nodeType === 3) {
      if (!node.data.includes('{{')) { const d = node.data; return () => d; }
      const parts = node.data.split(/\{\{(.*?)\}\}/);
      return (s) => parts.map((p, i) => (i % 2 ? get(s, p) ?? '' : p)).join('');
    }
    if (node.nodeType !== 1) return () => null;
    const kids = [...node.childNodes].map(compile), tag = node.localName;
    if (tag === 'sc-if') {
      const test = text(node.getAttribute('value'));
      return (s) => (test(s) ? h(Fragment, null, kids.map((k) => k(s))) : null);
    }
    if (tag === 'sc-for') {
      const list = text(node.getAttribute('list')), as = node.getAttribute('as');
      return (s) => h(Fragment, null, (list(s) || []).map((item, i) => {
        const inner = Object.create(s); inner[as] = item;
        return h(Fragment, { key: (item && item.rowKey) || i }, kids.map((k) => k(inner)));
      }));
    }
    const attrs = [...node.attributes].map((a) => {
      let name = a.name;
      if (name === 'onfocus') name = 'onFocusIn'; // focus does not bubble
      if (name === 'defaultvalue') name = 'defaultValue';
      return [name, BOOLEAN.includes(name) && a.value === '' ? () => true : text(a.value)];
    });
    return (s) => h(tag, Object.fromEntries(attrs.map(([n, v]) => [n, v(s)])), kids.map((k) => k(s)));
  }

  window.DCLogic = class extends Base {
    render() { const v = this.renderVals(); return page.map((k) => k(v)); }
  };

  window.startPage = function (Logic, { key, keep }) {
    const store = 'pikal-' + key + '-v1';
    const route = () => {
      const p = location.hash.match(/^#clanek-(.+)$/);
      return p ? ['clanek', { post: p[1] }] : typeof PAGES !== 'undefined' && PAGES.includes(location.hash.slice(1)) ? [location.hash.slice(1)] : location.hash === '#sprava' ? ['login'] : location.hash === '#sprava-prehled' ? ['admin'] : ['web'];
    };
    page = [...document.getElementById('page').content.childNodes].map(compile);
    window.PIKAL = { reset() { localStorage.removeItem(store); location.href = location.pathname; } };

    class Page extends Logic {
      constructor(props) {
        super(props);
        try { Object.assign(this.state, JSON.parse(localStorage.getItem(store) || '{}')); } catch { /* start fresh */ }
        if ('view' in this.state) { const [view, more] = route(); Object.assign(this.state, { view }, more); }
      }
      componentDidMount() {
        if (super.componentDidMount) super.componentDidMount();
        this.saved();
        if ('view' in this.state) addEventListener('popstate', (e) => {
          if (this.stacked || this.closing) { history.scrollRestoration = 'auto'; const ours = this.closing; this.closing = false; this.stacked = false; if (this.state.photo) this.closePhoto(); else if (this.state.win && !ours) leaveWin(this); setTimeout(() => { const el = this.focusBack; if (el && el.isConnected && !this.state.photo && !this.state.win) el.focus({ preventScroll: true }); }, 30); return; } // Back closes the photo viewer or the admin's window; the browser drops the focus then, so put it back
          const [view, more] = route();
          if (view === 'web' && this.state.view === 'web') return; // a link within the page
          const y = e.state && e.state.y;
          super.go(view, more);
          if (y) this.setState({}, () => scrollTo(0, y));
        });
      }
      componentDidUpdate(...a) { if (super.componentDidUpdate) super.componentDidUpdate(...a); this.stack(); this.saved(); }
      stack() { // the open photo viewer or admin window is one step in the browser's history
        const on = !!(this.state.photo || this.state.win);
        if (on === !!this.stacked) return;
        this.stacked = on;
        if (on) { history.scrollRestoration = 'manual'; history.pushState({ inner: true, photo: true }, ''); } else if (history.state && history.state.photo) { this.closing = true; history.back(); }
      }
      saved() {
        document.documentElement.lang = this.state.lang;
        try { localStorage.setItem(store, JSON.stringify(Object.fromEntries(keep.map((k) => [k, this.state[k]])))); }
        catch { const full = 'Paměť tohoto zkušebního webu je plná. Po obnovení stránky se poslední změny ztratí.'; if (this.state.saved !== full) this.setState({ saved: full, toast: true }); }
      }
      go(view, more) {
        if (view === 'novinky' && this.state.view === 'clanek' && history.state && history.state.inner) { history.back(); return; }
        if (view !== this.state.view) {
          history.replaceState({ ...history.state, y: scrollY }, '');
          history.pushState({ inner: true }, '', view === 'clanek' ? '#clanek-' + more.post : view === 'login' ? '#sprava' : view === 'admin' ? '#sprava-prehled' : view === 'web' ? location.pathname : '#' + view);
        }
        super.go(view, more);
      }
      track(...a) {
        const n = (window.__track || []).length;
        super.track(...a);
        (window.__track || []).slice(n).forEach((e) => console.info('[track]', e.event, e));
      }
    }
    render(h(Page), document.getElementById('root'));
  };
})();
