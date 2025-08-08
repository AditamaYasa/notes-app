/*! For license information please see bundle.js.LICENSE.txt */
(() => {
  var t = {
      7: () => {
        function t(n) {
          return (
            (t =
              'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      'function' == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? 'symbol'
                      : typeof t;
                  }),
            t(n)
          );
        }
        function n(t) {
          var i = 'function' == typeof Map ? new Map() : void 0;
          return (
            (n = function (t) {
              if (
                null === t ||
                !(function (t) {
                  try {
                    return (
                      -1 !== Function.toString.call(t).indexOf('[native code]')
                    );
                  } catch (n) {
                    return 'function' == typeof t;
                  }
                })(t)
              )
                return t;
              if ('function' != typeof t)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              if (void 0 !== i) {
                if (i.has(t)) return i.get(t);
                i.set(t, n);
              }
              function n() {
                return (function (t, n, o) {
                  if (e()) return Reflect.construct.apply(null, arguments);
                  var i = [null];
                  i.push.apply(i, n);
                  var a = new (t.bind.apply(t, i))();
                  return o && r(a, o.prototype), a;
                })(t, arguments, o(this).constructor);
              }
              return (
                (n.prototype = Object.create(t.prototype, {
                  constructor: {
                    value: n,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                r(n, t)
              );
            }),
            n(t)
          );
        }
        function e() {
          try {
            var t = !Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {})
            );
          } catch (t) {}
          return (e = function () {
            return !!t;
          })();
        }
        function r(t, n) {
          return (
            (r = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, n) {
                  return (t.__proto__ = n), t;
                }),
            r(t, n)
          );
        }
        function o(t) {
          return (
            (o = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            o(t)
          );
        }
        var i = (function (n) {
          function i() {
            var n;
            !(function (t, n) {
              if (!(t instanceof n))
                throw new TypeError('Cannot call a class as a function');
            })(this, i),
              (n = (function (n, r, i) {
                return (
                  (r = o(r)),
                  (function (n, e) {
                    if (e && ('object' == t(e) || 'function' == typeof e))
                      return e;
                    if (void 0 !== e)
                      throw new TypeError(
                        'Derived constructors may only return object or undefined'
                      );
                    return (function (t) {
                      if (void 0 === t)
                        throw new ReferenceError(
                          "this hasn't been initialised - super() hasn't been called"
                        );
                      return t;
                    })(n);
                  })(
                    n,
                    e()
                      ? Reflect.construct(r, i || [], o(n).constructor)
                      : r.apply(n, i)
                  )
                );
              })(this, i)).attachShadow({ mode: 'open' });
            var r = new CSSStyleSheet();
            r.replaceSync(
              '\n      * {\n        box-sizing: border-box;\n        margin: 0;\n        padding: 0;\n        font-family: "Poppins", sans-serif;\n      }\n\n      .sidebar {\n        background: #f4f4f4;\n        width: 220px;\n        padding: 2rem 1rem;\n        text-align: center;\n      }\n\n      .sidebar h2 {\n        margin-bottom: 2rem;\n        color: #1d2b53;\n      }\n\n      .nav-button {\n        background-color: #1d2b53;\n        color: white;\n        border: none;\n        padding: 0.8rem 1rem;\n        border-radius: 8px;\n        width: 100%;\n        font-size: 1rem;\n        cursor: pointer;\n      }\n    '
            ),
              (n.shadowRoot.adoptedStyleSheets = [r]);
            var a = document.createElement('aside');
            a.classList.add('sidebar');
            var u = document.createElement('h2');
            u.textContent = 'Notes App';
            var c = document.createElement('button');
            return (
              c.classList.add('nav-button'),
              (c.textContent = 'Notes'),
              a.appendChild(u),
              a.appendChild(c),
              n.shadowRoot.appendChild(a),
              n
            );
          }
          return (
            (function (t, n) {
              if ('function' != typeof n && null !== n)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              (t.prototype = Object.create(n && n.prototype, {
                constructor: { value: t, writable: !0, configurable: !0 },
              })),
                Object.defineProperty(t, 'prototype', { writable: !1 }),
                n && r(t, n);
            })(i, n),
            (a = i),
            Object.defineProperty(a, 'prototype', { writable: !1 }),
            a
          );
          var a;
        })(n(HTMLElement));
        customElements.define('app-bar', i);
      },
      47: () => {
        function t(n) {
          return (
            (t =
              'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      'function' == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? 'symbol'
                      : typeof t;
                  }),
            t(n)
          );
        }
        function n(t, n) {
          for (var r = 0; r < n.length; r++) {
            var o = n[r];
            (o.enumerable = o.enumerable || !1),
              (o.configurable = !0),
              'value' in o && (o.writable = !0),
              Object.defineProperty(t, e(o.key), o);
          }
        }
        function e(n) {
          var e = (function (n) {
            if ('object' != t(n) || !n) return n;
            var e = n[Symbol.toPrimitive];
            if (void 0 !== e) {
              var r = e.call(n, 'string');
              if ('object' != t(r)) return r;
              throw new TypeError(
                '@@toPrimitive must return a primitive value.'
              );
            }
            return String(n);
          })(n);
          return 'symbol' == t(e) ? e : e + '';
        }
        function r(t) {
          var n = 'function' == typeof Map ? new Map() : void 0;
          return (
            (r = function (t) {
              if (
                null === t ||
                !(function (t) {
                  try {
                    return (
                      -1 !== Function.toString.call(t).indexOf('[native code]')
                    );
                  } catch (n) {
                    return 'function' == typeof t;
                  }
                })(t)
              )
                return t;
              if ('function' != typeof t)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              if (void 0 !== n) {
                if (n.has(t)) return n.get(t);
                n.set(t, e);
              }
              function e() {
                return (function (t, n, e) {
                  if (o()) return Reflect.construct.apply(null, arguments);
                  var r = [null];
                  r.push.apply(r, n);
                  var a = new (t.bind.apply(t, r))();
                  return e && i(a, e.prototype), a;
                })(t, arguments, a(this).constructor);
              }
              return (
                (e.prototype = Object.create(t.prototype, {
                  constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                i(e, t)
              );
            }),
            r(t)
          );
        }
        function o() {
          try {
            var t = !Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {})
            );
          } catch (t) {}
          return (o = function () {
            return !!t;
          })();
        }
        function i(t, n) {
          return (
            (i = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, n) {
                  return (t.__proto__ = n), t;
                }),
            i(t, n)
          );
        }
        function a(t) {
          return (
            (a = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            a(t)
          );
        }
        var u = (function (e) {
          function r() {
            var n;
            return (
              (function (t, n) {
                if (!(t instanceof n))
                  throw new TypeError('Cannot call a class as a function');
              })(this, r),
              (n = (function (n, e, r) {
                return (
                  (e = a(e)),
                  (function (n, e) {
                    if (e && ('object' == t(e) || 'function' == typeof e))
                      return e;
                    if (void 0 !== e)
                      throw new TypeError(
                        'Derived constructors may only return object or undefined'
                      );
                    return (function (t) {
                      if (void 0 === t)
                        throw new ReferenceError(
                          "this hasn't been initialised - super() hasn't been called"
                        );
                      return t;
                    })(n);
                  })(
                    n,
                    o()
                      ? Reflect.construct(e, r || [], a(n).constructor)
                      : e.apply(n, r)
                  )
                );
              })(this, r)).attachShadow({ mode: 'open' }),
              (n._listeners = {}),
              n
            );
          }
          return (
            (function (t, n) {
              if ('function' != typeof n && null !== n)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              (t.prototype = Object.create(n && n.prototype, {
                constructor: { value: t, writable: !0, configurable: !0 },
              })),
                Object.defineProperty(t, 'prototype', { writable: !1 }),
                n && i(t, n);
            })(r, e),
            (u = r),
            (c = [
              {
                key: 'connectedCallback',
                value: function () {
                  this.render(), this.setupValidation();
                },
              },
              {
                key: 'disconnectedCallback',
                value: function () {
                  this.removeEventListeners();
                },
              },
              {
                key: 'removeEventListeners',
                value: function () {
                  if (this._listeners.input) {
                    var t = this.shadowRoot.querySelector('#note-title'),
                      n = this.shadowRoot.querySelector('#note-content');
                    t && t.removeEventListener('input', this._listeners.input),
                      n &&
                        n.removeEventListener('input', this._listeners.input);
                  }
                  if (this._listeners.addButton) {
                    var e = this.shadowRoot.querySelector('#add-btn');
                    e &&
                      e.removeEventListener('click', this._listeners.addButton);
                  }
                },
              },
              {
                key: 'render',
                value: function () {
                  this.shadowRoot.innerHTML =
                    '\n      <style>\n        * {\n          box-sizing: border-box;\n          margin: 0;\n          padding: 0;\n          font-family: "Poppins", sans-serif;\n        }\n\n        .add-note {\n          background: white;\n          padding: 1.5rem;\n          border-radius: 12px;\n          box-shadow: 0 4px 8px rgba(0,0,0,0.1);\n          margin-bottom: 2rem;\n          transition: box-shadow 0.3s ease;\n        }\n        \n        .add-note:focus-within {\n          box-shadow: 0 6px 12px rgba(0,0,0,0.15);\n        }\n\n        .add-note h3 {\n          margin-bottom: 1rem;\n          color: #1d2b53;\n        }\n\n        .form-group {\n          margin-bottom: 1rem;\n        }\n\n        .add-note input,\n        .add-note textarea {\n          width: 100%;\n          padding: 0.8rem;\n          margin-top: 0.5rem;\n          border: 1px solid #ccc;\n          border-radius: 8px;\n          font-size: 0.95rem;\n          transition: border-color 0.3s ease;\n        }\n        \n        .add-note input:focus,\n        .add-note textarea:focus {\n          outline: none;\n          border-color: #1d2b53;\n        }\n\n        .add-note textarea {\n          resize: vertical;\n          min-height: 100px;\n        }\n\n        .error {\n          color: #f44336;\n          font-size: 0.75rem;\n          margin-top: 0.25rem;\n          margin-bottom: 0.5rem;\n          display: none;\n          transition: opacity 0.3s ease;\n        }\n        \n        .error.visible {\n          display: block;\n        }\n\n        #add-btn {\n          background-color: #1d2b53;\n          color: white;\n          border: none;\n          padding: 0.7rem 1.2rem;\n          border-radius: 8px;\n          cursor: pointer;\n          transition: all 0.3s ease;\n          font-weight: 500;\n        }\n        \n        #add-btn:hover:not(:disabled) {\n          background-color: #2a3e78;\n          transform: translateY(-2px);\n        }\n\n        #add-btn:disabled {\n          background-color: #999;\n          cursor: not-allowed;\n        }\n        \n        .btn-container {\n          display: flex;\n          justify-content: flex-end;\n          margin-top: 1rem;\n        }\n      </style>\n\n      <section class="add-note">\n        <h3>Tambah Sebuah Catatan</h3>\n        \n        <div class="form-group">\n          <input type="text" id="note-title" placeholder="Judul" required minlength="4" />\n          <small id="title-error" class="error">Judul minimal 4 karakter</small>\n        </div>\n\n        <div class="form-group">\n          <textarea id="note-content" placeholder="Tambahkan Deskripsi..." required minlength="4"></textarea>\n          <small id="content-error" class="error">Deskripsi minimal 4 karakter</small>\n        </div>\n\n        <div class="btn-container">\n          <button id="add-btn" disabled>Tambah Catatan</button>\n        </div>\n      </section>\n    ';
                },
              },
              {
                key: 'validateInputs',
                value: function () {
                  var t = this.shadowRoot.querySelector('#note-title'),
                    n = this.shadowRoot.querySelector('#note-content'),
                    e = this.shadowRoot.querySelector('#title-error'),
                    r = this.shadowRoot.querySelector('#content-error'),
                    o = this.shadowRoot.querySelector('#add-btn'),
                    i = t.value.trim().length >= 4,
                    a = n.value.trim().length >= 4;
                  return (
                    e.classList.toggle(
                      'visible',
                      !i && t.value.trim().length > 0
                    ),
                    r.classList.toggle(
                      'visible',
                      !a && n.value.trim().length > 0
                    ),
                    (o.disabled = !(i && a)),
                    { titleValid: i, contentValid: a }
                  );
                },
              },
              {
                key: 'setupValidation',
                value: function () {
                  var t = this,
                    n = this.shadowRoot.querySelector('#note-title'),
                    e = this.shadowRoot.querySelector('#note-content'),
                    r = this.shadowRoot.querySelector('#add-btn');
                  (this._listeners.input = function () {
                    t.validateInputs();
                  }),
                    n.addEventListener('input', this._listeners.input),
                    e.addEventListener('input', this._listeners.input),
                    (this._listeners.addButton = function (o) {
                      o.preventDefault();
                      var i = t.validateInputs(),
                        a = i.titleValid,
                        u = i.contentValid;
                      if (a && u) {
                        var c = {
                          title: n.value.trim(),
                          body: e.value.trim(),
                          createdAt: new Date().toISOString(),
                        };
                        t.dispatchEvent(
                          new CustomEvent('add-note', {
                            bubbles: !0,
                            composed: !0,
                            detail: c,
                          })
                        ),
                          (n.value = ''),
                          (e.value = ''),
                          (r.disabled = !0);
                      }
                    }),
                    r.addEventListener('click', this._listeners.addButton);
                },
              },
            ]),
            c && n(u.prototype, c),
            Object.defineProperty(u, 'prototype', { writable: !1 }),
            u
          );
          var u, c;
        })(r(HTMLElement));
        customElements.define('note-input', u);
      },
      56: (t, n, e) => {
        'use strict';
        t.exports = function (t) {
          var n = e.nc;
          n && t.setAttribute('nonce', n);
        };
      },
      72: t => {
        'use strict';
        var n = [];
        function e(t) {
          for (var e = -1, r = 0; r < n.length; r++)
            if (n[r].identifier === t) {
              e = r;
              break;
            }
          return e;
        }
        function r(t, r) {
          for (var i = {}, a = [], u = 0; u < t.length; u++) {
            var c = t[u],
              s = r.base ? c[0] + r.base : c[0],
              l = i[s] || 0,
              f = ''.concat(s, ' ').concat(l);
            i[s] = l + 1;
            var p = e(f),
              d = {
                css: c[1],
                media: c[2],
                sourceMap: c[3],
                supports: c[4],
                layer: c[5],
              };
            if (-1 !== p) n[p].references++, n[p].updater(d);
            else {
              var h = o(d, r);
              (r.byIndex = u),
                n.splice(u, 0, { identifier: f, updater: h, references: 1 });
            }
            a.push(f);
          }
          return a;
        }
        function o(t, n) {
          var e = n.domAPI(n);
          return (
            e.update(t),
            function (n) {
              if (n) {
                if (
                  n.css === t.css &&
                  n.media === t.media &&
                  n.sourceMap === t.sourceMap &&
                  n.supports === t.supports &&
                  n.layer === t.layer
                )
                  return;
                e.update((t = n));
              } else e.remove();
            }
          );
        }
        t.exports = function (t, o) {
          var i = r((t = t || []), (o = o || {}));
          return function (t) {
            t = t || [];
            for (var a = 0; a < i.length; a++) {
              var u = e(i[a]);
              n[u].references--;
            }
            for (var c = r(t, o), s = 0; s < i.length; s++) {
              var l = e(i[s]);
              0 === n[l].references && (n[l].updater(), n.splice(l, 1));
            }
            i = c;
          };
        };
      },
      97: () => {
        function t(n) {
          return (
            (t =
              'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      'function' == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? 'symbol'
                      : typeof t;
                  }),
            t(n)
          );
        }
        function n(t, n) {
          for (var e = 0; e < n.length; e++) {
            var r = n[e];
            (r.enumerable = r.enumerable || !1),
              (r.configurable = !0),
              'value' in r && (r.writable = !0),
              Object.defineProperty(t, u(r.key), r);
          }
        }
        function e(t) {
          var n = 'function' == typeof Map ? new Map() : void 0;
          return (
            (e = function (t) {
              if (
                null === t ||
                !(function (t) {
                  try {
                    return (
                      -1 !== Function.toString.call(t).indexOf('[native code]')
                    );
                  } catch (n) {
                    return 'function' == typeof t;
                  }
                })(t)
              )
                return t;
              if ('function' != typeof t)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              if (void 0 !== n) {
                if (n.has(t)) return n.get(t);
                n.set(t, e);
              }
              function e() {
                return (function (t, n, e) {
                  if (r()) return Reflect.construct.apply(null, arguments);
                  var i = [null];
                  i.push.apply(i, n);
                  var a = new (t.bind.apply(t, i))();
                  return e && o(a, e.prototype), a;
                })(t, arguments, i(this).constructor);
              }
              return (
                (e.prototype = Object.create(t.prototype, {
                  constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                o(e, t)
              );
            }),
            e(t)
          );
        }
        function r() {
          try {
            var t = !Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {})
            );
          } catch (t) {}
          return (r = function () {
            return !!t;
          })();
        }
        function o(t, n) {
          return (
            (o = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, n) {
                  return (t.__proto__ = n), t;
                }),
            o(t, n)
          );
        }
        function i(t) {
          return (
            (i = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            i(t)
          );
        }
        function a(t, n, e) {
          return (
            (n = u(n)) in t
              ? Object.defineProperty(t, n, {
                  value: e,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (t[n] = e),
            t
          );
        }
        function u(n) {
          var e = (function (n) {
            if ('object' != t(n) || !n) return n;
            var e = n[Symbol.toPrimitive];
            if (void 0 !== e) {
              var r = e.call(n, 'string');
              if ('object' != t(r)) return r;
              throw new TypeError(
                '@@toPrimitive must return a primitive value.'
              );
            }
            return String(n);
          })(n);
          return 'symbol' == t(e) ? e : e + '';
        }
        var c = (function (e) {
          function u() {
            var n;
            return (
              (function (t, n) {
                if (!(t instanceof n))
                  throw new TypeError('Cannot call a class as a function');
              })(this, u),
              a(
                (n = (function (n, e, o) {
                  return (
                    (e = i(e)),
                    (function (n, e) {
                      if (e && ('object' == t(e) || 'function' == typeof e))
                        return e;
                      if (void 0 !== e)
                        throw new TypeError(
                          'Derived constructors may only return object or undefined'
                        );
                      return (function (t) {
                        if (void 0 === t)
                          throw new ReferenceError(
                            "this hasn't been initialised - super() hasn't been called"
                          );
                        return t;
                      })(n);
                    })(
                      n,
                      r()
                        ? Reflect.construct(e, o || [], i(n).constructor)
                        : e.apply(n, o)
                    )
                  );
                })(this, u)),
                '_shadowRoot',
                null
              ),
              a(n, '_style', null),
              (n._shadowRoot = n.attachShadow({ mode: 'open' })),
              (n._style = document.createElement('style')),
              n
            );
          }
          return (
            (function (t, n) {
              if ('function' != typeof n && null !== n)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              (t.prototype = Object.create(n && n.prototype, {
                constructor: { value: t, writable: !0, configurable: !0 },
              })),
                Object.defineProperty(t, 'prototype', { writable: !1 }),
                n && o(t, n);
            })(u, e),
            (c = u),
            (s = [
              {
                key: '_updateStyle',
                value: function () {
                  this._style.textContent =
                    '\n        :host {\n          display: block;\n        }\n   \n        div {\n          padding: 24px 20px;\n   \n          text-align: center;\n        }\n      ';
                },
              },
              {
                key: '_emptyContent',
                value: function () {
                  this._shadowRoot.innerHTML = '';
                },
              },
              {
                key: 'connectedCallback',
                value: function () {
                  this.render();
                },
              },
              {
                key: 'render',
                value: function () {
                  this._emptyContent(),
                    this._updateStyle(),
                    this._shadowRoot.appendChild(this._style);
                  var t = document.createElement('template');
                  (t.innerHTML =
                    '\n        <div>\n          NotesApp &copy; 2024\n        </div>\n      '),
                    this._shadowRoot.appendChild(t.content.cloneNode(!0));
                },
              },
            ]) && n(c.prototype, s),
            Object.defineProperty(c, 'prototype', { writable: !1 }),
            c
          );
          var c, s;
        })(e(HTMLElement));
        customElements.define('footer-bar', c);
      },
      113: t => {
        'use strict';
        t.exports = function (t, n) {
          if (n.styleSheet) n.styleSheet.cssText = t;
          else {
            for (; n.firstChild; ) n.removeChild(n.firstChild);
            n.appendChild(document.createTextNode(t));
          }
        };
      },
      192: () => {
        function t(n) {
          return (
            (t =
              'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      'function' == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? 'symbol'
                      : typeof t;
                  }),
            t(n)
          );
        }
        function n(t, n) {
          for (var r = 0; r < n.length; r++) {
            var o = n[r];
            (o.enumerable = o.enumerable || !1),
              (o.configurable = !0),
              'value' in o && (o.writable = !0),
              Object.defineProperty(t, e(o.key), o);
          }
        }
        function e(n) {
          var e = (function (n) {
            if ('object' != t(n) || !n) return n;
            var e = n[Symbol.toPrimitive];
            if (void 0 !== e) {
              var r = e.call(n, 'string');
              if ('object' != t(r)) return r;
              throw new TypeError(
                '@@toPrimitive must return a primitive value.'
              );
            }
            return String(n);
          })(n);
          return 'symbol' == t(e) ? e : e + '';
        }
        function r(t) {
          var n = 'function' == typeof Map ? new Map() : void 0;
          return (
            (r = function (t) {
              if (
                null === t ||
                !(function (t) {
                  try {
                    return (
                      -1 !== Function.toString.call(t).indexOf('[native code]')
                    );
                  } catch (n) {
                    return 'function' == typeof t;
                  }
                })(t)
              )
                return t;
              if ('function' != typeof t)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              if (void 0 !== n) {
                if (n.has(t)) return n.get(t);
                n.set(t, e);
              }
              function e() {
                return (function (t, n, e) {
                  if (o()) return Reflect.construct.apply(null, arguments);
                  var r = [null];
                  r.push.apply(r, n);
                  var a = new (t.bind.apply(t, r))();
                  return e && i(a, e.prototype), a;
                })(t, arguments, a(this).constructor);
              }
              return (
                (e.prototype = Object.create(t.prototype, {
                  constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                i(e, t)
              );
            }),
            r(t)
          );
        }
        function o() {
          try {
            var t = !Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {})
            );
          } catch (t) {}
          return (o = function () {
            return !!t;
          })();
        }
        function i(t, n) {
          return (
            (i = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, n) {
                  return (t.__proto__ = n), t;
                }),
            i(t, n)
          );
        }
        function a(t) {
          return (
            (a = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            a(t)
          );
        }
        var u = (function (e) {
          function r() {
            var n;
            return (
              (function (t, n) {
                if (!(t instanceof n))
                  throw new TypeError('Cannot call a class as a function');
              })(this, r),
              (n = (function (n, e, r) {
                return (
                  (e = a(e)),
                  (function (n, e) {
                    if (e && ('object' == t(e) || 'function' == typeof e))
                      return e;
                    if (void 0 !== e)
                      throw new TypeError(
                        'Derived constructors may only return object or undefined'
                      );
                    return (function (t) {
                      if (void 0 === t)
                        throw new ReferenceError(
                          "this hasn't been initialised - super() hasn't been called"
                        );
                      return t;
                    })(n);
                  })(
                    n,
                    o()
                      ? Reflect.construct(e, r || [], a(n).constructor)
                      : e.apply(n, r)
                  )
                );
              })(this, r)).attachShadow({ mode: 'open' }),
              (n.shadowRoot.innerHTML =
                '\n      <style>\n        :host {\n          display: none;\n          position: fixed;\n          top: 0;\n          left: 0;\n          width: 100%;\n          height: 100%;\n          background: rgba(255, 255, 255, 0.7);\n          z-index: 9999;\n          align-items: center;\n          justify-content: center;\n        }\n\n        .spinner {\n          width: 48px;\n          height: 48px;\n          border: 6px solid #ccc;\n          border-top-color: #1d2b53;\n          border-radius: 50%;\n          animation: spin 1s linear infinite;\n        }\n\n        @keyframes spin {\n          to {\n            transform: rotate(360deg);\n          }\n        }\n      </style>\n      <div class="spinner"></div>\n    '),
              n
            );
          }
          return (
            (function (t, n) {
              if ('function' != typeof n && null !== n)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              (t.prototype = Object.create(n && n.prototype, {
                constructor: { value: t, writable: !0, configurable: !0 },
              })),
                Object.defineProperty(t, 'prototype', { writable: !1 }),
                n && i(t, n);
            })(r, e),
            (u = r),
            (c = [
              {
                key: 'show',
                value: function () {
                  this.style.display = 'flex';
                },
              },
              {
                key: 'hide',
                value: function () {
                  this.style.display = 'none';
                },
              },
            ]) && n(u.prototype, c),
            Object.defineProperty(u, 'prototype', { writable: !1 }),
            u
          );
          var u, c;
        })(r(HTMLElement));
        customElements.define('loading-spinner', u);
      },
      314: t => {
        'use strict';
        t.exports = function (t) {
          var n = [];
          return (
            (n.toString = function () {
              return this.map(function (n) {
                var e = '',
                  r = void 0 !== n[5];
                return (
                  n[4] && (e += '@supports ('.concat(n[4], ') {')),
                  n[2] && (e += '@media '.concat(n[2], ' {')),
                  r &&
                    (e += '@layer'.concat(
                      n[5].length > 0 ? ' '.concat(n[5]) : '',
                      ' {'
                    )),
                  (e += t(n)),
                  r && (e += '}'),
                  n[2] && (e += '}'),
                  n[4] && (e += '}'),
                  e
                );
              }).join('');
            }),
            (n.i = function (t, e, r, o, i) {
              'string' == typeof t && (t = [[null, t, void 0]]);
              var a = {};
              if (r)
                for (var u = 0; u < this.length; u++) {
                  var c = this[u][0];
                  null != c && (a[c] = !0);
                }
              for (var s = 0; s < t.length; s++) {
                var l = [].concat(t[s]);
                (r && a[l[0]]) ||
                  (void 0 !== i &&
                    (void 0 === l[5] ||
                      (l[1] = '@layer'
                        .concat(l[5].length > 0 ? ' '.concat(l[5]) : '', ' {')
                        .concat(l[1], '}')),
                    (l[5] = i)),
                  e &&
                    (l[2]
                      ? ((l[1] = '@media '
                          .concat(l[2], ' {')
                          .concat(l[1], '}')),
                        (l[2] = e))
                      : (l[2] = e)),
                  o &&
                    (l[4]
                      ? ((l[1] = '@supports ('
                          .concat(l[4], ') {')
                          .concat(l[1], '}')),
                        (l[4] = o))
                      : (l[4] = ''.concat(o))),
                  n.push(l));
              }
            }),
            n
          );
        };
      },
      408: () => {
        function t(n) {
          return (
            (t =
              'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                ? function (t) {
                    return typeof t;
                  }
                : function (t) {
                    return t &&
                      'function' == typeof Symbol &&
                      t.constructor === Symbol &&
                      t !== Symbol.prototype
                      ? 'symbol'
                      : typeof t;
                  }),
            t(n)
          );
        }
        function n(t, n) {
          for (var r = 0; r < n.length; r++) {
            var o = n[r];
            (o.enumerable = o.enumerable || !1),
              (o.configurable = !0),
              'value' in o && (o.writable = !0),
              Object.defineProperty(t, e(o.key), o);
          }
        }
        function e(n) {
          var e = (function (n) {
            if ('object' != t(n) || !n) return n;
            var e = n[Symbol.toPrimitive];
            if (void 0 !== e) {
              var r = e.call(n, 'string');
              if ('object' != t(r)) return r;
              throw new TypeError(
                '@@toPrimitive must return a primitive value.'
              );
            }
            return String(n);
          })(n);
          return 'symbol' == t(e) ? e : e + '';
        }
        function r(t) {
          var n = 'function' == typeof Map ? new Map() : void 0;
          return (
            (r = function (t) {
              if (
                null === t ||
                !(function (t) {
                  try {
                    return (
                      -1 !== Function.toString.call(t).indexOf('[native code]')
                    );
                  } catch (n) {
                    return 'function' == typeof t;
                  }
                })(t)
              )
                return t;
              if ('function' != typeof t)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              if (void 0 !== n) {
                if (n.has(t)) return n.get(t);
                n.set(t, e);
              }
              function e() {
                return (function (t, n, e) {
                  if (o()) return Reflect.construct.apply(null, arguments);
                  var r = [null];
                  r.push.apply(r, n);
                  var a = new (t.bind.apply(t, r))();
                  return e && i(a, e.prototype), a;
                })(t, arguments, a(this).constructor);
              }
              return (
                (e.prototype = Object.create(t.prototype, {
                  constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                i(e, t)
              );
            }),
            r(t)
          );
        }
        function o() {
          try {
            var t = !Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {})
            );
          } catch (t) {}
          return (o = function () {
            return !!t;
          })();
        }
        function i(t, n) {
          return (
            (i = Object.setPrototypeOf
              ? Object.setPrototypeOf.bind()
              : function (t, n) {
                  return (t.__proto__ = n), t;
                }),
            i(t, n)
          );
        }
        function a(t) {
          return (
            (a = Object.setPrototypeOf
              ? Object.getPrototypeOf.bind()
              : function (t) {
                  return t.__proto__ || Object.getPrototypeOf(t);
                }),
            a(t)
          );
        }
        var u = new CSSStyleSheet();
        u.replaceSync(
          '\n  * {\n    box-sizing: border-box;\n    font-family: "Poppins", sans-serif;\n  }\n\n  .note {\n    background: white;\n    border-radius: 12px;\n    padding: 1rem;\n    width: 250px;\n    height: 270px;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    box-shadow: 0 4px 8px rgba(0,0,0,0.1);\n    transition: box-shadow 0.3s ease;\n  }\n\n  .note:hover {\n    box-shadow: 0 6px 12px rgba(0,0,0,0.15);\n  }\n\n  .note h5 {\n    margin-bottom: 0.5rem;\n    color: #1d2b53;\n    font-size: 1rem;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n\n  .note p {\n    font-size: 0.9rem;\n    color: #333;\n    flex-grow: 1;\n    overflow-y: auto;\n    max-height: 150px;\n    line-height: 1.4;\n  }\n\n  .note-footer {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    margin-top: 0.5rem;\n    font-size: 0.8rem;\n    color: #777;\n  }\n\n  .note-actions {\n    display: flex;\n    gap: 0.5rem;\n  }\n\n  .note-actions button {\n    border: none;\n    padding: 0.25rem 0.6rem;\n    border-radius: 12px; \n    cursor: pointer;\n    font-size: 0.7rem; \n    color: white; \n    transition: all 0.2s ease;\n  }\n\n  .note-actions .delete-btn {\n    background-color: #f44336;\n  }\n\n  .note-actions .delete-btn:hover {\n    background-color: #d32f2f;\n  }\n'
        );
        var c = (function (e) {
          function r() {
            var n;
            return (
              (function (t, n) {
                if (!(t instanceof n))
                  throw new TypeError('Cannot call a class as a function');
              })(this, r),
              (n = (function (n, e, r) {
                return (
                  (e = a(e)),
                  (function (n, e) {
                    if (e && ('object' == t(e) || 'function' == typeof e))
                      return e;
                    if (void 0 !== e)
                      throw new TypeError(
                        'Derived constructors may only return object or undefined'
                      );
                    return (function (t) {
                      if (void 0 === t)
                        throw new ReferenceError(
                          "this hasn't been initialised - super() hasn't been called"
                        );
                      return t;
                    })(n);
                  })(
                    n,
                    o()
                      ? Reflect.construct(e, r || [], a(n).constructor)
                      : e.apply(n, r)
                  )
                );
              })(this, r)).attachShadow({ mode: 'open' }),
              (n._listeners = {}),
              n.applyStylesheet(),
              n
            );
          }
          return (
            (function (t, n) {
              if ('function' != typeof n && null !== n)
                throw new TypeError(
                  'Super expression must either be null or a function'
                );
              (t.prototype = Object.create(n && n.prototype, {
                constructor: { value: t, writable: !0, configurable: !0 },
              })),
                Object.defineProperty(t, 'prototype', { writable: !1 }),
                n && i(t, n);
            })(r, e),
            (c = r),
            (l = [
              {
                key: 'observedAttributes',
                get: function () {
                  return ['title', 'body', 'createdat', 'note-id'];
                },
              },
            ]),
            (s = [
              {
                key: 'applyStylesheet',
                value: function () {
                  (this.shadowRoot.adoptedStyleSheets = [u]),
                    this.isConnected && this.render();
                },
              },
              {
                key: 'attributeChangedCallback',
                value: function (t, n, e) {
                  n !== e && this.render();
                },
              },
              {
                key: 'connectedCallback',
                value: function () {
                  this.render();
                },
              },
              {
                key: 'disconnectedCallback',
                value: function () {
                  this.removeEventListeners();
                },
              },
              {
                key: 'removeEventListeners',
                value: function () {
                  var t;
                  this._listeners.delete &&
                    (null ===
                      (t = this.shadowRoot.querySelector('.delete-btn')) ||
                      void 0 === t ||
                      t.removeEventListener('click', this._listeners.delete));
                },
              },
              {
                key: 'sanitizeText',
                value: function (t) {
                  if (!t) return '';
                  var n = document.createElement('div');
                  return (n.textContent = t), n.innerHTML;
                },
              },
              {
                key: 'render',
                value: function () {
                  var t,
                    n = this;
                  this.removeEventListeners();
                  var e = this.sanitizeText(this.getAttribute('title') || ''),
                    r = this.sanitizeText(this.getAttribute('body') || ''),
                    o = this.getAttribute('note-id'),
                    i = '',
                    a = this.getAttribute('createdat');
                  if (a)
                    try {
                      i = new Date(a).toLocaleDateString();
                    } catch (t) {
                      i = a;
                    }
                  (this.shadowRoot.innerHTML =
                    '\n      <div class="note">\n        <h5>'
                      .concat(e, '</h5>\n        <p>')
                      .concat(
                        r,
                        '</p>\n        <div class="note-footer">\n          <span>'
                      )
                      .concat(
                        i,
                        '</span>\n          <div class="note-actions">\n            <button class="delete-btn">Delete</button>\n          </div>\n        </div>\n      </div>\n    '
                      )),
                    (this._listeners.delete = function () {
                      confirm(
                        'Apakah kamu yakin ingin menghapus catatan ini?'
                      ) &&
                        o &&
                        n.dispatchEvent(
                          new CustomEvent('delete', {
                            bubbles: !0,
                            composed: !0,
                            detail: o,
                          })
                        );
                    }),
                    null ===
                      (t = this.shadowRoot.querySelector('.delete-btn')) ||
                      void 0 === t ||
                      t.addEventListener('click', this._listeners.delete);
                },
              },
            ]) && n(c.prototype, s),
            l && n(c, l),
            Object.defineProperty(c, 'prototype', { writable: !1 }),
            c
          );
          var c, s, l;
        })(r(HTMLElement));
        customElements.define('note-item', c);
      },
      540: t => {
        'use strict';
        t.exports = function (t) {
          var n = document.createElement('style');
          return t.setAttributes(n, t.attributes), t.insert(n, t.options), n;
        };
      },
      601: t => {
        'use strict';
        t.exports = function (t) {
          return t[1];
        };
      },
      607: (t, n, e) => {
        'use strict';
        e.d(n, { A: () => u });
        var r = e(601),
          o = e.n(r),
          i = e(314),
          a = e.n(i)()(o());
        a.push([
          t.id,
          '* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n  font-family: "Poppins", sans-serif;\n}\n\nbody {\n  background-color: #e6ecff;\n  color: #1d2b53;\n}\n\n/* Layout utama */\n.container {\n  display: flex;\n  min-height: 100vh;\n  flex-wrap: wrap;\n}\n\n/* Main content area */\n.main-content {\n  flex-grow: 1;\n  padding: 40px 60px;\n  transition: all 0.3s ease-in-out;\n}\n\n/* Notes list section */\n.my-notes h4 {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.2rem;\n}\n\n.notes-list {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));\n  gap: 1rem;\n  margin-top: 1rem;\n  transition: all 0.3s ease-in-out;\n}\n\n/* Individual note styling */\n.note {\n  background: white;\n  border-radius: 12px;\n  padding: 1rem;\n  width: 100px;\n  max-width: 300px;\n  box-shadow: 0 4px 8px rgba(0,0,0,0.1);\n  position: relative;\n  transition: all 0.3s ease-in-out;\n}\n\n.note h5 {\n  margin-bottom: 0.5rem;\n  color: #1d2b53;\n}\n\n.note p {\n  font-size: 0.9rem;\n  color: #333;\n}\n\n.note-footer {\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  color: #777;\n}\n\n.note-actions {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  display: flex;\n  gap: 0.5rem;\n}\n\n.note-actions span {\n  cursor: pointer;\n}\n\nfooter {\n  background-color: #1d2b53;\n  color: beige;\n}\n\nfooter .container {\n  padding-block: 16px;\n}\n/* Footer styling - untuk elemen yang bukan dalam Shadow DOM */\n.main-footer {\n  padding: 8px 16px;\n  text-align: center;\n}\n\n/* Display settings for custom elements */\napp-bar {\n  display: contents;\n}\n\nfooter-bar {\n  footer-bar {\n    width: 100%;\n    display: block;\n    margin-top: 2rem;\n  }\n}\n\n/* Responsiveness */\n@media (max-width: 1024px) {\n  .main-content {\n    padding: 30px 40px;\n  }\n  \n  .note {\n    width: 100%;\n  }\n}\n\n@media (max-width: 768px) {\n  .container {\n    flex-direction: column;\n  }\n  \n  .main-content {\n    padding: 20px;\n  }\n}\n\n@media (max-width: 480px) {\n  .notes-list {\n    grid-template-columns: 1fr;\n    gap: 0.5rem;\n  }\n}',
          '',
        ]);
        const u = a;
      },
      659: t => {
        'use strict';
        var n = {};
        t.exports = function (t, e) {
          var r = (function (t) {
            if (void 0 === n[t]) {
              var e = document.querySelector(t);
              if (
                window.HTMLIFrameElement &&
                e instanceof window.HTMLIFrameElement
              )
                try {
                  e = e.contentDocument.head;
                } catch (t) {
                  e = null;
                }
              n[t] = e;
            }
            return n[t];
          })(t);
          if (!r)
            throw new Error(
              "Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid."
            );
          r.appendChild(e);
        };
      },
      825: t => {
        'use strict';
        t.exports = function (t) {
          if ('undefined' == typeof document)
            return { update: function () {}, remove: function () {} };
          var n = t.insertStyleElement(t);
          return {
            update: function (e) {
              !(function (t, n, e) {
                var r = '';
                e.supports && (r += '@supports ('.concat(e.supports, ') {')),
                  e.media && (r += '@media '.concat(e.media, ' {'));
                var o = void 0 !== e.layer;
                o &&
                  (r += '@layer'.concat(
                    e.layer.length > 0 ? ' '.concat(e.layer) : '',
                    ' {'
                  )),
                  (r += e.css),
                  o && (r += '}'),
                  e.media && (r += '}'),
                  e.supports && (r += '}');
                var i = e.sourceMap;
                i &&
                  'undefined' != typeof btoa &&
                  (r +=
                    '\n/*# sourceMappingURL=data:application/json;base64,'.concat(
                      btoa(unescape(encodeURIComponent(JSON.stringify(i)))),
                      ' */'
                    )),
                  n.styleTagTransform(r, t, n.options);
              })(n, t, e);
            },
            remove: function () {
              !(function (t) {
                if (null === t.parentNode) return !1;
                t.parentNode.removeChild(t);
              })(n);
            },
          };
        };
      },
    },
    n = {};
  function e(r) {
    var o = n[r];
    if (void 0 !== o) return o.exports;
    var i = (n[r] = { id: r, exports: {} });
    return t[r](i, i.exports, e), i.exports;
  }
  (e.n = t => {
    var n = t && t.__esModule ? () => t.default : () => t;
    return e.d(n, { a: n }), n;
  }),
    (e.d = (t, n) => {
      for (var r in n)
        e.o(n, r) &&
          !e.o(t, r) &&
          Object.defineProperty(t, r, { enumerable: !0, get: n[r] });
    }),
    (e.o = (t, n) => Object.prototype.hasOwnProperty.call(t, n)),
    (e.nc = void 0),
    (() => {
      'use strict';
      var t = e(72),
        n = e.n(t),
        r = e(825),
        o = e.n(r),
        i = e(659),
        a = e.n(i),
        u = e(56),
        c = e.n(u),
        s = e(540),
        l = e.n(s),
        f = e(113),
        p = e.n(f),
        d = e(607),
        h = {};
      function y(t) {
        return (
          (y =
            'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
              ? function (t) {
                  return typeof t;
                }
              : function (t) {
                  return t &&
                    'function' == typeof Symbol &&
                    t.constructor === Symbol &&
                    t !== Symbol.prototype
                    ? 'symbol'
                    : typeof t;
                }),
          y(t)
        );
      }
      function v() {
        v = function () {
          return n;
        };
        var t,
          n = {},
          e = Object.prototype,
          r = e.hasOwnProperty,
          o = 'function' == typeof Symbol ? Symbol : {},
          i = o.iterator || '@@iterator',
          a = o.asyncIterator || '@@asyncIterator',
          u = o.toStringTag || '@@toStringTag';
        function c(t, n, e, r) {
          return Object.defineProperty(t, n, {
            value: e,
            enumerable: !r,
            configurable: !r,
            writable: !r,
          });
        }
        try {
          c({}, '');
        } catch (t) {
          c = function (t, n, e) {
            return (t[n] = e);
          };
        }
        function s(n, e, r, o) {
          var i = e && e.prototype instanceof p ? e : p,
            a = Object.create(i.prototype);
          return (
            c(
              a,
              '_invoke',
              (function (n, e, r) {
                var o = 1;
                return function (i, a) {
                  if (3 === o) throw Error('Generator is already running');
                  if (4 === o) {
                    if ('throw' === i) throw a;
                    return { value: t, done: !0 };
                  }
                  for (r.method = i, r.arg = a; ; ) {
                    var u = r.delegate;
                    if (u) {
                      var c = O(u, r);
                      if (c) {
                        if (c === f) continue;
                        return c;
                      }
                    }
                    if ('next' === r.method) r.sent = r._sent = r.arg;
                    else if ('throw' === r.method) {
                      if (1 === o) throw ((o = 4), r.arg);
                      r.dispatchException(r.arg);
                    } else 'return' === r.method && r.abrupt('return', r.arg);
                    o = 3;
                    var s = l(n, e, r);
                    if ('normal' === s.type) {
                      if (((o = r.done ? 4 : 2), s.arg === f)) continue;
                      return { value: s.arg, done: r.done };
                    }
                    'throw' === s.type &&
                      ((o = 4), (r.method = 'throw'), (r.arg = s.arg));
                  }
                };
              })(n, r, new _(o || [])),
              !0
            ),
            a
          );
        }
        function l(t, n, e) {
          try {
            return { type: 'normal', arg: t.call(n, e) };
          } catch (t) {
            return { type: 'throw', arg: t };
          }
        }
        n.wrap = s;
        var f = {};
        function p() {}
        function d() {}
        function h() {}
        var b = {};
        c(b, i, function () {
          return this;
        });
        var m = Object.getPrototypeOf,
          g = m && m(m(k([])));
        g && g !== e && r.call(g, i) && (b = g);
        var w = (h.prototype = p.prototype = Object.create(b));
        function x(t) {
          ['next', 'throw', 'return'].forEach(function (n) {
            c(t, n, function (t) {
              return this._invoke(n, t);
            });
          });
        }
        function E(t, n) {
          function e(o, i, a, u) {
            var c = l(t[o], t, i);
            if ('throw' !== c.type) {
              var s = c.arg,
                f = s.value;
              return f && 'object' == y(f) && r.call(f, '__await')
                ? n.resolve(f.__await).then(
                    function (t) {
                      e('next', t, a, u);
                    },
                    function (t) {
                      e('throw', t, a, u);
                    }
                  )
                : n.resolve(f).then(
                    function (t) {
                      (s.value = t), a(s);
                    },
                    function (t) {
                      return e('throw', t, a, u);
                    }
                  );
            }
            u(c.arg);
          }
          var o;
          c(
            this,
            '_invoke',
            function (t, r) {
              function i() {
                return new n(function (n, o) {
                  e(t, r, n, o);
                });
              }
              return (o = o ? o.then(i, i) : i());
            },
            !0
          );
        }
        function O(n, e) {
          var r = e.method,
            o = n.i[r];
          if (o === t)
            return (
              (e.delegate = null),
              ('throw' === r &&
                n.i.return &&
                ((e.method = 'return'),
                (e.arg = t),
                O(n, e),
                'throw' === e.method)) ||
                ('return' !== r &&
                  ((e.method = 'throw'),
                  (e.arg = new TypeError(
                    "The iterator does not provide a '" + r + "' method"
                  )))),
              f
            );
          var i = l(o, n.i, e.arg);
          if ('throw' === i.type)
            return (
              (e.method = 'throw'), (e.arg = i.arg), (e.delegate = null), f
            );
          var a = i.arg;
          return a
            ? a.done
              ? ((e[n.r] = a.value),
                (e.next = n.n),
                'return' !== e.method && ((e.method = 'next'), (e.arg = t)),
                (e.delegate = null),
                f)
              : a
            : ((e.method = 'throw'),
              (e.arg = new TypeError('iterator result is not an object')),
              (e.delegate = null),
              f);
        }
        function S(t) {
          this.tryEntries.push(t);
        }
        function j(n) {
          var e = n[4] || {};
          (e.type = 'normal'), (e.arg = t), (n[4] = e);
        }
        function _(t) {
          (this.tryEntries = [[-1]]), t.forEach(S, this), this.reset(!0);
        }
        function k(n) {
          if (null != n) {
            var e = n[i];
            if (e) return e.call(n);
            if ('function' == typeof n.next) return n;
            if (!isNaN(n.length)) {
              var o = -1,
                a = function e() {
                  for (; ++o < n.length; )
                    if (r.call(n, o)) return (e.value = n[o]), (e.done = !1), e;
                  return (e.value = t), (e.done = !0), e;
                };
              return (a.next = a);
            }
          }
          throw new TypeError(y(n) + ' is not iterable');
        }
        return (
          (d.prototype = h),
          c(w, 'constructor', h),
          c(h, 'constructor', d),
          (d.displayName = c(h, u, 'GeneratorFunction')),
          (n.isGeneratorFunction = function (t) {
            var n = 'function' == typeof t && t.constructor;
            return (
              !!n &&
              (n === d || 'GeneratorFunction' === (n.displayName || n.name))
            );
          }),
          (n.mark = function (t) {
            return (
              Object.setPrototypeOf
                ? Object.setPrototypeOf(t, h)
                : ((t.__proto__ = h), c(t, u, 'GeneratorFunction')),
              (t.prototype = Object.create(w)),
              t
            );
          }),
          (n.awrap = function (t) {
            return { __await: t };
          }),
          x(E.prototype),
          c(E.prototype, a, function () {
            return this;
          }),
          (n.AsyncIterator = E),
          (n.async = function (t, e, r, o, i) {
            void 0 === i && (i = Promise);
            var a = new E(s(t, e, r, o), i);
            return n.isGeneratorFunction(e)
              ? a
              : a.next().then(function (t) {
                  return t.done ? t.value : a.next();
                });
          }),
          x(w),
          c(w, u, 'Generator'),
          c(w, i, function () {
            return this;
          }),
          c(w, 'toString', function () {
            return '[object Generator]';
          }),
          (n.keys = function (t) {
            var n = Object(t),
              e = [];
            for (var r in n) e.unshift(r);
            return function t() {
              for (; e.length; )
                if ((r = e.pop()) in n) return (t.value = r), (t.done = !1), t;
              return (t.done = !0), t;
            };
          }),
          (n.values = k),
          (_.prototype = {
            constructor: _,
            reset: function (n) {
              if (
                ((this.prev = this.next = 0),
                (this.sent = this._sent = t),
                (this.done = !1),
                (this.delegate = null),
                (this.method = 'next'),
                (this.arg = t),
                this.tryEntries.forEach(j),
                !n)
              )
                for (var e in this)
                  't' === e.charAt(0) &&
                    r.call(this, e) &&
                    !isNaN(+e.slice(1)) &&
                    (this[e] = t);
            },
            stop: function () {
              this.done = !0;
              var t = this.tryEntries[0][4];
              if ('throw' === t.type) throw t.arg;
              return this.rval;
            },
            dispatchException: function (n) {
              if (this.done) throw n;
              var e = this;
              function r(t) {
                (a.type = 'throw'), (a.arg = n), (e.next = t);
              }
              for (var o = e.tryEntries.length - 1; o >= 0; --o) {
                var i = this.tryEntries[o],
                  a = i[4],
                  u = this.prev,
                  c = i[1],
                  s = i[2];
                if (-1 === i[0]) return r('end'), !1;
                if (!c && !s)
                  throw Error('try statement without catch or finally');
                if (null != i[0] && i[0] <= u) {
                  if (u < c)
                    return (this.method = 'next'), (this.arg = t), r(c), !0;
                  if (u < s) return r(s), !1;
                }
              }
            },
            abrupt: function (t, n) {
              for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                var r = this.tryEntries[e];
                if (r[0] > -1 && r[0] <= this.prev && this.prev < r[2]) {
                  var o = r;
                  break;
                }
              }
              o &&
                ('break' === t || 'continue' === t) &&
                o[0] <= n &&
                n <= o[2] &&
                (o = null);
              var i = o ? o[4] : {};
              return (
                (i.type = t),
                (i.arg = n),
                o
                  ? ((this.method = 'next'), (this.next = o[2]), f)
                  : this.complete(i)
              );
            },
            complete: function (t, n) {
              if ('throw' === t.type) throw t.arg;
              return (
                'break' === t.type || 'continue' === t.type
                  ? (this.next = t.arg)
                  : 'return' === t.type
                    ? ((this.rval = this.arg = t.arg),
                      (this.method = 'return'),
                      (this.next = 'end'))
                    : 'normal' === t.type && n && (this.next = n),
                f
              );
            },
            finish: function (t) {
              for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var e = this.tryEntries[n];
                if (e[2] === t) return this.complete(e[4], e[3]), j(e), f;
              }
            },
            catch: function (t) {
              for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var e = this.tryEntries[n];
                if (e[0] === t) {
                  var r = e[4];
                  if ('throw' === r.type) {
                    var o = r.arg;
                    j(e);
                  }
                  return o;
                }
              }
              throw Error('illegal catch attempt');
            },
            delegateYield: function (n, e, r) {
              return (
                (this.delegate = { i: k(n), r: e, n: r }),
                'next' === this.method && (this.arg = t),
                f
              );
            },
          }),
          n
        );
      }
      function b(t, n, e, r, o, i, a) {
        try {
          var u = t[i](a),
            c = u.value;
        } catch (t) {
          return void e(t);
        }
        u.done ? n(c) : Promise.resolve(c).then(r, o);
      }
      function m(t) {
        return function () {
          var n = this,
            e = arguments;
          return new Promise(function (r, o) {
            var i = t.apply(n, e);
            function a(t) {
              b(i, r, o, a, u, 'next', t);
            }
            function u(t) {
              b(i, r, o, a, u, 'throw', t);
            }
            a(void 0);
          });
        };
      }
      (h.styleTagTransform = p()),
        (h.setAttributes = c()),
        (h.insert = a().bind(null, 'head')),
        (h.domAPI = o()),
        (h.insertStyleElement = l()),
        n()(d.A, h),
        d.A && d.A.locals && d.A.locals,
        e(7),
        e(47),
        e(408),
        e(97),
        e(192);
      var g = 'https://notes-api.dicoding.dev/v2';
      function w() {
        return x.apply(this, arguments);
      }
      function x() {
        return (x = m(
          v().mark(function t() {
            var n, e;
            return v().wrap(
              function (t) {
                for (;;)
                  switch ((t.prev = t.next)) {
                    case 0:
                      return (
                        (t.prev = 0),
                        (t.next = 3),
                        fetch(''.concat(g, '/notes'))
                      );
                    case 3:
                      return (n = t.sent), (t.next = 6), n.json();
                    case 6:
                      return (
                        (e = t.sent),
                        t.abrupt(
                          'return',
                          e.data.filter(function (t) {
                            return !t.archived;
                          })
                        )
                      );
                    case 10:
                      return (
                        (t.prev = 10),
                        (t.t0 = t.catch(0)),
                        console.error('Gagal mengambil catatan:', t.t0),
                        t.abrupt('return', [])
                      );
                    case 14:
                    case 'end':
                      return t.stop();
                  }
              },
              t,
              null,
              [[0, 10]]
            );
          })
        )).apply(this, arguments);
      }
      function E(t) {
        return O.apply(this, arguments);
      }
      function O() {
        return (O = m(
          v().mark(function t(n) {
            var e, r, o, i;
            return v().wrap(
              function (t) {
                for (;;)
                  switch ((t.prev = t.next)) {
                    case 0:
                      return (
                        (e = n.title),
                        (r = n.body),
                        (t.prev = 1),
                        (t.next = 4),
                        fetch(''.concat(g, '/notes'), {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ title: e, body: r }),
                        })
                      );
                    case 4:
                      return (o = t.sent), (t.next = 7), o.json();
                    case 7:
                      return (i = t.sent), t.abrupt('return', i.data);
                    case 11:
                      (t.prev = 11),
                        (t.t0 = t.catch(1)),
                        console.error('Gagal menambahkan catatan:', t.t0);
                    case 14:
                    case 'end':
                      return t.stop();
                  }
              },
              t,
              null,
              [[1, 11]]
            );
          })
        )).apply(this, arguments);
      }
      function S(t) {
        return j.apply(this, arguments);
      }
      function j() {
        return (j = m(
          v().mark(function t(n) {
            var e, r;
            return v().wrap(
              function (t) {
                for (;;)
                  switch ((t.prev = t.next)) {
                    case 0:
                      return (
                        (t.prev = 0),
                        (t.next = 3),
                        fetch(''.concat(g, '/notes/').concat(n), {
                          method: 'DELETE',
                        })
                      );
                    case 3:
                      return (e = t.sent), (t.next = 6), e.json();
                    case 6:
                      return (r = t.sent), t.abrupt('return', r.message);
                    case 10:
                      (t.prev = 10),
                        (t.t0 = t.catch(0)),
                        console.error('Gagal menghapus catatan:', t.t0);
                    case 13:
                    case 'end':
                      return t.stop();
                  }
              },
              t,
              null,
              [[0, 10]]
            );
          })
        )).apply(this, arguments);
      }
      function _(t) {
        return (
          (_ =
            'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
              ? function (t) {
                  return typeof t;
                }
              : function (t) {
                  return t &&
                    'function' == typeof Symbol &&
                    t.constructor === Symbol &&
                    t !== Symbol.prototype
                    ? 'symbol'
                    : typeof t;
                }),
          _(t)
        );
      }
      function k() {
        k = function () {
          return n;
        };
        var t,
          n = {},
          e = Object.prototype,
          r = e.hasOwnProperty,
          o = 'function' == typeof Symbol ? Symbol : {},
          i = o.iterator || '@@iterator',
          a = o.asyncIterator || '@@asyncIterator',
          u = o.toStringTag || '@@toStringTag';
        function c(t, n, e, r) {
          return Object.defineProperty(t, n, {
            value: e,
            enumerable: !r,
            configurable: !r,
            writable: !r,
          });
        }
        try {
          c({}, '');
        } catch (t) {
          c = function (t, n, e) {
            return (t[n] = e);
          };
        }
        function s(n, e, r, o) {
          var i = e && e.prototype instanceof p ? e : p,
            a = Object.create(i.prototype);
          return (
            c(
              a,
              '_invoke',
              (function (n, e, r) {
                var o = 1;
                return function (i, a) {
                  if (3 === o) throw Error('Generator is already running');
                  if (4 === o) {
                    if ('throw' === i) throw a;
                    return { value: t, done: !0 };
                  }
                  for (r.method = i, r.arg = a; ; ) {
                    var u = r.delegate;
                    if (u) {
                      var c = x(u, r);
                      if (c) {
                        if (c === f) continue;
                        return c;
                      }
                    }
                    if ('next' === r.method) r.sent = r._sent = r.arg;
                    else if ('throw' === r.method) {
                      if (1 === o) throw ((o = 4), r.arg);
                      r.dispatchException(r.arg);
                    } else 'return' === r.method && r.abrupt('return', r.arg);
                    o = 3;
                    var s = l(n, e, r);
                    if ('normal' === s.type) {
                      if (((o = r.done ? 4 : 2), s.arg === f)) continue;
                      return { value: s.arg, done: r.done };
                    }
                    'throw' === s.type &&
                      ((o = 4), (r.method = 'throw'), (r.arg = s.arg));
                  }
                };
              })(n, r, new S(o || [])),
              !0
            ),
            a
          );
        }
        function l(t, n, e) {
          try {
            return { type: 'normal', arg: t.call(n, e) };
          } catch (t) {
            return { type: 'throw', arg: t };
          }
        }
        n.wrap = s;
        var f = {};
        function p() {}
        function d() {}
        function h() {}
        var y = {};
        c(y, i, function () {
          return this;
        });
        var v = Object.getPrototypeOf,
          b = v && v(v(j([])));
        b && b !== e && r.call(b, i) && (y = b);
        var m = (h.prototype = p.prototype = Object.create(y));
        function g(t) {
          ['next', 'throw', 'return'].forEach(function (n) {
            c(t, n, function (t) {
              return this._invoke(n, t);
            });
          });
        }
        function w(t, n) {
          function e(o, i, a, u) {
            var c = l(t[o], t, i);
            if ('throw' !== c.type) {
              var s = c.arg,
                f = s.value;
              return f && 'object' == _(f) && r.call(f, '__await')
                ? n.resolve(f.__await).then(
                    function (t) {
                      e('next', t, a, u);
                    },
                    function (t) {
                      e('throw', t, a, u);
                    }
                  )
                : n.resolve(f).then(
                    function (t) {
                      (s.value = t), a(s);
                    },
                    function (t) {
                      return e('throw', t, a, u);
                    }
                  );
            }
            u(c.arg);
          }
          var o;
          c(
            this,
            '_invoke',
            function (t, r) {
              function i() {
                return new n(function (n, o) {
                  e(t, r, n, o);
                });
              }
              return (o = o ? o.then(i, i) : i());
            },
            !0
          );
        }
        function x(n, e) {
          var r = e.method,
            o = n.i[r];
          if (o === t)
            return (
              (e.delegate = null),
              ('throw' === r &&
                n.i.return &&
                ((e.method = 'return'),
                (e.arg = t),
                x(n, e),
                'throw' === e.method)) ||
                ('return' !== r &&
                  ((e.method = 'throw'),
                  (e.arg = new TypeError(
                    "The iterator does not provide a '" + r + "' method"
                  )))),
              f
            );
          var i = l(o, n.i, e.arg);
          if ('throw' === i.type)
            return (
              (e.method = 'throw'), (e.arg = i.arg), (e.delegate = null), f
            );
          var a = i.arg;
          return a
            ? a.done
              ? ((e[n.r] = a.value),
                (e.next = n.n),
                'return' !== e.method && ((e.method = 'next'), (e.arg = t)),
                (e.delegate = null),
                f)
              : a
            : ((e.method = 'throw'),
              (e.arg = new TypeError('iterator result is not an object')),
              (e.delegate = null),
              f);
        }
        function E(t) {
          this.tryEntries.push(t);
        }
        function O(n) {
          var e = n[4] || {};
          (e.type = 'normal'), (e.arg = t), (n[4] = e);
        }
        function S(t) {
          (this.tryEntries = [[-1]]), t.forEach(E, this), this.reset(!0);
        }
        function j(n) {
          if (null != n) {
            var e = n[i];
            if (e) return e.call(n);
            if ('function' == typeof n.next) return n;
            if (!isNaN(n.length)) {
              var o = -1,
                a = function e() {
                  for (; ++o < n.length; )
                    if (r.call(n, o)) return (e.value = n[o]), (e.done = !1), e;
                  return (e.value = t), (e.done = !0), e;
                };
              return (a.next = a);
            }
          }
          throw new TypeError(_(n) + ' is not iterable');
        }
        return (
          (d.prototype = h),
          c(m, 'constructor', h),
          c(h, 'constructor', d),
          (d.displayName = c(h, u, 'GeneratorFunction')),
          (n.isGeneratorFunction = function (t) {
            var n = 'function' == typeof t && t.constructor;
            return (
              !!n &&
              (n === d || 'GeneratorFunction' === (n.displayName || n.name))
            );
          }),
          (n.mark = function (t) {
            return (
              Object.setPrototypeOf
                ? Object.setPrototypeOf(t, h)
                : ((t.__proto__ = h), c(t, u, 'GeneratorFunction')),
              (t.prototype = Object.create(m)),
              t
            );
          }),
          (n.awrap = function (t) {
            return { __await: t };
          }),
          g(w.prototype),
          c(w.prototype, a, function () {
            return this;
          }),
          (n.AsyncIterator = w),
          (n.async = function (t, e, r, o, i) {
            void 0 === i && (i = Promise);
            var a = new w(s(t, e, r, o), i);
            return n.isGeneratorFunction(e)
              ? a
              : a.next().then(function (t) {
                  return t.done ? t.value : a.next();
                });
          }),
          g(m),
          c(m, u, 'Generator'),
          c(m, i, function () {
            return this;
          }),
          c(m, 'toString', function () {
            return '[object Generator]';
          }),
          (n.keys = function (t) {
            var n = Object(t),
              e = [];
            for (var r in n) e.unshift(r);
            return function t() {
              for (; e.length; )
                if ((r = e.pop()) in n) return (t.value = r), (t.done = !1), t;
              return (t.done = !0), t;
            };
          }),
          (n.values = j),
          (S.prototype = {
            constructor: S,
            reset: function (n) {
              if (
                ((this.prev = this.next = 0),
                (this.sent = this._sent = t),
                (this.done = !1),
                (this.delegate = null),
                (this.method = 'next'),
                (this.arg = t),
                this.tryEntries.forEach(O),
                !n)
              )
                for (var e in this)
                  't' === e.charAt(0) &&
                    r.call(this, e) &&
                    !isNaN(+e.slice(1)) &&
                    (this[e] = t);
            },
            stop: function () {
              this.done = !0;
              var t = this.tryEntries[0][4];
              if ('throw' === t.type) throw t.arg;
              return this.rval;
            },
            dispatchException: function (n) {
              if (this.done) throw n;
              var e = this;
              function r(t) {
                (a.type = 'throw'), (a.arg = n), (e.next = t);
              }
              for (var o = e.tryEntries.length - 1; o >= 0; --o) {
                var i = this.tryEntries[o],
                  a = i[4],
                  u = this.prev,
                  c = i[1],
                  s = i[2];
                if (-1 === i[0]) return r('end'), !1;
                if (!c && !s)
                  throw Error('try statement without catch or finally');
                if (null != i[0] && i[0] <= u) {
                  if (u < c)
                    return (this.method = 'next'), (this.arg = t), r(c), !0;
                  if (u < s) return r(s), !1;
                }
              }
            },
            abrupt: function (t, n) {
              for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                var r = this.tryEntries[e];
                if (r[0] > -1 && r[0] <= this.prev && this.prev < r[2]) {
                  var o = r;
                  break;
                }
              }
              o &&
                ('break' === t || 'continue' === t) &&
                o[0] <= n &&
                n <= o[2] &&
                (o = null);
              var i = o ? o[4] : {};
              return (
                (i.type = t),
                (i.arg = n),
                o
                  ? ((this.method = 'next'), (this.next = o[2]), f)
                  : this.complete(i)
              );
            },
            complete: function (t, n) {
              if ('throw' === t.type) throw t.arg;
              return (
                'break' === t.type || 'continue' === t.type
                  ? (this.next = t.arg)
                  : 'return' === t.type
                    ? ((this.rval = this.arg = t.arg),
                      (this.method = 'return'),
                      (this.next = 'end'))
                    : 'normal' === t.type && n && (this.next = n),
                f
              );
            },
            finish: function (t) {
              for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var e = this.tryEntries[n];
                if (e[2] === t) return this.complete(e[4], e[3]), O(e), f;
              }
            },
            catch: function (t) {
              for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var e = this.tryEntries[n];
                if (e[0] === t) {
                  var r = e[4];
                  if ('throw' === r.type) {
                    var o = r.arg;
                    O(e);
                  }
                  return o;
                }
              }
              throw Error('illegal catch attempt');
            },
            delegateYield: function (n, e, r) {
              return (
                (this.delegate = { i: j(n), r: e, n: r }),
                'next' === this.method && (this.arg = t),
                f
              );
            },
          }),
          n
        );
      }
      function P(t, n, e, r, o, i, a) {
        try {
          var u = t[i](a),
            c = u.value;
        } catch (t) {
          return void e(t);
        }
        u.done ? n(c) : Promise.resolve(c).then(r, o);
      }
      function T(t) {
        return function () {
          var n = this,
            e = arguments;
          return new Promise(function (r, o) {
            var i = t.apply(n, e);
            function a(t) {
              P(i, r, o, a, u, 'next', t);
            }
            function u(t) {
              P(i, r, o, a, u, 'throw', t);
            }
            a(void 0);
          });
        };
      }
      document.addEventListener('DOMContentLoaded', function () {
        var t = document.getElementById('notes-list'),
          n = document.getElementById('loading-spinner');
        function e() {
          return r.apply(this, arguments);
        }
        function r() {
          return (
            (r = T(
              k().mark(function r() {
                var o;
                return k().wrap(
                  function (r) {
                    for (;;)
                      switch ((r.prev = r.next)) {
                        case 0:
                          return (
                            n.show(),
                            (t.innerHTML = ''),
                            (r.prev = 2),
                            (r.next = 5),
                            w()
                          );
                        case 5:
                          (o = r.sent),
                            (t.innerHTML = ''),
                            o.forEach(function (r) {
                              var o = document.createElement('note-item');
                              o.setAttribute('title', r.title),
                                o.setAttribute('body', r.body),
                                o.setAttribute('createdat', r.createdAt),
                                o.setAttribute('note-id', r.id),
                                o.addEventListener(
                                  'delete',
                                  (function () {
                                    var t = T(
                                      k().mark(function t(r) {
                                        return k().wrap(function (t) {
                                          for (;;)
                                            switch ((t.prev = t.next)) {
                                              case 0:
                                                return (
                                                  n.show(),
                                                  (t.next = 3),
                                                  S(r.detail)
                                                );
                                              case 3:
                                                e(), n.hide();
                                              case 5:
                                              case 'end':
                                                return t.stop();
                                            }
                                        }, t);
                                      })
                                    );
                                    return function (n) {
                                      return t.apply(this, arguments);
                                    };
                                  })()
                                ),
                                t.appendChild(o);
                            }),
                            (r.next = 14);
                          break;
                        case 10:
                          (r.prev = 10),
                            (r.t0 = r.catch(2)),
                            (t.innerHTML = '<p>Gagal memuat catatan.</p>'),
                            console.error('Render error:', r.t0);
                        case 14:
                          return (r.prev = 14), n.hide(), r.finish(14);
                        case 17:
                        case 'end':
                          return r.stop();
                      }
                  },
                  r,
                  null,
                  [[2, 10, 14, 17]]
                );
              })
            )),
            r.apply(this, arguments)
          );
        }
        document.addEventListener(
          'add-note',
          (function () {
            var t = T(
              k().mark(function t(r) {
                var o, i, a;
                return k().wrap(
                  function (t) {
                    for (;;)
                      switch ((t.prev = t.next)) {
                        case 0:
                          return (
                            (o = r.detail),
                            (i = o.title),
                            (a = o.body),
                            n.show(),
                            (t.prev = 2),
                            (t.next = 5),
                            E({ title: i, body: a })
                          );
                        case 5:
                          if (t.sent) {
                            t.next = 9;
                            break;
                          }
                          return (
                            alert('Gagal menambahkan catatan!'),
                            t.abrupt('return')
                          );
                        case 9:
                          return (t.next = 11), e();
                        case 11:
                          document.dispatchEvent(
                            new CustomEvent('reset-note-form')
                          ),
                            (t.next = 18);
                          break;
                        case 14:
                          (t.prev = 14),
                            (t.t0 = t.catch(2)),
                            console.error('Gagal menambahkan catatan:', t.t0),
                            alert(
                              'Terjadi kesalahan saat menambahkan catatan.'
                            );
                        case 18:
                          return (t.prev = 18), n.hide(), t.finish(18);
                        case 21:
                        case 'end':
                          return t.stop();
                      }
                  },
                  t,
                  null,
                  [[2, 14, 18, 21]]
                );
              })
            );
            return function (n) {
              return t.apply(this, arguments);
            };
          })()
        ),
          e();
      });
    })();
})();
