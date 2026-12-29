window.__ModuleLoader__.load({
  id: "dsh-skyterm",
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/@xterm/xterm/lib/xterm.js
var require_xterm = __commonJS({
  "node_modules/@xterm/xterm/lib/xterm.js"(exports, module2) {
    !(function(e, t) {
      if ("object" == typeof exports && "object" == typeof module2) module2.exports = t();
      else if ("function" == typeof define && define.amd) define([], t);
      else {
        var i = t();
        for (var s in i) ("object" == typeof exports ? exports : e)[s] = i[s];
      }
    })(globalThis, (() => (() => {
      "use strict";
      var e = { 4567: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.AccessibilityManager = void 0;
        const n = i2(9042), o = i2(9924), a = i2(844), h = i2(4725), c = i2(2585), l = i2(3656);
        let d = t2.AccessibilityManager = class extends a.Disposable {
          constructor(e3, t3, i3, s3) {
            super(), this._terminal = e3, this._coreBrowserService = i3, this._renderService = s3, this._rowColumns = /* @__PURE__ */ new WeakMap(), this._liveRegionLineCount = 0, this._charsToConsume = [], this._charsToAnnounce = "", this._accessibilityContainer = this._coreBrowserService.mainDocument.createElement("div"), this._accessibilityContainer.classList.add("xterm-accessibility"), this._rowContainer = this._coreBrowserService.mainDocument.createElement("div"), this._rowContainer.setAttribute("role", "list"), this._rowContainer.classList.add("xterm-accessibility-tree"), this._rowElements = [];
            for (let e4 = 0; e4 < this._terminal.rows; e4++) this._rowElements[e4] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[e4]);
            if (this._topBoundaryFocusListener = (e4) => this._handleBoundaryFocus(e4, 0), this._bottomBoundaryFocusListener = (e4) => this._handleBoundaryFocus(e4, 1), this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._refreshRowsDimensions(), this._accessibilityContainer.appendChild(this._rowContainer), this._liveRegion = this._coreBrowserService.mainDocument.createElement("div"), this._liveRegion.classList.add("live-region"), this._liveRegion.setAttribute("aria-live", "assertive"), this._accessibilityContainer.appendChild(this._liveRegion), this._liveRegionDebouncer = this.register(new o.TimeBasedDebouncer(this._renderRows.bind(this))), !this._terminal.element) throw new Error("Cannot enable accessibility before Terminal.open");
            this._terminal.element.insertAdjacentElement("afterbegin", this._accessibilityContainer), this.register(this._terminal.onResize(((e4) => this._handleResize(e4.rows)))), this.register(this._terminal.onRender(((e4) => this._refreshRows(e4.start, e4.end)))), this.register(this._terminal.onScroll((() => this._refreshRows()))), this.register(this._terminal.onA11yChar(((e4) => this._handleChar(e4)))), this.register(this._terminal.onLineFeed((() => this._handleChar("\n")))), this.register(this._terminal.onA11yTab(((e4) => this._handleTab(e4)))), this.register(this._terminal.onKey(((e4) => this._handleKey(e4.key)))), this.register(this._terminal.onBlur((() => this._clearLiveRegion()))), this.register(this._renderService.onDimensionsChange((() => this._refreshRowsDimensions()))), this.register((0, l.addDisposableDomListener)(document, "selectionchange", (() => this._handleSelectionChange()))), this.register(this._coreBrowserService.onDprChange((() => this._refreshRowsDimensions()))), this._refreshRows(), this.register((0, a.toDisposable)((() => {
              this._accessibilityContainer.remove(), this._rowElements.length = 0;
            })));
          }
          _handleTab(e3) {
            for (let t3 = 0; t3 < e3; t3++) this._handleChar(" ");
          }
          _handleChar(e3) {
            this._liveRegionLineCount < 21 && (this._charsToConsume.length > 0 ? this._charsToConsume.shift() !== e3 && (this._charsToAnnounce += e3) : this._charsToAnnounce += e3, "\n" === e3 && (this._liveRegionLineCount++, 21 === this._liveRegionLineCount && (this._liveRegion.textContent += n.tooMuchOutput)));
          }
          _clearLiveRegion() {
            this._liveRegion.textContent = "", this._liveRegionLineCount = 0;
          }
          _handleKey(e3) {
            this._clearLiveRegion(), /\p{Control}/u.test(e3) || this._charsToConsume.push(e3);
          }
          _refreshRows(e3, t3) {
            this._liveRegionDebouncer.refresh(e3, t3, this._terminal.rows);
          }
          _renderRows(e3, t3) {
            const i3 = this._terminal.buffer, s3 = i3.lines.length.toString();
            for (let r2 = e3; r2 <= t3; r2++) {
              const e4 = i3.lines.get(i3.ydisp + r2), t4 = [], n2 = e4?.translateToString(true, void 0, void 0, t4) || "", o2 = (i3.ydisp + r2 + 1).toString(), a2 = this._rowElements[r2];
              a2 && (0 === n2.length ? (a2.innerText = "\xA0", this._rowColumns.set(a2, [0, 1])) : (a2.textContent = n2, this._rowColumns.set(a2, t4)), a2.setAttribute("aria-posinset", o2), a2.setAttribute("aria-setsize", s3));
            }
            this._announceCharacters();
          }
          _announceCharacters() {
            0 !== this._charsToAnnounce.length && (this._liveRegion.textContent += this._charsToAnnounce, this._charsToAnnounce = "");
          }
          _handleBoundaryFocus(e3, t3) {
            const i3 = e3.target, s3 = this._rowElements[0 === t3 ? 1 : this._rowElements.length - 2];
            if (i3.getAttribute("aria-posinset") === (0 === t3 ? "1" : `${this._terminal.buffer.lines.length}`)) return;
            if (e3.relatedTarget !== s3) return;
            let r2, n2;
            if (0 === t3 ? (r2 = i3, n2 = this._rowElements.pop(), this._rowContainer.removeChild(n2)) : (r2 = this._rowElements.shift(), n2 = i3, this._rowContainer.removeChild(r2)), r2.removeEventListener("focus", this._topBoundaryFocusListener), n2.removeEventListener("focus", this._bottomBoundaryFocusListener), 0 === t3) {
              const e4 = this._createAccessibilityTreeNode();
              this._rowElements.unshift(e4), this._rowContainer.insertAdjacentElement("afterbegin", e4);
            } else {
              const e4 = this._createAccessibilityTreeNode();
              this._rowElements.push(e4), this._rowContainer.appendChild(e4);
            }
            this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._terminal.scrollLines(0 === t3 ? -1 : 1), this._rowElements[0 === t3 ? 1 : this._rowElements.length - 2].focus(), e3.preventDefault(), e3.stopImmediatePropagation();
          }
          _handleSelectionChange() {
            if (0 === this._rowElements.length) return;
            const e3 = document.getSelection();
            if (!e3) return;
            if (e3.isCollapsed) return void (this._rowContainer.contains(e3.anchorNode) && this._terminal.clearSelection());
            if (!e3.anchorNode || !e3.focusNode) return void console.error("anchorNode and/or focusNode are null");
            let t3 = { node: e3.anchorNode, offset: e3.anchorOffset }, i3 = { node: e3.focusNode, offset: e3.focusOffset };
            if ((t3.node.compareDocumentPosition(i3.node) & Node.DOCUMENT_POSITION_PRECEDING || t3.node === i3.node && t3.offset > i3.offset) && ([t3, i3] = [i3, t3]), t3.node.compareDocumentPosition(this._rowElements[0]) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_FOLLOWING) && (t3 = { node: this._rowElements[0].childNodes[0], offset: 0 }), !this._rowContainer.contains(t3.node)) return;
            const s3 = this._rowElements.slice(-1)[0];
            if (i3.node.compareDocumentPosition(s3) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_PRECEDING) && (i3 = { node: s3, offset: s3.textContent?.length ?? 0 }), !this._rowContainer.contains(i3.node)) return;
            const r2 = ({ node: e4, offset: t4 }) => {
              const i4 = e4 instanceof Text ? e4.parentNode : e4;
              let s4 = parseInt(i4?.getAttribute("aria-posinset"), 10) - 1;
              if (isNaN(s4)) return console.warn("row is invalid. Race condition?"), null;
              const r3 = this._rowColumns.get(i4);
              if (!r3) return console.warn("columns is null. Race condition?"), null;
              let n3 = t4 < r3.length ? r3[t4] : r3.slice(-1)[0] + 1;
              return n3 >= this._terminal.cols && (++s4, n3 = 0), { row: s4, column: n3 };
            }, n2 = r2(t3), o2 = r2(i3);
            if (n2 && o2) {
              if (n2.row > o2.row || n2.row === o2.row && n2.column >= o2.column) throw new Error("invalid range");
              this._terminal.select(n2.column, n2.row, (o2.row - n2.row) * this._terminal.cols - n2.column + o2.column);
            }
          }
          _handleResize(e3) {
            this._rowElements[this._rowElements.length - 1].removeEventListener("focus", this._bottomBoundaryFocusListener);
            for (let e4 = this._rowContainer.children.length; e4 < this._terminal.rows; e4++) this._rowElements[e4] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[e4]);
            for (; this._rowElements.length > e3; ) this._rowContainer.removeChild(this._rowElements.pop());
            this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._refreshRowsDimensions();
          }
          _createAccessibilityTreeNode() {
            const e3 = this._coreBrowserService.mainDocument.createElement("div");
            return e3.setAttribute("role", "listitem"), e3.tabIndex = -1, this._refreshRowDimensions(e3), e3;
          }
          _refreshRowsDimensions() {
            if (this._renderService.dimensions.css.cell.height) {
              this._accessibilityContainer.style.width = `${this._renderService.dimensions.css.canvas.width}px`, this._rowElements.length !== this._terminal.rows && this._handleResize(this._terminal.rows);
              for (let e3 = 0; e3 < this._terminal.rows; e3++) this._refreshRowDimensions(this._rowElements[e3]);
            }
          }
          _refreshRowDimensions(e3) {
            e3.style.height = `${this._renderService.dimensions.css.cell.height}px`;
          }
        };
        t2.AccessibilityManager = d = s2([r(1, c.IInstantiationService), r(2, h.ICoreBrowserService), r(3, h.IRenderService)], d);
      }, 3614: (e2, t2) => {
        function i2(e3) {
          return e3.replace(/\r?\n/g, "\r");
        }
        function s2(e3, t3) {
          return t3 ? "\x1B[200~" + e3 + "\x1B[201~" : e3;
        }
        function r(e3, t3, r2, n2) {
          e3 = s2(e3 = i2(e3), r2.decPrivateModes.bracketedPasteMode && true !== n2.rawOptions.ignoreBracketedPasteMode), r2.triggerDataEvent(e3, true), t3.value = "";
        }
        function n(e3, t3, i3) {
          const s3 = i3.getBoundingClientRect(), r2 = e3.clientX - s3.left - 10, n2 = e3.clientY - s3.top - 10;
          t3.style.width = "20px", t3.style.height = "20px", t3.style.left = `${r2}px`, t3.style.top = `${n2}px`, t3.style.zIndex = "1000", t3.focus();
        }
        Object.defineProperty(t2, "__esModule", { value: true }), t2.rightClickHandler = t2.moveTextAreaUnderMouseCursor = t2.paste = t2.handlePasteEvent = t2.copyHandler = t2.bracketTextForPaste = t2.prepareTextForTerminal = void 0, t2.prepareTextForTerminal = i2, t2.bracketTextForPaste = s2, t2.copyHandler = function(e3, t3) {
          e3.clipboardData && e3.clipboardData.setData("text/plain", t3.selectionText), e3.preventDefault();
        }, t2.handlePasteEvent = function(e3, t3, i3, s3) {
          e3.stopPropagation(), e3.clipboardData && r(e3.clipboardData.getData("text/plain"), t3, i3, s3);
        }, t2.paste = r, t2.moveTextAreaUnderMouseCursor = n, t2.rightClickHandler = function(e3, t3, i3, s3, r2) {
          n(e3, t3, i3), r2 && s3.rightClickSelect(e3), t3.value = s3.selectionText, t3.select();
        };
      }, 7239: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ColorContrastCache = void 0;
        const s2 = i2(1505);
        t2.ColorContrastCache = class {
          constructor() {
            this._color = new s2.TwoKeyMap(), this._css = new s2.TwoKeyMap();
          }
          setCss(e3, t3, i3) {
            this._css.set(e3, t3, i3);
          }
          getCss(e3, t3) {
            return this._css.get(e3, t3);
          }
          setColor(e3, t3, i3) {
            this._color.set(e3, t3, i3);
          }
          getColor(e3, t3) {
            return this._color.get(e3, t3);
          }
          clear() {
            this._color.clear(), this._css.clear();
          }
        };
      }, 3656: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.addDisposableDomListener = void 0, t2.addDisposableDomListener = function(e3, t3, i2, s2) {
          e3.addEventListener(t3, i2, s2);
          let r = false;
          return { dispose: () => {
            r || (r = true, e3.removeEventListener(t3, i2, s2));
          } };
        };
      }, 3551: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Linkifier = void 0;
        const n = i2(3656), o = i2(8460), a = i2(844), h = i2(2585), c = i2(4725);
        let l = t2.Linkifier = class extends a.Disposable {
          get currentLink() {
            return this._currentLink;
          }
          constructor(e3, t3, i3, s3, r2) {
            super(), this._element = e3, this._mouseService = t3, this._renderService = i3, this._bufferService = s3, this._linkProviderService = r2, this._linkCacheDisposables = [], this._isMouseOut = true, this._wasResized = false, this._activeLine = -1, this._onShowLinkUnderline = this.register(new o.EventEmitter()), this.onShowLinkUnderline = this._onShowLinkUnderline.event, this._onHideLinkUnderline = this.register(new o.EventEmitter()), this.onHideLinkUnderline = this._onHideLinkUnderline.event, this.register((0, a.getDisposeArrayDisposable)(this._linkCacheDisposables)), this.register((0, a.toDisposable)((() => {
              this._lastMouseEvent = void 0, this._activeProviderReplies?.clear();
            }))), this.register(this._bufferService.onResize((() => {
              this._clearCurrentLink(), this._wasResized = true;
            }))), this.register((0, n.addDisposableDomListener)(this._element, "mouseleave", (() => {
              this._isMouseOut = true, this._clearCurrentLink();
            }))), this.register((0, n.addDisposableDomListener)(this._element, "mousemove", this._handleMouseMove.bind(this))), this.register((0, n.addDisposableDomListener)(this._element, "mousedown", this._handleMouseDown.bind(this))), this.register((0, n.addDisposableDomListener)(this._element, "mouseup", this._handleMouseUp.bind(this)));
          }
          _handleMouseMove(e3) {
            this._lastMouseEvent = e3;
            const t3 = this._positionFromMouseEvent(e3, this._element, this._mouseService);
            if (!t3) return;
            this._isMouseOut = false;
            const i3 = e3.composedPath();
            for (let e4 = 0; e4 < i3.length; e4++) {
              const t4 = i3[e4];
              if (t4.classList.contains("xterm")) break;
              if (t4.classList.contains("xterm-hover")) return;
            }
            this._lastBufferCell && t3.x === this._lastBufferCell.x && t3.y === this._lastBufferCell.y || (this._handleHover(t3), this._lastBufferCell = t3);
          }
          _handleHover(e3) {
            if (this._activeLine !== e3.y || this._wasResized) return this._clearCurrentLink(), this._askForLink(e3, false), void (this._wasResized = false);
            this._currentLink && this._linkAtPosition(this._currentLink.link, e3) || (this._clearCurrentLink(), this._askForLink(e3, true));
          }
          _askForLink(e3, t3) {
            this._activeProviderReplies && t3 || (this._activeProviderReplies?.forEach(((e4) => {
              e4?.forEach(((e5) => {
                e5.link.dispose && e5.link.dispose();
              }));
            })), this._activeProviderReplies = /* @__PURE__ */ new Map(), this._activeLine = e3.y);
            let i3 = false;
            for (const [s3, r2] of this._linkProviderService.linkProviders.entries()) if (t3) {
              const t4 = this._activeProviderReplies?.get(s3);
              t4 && (i3 = this._checkLinkProviderResult(s3, e3, i3));
            } else r2.provideLinks(e3.y, ((t4) => {
              if (this._isMouseOut) return;
              const r3 = t4?.map(((e4) => ({ link: e4 })));
              this._activeProviderReplies?.set(s3, r3), i3 = this._checkLinkProviderResult(s3, e3, i3), this._activeProviderReplies?.size === this._linkProviderService.linkProviders.length && this._removeIntersectingLinks(e3.y, this._activeProviderReplies);
            }));
          }
          _removeIntersectingLinks(e3, t3) {
            const i3 = /* @__PURE__ */ new Set();
            for (let s3 = 0; s3 < t3.size; s3++) {
              const r2 = t3.get(s3);
              if (r2) for (let t4 = 0; t4 < r2.length; t4++) {
                const s4 = r2[t4], n2 = s4.link.range.start.y < e3 ? 0 : s4.link.range.start.x, o2 = s4.link.range.end.y > e3 ? this._bufferService.cols : s4.link.range.end.x;
                for (let e4 = n2; e4 <= o2; e4++) {
                  if (i3.has(e4)) {
                    r2.splice(t4--, 1);
                    break;
                  }
                  i3.add(e4);
                }
              }
            }
          }
          _checkLinkProviderResult(e3, t3, i3) {
            if (!this._activeProviderReplies) return i3;
            const s3 = this._activeProviderReplies.get(e3);
            let r2 = false;
            for (let t4 = 0; t4 < e3; t4++) this._activeProviderReplies.has(t4) && !this._activeProviderReplies.get(t4) || (r2 = true);
            if (!r2 && s3) {
              const e4 = s3.find(((e5) => this._linkAtPosition(e5.link, t3)));
              e4 && (i3 = true, this._handleNewLink(e4));
            }
            if (this._activeProviderReplies.size === this._linkProviderService.linkProviders.length && !i3) for (let e4 = 0; e4 < this._activeProviderReplies.size; e4++) {
              const s4 = this._activeProviderReplies.get(e4)?.find(((e5) => this._linkAtPosition(e5.link, t3)));
              if (s4) {
                i3 = true, this._handleNewLink(s4);
                break;
              }
            }
            return i3;
          }
          _handleMouseDown() {
            this._mouseDownLink = this._currentLink;
          }
          _handleMouseUp(e3) {
            if (!this._currentLink) return;
            const t3 = this._positionFromMouseEvent(e3, this._element, this._mouseService);
            t3 && this._mouseDownLink === this._currentLink && this._linkAtPosition(this._currentLink.link, t3) && this._currentLink.link.activate(e3, this._currentLink.link.text);
          }
          _clearCurrentLink(e3, t3) {
            this._currentLink && this._lastMouseEvent && (!e3 || !t3 || this._currentLink.link.range.start.y >= e3 && this._currentLink.link.range.end.y <= t3) && (this._linkLeave(this._element, this._currentLink.link, this._lastMouseEvent), this._currentLink = void 0, (0, a.disposeArray)(this._linkCacheDisposables));
          }
          _handleNewLink(e3) {
            if (!this._lastMouseEvent) return;
            const t3 = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
            t3 && this._linkAtPosition(e3.link, t3) && (this._currentLink = e3, this._currentLink.state = { decorations: { underline: void 0 === e3.link.decorations || e3.link.decorations.underline, pointerCursor: void 0 === e3.link.decorations || e3.link.decorations.pointerCursor }, isHovered: true }, this._linkHover(this._element, e3.link, this._lastMouseEvent), e3.link.decorations = {}, Object.defineProperties(e3.link.decorations, { pointerCursor: { get: () => this._currentLink?.state?.decorations.pointerCursor, set: (e4) => {
              this._currentLink?.state && this._currentLink.state.decorations.pointerCursor !== e4 && (this._currentLink.state.decorations.pointerCursor = e4, this._currentLink.state.isHovered && this._element.classList.toggle("xterm-cursor-pointer", e4));
            } }, underline: { get: () => this._currentLink?.state?.decorations.underline, set: (t4) => {
              this._currentLink?.state && this._currentLink?.state?.decorations.underline !== t4 && (this._currentLink.state.decorations.underline = t4, this._currentLink.state.isHovered && this._fireUnderlineEvent(e3.link, t4));
            } } }), this._linkCacheDisposables.push(this._renderService.onRenderedViewportChange(((e4) => {
              if (!this._currentLink) return;
              const t4 = 0 === e4.start ? 0 : e4.start + 1 + this._bufferService.buffer.ydisp, i3 = this._bufferService.buffer.ydisp + 1 + e4.end;
              if (this._currentLink.link.range.start.y >= t4 && this._currentLink.link.range.end.y <= i3 && (this._clearCurrentLink(t4, i3), this._lastMouseEvent)) {
                const e5 = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
                e5 && this._askForLink(e5, false);
              }
            }))));
          }
          _linkHover(e3, t3, i3) {
            this._currentLink?.state && (this._currentLink.state.isHovered = true, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(t3, true), this._currentLink.state.decorations.pointerCursor && e3.classList.add("xterm-cursor-pointer")), t3.hover && t3.hover(i3, t3.text);
          }
          _fireUnderlineEvent(e3, t3) {
            const i3 = e3.range, s3 = this._bufferService.buffer.ydisp, r2 = this._createLinkUnderlineEvent(i3.start.x - 1, i3.start.y - s3 - 1, i3.end.x, i3.end.y - s3 - 1, void 0);
            (t3 ? this._onShowLinkUnderline : this._onHideLinkUnderline).fire(r2);
          }
          _linkLeave(e3, t3, i3) {
            this._currentLink?.state && (this._currentLink.state.isHovered = false, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(t3, false), this._currentLink.state.decorations.pointerCursor && e3.classList.remove("xterm-cursor-pointer")), t3.leave && t3.leave(i3, t3.text);
          }
          _linkAtPosition(e3, t3) {
            const i3 = e3.range.start.y * this._bufferService.cols + e3.range.start.x, s3 = e3.range.end.y * this._bufferService.cols + e3.range.end.x, r2 = t3.y * this._bufferService.cols + t3.x;
            return i3 <= r2 && r2 <= s3;
          }
          _positionFromMouseEvent(e3, t3, i3) {
            const s3 = i3.getCoords(e3, t3, this._bufferService.cols, this._bufferService.rows);
            if (s3) return { x: s3[0], y: s3[1] + this._bufferService.buffer.ydisp };
          }
          _createLinkUnderlineEvent(e3, t3, i3, s3, r2) {
            return { x1: e3, y1: t3, x2: i3, y2: s3, cols: this._bufferService.cols, fg: r2 };
          }
        };
        t2.Linkifier = l = s2([r(1, c.IMouseService), r(2, c.IRenderService), r(3, h.IBufferService), r(4, c.ILinkProviderService)], l);
      }, 9042: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.tooMuchOutput = t2.promptLabel = void 0, t2.promptLabel = "Terminal input", t2.tooMuchOutput = "Too much output to announce, navigate to rows manually to read";
      }, 3730: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.OscLinkProvider = void 0;
        const n = i2(511), o = i2(2585);
        let a = t2.OscLinkProvider = class {
          constructor(e3, t3, i3) {
            this._bufferService = e3, this._optionsService = t3, this._oscLinkService = i3;
          }
          provideLinks(e3, t3) {
            const i3 = this._bufferService.buffer.lines.get(e3 - 1);
            if (!i3) return void t3(void 0);
            const s3 = [], r2 = this._optionsService.rawOptions.linkHandler, o2 = new n.CellData(), a2 = i3.getTrimmedLength();
            let c = -1, l = -1, d = false;
            for (let t4 = 0; t4 < a2; t4++) if (-1 !== l || i3.hasContent(t4)) {
              if (i3.loadCell(t4, o2), o2.hasExtendedAttrs() && o2.extended.urlId) {
                if (-1 === l) {
                  l = t4, c = o2.extended.urlId;
                  continue;
                }
                d = o2.extended.urlId !== c;
              } else -1 !== l && (d = true);
              if (d || -1 !== l && t4 === a2 - 1) {
                const i4 = this._oscLinkService.getLinkData(c)?.uri;
                if (i4) {
                  const n2 = { start: { x: l + 1, y: e3 }, end: { x: t4 + (d || t4 !== a2 - 1 ? 0 : 1), y: e3 } };
                  let o3 = false;
                  if (!r2?.allowNonHttpProtocols) try {
                    const e4 = new URL(i4);
                    ["http:", "https:"].includes(e4.protocol) || (o3 = true);
                  } catch (e4) {
                    o3 = true;
                  }
                  o3 || s3.push({ text: i4, range: n2, activate: (e4, t5) => r2 ? r2.activate(e4, t5, n2) : h(0, t5), hover: (e4, t5) => r2?.hover?.(e4, t5, n2), leave: (e4, t5) => r2?.leave?.(e4, t5, n2) });
                }
                d = false, o2.hasExtendedAttrs() && o2.extended.urlId ? (l = t4, c = o2.extended.urlId) : (l = -1, c = -1);
              }
            }
            t3(s3);
          }
        };
        function h(e3, t3) {
          if (confirm(`Do you want to navigate to ${t3}?

WARNING: This link could potentially be dangerous`)) {
            const e4 = window.open();
            if (e4) {
              try {
                e4.opener = null;
              } catch {
              }
              e4.location.href = t3;
            } else console.warn("Opening link blocked as opener could not be cleared");
          }
        }
        t2.OscLinkProvider = a = s2([r(0, o.IBufferService), r(1, o.IOptionsService), r(2, o.IOscLinkService)], a);
      }, 6193: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.RenderDebouncer = void 0, t2.RenderDebouncer = class {
          constructor(e3, t3) {
            this._renderCallback = e3, this._coreBrowserService = t3, this._refreshCallbacks = [];
          }
          dispose() {
            this._animationFrame && (this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame), this._animationFrame = void 0);
          }
          addRefreshCallback(e3) {
            return this._refreshCallbacks.push(e3), this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._innerRefresh()))), this._animationFrame;
          }
          refresh(e3, t3, i2) {
            this._rowCount = i2, e3 = void 0 !== e3 ? e3 : 0, t3 = void 0 !== t3 ? t3 : this._rowCount - 1, this._rowStart = void 0 !== this._rowStart ? Math.min(this._rowStart, e3) : e3, this._rowEnd = void 0 !== this._rowEnd ? Math.max(this._rowEnd, t3) : t3, this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._innerRefresh())));
          }
          _innerRefresh() {
            if (this._animationFrame = void 0, void 0 === this._rowStart || void 0 === this._rowEnd || void 0 === this._rowCount) return void this._runRefreshCallbacks();
            const e3 = Math.max(this._rowStart, 0), t3 = Math.min(this._rowEnd, this._rowCount - 1);
            this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e3, t3), this._runRefreshCallbacks();
          }
          _runRefreshCallbacks() {
            for (const e3 of this._refreshCallbacks) e3(0);
            this._refreshCallbacks = [];
          }
        };
      }, 3236: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Terminal = void 0;
        const s2 = i2(3614), r = i2(3656), n = i2(3551), o = i2(9042), a = i2(3730), h = i2(1680), c = i2(3107), l = i2(5744), d = i2(2950), _ = i2(1296), u = i2(428), f = i2(4269), v = i2(5114), p = i2(8934), g = i2(3230), m = i2(9312), S = i2(4725), C = i2(6731), b = i2(8055), w = i2(8969), y = i2(8460), E = i2(844), k = i2(6114), L = i2(8437), D = i2(2584), R = i2(7399), x = i2(5941), A = i2(9074), B = i2(2585), T = i2(5435), M = i2(4567), O = i2(779);
        class P extends w.CoreTerminal {
          get onFocus() {
            return this._onFocus.event;
          }
          get onBlur() {
            return this._onBlur.event;
          }
          get onA11yChar() {
            return this._onA11yCharEmitter.event;
          }
          get onA11yTab() {
            return this._onA11yTabEmitter.event;
          }
          get onWillOpen() {
            return this._onWillOpen.event;
          }
          constructor(e3 = {}) {
            super(e3), this.browser = k, this._keyDownHandled = false, this._keyDownSeen = false, this._keyPressHandled = false, this._unprocessedDeadKey = false, this._accessibilityManager = this.register(new E.MutableDisposable()), this._onCursorMove = this.register(new y.EventEmitter()), this.onCursorMove = this._onCursorMove.event, this._onKey = this.register(new y.EventEmitter()), this.onKey = this._onKey.event, this._onRender = this.register(new y.EventEmitter()), this.onRender = this._onRender.event, this._onSelectionChange = this.register(new y.EventEmitter()), this.onSelectionChange = this._onSelectionChange.event, this._onTitleChange = this.register(new y.EventEmitter()), this.onTitleChange = this._onTitleChange.event, this._onBell = this.register(new y.EventEmitter()), this.onBell = this._onBell.event, this._onFocus = this.register(new y.EventEmitter()), this._onBlur = this.register(new y.EventEmitter()), this._onA11yCharEmitter = this.register(new y.EventEmitter()), this._onA11yTabEmitter = this.register(new y.EventEmitter()), this._onWillOpen = this.register(new y.EventEmitter()), this._setup(), this._decorationService = this._instantiationService.createInstance(A.DecorationService), this._instantiationService.setService(B.IDecorationService, this._decorationService), this._linkProviderService = this._instantiationService.createInstance(O.LinkProviderService), this._instantiationService.setService(S.ILinkProviderService, this._linkProviderService), this._linkProviderService.registerLinkProvider(this._instantiationService.createInstance(a.OscLinkProvider)), this.register(this._inputHandler.onRequestBell((() => this._onBell.fire()))), this.register(this._inputHandler.onRequestRefreshRows(((e4, t3) => this.refresh(e4, t3)))), this.register(this._inputHandler.onRequestSendFocus((() => this._reportFocus()))), this.register(this._inputHandler.onRequestReset((() => this.reset()))), this.register(this._inputHandler.onRequestWindowsOptionsReport(((e4) => this._reportWindowsOptions(e4)))), this.register(this._inputHandler.onColor(((e4) => this._handleColorEvent(e4)))), this.register((0, y.forwardEvent)(this._inputHandler.onCursorMove, this._onCursorMove)), this.register((0, y.forwardEvent)(this._inputHandler.onTitleChange, this._onTitleChange)), this.register((0, y.forwardEvent)(this._inputHandler.onA11yChar, this._onA11yCharEmitter)), this.register((0, y.forwardEvent)(this._inputHandler.onA11yTab, this._onA11yTabEmitter)), this.register(this._bufferService.onResize(((e4) => this._afterResize(e4.cols, e4.rows)))), this.register((0, E.toDisposable)((() => {
              this._customKeyEventHandler = void 0, this.element?.parentNode?.removeChild(this.element);
            })));
          }
          _handleColorEvent(e3) {
            if (this._themeService) for (const t3 of e3) {
              let e4, i3 = "";
              switch (t3.index) {
                case 256:
                  e4 = "foreground", i3 = "10";
                  break;
                case 257:
                  e4 = "background", i3 = "11";
                  break;
                case 258:
                  e4 = "cursor", i3 = "12";
                  break;
                default:
                  e4 = "ansi", i3 = "4;" + t3.index;
              }
              switch (t3.type) {
                case 0:
                  const s3 = b.color.toColorRGB("ansi" === e4 ? this._themeService.colors.ansi[t3.index] : this._themeService.colors[e4]);
                  this.coreService.triggerDataEvent(`${D.C0.ESC}]${i3};${(0, x.toRgbString)(s3)}${D.C1_ESCAPED.ST}`);
                  break;
                case 1:
                  if ("ansi" === e4) this._themeService.modifyColors(((e5) => e5.ansi[t3.index] = b.channels.toColor(...t3.color)));
                  else {
                    const i4 = e4;
                    this._themeService.modifyColors(((e5) => e5[i4] = b.channels.toColor(...t3.color)));
                  }
                  break;
                case 2:
                  this._themeService.restoreColor(t3.index);
              }
            }
          }
          _setup() {
            super._setup(), this._customKeyEventHandler = void 0;
          }
          get buffer() {
            return this.buffers.active;
          }
          focus() {
            this.textarea && this.textarea.focus({ preventScroll: true });
          }
          _handleScreenReaderModeOptionChange(e3) {
            e3 ? !this._accessibilityManager.value && this._renderService && (this._accessibilityManager.value = this._instantiationService.createInstance(M.AccessibilityManager, this)) : this._accessibilityManager.clear();
          }
          _handleTextAreaFocus(e3) {
            this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(D.C0.ESC + "[I"), this.element.classList.add("focus"), this._showCursor(), this._onFocus.fire();
          }
          blur() {
            return this.textarea?.blur();
          }
          _handleTextAreaBlur() {
            this.textarea.value = "", this.refresh(this.buffer.y, this.buffer.y), this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(D.C0.ESC + "[O"), this.element.classList.remove("focus"), this._onBlur.fire();
          }
          _syncTextArea() {
            if (!this.textarea || !this.buffer.isCursorInViewport || this._compositionHelper.isComposing || !this._renderService) return;
            const e3 = this.buffer.ybase + this.buffer.y, t3 = this.buffer.lines.get(e3);
            if (!t3) return;
            const i3 = Math.min(this.buffer.x, this.cols - 1), s3 = this._renderService.dimensions.css.cell.height, r2 = t3.getWidth(i3), n2 = this._renderService.dimensions.css.cell.width * r2, o2 = this.buffer.y * this._renderService.dimensions.css.cell.height, a2 = i3 * this._renderService.dimensions.css.cell.width;
            this.textarea.style.left = a2 + "px", this.textarea.style.top = o2 + "px", this.textarea.style.width = n2 + "px", this.textarea.style.height = s3 + "px", this.textarea.style.lineHeight = s3 + "px", this.textarea.style.zIndex = "-5";
          }
          _initGlobal() {
            this._bindKeys(), this.register((0, r.addDisposableDomListener)(this.element, "copy", ((e4) => {
              this.hasSelection() && (0, s2.copyHandler)(e4, this._selectionService);
            })));
            const e3 = (e4) => (0, s2.handlePasteEvent)(e4, this.textarea, this.coreService, this.optionsService);
            this.register((0, r.addDisposableDomListener)(this.textarea, "paste", e3)), this.register((0, r.addDisposableDomListener)(this.element, "paste", e3)), k.isFirefox ? this.register((0, r.addDisposableDomListener)(this.element, "mousedown", ((e4) => {
              2 === e4.button && (0, s2.rightClickHandler)(e4, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
            }))) : this.register((0, r.addDisposableDomListener)(this.element, "contextmenu", ((e4) => {
              (0, s2.rightClickHandler)(e4, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
            }))), k.isLinux && this.register((0, r.addDisposableDomListener)(this.element, "auxclick", ((e4) => {
              1 === e4.button && (0, s2.moveTextAreaUnderMouseCursor)(e4, this.textarea, this.screenElement);
            })));
          }
          _bindKeys() {
            this.register((0, r.addDisposableDomListener)(this.textarea, "keyup", ((e3) => this._keyUp(e3)), true)), this.register((0, r.addDisposableDomListener)(this.textarea, "keydown", ((e3) => this._keyDown(e3)), true)), this.register((0, r.addDisposableDomListener)(this.textarea, "keypress", ((e3) => this._keyPress(e3)), true)), this.register((0, r.addDisposableDomListener)(this.textarea, "compositionstart", (() => this._compositionHelper.compositionstart()))), this.register((0, r.addDisposableDomListener)(this.textarea, "compositionupdate", ((e3) => this._compositionHelper.compositionupdate(e3)))), this.register((0, r.addDisposableDomListener)(this.textarea, "compositionend", (() => this._compositionHelper.compositionend()))), this.register((0, r.addDisposableDomListener)(this.textarea, "input", ((e3) => this._inputEvent(e3)), true)), this.register(this.onRender((() => this._compositionHelper.updateCompositionElements())));
          }
          open(e3) {
            if (!e3) throw new Error("Terminal requires a parent element.");
            if (e3.isConnected || this._logService.debug("Terminal.open was called on an element that was not attached to the DOM"), this.element?.ownerDocument.defaultView && this._coreBrowserService) return void (this.element.ownerDocument.defaultView !== this._coreBrowserService.window && (this._coreBrowserService.window = this.element.ownerDocument.defaultView));
            this._document = e3.ownerDocument, this.options.documentOverride && this.options.documentOverride instanceof Document && (this._document = this.optionsService.rawOptions.documentOverride), this.element = this._document.createElement("div"), this.element.dir = "ltr", this.element.classList.add("terminal"), this.element.classList.add("xterm"), e3.appendChild(this.element);
            const t3 = this._document.createDocumentFragment();
            this._viewportElement = this._document.createElement("div"), this._viewportElement.classList.add("xterm-viewport"), t3.appendChild(this._viewportElement), this._viewportScrollArea = this._document.createElement("div"), this._viewportScrollArea.classList.add("xterm-scroll-area"), this._viewportElement.appendChild(this._viewportScrollArea), this.screenElement = this._document.createElement("div"), this.screenElement.classList.add("xterm-screen"), this.register((0, r.addDisposableDomListener)(this.screenElement, "mousemove", ((e4) => this.updateCursorStyle(e4)))), this._helperContainer = this._document.createElement("div"), this._helperContainer.classList.add("xterm-helpers"), this.screenElement.appendChild(this._helperContainer), t3.appendChild(this.screenElement), this.textarea = this._document.createElement("textarea"), this.textarea.classList.add("xterm-helper-textarea"), this.textarea.setAttribute("aria-label", o.promptLabel), k.isChromeOS || this.textarea.setAttribute("aria-multiline", "false"), this.textarea.setAttribute("autocorrect", "off"), this.textarea.setAttribute("autocapitalize", "off"), this.textarea.setAttribute("spellcheck", "false"), this.textarea.tabIndex = 0, this._coreBrowserService = this.register(this._instantiationService.createInstance(v.CoreBrowserService, this.textarea, e3.ownerDocument.defaultView ?? window, this._document ?? "undefined" != typeof window ? window.document : null)), this._instantiationService.setService(S.ICoreBrowserService, this._coreBrowserService), this.register((0, r.addDisposableDomListener)(this.textarea, "focus", ((e4) => this._handleTextAreaFocus(e4)))), this.register((0, r.addDisposableDomListener)(this.textarea, "blur", (() => this._handleTextAreaBlur()))), this._helperContainer.appendChild(this.textarea), this._charSizeService = this._instantiationService.createInstance(u.CharSizeService, this._document, this._helperContainer), this._instantiationService.setService(S.ICharSizeService, this._charSizeService), this._themeService = this._instantiationService.createInstance(C.ThemeService), this._instantiationService.setService(S.IThemeService, this._themeService), this._characterJoinerService = this._instantiationService.createInstance(f.CharacterJoinerService), this._instantiationService.setService(S.ICharacterJoinerService, this._characterJoinerService), this._renderService = this.register(this._instantiationService.createInstance(g.RenderService, this.rows, this.screenElement)), this._instantiationService.setService(S.IRenderService, this._renderService), this.register(this._renderService.onRenderedViewportChange(((e4) => this._onRender.fire(e4)))), this.onResize(((e4) => this._renderService.resize(e4.cols, e4.rows))), this._compositionView = this._document.createElement("div"), this._compositionView.classList.add("composition-view"), this._compositionHelper = this._instantiationService.createInstance(d.CompositionHelper, this.textarea, this._compositionView), this._helperContainer.appendChild(this._compositionView), this._mouseService = this._instantiationService.createInstance(p.MouseService), this._instantiationService.setService(S.IMouseService, this._mouseService), this.linkifier = this.register(this._instantiationService.createInstance(n.Linkifier, this.screenElement)), this.element.appendChild(t3);
            try {
              this._onWillOpen.fire(this.element);
            } catch {
            }
            this._renderService.hasRenderer() || this._renderService.setRenderer(this._createRenderer()), this.viewport = this._instantiationService.createInstance(h.Viewport, this._viewportElement, this._viewportScrollArea), this.viewport.onRequestScrollLines(((e4) => this.scrollLines(e4.amount, e4.suppressScrollEvent, 1))), this.register(this._inputHandler.onRequestSyncScrollBar((() => this.viewport.syncScrollArea()))), this.register(this.viewport), this.register(this.onCursorMove((() => {
              this._renderService.handleCursorMove(), this._syncTextArea();
            }))), this.register(this.onResize((() => this._renderService.handleResize(this.cols, this.rows)))), this.register(this.onBlur((() => this._renderService.handleBlur()))), this.register(this.onFocus((() => this._renderService.handleFocus()))), this.register(this._renderService.onDimensionsChange((() => this.viewport.syncScrollArea()))), this._selectionService = this.register(this._instantiationService.createInstance(m.SelectionService, this.element, this.screenElement, this.linkifier)), this._instantiationService.setService(S.ISelectionService, this._selectionService), this.register(this._selectionService.onRequestScrollLines(((e4) => this.scrollLines(e4.amount, e4.suppressScrollEvent)))), this.register(this._selectionService.onSelectionChange((() => this._onSelectionChange.fire()))), this.register(this._selectionService.onRequestRedraw(((e4) => this._renderService.handleSelectionChanged(e4.start, e4.end, e4.columnSelectMode)))), this.register(this._selectionService.onLinuxMouseSelection(((e4) => {
              this.textarea.value = e4, this.textarea.focus(), this.textarea.select();
            }))), this.register(this._onScroll.event(((e4) => {
              this.viewport.syncScrollArea(), this._selectionService.refresh();
            }))), this.register((0, r.addDisposableDomListener)(this._viewportElement, "scroll", (() => this._selectionService.refresh()))), this.register(this._instantiationService.createInstance(c.BufferDecorationRenderer, this.screenElement)), this.register((0, r.addDisposableDomListener)(this.element, "mousedown", ((e4) => this._selectionService.handleMouseDown(e4)))), this.coreMouseService.areMouseEventsActive ? (this._selectionService.disable(), this.element.classList.add("enable-mouse-events")) : this._selectionService.enable(), this.options.screenReaderMode && (this._accessibilityManager.value = this._instantiationService.createInstance(M.AccessibilityManager, this)), this.register(this.optionsService.onSpecificOptionChange("screenReaderMode", ((e4) => this._handleScreenReaderModeOptionChange(e4)))), this.options.overviewRulerWidth && (this._overviewRulerRenderer = this.register(this._instantiationService.createInstance(l.OverviewRulerRenderer, this._viewportElement, this.screenElement))), this.optionsService.onSpecificOptionChange("overviewRulerWidth", ((e4) => {
              !this._overviewRulerRenderer && e4 && this._viewportElement && this.screenElement && (this._overviewRulerRenderer = this.register(this._instantiationService.createInstance(l.OverviewRulerRenderer, this._viewportElement, this.screenElement)));
            })), this._charSizeService.measure(), this.refresh(0, this.rows - 1), this._initGlobal(), this.bindMouse();
          }
          _createRenderer() {
            return this._instantiationService.createInstance(_.DomRenderer, this, this._document, this.element, this.screenElement, this._viewportElement, this._helperContainer, this.linkifier);
          }
          bindMouse() {
            const e3 = this, t3 = this.element;
            function i3(t4) {
              const i4 = e3._mouseService.getMouseReportCoords(t4, e3.screenElement);
              if (!i4) return false;
              let s4, r2;
              switch (t4.overrideType || t4.type) {
                case "mousemove":
                  r2 = 32, void 0 === t4.buttons ? (s4 = 3, void 0 !== t4.button && (s4 = t4.button < 3 ? t4.button : 3)) : s4 = 1 & t4.buttons ? 0 : 4 & t4.buttons ? 1 : 2 & t4.buttons ? 2 : 3;
                  break;
                case "mouseup":
                  r2 = 0, s4 = t4.button < 3 ? t4.button : 3;
                  break;
                case "mousedown":
                  r2 = 1, s4 = t4.button < 3 ? t4.button : 3;
                  break;
                case "wheel":
                  if (e3._customWheelEventHandler && false === e3._customWheelEventHandler(t4)) return false;
                  if (0 === e3.viewport.getLinesScrolled(t4)) return false;
                  r2 = t4.deltaY < 0 ? 0 : 1, s4 = 4;
                  break;
                default:
                  return false;
              }
              return !(void 0 === r2 || void 0 === s4 || s4 > 4) && e3.coreMouseService.triggerMouseEvent({ col: i4.col, row: i4.row, x: i4.x, y: i4.y, button: s4, action: r2, ctrl: t4.ctrlKey, alt: t4.altKey, shift: t4.shiftKey });
            }
            const s3 = { mouseup: null, wheel: null, mousedrag: null, mousemove: null }, n2 = { mouseup: (e4) => (i3(e4), e4.buttons || (this._document.removeEventListener("mouseup", s3.mouseup), s3.mousedrag && this._document.removeEventListener("mousemove", s3.mousedrag)), this.cancel(e4)), wheel: (e4) => (i3(e4), this.cancel(e4, true)), mousedrag: (e4) => {
              e4.buttons && i3(e4);
            }, mousemove: (e4) => {
              e4.buttons || i3(e4);
            } };
            this.register(this.coreMouseService.onProtocolChange(((e4) => {
              e4 ? ("debug" === this.optionsService.rawOptions.logLevel && this._logService.debug("Binding to mouse events:", this.coreMouseService.explainEvents(e4)), this.element.classList.add("enable-mouse-events"), this._selectionService.disable()) : (this._logService.debug("Unbinding from mouse events."), this.element.classList.remove("enable-mouse-events"), this._selectionService.enable()), 8 & e4 ? s3.mousemove || (t3.addEventListener("mousemove", n2.mousemove), s3.mousemove = n2.mousemove) : (t3.removeEventListener("mousemove", s3.mousemove), s3.mousemove = null), 16 & e4 ? s3.wheel || (t3.addEventListener("wheel", n2.wheel, { passive: false }), s3.wheel = n2.wheel) : (t3.removeEventListener("wheel", s3.wheel), s3.wheel = null), 2 & e4 ? s3.mouseup || (s3.mouseup = n2.mouseup) : (this._document.removeEventListener("mouseup", s3.mouseup), s3.mouseup = null), 4 & e4 ? s3.mousedrag || (s3.mousedrag = n2.mousedrag) : (this._document.removeEventListener("mousemove", s3.mousedrag), s3.mousedrag = null);
            }))), this.coreMouseService.activeProtocol = this.coreMouseService.activeProtocol, this.register((0, r.addDisposableDomListener)(t3, "mousedown", ((e4) => {
              if (e4.preventDefault(), this.focus(), this.coreMouseService.areMouseEventsActive && !this._selectionService.shouldForceSelection(e4)) return i3(e4), s3.mouseup && this._document.addEventListener("mouseup", s3.mouseup), s3.mousedrag && this._document.addEventListener("mousemove", s3.mousedrag), this.cancel(e4);
            }))), this.register((0, r.addDisposableDomListener)(t3, "wheel", ((e4) => {
              if (!s3.wheel) {
                if (this._customWheelEventHandler && false === this._customWheelEventHandler(e4)) return false;
                if (!this.buffer.hasScrollback) {
                  const t4 = this.viewport.getLinesScrolled(e4);
                  if (0 === t4) return;
                  const i4 = D.C0.ESC + (this.coreService.decPrivateModes.applicationCursorKeys ? "O" : "[") + (e4.deltaY < 0 ? "A" : "B");
                  let s4 = "";
                  for (let e5 = 0; e5 < Math.abs(t4); e5++) s4 += i4;
                  return this.coreService.triggerDataEvent(s4, true), this.cancel(e4, true);
                }
                return this.viewport.handleWheel(e4) ? this.cancel(e4) : void 0;
              }
            }), { passive: false })), this.register((0, r.addDisposableDomListener)(t3, "touchstart", ((e4) => {
              if (!this.coreMouseService.areMouseEventsActive) return this.viewport.handleTouchStart(e4), this.cancel(e4);
            }), { passive: true })), this.register((0, r.addDisposableDomListener)(t3, "touchmove", ((e4) => {
              if (!this.coreMouseService.areMouseEventsActive) return this.viewport.handleTouchMove(e4) ? void 0 : this.cancel(e4);
            }), { passive: false }));
          }
          refresh(e3, t3) {
            this._renderService?.refreshRows(e3, t3);
          }
          updateCursorStyle(e3) {
            this._selectionService?.shouldColumnSelect(e3) ? this.element.classList.add("column-select") : this.element.classList.remove("column-select");
          }
          _showCursor() {
            this.coreService.isCursorInitialized || (this.coreService.isCursorInitialized = true, this.refresh(this.buffer.y, this.buffer.y));
          }
          scrollLines(e3, t3, i3 = 0) {
            1 === i3 ? (super.scrollLines(e3, t3, i3), this.refresh(0, this.rows - 1)) : this.viewport?.scrollLines(e3);
          }
          paste(e3) {
            (0, s2.paste)(e3, this.textarea, this.coreService, this.optionsService);
          }
          attachCustomKeyEventHandler(e3) {
            this._customKeyEventHandler = e3;
          }
          attachCustomWheelEventHandler(e3) {
            this._customWheelEventHandler = e3;
          }
          registerLinkProvider(e3) {
            return this._linkProviderService.registerLinkProvider(e3);
          }
          registerCharacterJoiner(e3) {
            if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
            const t3 = this._characterJoinerService.register(e3);
            return this.refresh(0, this.rows - 1), t3;
          }
          deregisterCharacterJoiner(e3) {
            if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
            this._characterJoinerService.deregister(e3) && this.refresh(0, this.rows - 1);
          }
          get markers() {
            return this.buffer.markers;
          }
          registerMarker(e3) {
            return this.buffer.addMarker(this.buffer.ybase + this.buffer.y + e3);
          }
          registerDecoration(e3) {
            return this._decorationService.registerDecoration(e3);
          }
          hasSelection() {
            return !!this._selectionService && this._selectionService.hasSelection;
          }
          select(e3, t3, i3) {
            this._selectionService.setSelection(e3, t3, i3);
          }
          getSelection() {
            return this._selectionService ? this._selectionService.selectionText : "";
          }
          getSelectionPosition() {
            if (this._selectionService && this._selectionService.hasSelection) return { start: { x: this._selectionService.selectionStart[0], y: this._selectionService.selectionStart[1] }, end: { x: this._selectionService.selectionEnd[0], y: this._selectionService.selectionEnd[1] } };
          }
          clearSelection() {
            this._selectionService?.clearSelection();
          }
          selectAll() {
            this._selectionService?.selectAll();
          }
          selectLines(e3, t3) {
            this._selectionService?.selectLines(e3, t3);
          }
          _keyDown(e3) {
            if (this._keyDownHandled = false, this._keyDownSeen = true, this._customKeyEventHandler && false === this._customKeyEventHandler(e3)) return false;
            const t3 = this.browser.isMac && this.options.macOptionIsMeta && e3.altKey;
            if (!t3 && !this._compositionHelper.keydown(e3)) return this.options.scrollOnUserInput && this.buffer.ybase !== this.buffer.ydisp && this.scrollToBottom(), false;
            t3 || "Dead" !== e3.key && "AltGraph" !== e3.key || (this._unprocessedDeadKey = true);
            const i3 = (0, R.evaluateKeyboardEvent)(e3, this.coreService.decPrivateModes.applicationCursorKeys, this.browser.isMac, this.options.macOptionIsMeta);
            if (this.updateCursorStyle(e3), 3 === i3.type || 2 === i3.type) {
              const t4 = this.rows - 1;
              return this.scrollLines(2 === i3.type ? -t4 : t4), this.cancel(e3, true);
            }
            return 1 === i3.type && this.selectAll(), !!this._isThirdLevelShift(this.browser, e3) || (i3.cancel && this.cancel(e3, true), !i3.key || !!(e3.key && !e3.ctrlKey && !e3.altKey && !e3.metaKey && 1 === e3.key.length && e3.key.charCodeAt(0) >= 65 && e3.key.charCodeAt(0) <= 90) || (this._unprocessedDeadKey ? (this._unprocessedDeadKey = false, true) : (i3.key !== D.C0.ETX && i3.key !== D.C0.CR || (this.textarea.value = ""), this._onKey.fire({ key: i3.key, domEvent: e3 }), this._showCursor(), this.coreService.triggerDataEvent(i3.key, true), !this.optionsService.rawOptions.screenReaderMode || e3.altKey || e3.ctrlKey ? this.cancel(e3, true) : void (this._keyDownHandled = true))));
          }
          _isThirdLevelShift(e3, t3) {
            const i3 = e3.isMac && !this.options.macOptionIsMeta && t3.altKey && !t3.ctrlKey && !t3.metaKey || e3.isWindows && t3.altKey && t3.ctrlKey && !t3.metaKey || e3.isWindows && t3.getModifierState("AltGraph");
            return "keypress" === t3.type ? i3 : i3 && (!t3.keyCode || t3.keyCode > 47);
          }
          _keyUp(e3) {
            this._keyDownSeen = false, this._customKeyEventHandler && false === this._customKeyEventHandler(e3) || ((function(e4) {
              return 16 === e4.keyCode || 17 === e4.keyCode || 18 === e4.keyCode;
            })(e3) || this.focus(), this.updateCursorStyle(e3), this._keyPressHandled = false);
          }
          _keyPress(e3) {
            let t3;
            if (this._keyPressHandled = false, this._keyDownHandled) return false;
            if (this._customKeyEventHandler && false === this._customKeyEventHandler(e3)) return false;
            if (this.cancel(e3), e3.charCode) t3 = e3.charCode;
            else if (null === e3.which || void 0 === e3.which) t3 = e3.keyCode;
            else {
              if (0 === e3.which || 0 === e3.charCode) return false;
              t3 = e3.which;
            }
            return !(!t3 || (e3.altKey || e3.ctrlKey || e3.metaKey) && !this._isThirdLevelShift(this.browser, e3) || (t3 = String.fromCharCode(t3), this._onKey.fire({ key: t3, domEvent: e3 }), this._showCursor(), this.coreService.triggerDataEvent(t3, true), this._keyPressHandled = true, this._unprocessedDeadKey = false, 0));
          }
          _inputEvent(e3) {
            if (e3.data && "insertText" === e3.inputType && (!e3.composed || !this._keyDownSeen) && !this.optionsService.rawOptions.screenReaderMode) {
              if (this._keyPressHandled) return false;
              this._unprocessedDeadKey = false;
              const t3 = e3.data;
              return this.coreService.triggerDataEvent(t3, true), this.cancel(e3), true;
            }
            return false;
          }
          resize(e3, t3) {
            e3 !== this.cols || t3 !== this.rows ? super.resize(e3, t3) : this._charSizeService && !this._charSizeService.hasValidSize && this._charSizeService.measure();
          }
          _afterResize(e3, t3) {
            this._charSizeService?.measure(), this.viewport?.syncScrollArea(true);
          }
          clear() {
            if (0 !== this.buffer.ybase || 0 !== this.buffer.y) {
              this.buffer.clearAllMarkers(), this.buffer.lines.set(0, this.buffer.lines.get(this.buffer.ybase + this.buffer.y)), this.buffer.lines.length = 1, this.buffer.ydisp = 0, this.buffer.ybase = 0, this.buffer.y = 0;
              for (let e3 = 1; e3 < this.rows; e3++) this.buffer.lines.push(this.buffer.getBlankLine(L.DEFAULT_ATTR_DATA));
              this._onScroll.fire({ position: this.buffer.ydisp, source: 0 }), this.viewport?.reset(), this.refresh(0, this.rows - 1);
            }
          }
          reset() {
            this.options.rows = this.rows, this.options.cols = this.cols;
            const e3 = this._customKeyEventHandler;
            this._setup(), super.reset(), this._selectionService?.reset(), this._decorationService.reset(), this.viewport?.reset(), this._customKeyEventHandler = e3, this.refresh(0, this.rows - 1);
          }
          clearTextureAtlas() {
            this._renderService?.clearTextureAtlas();
          }
          _reportFocus() {
            this.element?.classList.contains("focus") ? this.coreService.triggerDataEvent(D.C0.ESC + "[I") : this.coreService.triggerDataEvent(D.C0.ESC + "[O");
          }
          _reportWindowsOptions(e3) {
            if (this._renderService) switch (e3) {
              case T.WindowsOptionsReportType.GET_WIN_SIZE_PIXELS:
                const e4 = this._renderService.dimensions.css.canvas.width.toFixed(0), t3 = this._renderService.dimensions.css.canvas.height.toFixed(0);
                this.coreService.triggerDataEvent(`${D.C0.ESC}[4;${t3};${e4}t`);
                break;
              case T.WindowsOptionsReportType.GET_CELL_SIZE_PIXELS:
                const i3 = this._renderService.dimensions.css.cell.width.toFixed(0), s3 = this._renderService.dimensions.css.cell.height.toFixed(0);
                this.coreService.triggerDataEvent(`${D.C0.ESC}[6;${s3};${i3}t`);
            }
          }
          cancel(e3, t3) {
            if (this.options.cancelEvents || t3) return e3.preventDefault(), e3.stopPropagation(), false;
          }
        }
        t2.Terminal = P;
      }, 9924: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.TimeBasedDebouncer = void 0, t2.TimeBasedDebouncer = class {
          constructor(e3, t3 = 1e3) {
            this._renderCallback = e3, this._debounceThresholdMS = t3, this._lastRefreshMs = 0, this._additionalRefreshRequested = false;
          }
          dispose() {
            this._refreshTimeoutID && clearTimeout(this._refreshTimeoutID);
          }
          refresh(e3, t3, i2) {
            this._rowCount = i2, e3 = void 0 !== e3 ? e3 : 0, t3 = void 0 !== t3 ? t3 : this._rowCount - 1, this._rowStart = void 0 !== this._rowStart ? Math.min(this._rowStart, e3) : e3, this._rowEnd = void 0 !== this._rowEnd ? Math.max(this._rowEnd, t3) : t3;
            const s2 = Date.now();
            if (s2 - this._lastRefreshMs >= this._debounceThresholdMS) this._lastRefreshMs = s2, this._innerRefresh();
            else if (!this._additionalRefreshRequested) {
              const e4 = s2 - this._lastRefreshMs, t4 = this._debounceThresholdMS - e4;
              this._additionalRefreshRequested = true, this._refreshTimeoutID = window.setTimeout((() => {
                this._lastRefreshMs = Date.now(), this._innerRefresh(), this._additionalRefreshRequested = false, this._refreshTimeoutID = void 0;
              }), t4);
            }
          }
          _innerRefresh() {
            if (void 0 === this._rowStart || void 0 === this._rowEnd || void 0 === this._rowCount) return;
            const e3 = Math.max(this._rowStart, 0), t3 = Math.min(this._rowEnd, this._rowCount - 1);
            this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e3, t3);
          }
        };
      }, 1680: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Viewport = void 0;
        const n = i2(3656), o = i2(4725), a = i2(8460), h = i2(844), c = i2(2585);
        let l = t2.Viewport = class extends h.Disposable {
          constructor(e3, t3, i3, s3, r2, o2, h2, c2) {
            super(), this._viewportElement = e3, this._scrollArea = t3, this._bufferService = i3, this._optionsService = s3, this._charSizeService = r2, this._renderService = o2, this._coreBrowserService = h2, this.scrollBarWidth = 0, this._currentRowHeight = 0, this._currentDeviceCellHeight = 0, this._lastRecordedBufferLength = 0, this._lastRecordedViewportHeight = 0, this._lastRecordedBufferHeight = 0, this._lastTouchY = 0, this._lastScrollTop = 0, this._wheelPartialScroll = 0, this._refreshAnimationFrame = null, this._ignoreNextScrollEvent = false, this._smoothScrollState = { startTime: 0, origin: -1, target: -1 }, this._onRequestScrollLines = this.register(new a.EventEmitter()), this.onRequestScrollLines = this._onRequestScrollLines.event, this.scrollBarWidth = this._viewportElement.offsetWidth - this._scrollArea.offsetWidth || 15, this.register((0, n.addDisposableDomListener)(this._viewportElement, "scroll", this._handleScroll.bind(this))), this._activeBuffer = this._bufferService.buffer, this.register(this._bufferService.buffers.onBufferActivate(((e4) => this._activeBuffer = e4.activeBuffer))), this._renderDimensions = this._renderService.dimensions, this.register(this._renderService.onDimensionsChange(((e4) => this._renderDimensions = e4))), this._handleThemeChange(c2.colors), this.register(c2.onChangeColors(((e4) => this._handleThemeChange(e4)))), this.register(this._optionsService.onSpecificOptionChange("scrollback", (() => this.syncScrollArea()))), setTimeout((() => this.syncScrollArea()));
          }
          _handleThemeChange(e3) {
            this._viewportElement.style.backgroundColor = e3.background.css;
          }
          reset() {
            this._currentRowHeight = 0, this._currentDeviceCellHeight = 0, this._lastRecordedBufferLength = 0, this._lastRecordedViewportHeight = 0, this._lastRecordedBufferHeight = 0, this._lastTouchY = 0, this._lastScrollTop = 0, this._coreBrowserService.window.requestAnimationFrame((() => this.syncScrollArea()));
          }
          _refresh(e3) {
            if (e3) return this._innerRefresh(), void (null !== this._refreshAnimationFrame && this._coreBrowserService.window.cancelAnimationFrame(this._refreshAnimationFrame));
            null === this._refreshAnimationFrame && (this._refreshAnimationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._innerRefresh())));
          }
          _innerRefresh() {
            if (this._charSizeService.height > 0) {
              this._currentRowHeight = this._renderDimensions.device.cell.height / this._coreBrowserService.dpr, this._currentDeviceCellHeight = this._renderDimensions.device.cell.height, this._lastRecordedViewportHeight = this._viewportElement.offsetHeight;
              const e4 = Math.round(this._currentRowHeight * this._lastRecordedBufferLength) + (this._lastRecordedViewportHeight - this._renderDimensions.css.canvas.height);
              this._lastRecordedBufferHeight !== e4 && (this._lastRecordedBufferHeight = e4, this._scrollArea.style.height = this._lastRecordedBufferHeight + "px");
            }
            const e3 = this._bufferService.buffer.ydisp * this._currentRowHeight;
            this._viewportElement.scrollTop !== e3 && (this._ignoreNextScrollEvent = true, this._viewportElement.scrollTop = e3), this._refreshAnimationFrame = null;
          }
          syncScrollArea(e3 = false) {
            if (this._lastRecordedBufferLength !== this._bufferService.buffer.lines.length) return this._lastRecordedBufferLength = this._bufferService.buffer.lines.length, void this._refresh(e3);
            this._lastRecordedViewportHeight === this._renderService.dimensions.css.canvas.height && this._lastScrollTop === this._activeBuffer.ydisp * this._currentRowHeight && this._renderDimensions.device.cell.height === this._currentDeviceCellHeight || this._refresh(e3);
          }
          _handleScroll(e3) {
            if (this._lastScrollTop = this._viewportElement.scrollTop, !this._viewportElement.offsetParent) return;
            if (this._ignoreNextScrollEvent) return this._ignoreNextScrollEvent = false, void this._onRequestScrollLines.fire({ amount: 0, suppressScrollEvent: true });
            const t3 = Math.round(this._lastScrollTop / this._currentRowHeight) - this._bufferService.buffer.ydisp;
            this._onRequestScrollLines.fire({ amount: t3, suppressScrollEvent: true });
          }
          _smoothScroll() {
            if (this._isDisposed || -1 === this._smoothScrollState.origin || -1 === this._smoothScrollState.target) return;
            const e3 = this._smoothScrollPercent();
            this._viewportElement.scrollTop = this._smoothScrollState.origin + Math.round(e3 * (this._smoothScrollState.target - this._smoothScrollState.origin)), e3 < 1 ? this._coreBrowserService.window.requestAnimationFrame((() => this._smoothScroll())) : this._clearSmoothScrollState();
          }
          _smoothScrollPercent() {
            return this._optionsService.rawOptions.smoothScrollDuration && this._smoothScrollState.startTime ? Math.max(Math.min((Date.now() - this._smoothScrollState.startTime) / this._optionsService.rawOptions.smoothScrollDuration, 1), 0) : 1;
          }
          _clearSmoothScrollState() {
            this._smoothScrollState.startTime = 0, this._smoothScrollState.origin = -1, this._smoothScrollState.target = -1;
          }
          _bubbleScroll(e3, t3) {
            const i3 = this._viewportElement.scrollTop + this._lastRecordedViewportHeight;
            return !(t3 < 0 && 0 !== this._viewportElement.scrollTop || t3 > 0 && i3 < this._lastRecordedBufferHeight) || (e3.cancelable && e3.preventDefault(), false);
          }
          handleWheel(e3) {
            const t3 = this._getPixelsScrolled(e3);
            return 0 !== t3 && (this._optionsService.rawOptions.smoothScrollDuration ? (this._smoothScrollState.startTime = Date.now(), this._smoothScrollPercent() < 1 ? (this._smoothScrollState.origin = this._viewportElement.scrollTop, -1 === this._smoothScrollState.target ? this._smoothScrollState.target = this._viewportElement.scrollTop + t3 : this._smoothScrollState.target += t3, this._smoothScrollState.target = Math.max(Math.min(this._smoothScrollState.target, this._viewportElement.scrollHeight), 0), this._smoothScroll()) : this._clearSmoothScrollState()) : this._viewportElement.scrollTop += t3, this._bubbleScroll(e3, t3));
          }
          scrollLines(e3) {
            if (0 !== e3) if (this._optionsService.rawOptions.smoothScrollDuration) {
              const t3 = e3 * this._currentRowHeight;
              this._smoothScrollState.startTime = Date.now(), this._smoothScrollPercent() < 1 ? (this._smoothScrollState.origin = this._viewportElement.scrollTop, this._smoothScrollState.target = this._smoothScrollState.origin + t3, this._smoothScrollState.target = Math.max(Math.min(this._smoothScrollState.target, this._viewportElement.scrollHeight), 0), this._smoothScroll()) : this._clearSmoothScrollState();
            } else this._onRequestScrollLines.fire({ amount: e3, suppressScrollEvent: false });
          }
          _getPixelsScrolled(e3) {
            if (0 === e3.deltaY || e3.shiftKey) return 0;
            let t3 = this._applyScrollModifier(e3.deltaY, e3);
            return e3.deltaMode === WheelEvent.DOM_DELTA_LINE ? t3 *= this._currentRowHeight : e3.deltaMode === WheelEvent.DOM_DELTA_PAGE && (t3 *= this._currentRowHeight * this._bufferService.rows), t3;
          }
          getBufferElements(e3, t3) {
            let i3, s3 = "";
            const r2 = [], n2 = t3 ?? this._bufferService.buffer.lines.length, o2 = this._bufferService.buffer.lines;
            for (let t4 = e3; t4 < n2; t4++) {
              const e4 = o2.get(t4);
              if (!e4) continue;
              const n3 = o2.get(t4 + 1)?.isWrapped;
              if (s3 += e4.translateToString(!n3), !n3 || t4 === o2.length - 1) {
                const e5 = document.createElement("div");
                e5.textContent = s3, r2.push(e5), s3.length > 0 && (i3 = e5), s3 = "";
              }
            }
            return { bufferElements: r2, cursorElement: i3 };
          }
          getLinesScrolled(e3) {
            if (0 === e3.deltaY || e3.shiftKey) return 0;
            let t3 = this._applyScrollModifier(e3.deltaY, e3);
            return e3.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? (t3 /= this._currentRowHeight + 0, this._wheelPartialScroll += t3, t3 = Math.floor(Math.abs(this._wheelPartialScroll)) * (this._wheelPartialScroll > 0 ? 1 : -1), this._wheelPartialScroll %= 1) : e3.deltaMode === WheelEvent.DOM_DELTA_PAGE && (t3 *= this._bufferService.rows), t3;
          }
          _applyScrollModifier(e3, t3) {
            const i3 = this._optionsService.rawOptions.fastScrollModifier;
            return "alt" === i3 && t3.altKey || "ctrl" === i3 && t3.ctrlKey || "shift" === i3 && t3.shiftKey ? e3 * this._optionsService.rawOptions.fastScrollSensitivity * this._optionsService.rawOptions.scrollSensitivity : e3 * this._optionsService.rawOptions.scrollSensitivity;
          }
          handleTouchStart(e3) {
            this._lastTouchY = e3.touches[0].pageY;
          }
          handleTouchMove(e3) {
            const t3 = this._lastTouchY - e3.touches[0].pageY;
            return this._lastTouchY = e3.touches[0].pageY, 0 !== t3 && (this._viewportElement.scrollTop += t3, this._bubbleScroll(e3, t3));
          }
        };
        t2.Viewport = l = s2([r(2, c.IBufferService), r(3, c.IOptionsService), r(4, o.ICharSizeService), r(5, o.IRenderService), r(6, o.ICoreBrowserService), r(7, o.IThemeService)], l);
      }, 3107: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferDecorationRenderer = void 0;
        const n = i2(4725), o = i2(844), a = i2(2585);
        let h = t2.BufferDecorationRenderer = class extends o.Disposable {
          constructor(e3, t3, i3, s3, r2) {
            super(), this._screenElement = e3, this._bufferService = t3, this._coreBrowserService = i3, this._decorationService = s3, this._renderService = r2, this._decorationElements = /* @__PURE__ */ new Map(), this._altBufferIsActive = false, this._dimensionsChanged = false, this._container = document.createElement("div"), this._container.classList.add("xterm-decoration-container"), this._screenElement.appendChild(this._container), this.register(this._renderService.onRenderedViewportChange((() => this._doRefreshDecorations()))), this.register(this._renderService.onDimensionsChange((() => {
              this._dimensionsChanged = true, this._queueRefresh();
            }))), this.register(this._coreBrowserService.onDprChange((() => this._queueRefresh()))), this.register(this._bufferService.buffers.onBufferActivate((() => {
              this._altBufferIsActive = this._bufferService.buffer === this._bufferService.buffers.alt;
            }))), this.register(this._decorationService.onDecorationRegistered((() => this._queueRefresh()))), this.register(this._decorationService.onDecorationRemoved(((e4) => this._removeDecoration(e4)))), this.register((0, o.toDisposable)((() => {
              this._container.remove(), this._decorationElements.clear();
            })));
          }
          _queueRefresh() {
            void 0 === this._animationFrame && (this._animationFrame = this._renderService.addRefreshCallback((() => {
              this._doRefreshDecorations(), this._animationFrame = void 0;
            })));
          }
          _doRefreshDecorations() {
            for (const e3 of this._decorationService.decorations) this._renderDecoration(e3);
            this._dimensionsChanged = false;
          }
          _renderDecoration(e3) {
            this._refreshStyle(e3), this._dimensionsChanged && this._refreshXPosition(e3);
          }
          _createElement(e3) {
            const t3 = this._coreBrowserService.mainDocument.createElement("div");
            t3.classList.add("xterm-decoration"), t3.classList.toggle("xterm-decoration-top-layer", "top" === e3?.options?.layer), t3.style.width = `${Math.round((e3.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`, t3.style.height = (e3.options.height || 1) * this._renderService.dimensions.css.cell.height + "px", t3.style.top = (e3.marker.line - this._bufferService.buffers.active.ydisp) * this._renderService.dimensions.css.cell.height + "px", t3.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`;
            const i3 = e3.options.x ?? 0;
            return i3 && i3 > this._bufferService.cols && (t3.style.display = "none"), this._refreshXPosition(e3, t3), t3;
          }
          _refreshStyle(e3) {
            const t3 = e3.marker.line - this._bufferService.buffers.active.ydisp;
            if (t3 < 0 || t3 >= this._bufferService.rows) e3.element && (e3.element.style.display = "none", e3.onRenderEmitter.fire(e3.element));
            else {
              let i3 = this._decorationElements.get(e3);
              i3 || (i3 = this._createElement(e3), e3.element = i3, this._decorationElements.set(e3, i3), this._container.appendChild(i3), e3.onDispose((() => {
                this._decorationElements.delete(e3), i3.remove();
              }))), i3.style.top = t3 * this._renderService.dimensions.css.cell.height + "px", i3.style.display = this._altBufferIsActive ? "none" : "block", e3.onRenderEmitter.fire(i3);
            }
          }
          _refreshXPosition(e3, t3 = e3.element) {
            if (!t3) return;
            const i3 = e3.options.x ?? 0;
            "right" === (e3.options.anchor || "left") ? t3.style.right = i3 ? i3 * this._renderService.dimensions.css.cell.width + "px" : "" : t3.style.left = i3 ? i3 * this._renderService.dimensions.css.cell.width + "px" : "";
          }
          _removeDecoration(e3) {
            this._decorationElements.get(e3)?.remove(), this._decorationElements.delete(e3), e3.dispose();
          }
        };
        t2.BufferDecorationRenderer = h = s2([r(1, a.IBufferService), r(2, n.ICoreBrowserService), r(3, a.IDecorationService), r(4, n.IRenderService)], h);
      }, 5871: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ColorZoneStore = void 0, t2.ColorZoneStore = class {
          constructor() {
            this._zones = [], this._zonePool = [], this._zonePoolIndex = 0, this._linePadding = { full: 0, left: 0, center: 0, right: 0 };
          }
          get zones() {
            return this._zonePool.length = Math.min(this._zonePool.length, this._zones.length), this._zones;
          }
          clear() {
            this._zones.length = 0, this._zonePoolIndex = 0;
          }
          addDecoration(e3) {
            if (e3.options.overviewRulerOptions) {
              for (const t3 of this._zones) if (t3.color === e3.options.overviewRulerOptions.color && t3.position === e3.options.overviewRulerOptions.position) {
                if (this._lineIntersectsZone(t3, e3.marker.line)) return;
                if (this._lineAdjacentToZone(t3, e3.marker.line, e3.options.overviewRulerOptions.position)) return void this._addLineToZone(t3, e3.marker.line);
              }
              if (this._zonePoolIndex < this._zonePool.length) return this._zonePool[this._zonePoolIndex].color = e3.options.overviewRulerOptions.color, this._zonePool[this._zonePoolIndex].position = e3.options.overviewRulerOptions.position, this._zonePool[this._zonePoolIndex].startBufferLine = e3.marker.line, this._zonePool[this._zonePoolIndex].endBufferLine = e3.marker.line, void this._zones.push(this._zonePool[this._zonePoolIndex++]);
              this._zones.push({ color: e3.options.overviewRulerOptions.color, position: e3.options.overviewRulerOptions.position, startBufferLine: e3.marker.line, endBufferLine: e3.marker.line }), this._zonePool.push(this._zones[this._zones.length - 1]), this._zonePoolIndex++;
            }
          }
          setPadding(e3) {
            this._linePadding = e3;
          }
          _lineIntersectsZone(e3, t3) {
            return t3 >= e3.startBufferLine && t3 <= e3.endBufferLine;
          }
          _lineAdjacentToZone(e3, t3, i2) {
            return t3 >= e3.startBufferLine - this._linePadding[i2 || "full"] && t3 <= e3.endBufferLine + this._linePadding[i2 || "full"];
          }
          _addLineToZone(e3, t3) {
            e3.startBufferLine = Math.min(e3.startBufferLine, t3), e3.endBufferLine = Math.max(e3.endBufferLine, t3);
          }
        };
      }, 5744: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.OverviewRulerRenderer = void 0;
        const n = i2(5871), o = i2(4725), a = i2(844), h = i2(2585), c = { full: 0, left: 0, center: 0, right: 0 }, l = { full: 0, left: 0, center: 0, right: 0 }, d = { full: 0, left: 0, center: 0, right: 0 };
        let _ = t2.OverviewRulerRenderer = class extends a.Disposable {
          get _width() {
            return this._optionsService.options.overviewRulerWidth || 0;
          }
          constructor(e3, t3, i3, s3, r2, o2, h2) {
            super(), this._viewportElement = e3, this._screenElement = t3, this._bufferService = i3, this._decorationService = s3, this._renderService = r2, this._optionsService = o2, this._coreBrowserService = h2, this._colorZoneStore = new n.ColorZoneStore(), this._shouldUpdateDimensions = true, this._shouldUpdateAnchor = true, this._lastKnownBufferLength = 0, this._canvas = this._coreBrowserService.mainDocument.createElement("canvas"), this._canvas.classList.add("xterm-decoration-overview-ruler"), this._refreshCanvasDimensions(), this._viewportElement.parentElement?.insertBefore(this._canvas, this._viewportElement);
            const c2 = this._canvas.getContext("2d");
            if (!c2) throw new Error("Ctx cannot be null");
            this._ctx = c2, this._registerDecorationListeners(), this._registerBufferChangeListeners(), this._registerDimensionChangeListeners(), this.register((0, a.toDisposable)((() => {
              this._canvas?.remove();
            })));
          }
          _registerDecorationListeners() {
            this.register(this._decorationService.onDecorationRegistered((() => this._queueRefresh(void 0, true)))), this.register(this._decorationService.onDecorationRemoved((() => this._queueRefresh(void 0, true))));
          }
          _registerBufferChangeListeners() {
            this.register(this._renderService.onRenderedViewportChange((() => this._queueRefresh()))), this.register(this._bufferService.buffers.onBufferActivate((() => {
              this._canvas.style.display = this._bufferService.buffer === this._bufferService.buffers.alt ? "none" : "block";
            }))), this.register(this._bufferService.onScroll((() => {
              this._lastKnownBufferLength !== this._bufferService.buffers.normal.lines.length && (this._refreshDrawHeightConstants(), this._refreshColorZonePadding());
            })));
          }
          _registerDimensionChangeListeners() {
            this.register(this._renderService.onRender((() => {
              this._containerHeight && this._containerHeight === this._screenElement.clientHeight || (this._queueRefresh(true), this._containerHeight = this._screenElement.clientHeight);
            }))), this.register(this._optionsService.onSpecificOptionChange("overviewRulerWidth", (() => this._queueRefresh(true)))), this.register(this._coreBrowserService.onDprChange((() => this._queueRefresh(true)))), this._queueRefresh(true);
          }
          _refreshDrawConstants() {
            const e3 = Math.floor(this._canvas.width / 3), t3 = Math.ceil(this._canvas.width / 3);
            l.full = this._canvas.width, l.left = e3, l.center = t3, l.right = e3, this._refreshDrawHeightConstants(), d.full = 0, d.left = 0, d.center = l.left, d.right = l.left + l.center;
          }
          _refreshDrawHeightConstants() {
            c.full = Math.round(2 * this._coreBrowserService.dpr);
            const e3 = this._canvas.height / this._bufferService.buffer.lines.length, t3 = Math.round(Math.max(Math.min(e3, 12), 6) * this._coreBrowserService.dpr);
            c.left = t3, c.center = t3, c.right = t3;
          }
          _refreshColorZonePadding() {
            this._colorZoneStore.setPadding({ full: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * c.full), left: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * c.left), center: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * c.center), right: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * c.right) }), this._lastKnownBufferLength = this._bufferService.buffers.normal.lines.length;
          }
          _refreshCanvasDimensions() {
            this._canvas.style.width = `${this._width}px`, this._canvas.width = Math.round(this._width * this._coreBrowserService.dpr), this._canvas.style.height = `${this._screenElement.clientHeight}px`, this._canvas.height = Math.round(this._screenElement.clientHeight * this._coreBrowserService.dpr), this._refreshDrawConstants(), this._refreshColorZonePadding();
          }
          _refreshDecorations() {
            this._shouldUpdateDimensions && this._refreshCanvasDimensions(), this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height), this._colorZoneStore.clear();
            for (const e4 of this._decorationService.decorations) this._colorZoneStore.addDecoration(e4);
            this._ctx.lineWidth = 1;
            const e3 = this._colorZoneStore.zones;
            for (const t3 of e3) "full" !== t3.position && this._renderColorZone(t3);
            for (const t3 of e3) "full" === t3.position && this._renderColorZone(t3);
            this._shouldUpdateDimensions = false, this._shouldUpdateAnchor = false;
          }
          _renderColorZone(e3) {
            this._ctx.fillStyle = e3.color, this._ctx.fillRect(d[e3.position || "full"], Math.round((this._canvas.height - 1) * (e3.startBufferLine / this._bufferService.buffers.active.lines.length) - c[e3.position || "full"] / 2), l[e3.position || "full"], Math.round((this._canvas.height - 1) * ((e3.endBufferLine - e3.startBufferLine) / this._bufferService.buffers.active.lines.length) + c[e3.position || "full"]));
          }
          _queueRefresh(e3, t3) {
            this._shouldUpdateDimensions = e3 || this._shouldUpdateDimensions, this._shouldUpdateAnchor = t3 || this._shouldUpdateAnchor, void 0 === this._animationFrame && (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => {
              this._refreshDecorations(), this._animationFrame = void 0;
            })));
          }
        };
        t2.OverviewRulerRenderer = _ = s2([r(2, h.IBufferService), r(3, h.IDecorationService), r(4, o.IRenderService), r(5, h.IOptionsService), r(6, o.ICoreBrowserService)], _);
      }, 2950: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CompositionHelper = void 0;
        const n = i2(4725), o = i2(2585), a = i2(2584);
        let h = t2.CompositionHelper = class {
          get isComposing() {
            return this._isComposing;
          }
          constructor(e3, t3, i3, s3, r2, n2) {
            this._textarea = e3, this._compositionView = t3, this._bufferService = i3, this._optionsService = s3, this._coreService = r2, this._renderService = n2, this._isComposing = false, this._isSendingComposition = false, this._compositionPosition = { start: 0, end: 0 }, this._dataAlreadySent = "";
          }
          compositionstart() {
            this._isComposing = true, this._compositionPosition.start = this._textarea.value.length, this._compositionView.textContent = "", this._dataAlreadySent = "", this._compositionView.classList.add("active");
          }
          compositionupdate(e3) {
            this._compositionView.textContent = e3.data, this.updateCompositionElements(), setTimeout((() => {
              this._compositionPosition.end = this._textarea.value.length;
            }), 0);
          }
          compositionend() {
            this._finalizeComposition(true);
          }
          keydown(e3) {
            if (this._isComposing || this._isSendingComposition) {
              if (229 === e3.keyCode) return false;
              if (16 === e3.keyCode || 17 === e3.keyCode || 18 === e3.keyCode) return false;
              this._finalizeComposition(false);
            }
            return 229 !== e3.keyCode || (this._handleAnyTextareaChanges(), false);
          }
          _finalizeComposition(e3) {
            if (this._compositionView.classList.remove("active"), this._isComposing = false, e3) {
              const e4 = { start: this._compositionPosition.start, end: this._compositionPosition.end };
              this._isSendingComposition = true, setTimeout((() => {
                if (this._isSendingComposition) {
                  let t3;
                  this._isSendingComposition = false, e4.start += this._dataAlreadySent.length, t3 = this._isComposing ? this._textarea.value.substring(e4.start, e4.end) : this._textarea.value.substring(e4.start), t3.length > 0 && this._coreService.triggerDataEvent(t3, true);
                }
              }), 0);
            } else {
              this._isSendingComposition = false;
              const e4 = this._textarea.value.substring(this._compositionPosition.start, this._compositionPosition.end);
              this._coreService.triggerDataEvent(e4, true);
            }
          }
          _handleAnyTextareaChanges() {
            const e3 = this._textarea.value;
            setTimeout((() => {
              if (!this._isComposing) {
                const t3 = this._textarea.value, i3 = t3.replace(e3, "");
                this._dataAlreadySent = i3, t3.length > e3.length ? this._coreService.triggerDataEvent(i3, true) : t3.length < e3.length ? this._coreService.triggerDataEvent(`${a.C0.DEL}`, true) : t3.length === e3.length && t3 !== e3 && this._coreService.triggerDataEvent(t3, true);
              }
            }), 0);
          }
          updateCompositionElements(e3) {
            if (this._isComposing) {
              if (this._bufferService.buffer.isCursorInViewport) {
                const e4 = Math.min(this._bufferService.buffer.x, this._bufferService.cols - 1), t3 = this._renderService.dimensions.css.cell.height, i3 = this._bufferService.buffer.y * this._renderService.dimensions.css.cell.height, s3 = e4 * this._renderService.dimensions.css.cell.width;
                this._compositionView.style.left = s3 + "px", this._compositionView.style.top = i3 + "px", this._compositionView.style.height = t3 + "px", this._compositionView.style.lineHeight = t3 + "px", this._compositionView.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._compositionView.style.fontSize = this._optionsService.rawOptions.fontSize + "px";
                const r2 = this._compositionView.getBoundingClientRect();
                this._textarea.style.left = s3 + "px", this._textarea.style.top = i3 + "px", this._textarea.style.width = Math.max(r2.width, 1) + "px", this._textarea.style.height = Math.max(r2.height, 1) + "px", this._textarea.style.lineHeight = r2.height + "px";
              }
              e3 || setTimeout((() => this.updateCompositionElements(true)), 0);
            }
          }
        };
        t2.CompositionHelper = h = s2([r(2, o.IBufferService), r(3, o.IOptionsService), r(4, o.ICoreService), r(5, n.IRenderService)], h);
      }, 9806: (e2, t2) => {
        function i2(e3, t3, i3) {
          const s2 = i3.getBoundingClientRect(), r = e3.getComputedStyle(i3), n = parseInt(r.getPropertyValue("padding-left")), o = parseInt(r.getPropertyValue("padding-top"));
          return [t3.clientX - s2.left - n, t3.clientY - s2.top - o];
        }
        Object.defineProperty(t2, "__esModule", { value: true }), t2.getCoords = t2.getCoordsRelativeToElement = void 0, t2.getCoordsRelativeToElement = i2, t2.getCoords = function(e3, t3, s2, r, n, o, a, h, c) {
          if (!o) return;
          const l = i2(e3, t3, s2);
          return l ? (l[0] = Math.ceil((l[0] + (c ? a / 2 : 0)) / a), l[1] = Math.ceil(l[1] / h), l[0] = Math.min(Math.max(l[0], 1), r + (c ? 1 : 0)), l[1] = Math.min(Math.max(l[1], 1), n), l) : void 0;
        };
      }, 9504: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.moveToCellSequence = void 0;
        const s2 = i2(2584);
        function r(e3, t3, i3, s3) {
          const r2 = e3 - n(e3, i3), a2 = t3 - n(t3, i3), l = Math.abs(r2 - a2) - (function(e4, t4, i4) {
            let s4 = 0;
            const r3 = e4 - n(e4, i4), a3 = t4 - n(t4, i4);
            for (let n2 = 0; n2 < Math.abs(r3 - a3); n2++) {
              const a4 = "A" === o(e4, t4) ? -1 : 1, h2 = i4.buffer.lines.get(r3 + a4 * n2);
              h2?.isWrapped && s4++;
            }
            return s4;
          })(e3, t3, i3);
          return c(l, h(o(e3, t3), s3));
        }
        function n(e3, t3) {
          let i3 = 0, s3 = t3.buffer.lines.get(e3), r2 = s3?.isWrapped;
          for (; r2 && e3 >= 0 && e3 < t3.rows; ) i3++, s3 = t3.buffer.lines.get(--e3), r2 = s3?.isWrapped;
          return i3;
        }
        function o(e3, t3) {
          return e3 > t3 ? "A" : "B";
        }
        function a(e3, t3, i3, s3, r2, n2) {
          let o2 = e3, a2 = t3, h2 = "";
          for (; o2 !== i3 || a2 !== s3; ) o2 += r2 ? 1 : -1, r2 && o2 > n2.cols - 1 ? (h2 += n2.buffer.translateBufferLineToString(a2, false, e3, o2), o2 = 0, e3 = 0, a2++) : !r2 && o2 < 0 && (h2 += n2.buffer.translateBufferLineToString(a2, false, 0, e3 + 1), o2 = n2.cols - 1, e3 = o2, a2--);
          return h2 + n2.buffer.translateBufferLineToString(a2, false, e3, o2);
        }
        function h(e3, t3) {
          const i3 = t3 ? "O" : "[";
          return s2.C0.ESC + i3 + e3;
        }
        function c(e3, t3) {
          e3 = Math.floor(e3);
          let i3 = "";
          for (let s3 = 0; s3 < e3; s3++) i3 += t3;
          return i3;
        }
        t2.moveToCellSequence = function(e3, t3, i3, s3) {
          const o2 = i3.buffer.x, l = i3.buffer.y;
          if (!i3.buffer.hasScrollback) return (function(e4, t4, i4, s4, o3, l2) {
            return 0 === r(t4, s4, o3, l2).length ? "" : c(a(e4, t4, e4, t4 - n(t4, o3), false, o3).length, h("D", l2));
          })(o2, l, 0, t3, i3, s3) + r(l, t3, i3, s3) + (function(e4, t4, i4, s4, o3, l2) {
            let d2;
            d2 = r(t4, s4, o3, l2).length > 0 ? s4 - n(s4, o3) : t4;
            const _2 = s4, u = (function(e5, t5, i5, s5, o4, a2) {
              let h2;
              return h2 = r(i5, s5, o4, a2).length > 0 ? s5 - n(s5, o4) : t5, e5 < i5 && h2 <= s5 || e5 >= i5 && h2 < s5 ? "C" : "D";
            })(e4, t4, i4, s4, o3, l2);
            return c(a(e4, d2, i4, _2, "C" === u, o3).length, h(u, l2));
          })(o2, l, e3, t3, i3, s3);
          let d;
          if (l === t3) return d = o2 > e3 ? "D" : "C", c(Math.abs(o2 - e3), h(d, s3));
          d = l > t3 ? "D" : "C";
          const _ = Math.abs(l - t3);
          return c((function(e4, t4) {
            return t4.cols - e4;
          })(l > t3 ? e3 : o2, i3) + (_ - 1) * i3.cols + 1 + ((l > t3 ? o2 : e3) - 1), h(d, s3));
        };
      }, 1296: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DomRenderer = void 0;
        const n = i2(3787), o = i2(2550), a = i2(2223), h = i2(6171), c = i2(6052), l = i2(4725), d = i2(8055), _ = i2(8460), u = i2(844), f = i2(2585), v = "xterm-dom-renderer-owner-", p = "xterm-rows", g = "xterm-fg-", m = "xterm-bg-", S = "xterm-focus", C = "xterm-selection";
        let b = 1, w = t2.DomRenderer = class extends u.Disposable {
          constructor(e3, t3, i3, s3, r2, a2, l2, d2, f2, g2, m2, S2, w2) {
            super(), this._terminal = e3, this._document = t3, this._element = i3, this._screenElement = s3, this._viewportElement = r2, this._helperContainer = a2, this._linkifier2 = l2, this._charSizeService = f2, this._optionsService = g2, this._bufferService = m2, this._coreBrowserService = S2, this._themeService = w2, this._terminalClass = b++, this._rowElements = [], this._selectionRenderModel = (0, c.createSelectionRenderModel)(), this.onRequestRedraw = this.register(new _.EventEmitter()).event, this._rowContainer = this._document.createElement("div"), this._rowContainer.classList.add(p), this._rowContainer.style.lineHeight = "normal", this._rowContainer.setAttribute("aria-hidden", "true"), this._refreshRowElements(this._bufferService.cols, this._bufferService.rows), this._selectionContainer = this._document.createElement("div"), this._selectionContainer.classList.add(C), this._selectionContainer.setAttribute("aria-hidden", "true"), this.dimensions = (0, h.createRenderDimensions)(), this._updateDimensions(), this.register(this._optionsService.onOptionChange((() => this._handleOptionsChanged()))), this.register(this._themeService.onChangeColors(((e4) => this._injectCss(e4)))), this._injectCss(this._themeService.colors), this._rowFactory = d2.createInstance(n.DomRendererRowFactory, document), this._element.classList.add(v + this._terminalClass), this._screenElement.appendChild(this._rowContainer), this._screenElement.appendChild(this._selectionContainer), this.register(this._linkifier2.onShowLinkUnderline(((e4) => this._handleLinkHover(e4)))), this.register(this._linkifier2.onHideLinkUnderline(((e4) => this._handleLinkLeave(e4)))), this.register((0, u.toDisposable)((() => {
              this._element.classList.remove(v + this._terminalClass), this._rowContainer.remove(), this._selectionContainer.remove(), this._widthCache.dispose(), this._themeStyleElement.remove(), this._dimensionsStyleElement.remove();
            }))), this._widthCache = new o.WidthCache(this._document, this._helperContainer), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
          }
          _updateDimensions() {
            const e3 = this._coreBrowserService.dpr;
            this.dimensions.device.char.width = this._charSizeService.width * e3, this.dimensions.device.char.height = Math.ceil(this._charSizeService.height * e3), this.dimensions.device.cell.width = this.dimensions.device.char.width + Math.round(this._optionsService.rawOptions.letterSpacing), this.dimensions.device.cell.height = Math.floor(this.dimensions.device.char.height * this._optionsService.rawOptions.lineHeight), this.dimensions.device.char.left = 0, this.dimensions.device.char.top = 0, this.dimensions.device.canvas.width = this.dimensions.device.cell.width * this._bufferService.cols, this.dimensions.device.canvas.height = this.dimensions.device.cell.height * this._bufferService.rows, this.dimensions.css.canvas.width = Math.round(this.dimensions.device.canvas.width / e3), this.dimensions.css.canvas.height = Math.round(this.dimensions.device.canvas.height / e3), this.dimensions.css.cell.width = this.dimensions.css.canvas.width / this._bufferService.cols, this.dimensions.css.cell.height = this.dimensions.css.canvas.height / this._bufferService.rows;
            for (const e4 of this._rowElements) e4.style.width = `${this.dimensions.css.canvas.width}px`, e4.style.height = `${this.dimensions.css.cell.height}px`, e4.style.lineHeight = `${this.dimensions.css.cell.height}px`, e4.style.overflow = "hidden";
            this._dimensionsStyleElement || (this._dimensionsStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._dimensionsStyleElement));
            const t3 = `${this._terminalSelector} .${p} span { display: inline-block; height: 100%; vertical-align: top;}`;
            this._dimensionsStyleElement.textContent = t3, this._selectionContainer.style.height = this._viewportElement.style.height, this._screenElement.style.width = `${this.dimensions.css.canvas.width}px`, this._screenElement.style.height = `${this.dimensions.css.canvas.height}px`;
          }
          _injectCss(e3) {
            this._themeStyleElement || (this._themeStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._themeStyleElement));
            let t3 = `${this._terminalSelector} .${p} { color: ${e3.foreground.css}; font-family: ${this._optionsService.rawOptions.fontFamily}; font-size: ${this._optionsService.rawOptions.fontSize}px; font-kerning: none; white-space: pre}`;
            t3 += `${this._terminalSelector} .${p} .xterm-dim { color: ${d.color.multiplyOpacity(e3.foreground, 0.5).css};}`, t3 += `${this._terminalSelector} span:not(.xterm-bold) { font-weight: ${this._optionsService.rawOptions.fontWeight};}${this._terminalSelector} span.xterm-bold { font-weight: ${this._optionsService.rawOptions.fontWeightBold};}${this._terminalSelector} span.xterm-italic { font-style: italic;}`;
            const i3 = `blink_underline_${this._terminalClass}`, s3 = `blink_bar_${this._terminalClass}`, r2 = `blink_block_${this._terminalClass}`;
            t3 += `@keyframes ${i3} { 50% {  border-bottom-style: hidden; }}`, t3 += `@keyframes ${s3} { 50% {  box-shadow: none; }}`, t3 += `@keyframes ${r2} { 0% {  background-color: ${e3.cursor.css};  color: ${e3.cursorAccent.css}; } 50% {  background-color: inherit;  color: ${e3.cursor.css}; }}`, t3 += `${this._terminalSelector} .${p}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-underline { animation: ${i3} 1s step-end infinite;}${this._terminalSelector} .${p}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-bar { animation: ${s3} 1s step-end infinite;}${this._terminalSelector} .${p}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-block { animation: ${r2} 1s step-end infinite;}${this._terminalSelector} .${p} .xterm-cursor.xterm-cursor-block { background-color: ${e3.cursor.css}; color: ${e3.cursorAccent.css};}${this._terminalSelector} .${p} .xterm-cursor.xterm-cursor-block:not(.xterm-cursor-blink) { background-color: ${e3.cursor.css} !important; color: ${e3.cursorAccent.css} !important;}${this._terminalSelector} .${p} .xterm-cursor.xterm-cursor-outline { outline: 1px solid ${e3.cursor.css}; outline-offset: -1px;}${this._terminalSelector} .${p} .xterm-cursor.xterm-cursor-bar { box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${e3.cursor.css} inset;}${this._terminalSelector} .${p} .xterm-cursor.xterm-cursor-underline { border-bottom: 1px ${e3.cursor.css}; border-bottom-style: solid; height: calc(100% - 1px);}`, t3 += `${this._terminalSelector} .${C} { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none;}${this._terminalSelector}.focus .${C} div { position: absolute; background-color: ${e3.selectionBackgroundOpaque.css};}${this._terminalSelector} .${C} div { position: absolute; background-color: ${e3.selectionInactiveBackgroundOpaque.css};}`;
            for (const [i4, s4] of e3.ansi.entries()) t3 += `${this._terminalSelector} .${g}${i4} { color: ${s4.css}; }${this._terminalSelector} .${g}${i4}.xterm-dim { color: ${d.color.multiplyOpacity(s4, 0.5).css}; }${this._terminalSelector} .${m}${i4} { background-color: ${s4.css}; }`;
            t3 += `${this._terminalSelector} .${g}${a.INVERTED_DEFAULT_COLOR} { color: ${d.color.opaque(e3.background).css}; }${this._terminalSelector} .${g}${a.INVERTED_DEFAULT_COLOR}.xterm-dim { color: ${d.color.multiplyOpacity(d.color.opaque(e3.background), 0.5).css}; }${this._terminalSelector} .${m}${a.INVERTED_DEFAULT_COLOR} { background-color: ${e3.foreground.css}; }`, this._themeStyleElement.textContent = t3;
          }
          _setDefaultSpacing() {
            const e3 = this.dimensions.css.cell.width - this._widthCache.get("W", false, false);
            this._rowContainer.style.letterSpacing = `${e3}px`, this._rowFactory.defaultSpacing = e3;
          }
          handleDevicePixelRatioChange() {
            this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
          }
          _refreshRowElements(e3, t3) {
            for (let e4 = this._rowElements.length; e4 <= t3; e4++) {
              const e5 = this._document.createElement("div");
              this._rowContainer.appendChild(e5), this._rowElements.push(e5);
            }
            for (; this._rowElements.length > t3; ) this._rowContainer.removeChild(this._rowElements.pop());
          }
          handleResize(e3, t3) {
            this._refreshRowElements(e3, t3), this._updateDimensions(), this.handleSelectionChanged(this._selectionRenderModel.selectionStart, this._selectionRenderModel.selectionEnd, this._selectionRenderModel.columnSelectMode);
          }
          handleCharSizeChanged() {
            this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
          }
          handleBlur() {
            this._rowContainer.classList.remove(S), this.renderRows(0, this._bufferService.rows - 1);
          }
          handleFocus() {
            this._rowContainer.classList.add(S), this.renderRows(this._bufferService.buffer.y, this._bufferService.buffer.y);
          }
          handleSelectionChanged(e3, t3, i3) {
            if (this._selectionContainer.replaceChildren(), this._rowFactory.handleSelectionChanged(e3, t3, i3), this.renderRows(0, this._bufferService.rows - 1), !e3 || !t3) return;
            this._selectionRenderModel.update(this._terminal, e3, t3, i3);
            const s3 = this._selectionRenderModel.viewportStartRow, r2 = this._selectionRenderModel.viewportEndRow, n2 = this._selectionRenderModel.viewportCappedStartRow, o2 = this._selectionRenderModel.viewportCappedEndRow;
            if (n2 >= this._bufferService.rows || o2 < 0) return;
            const a2 = this._document.createDocumentFragment();
            if (i3) {
              const i4 = e3[0] > t3[0];
              a2.appendChild(this._createSelectionElement(n2, i4 ? t3[0] : e3[0], i4 ? e3[0] : t3[0], o2 - n2 + 1));
            } else {
              const i4 = s3 === n2 ? e3[0] : 0, h2 = n2 === r2 ? t3[0] : this._bufferService.cols;
              a2.appendChild(this._createSelectionElement(n2, i4, h2));
              const c2 = o2 - n2 - 1;
              if (a2.appendChild(this._createSelectionElement(n2 + 1, 0, this._bufferService.cols, c2)), n2 !== o2) {
                const e4 = r2 === o2 ? t3[0] : this._bufferService.cols;
                a2.appendChild(this._createSelectionElement(o2, 0, e4));
              }
            }
            this._selectionContainer.appendChild(a2);
          }
          _createSelectionElement(e3, t3, i3, s3 = 1) {
            const r2 = this._document.createElement("div"), n2 = t3 * this.dimensions.css.cell.width;
            let o2 = this.dimensions.css.cell.width * (i3 - t3);
            return n2 + o2 > this.dimensions.css.canvas.width && (o2 = this.dimensions.css.canvas.width - n2), r2.style.height = s3 * this.dimensions.css.cell.height + "px", r2.style.top = e3 * this.dimensions.css.cell.height + "px", r2.style.left = `${n2}px`, r2.style.width = `${o2}px`, r2;
          }
          handleCursorMove() {
          }
          _handleOptionsChanged() {
            this._updateDimensions(), this._injectCss(this._themeService.colors), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
          }
          clear() {
            for (const e3 of this._rowElements) e3.replaceChildren();
          }
          renderRows(e3, t3) {
            const i3 = this._bufferService.buffer, s3 = i3.ybase + i3.y, r2 = Math.min(i3.x, this._bufferService.cols - 1), n2 = this._optionsService.rawOptions.cursorBlink, o2 = this._optionsService.rawOptions.cursorStyle, a2 = this._optionsService.rawOptions.cursorInactiveStyle;
            for (let h2 = e3; h2 <= t3; h2++) {
              const e4 = h2 + i3.ydisp, t4 = this._rowElements[h2], c2 = i3.lines.get(e4);
              if (!t4 || !c2) break;
              t4.replaceChildren(...this._rowFactory.createRow(c2, e4, e4 === s3, o2, a2, r2, n2, this.dimensions.css.cell.width, this._widthCache, -1, -1));
            }
          }
          get _terminalSelector() {
            return `.${v}${this._terminalClass}`;
          }
          _handleLinkHover(e3) {
            this._setCellUnderline(e3.x1, e3.x2, e3.y1, e3.y2, e3.cols, true);
          }
          _handleLinkLeave(e3) {
            this._setCellUnderline(e3.x1, e3.x2, e3.y1, e3.y2, e3.cols, false);
          }
          _setCellUnderline(e3, t3, i3, s3, r2, n2) {
            i3 < 0 && (e3 = 0), s3 < 0 && (t3 = 0);
            const o2 = this._bufferService.rows - 1;
            i3 = Math.max(Math.min(i3, o2), 0), s3 = Math.max(Math.min(s3, o2), 0), r2 = Math.min(r2, this._bufferService.cols);
            const a2 = this._bufferService.buffer, h2 = a2.ybase + a2.y, c2 = Math.min(a2.x, r2 - 1), l2 = this._optionsService.rawOptions.cursorBlink, d2 = this._optionsService.rawOptions.cursorStyle, _2 = this._optionsService.rawOptions.cursorInactiveStyle;
            for (let o3 = i3; o3 <= s3; ++o3) {
              const u2 = o3 + a2.ydisp, f2 = this._rowElements[o3], v2 = a2.lines.get(u2);
              if (!f2 || !v2) break;
              f2.replaceChildren(...this._rowFactory.createRow(v2, u2, u2 === h2, d2, _2, c2, l2, this.dimensions.css.cell.width, this._widthCache, n2 ? o3 === i3 ? e3 : 0 : -1, n2 ? (o3 === s3 ? t3 : r2) - 1 : -1));
            }
          }
        };
        t2.DomRenderer = w = s2([r(7, f.IInstantiationService), r(8, l.ICharSizeService), r(9, f.IOptionsService), r(10, f.IBufferService), r(11, l.ICoreBrowserService), r(12, l.IThemeService)], w);
      }, 3787: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DomRendererRowFactory = void 0;
        const n = i2(2223), o = i2(643), a = i2(511), h = i2(2585), c = i2(8055), l = i2(4725), d = i2(4269), _ = i2(6171), u = i2(3734);
        let f = t2.DomRendererRowFactory = class {
          constructor(e3, t3, i3, s3, r2, n2, o2) {
            this._document = e3, this._characterJoinerService = t3, this._optionsService = i3, this._coreBrowserService = s3, this._coreService = r2, this._decorationService = n2, this._themeService = o2, this._workCell = new a.CellData(), this._columnSelectMode = false, this.defaultSpacing = 0;
          }
          handleSelectionChanged(e3, t3, i3) {
            this._selectionStart = e3, this._selectionEnd = t3, this._columnSelectMode = i3;
          }
          createRow(e3, t3, i3, s3, r2, a2, h2, l2, _2, f2, p) {
            const g = [], m = this._characterJoinerService.getJoinedCharacters(t3), S = this._themeService.colors;
            let C, b = e3.getNoBgTrimmedLength();
            i3 && b < a2 + 1 && (b = a2 + 1);
            let w = 0, y = "", E = 0, k = 0, L = 0, D = false, R = 0, x = false, A = 0;
            const B = [], T = -1 !== f2 && -1 !== p;
            for (let M = 0; M < b; M++) {
              e3.loadCell(M, this._workCell);
              let b2 = this._workCell.getWidth();
              if (0 === b2) continue;
              let O = false, P = M, I = this._workCell;
              if (m.length > 0 && M === m[0][0]) {
                O = true;
                const t4 = m.shift();
                I = new d.JoinedCellData(this._workCell, e3.translateToString(true, t4[0], t4[1]), t4[1] - t4[0]), P = t4[1] - 1, b2 = I.getWidth();
              }
              const H = this._isCellInSelection(M, t3), F = i3 && M === a2, W = T && M >= f2 && M <= p;
              let U = false;
              this._decorationService.forEachDecorationAtCell(M, t3, void 0, ((e4) => {
                U = true;
              }));
              let N = I.getChars() || o.WHITESPACE_CELL_CHAR;
              if (" " === N && (I.isUnderline() || I.isOverline()) && (N = "\xA0"), A = b2 * l2 - _2.get(N, I.isBold(), I.isItalic()), C) {
                if (w && (H && x || !H && !x && I.bg === E) && (H && x && S.selectionForeground || I.fg === k) && I.extended.ext === L && W === D && A === R && !F && !O && !U) {
                  I.isInvisible() ? y += o.WHITESPACE_CELL_CHAR : y += N, w++;
                  continue;
                }
                w && (C.textContent = y), C = this._document.createElement("span"), w = 0, y = "";
              } else C = this._document.createElement("span");
              if (E = I.bg, k = I.fg, L = I.extended.ext, D = W, R = A, x = H, O && a2 >= M && a2 <= P && (a2 = M), !this._coreService.isCursorHidden && F && this._coreService.isCursorInitialized) {
                if (B.push("xterm-cursor"), this._coreBrowserService.isFocused) h2 && B.push("xterm-cursor-blink"), B.push("bar" === s3 ? "xterm-cursor-bar" : "underline" === s3 ? "xterm-cursor-underline" : "xterm-cursor-block");
                else if (r2) switch (r2) {
                  case "outline":
                    B.push("xterm-cursor-outline");
                    break;
                  case "block":
                    B.push("xterm-cursor-block");
                    break;
                  case "bar":
                    B.push("xterm-cursor-bar");
                    break;
                  case "underline":
                    B.push("xterm-cursor-underline");
                }
              }
              if (I.isBold() && B.push("xterm-bold"), I.isItalic() && B.push("xterm-italic"), I.isDim() && B.push("xterm-dim"), y = I.isInvisible() ? o.WHITESPACE_CELL_CHAR : I.getChars() || o.WHITESPACE_CELL_CHAR, I.isUnderline() && (B.push(`xterm-underline-${I.extended.underlineStyle}`), " " === y && (y = "\xA0"), !I.isUnderlineColorDefault())) if (I.isUnderlineColorRGB()) C.style.textDecorationColor = `rgb(${u.AttributeData.toColorRGB(I.getUnderlineColor()).join(",")})`;
              else {
                let e4 = I.getUnderlineColor();
                this._optionsService.rawOptions.drawBoldTextInBrightColors && I.isBold() && e4 < 8 && (e4 += 8), C.style.textDecorationColor = S.ansi[e4].css;
              }
              I.isOverline() && (B.push("xterm-overline"), " " === y && (y = "\xA0")), I.isStrikethrough() && B.push("xterm-strikethrough"), W && (C.style.textDecoration = "underline");
              let $ = I.getFgColor(), j = I.getFgColorMode(), z = I.getBgColor(), K = I.getBgColorMode();
              const q = !!I.isInverse();
              if (q) {
                const e4 = $;
                $ = z, z = e4;
                const t4 = j;
                j = K, K = t4;
              }
              let V, G, X, J = false;
              switch (this._decorationService.forEachDecorationAtCell(M, t3, void 0, ((e4) => {
                "top" !== e4.options.layer && J || (e4.backgroundColorRGB && (K = 50331648, z = e4.backgroundColorRGB.rgba >> 8 & 16777215, V = e4.backgroundColorRGB), e4.foregroundColorRGB && (j = 50331648, $ = e4.foregroundColorRGB.rgba >> 8 & 16777215, G = e4.foregroundColorRGB), J = "top" === e4.options.layer);
              })), !J && H && (V = this._coreBrowserService.isFocused ? S.selectionBackgroundOpaque : S.selectionInactiveBackgroundOpaque, z = V.rgba >> 8 & 16777215, K = 50331648, J = true, S.selectionForeground && (j = 50331648, $ = S.selectionForeground.rgba >> 8 & 16777215, G = S.selectionForeground)), J && B.push("xterm-decoration-top"), K) {
                case 16777216:
                case 33554432:
                  X = S.ansi[z], B.push(`xterm-bg-${z}`);
                  break;
                case 50331648:
                  X = c.channels.toColor(z >> 16, z >> 8 & 255, 255 & z), this._addStyle(C, `background-color:#${v((z >>> 0).toString(16), "0", 6)}`);
                  break;
                default:
                  q ? (X = S.foreground, B.push(`xterm-bg-${n.INVERTED_DEFAULT_COLOR}`)) : X = S.background;
              }
              switch (V || I.isDim() && (V = c.color.multiplyOpacity(X, 0.5)), j) {
                case 16777216:
                case 33554432:
                  I.isBold() && $ < 8 && this._optionsService.rawOptions.drawBoldTextInBrightColors && ($ += 8), this._applyMinimumContrast(C, X, S.ansi[$], I, V, void 0) || B.push(`xterm-fg-${$}`);
                  break;
                case 50331648:
                  const e4 = c.channels.toColor($ >> 16 & 255, $ >> 8 & 255, 255 & $);
                  this._applyMinimumContrast(C, X, e4, I, V, G) || this._addStyle(C, `color:#${v($.toString(16), "0", 6)}`);
                  break;
                default:
                  this._applyMinimumContrast(C, X, S.foreground, I, V, G) || q && B.push(`xterm-fg-${n.INVERTED_DEFAULT_COLOR}`);
              }
              B.length && (C.className = B.join(" "), B.length = 0), F || O || U ? C.textContent = y : w++, A !== this.defaultSpacing && (C.style.letterSpacing = `${A}px`), g.push(C), M = P;
            }
            return C && w && (C.textContent = y), g;
          }
          _applyMinimumContrast(e3, t3, i3, s3, r2, n2) {
            if (1 === this._optionsService.rawOptions.minimumContrastRatio || (0, _.treatGlyphAsBackgroundColor)(s3.getCode())) return false;
            const o2 = this._getContrastCache(s3);
            let a2;
            if (r2 || n2 || (a2 = o2.getColor(t3.rgba, i3.rgba)), void 0 === a2) {
              const e4 = this._optionsService.rawOptions.minimumContrastRatio / (s3.isDim() ? 2 : 1);
              a2 = c.color.ensureContrastRatio(r2 || t3, n2 || i3, e4), o2.setColor((r2 || t3).rgba, (n2 || i3).rgba, a2 ?? null);
            }
            return !!a2 && (this._addStyle(e3, `color:${a2.css}`), true);
          }
          _getContrastCache(e3) {
            return e3.isDim() ? this._themeService.colors.halfContrastCache : this._themeService.colors.contrastCache;
          }
          _addStyle(e3, t3) {
            e3.setAttribute("style", `${e3.getAttribute("style") || ""}${t3};`);
          }
          _isCellInSelection(e3, t3) {
            const i3 = this._selectionStart, s3 = this._selectionEnd;
            return !(!i3 || !s3) && (this._columnSelectMode ? i3[0] <= s3[0] ? e3 >= i3[0] && t3 >= i3[1] && e3 < s3[0] && t3 <= s3[1] : e3 < i3[0] && t3 >= i3[1] && e3 >= s3[0] && t3 <= s3[1] : t3 > i3[1] && t3 < s3[1] || i3[1] === s3[1] && t3 === i3[1] && e3 >= i3[0] && e3 < s3[0] || i3[1] < s3[1] && t3 === s3[1] && e3 < s3[0] || i3[1] < s3[1] && t3 === i3[1] && e3 >= i3[0]);
          }
        };
        function v(e3, t3, i3) {
          for (; e3.length < i3; ) e3 = t3 + e3;
          return e3;
        }
        t2.DomRendererRowFactory = f = s2([r(1, l.ICharacterJoinerService), r(2, h.IOptionsService), r(3, l.ICoreBrowserService), r(4, h.ICoreService), r(5, h.IDecorationService), r(6, l.IThemeService)], f);
      }, 2550: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.WidthCache = void 0, t2.WidthCache = class {
          constructor(e3, t3) {
            this._flat = new Float32Array(256), this._font = "", this._fontSize = 0, this._weight = "normal", this._weightBold = "bold", this._measureElements = [], this._container = e3.createElement("div"), this._container.classList.add("xterm-width-cache-measure-container"), this._container.setAttribute("aria-hidden", "true"), this._container.style.whiteSpace = "pre", this._container.style.fontKerning = "none";
            const i2 = e3.createElement("span");
            i2.classList.add("xterm-char-measure-element");
            const s2 = e3.createElement("span");
            s2.classList.add("xterm-char-measure-element"), s2.style.fontWeight = "bold";
            const r = e3.createElement("span");
            r.classList.add("xterm-char-measure-element"), r.style.fontStyle = "italic";
            const n = e3.createElement("span");
            n.classList.add("xterm-char-measure-element"), n.style.fontWeight = "bold", n.style.fontStyle = "italic", this._measureElements = [i2, s2, r, n], this._container.appendChild(i2), this._container.appendChild(s2), this._container.appendChild(r), this._container.appendChild(n), t3.appendChild(this._container), this.clear();
          }
          dispose() {
            this._container.remove(), this._measureElements.length = 0, this._holey = void 0;
          }
          clear() {
            this._flat.fill(-9999), this._holey = /* @__PURE__ */ new Map();
          }
          setFont(e3, t3, i2, s2) {
            e3 === this._font && t3 === this._fontSize && i2 === this._weight && s2 === this._weightBold || (this._font = e3, this._fontSize = t3, this._weight = i2, this._weightBold = s2, this._container.style.fontFamily = this._font, this._container.style.fontSize = `${this._fontSize}px`, this._measureElements[0].style.fontWeight = `${i2}`, this._measureElements[1].style.fontWeight = `${s2}`, this._measureElements[2].style.fontWeight = `${i2}`, this._measureElements[3].style.fontWeight = `${s2}`, this.clear());
          }
          get(e3, t3, i2) {
            let s2 = 0;
            if (!t3 && !i2 && 1 === e3.length && (s2 = e3.charCodeAt(0)) < 256) {
              if (-9999 !== this._flat[s2]) return this._flat[s2];
              const t4 = this._measure(e3, 0);
              return t4 > 0 && (this._flat[s2] = t4), t4;
            }
            let r = e3;
            t3 && (r += "B"), i2 && (r += "I");
            let n = this._holey.get(r);
            if (void 0 === n) {
              let s3 = 0;
              t3 && (s3 |= 1), i2 && (s3 |= 2), n = this._measure(e3, s3), n > 0 && this._holey.set(r, n);
            }
            return n;
          }
          _measure(e3, t3) {
            const i2 = this._measureElements[t3];
            return i2.textContent = e3.repeat(32), i2.offsetWidth / 32;
          }
        };
      }, 2223: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.TEXT_BASELINE = t2.DIM_OPACITY = t2.INVERTED_DEFAULT_COLOR = void 0;
        const s2 = i2(6114);
        t2.INVERTED_DEFAULT_COLOR = 257, t2.DIM_OPACITY = 0.5, t2.TEXT_BASELINE = s2.isFirefox || s2.isLegacyEdge ? "bottom" : "ideographic";
      }, 6171: (e2, t2) => {
        function i2(e3) {
          return 57508 <= e3 && e3 <= 57558;
        }
        function s2(e3) {
          return e3 >= 128512 && e3 <= 128591 || e3 >= 127744 && e3 <= 128511 || e3 >= 128640 && e3 <= 128767 || e3 >= 9728 && e3 <= 9983 || e3 >= 9984 && e3 <= 10175 || e3 >= 65024 && e3 <= 65039 || e3 >= 129280 && e3 <= 129535 || e3 >= 127462 && e3 <= 127487;
        }
        Object.defineProperty(t2, "__esModule", { value: true }), t2.computeNextVariantOffset = t2.createRenderDimensions = t2.treatGlyphAsBackgroundColor = t2.allowRescaling = t2.isEmoji = t2.isRestrictedPowerlineGlyph = t2.isPowerlineGlyph = t2.throwIfFalsy = void 0, t2.throwIfFalsy = function(e3) {
          if (!e3) throw new Error("value must not be falsy");
          return e3;
        }, t2.isPowerlineGlyph = i2, t2.isRestrictedPowerlineGlyph = function(e3) {
          return 57520 <= e3 && e3 <= 57527;
        }, t2.isEmoji = s2, t2.allowRescaling = function(e3, t3, r, n) {
          return 1 === t3 && r > Math.ceil(1.5 * n) && void 0 !== e3 && e3 > 255 && !s2(e3) && !i2(e3) && !(function(e4) {
            return 57344 <= e4 && e4 <= 63743;
          })(e3);
        }, t2.treatGlyphAsBackgroundColor = function(e3) {
          return i2(e3) || (function(e4) {
            return 9472 <= e4 && e4 <= 9631;
          })(e3);
        }, t2.createRenderDimensions = function() {
          return { css: { canvas: { width: 0, height: 0 }, cell: { width: 0, height: 0 } }, device: { canvas: { width: 0, height: 0 }, cell: { width: 0, height: 0 }, char: { width: 0, height: 0, left: 0, top: 0 } } };
        }, t2.computeNextVariantOffset = function(e3, t3, i3 = 0) {
          return (e3 - (2 * Math.round(t3) - i3)) % (2 * Math.round(t3));
        };
      }, 6052: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.createSelectionRenderModel = void 0;
        class i2 {
          constructor() {
            this.clear();
          }
          clear() {
            this.hasSelection = false, this.columnSelectMode = false, this.viewportStartRow = 0, this.viewportEndRow = 0, this.viewportCappedStartRow = 0, this.viewportCappedEndRow = 0, this.startCol = 0, this.endCol = 0, this.selectionStart = void 0, this.selectionEnd = void 0;
          }
          update(e3, t3, i3, s2 = false) {
            if (this.selectionStart = t3, this.selectionEnd = i3, !t3 || !i3 || t3[0] === i3[0] && t3[1] === i3[1]) return void this.clear();
            const r = e3.buffers.active.ydisp, n = t3[1] - r, o = i3[1] - r, a = Math.max(n, 0), h = Math.min(o, e3.rows - 1);
            a >= e3.rows || h < 0 ? this.clear() : (this.hasSelection = true, this.columnSelectMode = s2, this.viewportStartRow = n, this.viewportEndRow = o, this.viewportCappedStartRow = a, this.viewportCappedEndRow = h, this.startCol = t3[0], this.endCol = i3[0]);
          }
          isCellSelected(e3, t3, i3) {
            return !!this.hasSelection && (i3 -= e3.buffer.active.viewportY, this.columnSelectMode ? this.startCol <= this.endCol ? t3 >= this.startCol && i3 >= this.viewportCappedStartRow && t3 < this.endCol && i3 <= this.viewportCappedEndRow : t3 < this.startCol && i3 >= this.viewportCappedStartRow && t3 >= this.endCol && i3 <= this.viewportCappedEndRow : i3 > this.viewportStartRow && i3 < this.viewportEndRow || this.viewportStartRow === this.viewportEndRow && i3 === this.viewportStartRow && t3 >= this.startCol && t3 < this.endCol || this.viewportStartRow < this.viewportEndRow && i3 === this.viewportEndRow && t3 < this.endCol || this.viewportStartRow < this.viewportEndRow && i3 === this.viewportStartRow && t3 >= this.startCol);
          }
        }
        t2.createSelectionRenderModel = function() {
          return new i2();
        };
      }, 456: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.SelectionModel = void 0, t2.SelectionModel = class {
          constructor(e3) {
            this._bufferService = e3, this.isSelectAllActive = false, this.selectionStartLength = 0;
          }
          clearSelection() {
            this.selectionStart = void 0, this.selectionEnd = void 0, this.isSelectAllActive = false, this.selectionStartLength = 0;
          }
          get finalSelectionStart() {
            return this.isSelectAllActive ? [0, 0] : this.selectionEnd && this.selectionStart && this.areSelectionValuesReversed() ? this.selectionEnd : this.selectionStart;
          }
          get finalSelectionEnd() {
            if (this.isSelectAllActive) return [this._bufferService.cols, this._bufferService.buffer.ybase + this._bufferService.rows - 1];
            if (this.selectionStart) {
              if (!this.selectionEnd || this.areSelectionValuesReversed()) {
                const e3 = this.selectionStart[0] + this.selectionStartLength;
                return e3 > this._bufferService.cols ? e3 % this._bufferService.cols == 0 ? [this._bufferService.cols, this.selectionStart[1] + Math.floor(e3 / this._bufferService.cols) - 1] : [e3 % this._bufferService.cols, this.selectionStart[1] + Math.floor(e3 / this._bufferService.cols)] : [e3, this.selectionStart[1]];
              }
              if (this.selectionStartLength && this.selectionEnd[1] === this.selectionStart[1]) {
                const e3 = this.selectionStart[0] + this.selectionStartLength;
                return e3 > this._bufferService.cols ? [e3 % this._bufferService.cols, this.selectionStart[1] + Math.floor(e3 / this._bufferService.cols)] : [Math.max(e3, this.selectionEnd[0]), this.selectionEnd[1]];
              }
              return this.selectionEnd;
            }
          }
          areSelectionValuesReversed() {
            const e3 = this.selectionStart, t3 = this.selectionEnd;
            return !(!e3 || !t3) && (e3[1] > t3[1] || e3[1] === t3[1] && e3[0] > t3[0]);
          }
          handleTrim(e3) {
            return this.selectionStart && (this.selectionStart[1] -= e3), this.selectionEnd && (this.selectionEnd[1] -= e3), this.selectionEnd && this.selectionEnd[1] < 0 ? (this.clearSelection(), true) : (this.selectionStart && this.selectionStart[1] < 0 && (this.selectionStart[1] = 0), false);
          }
        };
      }, 428: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CharSizeService = void 0;
        const n = i2(2585), o = i2(8460), a = i2(844);
        let h = t2.CharSizeService = class extends a.Disposable {
          get hasValidSize() {
            return this.width > 0 && this.height > 0;
          }
          constructor(e3, t3, i3) {
            super(), this._optionsService = i3, this.width = 0, this.height = 0, this._onCharSizeChange = this.register(new o.EventEmitter()), this.onCharSizeChange = this._onCharSizeChange.event;
            try {
              this._measureStrategy = this.register(new d(this._optionsService));
            } catch {
              this._measureStrategy = this.register(new l(e3, t3, this._optionsService));
            }
            this.register(this._optionsService.onMultipleOptionChange(["fontFamily", "fontSize"], (() => this.measure())));
          }
          measure() {
            const e3 = this._measureStrategy.measure();
            e3.width === this.width && e3.height === this.height || (this.width = e3.width, this.height = e3.height, this._onCharSizeChange.fire());
          }
        };
        t2.CharSizeService = h = s2([r(2, n.IOptionsService)], h);
        class c extends a.Disposable {
          constructor() {
            super(...arguments), this._result = { width: 0, height: 0 };
          }
          _validateAndSet(e3, t3) {
            void 0 !== e3 && e3 > 0 && void 0 !== t3 && t3 > 0 && (this._result.width = e3, this._result.height = t3);
          }
        }
        class l extends c {
          constructor(e3, t3, i3) {
            super(), this._document = e3, this._parentElement = t3, this._optionsService = i3, this._measureElement = this._document.createElement("span"), this._measureElement.classList.add("xterm-char-measure-element"), this._measureElement.textContent = "W".repeat(32), this._measureElement.setAttribute("aria-hidden", "true"), this._measureElement.style.whiteSpace = "pre", this._measureElement.style.fontKerning = "none", this._parentElement.appendChild(this._measureElement);
          }
          measure() {
            return this._measureElement.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._measureElement.style.fontSize = `${this._optionsService.rawOptions.fontSize}px`, this._validateAndSet(Number(this._measureElement.offsetWidth) / 32, Number(this._measureElement.offsetHeight)), this._result;
          }
        }
        class d extends c {
          constructor(e3) {
            super(), this._optionsService = e3, this._canvas = new OffscreenCanvas(100, 100), this._ctx = this._canvas.getContext("2d");
            const t3 = this._ctx.measureText("W");
            if (!("width" in t3 && "fontBoundingBoxAscent" in t3 && "fontBoundingBoxDescent" in t3)) throw new Error("Required font metrics not supported");
          }
          measure() {
            this._ctx.font = `${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;
            const e3 = this._ctx.measureText("W");
            return this._validateAndSet(e3.width, e3.fontBoundingBoxAscent + e3.fontBoundingBoxDescent), this._result;
          }
        }
      }, 4269: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CharacterJoinerService = t2.JoinedCellData = void 0;
        const n = i2(3734), o = i2(643), a = i2(511), h = i2(2585);
        class c extends n.AttributeData {
          constructor(e3, t3, i3) {
            super(), this.content = 0, this.combinedData = "", this.fg = e3.fg, this.bg = e3.bg, this.combinedData = t3, this._width = i3;
          }
          isCombined() {
            return 2097152;
          }
          getWidth() {
            return this._width;
          }
          getChars() {
            return this.combinedData;
          }
          getCode() {
            return 2097151;
          }
          setFromCharData(e3) {
            throw new Error("not implemented");
          }
          getAsCharData() {
            return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
          }
        }
        t2.JoinedCellData = c;
        let l = t2.CharacterJoinerService = class e3 {
          constructor(e4) {
            this._bufferService = e4, this._characterJoiners = [], this._nextCharacterJoinerId = 0, this._workCell = new a.CellData();
          }
          register(e4) {
            const t3 = { id: this._nextCharacterJoinerId++, handler: e4 };
            return this._characterJoiners.push(t3), t3.id;
          }
          deregister(e4) {
            for (let t3 = 0; t3 < this._characterJoiners.length; t3++) if (this._characterJoiners[t3].id === e4) return this._characterJoiners.splice(t3, 1), true;
            return false;
          }
          getJoinedCharacters(e4) {
            if (0 === this._characterJoiners.length) return [];
            const t3 = this._bufferService.buffer.lines.get(e4);
            if (!t3 || 0 === t3.length) return [];
            const i3 = [], s3 = t3.translateToString(true);
            let r2 = 0, n2 = 0, a2 = 0, h2 = t3.getFg(0), c2 = t3.getBg(0);
            for (let e5 = 0; e5 < t3.getTrimmedLength(); e5++) if (t3.loadCell(e5, this._workCell), 0 !== this._workCell.getWidth()) {
              if (this._workCell.fg !== h2 || this._workCell.bg !== c2) {
                if (e5 - r2 > 1) {
                  const e6 = this._getJoinedRanges(s3, a2, n2, t3, r2);
                  for (let t4 = 0; t4 < e6.length; t4++) i3.push(e6[t4]);
                }
                r2 = e5, a2 = n2, h2 = this._workCell.fg, c2 = this._workCell.bg;
              }
              n2 += this._workCell.getChars().length || o.WHITESPACE_CELL_CHAR.length;
            }
            if (this._bufferService.cols - r2 > 1) {
              const e5 = this._getJoinedRanges(s3, a2, n2, t3, r2);
              for (let t4 = 0; t4 < e5.length; t4++) i3.push(e5[t4]);
            }
            return i3;
          }
          _getJoinedRanges(t3, i3, s3, r2, n2) {
            const o2 = t3.substring(i3, s3);
            let a2 = [];
            try {
              a2 = this._characterJoiners[0].handler(o2);
            } catch (e4) {
              console.error(e4);
            }
            for (let t4 = 1; t4 < this._characterJoiners.length; t4++) try {
              const i4 = this._characterJoiners[t4].handler(o2);
              for (let t5 = 0; t5 < i4.length; t5++) e3._mergeRanges(a2, i4[t5]);
            } catch (e4) {
              console.error(e4);
            }
            return this._stringRangesToCellRanges(a2, r2, n2), a2;
          }
          _stringRangesToCellRanges(e4, t3, i3) {
            let s3 = 0, r2 = false, n2 = 0, a2 = e4[s3];
            if (a2) {
              for (let h2 = i3; h2 < this._bufferService.cols; h2++) {
                const i4 = t3.getWidth(h2), c2 = t3.getString(h2).length || o.WHITESPACE_CELL_CHAR.length;
                if (0 !== i4) {
                  if (!r2 && a2[0] <= n2 && (a2[0] = h2, r2 = true), a2[1] <= n2) {
                    if (a2[1] = h2, a2 = e4[++s3], !a2) break;
                    a2[0] <= n2 ? (a2[0] = h2, r2 = true) : r2 = false;
                  }
                  n2 += c2;
                }
              }
              a2 && (a2[1] = this._bufferService.cols);
            }
          }
          static _mergeRanges(e4, t3) {
            let i3 = false;
            for (let s3 = 0; s3 < e4.length; s3++) {
              const r2 = e4[s3];
              if (i3) {
                if (t3[1] <= r2[0]) return e4[s3 - 1][1] = t3[1], e4;
                if (t3[1] <= r2[1]) return e4[s3 - 1][1] = Math.max(t3[1], r2[1]), e4.splice(s3, 1), e4;
                e4.splice(s3, 1), s3--;
              } else {
                if (t3[1] <= r2[0]) return e4.splice(s3, 0, t3), e4;
                if (t3[1] <= r2[1]) return r2[0] = Math.min(t3[0], r2[0]), e4;
                t3[0] < r2[1] && (r2[0] = Math.min(t3[0], r2[0]), i3 = true);
              }
            }
            return i3 ? e4[e4.length - 1][1] = t3[1] : e4.push(t3), e4;
          }
        };
        t2.CharacterJoinerService = l = s2([r(0, h.IBufferService)], l);
      }, 5114: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CoreBrowserService = void 0;
        const s2 = i2(844), r = i2(8460), n = i2(3656);
        class o extends s2.Disposable {
          constructor(e3, t3, i3) {
            super(), this._textarea = e3, this._window = t3, this.mainDocument = i3, this._isFocused = false, this._cachedIsFocused = void 0, this._screenDprMonitor = new a(this._window), this._onDprChange = this.register(new r.EventEmitter()), this.onDprChange = this._onDprChange.event, this._onWindowChange = this.register(new r.EventEmitter()), this.onWindowChange = this._onWindowChange.event, this.register(this.onWindowChange(((e4) => this._screenDprMonitor.setWindow(e4)))), this.register((0, r.forwardEvent)(this._screenDprMonitor.onDprChange, this._onDprChange)), this._textarea.addEventListener("focus", (() => this._isFocused = true)), this._textarea.addEventListener("blur", (() => this._isFocused = false));
          }
          get window() {
            return this._window;
          }
          set window(e3) {
            this._window !== e3 && (this._window = e3, this._onWindowChange.fire(this._window));
          }
          get dpr() {
            return this.window.devicePixelRatio;
          }
          get isFocused() {
            return void 0 === this._cachedIsFocused && (this._cachedIsFocused = this._isFocused && this._textarea.ownerDocument.hasFocus(), queueMicrotask((() => this._cachedIsFocused = void 0))), this._cachedIsFocused;
          }
        }
        t2.CoreBrowserService = o;
        class a extends s2.Disposable {
          constructor(e3) {
            super(), this._parentWindow = e3, this._windowResizeListener = this.register(new s2.MutableDisposable()), this._onDprChange = this.register(new r.EventEmitter()), this.onDprChange = this._onDprChange.event, this._outerListener = () => this._setDprAndFireIfDiffers(), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._updateDpr(), this._setWindowResizeListener(), this.register((0, s2.toDisposable)((() => this.clearListener())));
          }
          setWindow(e3) {
            this._parentWindow = e3, this._setWindowResizeListener(), this._setDprAndFireIfDiffers();
          }
          _setWindowResizeListener() {
            this._windowResizeListener.value = (0, n.addDisposableDomListener)(this._parentWindow, "resize", (() => this._setDprAndFireIfDiffers()));
          }
          _setDprAndFireIfDiffers() {
            this._parentWindow.devicePixelRatio !== this._currentDevicePixelRatio && this._onDprChange.fire(this._parentWindow.devicePixelRatio), this._updateDpr();
          }
          _updateDpr() {
            this._outerListener && (this._resolutionMediaMatchList?.removeListener(this._outerListener), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._resolutionMediaMatchList = this._parentWindow.matchMedia(`screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`), this._resolutionMediaMatchList.addListener(this._outerListener));
          }
          clearListener() {
            this._resolutionMediaMatchList && this._outerListener && (this._resolutionMediaMatchList.removeListener(this._outerListener), this._resolutionMediaMatchList = void 0, this._outerListener = void 0);
          }
        }
      }, 779: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.LinkProviderService = void 0;
        const s2 = i2(844);
        class r extends s2.Disposable {
          constructor() {
            super(), this.linkProviders = [], this.register((0, s2.toDisposable)((() => this.linkProviders.length = 0)));
          }
          registerLinkProvider(e3) {
            return this.linkProviders.push(e3), { dispose: () => {
              const t3 = this.linkProviders.indexOf(e3);
              -1 !== t3 && this.linkProviders.splice(t3, 1);
            } };
          }
        }
        t2.LinkProviderService = r;
      }, 8934: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.MouseService = void 0;
        const n = i2(4725), o = i2(9806);
        let a = t2.MouseService = class {
          constructor(e3, t3) {
            this._renderService = e3, this._charSizeService = t3;
          }
          getCoords(e3, t3, i3, s3, r2) {
            return (0, o.getCoords)(window, e3, t3, i3, s3, this._charSizeService.hasValidSize, this._renderService.dimensions.css.cell.width, this._renderService.dimensions.css.cell.height, r2);
          }
          getMouseReportCoords(e3, t3) {
            const i3 = (0, o.getCoordsRelativeToElement)(window, e3, t3);
            if (this._charSizeService.hasValidSize) return i3[0] = Math.min(Math.max(i3[0], 0), this._renderService.dimensions.css.canvas.width - 1), i3[1] = Math.min(Math.max(i3[1], 0), this._renderService.dimensions.css.canvas.height - 1), { col: Math.floor(i3[0] / this._renderService.dimensions.css.cell.width), row: Math.floor(i3[1] / this._renderService.dimensions.css.cell.height), x: Math.floor(i3[0]), y: Math.floor(i3[1]) };
          }
        };
        t2.MouseService = a = s2([r(0, n.IRenderService), r(1, n.ICharSizeService)], a);
      }, 3230: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.RenderService = void 0;
        const n = i2(6193), o = i2(4725), a = i2(8460), h = i2(844), c = i2(7226), l = i2(2585);
        let d = t2.RenderService = class extends h.Disposable {
          get dimensions() {
            return this._renderer.value.dimensions;
          }
          constructor(e3, t3, i3, s3, r2, o2, l2, d2) {
            super(), this._rowCount = e3, this._charSizeService = s3, this._renderer = this.register(new h.MutableDisposable()), this._pausedResizeTask = new c.DebouncedIdleTask(), this._observerDisposable = this.register(new h.MutableDisposable()), this._isPaused = false, this._needsFullRefresh = false, this._isNextRenderRedrawOnly = true, this._needsSelectionRefresh = false, this._canvasWidth = 0, this._canvasHeight = 0, this._selectionState = { start: void 0, end: void 0, columnSelectMode: false }, this._onDimensionsChange = this.register(new a.EventEmitter()), this.onDimensionsChange = this._onDimensionsChange.event, this._onRenderedViewportChange = this.register(new a.EventEmitter()), this.onRenderedViewportChange = this._onRenderedViewportChange.event, this._onRender = this.register(new a.EventEmitter()), this.onRender = this._onRender.event, this._onRefreshRequest = this.register(new a.EventEmitter()), this.onRefreshRequest = this._onRefreshRequest.event, this._renderDebouncer = new n.RenderDebouncer(((e4, t4) => this._renderRows(e4, t4)), l2), this.register(this._renderDebouncer), this.register(l2.onDprChange((() => this.handleDevicePixelRatioChange()))), this.register(o2.onResize((() => this._fullRefresh()))), this.register(o2.buffers.onBufferActivate((() => this._renderer.value?.clear()))), this.register(i3.onOptionChange((() => this._handleOptionsChanged()))), this.register(this._charSizeService.onCharSizeChange((() => this.handleCharSizeChanged()))), this.register(r2.onDecorationRegistered((() => this._fullRefresh()))), this.register(r2.onDecorationRemoved((() => this._fullRefresh()))), this.register(i3.onMultipleOptionChange(["customGlyphs", "drawBoldTextInBrightColors", "letterSpacing", "lineHeight", "fontFamily", "fontSize", "fontWeight", "fontWeightBold", "minimumContrastRatio", "rescaleOverlappingGlyphs"], (() => {
              this.clear(), this.handleResize(o2.cols, o2.rows), this._fullRefresh();
            }))), this.register(i3.onMultipleOptionChange(["cursorBlink", "cursorStyle"], (() => this.refreshRows(o2.buffer.y, o2.buffer.y, true)))), this.register(d2.onChangeColors((() => this._fullRefresh()))), this._registerIntersectionObserver(l2.window, t3), this.register(l2.onWindowChange(((e4) => this._registerIntersectionObserver(e4, t3))));
          }
          _registerIntersectionObserver(e3, t3) {
            if ("IntersectionObserver" in e3) {
              const i3 = new e3.IntersectionObserver(((e4) => this._handleIntersectionChange(e4[e4.length - 1])), { threshold: 0 });
              i3.observe(t3), this._observerDisposable.value = (0, h.toDisposable)((() => i3.disconnect()));
            }
          }
          _handleIntersectionChange(e3) {
            this._isPaused = void 0 === e3.isIntersecting ? 0 === e3.intersectionRatio : !e3.isIntersecting, this._isPaused || this._charSizeService.hasValidSize || this._charSizeService.measure(), !this._isPaused && this._needsFullRefresh && (this._pausedResizeTask.flush(), this.refreshRows(0, this._rowCount - 1), this._needsFullRefresh = false);
          }
          refreshRows(e3, t3, i3 = false) {
            this._isPaused ? this._needsFullRefresh = true : (i3 || (this._isNextRenderRedrawOnly = false), this._renderDebouncer.refresh(e3, t3, this._rowCount));
          }
          _renderRows(e3, t3) {
            this._renderer.value && (e3 = Math.min(e3, this._rowCount - 1), t3 = Math.min(t3, this._rowCount - 1), this._renderer.value.renderRows(e3, t3), this._needsSelectionRefresh && (this._renderer.value.handleSelectionChanged(this._selectionState.start, this._selectionState.end, this._selectionState.columnSelectMode), this._needsSelectionRefresh = false), this._isNextRenderRedrawOnly || this._onRenderedViewportChange.fire({ start: e3, end: t3 }), this._onRender.fire({ start: e3, end: t3 }), this._isNextRenderRedrawOnly = true);
          }
          resize(e3, t3) {
            this._rowCount = t3, this._fireOnCanvasResize();
          }
          _handleOptionsChanged() {
            this._renderer.value && (this.refreshRows(0, this._rowCount - 1), this._fireOnCanvasResize());
          }
          _fireOnCanvasResize() {
            this._renderer.value && (this._renderer.value.dimensions.css.canvas.width === this._canvasWidth && this._renderer.value.dimensions.css.canvas.height === this._canvasHeight || this._onDimensionsChange.fire(this._renderer.value.dimensions));
          }
          hasRenderer() {
            return !!this._renderer.value;
          }
          setRenderer(e3) {
            this._renderer.value = e3, this._renderer.value && (this._renderer.value.onRequestRedraw(((e4) => this.refreshRows(e4.start, e4.end, true))), this._needsSelectionRefresh = true, this._fullRefresh());
          }
          addRefreshCallback(e3) {
            return this._renderDebouncer.addRefreshCallback(e3);
          }
          _fullRefresh() {
            this._isPaused ? this._needsFullRefresh = true : this.refreshRows(0, this._rowCount - 1);
          }
          clearTextureAtlas() {
            this._renderer.value && (this._renderer.value.clearTextureAtlas?.(), this._fullRefresh());
          }
          handleDevicePixelRatioChange() {
            this._charSizeService.measure(), this._renderer.value && (this._renderer.value.handleDevicePixelRatioChange(), this.refreshRows(0, this._rowCount - 1));
          }
          handleResize(e3, t3) {
            this._renderer.value && (this._isPaused ? this._pausedResizeTask.set((() => this._renderer.value?.handleResize(e3, t3))) : this._renderer.value.handleResize(e3, t3), this._fullRefresh());
          }
          handleCharSizeChanged() {
            this._renderer.value?.handleCharSizeChanged();
          }
          handleBlur() {
            this._renderer.value?.handleBlur();
          }
          handleFocus() {
            this._renderer.value?.handleFocus();
          }
          handleSelectionChanged(e3, t3, i3) {
            this._selectionState.start = e3, this._selectionState.end = t3, this._selectionState.columnSelectMode = i3, this._renderer.value?.handleSelectionChanged(e3, t3, i3);
          }
          handleCursorMove() {
            this._renderer.value?.handleCursorMove();
          }
          clear() {
            this._renderer.value?.clear();
          }
        };
        t2.RenderService = d = s2([r(2, l.IOptionsService), r(3, o.ICharSizeService), r(4, l.IDecorationService), r(5, l.IBufferService), r(6, o.ICoreBrowserService), r(7, o.IThemeService)], d);
      }, 9312: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.SelectionService = void 0;
        const n = i2(9806), o = i2(9504), a = i2(456), h = i2(4725), c = i2(8460), l = i2(844), d = i2(6114), _ = i2(4841), u = i2(511), f = i2(2585), v = String.fromCharCode(160), p = new RegExp(v, "g");
        let g = t2.SelectionService = class extends l.Disposable {
          constructor(e3, t3, i3, s3, r2, n2, o2, h2, d2) {
            super(), this._element = e3, this._screenElement = t3, this._linkifier = i3, this._bufferService = s3, this._coreService = r2, this._mouseService = n2, this._optionsService = o2, this._renderService = h2, this._coreBrowserService = d2, this._dragScrollAmount = 0, this._enabled = true, this._workCell = new u.CellData(), this._mouseDownTimeStamp = 0, this._oldHasSelection = false, this._oldSelectionStart = void 0, this._oldSelectionEnd = void 0, this._onLinuxMouseSelection = this.register(new c.EventEmitter()), this.onLinuxMouseSelection = this._onLinuxMouseSelection.event, this._onRedrawRequest = this.register(new c.EventEmitter()), this.onRequestRedraw = this._onRedrawRequest.event, this._onSelectionChange = this.register(new c.EventEmitter()), this.onSelectionChange = this._onSelectionChange.event, this._onRequestScrollLines = this.register(new c.EventEmitter()), this.onRequestScrollLines = this._onRequestScrollLines.event, this._mouseMoveListener = (e4) => this._handleMouseMove(e4), this._mouseUpListener = (e4) => this._handleMouseUp(e4), this._coreService.onUserInput((() => {
              this.hasSelection && this.clearSelection();
            })), this._trimListener = this._bufferService.buffer.lines.onTrim(((e4) => this._handleTrim(e4))), this.register(this._bufferService.buffers.onBufferActivate(((e4) => this._handleBufferActivate(e4)))), this.enable(), this._model = new a.SelectionModel(this._bufferService), this._activeSelectionMode = 0, this.register((0, l.toDisposable)((() => {
              this._removeMouseDownListeners();
            })));
          }
          reset() {
            this.clearSelection();
          }
          disable() {
            this.clearSelection(), this._enabled = false;
          }
          enable() {
            this._enabled = true;
          }
          get selectionStart() {
            return this._model.finalSelectionStart;
          }
          get selectionEnd() {
            return this._model.finalSelectionEnd;
          }
          get hasSelection() {
            const e3 = this._model.finalSelectionStart, t3 = this._model.finalSelectionEnd;
            return !(!e3 || !t3 || e3[0] === t3[0] && e3[1] === t3[1]);
          }
          get selectionText() {
            const e3 = this._model.finalSelectionStart, t3 = this._model.finalSelectionEnd;
            if (!e3 || !t3) return "";
            const i3 = this._bufferService.buffer, s3 = [];
            if (3 === this._activeSelectionMode) {
              if (e3[0] === t3[0]) return "";
              const r2 = e3[0] < t3[0] ? e3[0] : t3[0], n2 = e3[0] < t3[0] ? t3[0] : e3[0];
              for (let o2 = e3[1]; o2 <= t3[1]; o2++) {
                const e4 = i3.translateBufferLineToString(o2, true, r2, n2);
                s3.push(e4);
              }
            } else {
              const r2 = e3[1] === t3[1] ? t3[0] : void 0;
              s3.push(i3.translateBufferLineToString(e3[1], true, e3[0], r2));
              for (let r3 = e3[1] + 1; r3 <= t3[1] - 1; r3++) {
                const e4 = i3.lines.get(r3), t4 = i3.translateBufferLineToString(r3, true);
                e4?.isWrapped ? s3[s3.length - 1] += t4 : s3.push(t4);
              }
              if (e3[1] !== t3[1]) {
                const e4 = i3.lines.get(t3[1]), r3 = i3.translateBufferLineToString(t3[1], true, 0, t3[0]);
                e4 && e4.isWrapped ? s3[s3.length - 1] += r3 : s3.push(r3);
              }
            }
            return s3.map(((e4) => e4.replace(p, " "))).join(d.isWindows ? "\r\n" : "\n");
          }
          clearSelection() {
            this._model.clearSelection(), this._removeMouseDownListeners(), this.refresh(), this._onSelectionChange.fire();
          }
          refresh(e3) {
            this._refreshAnimationFrame || (this._refreshAnimationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._refresh()))), d.isLinux && e3 && this.selectionText.length && this._onLinuxMouseSelection.fire(this.selectionText);
          }
          _refresh() {
            this._refreshAnimationFrame = void 0, this._onRedrawRequest.fire({ start: this._model.finalSelectionStart, end: this._model.finalSelectionEnd, columnSelectMode: 3 === this._activeSelectionMode });
          }
          _isClickInSelection(e3) {
            const t3 = this._getMouseBufferCoords(e3), i3 = this._model.finalSelectionStart, s3 = this._model.finalSelectionEnd;
            return !!(i3 && s3 && t3) && this._areCoordsInSelection(t3, i3, s3);
          }
          isCellInSelection(e3, t3) {
            const i3 = this._model.finalSelectionStart, s3 = this._model.finalSelectionEnd;
            return !(!i3 || !s3) && this._areCoordsInSelection([e3, t3], i3, s3);
          }
          _areCoordsInSelection(e3, t3, i3) {
            return e3[1] > t3[1] && e3[1] < i3[1] || t3[1] === i3[1] && e3[1] === t3[1] && e3[0] >= t3[0] && e3[0] < i3[0] || t3[1] < i3[1] && e3[1] === i3[1] && e3[0] < i3[0] || t3[1] < i3[1] && e3[1] === t3[1] && e3[0] >= t3[0];
          }
          _selectWordAtCursor(e3, t3) {
            const i3 = this._linkifier.currentLink?.link?.range;
            if (i3) return this._model.selectionStart = [i3.start.x - 1, i3.start.y - 1], this._model.selectionStartLength = (0, _.getRangeLength)(i3, this._bufferService.cols), this._model.selectionEnd = void 0, true;
            const s3 = this._getMouseBufferCoords(e3);
            return !!s3 && (this._selectWordAt(s3, t3), this._model.selectionEnd = void 0, true);
          }
          selectAll() {
            this._model.isSelectAllActive = true, this.refresh(), this._onSelectionChange.fire();
          }
          selectLines(e3, t3) {
            this._model.clearSelection(), e3 = Math.max(e3, 0), t3 = Math.min(t3, this._bufferService.buffer.lines.length - 1), this._model.selectionStart = [0, e3], this._model.selectionEnd = [this._bufferService.cols, t3], this.refresh(), this._onSelectionChange.fire();
          }
          _handleTrim(e3) {
            this._model.handleTrim(e3) && this.refresh();
          }
          _getMouseBufferCoords(e3) {
            const t3 = this._mouseService.getCoords(e3, this._screenElement, this._bufferService.cols, this._bufferService.rows, true);
            if (t3) return t3[0]--, t3[1]--, t3[1] += this._bufferService.buffer.ydisp, t3;
          }
          _getMouseEventScrollAmount(e3) {
            let t3 = (0, n.getCoordsRelativeToElement)(this._coreBrowserService.window, e3, this._screenElement)[1];
            const i3 = this._renderService.dimensions.css.canvas.height;
            return t3 >= 0 && t3 <= i3 ? 0 : (t3 > i3 && (t3 -= i3), t3 = Math.min(Math.max(t3, -50), 50), t3 /= 50, t3 / Math.abs(t3) + Math.round(14 * t3));
          }
          shouldForceSelection(e3) {
            return d.isMac ? e3.altKey && this._optionsService.rawOptions.macOptionClickForcesSelection : e3.shiftKey;
          }
          handleMouseDown(e3) {
            if (this._mouseDownTimeStamp = e3.timeStamp, (2 !== e3.button || !this.hasSelection) && 0 === e3.button) {
              if (!this._enabled) {
                if (!this.shouldForceSelection(e3)) return;
                e3.stopPropagation();
              }
              e3.preventDefault(), this._dragScrollAmount = 0, this._enabled && e3.shiftKey ? this._handleIncrementalClick(e3) : 1 === e3.detail ? this._handleSingleClick(e3) : 2 === e3.detail ? this._handleDoubleClick(e3) : 3 === e3.detail && this._handleTripleClick(e3), this._addMouseDownListeners(), this.refresh(true);
            }
          }
          _addMouseDownListeners() {
            this._screenElement.ownerDocument && (this._screenElement.ownerDocument.addEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.addEventListener("mouseup", this._mouseUpListener)), this._dragScrollIntervalTimer = this._coreBrowserService.window.setInterval((() => this._dragScroll()), 50);
          }
          _removeMouseDownListeners() {
            this._screenElement.ownerDocument && (this._screenElement.ownerDocument.removeEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.removeEventListener("mouseup", this._mouseUpListener)), this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer), this._dragScrollIntervalTimer = void 0;
          }
          _handleIncrementalClick(e3) {
            this._model.selectionStart && (this._model.selectionEnd = this._getMouseBufferCoords(e3));
          }
          _handleSingleClick(e3) {
            if (this._model.selectionStartLength = 0, this._model.isSelectAllActive = false, this._activeSelectionMode = this.shouldColumnSelect(e3) ? 3 : 0, this._model.selectionStart = this._getMouseBufferCoords(e3), !this._model.selectionStart) return;
            this._model.selectionEnd = void 0;
            const t3 = this._bufferService.buffer.lines.get(this._model.selectionStart[1]);
            t3 && t3.length !== this._model.selectionStart[0] && 0 === t3.hasWidth(this._model.selectionStart[0]) && this._model.selectionStart[0]++;
          }
          _handleDoubleClick(e3) {
            this._selectWordAtCursor(e3, true) && (this._activeSelectionMode = 1);
          }
          _handleTripleClick(e3) {
            const t3 = this._getMouseBufferCoords(e3);
            t3 && (this._activeSelectionMode = 2, this._selectLineAt(t3[1]));
          }
          shouldColumnSelect(e3) {
            return e3.altKey && !(d.isMac && this._optionsService.rawOptions.macOptionClickForcesSelection);
          }
          _handleMouseMove(e3) {
            if (e3.stopImmediatePropagation(), !this._model.selectionStart) return;
            const t3 = this._model.selectionEnd ? [this._model.selectionEnd[0], this._model.selectionEnd[1]] : null;
            if (this._model.selectionEnd = this._getMouseBufferCoords(e3), !this._model.selectionEnd) return void this.refresh(true);
            2 === this._activeSelectionMode ? this._model.selectionEnd[1] < this._model.selectionStart[1] ? this._model.selectionEnd[0] = 0 : this._model.selectionEnd[0] = this._bufferService.cols : 1 === this._activeSelectionMode && this._selectToWordAt(this._model.selectionEnd), this._dragScrollAmount = this._getMouseEventScrollAmount(e3), 3 !== this._activeSelectionMode && (this._dragScrollAmount > 0 ? this._model.selectionEnd[0] = this._bufferService.cols : this._dragScrollAmount < 0 && (this._model.selectionEnd[0] = 0));
            const i3 = this._bufferService.buffer;
            if (this._model.selectionEnd[1] < i3.lines.length) {
              const e4 = i3.lines.get(this._model.selectionEnd[1]);
              e4 && 0 === e4.hasWidth(this._model.selectionEnd[0]) && this._model.selectionEnd[0] < this._bufferService.cols && this._model.selectionEnd[0]++;
            }
            t3 && t3[0] === this._model.selectionEnd[0] && t3[1] === this._model.selectionEnd[1] || this.refresh(true);
          }
          _dragScroll() {
            if (this._model.selectionEnd && this._model.selectionStart && this._dragScrollAmount) {
              this._onRequestScrollLines.fire({ amount: this._dragScrollAmount, suppressScrollEvent: false });
              const e3 = this._bufferService.buffer;
              this._dragScrollAmount > 0 ? (3 !== this._activeSelectionMode && (this._model.selectionEnd[0] = this._bufferService.cols), this._model.selectionEnd[1] = Math.min(e3.ydisp + this._bufferService.rows, e3.lines.length - 1)) : (3 !== this._activeSelectionMode && (this._model.selectionEnd[0] = 0), this._model.selectionEnd[1] = e3.ydisp), this.refresh();
            }
          }
          _handleMouseUp(e3) {
            const t3 = e3.timeStamp - this._mouseDownTimeStamp;
            if (this._removeMouseDownListeners(), this.selectionText.length <= 1 && t3 < 500 && e3.altKey && this._optionsService.rawOptions.altClickMovesCursor) {
              if (this._bufferService.buffer.ybase === this._bufferService.buffer.ydisp) {
                const t4 = this._mouseService.getCoords(e3, this._element, this._bufferService.cols, this._bufferService.rows, false);
                if (t4 && void 0 !== t4[0] && void 0 !== t4[1]) {
                  const e4 = (0, o.moveToCellSequence)(t4[0] - 1, t4[1] - 1, this._bufferService, this._coreService.decPrivateModes.applicationCursorKeys);
                  this._coreService.triggerDataEvent(e4, true);
                }
              }
            } else this._fireEventIfSelectionChanged();
          }
          _fireEventIfSelectionChanged() {
            const e3 = this._model.finalSelectionStart, t3 = this._model.finalSelectionEnd, i3 = !(!e3 || !t3 || e3[0] === t3[0] && e3[1] === t3[1]);
            i3 ? e3 && t3 && (this._oldSelectionStart && this._oldSelectionEnd && e3[0] === this._oldSelectionStart[0] && e3[1] === this._oldSelectionStart[1] && t3[0] === this._oldSelectionEnd[0] && t3[1] === this._oldSelectionEnd[1] || this._fireOnSelectionChange(e3, t3, i3)) : this._oldHasSelection && this._fireOnSelectionChange(e3, t3, i3);
          }
          _fireOnSelectionChange(e3, t3, i3) {
            this._oldSelectionStart = e3, this._oldSelectionEnd = t3, this._oldHasSelection = i3, this._onSelectionChange.fire();
          }
          _handleBufferActivate(e3) {
            this.clearSelection(), this._trimListener.dispose(), this._trimListener = e3.activeBuffer.lines.onTrim(((e4) => this._handleTrim(e4)));
          }
          _convertViewportColToCharacterIndex(e3, t3) {
            let i3 = t3;
            for (let s3 = 0; t3 >= s3; s3++) {
              const r2 = e3.loadCell(s3, this._workCell).getChars().length;
              0 === this._workCell.getWidth() ? i3-- : r2 > 1 && t3 !== s3 && (i3 += r2 - 1);
            }
            return i3;
          }
          setSelection(e3, t3, i3) {
            this._model.clearSelection(), this._removeMouseDownListeners(), this._model.selectionStart = [e3, t3], this._model.selectionStartLength = i3, this.refresh(), this._fireEventIfSelectionChanged();
          }
          rightClickSelect(e3) {
            this._isClickInSelection(e3) || (this._selectWordAtCursor(e3, false) && this.refresh(true), this._fireEventIfSelectionChanged());
          }
          _getWordAt(e3, t3, i3 = true, s3 = true) {
            if (e3[0] >= this._bufferService.cols) return;
            const r2 = this._bufferService.buffer, n2 = r2.lines.get(e3[1]);
            if (!n2) return;
            const o2 = r2.translateBufferLineToString(e3[1], false);
            let a2 = this._convertViewportColToCharacterIndex(n2, e3[0]), h2 = a2;
            const c2 = e3[0] - a2;
            let l2 = 0, d2 = 0, _2 = 0, u2 = 0;
            if (" " === o2.charAt(a2)) {
              for (; a2 > 0 && " " === o2.charAt(a2 - 1); ) a2--;
              for (; h2 < o2.length && " " === o2.charAt(h2 + 1); ) h2++;
            } else {
              let t4 = e3[0], i4 = e3[0];
              0 === n2.getWidth(t4) && (l2++, t4--), 2 === n2.getWidth(i4) && (d2++, i4++);
              const s4 = n2.getString(i4).length;
              for (s4 > 1 && (u2 += s4 - 1, h2 += s4 - 1); t4 > 0 && a2 > 0 && !this._isCharWordSeparator(n2.loadCell(t4 - 1, this._workCell)); ) {
                n2.loadCell(t4 - 1, this._workCell);
                const e4 = this._workCell.getChars().length;
                0 === this._workCell.getWidth() ? (l2++, t4--) : e4 > 1 && (_2 += e4 - 1, a2 -= e4 - 1), a2--, t4--;
              }
              for (; i4 < n2.length && h2 + 1 < o2.length && !this._isCharWordSeparator(n2.loadCell(i4 + 1, this._workCell)); ) {
                n2.loadCell(i4 + 1, this._workCell);
                const e4 = this._workCell.getChars().length;
                2 === this._workCell.getWidth() ? (d2++, i4++) : e4 > 1 && (u2 += e4 - 1, h2 += e4 - 1), h2++, i4++;
              }
            }
            h2++;
            let f2 = a2 + c2 - l2 + _2, v2 = Math.min(this._bufferService.cols, h2 - a2 + l2 + d2 - _2 - u2);
            if (t3 || "" !== o2.slice(a2, h2).trim()) {
              if (i3 && 0 === f2 && 32 !== n2.getCodePoint(0)) {
                const t4 = r2.lines.get(e3[1] - 1);
                if (t4 && n2.isWrapped && 32 !== t4.getCodePoint(this._bufferService.cols - 1)) {
                  const t5 = this._getWordAt([this._bufferService.cols - 1, e3[1] - 1], false, true, false);
                  if (t5) {
                    const e4 = this._bufferService.cols - t5.start;
                    f2 -= e4, v2 += e4;
                  }
                }
              }
              if (s3 && f2 + v2 === this._bufferService.cols && 32 !== n2.getCodePoint(this._bufferService.cols - 1)) {
                const t4 = r2.lines.get(e3[1] + 1);
                if (t4?.isWrapped && 32 !== t4.getCodePoint(0)) {
                  const t5 = this._getWordAt([0, e3[1] + 1], false, false, true);
                  t5 && (v2 += t5.length);
                }
              }
              return { start: f2, length: v2 };
            }
          }
          _selectWordAt(e3, t3) {
            const i3 = this._getWordAt(e3, t3);
            if (i3) {
              for (; i3.start < 0; ) i3.start += this._bufferService.cols, e3[1]--;
              this._model.selectionStart = [i3.start, e3[1]], this._model.selectionStartLength = i3.length;
            }
          }
          _selectToWordAt(e3) {
            const t3 = this._getWordAt(e3, true);
            if (t3) {
              let i3 = e3[1];
              for (; t3.start < 0; ) t3.start += this._bufferService.cols, i3--;
              if (!this._model.areSelectionValuesReversed()) for (; t3.start + t3.length > this._bufferService.cols; ) t3.length -= this._bufferService.cols, i3++;
              this._model.selectionEnd = [this._model.areSelectionValuesReversed() ? t3.start : t3.start + t3.length, i3];
            }
          }
          _isCharWordSeparator(e3) {
            return 0 !== e3.getWidth() && this._optionsService.rawOptions.wordSeparator.indexOf(e3.getChars()) >= 0;
          }
          _selectLineAt(e3) {
            const t3 = this._bufferService.buffer.getWrappedRangeForLine(e3), i3 = { start: { x: 0, y: t3.first }, end: { x: this._bufferService.cols - 1, y: t3.last } };
            this._model.selectionStart = [0, t3.first], this._model.selectionEnd = void 0, this._model.selectionStartLength = (0, _.getRangeLength)(i3, this._bufferService.cols);
          }
        };
        t2.SelectionService = g = s2([r(3, f.IBufferService), r(4, f.ICoreService), r(5, h.IMouseService), r(6, f.IOptionsService), r(7, h.IRenderService), r(8, h.ICoreBrowserService)], g);
      }, 4725: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ILinkProviderService = t2.IThemeService = t2.ICharacterJoinerService = t2.ISelectionService = t2.IRenderService = t2.IMouseService = t2.ICoreBrowserService = t2.ICharSizeService = void 0;
        const s2 = i2(8343);
        t2.ICharSizeService = (0, s2.createDecorator)("CharSizeService"), t2.ICoreBrowserService = (0, s2.createDecorator)("CoreBrowserService"), t2.IMouseService = (0, s2.createDecorator)("MouseService"), t2.IRenderService = (0, s2.createDecorator)("RenderService"), t2.ISelectionService = (0, s2.createDecorator)("SelectionService"), t2.ICharacterJoinerService = (0, s2.createDecorator)("CharacterJoinerService"), t2.IThemeService = (0, s2.createDecorator)("ThemeService"), t2.ILinkProviderService = (0, s2.createDecorator)("LinkProviderService");
      }, 6731: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ThemeService = t2.DEFAULT_ANSI_COLORS = void 0;
        const n = i2(7239), o = i2(8055), a = i2(8460), h = i2(844), c = i2(2585), l = o.css.toColor("#ffffff"), d = o.css.toColor("#000000"), _ = o.css.toColor("#ffffff"), u = o.css.toColor("#000000"), f = { css: "rgba(255, 255, 255, 0.3)", rgba: 4294967117 };
        t2.DEFAULT_ANSI_COLORS = Object.freeze((() => {
          const e3 = [o.css.toColor("#2e3436"), o.css.toColor("#cc0000"), o.css.toColor("#4e9a06"), o.css.toColor("#c4a000"), o.css.toColor("#3465a4"), o.css.toColor("#75507b"), o.css.toColor("#06989a"), o.css.toColor("#d3d7cf"), o.css.toColor("#555753"), o.css.toColor("#ef2929"), o.css.toColor("#8ae234"), o.css.toColor("#fce94f"), o.css.toColor("#729fcf"), o.css.toColor("#ad7fa8"), o.css.toColor("#34e2e2"), o.css.toColor("#eeeeec")], t3 = [0, 95, 135, 175, 215, 255];
          for (let i3 = 0; i3 < 216; i3++) {
            const s3 = t3[i3 / 36 % 6 | 0], r2 = t3[i3 / 6 % 6 | 0], n2 = t3[i3 % 6];
            e3.push({ css: o.channels.toCss(s3, r2, n2), rgba: o.channels.toRgba(s3, r2, n2) });
          }
          for (let t4 = 0; t4 < 24; t4++) {
            const i3 = 8 + 10 * t4;
            e3.push({ css: o.channels.toCss(i3, i3, i3), rgba: o.channels.toRgba(i3, i3, i3) });
          }
          return e3;
        })());
        let v = t2.ThemeService = class extends h.Disposable {
          get colors() {
            return this._colors;
          }
          constructor(e3) {
            super(), this._optionsService = e3, this._contrastCache = new n.ColorContrastCache(), this._halfContrastCache = new n.ColorContrastCache(), this._onChangeColors = this.register(new a.EventEmitter()), this.onChangeColors = this._onChangeColors.event, this._colors = { foreground: l, background: d, cursor: _, cursorAccent: u, selectionForeground: void 0, selectionBackgroundTransparent: f, selectionBackgroundOpaque: o.color.blend(d, f), selectionInactiveBackgroundTransparent: f, selectionInactiveBackgroundOpaque: o.color.blend(d, f), ansi: t2.DEFAULT_ANSI_COLORS.slice(), contrastCache: this._contrastCache, halfContrastCache: this._halfContrastCache }, this._updateRestoreColors(), this._setTheme(this._optionsService.rawOptions.theme), this.register(this._optionsService.onSpecificOptionChange("minimumContrastRatio", (() => this._contrastCache.clear()))), this.register(this._optionsService.onSpecificOptionChange("theme", (() => this._setTheme(this._optionsService.rawOptions.theme))));
          }
          _setTheme(e3 = {}) {
            const i3 = this._colors;
            if (i3.foreground = p(e3.foreground, l), i3.background = p(e3.background, d), i3.cursor = p(e3.cursor, _), i3.cursorAccent = p(e3.cursorAccent, u), i3.selectionBackgroundTransparent = p(e3.selectionBackground, f), i3.selectionBackgroundOpaque = o.color.blend(i3.background, i3.selectionBackgroundTransparent), i3.selectionInactiveBackgroundTransparent = p(e3.selectionInactiveBackground, i3.selectionBackgroundTransparent), i3.selectionInactiveBackgroundOpaque = o.color.blend(i3.background, i3.selectionInactiveBackgroundTransparent), i3.selectionForeground = e3.selectionForeground ? p(e3.selectionForeground, o.NULL_COLOR) : void 0, i3.selectionForeground === o.NULL_COLOR && (i3.selectionForeground = void 0), o.color.isOpaque(i3.selectionBackgroundTransparent)) {
              const e4 = 0.3;
              i3.selectionBackgroundTransparent = o.color.opacity(i3.selectionBackgroundTransparent, e4);
            }
            if (o.color.isOpaque(i3.selectionInactiveBackgroundTransparent)) {
              const e4 = 0.3;
              i3.selectionInactiveBackgroundTransparent = o.color.opacity(i3.selectionInactiveBackgroundTransparent, e4);
            }
            if (i3.ansi = t2.DEFAULT_ANSI_COLORS.slice(), i3.ansi[0] = p(e3.black, t2.DEFAULT_ANSI_COLORS[0]), i3.ansi[1] = p(e3.red, t2.DEFAULT_ANSI_COLORS[1]), i3.ansi[2] = p(e3.green, t2.DEFAULT_ANSI_COLORS[2]), i3.ansi[3] = p(e3.yellow, t2.DEFAULT_ANSI_COLORS[3]), i3.ansi[4] = p(e3.blue, t2.DEFAULT_ANSI_COLORS[4]), i3.ansi[5] = p(e3.magenta, t2.DEFAULT_ANSI_COLORS[5]), i3.ansi[6] = p(e3.cyan, t2.DEFAULT_ANSI_COLORS[6]), i3.ansi[7] = p(e3.white, t2.DEFAULT_ANSI_COLORS[7]), i3.ansi[8] = p(e3.brightBlack, t2.DEFAULT_ANSI_COLORS[8]), i3.ansi[9] = p(e3.brightRed, t2.DEFAULT_ANSI_COLORS[9]), i3.ansi[10] = p(e3.brightGreen, t2.DEFAULT_ANSI_COLORS[10]), i3.ansi[11] = p(e3.brightYellow, t2.DEFAULT_ANSI_COLORS[11]), i3.ansi[12] = p(e3.brightBlue, t2.DEFAULT_ANSI_COLORS[12]), i3.ansi[13] = p(e3.brightMagenta, t2.DEFAULT_ANSI_COLORS[13]), i3.ansi[14] = p(e3.brightCyan, t2.DEFAULT_ANSI_COLORS[14]), i3.ansi[15] = p(e3.brightWhite, t2.DEFAULT_ANSI_COLORS[15]), e3.extendedAnsi) {
              const s3 = Math.min(i3.ansi.length - 16, e3.extendedAnsi.length);
              for (let r2 = 0; r2 < s3; r2++) i3.ansi[r2 + 16] = p(e3.extendedAnsi[r2], t2.DEFAULT_ANSI_COLORS[r2 + 16]);
            }
            this._contrastCache.clear(), this._halfContrastCache.clear(), this._updateRestoreColors(), this._onChangeColors.fire(this.colors);
          }
          restoreColor(e3) {
            this._restoreColor(e3), this._onChangeColors.fire(this.colors);
          }
          _restoreColor(e3) {
            if (void 0 !== e3) switch (e3) {
              case 256:
                this._colors.foreground = this._restoreColors.foreground;
                break;
              case 257:
                this._colors.background = this._restoreColors.background;
                break;
              case 258:
                this._colors.cursor = this._restoreColors.cursor;
                break;
              default:
                this._colors.ansi[e3] = this._restoreColors.ansi[e3];
            }
            else for (let e4 = 0; e4 < this._restoreColors.ansi.length; ++e4) this._colors.ansi[e4] = this._restoreColors.ansi[e4];
          }
          modifyColors(e3) {
            e3(this._colors), this._onChangeColors.fire(this.colors);
          }
          _updateRestoreColors() {
            this._restoreColors = { foreground: this._colors.foreground, background: this._colors.background, cursor: this._colors.cursor, ansi: this._colors.ansi.slice() };
          }
        };
        function p(e3, t3) {
          if (void 0 !== e3) try {
            return o.css.toColor(e3);
          } catch {
          }
          return t3;
        }
        t2.ThemeService = v = s2([r(0, c.IOptionsService)], v);
      }, 6349: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CircularList = void 0;
        const s2 = i2(8460), r = i2(844);
        class n extends r.Disposable {
          constructor(e3) {
            super(), this._maxLength = e3, this.onDeleteEmitter = this.register(new s2.EventEmitter()), this.onDelete = this.onDeleteEmitter.event, this.onInsertEmitter = this.register(new s2.EventEmitter()), this.onInsert = this.onInsertEmitter.event, this.onTrimEmitter = this.register(new s2.EventEmitter()), this.onTrim = this.onTrimEmitter.event, this._array = new Array(this._maxLength), this._startIndex = 0, this._length = 0;
          }
          get maxLength() {
            return this._maxLength;
          }
          set maxLength(e3) {
            if (this._maxLength === e3) return;
            const t3 = new Array(e3);
            for (let i3 = 0; i3 < Math.min(e3, this.length); i3++) t3[i3] = this._array[this._getCyclicIndex(i3)];
            this._array = t3, this._maxLength = e3, this._startIndex = 0;
          }
          get length() {
            return this._length;
          }
          set length(e3) {
            if (e3 > this._length) for (let t3 = this._length; t3 < e3; t3++) this._array[t3] = void 0;
            this._length = e3;
          }
          get(e3) {
            return this._array[this._getCyclicIndex(e3)];
          }
          set(e3, t3) {
            this._array[this._getCyclicIndex(e3)] = t3;
          }
          push(e3) {
            this._array[this._getCyclicIndex(this._length)] = e3, this._length === this._maxLength ? (this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1)) : this._length++;
          }
          recycle() {
            if (this._length !== this._maxLength) throw new Error("Can only recycle when the buffer is full");
            return this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1), this._array[this._getCyclicIndex(this._length - 1)];
          }
          get isFull() {
            return this._length === this._maxLength;
          }
          pop() {
            return this._array[this._getCyclicIndex(this._length-- - 1)];
          }
          splice(e3, t3, ...i3) {
            if (t3) {
              for (let i4 = e3; i4 < this._length - t3; i4++) this._array[this._getCyclicIndex(i4)] = this._array[this._getCyclicIndex(i4 + t3)];
              this._length -= t3, this.onDeleteEmitter.fire({ index: e3, amount: t3 });
            }
            for (let t4 = this._length - 1; t4 >= e3; t4--) this._array[this._getCyclicIndex(t4 + i3.length)] = this._array[this._getCyclicIndex(t4)];
            for (let t4 = 0; t4 < i3.length; t4++) this._array[this._getCyclicIndex(e3 + t4)] = i3[t4];
            if (i3.length && this.onInsertEmitter.fire({ index: e3, amount: i3.length }), this._length + i3.length > this._maxLength) {
              const e4 = this._length + i3.length - this._maxLength;
              this._startIndex += e4, this._length = this._maxLength, this.onTrimEmitter.fire(e4);
            } else this._length += i3.length;
          }
          trimStart(e3) {
            e3 > this._length && (e3 = this._length), this._startIndex += e3, this._length -= e3, this.onTrimEmitter.fire(e3);
          }
          shiftElements(e3, t3, i3) {
            if (!(t3 <= 0)) {
              if (e3 < 0 || e3 >= this._length) throw new Error("start argument out of range");
              if (e3 + i3 < 0) throw new Error("Cannot shift elements in list beyond index 0");
              if (i3 > 0) {
                for (let s4 = t3 - 1; s4 >= 0; s4--) this.set(e3 + s4 + i3, this.get(e3 + s4));
                const s3 = e3 + t3 + i3 - this._length;
                if (s3 > 0) for (this._length += s3; this._length > this._maxLength; ) this._length--, this._startIndex++, this.onTrimEmitter.fire(1);
              } else for (let s3 = 0; s3 < t3; s3++) this.set(e3 + s3 + i3, this.get(e3 + s3));
            }
          }
          _getCyclicIndex(e3) {
            return (this._startIndex + e3) % this._maxLength;
          }
        }
        t2.CircularList = n;
      }, 1439: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.clone = void 0, t2.clone = function e3(t3, i2 = 5) {
          if ("object" != typeof t3) return t3;
          const s2 = Array.isArray(t3) ? [] : {};
          for (const r in t3) s2[r] = i2 <= 1 ? t3[r] : t3[r] && e3(t3[r], i2 - 1);
          return s2;
        };
      }, 8055: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.contrastRatio = t2.toPaddedHex = t2.rgba = t2.rgb = t2.css = t2.color = t2.channels = t2.NULL_COLOR = void 0;
        let i2 = 0, s2 = 0, r = 0, n = 0;
        var o, a, h, c, l;
        function d(e3) {
          const t3 = e3.toString(16);
          return t3.length < 2 ? "0" + t3 : t3;
        }
        function _(e3, t3) {
          return e3 < t3 ? (t3 + 0.05) / (e3 + 0.05) : (e3 + 0.05) / (t3 + 0.05);
        }
        t2.NULL_COLOR = { css: "#00000000", rgba: 0 }, (function(e3) {
          e3.toCss = function(e4, t3, i3, s3) {
            return void 0 !== s3 ? `#${d(e4)}${d(t3)}${d(i3)}${d(s3)}` : `#${d(e4)}${d(t3)}${d(i3)}`;
          }, e3.toRgba = function(e4, t3, i3, s3 = 255) {
            return (e4 << 24 | t3 << 16 | i3 << 8 | s3) >>> 0;
          }, e3.toColor = function(t3, i3, s3, r2) {
            return { css: e3.toCss(t3, i3, s3, r2), rgba: e3.toRgba(t3, i3, s3, r2) };
          };
        })(o || (t2.channels = o = {})), (function(e3) {
          function t3(e4, t4) {
            return n = Math.round(255 * t4), [i2, s2, r] = l.toChannels(e4.rgba), { css: o.toCss(i2, s2, r, n), rgba: o.toRgba(i2, s2, r, n) };
          }
          e3.blend = function(e4, t4) {
            if (n = (255 & t4.rgba) / 255, 1 === n) return { css: t4.css, rgba: t4.rgba };
            const a2 = t4.rgba >> 24 & 255, h2 = t4.rgba >> 16 & 255, c2 = t4.rgba >> 8 & 255, l2 = e4.rgba >> 24 & 255, d2 = e4.rgba >> 16 & 255, _2 = e4.rgba >> 8 & 255;
            return i2 = l2 + Math.round((a2 - l2) * n), s2 = d2 + Math.round((h2 - d2) * n), r = _2 + Math.round((c2 - _2) * n), { css: o.toCss(i2, s2, r), rgba: o.toRgba(i2, s2, r) };
          }, e3.isOpaque = function(e4) {
            return 255 == (255 & e4.rgba);
          }, e3.ensureContrastRatio = function(e4, t4, i3) {
            const s3 = l.ensureContrastRatio(e4.rgba, t4.rgba, i3);
            if (s3) return o.toColor(s3 >> 24 & 255, s3 >> 16 & 255, s3 >> 8 & 255);
          }, e3.opaque = function(e4) {
            const t4 = (255 | e4.rgba) >>> 0;
            return [i2, s2, r] = l.toChannels(t4), { css: o.toCss(i2, s2, r), rgba: t4 };
          }, e3.opacity = t3, e3.multiplyOpacity = function(e4, i3) {
            return n = 255 & e4.rgba, t3(e4, n * i3 / 255);
          }, e3.toColorRGB = function(e4) {
            return [e4.rgba >> 24 & 255, e4.rgba >> 16 & 255, e4.rgba >> 8 & 255];
          };
        })(a || (t2.color = a = {})), (function(e3) {
          let t3, a2;
          try {
            const e4 = document.createElement("canvas");
            e4.width = 1, e4.height = 1;
            const i3 = e4.getContext("2d", { willReadFrequently: true });
            i3 && (t3 = i3, t3.globalCompositeOperation = "copy", a2 = t3.createLinearGradient(0, 0, 1, 1));
          } catch {
          }
          e3.toColor = function(e4) {
            if (e4.match(/#[\da-f]{3,8}/i)) switch (e4.length) {
              case 4:
                return i2 = parseInt(e4.slice(1, 2).repeat(2), 16), s2 = parseInt(e4.slice(2, 3).repeat(2), 16), r = parseInt(e4.slice(3, 4).repeat(2), 16), o.toColor(i2, s2, r);
              case 5:
                return i2 = parseInt(e4.slice(1, 2).repeat(2), 16), s2 = parseInt(e4.slice(2, 3).repeat(2), 16), r = parseInt(e4.slice(3, 4).repeat(2), 16), n = parseInt(e4.slice(4, 5).repeat(2), 16), o.toColor(i2, s2, r, n);
              case 7:
                return { css: e4, rgba: (parseInt(e4.slice(1), 16) << 8 | 255) >>> 0 };
              case 9:
                return { css: e4, rgba: parseInt(e4.slice(1), 16) >>> 0 };
            }
            const h2 = e4.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);
            if (h2) return i2 = parseInt(h2[1]), s2 = parseInt(h2[2]), r = parseInt(h2[3]), n = Math.round(255 * (void 0 === h2[5] ? 1 : parseFloat(h2[5]))), o.toColor(i2, s2, r, n);
            if (!t3 || !a2) throw new Error("css.toColor: Unsupported css format");
            if (t3.fillStyle = a2, t3.fillStyle = e4, "string" != typeof t3.fillStyle) throw new Error("css.toColor: Unsupported css format");
            if (t3.fillRect(0, 0, 1, 1), [i2, s2, r, n] = t3.getImageData(0, 0, 1, 1).data, 255 !== n) throw new Error("css.toColor: Unsupported css format");
            return { rgba: o.toRgba(i2, s2, r, n), css: e4 };
          };
        })(h || (t2.css = h = {})), (function(e3) {
          function t3(e4, t4, i3) {
            const s3 = e4 / 255, r2 = t4 / 255, n2 = i3 / 255;
            return 0.2126 * (s3 <= 0.03928 ? s3 / 12.92 : Math.pow((s3 + 0.055) / 1.055, 2.4)) + 0.7152 * (r2 <= 0.03928 ? r2 / 12.92 : Math.pow((r2 + 0.055) / 1.055, 2.4)) + 0.0722 * (n2 <= 0.03928 ? n2 / 12.92 : Math.pow((n2 + 0.055) / 1.055, 2.4));
          }
          e3.relativeLuminance = function(e4) {
            return t3(e4 >> 16 & 255, e4 >> 8 & 255, 255 & e4);
          }, e3.relativeLuminance2 = t3;
        })(c || (t2.rgb = c = {})), (function(e3) {
          function t3(e4, t4, i3) {
            const s3 = e4 >> 24 & 255, r2 = e4 >> 16 & 255, n2 = e4 >> 8 & 255;
            let o2 = t4 >> 24 & 255, a3 = t4 >> 16 & 255, h2 = t4 >> 8 & 255, l2 = _(c.relativeLuminance2(o2, a3, h2), c.relativeLuminance2(s3, r2, n2));
            for (; l2 < i3 && (o2 > 0 || a3 > 0 || h2 > 0); ) o2 -= Math.max(0, Math.ceil(0.1 * o2)), a3 -= Math.max(0, Math.ceil(0.1 * a3)), h2 -= Math.max(0, Math.ceil(0.1 * h2)), l2 = _(c.relativeLuminance2(o2, a3, h2), c.relativeLuminance2(s3, r2, n2));
            return (o2 << 24 | a3 << 16 | h2 << 8 | 255) >>> 0;
          }
          function a2(e4, t4, i3) {
            const s3 = e4 >> 24 & 255, r2 = e4 >> 16 & 255, n2 = e4 >> 8 & 255;
            let o2 = t4 >> 24 & 255, a3 = t4 >> 16 & 255, h2 = t4 >> 8 & 255, l2 = _(c.relativeLuminance2(o2, a3, h2), c.relativeLuminance2(s3, r2, n2));
            for (; l2 < i3 && (o2 < 255 || a3 < 255 || h2 < 255); ) o2 = Math.min(255, o2 + Math.ceil(0.1 * (255 - o2))), a3 = Math.min(255, a3 + Math.ceil(0.1 * (255 - a3))), h2 = Math.min(255, h2 + Math.ceil(0.1 * (255 - h2))), l2 = _(c.relativeLuminance2(o2, a3, h2), c.relativeLuminance2(s3, r2, n2));
            return (o2 << 24 | a3 << 16 | h2 << 8 | 255) >>> 0;
          }
          e3.blend = function(e4, t4) {
            if (n = (255 & t4) / 255, 1 === n) return t4;
            const a3 = t4 >> 24 & 255, h2 = t4 >> 16 & 255, c2 = t4 >> 8 & 255, l2 = e4 >> 24 & 255, d2 = e4 >> 16 & 255, _2 = e4 >> 8 & 255;
            return i2 = l2 + Math.round((a3 - l2) * n), s2 = d2 + Math.round((h2 - d2) * n), r = _2 + Math.round((c2 - _2) * n), o.toRgba(i2, s2, r);
          }, e3.ensureContrastRatio = function(e4, i3, s3) {
            const r2 = c.relativeLuminance(e4 >> 8), n2 = c.relativeLuminance(i3 >> 8);
            if (_(r2, n2) < s3) {
              if (n2 < r2) {
                const n3 = t3(e4, i3, s3), o3 = _(r2, c.relativeLuminance(n3 >> 8));
                if (o3 < s3) {
                  const t4 = a2(e4, i3, s3);
                  return o3 > _(r2, c.relativeLuminance(t4 >> 8)) ? n3 : t4;
                }
                return n3;
              }
              const o2 = a2(e4, i3, s3), h2 = _(r2, c.relativeLuminance(o2 >> 8));
              if (h2 < s3) {
                const n3 = t3(e4, i3, s3);
                return h2 > _(r2, c.relativeLuminance(n3 >> 8)) ? o2 : n3;
              }
              return o2;
            }
          }, e3.reduceLuminance = t3, e3.increaseLuminance = a2, e3.toChannels = function(e4) {
            return [e4 >> 24 & 255, e4 >> 16 & 255, e4 >> 8 & 255, 255 & e4];
          };
        })(l || (t2.rgba = l = {})), t2.toPaddedHex = d, t2.contrastRatio = _;
      }, 8969: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CoreTerminal = void 0;
        const s2 = i2(844), r = i2(2585), n = i2(4348), o = i2(7866), a = i2(744), h = i2(7302), c = i2(6975), l = i2(8460), d = i2(1753), _ = i2(1480), u = i2(7994), f = i2(9282), v = i2(5435), p = i2(5981), g = i2(2660);
        let m = false;
        class S extends s2.Disposable {
          get onScroll() {
            return this._onScrollApi || (this._onScrollApi = this.register(new l.EventEmitter()), this._onScroll.event(((e3) => {
              this._onScrollApi?.fire(e3.position);
            }))), this._onScrollApi.event;
          }
          get cols() {
            return this._bufferService.cols;
          }
          get rows() {
            return this._bufferService.rows;
          }
          get buffers() {
            return this._bufferService.buffers;
          }
          get options() {
            return this.optionsService.options;
          }
          set options(e3) {
            for (const t3 in e3) this.optionsService.options[t3] = e3[t3];
          }
          constructor(e3) {
            super(), this._windowsWrappingHeuristics = this.register(new s2.MutableDisposable()), this._onBinary = this.register(new l.EventEmitter()), this.onBinary = this._onBinary.event, this._onData = this.register(new l.EventEmitter()), this.onData = this._onData.event, this._onLineFeed = this.register(new l.EventEmitter()), this.onLineFeed = this._onLineFeed.event, this._onResize = this.register(new l.EventEmitter()), this.onResize = this._onResize.event, this._onWriteParsed = this.register(new l.EventEmitter()), this.onWriteParsed = this._onWriteParsed.event, this._onScroll = this.register(new l.EventEmitter()), this._instantiationService = new n.InstantiationService(), this.optionsService = this.register(new h.OptionsService(e3)), this._instantiationService.setService(r.IOptionsService, this.optionsService), this._bufferService = this.register(this._instantiationService.createInstance(a.BufferService)), this._instantiationService.setService(r.IBufferService, this._bufferService), this._logService = this.register(this._instantiationService.createInstance(o.LogService)), this._instantiationService.setService(r.ILogService, this._logService), this.coreService = this.register(this._instantiationService.createInstance(c.CoreService)), this._instantiationService.setService(r.ICoreService, this.coreService), this.coreMouseService = this.register(this._instantiationService.createInstance(d.CoreMouseService)), this._instantiationService.setService(r.ICoreMouseService, this.coreMouseService), this.unicodeService = this.register(this._instantiationService.createInstance(_.UnicodeService)), this._instantiationService.setService(r.IUnicodeService, this.unicodeService), this._charsetService = this._instantiationService.createInstance(u.CharsetService), this._instantiationService.setService(r.ICharsetService, this._charsetService), this._oscLinkService = this._instantiationService.createInstance(g.OscLinkService), this._instantiationService.setService(r.IOscLinkService, this._oscLinkService), this._inputHandler = this.register(new v.InputHandler(this._bufferService, this._charsetService, this.coreService, this._logService, this.optionsService, this._oscLinkService, this.coreMouseService, this.unicodeService)), this.register((0, l.forwardEvent)(this._inputHandler.onLineFeed, this._onLineFeed)), this.register(this._inputHandler), this.register((0, l.forwardEvent)(this._bufferService.onResize, this._onResize)), this.register((0, l.forwardEvent)(this.coreService.onData, this._onData)), this.register((0, l.forwardEvent)(this.coreService.onBinary, this._onBinary)), this.register(this.coreService.onRequestScrollToBottom((() => this.scrollToBottom()))), this.register(this.coreService.onUserInput((() => this._writeBuffer.handleUserInput()))), this.register(this.optionsService.onMultipleOptionChange(["windowsMode", "windowsPty"], (() => this._handleWindowsPtyOptionChange()))), this.register(this._bufferService.onScroll(((e4) => {
              this._onScroll.fire({ position: this._bufferService.buffer.ydisp, source: 0 }), this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop, this._bufferService.buffer.scrollBottom);
            }))), this.register(this._inputHandler.onScroll(((e4) => {
              this._onScroll.fire({ position: this._bufferService.buffer.ydisp, source: 0 }), this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop, this._bufferService.buffer.scrollBottom);
            }))), this._writeBuffer = this.register(new p.WriteBuffer(((e4, t3) => this._inputHandler.parse(e4, t3)))), this.register((0, l.forwardEvent)(this._writeBuffer.onWriteParsed, this._onWriteParsed));
          }
          write(e3, t3) {
            this._writeBuffer.write(e3, t3);
          }
          writeSync(e3, t3) {
            this._logService.logLevel <= r.LogLevelEnum.WARN && !m && (this._logService.warn("writeSync is unreliable and will be removed soon."), m = true), this._writeBuffer.writeSync(e3, t3);
          }
          input(e3, t3 = true) {
            this.coreService.triggerDataEvent(e3, t3);
          }
          resize(e3, t3) {
            isNaN(e3) || isNaN(t3) || (e3 = Math.max(e3, a.MINIMUM_COLS), t3 = Math.max(t3, a.MINIMUM_ROWS), this._bufferService.resize(e3, t3));
          }
          scroll(e3, t3 = false) {
            this._bufferService.scroll(e3, t3);
          }
          scrollLines(e3, t3, i3) {
            this._bufferService.scrollLines(e3, t3, i3);
          }
          scrollPages(e3) {
            this.scrollLines(e3 * (this.rows - 1));
          }
          scrollToTop() {
            this.scrollLines(-this._bufferService.buffer.ydisp);
          }
          scrollToBottom() {
            this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
          }
          scrollToLine(e3) {
            const t3 = e3 - this._bufferService.buffer.ydisp;
            0 !== t3 && this.scrollLines(t3);
          }
          registerEscHandler(e3, t3) {
            return this._inputHandler.registerEscHandler(e3, t3);
          }
          registerDcsHandler(e3, t3) {
            return this._inputHandler.registerDcsHandler(e3, t3);
          }
          registerCsiHandler(e3, t3) {
            return this._inputHandler.registerCsiHandler(e3, t3);
          }
          registerOscHandler(e3, t3) {
            return this._inputHandler.registerOscHandler(e3, t3);
          }
          _setup() {
            this._handleWindowsPtyOptionChange();
          }
          reset() {
            this._inputHandler.reset(), this._bufferService.reset(), this._charsetService.reset(), this.coreService.reset(), this.coreMouseService.reset();
          }
          _handleWindowsPtyOptionChange() {
            let e3 = false;
            const t3 = this.optionsService.rawOptions.windowsPty;
            t3 && void 0 !== t3.buildNumber && void 0 !== t3.buildNumber ? e3 = !!("conpty" === t3.backend && t3.buildNumber < 21376) : this.optionsService.rawOptions.windowsMode && (e3 = true), e3 ? this._enableWindowsWrappingHeuristics() : this._windowsWrappingHeuristics.clear();
          }
          _enableWindowsWrappingHeuristics() {
            if (!this._windowsWrappingHeuristics.value) {
              const e3 = [];
              e3.push(this.onLineFeed(f.updateWindowsModeWrappedState.bind(null, this._bufferService))), e3.push(this.registerCsiHandler({ final: "H" }, (() => ((0, f.updateWindowsModeWrappedState)(this._bufferService), false)))), this._windowsWrappingHeuristics.value = (0, s2.toDisposable)((() => {
                for (const t3 of e3) t3.dispose();
              }));
            }
          }
        }
        t2.CoreTerminal = S;
      }, 8460: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.runAndSubscribe = t2.forwardEvent = t2.EventEmitter = void 0, t2.EventEmitter = class {
          constructor() {
            this._listeners = [], this._disposed = false;
          }
          get event() {
            return this._event || (this._event = (e3) => (this._listeners.push(e3), { dispose: () => {
              if (!this._disposed) {
                for (let t3 = 0; t3 < this._listeners.length; t3++) if (this._listeners[t3] === e3) return void this._listeners.splice(t3, 1);
              }
            } })), this._event;
          }
          fire(e3, t3) {
            const i2 = [];
            for (let e4 = 0; e4 < this._listeners.length; e4++) i2.push(this._listeners[e4]);
            for (let s2 = 0; s2 < i2.length; s2++) i2[s2].call(void 0, e3, t3);
          }
          dispose() {
            this.clearListeners(), this._disposed = true;
          }
          clearListeners() {
            this._listeners && (this._listeners.length = 0);
          }
        }, t2.forwardEvent = function(e3, t3) {
          return e3(((e4) => t3.fire(e4)));
        }, t2.runAndSubscribe = function(e3, t3) {
          return t3(void 0), e3(((e4) => t3(e4)));
        };
      }, 5435: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.InputHandler = t2.WindowsOptionsReportType = void 0;
        const n = i2(2584), o = i2(7116), a = i2(2015), h = i2(844), c = i2(482), l = i2(8437), d = i2(8460), _ = i2(643), u = i2(511), f = i2(3734), v = i2(2585), p = i2(1480), g = i2(6242), m = i2(6351), S = i2(5941), C = { "(": 0, ")": 1, "*": 2, "+": 3, "-": 1, ".": 2 }, b = 131072;
        function w(e3, t3) {
          if (e3 > 24) return t3.setWinLines || false;
          switch (e3) {
            case 1:
              return !!t3.restoreWin;
            case 2:
              return !!t3.minimizeWin;
            case 3:
              return !!t3.setWinPosition;
            case 4:
              return !!t3.setWinSizePixels;
            case 5:
              return !!t3.raiseWin;
            case 6:
              return !!t3.lowerWin;
            case 7:
              return !!t3.refreshWin;
            case 8:
              return !!t3.setWinSizeChars;
            case 9:
              return !!t3.maximizeWin;
            case 10:
              return !!t3.fullscreenWin;
            case 11:
              return !!t3.getWinState;
            case 13:
              return !!t3.getWinPosition;
            case 14:
              return !!t3.getWinSizePixels;
            case 15:
              return !!t3.getScreenSizePixels;
            case 16:
              return !!t3.getCellSizePixels;
            case 18:
              return !!t3.getWinSizeChars;
            case 19:
              return !!t3.getScreenSizeChars;
            case 20:
              return !!t3.getIconTitle;
            case 21:
              return !!t3.getWinTitle;
            case 22:
              return !!t3.pushTitle;
            case 23:
              return !!t3.popTitle;
            case 24:
              return !!t3.setWinLines;
          }
          return false;
        }
        var y;
        !(function(e3) {
          e3[e3.GET_WIN_SIZE_PIXELS = 0] = "GET_WIN_SIZE_PIXELS", e3[e3.GET_CELL_SIZE_PIXELS = 1] = "GET_CELL_SIZE_PIXELS";
        })(y || (t2.WindowsOptionsReportType = y = {}));
        let E = 0;
        class k extends h.Disposable {
          getAttrData() {
            return this._curAttrData;
          }
          constructor(e3, t3, i3, s3, r2, h2, _2, f2, v2 = new a.EscapeSequenceParser()) {
            super(), this._bufferService = e3, this._charsetService = t3, this._coreService = i3, this._logService = s3, this._optionsService = r2, this._oscLinkService = h2, this._coreMouseService = _2, this._unicodeService = f2, this._parser = v2, this._parseBuffer = new Uint32Array(4096), this._stringDecoder = new c.StringToUtf32(), this._utf8Decoder = new c.Utf8ToUtf32(), this._workCell = new u.CellData(), this._windowTitle = "", this._iconName = "", this._windowTitleStack = [], this._iconNameStack = [], this._curAttrData = l.DEFAULT_ATTR_DATA.clone(), this._eraseAttrDataInternal = l.DEFAULT_ATTR_DATA.clone(), this._onRequestBell = this.register(new d.EventEmitter()), this.onRequestBell = this._onRequestBell.event, this._onRequestRefreshRows = this.register(new d.EventEmitter()), this.onRequestRefreshRows = this._onRequestRefreshRows.event, this._onRequestReset = this.register(new d.EventEmitter()), this.onRequestReset = this._onRequestReset.event, this._onRequestSendFocus = this.register(new d.EventEmitter()), this.onRequestSendFocus = this._onRequestSendFocus.event, this._onRequestSyncScrollBar = this.register(new d.EventEmitter()), this.onRequestSyncScrollBar = this._onRequestSyncScrollBar.event, this._onRequestWindowsOptionsReport = this.register(new d.EventEmitter()), this.onRequestWindowsOptionsReport = this._onRequestWindowsOptionsReport.event, this._onA11yChar = this.register(new d.EventEmitter()), this.onA11yChar = this._onA11yChar.event, this._onA11yTab = this.register(new d.EventEmitter()), this.onA11yTab = this._onA11yTab.event, this._onCursorMove = this.register(new d.EventEmitter()), this.onCursorMove = this._onCursorMove.event, this._onLineFeed = this.register(new d.EventEmitter()), this.onLineFeed = this._onLineFeed.event, this._onScroll = this.register(new d.EventEmitter()), this.onScroll = this._onScroll.event, this._onTitleChange = this.register(new d.EventEmitter()), this.onTitleChange = this._onTitleChange.event, this._onColor = this.register(new d.EventEmitter()), this.onColor = this._onColor.event, this._parseStack = { paused: false, cursorStartX: 0, cursorStartY: 0, decodedLength: 0, position: 0 }, this._specialColors = [256, 257, 258], this.register(this._parser), this._dirtyRowTracker = new L(this._bufferService), this._activeBuffer = this._bufferService.buffer, this.register(this._bufferService.buffers.onBufferActivate(((e4) => this._activeBuffer = e4.activeBuffer))), this._parser.setCsiHandlerFallback(((e4, t4) => {
              this._logService.debug("Unknown CSI code: ", { identifier: this._parser.identToString(e4), params: t4.toArray() });
            })), this._parser.setEscHandlerFallback(((e4) => {
              this._logService.debug("Unknown ESC code: ", { identifier: this._parser.identToString(e4) });
            })), this._parser.setExecuteHandlerFallback(((e4) => {
              this._logService.debug("Unknown EXECUTE code: ", { code: e4 });
            })), this._parser.setOscHandlerFallback(((e4, t4, i4) => {
              this._logService.debug("Unknown OSC code: ", { identifier: e4, action: t4, data: i4 });
            })), this._parser.setDcsHandlerFallback(((e4, t4, i4) => {
              "HOOK" === t4 && (i4 = i4.toArray()), this._logService.debug("Unknown DCS code: ", { identifier: this._parser.identToString(e4), action: t4, payload: i4 });
            })), this._parser.setPrintHandler(((e4, t4, i4) => this.print(e4, t4, i4))), this._parser.registerCsiHandler({ final: "@" }, ((e4) => this.insertChars(e4))), this._parser.registerCsiHandler({ intermediates: " ", final: "@" }, ((e4) => this.scrollLeft(e4))), this._parser.registerCsiHandler({ final: "A" }, ((e4) => this.cursorUp(e4))), this._parser.registerCsiHandler({ intermediates: " ", final: "A" }, ((e4) => this.scrollRight(e4))), this._parser.registerCsiHandler({ final: "B" }, ((e4) => this.cursorDown(e4))), this._parser.registerCsiHandler({ final: "C" }, ((e4) => this.cursorForward(e4))), this._parser.registerCsiHandler({ final: "D" }, ((e4) => this.cursorBackward(e4))), this._parser.registerCsiHandler({ final: "E" }, ((e4) => this.cursorNextLine(e4))), this._parser.registerCsiHandler({ final: "F" }, ((e4) => this.cursorPrecedingLine(e4))), this._parser.registerCsiHandler({ final: "G" }, ((e4) => this.cursorCharAbsolute(e4))), this._parser.registerCsiHandler({ final: "H" }, ((e4) => this.cursorPosition(e4))), this._parser.registerCsiHandler({ final: "I" }, ((e4) => this.cursorForwardTab(e4))), this._parser.registerCsiHandler({ final: "J" }, ((e4) => this.eraseInDisplay(e4, false))), this._parser.registerCsiHandler({ prefix: "?", final: "J" }, ((e4) => this.eraseInDisplay(e4, true))), this._parser.registerCsiHandler({ final: "K" }, ((e4) => this.eraseInLine(e4, false))), this._parser.registerCsiHandler({ prefix: "?", final: "K" }, ((e4) => this.eraseInLine(e4, true))), this._parser.registerCsiHandler({ final: "L" }, ((e4) => this.insertLines(e4))), this._parser.registerCsiHandler({ final: "M" }, ((e4) => this.deleteLines(e4))), this._parser.registerCsiHandler({ final: "P" }, ((e4) => this.deleteChars(e4))), this._parser.registerCsiHandler({ final: "S" }, ((e4) => this.scrollUp(e4))), this._parser.registerCsiHandler({ final: "T" }, ((e4) => this.scrollDown(e4))), this._parser.registerCsiHandler({ final: "X" }, ((e4) => this.eraseChars(e4))), this._parser.registerCsiHandler({ final: "Z" }, ((e4) => this.cursorBackwardTab(e4))), this._parser.registerCsiHandler({ final: "`" }, ((e4) => this.charPosAbsolute(e4))), this._parser.registerCsiHandler({ final: "a" }, ((e4) => this.hPositionRelative(e4))), this._parser.registerCsiHandler({ final: "b" }, ((e4) => this.repeatPrecedingCharacter(e4))), this._parser.registerCsiHandler({ final: "c" }, ((e4) => this.sendDeviceAttributesPrimary(e4))), this._parser.registerCsiHandler({ prefix: ">", final: "c" }, ((e4) => this.sendDeviceAttributesSecondary(e4))), this._parser.registerCsiHandler({ final: "d" }, ((e4) => this.linePosAbsolute(e4))), this._parser.registerCsiHandler({ final: "e" }, ((e4) => this.vPositionRelative(e4))), this._parser.registerCsiHandler({ final: "f" }, ((e4) => this.hVPosition(e4))), this._parser.registerCsiHandler({ final: "g" }, ((e4) => this.tabClear(e4))), this._parser.registerCsiHandler({ final: "h" }, ((e4) => this.setMode(e4))), this._parser.registerCsiHandler({ prefix: "?", final: "h" }, ((e4) => this.setModePrivate(e4))), this._parser.registerCsiHandler({ final: "l" }, ((e4) => this.resetMode(e4))), this._parser.registerCsiHandler({ prefix: "?", final: "l" }, ((e4) => this.resetModePrivate(e4))), this._parser.registerCsiHandler({ final: "m" }, ((e4) => this.charAttributes(e4))), this._parser.registerCsiHandler({ final: "n" }, ((e4) => this.deviceStatus(e4))), this._parser.registerCsiHandler({ prefix: "?", final: "n" }, ((e4) => this.deviceStatusPrivate(e4))), this._parser.registerCsiHandler({ intermediates: "!", final: "p" }, ((e4) => this.softReset(e4))), this._parser.registerCsiHandler({ intermediates: " ", final: "q" }, ((e4) => this.setCursorStyle(e4))), this._parser.registerCsiHandler({ final: "r" }, ((e4) => this.setScrollRegion(e4))), this._parser.registerCsiHandler({ final: "s" }, ((e4) => this.saveCursor(e4))), this._parser.registerCsiHandler({ final: "t" }, ((e4) => this.windowOptions(e4))), this._parser.registerCsiHandler({ final: "u" }, ((e4) => this.restoreCursor(e4))), this._parser.registerCsiHandler({ intermediates: "'", final: "}" }, ((e4) => this.insertColumns(e4))), this._parser.registerCsiHandler({ intermediates: "'", final: "~" }, ((e4) => this.deleteColumns(e4))), this._parser.registerCsiHandler({ intermediates: '"', final: "q" }, ((e4) => this.selectProtected(e4))), this._parser.registerCsiHandler({ intermediates: "$", final: "p" }, ((e4) => this.requestMode(e4, true))), this._parser.registerCsiHandler({ prefix: "?", intermediates: "$", final: "p" }, ((e4) => this.requestMode(e4, false))), this._parser.setExecuteHandler(n.C0.BEL, (() => this.bell())), this._parser.setExecuteHandler(n.C0.LF, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.VT, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.FF, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.CR, (() => this.carriageReturn())), this._parser.setExecuteHandler(n.C0.BS, (() => this.backspace())), this._parser.setExecuteHandler(n.C0.HT, (() => this.tab())), this._parser.setExecuteHandler(n.C0.SO, (() => this.shiftOut())), this._parser.setExecuteHandler(n.C0.SI, (() => this.shiftIn())), this._parser.setExecuteHandler(n.C1.IND, (() => this.index())), this._parser.setExecuteHandler(n.C1.NEL, (() => this.nextLine())), this._parser.setExecuteHandler(n.C1.HTS, (() => this.tabSet())), this._parser.registerOscHandler(0, new g.OscHandler(((e4) => (this.setTitle(e4), this.setIconName(e4), true)))), this._parser.registerOscHandler(1, new g.OscHandler(((e4) => this.setIconName(e4)))), this._parser.registerOscHandler(2, new g.OscHandler(((e4) => this.setTitle(e4)))), this._parser.registerOscHandler(4, new g.OscHandler(((e4) => this.setOrReportIndexedColor(e4)))), this._parser.registerOscHandler(8, new g.OscHandler(((e4) => this.setHyperlink(e4)))), this._parser.registerOscHandler(10, new g.OscHandler(((e4) => this.setOrReportFgColor(e4)))), this._parser.registerOscHandler(11, new g.OscHandler(((e4) => this.setOrReportBgColor(e4)))), this._parser.registerOscHandler(12, new g.OscHandler(((e4) => this.setOrReportCursorColor(e4)))), this._parser.registerOscHandler(104, new g.OscHandler(((e4) => this.restoreIndexedColor(e4)))), this._parser.registerOscHandler(110, new g.OscHandler(((e4) => this.restoreFgColor(e4)))), this._parser.registerOscHandler(111, new g.OscHandler(((e4) => this.restoreBgColor(e4)))), this._parser.registerOscHandler(112, new g.OscHandler(((e4) => this.restoreCursorColor(e4)))), this._parser.registerEscHandler({ final: "7" }, (() => this.saveCursor())), this._parser.registerEscHandler({ final: "8" }, (() => this.restoreCursor())), this._parser.registerEscHandler({ final: "D" }, (() => this.index())), this._parser.registerEscHandler({ final: "E" }, (() => this.nextLine())), this._parser.registerEscHandler({ final: "H" }, (() => this.tabSet())), this._parser.registerEscHandler({ final: "M" }, (() => this.reverseIndex())), this._parser.registerEscHandler({ final: "=" }, (() => this.keypadApplicationMode())), this._parser.registerEscHandler({ final: ">" }, (() => this.keypadNumericMode())), this._parser.registerEscHandler({ final: "c" }, (() => this.fullReset())), this._parser.registerEscHandler({ final: "n" }, (() => this.setgLevel(2))), this._parser.registerEscHandler({ final: "o" }, (() => this.setgLevel(3))), this._parser.registerEscHandler({ final: "|" }, (() => this.setgLevel(3))), this._parser.registerEscHandler({ final: "}" }, (() => this.setgLevel(2))), this._parser.registerEscHandler({ final: "~" }, (() => this.setgLevel(1))), this._parser.registerEscHandler({ intermediates: "%", final: "@" }, (() => this.selectDefaultCharset())), this._parser.registerEscHandler({ intermediates: "%", final: "G" }, (() => this.selectDefaultCharset()));
            for (const e4 in o.CHARSETS) this._parser.registerEscHandler({ intermediates: "(", final: e4 }, (() => this.selectCharset("(" + e4))), this._parser.registerEscHandler({ intermediates: ")", final: e4 }, (() => this.selectCharset(")" + e4))), this._parser.registerEscHandler({ intermediates: "*", final: e4 }, (() => this.selectCharset("*" + e4))), this._parser.registerEscHandler({ intermediates: "+", final: e4 }, (() => this.selectCharset("+" + e4))), this._parser.registerEscHandler({ intermediates: "-", final: e4 }, (() => this.selectCharset("-" + e4))), this._parser.registerEscHandler({ intermediates: ".", final: e4 }, (() => this.selectCharset("." + e4))), this._parser.registerEscHandler({ intermediates: "/", final: e4 }, (() => this.selectCharset("/" + e4)));
            this._parser.registerEscHandler({ intermediates: "#", final: "8" }, (() => this.screenAlignmentPattern())), this._parser.setErrorHandler(((e4) => (this._logService.error("Parsing error: ", e4), e4))), this._parser.registerDcsHandler({ intermediates: "$", final: "q" }, new m.DcsHandler(((e4, t4) => this.requestStatusString(e4, t4))));
          }
          _preserveStack(e3, t3, i3, s3) {
            this._parseStack.paused = true, this._parseStack.cursorStartX = e3, this._parseStack.cursorStartY = t3, this._parseStack.decodedLength = i3, this._parseStack.position = s3;
          }
          _logSlowResolvingAsync(e3) {
            this._logService.logLevel <= v.LogLevelEnum.WARN && Promise.race([e3, new Promise(((e4, t3) => setTimeout((() => t3("#SLOW_TIMEOUT")), 5e3)))]).catch(((e4) => {
              if ("#SLOW_TIMEOUT" !== e4) throw e4;
              console.warn("async parser handler taking longer than 5000 ms");
            }));
          }
          _getCurrentLinkId() {
            return this._curAttrData.extended.urlId;
          }
          parse(e3, t3) {
            let i3, s3 = this._activeBuffer.x, r2 = this._activeBuffer.y, n2 = 0;
            const o2 = this._parseStack.paused;
            if (o2) {
              if (i3 = this._parser.parse(this._parseBuffer, this._parseStack.decodedLength, t3)) return this._logSlowResolvingAsync(i3), i3;
              s3 = this._parseStack.cursorStartX, r2 = this._parseStack.cursorStartY, this._parseStack.paused = false, e3.length > b && (n2 = this._parseStack.position + b);
            }
            if (this._logService.logLevel <= v.LogLevelEnum.DEBUG && this._logService.debug("parsing data" + ("string" == typeof e3 ? ` "${e3}"` : ` "${Array.prototype.map.call(e3, ((e4) => String.fromCharCode(e4))).join("")}"`), "string" == typeof e3 ? e3.split("").map(((e4) => e4.charCodeAt(0))) : e3), this._parseBuffer.length < e3.length && this._parseBuffer.length < b && (this._parseBuffer = new Uint32Array(Math.min(e3.length, b))), o2 || this._dirtyRowTracker.clearRange(), e3.length > b) for (let t4 = n2; t4 < e3.length; t4 += b) {
              const n3 = t4 + b < e3.length ? t4 + b : e3.length, o3 = "string" == typeof e3 ? this._stringDecoder.decode(e3.substring(t4, n3), this._parseBuffer) : this._utf8Decoder.decode(e3.subarray(t4, n3), this._parseBuffer);
              if (i3 = this._parser.parse(this._parseBuffer, o3)) return this._preserveStack(s3, r2, o3, t4), this._logSlowResolvingAsync(i3), i3;
            }
            else if (!o2) {
              const t4 = "string" == typeof e3 ? this._stringDecoder.decode(e3, this._parseBuffer) : this._utf8Decoder.decode(e3, this._parseBuffer);
              if (i3 = this._parser.parse(this._parseBuffer, t4)) return this._preserveStack(s3, r2, t4, 0), this._logSlowResolvingAsync(i3), i3;
            }
            this._activeBuffer.x === s3 && this._activeBuffer.y === r2 || this._onCursorMove.fire();
            const a2 = this._dirtyRowTracker.end + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp), h2 = this._dirtyRowTracker.start + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
            h2 < this._bufferService.rows && this._onRequestRefreshRows.fire(Math.min(h2, this._bufferService.rows - 1), Math.min(a2, this._bufferService.rows - 1));
          }
          print(e3, t3, i3) {
            let s3, r2;
            const n2 = this._charsetService.charset, o2 = this._optionsService.rawOptions.screenReaderMode, a2 = this._bufferService.cols, h2 = this._coreService.decPrivateModes.wraparound, d2 = this._coreService.modes.insertMode, u2 = this._curAttrData;
            let f2 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
            this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._activeBuffer.x && i3 - t3 > 0 && 2 === f2.getWidth(this._activeBuffer.x - 1) && f2.setCellFromCodepoint(this._activeBuffer.x - 1, 0, 1, u2);
            let v2 = this._parser.precedingJoinState;
            for (let g2 = t3; g2 < i3; ++g2) {
              if (s3 = e3[g2], s3 < 127 && n2) {
                const e4 = n2[String.fromCharCode(s3)];
                e4 && (s3 = e4.charCodeAt(0));
              }
              const t4 = this._unicodeService.charProperties(s3, v2);
              r2 = p.UnicodeService.extractWidth(t4);
              const i4 = p.UnicodeService.extractShouldJoin(t4), m2 = i4 ? p.UnicodeService.extractWidth(v2) : 0;
              if (v2 = t4, o2 && this._onA11yChar.fire((0, c.stringFromCodePoint)(s3)), this._getCurrentLinkId() && this._oscLinkService.addLineToLink(this._getCurrentLinkId(), this._activeBuffer.ybase + this._activeBuffer.y), this._activeBuffer.x + r2 - m2 > a2) {
                if (h2) {
                  const e4 = f2;
                  let t5 = this._activeBuffer.x - m2;
                  for (this._activeBuffer.x = m2, this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData(), true)) : (this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = true), f2 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y), m2 > 0 && f2 instanceof l.BufferLine && f2.copyCellsFrom(e4, t5, 0, m2, false); t5 < a2; ) e4.setCellFromCodepoint(t5++, 0, 1, u2);
                } else if (this._activeBuffer.x = a2 - 1, 2 === r2) continue;
              }
              if (i4 && this._activeBuffer.x) {
                const e4 = f2.getWidth(this._activeBuffer.x - 1) ? 1 : 2;
                f2.addCodepointToCell(this._activeBuffer.x - e4, s3, r2);
                for (let e5 = r2 - m2; --e5 >= 0; ) f2.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, u2);
              } else if (d2 && (f2.insertCells(this._activeBuffer.x, r2 - m2, this._activeBuffer.getNullCell(u2)), 2 === f2.getWidth(a2 - 1) && f2.setCellFromCodepoint(a2 - 1, _.NULL_CELL_CODE, _.NULL_CELL_WIDTH, u2)), f2.setCellFromCodepoint(this._activeBuffer.x++, s3, r2, u2), r2 > 0) for (; --r2; ) f2.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, u2);
            }
            this._parser.precedingJoinState = v2, this._activeBuffer.x < a2 && i3 - t3 > 0 && 0 === f2.getWidth(this._activeBuffer.x) && !f2.hasContent(this._activeBuffer.x) && f2.setCellFromCodepoint(this._activeBuffer.x, 0, 1, u2), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
          }
          registerCsiHandler(e3, t3) {
            return "t" !== e3.final || e3.prefix || e3.intermediates ? this._parser.registerCsiHandler(e3, t3) : this._parser.registerCsiHandler(e3, ((e4) => !w(e4.params[0], this._optionsService.rawOptions.windowOptions) || t3(e4)));
          }
          registerDcsHandler(e3, t3) {
            return this._parser.registerDcsHandler(e3, new m.DcsHandler(t3));
          }
          registerEscHandler(e3, t3) {
            return this._parser.registerEscHandler(e3, t3);
          }
          registerOscHandler(e3, t3) {
            return this._parser.registerOscHandler(e3, new g.OscHandler(t3));
          }
          bell() {
            return this._onRequestBell.fire(), true;
          }
          lineFeed() {
            return this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._optionsService.rawOptions.convertEol && (this._activeBuffer.x = 0), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows ? this._activeBuffer.y = this._bufferService.rows - 1 : this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = false, this._activeBuffer.x >= this._bufferService.cols && this._activeBuffer.x--, this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._onLineFeed.fire(), true;
          }
          carriageReturn() {
            return this._activeBuffer.x = 0, true;
          }
          backspace() {
            if (!this._coreService.decPrivateModes.reverseWraparound) return this._restrictCursor(), this._activeBuffer.x > 0 && this._activeBuffer.x--, true;
            if (this._restrictCursor(this._bufferService.cols), this._activeBuffer.x > 0) this._activeBuffer.x--;
            else if (0 === this._activeBuffer.x && this._activeBuffer.y > this._activeBuffer.scrollTop && this._activeBuffer.y <= this._activeBuffer.scrollBottom && this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y)?.isWrapped) {
              this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = false, this._activeBuffer.y--, this._activeBuffer.x = this._bufferService.cols - 1;
              const e3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
              e3.hasWidth(this._activeBuffer.x) && !e3.hasContent(this._activeBuffer.x) && this._activeBuffer.x--;
            }
            return this._restrictCursor(), true;
          }
          tab() {
            if (this._activeBuffer.x >= this._bufferService.cols) return true;
            const e3 = this._activeBuffer.x;
            return this._activeBuffer.x = this._activeBuffer.nextStop(), this._optionsService.rawOptions.screenReaderMode && this._onA11yTab.fire(this._activeBuffer.x - e3), true;
          }
          shiftOut() {
            return this._charsetService.setgLevel(1), true;
          }
          shiftIn() {
            return this._charsetService.setgLevel(0), true;
          }
          _restrictCursor(e3 = this._bufferService.cols - 1) {
            this._activeBuffer.x = Math.min(e3, Math.max(0, this._activeBuffer.x)), this._activeBuffer.y = this._coreService.decPrivateModes.origin ? Math.min(this._activeBuffer.scrollBottom, Math.max(this._activeBuffer.scrollTop, this._activeBuffer.y)) : Math.min(this._bufferService.rows - 1, Math.max(0, this._activeBuffer.y)), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
          }
          _setCursor(e3, t3) {
            this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._coreService.decPrivateModes.origin ? (this._activeBuffer.x = e3, this._activeBuffer.y = this._activeBuffer.scrollTop + t3) : (this._activeBuffer.x = e3, this._activeBuffer.y = t3), this._restrictCursor(), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
          }
          _moveCursor(e3, t3) {
            this._restrictCursor(), this._setCursor(this._activeBuffer.x + e3, this._activeBuffer.y + t3);
          }
          cursorUp(e3) {
            const t3 = this._activeBuffer.y - this._activeBuffer.scrollTop;
            return t3 >= 0 ? this._moveCursor(0, -Math.min(t3, e3.params[0] || 1)) : this._moveCursor(0, -(e3.params[0] || 1)), true;
          }
          cursorDown(e3) {
            const t3 = this._activeBuffer.scrollBottom - this._activeBuffer.y;
            return t3 >= 0 ? this._moveCursor(0, Math.min(t3, e3.params[0] || 1)) : this._moveCursor(0, e3.params[0] || 1), true;
          }
          cursorForward(e3) {
            return this._moveCursor(e3.params[0] || 1, 0), true;
          }
          cursorBackward(e3) {
            return this._moveCursor(-(e3.params[0] || 1), 0), true;
          }
          cursorNextLine(e3) {
            return this.cursorDown(e3), this._activeBuffer.x = 0, true;
          }
          cursorPrecedingLine(e3) {
            return this.cursorUp(e3), this._activeBuffer.x = 0, true;
          }
          cursorCharAbsolute(e3) {
            return this._setCursor((e3.params[0] || 1) - 1, this._activeBuffer.y), true;
          }
          cursorPosition(e3) {
            return this._setCursor(e3.length >= 2 ? (e3.params[1] || 1) - 1 : 0, (e3.params[0] || 1) - 1), true;
          }
          charPosAbsolute(e3) {
            return this._setCursor((e3.params[0] || 1) - 1, this._activeBuffer.y), true;
          }
          hPositionRelative(e3) {
            return this._moveCursor(e3.params[0] || 1, 0), true;
          }
          linePosAbsolute(e3) {
            return this._setCursor(this._activeBuffer.x, (e3.params[0] || 1) - 1), true;
          }
          vPositionRelative(e3) {
            return this._moveCursor(0, e3.params[0] || 1), true;
          }
          hVPosition(e3) {
            return this.cursorPosition(e3), true;
          }
          tabClear(e3) {
            const t3 = e3.params[0];
            return 0 === t3 ? delete this._activeBuffer.tabs[this._activeBuffer.x] : 3 === t3 && (this._activeBuffer.tabs = {}), true;
          }
          cursorForwardTab(e3) {
            if (this._activeBuffer.x >= this._bufferService.cols) return true;
            let t3 = e3.params[0] || 1;
            for (; t3--; ) this._activeBuffer.x = this._activeBuffer.nextStop();
            return true;
          }
          cursorBackwardTab(e3) {
            if (this._activeBuffer.x >= this._bufferService.cols) return true;
            let t3 = e3.params[0] || 1;
            for (; t3--; ) this._activeBuffer.x = this._activeBuffer.prevStop();
            return true;
          }
          selectProtected(e3) {
            const t3 = e3.params[0];
            return 1 === t3 && (this._curAttrData.bg |= 536870912), 2 !== t3 && 0 !== t3 || (this._curAttrData.bg &= -536870913), true;
          }
          _eraseInBufferLine(e3, t3, i3, s3 = false, r2 = false) {
            const n2 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e3);
            n2.replaceCells(t3, i3, this._activeBuffer.getNullCell(this._eraseAttrData()), r2), s3 && (n2.isWrapped = false);
          }
          _resetBufferLine(e3, t3 = false) {
            const i3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e3);
            i3 && (i3.fill(this._activeBuffer.getNullCell(this._eraseAttrData()), t3), this._bufferService.buffer.clearMarkers(this._activeBuffer.ybase + e3), i3.isWrapped = false);
          }
          eraseInDisplay(e3, t3 = false) {
            let i3;
            switch (this._restrictCursor(this._bufferService.cols), e3.params[0]) {
              case 0:
                for (i3 = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i3), this._eraseInBufferLine(i3++, this._activeBuffer.x, this._bufferService.cols, 0 === this._activeBuffer.x, t3); i3 < this._bufferService.rows; i3++) this._resetBufferLine(i3, t3);
                this._dirtyRowTracker.markDirty(i3);
                break;
              case 1:
                for (i3 = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i3), this._eraseInBufferLine(i3, 0, this._activeBuffer.x + 1, true, t3), this._activeBuffer.x + 1 >= this._bufferService.cols && (this._activeBuffer.lines.get(i3 + 1).isWrapped = false); i3--; ) this._resetBufferLine(i3, t3);
                this._dirtyRowTracker.markDirty(0);
                break;
              case 2:
                for (i3 = this._bufferService.rows, this._dirtyRowTracker.markDirty(i3 - 1); i3--; ) this._resetBufferLine(i3, t3);
                this._dirtyRowTracker.markDirty(0);
                break;
              case 3:
                const e4 = this._activeBuffer.lines.length - this._bufferService.rows;
                e4 > 0 && (this._activeBuffer.lines.trimStart(e4), this._activeBuffer.ybase = Math.max(this._activeBuffer.ybase - e4, 0), this._activeBuffer.ydisp = Math.max(this._activeBuffer.ydisp - e4, 0), this._onScroll.fire(0));
            }
            return true;
          }
          eraseInLine(e3, t3 = false) {
            switch (this._restrictCursor(this._bufferService.cols), e3.params[0]) {
              case 0:
                this._eraseInBufferLine(this._activeBuffer.y, this._activeBuffer.x, this._bufferService.cols, 0 === this._activeBuffer.x, t3);
                break;
              case 1:
                this._eraseInBufferLine(this._activeBuffer.y, 0, this._activeBuffer.x + 1, false, t3);
                break;
              case 2:
                this._eraseInBufferLine(this._activeBuffer.y, 0, this._bufferService.cols, true, t3);
            }
            return this._dirtyRowTracker.markDirty(this._activeBuffer.y), true;
          }
          insertLines(e3) {
            this._restrictCursor();
            let t3 = e3.params[0] || 1;
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const i3 = this._activeBuffer.ybase + this._activeBuffer.y, s3 = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, r2 = this._bufferService.rows - 1 + this._activeBuffer.ybase - s3 + 1;
            for (; t3--; ) this._activeBuffer.lines.splice(r2 - 1, 1), this._activeBuffer.lines.splice(i3, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, true;
          }
          deleteLines(e3) {
            this._restrictCursor();
            let t3 = e3.params[0] || 1;
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const i3 = this._activeBuffer.ybase + this._activeBuffer.y;
            let s3;
            for (s3 = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, s3 = this._bufferService.rows - 1 + this._activeBuffer.ybase - s3; t3--; ) this._activeBuffer.lines.splice(i3, 1), this._activeBuffer.lines.splice(s3, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, true;
          }
          insertChars(e3) {
            this._restrictCursor();
            const t3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
            return t3 && (t3.insertCells(this._activeBuffer.x, e3.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), true;
          }
          deleteChars(e3) {
            this._restrictCursor();
            const t3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
            return t3 && (t3.deleteCells(this._activeBuffer.x, e3.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), true;
          }
          scrollUp(e3) {
            let t3 = e3.params[0] || 1;
            for (; t3--; ) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          scrollDown(e3) {
            let t3 = e3.params[0] || 1;
            for (; t3--; ) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 0, this._activeBuffer.getBlankLine(l.DEFAULT_ATTR_DATA));
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          scrollLeft(e3) {
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const t3 = e3.params[0] || 1;
            for (let e4 = this._activeBuffer.scrollTop; e4 <= this._activeBuffer.scrollBottom; ++e4) {
              const i3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e4);
              i3.deleteCells(0, t3, this._activeBuffer.getNullCell(this._eraseAttrData())), i3.isWrapped = false;
            }
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          scrollRight(e3) {
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const t3 = e3.params[0] || 1;
            for (let e4 = this._activeBuffer.scrollTop; e4 <= this._activeBuffer.scrollBottom; ++e4) {
              const i3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e4);
              i3.insertCells(0, t3, this._activeBuffer.getNullCell(this._eraseAttrData())), i3.isWrapped = false;
            }
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          insertColumns(e3) {
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const t3 = e3.params[0] || 1;
            for (let e4 = this._activeBuffer.scrollTop; e4 <= this._activeBuffer.scrollBottom; ++e4) {
              const i3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e4);
              i3.insertCells(this._activeBuffer.x, t3, this._activeBuffer.getNullCell(this._eraseAttrData())), i3.isWrapped = false;
            }
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          deleteColumns(e3) {
            if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return true;
            const t3 = e3.params[0] || 1;
            for (let e4 = this._activeBuffer.scrollTop; e4 <= this._activeBuffer.scrollBottom; ++e4) {
              const i3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + e4);
              i3.deleteCells(this._activeBuffer.x, t3, this._activeBuffer.getNullCell(this._eraseAttrData())), i3.isWrapped = false;
            }
            return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), true;
          }
          eraseChars(e3) {
            this._restrictCursor();
            const t3 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
            return t3 && (t3.replaceCells(this._activeBuffer.x, this._activeBuffer.x + (e3.params[0] || 1), this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), true;
          }
          repeatPrecedingCharacter(e3) {
            const t3 = this._parser.precedingJoinState;
            if (!t3) return true;
            const i3 = e3.params[0] || 1, s3 = p.UnicodeService.extractWidth(t3), r2 = this._activeBuffer.x - s3, n2 = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).getString(r2), o2 = new Uint32Array(n2.length * i3);
            let a2 = 0;
            for (let e4 = 0; e4 < n2.length; ) {
              const t4 = n2.codePointAt(e4) || 0;
              o2[a2++] = t4, e4 += t4 > 65535 ? 2 : 1;
            }
            let h2 = a2;
            for (let e4 = 1; e4 < i3; ++e4) o2.copyWithin(h2, 0, a2), h2 += a2;
            return this.print(o2, 0, h2), true;
          }
          sendDeviceAttributesPrimary(e3) {
            return e3.params[0] > 0 || (this._is("xterm") || this._is("rxvt-unicode") || this._is("screen") ? this._coreService.triggerDataEvent(n.C0.ESC + "[?1;2c") : this._is("linux") && this._coreService.triggerDataEvent(n.C0.ESC + "[?6c")), true;
          }
          sendDeviceAttributesSecondary(e3) {
            return e3.params[0] > 0 || (this._is("xterm") ? this._coreService.triggerDataEvent(n.C0.ESC + "[>0;276;0c") : this._is("rxvt-unicode") ? this._coreService.triggerDataEvent(n.C0.ESC + "[>85;95;0c") : this._is("linux") ? this._coreService.triggerDataEvent(e3.params[0] + "c") : this._is("screen") && this._coreService.triggerDataEvent(n.C0.ESC + "[>83;40003;0c")), true;
          }
          _is(e3) {
            return 0 === (this._optionsService.rawOptions.termName + "").indexOf(e3);
          }
          setMode(e3) {
            for (let t3 = 0; t3 < e3.length; t3++) switch (e3.params[t3]) {
              case 4:
                this._coreService.modes.insertMode = true;
                break;
              case 20:
                this._optionsService.options.convertEol = true;
            }
            return true;
          }
          setModePrivate(e3) {
            for (let t3 = 0; t3 < e3.length; t3++) switch (e3.params[t3]) {
              case 1:
                this._coreService.decPrivateModes.applicationCursorKeys = true;
                break;
              case 2:
                this._charsetService.setgCharset(0, o.DEFAULT_CHARSET), this._charsetService.setgCharset(1, o.DEFAULT_CHARSET), this._charsetService.setgCharset(2, o.DEFAULT_CHARSET), this._charsetService.setgCharset(3, o.DEFAULT_CHARSET);
                break;
              case 3:
                this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(132, this._bufferService.rows), this._onRequestReset.fire());
                break;
              case 6:
                this._coreService.decPrivateModes.origin = true, this._setCursor(0, 0);
                break;
              case 7:
                this._coreService.decPrivateModes.wraparound = true;
                break;
              case 12:
                this._optionsService.options.cursorBlink = true;
                break;
              case 45:
                this._coreService.decPrivateModes.reverseWraparound = true;
                break;
              case 66:
                this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = true, this._onRequestSyncScrollBar.fire();
                break;
              case 9:
                this._coreMouseService.activeProtocol = "X10";
                break;
              case 1e3:
                this._coreMouseService.activeProtocol = "VT200";
                break;
              case 1002:
                this._coreMouseService.activeProtocol = "DRAG";
                break;
              case 1003:
                this._coreMouseService.activeProtocol = "ANY";
                break;
              case 1004:
                this._coreService.decPrivateModes.sendFocus = true, this._onRequestSendFocus.fire();
                break;
              case 1005:
                this._logService.debug("DECSET 1005 not supported (see #2507)");
                break;
              case 1006:
                this._coreMouseService.activeEncoding = "SGR";
                break;
              case 1015:
                this._logService.debug("DECSET 1015 not supported (see #2507)");
                break;
              case 1016:
                this._coreMouseService.activeEncoding = "SGR_PIXELS";
                break;
              case 25:
                this._coreService.isCursorHidden = false;
                break;
              case 1048:
                this.saveCursor();
                break;
              case 1049:
                this.saveCursor();
              case 47:
              case 1047:
                this._bufferService.buffers.activateAltBuffer(this._eraseAttrData()), this._coreService.isCursorInitialized = true, this._onRequestRefreshRows.fire(0, this._bufferService.rows - 1), this._onRequestSyncScrollBar.fire();
                break;
              case 2004:
                this._coreService.decPrivateModes.bracketedPasteMode = true;
            }
            return true;
          }
          resetMode(e3) {
            for (let t3 = 0; t3 < e3.length; t3++) switch (e3.params[t3]) {
              case 4:
                this._coreService.modes.insertMode = false;
                break;
              case 20:
                this._optionsService.options.convertEol = false;
            }
            return true;
          }
          resetModePrivate(e3) {
            for (let t3 = 0; t3 < e3.length; t3++) switch (e3.params[t3]) {
              case 1:
                this._coreService.decPrivateModes.applicationCursorKeys = false;
                break;
              case 3:
                this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(80, this._bufferService.rows), this._onRequestReset.fire());
                break;
              case 6:
                this._coreService.decPrivateModes.origin = false, this._setCursor(0, 0);
                break;
              case 7:
                this._coreService.decPrivateModes.wraparound = false;
                break;
              case 12:
                this._optionsService.options.cursorBlink = false;
                break;
              case 45:
                this._coreService.decPrivateModes.reverseWraparound = false;
                break;
              case 66:
                this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = false, this._onRequestSyncScrollBar.fire();
                break;
              case 9:
              case 1e3:
              case 1002:
              case 1003:
                this._coreMouseService.activeProtocol = "NONE";
                break;
              case 1004:
                this._coreService.decPrivateModes.sendFocus = false;
                break;
              case 1005:
                this._logService.debug("DECRST 1005 not supported (see #2507)");
                break;
              case 1006:
              case 1016:
                this._coreMouseService.activeEncoding = "DEFAULT";
                break;
              case 1015:
                this._logService.debug("DECRST 1015 not supported (see #2507)");
                break;
              case 25:
                this._coreService.isCursorHidden = true;
                break;
              case 1048:
                this.restoreCursor();
                break;
              case 1049:
              case 47:
              case 1047:
                this._bufferService.buffers.activateNormalBuffer(), 1049 === e3.params[t3] && this.restoreCursor(), this._coreService.isCursorInitialized = true, this._onRequestRefreshRows.fire(0, this._bufferService.rows - 1), this._onRequestSyncScrollBar.fire();
                break;
              case 2004:
                this._coreService.decPrivateModes.bracketedPasteMode = false;
            }
            return true;
          }
          requestMode(e3, t3) {
            const i3 = this._coreService.decPrivateModes, { activeProtocol: s3, activeEncoding: r2 } = this._coreMouseService, o2 = this._coreService, { buffers: a2, cols: h2 } = this._bufferService, { active: c2, alt: l2 } = a2, d2 = this._optionsService.rawOptions, _2 = (e4) => e4 ? 1 : 2, u2 = e3.params[0];
            return f2 = u2, v2 = t3 ? 2 === u2 ? 4 : 4 === u2 ? _2(o2.modes.insertMode) : 12 === u2 ? 3 : 20 === u2 ? _2(d2.convertEol) : 0 : 1 === u2 ? _2(i3.applicationCursorKeys) : 3 === u2 ? d2.windowOptions.setWinLines ? 80 === h2 ? 2 : 132 === h2 ? 1 : 0 : 0 : 6 === u2 ? _2(i3.origin) : 7 === u2 ? _2(i3.wraparound) : 8 === u2 ? 3 : 9 === u2 ? _2("X10" === s3) : 12 === u2 ? _2(d2.cursorBlink) : 25 === u2 ? _2(!o2.isCursorHidden) : 45 === u2 ? _2(i3.reverseWraparound) : 66 === u2 ? _2(i3.applicationKeypad) : 67 === u2 ? 4 : 1e3 === u2 ? _2("VT200" === s3) : 1002 === u2 ? _2("DRAG" === s3) : 1003 === u2 ? _2("ANY" === s3) : 1004 === u2 ? _2(i3.sendFocus) : 1005 === u2 ? 4 : 1006 === u2 ? _2("SGR" === r2) : 1015 === u2 ? 4 : 1016 === u2 ? _2("SGR_PIXELS" === r2) : 1048 === u2 ? 1 : 47 === u2 || 1047 === u2 || 1049 === u2 ? _2(c2 === l2) : 2004 === u2 ? _2(i3.bracketedPasteMode) : 0, o2.triggerDataEvent(`${n.C0.ESC}[${t3 ? "" : "?"}${f2};${v2}$y`), true;
            var f2, v2;
          }
          _updateAttrColor(e3, t3, i3, s3, r2) {
            return 2 === t3 ? (e3 |= 50331648, e3 &= -16777216, e3 |= f.AttributeData.fromColorRGB([i3, s3, r2])) : 5 === t3 && (e3 &= -50331904, e3 |= 33554432 | 255 & i3), e3;
          }
          _extractColor(e3, t3, i3) {
            const s3 = [0, 0, -1, 0, 0, 0];
            let r2 = 0, n2 = 0;
            do {
              if (s3[n2 + r2] = e3.params[t3 + n2], e3.hasSubParams(t3 + n2)) {
                const i4 = e3.getSubParams(t3 + n2);
                let o2 = 0;
                do {
                  5 === s3[1] && (r2 = 1), s3[n2 + o2 + 1 + r2] = i4[o2];
                } while (++o2 < i4.length && o2 + n2 + 1 + r2 < s3.length);
                break;
              }
              if (5 === s3[1] && n2 + r2 >= 2 || 2 === s3[1] && n2 + r2 >= 5) break;
              s3[1] && (r2 = 1);
            } while (++n2 + t3 < e3.length && n2 + r2 < s3.length);
            for (let e4 = 2; e4 < s3.length; ++e4) -1 === s3[e4] && (s3[e4] = 0);
            switch (s3[0]) {
              case 38:
                i3.fg = this._updateAttrColor(i3.fg, s3[1], s3[3], s3[4], s3[5]);
                break;
              case 48:
                i3.bg = this._updateAttrColor(i3.bg, s3[1], s3[3], s3[4], s3[5]);
                break;
              case 58:
                i3.extended = i3.extended.clone(), i3.extended.underlineColor = this._updateAttrColor(i3.extended.underlineColor, s3[1], s3[3], s3[4], s3[5]);
            }
            return n2;
          }
          _processUnderline(e3, t3) {
            t3.extended = t3.extended.clone(), (!~e3 || e3 > 5) && (e3 = 1), t3.extended.underlineStyle = e3, t3.fg |= 268435456, 0 === e3 && (t3.fg &= -268435457), t3.updateExtended();
          }
          _processSGR0(e3) {
            e3.fg = l.DEFAULT_ATTR_DATA.fg, e3.bg = l.DEFAULT_ATTR_DATA.bg, e3.extended = e3.extended.clone(), e3.extended.underlineStyle = 0, e3.extended.underlineColor &= -67108864, e3.updateExtended();
          }
          charAttributes(e3) {
            if (1 === e3.length && 0 === e3.params[0]) return this._processSGR0(this._curAttrData), true;
            const t3 = e3.length;
            let i3;
            const s3 = this._curAttrData;
            for (let r2 = 0; r2 < t3; r2++) i3 = e3.params[r2], i3 >= 30 && i3 <= 37 ? (s3.fg &= -50331904, s3.fg |= 16777216 | i3 - 30) : i3 >= 40 && i3 <= 47 ? (s3.bg &= -50331904, s3.bg |= 16777216 | i3 - 40) : i3 >= 90 && i3 <= 97 ? (s3.fg &= -50331904, s3.fg |= 16777224 | i3 - 90) : i3 >= 100 && i3 <= 107 ? (s3.bg &= -50331904, s3.bg |= 16777224 | i3 - 100) : 0 === i3 ? this._processSGR0(s3) : 1 === i3 ? s3.fg |= 134217728 : 3 === i3 ? s3.bg |= 67108864 : 4 === i3 ? (s3.fg |= 268435456, this._processUnderline(e3.hasSubParams(r2) ? e3.getSubParams(r2)[0] : 1, s3)) : 5 === i3 ? s3.fg |= 536870912 : 7 === i3 ? s3.fg |= 67108864 : 8 === i3 ? s3.fg |= 1073741824 : 9 === i3 ? s3.fg |= 2147483648 : 2 === i3 ? s3.bg |= 134217728 : 21 === i3 ? this._processUnderline(2, s3) : 22 === i3 ? (s3.fg &= -134217729, s3.bg &= -134217729) : 23 === i3 ? s3.bg &= -67108865 : 24 === i3 ? (s3.fg &= -268435457, this._processUnderline(0, s3)) : 25 === i3 ? s3.fg &= -536870913 : 27 === i3 ? s3.fg &= -67108865 : 28 === i3 ? s3.fg &= -1073741825 : 29 === i3 ? s3.fg &= 2147483647 : 39 === i3 ? (s3.fg &= -67108864, s3.fg |= 16777215 & l.DEFAULT_ATTR_DATA.fg) : 49 === i3 ? (s3.bg &= -67108864, s3.bg |= 16777215 & l.DEFAULT_ATTR_DATA.bg) : 38 === i3 || 48 === i3 || 58 === i3 ? r2 += this._extractColor(e3, r2, s3) : 53 === i3 ? s3.bg |= 1073741824 : 55 === i3 ? s3.bg &= -1073741825 : 59 === i3 ? (s3.extended = s3.extended.clone(), s3.extended.underlineColor = -1, s3.updateExtended()) : 100 === i3 ? (s3.fg &= -67108864, s3.fg |= 16777215 & l.DEFAULT_ATTR_DATA.fg, s3.bg &= -67108864, s3.bg |= 16777215 & l.DEFAULT_ATTR_DATA.bg) : this._logService.debug("Unknown SGR attribute: %d.", i3);
            return true;
          }
          deviceStatus(e3) {
            switch (e3.params[0]) {
              case 5:
                this._coreService.triggerDataEvent(`${n.C0.ESC}[0n`);
                break;
              case 6:
                const e4 = this._activeBuffer.y + 1, t3 = this._activeBuffer.x + 1;
                this._coreService.triggerDataEvent(`${n.C0.ESC}[${e4};${t3}R`);
            }
            return true;
          }
          deviceStatusPrivate(e3) {
            if (6 === e3.params[0]) {
              const e4 = this._activeBuffer.y + 1, t3 = this._activeBuffer.x + 1;
              this._coreService.triggerDataEvent(`${n.C0.ESC}[?${e4};${t3}R`);
            }
            return true;
          }
          softReset(e3) {
            return this._coreService.isCursorHidden = false, this._onRequestSyncScrollBar.fire(), this._activeBuffer.scrollTop = 0, this._activeBuffer.scrollBottom = this._bufferService.rows - 1, this._curAttrData = l.DEFAULT_ATTR_DATA.clone(), this._coreService.reset(), this._charsetService.reset(), this._activeBuffer.savedX = 0, this._activeBuffer.savedY = this._activeBuffer.ybase, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, this._coreService.decPrivateModes.origin = false, true;
          }
          setCursorStyle(e3) {
            const t3 = e3.params[0] || 1;
            switch (t3) {
              case 1:
              case 2:
                this._optionsService.options.cursorStyle = "block";
                break;
              case 3:
              case 4:
                this._optionsService.options.cursorStyle = "underline";
                break;
              case 5:
              case 6:
                this._optionsService.options.cursorStyle = "bar";
            }
            const i3 = t3 % 2 == 1;
            return this._optionsService.options.cursorBlink = i3, true;
          }
          setScrollRegion(e3) {
            const t3 = e3.params[0] || 1;
            let i3;
            return (e3.length < 2 || (i3 = e3.params[1]) > this._bufferService.rows || 0 === i3) && (i3 = this._bufferService.rows), i3 > t3 && (this._activeBuffer.scrollTop = t3 - 1, this._activeBuffer.scrollBottom = i3 - 1, this._setCursor(0, 0)), true;
          }
          windowOptions(e3) {
            if (!w(e3.params[0], this._optionsService.rawOptions.windowOptions)) return true;
            const t3 = e3.length > 1 ? e3.params[1] : 0;
            switch (e3.params[0]) {
              case 14:
                2 !== t3 && this._onRequestWindowsOptionsReport.fire(y.GET_WIN_SIZE_PIXELS);
                break;
              case 16:
                this._onRequestWindowsOptionsReport.fire(y.GET_CELL_SIZE_PIXELS);
                break;
              case 18:
                this._bufferService && this._coreService.triggerDataEvent(`${n.C0.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`);
                break;
              case 22:
                0 !== t3 && 2 !== t3 || (this._windowTitleStack.push(this._windowTitle), this._windowTitleStack.length > 10 && this._windowTitleStack.shift()), 0 !== t3 && 1 !== t3 || (this._iconNameStack.push(this._iconName), this._iconNameStack.length > 10 && this._iconNameStack.shift());
                break;
              case 23:
                0 !== t3 && 2 !== t3 || this._windowTitleStack.length && this.setTitle(this._windowTitleStack.pop()), 0 !== t3 && 1 !== t3 || this._iconNameStack.length && this.setIconName(this._iconNameStack.pop());
            }
            return true;
          }
          saveCursor(e3) {
            return this._activeBuffer.savedX = this._activeBuffer.x, this._activeBuffer.savedY = this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, true;
          }
          restoreCursor(e3) {
            return this._activeBuffer.x = this._activeBuffer.savedX || 0, this._activeBuffer.y = Math.max(this._activeBuffer.savedY - this._activeBuffer.ybase, 0), this._curAttrData.fg = this._activeBuffer.savedCurAttrData.fg, this._curAttrData.bg = this._activeBuffer.savedCurAttrData.bg, this._charsetService.charset = this._savedCharset, this._activeBuffer.savedCharset && (this._charsetService.charset = this._activeBuffer.savedCharset), this._restrictCursor(), true;
          }
          setTitle(e3) {
            return this._windowTitle = e3, this._onTitleChange.fire(e3), true;
          }
          setIconName(e3) {
            return this._iconName = e3, true;
          }
          setOrReportIndexedColor(e3) {
            const t3 = [], i3 = e3.split(";");
            for (; i3.length > 1; ) {
              const e4 = i3.shift(), s3 = i3.shift();
              if (/^\d+$/.exec(e4)) {
                const i4 = parseInt(e4);
                if (D(i4)) if ("?" === s3) t3.push({ type: 0, index: i4 });
                else {
                  const e5 = (0, S.parseColor)(s3);
                  e5 && t3.push({ type: 1, index: i4, color: e5 });
                }
              }
            }
            return t3.length && this._onColor.fire(t3), true;
          }
          setHyperlink(e3) {
            const t3 = e3.split(";");
            return !(t3.length < 2) && (t3[1] ? this._createHyperlink(t3[0], t3[1]) : !t3[0] && this._finishHyperlink());
          }
          _createHyperlink(e3, t3) {
            this._getCurrentLinkId() && this._finishHyperlink();
            const i3 = e3.split(":");
            let s3;
            const r2 = i3.findIndex(((e4) => e4.startsWith("id=")));
            return -1 !== r2 && (s3 = i3[r2].slice(3) || void 0), this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = this._oscLinkService.registerLink({ id: s3, uri: t3 }), this._curAttrData.updateExtended(), true;
          }
          _finishHyperlink() {
            return this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = 0, this._curAttrData.updateExtended(), true;
          }
          _setOrReportSpecialColor(e3, t3) {
            const i3 = e3.split(";");
            for (let e4 = 0; e4 < i3.length && !(t3 >= this._specialColors.length); ++e4, ++t3) if ("?" === i3[e4]) this._onColor.fire([{ type: 0, index: this._specialColors[t3] }]);
            else {
              const s3 = (0, S.parseColor)(i3[e4]);
              s3 && this._onColor.fire([{ type: 1, index: this._specialColors[t3], color: s3 }]);
            }
            return true;
          }
          setOrReportFgColor(e3) {
            return this._setOrReportSpecialColor(e3, 0);
          }
          setOrReportBgColor(e3) {
            return this._setOrReportSpecialColor(e3, 1);
          }
          setOrReportCursorColor(e3) {
            return this._setOrReportSpecialColor(e3, 2);
          }
          restoreIndexedColor(e3) {
            if (!e3) return this._onColor.fire([{ type: 2 }]), true;
            const t3 = [], i3 = e3.split(";");
            for (let e4 = 0; e4 < i3.length; ++e4) if (/^\d+$/.exec(i3[e4])) {
              const s3 = parseInt(i3[e4]);
              D(s3) && t3.push({ type: 2, index: s3 });
            }
            return t3.length && this._onColor.fire(t3), true;
          }
          restoreFgColor(e3) {
            return this._onColor.fire([{ type: 2, index: 256 }]), true;
          }
          restoreBgColor(e3) {
            return this._onColor.fire([{ type: 2, index: 257 }]), true;
          }
          restoreCursorColor(e3) {
            return this._onColor.fire([{ type: 2, index: 258 }]), true;
          }
          nextLine() {
            return this._activeBuffer.x = 0, this.index(), true;
          }
          keypadApplicationMode() {
            return this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = true, this._onRequestSyncScrollBar.fire(), true;
          }
          keypadNumericMode() {
            return this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = false, this._onRequestSyncScrollBar.fire(), true;
          }
          selectDefaultCharset() {
            return this._charsetService.setgLevel(0), this._charsetService.setgCharset(0, o.DEFAULT_CHARSET), true;
          }
          selectCharset(e3) {
            return 2 !== e3.length ? (this.selectDefaultCharset(), true) : ("/" === e3[0] || this._charsetService.setgCharset(C[e3[0]], o.CHARSETS[e3[1]] || o.DEFAULT_CHARSET), true);
          }
          index() {
            return this._restrictCursor(), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._restrictCursor(), true;
          }
          tabSet() {
            return this._activeBuffer.tabs[this._activeBuffer.x] = true, true;
          }
          reverseIndex() {
            if (this._restrictCursor(), this._activeBuffer.y === this._activeBuffer.scrollTop) {
              const e3 = this._activeBuffer.scrollBottom - this._activeBuffer.scrollTop;
              this._activeBuffer.lines.shiftElements(this._activeBuffer.ybase + this._activeBuffer.y, e3, 1), this._activeBuffer.lines.set(this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.getBlankLine(this._eraseAttrData())), this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom);
            } else this._activeBuffer.y--, this._restrictCursor();
            return true;
          }
          fullReset() {
            return this._parser.reset(), this._onRequestReset.fire(), true;
          }
          reset() {
            this._curAttrData = l.DEFAULT_ATTR_DATA.clone(), this._eraseAttrDataInternal = l.DEFAULT_ATTR_DATA.clone();
          }
          _eraseAttrData() {
            return this._eraseAttrDataInternal.bg &= -67108864, this._eraseAttrDataInternal.bg |= 67108863 & this._curAttrData.bg, this._eraseAttrDataInternal;
          }
          setgLevel(e3) {
            return this._charsetService.setgLevel(e3), true;
          }
          screenAlignmentPattern() {
            const e3 = new u.CellData();
            e3.content = 1 << 22 | "E".charCodeAt(0), e3.fg = this._curAttrData.fg, e3.bg = this._curAttrData.bg, this._setCursor(0, 0);
            for (let t3 = 0; t3 < this._bufferService.rows; ++t3) {
              const i3 = this._activeBuffer.ybase + this._activeBuffer.y + t3, s3 = this._activeBuffer.lines.get(i3);
              s3 && (s3.fill(e3), s3.isWrapped = false);
            }
            return this._dirtyRowTracker.markAllDirty(), this._setCursor(0, 0), true;
          }
          requestStatusString(e3, t3) {
            const i3 = this._bufferService.buffer, s3 = this._optionsService.rawOptions;
            return ((e4) => (this._coreService.triggerDataEvent(`${n.C0.ESC}${e4}${n.C0.ESC}\\`), true))('"q' === e3 ? `P1$r${this._curAttrData.isProtected() ? 1 : 0}"q` : '"p' === e3 ? 'P1$r61;1"p' : "r" === e3 ? `P1$r${i3.scrollTop + 1};${i3.scrollBottom + 1}r` : "m" === e3 ? "P1$r0m" : " q" === e3 ? `P1$r${{ block: 2, underline: 4, bar: 6 }[s3.cursorStyle] - (s3.cursorBlink ? 1 : 0)} q` : "P0$r");
          }
          markRangeDirty(e3, t3) {
            this._dirtyRowTracker.markRangeDirty(e3, t3);
          }
        }
        t2.InputHandler = k;
        let L = class {
          constructor(e3) {
            this._bufferService = e3, this.clearRange();
          }
          clearRange() {
            this.start = this._bufferService.buffer.y, this.end = this._bufferService.buffer.y;
          }
          markDirty(e3) {
            e3 < this.start ? this.start = e3 : e3 > this.end && (this.end = e3);
          }
          markRangeDirty(e3, t3) {
            e3 > t3 && (E = e3, e3 = t3, t3 = E), e3 < this.start && (this.start = e3), t3 > this.end && (this.end = t3);
          }
          markAllDirty() {
            this.markRangeDirty(0, this._bufferService.rows - 1);
          }
        };
        function D(e3) {
          return 0 <= e3 && e3 < 256;
        }
        L = s2([r(0, v.IBufferService)], L);
      }, 844: (e2, t2) => {
        function i2(e3) {
          for (const t3 of e3) t3.dispose();
          e3.length = 0;
        }
        Object.defineProperty(t2, "__esModule", { value: true }), t2.getDisposeArrayDisposable = t2.disposeArray = t2.toDisposable = t2.MutableDisposable = t2.Disposable = void 0, t2.Disposable = class {
          constructor() {
            this._disposables = [], this._isDisposed = false;
          }
          dispose() {
            this._isDisposed = true;
            for (const e3 of this._disposables) e3.dispose();
            this._disposables.length = 0;
          }
          register(e3) {
            return this._disposables.push(e3), e3;
          }
          unregister(e3) {
            const t3 = this._disposables.indexOf(e3);
            -1 !== t3 && this._disposables.splice(t3, 1);
          }
        }, t2.MutableDisposable = class {
          constructor() {
            this._isDisposed = false;
          }
          get value() {
            return this._isDisposed ? void 0 : this._value;
          }
          set value(e3) {
            this._isDisposed || e3 === this._value || (this._value?.dispose(), this._value = e3);
          }
          clear() {
            this.value = void 0;
          }
          dispose() {
            this._isDisposed = true, this._value?.dispose(), this._value = void 0;
          }
        }, t2.toDisposable = function(e3) {
          return { dispose: e3 };
        }, t2.disposeArray = i2, t2.getDisposeArrayDisposable = function(e3) {
          return { dispose: () => i2(e3) };
        };
      }, 1505: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.FourKeyMap = t2.TwoKeyMap = void 0;
        class i2 {
          constructor() {
            this._data = {};
          }
          set(e3, t3, i3) {
            this._data[e3] || (this._data[e3] = {}), this._data[e3][t3] = i3;
          }
          get(e3, t3) {
            return this._data[e3] ? this._data[e3][t3] : void 0;
          }
          clear() {
            this._data = {};
          }
        }
        t2.TwoKeyMap = i2, t2.FourKeyMap = class {
          constructor() {
            this._data = new i2();
          }
          set(e3, t3, s2, r, n) {
            this._data.get(e3, t3) || this._data.set(e3, t3, new i2()), this._data.get(e3, t3).set(s2, r, n);
          }
          get(e3, t3, i3, s2) {
            return this._data.get(e3, t3)?.get(i3, s2);
          }
          clear() {
            this._data.clear();
          }
        };
      }, 6114: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.isChromeOS = t2.isLinux = t2.isWindows = t2.isIphone = t2.isIpad = t2.isMac = t2.getSafariVersion = t2.isSafari = t2.isLegacyEdge = t2.isFirefox = t2.isNode = void 0, t2.isNode = "undefined" != typeof process && "title" in process;
        const i2 = t2.isNode ? "node" : navigator.userAgent, s2 = t2.isNode ? "node" : navigator.platform;
        t2.isFirefox = i2.includes("Firefox"), t2.isLegacyEdge = i2.includes("Edge"), t2.isSafari = /^((?!chrome|android).)*safari/i.test(i2), t2.getSafariVersion = function() {
          if (!t2.isSafari) return 0;
          const e3 = i2.match(/Version\/(\d+)/);
          return null === e3 || e3.length < 2 ? 0 : parseInt(e3[1]);
        }, t2.isMac = ["Macintosh", "MacIntel", "MacPPC", "Mac68K"].includes(s2), t2.isIpad = "iPad" === s2, t2.isIphone = "iPhone" === s2, t2.isWindows = ["Windows", "Win16", "Win32", "WinCE"].includes(s2), t2.isLinux = s2.indexOf("Linux") >= 0, t2.isChromeOS = /\bCrOS\b/.test(i2);
      }, 6106: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.SortedList = void 0;
        let i2 = 0;
        t2.SortedList = class {
          constructor(e3) {
            this._getKey = e3, this._array = [];
          }
          clear() {
            this._array.length = 0;
          }
          insert(e3) {
            0 !== this._array.length ? (i2 = this._search(this._getKey(e3)), this._array.splice(i2, 0, e3)) : this._array.push(e3);
          }
          delete(e3) {
            if (0 === this._array.length) return false;
            const t3 = this._getKey(e3);
            if (void 0 === t3) return false;
            if (i2 = this._search(t3), -1 === i2) return false;
            if (this._getKey(this._array[i2]) !== t3) return false;
            do {
              if (this._array[i2] === e3) return this._array.splice(i2, 1), true;
            } while (++i2 < this._array.length && this._getKey(this._array[i2]) === t3);
            return false;
          }
          *getKeyIterator(e3) {
            if (0 !== this._array.length && (i2 = this._search(e3), !(i2 < 0 || i2 >= this._array.length) && this._getKey(this._array[i2]) === e3)) do {
              yield this._array[i2];
            } while (++i2 < this._array.length && this._getKey(this._array[i2]) === e3);
          }
          forEachByKey(e3, t3) {
            if (0 !== this._array.length && (i2 = this._search(e3), !(i2 < 0 || i2 >= this._array.length) && this._getKey(this._array[i2]) === e3)) do {
              t3(this._array[i2]);
            } while (++i2 < this._array.length && this._getKey(this._array[i2]) === e3);
          }
          values() {
            return [...this._array].values();
          }
          _search(e3) {
            let t3 = 0, i3 = this._array.length - 1;
            for (; i3 >= t3; ) {
              let s2 = t3 + i3 >> 1;
              const r = this._getKey(this._array[s2]);
              if (r > e3) i3 = s2 - 1;
              else {
                if (!(r < e3)) {
                  for (; s2 > 0 && this._getKey(this._array[s2 - 1]) === e3; ) s2--;
                  return s2;
                }
                t3 = s2 + 1;
              }
            }
            return t3;
          }
        };
      }, 7226: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DebouncedIdleTask = t2.IdleTaskQueue = t2.PriorityTaskQueue = void 0;
        const s2 = i2(6114);
        class r {
          constructor() {
            this._tasks = [], this._i = 0;
          }
          enqueue(e3) {
            this._tasks.push(e3), this._start();
          }
          flush() {
            for (; this._i < this._tasks.length; ) this._tasks[this._i]() || this._i++;
            this.clear();
          }
          clear() {
            this._idleCallback && (this._cancelCallback(this._idleCallback), this._idleCallback = void 0), this._i = 0, this._tasks.length = 0;
          }
          _start() {
            this._idleCallback || (this._idleCallback = this._requestCallback(this._process.bind(this)));
          }
          _process(e3) {
            this._idleCallback = void 0;
            let t3 = 0, i3 = 0, s3 = e3.timeRemaining(), r2 = 0;
            for (; this._i < this._tasks.length; ) {
              if (t3 = Date.now(), this._tasks[this._i]() || this._i++, t3 = Math.max(1, Date.now() - t3), i3 = Math.max(t3, i3), r2 = e3.timeRemaining(), 1.5 * i3 > r2) return s3 - t3 < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(s3 - t3))}ms`), void this._start();
              s3 = r2;
            }
            this.clear();
          }
        }
        class n extends r {
          _requestCallback(e3) {
            return setTimeout((() => e3(this._createDeadline(16))));
          }
          _cancelCallback(e3) {
            clearTimeout(e3);
          }
          _createDeadline(e3) {
            const t3 = Date.now() + e3;
            return { timeRemaining: () => Math.max(0, t3 - Date.now()) };
          }
        }
        t2.PriorityTaskQueue = n, t2.IdleTaskQueue = !s2.isNode && "requestIdleCallback" in window ? class extends r {
          _requestCallback(e3) {
            return requestIdleCallback(e3);
          }
          _cancelCallback(e3) {
            cancelIdleCallback(e3);
          }
        } : n, t2.DebouncedIdleTask = class {
          constructor() {
            this._queue = new t2.IdleTaskQueue();
          }
          set(e3) {
            this._queue.clear(), this._queue.enqueue(e3);
          }
          flush() {
            this._queue.flush();
          }
        };
      }, 9282: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.updateWindowsModeWrappedState = void 0;
        const s2 = i2(643);
        t2.updateWindowsModeWrappedState = function(e3) {
          const t3 = e3.buffer.lines.get(e3.buffer.ybase + e3.buffer.y - 1), i3 = t3?.get(e3.cols - 1), r = e3.buffer.lines.get(e3.buffer.ybase + e3.buffer.y);
          r && i3 && (r.isWrapped = i3[s2.CHAR_DATA_CODE_INDEX] !== s2.NULL_CELL_CODE && i3[s2.CHAR_DATA_CODE_INDEX] !== s2.WHITESPACE_CELL_CODE);
        };
      }, 3734: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ExtendedAttrs = t2.AttributeData = void 0;
        class i2 {
          constructor() {
            this.fg = 0, this.bg = 0, this.extended = new s2();
          }
          static toColorRGB(e3) {
            return [e3 >>> 16 & 255, e3 >>> 8 & 255, 255 & e3];
          }
          static fromColorRGB(e3) {
            return (255 & e3[0]) << 16 | (255 & e3[1]) << 8 | 255 & e3[2];
          }
          clone() {
            const e3 = new i2();
            return e3.fg = this.fg, e3.bg = this.bg, e3.extended = this.extended.clone(), e3;
          }
          isInverse() {
            return 67108864 & this.fg;
          }
          isBold() {
            return 134217728 & this.fg;
          }
          isUnderline() {
            return this.hasExtendedAttrs() && 0 !== this.extended.underlineStyle ? 1 : 268435456 & this.fg;
          }
          isBlink() {
            return 536870912 & this.fg;
          }
          isInvisible() {
            return 1073741824 & this.fg;
          }
          isItalic() {
            return 67108864 & this.bg;
          }
          isDim() {
            return 134217728 & this.bg;
          }
          isStrikethrough() {
            return 2147483648 & this.fg;
          }
          isProtected() {
            return 536870912 & this.bg;
          }
          isOverline() {
            return 1073741824 & this.bg;
          }
          getFgColorMode() {
            return 50331648 & this.fg;
          }
          getBgColorMode() {
            return 50331648 & this.bg;
          }
          isFgRGB() {
            return 50331648 == (50331648 & this.fg);
          }
          isBgRGB() {
            return 50331648 == (50331648 & this.bg);
          }
          isFgPalette() {
            return 16777216 == (50331648 & this.fg) || 33554432 == (50331648 & this.fg);
          }
          isBgPalette() {
            return 16777216 == (50331648 & this.bg) || 33554432 == (50331648 & this.bg);
          }
          isFgDefault() {
            return 0 == (50331648 & this.fg);
          }
          isBgDefault() {
            return 0 == (50331648 & this.bg);
          }
          isAttributeDefault() {
            return 0 === this.fg && 0 === this.bg;
          }
          getFgColor() {
            switch (50331648 & this.fg) {
              case 16777216:
              case 33554432:
                return 255 & this.fg;
              case 50331648:
                return 16777215 & this.fg;
              default:
                return -1;
            }
          }
          getBgColor() {
            switch (50331648 & this.bg) {
              case 16777216:
              case 33554432:
                return 255 & this.bg;
              case 50331648:
                return 16777215 & this.bg;
              default:
                return -1;
            }
          }
          hasExtendedAttrs() {
            return 268435456 & this.bg;
          }
          updateExtended() {
            this.extended.isEmpty() ? this.bg &= -268435457 : this.bg |= 268435456;
          }
          getUnderlineColor() {
            if (268435456 & this.bg && ~this.extended.underlineColor) switch (50331648 & this.extended.underlineColor) {
              case 16777216:
              case 33554432:
                return 255 & this.extended.underlineColor;
              case 50331648:
                return 16777215 & this.extended.underlineColor;
              default:
                return this.getFgColor();
            }
            return this.getFgColor();
          }
          getUnderlineColorMode() {
            return 268435456 & this.bg && ~this.extended.underlineColor ? 50331648 & this.extended.underlineColor : this.getFgColorMode();
          }
          isUnderlineColorRGB() {
            return 268435456 & this.bg && ~this.extended.underlineColor ? 50331648 == (50331648 & this.extended.underlineColor) : this.isFgRGB();
          }
          isUnderlineColorPalette() {
            return 268435456 & this.bg && ~this.extended.underlineColor ? 16777216 == (50331648 & this.extended.underlineColor) || 33554432 == (50331648 & this.extended.underlineColor) : this.isFgPalette();
          }
          isUnderlineColorDefault() {
            return 268435456 & this.bg && ~this.extended.underlineColor ? 0 == (50331648 & this.extended.underlineColor) : this.isFgDefault();
          }
          getUnderlineStyle() {
            return 268435456 & this.fg ? 268435456 & this.bg ? this.extended.underlineStyle : 1 : 0;
          }
          getUnderlineVariantOffset() {
            return this.extended.underlineVariantOffset;
          }
        }
        t2.AttributeData = i2;
        class s2 {
          get ext() {
            return this._urlId ? -469762049 & this._ext | this.underlineStyle << 26 : this._ext;
          }
          set ext(e3) {
            this._ext = e3;
          }
          get underlineStyle() {
            return this._urlId ? 5 : (469762048 & this._ext) >> 26;
          }
          set underlineStyle(e3) {
            this._ext &= -469762049, this._ext |= e3 << 26 & 469762048;
          }
          get underlineColor() {
            return 67108863 & this._ext;
          }
          set underlineColor(e3) {
            this._ext &= -67108864, this._ext |= 67108863 & e3;
          }
          get urlId() {
            return this._urlId;
          }
          set urlId(e3) {
            this._urlId = e3;
          }
          get underlineVariantOffset() {
            const e3 = (3758096384 & this._ext) >> 29;
            return e3 < 0 ? 4294967288 ^ e3 : e3;
          }
          set underlineVariantOffset(e3) {
            this._ext &= 536870911, this._ext |= e3 << 29 & 3758096384;
          }
          constructor(e3 = 0, t3 = 0) {
            this._ext = 0, this._urlId = 0, this._ext = e3, this._urlId = t3;
          }
          clone() {
            return new s2(this._ext, this._urlId);
          }
          isEmpty() {
            return 0 === this.underlineStyle && 0 === this._urlId;
          }
        }
        t2.ExtendedAttrs = s2;
      }, 9092: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Buffer = t2.MAX_BUFFER_SIZE = void 0;
        const s2 = i2(6349), r = i2(7226), n = i2(3734), o = i2(8437), a = i2(4634), h = i2(511), c = i2(643), l = i2(4863), d = i2(7116);
        t2.MAX_BUFFER_SIZE = 4294967295, t2.Buffer = class {
          constructor(e3, t3, i3) {
            this._hasScrollback = e3, this._optionsService = t3, this._bufferService = i3, this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.tabs = {}, this.savedY = 0, this.savedX = 0, this.savedCurAttrData = o.DEFAULT_ATTR_DATA.clone(), this.savedCharset = d.DEFAULT_CHARSET, this.markers = [], this._nullCell = h.CellData.fromCharData([0, c.NULL_CELL_CHAR, c.NULL_CELL_WIDTH, c.NULL_CELL_CODE]), this._whitespaceCell = h.CellData.fromCharData([0, c.WHITESPACE_CELL_CHAR, c.WHITESPACE_CELL_WIDTH, c.WHITESPACE_CELL_CODE]), this._isClearing = false, this._memoryCleanupQueue = new r.IdleTaskQueue(), this._memoryCleanupPosition = 0, this._cols = this._bufferService.cols, this._rows = this._bufferService.rows, this.lines = new s2.CircularList(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
          }
          getNullCell(e3) {
            return e3 ? (this._nullCell.fg = e3.fg, this._nullCell.bg = e3.bg, this._nullCell.extended = e3.extended) : (this._nullCell.fg = 0, this._nullCell.bg = 0, this._nullCell.extended = new n.ExtendedAttrs()), this._nullCell;
          }
          getWhitespaceCell(e3) {
            return e3 ? (this._whitespaceCell.fg = e3.fg, this._whitespaceCell.bg = e3.bg, this._whitespaceCell.extended = e3.extended) : (this._whitespaceCell.fg = 0, this._whitespaceCell.bg = 0, this._whitespaceCell.extended = new n.ExtendedAttrs()), this._whitespaceCell;
          }
          getBlankLine(e3, t3) {
            return new o.BufferLine(this._bufferService.cols, this.getNullCell(e3), t3);
          }
          get hasScrollback() {
            return this._hasScrollback && this.lines.maxLength > this._rows;
          }
          get isCursorInViewport() {
            const e3 = this.ybase + this.y - this.ydisp;
            return e3 >= 0 && e3 < this._rows;
          }
          _getCorrectBufferLength(e3) {
            if (!this._hasScrollback) return e3;
            const i3 = e3 + this._optionsService.rawOptions.scrollback;
            return i3 > t2.MAX_BUFFER_SIZE ? t2.MAX_BUFFER_SIZE : i3;
          }
          fillViewportRows(e3) {
            if (0 === this.lines.length) {
              void 0 === e3 && (e3 = o.DEFAULT_ATTR_DATA);
              let t3 = this._rows;
              for (; t3--; ) this.lines.push(this.getBlankLine(e3));
            }
          }
          clear() {
            this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.lines = new s2.CircularList(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
          }
          resize(e3, t3) {
            const i3 = this.getNullCell(o.DEFAULT_ATTR_DATA);
            let s3 = 0;
            const r2 = this._getCorrectBufferLength(t3);
            if (r2 > this.lines.maxLength && (this.lines.maxLength = r2), this.lines.length > 0) {
              if (this._cols < e3) for (let t4 = 0; t4 < this.lines.length; t4++) s3 += +this.lines.get(t4).resize(e3, i3);
              let n2 = 0;
              if (this._rows < t3) for (let s4 = this._rows; s4 < t3; s4++) this.lines.length < t3 + this.ybase && (this._optionsService.rawOptions.windowsMode || void 0 !== this._optionsService.rawOptions.windowsPty.backend || void 0 !== this._optionsService.rawOptions.windowsPty.buildNumber ? this.lines.push(new o.BufferLine(e3, i3)) : this.ybase > 0 && this.lines.length <= this.ybase + this.y + n2 + 1 ? (this.ybase--, n2++, this.ydisp > 0 && this.ydisp--) : this.lines.push(new o.BufferLine(e3, i3)));
              else for (let e4 = this._rows; e4 > t3; e4--) this.lines.length > t3 + this.ybase && (this.lines.length > this.ybase + this.y + 1 ? this.lines.pop() : (this.ybase++, this.ydisp++));
              if (r2 < this.lines.maxLength) {
                const e4 = this.lines.length - r2;
                e4 > 0 && (this.lines.trimStart(e4), this.ybase = Math.max(this.ybase - e4, 0), this.ydisp = Math.max(this.ydisp - e4, 0), this.savedY = Math.max(this.savedY - e4, 0)), this.lines.maxLength = r2;
              }
              this.x = Math.min(this.x, e3 - 1), this.y = Math.min(this.y, t3 - 1), n2 && (this.y += n2), this.savedX = Math.min(this.savedX, e3 - 1), this.scrollTop = 0;
            }
            if (this.scrollBottom = t3 - 1, this._isReflowEnabled && (this._reflow(e3, t3), this._cols > e3)) for (let t4 = 0; t4 < this.lines.length; t4++) s3 += +this.lines.get(t4).resize(e3, i3);
            this._cols = e3, this._rows = t3, this._memoryCleanupQueue.clear(), s3 > 0.1 * this.lines.length && (this._memoryCleanupPosition = 0, this._memoryCleanupQueue.enqueue((() => this._batchedMemoryCleanup())));
          }
          _batchedMemoryCleanup() {
            let e3 = true;
            this._memoryCleanupPosition >= this.lines.length && (this._memoryCleanupPosition = 0, e3 = false);
            let t3 = 0;
            for (; this._memoryCleanupPosition < this.lines.length; ) if (t3 += this.lines.get(this._memoryCleanupPosition++).cleanupMemory(), t3 > 100) return true;
            return e3;
          }
          get _isReflowEnabled() {
            const e3 = this._optionsService.rawOptions.windowsPty;
            return e3 && e3.buildNumber ? this._hasScrollback && "conpty" === e3.backend && e3.buildNumber >= 21376 : this._hasScrollback && !this._optionsService.rawOptions.windowsMode;
          }
          _reflow(e3, t3) {
            this._cols !== e3 && (e3 > this._cols ? this._reflowLarger(e3, t3) : this._reflowSmaller(e3, t3));
          }
          _reflowLarger(e3, t3) {
            const i3 = (0, a.reflowLargerGetLinesToRemove)(this.lines, this._cols, e3, this.ybase + this.y, this.getNullCell(o.DEFAULT_ATTR_DATA));
            if (i3.length > 0) {
              const s3 = (0, a.reflowLargerCreateNewLayout)(this.lines, i3);
              (0, a.reflowLargerApplyNewLayout)(this.lines, s3.layout), this._reflowLargerAdjustViewport(e3, t3, s3.countRemoved);
            }
          }
          _reflowLargerAdjustViewport(e3, t3, i3) {
            const s3 = this.getNullCell(o.DEFAULT_ATTR_DATA);
            let r2 = i3;
            for (; r2-- > 0; ) 0 === this.ybase ? (this.y > 0 && this.y--, this.lines.length < t3 && this.lines.push(new o.BufferLine(e3, s3))) : (this.ydisp === this.ybase && this.ydisp--, this.ybase--);
            this.savedY = Math.max(this.savedY - i3, 0);
          }
          _reflowSmaller(e3, t3) {
            const i3 = this.getNullCell(o.DEFAULT_ATTR_DATA), s3 = [];
            let r2 = 0;
            for (let n2 = this.lines.length - 1; n2 >= 0; n2--) {
              let h2 = this.lines.get(n2);
              if (!h2 || !h2.isWrapped && h2.getTrimmedLength() <= e3) continue;
              const c2 = [h2];
              for (; h2.isWrapped && n2 > 0; ) h2 = this.lines.get(--n2), c2.unshift(h2);
              const l2 = this.ybase + this.y;
              if (l2 >= n2 && l2 < n2 + c2.length) continue;
              const d2 = c2[c2.length - 1].getTrimmedLength(), _ = (0, a.reflowSmallerGetNewLineLengths)(c2, this._cols, e3), u = _.length - c2.length;
              let f;
              f = 0 === this.ybase && this.y !== this.lines.length - 1 ? Math.max(0, this.y - this.lines.maxLength + u) : Math.max(0, this.lines.length - this.lines.maxLength + u);
              const v = [];
              for (let e4 = 0; e4 < u; e4++) {
                const e5 = this.getBlankLine(o.DEFAULT_ATTR_DATA, true);
                v.push(e5);
              }
              v.length > 0 && (s3.push({ start: n2 + c2.length + r2, newLines: v }), r2 += v.length), c2.push(...v);
              let p = _.length - 1, g = _[p];
              0 === g && (p--, g = _[p]);
              let m = c2.length - u - 1, S = d2;
              for (; m >= 0; ) {
                const e4 = Math.min(S, g);
                if (void 0 === c2[p]) break;
                if (c2[p].copyCellsFrom(c2[m], S - e4, g - e4, e4, true), g -= e4, 0 === g && (p--, g = _[p]), S -= e4, 0 === S) {
                  m--;
                  const e5 = Math.max(m, 0);
                  S = (0, a.getWrappedLineTrimmedLength)(c2, e5, this._cols);
                }
              }
              for (let t4 = 0; t4 < c2.length; t4++) _[t4] < e3 && c2[t4].setCell(_[t4], i3);
              let C = u - f;
              for (; C-- > 0; ) 0 === this.ybase ? this.y < t3 - 1 ? (this.y++, this.lines.pop()) : (this.ybase++, this.ydisp++) : this.ybase < Math.min(this.lines.maxLength, this.lines.length + r2) - t3 && (this.ybase === this.ydisp && this.ydisp++, this.ybase++);
              this.savedY = Math.min(this.savedY + u, this.ybase + t3 - 1);
            }
            if (s3.length > 0) {
              const e4 = [], t4 = [];
              for (let e5 = 0; e5 < this.lines.length; e5++) t4.push(this.lines.get(e5));
              const i4 = this.lines.length;
              let n2 = i4 - 1, o2 = 0, a2 = s3[o2];
              this.lines.length = Math.min(this.lines.maxLength, this.lines.length + r2);
              let h2 = 0;
              for (let c3 = Math.min(this.lines.maxLength - 1, i4 + r2 - 1); c3 >= 0; c3--) if (a2 && a2.start > n2 + h2) {
                for (let e5 = a2.newLines.length - 1; e5 >= 0; e5--) this.lines.set(c3--, a2.newLines[e5]);
                c3++, e4.push({ index: n2 + 1, amount: a2.newLines.length }), h2 += a2.newLines.length, a2 = s3[++o2];
              } else this.lines.set(c3, t4[n2--]);
              let c2 = 0;
              for (let t5 = e4.length - 1; t5 >= 0; t5--) e4[t5].index += c2, this.lines.onInsertEmitter.fire(e4[t5]), c2 += e4[t5].amount;
              const l2 = Math.max(0, i4 + r2 - this.lines.maxLength);
              l2 > 0 && this.lines.onTrimEmitter.fire(l2);
            }
          }
          translateBufferLineToString(e3, t3, i3 = 0, s3) {
            const r2 = this.lines.get(e3);
            return r2 ? r2.translateToString(t3, i3, s3) : "";
          }
          getWrappedRangeForLine(e3) {
            let t3 = e3, i3 = e3;
            for (; t3 > 0 && this.lines.get(t3).isWrapped; ) t3--;
            for (; i3 + 1 < this.lines.length && this.lines.get(i3 + 1).isWrapped; ) i3++;
            return { first: t3, last: i3 };
          }
          setupTabStops(e3) {
            for (null != e3 ? this.tabs[e3] || (e3 = this.prevStop(e3)) : (this.tabs = {}, e3 = 0); e3 < this._cols; e3 += this._optionsService.rawOptions.tabStopWidth) this.tabs[e3] = true;
          }
          prevStop(e3) {
            for (null == e3 && (e3 = this.x); !this.tabs[--e3] && e3 > 0; ) ;
            return e3 >= this._cols ? this._cols - 1 : e3 < 0 ? 0 : e3;
          }
          nextStop(e3) {
            for (null == e3 && (e3 = this.x); !this.tabs[++e3] && e3 < this._cols; ) ;
            return e3 >= this._cols ? this._cols - 1 : e3 < 0 ? 0 : e3;
          }
          clearMarkers(e3) {
            this._isClearing = true;
            for (let t3 = 0; t3 < this.markers.length; t3++) this.markers[t3].line === e3 && (this.markers[t3].dispose(), this.markers.splice(t3--, 1));
            this._isClearing = false;
          }
          clearAllMarkers() {
            this._isClearing = true;
            for (let e3 = 0; e3 < this.markers.length; e3++) this.markers[e3].dispose(), this.markers.splice(e3--, 1);
            this._isClearing = false;
          }
          addMarker(e3) {
            const t3 = new l.Marker(e3);
            return this.markers.push(t3), t3.register(this.lines.onTrim(((e4) => {
              t3.line -= e4, t3.line < 0 && t3.dispose();
            }))), t3.register(this.lines.onInsert(((e4) => {
              t3.line >= e4.index && (t3.line += e4.amount);
            }))), t3.register(this.lines.onDelete(((e4) => {
              t3.line >= e4.index && t3.line < e4.index + e4.amount && t3.dispose(), t3.line > e4.index && (t3.line -= e4.amount);
            }))), t3.register(t3.onDispose((() => this._removeMarker(t3)))), t3;
          }
          _removeMarker(e3) {
            this._isClearing || this.markers.splice(this.markers.indexOf(e3), 1);
          }
        };
      }, 8437: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferLine = t2.DEFAULT_ATTR_DATA = void 0;
        const s2 = i2(3734), r = i2(511), n = i2(643), o = i2(482);
        t2.DEFAULT_ATTR_DATA = Object.freeze(new s2.AttributeData());
        let a = 0;
        class h {
          constructor(e3, t3, i3 = false) {
            this.isWrapped = i3, this._combined = {}, this._extendedAttrs = {}, this._data = new Uint32Array(3 * e3);
            const s3 = t3 || r.CellData.fromCharData([0, n.NULL_CELL_CHAR, n.NULL_CELL_WIDTH, n.NULL_CELL_CODE]);
            for (let t4 = 0; t4 < e3; ++t4) this.setCell(t4, s3);
            this.length = e3;
          }
          get(e3) {
            const t3 = this._data[3 * e3 + 0], i3 = 2097151 & t3;
            return [this._data[3 * e3 + 1], 2097152 & t3 ? this._combined[e3] : i3 ? (0, o.stringFromCodePoint)(i3) : "", t3 >> 22, 2097152 & t3 ? this._combined[e3].charCodeAt(this._combined[e3].length - 1) : i3];
          }
          set(e3, t3) {
            this._data[3 * e3 + 1] = t3[n.CHAR_DATA_ATTR_INDEX], t3[n.CHAR_DATA_CHAR_INDEX].length > 1 ? (this._combined[e3] = t3[1], this._data[3 * e3 + 0] = 2097152 | e3 | t3[n.CHAR_DATA_WIDTH_INDEX] << 22) : this._data[3 * e3 + 0] = t3[n.CHAR_DATA_CHAR_INDEX].charCodeAt(0) | t3[n.CHAR_DATA_WIDTH_INDEX] << 22;
          }
          getWidth(e3) {
            return this._data[3 * e3 + 0] >> 22;
          }
          hasWidth(e3) {
            return 12582912 & this._data[3 * e3 + 0];
          }
          getFg(e3) {
            return this._data[3 * e3 + 1];
          }
          getBg(e3) {
            return this._data[3 * e3 + 2];
          }
          hasContent(e3) {
            return 4194303 & this._data[3 * e3 + 0];
          }
          getCodePoint(e3) {
            const t3 = this._data[3 * e3 + 0];
            return 2097152 & t3 ? this._combined[e3].charCodeAt(this._combined[e3].length - 1) : 2097151 & t3;
          }
          isCombined(e3) {
            return 2097152 & this._data[3 * e3 + 0];
          }
          getString(e3) {
            const t3 = this._data[3 * e3 + 0];
            return 2097152 & t3 ? this._combined[e3] : 2097151 & t3 ? (0, o.stringFromCodePoint)(2097151 & t3) : "";
          }
          isProtected(e3) {
            return 536870912 & this._data[3 * e3 + 2];
          }
          loadCell(e3, t3) {
            return a = 3 * e3, t3.content = this._data[a + 0], t3.fg = this._data[a + 1], t3.bg = this._data[a + 2], 2097152 & t3.content && (t3.combinedData = this._combined[e3]), 268435456 & t3.bg && (t3.extended = this._extendedAttrs[e3]), t3;
          }
          setCell(e3, t3) {
            2097152 & t3.content && (this._combined[e3] = t3.combinedData), 268435456 & t3.bg && (this._extendedAttrs[e3] = t3.extended), this._data[3 * e3 + 0] = t3.content, this._data[3 * e3 + 1] = t3.fg, this._data[3 * e3 + 2] = t3.bg;
          }
          setCellFromCodepoint(e3, t3, i3, s3) {
            268435456 & s3.bg && (this._extendedAttrs[e3] = s3.extended), this._data[3 * e3 + 0] = t3 | i3 << 22, this._data[3 * e3 + 1] = s3.fg, this._data[3 * e3 + 2] = s3.bg;
          }
          addCodepointToCell(e3, t3, i3) {
            let s3 = this._data[3 * e3 + 0];
            2097152 & s3 ? this._combined[e3] += (0, o.stringFromCodePoint)(t3) : 2097151 & s3 ? (this._combined[e3] = (0, o.stringFromCodePoint)(2097151 & s3) + (0, o.stringFromCodePoint)(t3), s3 &= -2097152, s3 |= 2097152) : s3 = t3 | 1 << 22, i3 && (s3 &= -12582913, s3 |= i3 << 22), this._data[3 * e3 + 0] = s3;
          }
          insertCells(e3, t3, i3) {
            if ((e3 %= this.length) && 2 === this.getWidth(e3 - 1) && this.setCellFromCodepoint(e3 - 1, 0, 1, i3), t3 < this.length - e3) {
              const s3 = new r.CellData();
              for (let i4 = this.length - e3 - t3 - 1; i4 >= 0; --i4) this.setCell(e3 + t3 + i4, this.loadCell(e3 + i4, s3));
              for (let s4 = 0; s4 < t3; ++s4) this.setCell(e3 + s4, i3);
            } else for (let t4 = e3; t4 < this.length; ++t4) this.setCell(t4, i3);
            2 === this.getWidth(this.length - 1) && this.setCellFromCodepoint(this.length - 1, 0, 1, i3);
          }
          deleteCells(e3, t3, i3) {
            if (e3 %= this.length, t3 < this.length - e3) {
              const s3 = new r.CellData();
              for (let i4 = 0; i4 < this.length - e3 - t3; ++i4) this.setCell(e3 + i4, this.loadCell(e3 + t3 + i4, s3));
              for (let e4 = this.length - t3; e4 < this.length; ++e4) this.setCell(e4, i3);
            } else for (let t4 = e3; t4 < this.length; ++t4) this.setCell(t4, i3);
            e3 && 2 === this.getWidth(e3 - 1) && this.setCellFromCodepoint(e3 - 1, 0, 1, i3), 0 !== this.getWidth(e3) || this.hasContent(e3) || this.setCellFromCodepoint(e3, 0, 1, i3);
          }
          replaceCells(e3, t3, i3, s3 = false) {
            if (s3) for (e3 && 2 === this.getWidth(e3 - 1) && !this.isProtected(e3 - 1) && this.setCellFromCodepoint(e3 - 1, 0, 1, i3), t3 < this.length && 2 === this.getWidth(t3 - 1) && !this.isProtected(t3) && this.setCellFromCodepoint(t3, 0, 1, i3); e3 < t3 && e3 < this.length; ) this.isProtected(e3) || this.setCell(e3, i3), e3++;
            else for (e3 && 2 === this.getWidth(e3 - 1) && this.setCellFromCodepoint(e3 - 1, 0, 1, i3), t3 < this.length && 2 === this.getWidth(t3 - 1) && this.setCellFromCodepoint(t3, 0, 1, i3); e3 < t3 && e3 < this.length; ) this.setCell(e3++, i3);
          }
          resize(e3, t3) {
            if (e3 === this.length) return 4 * this._data.length * 2 < this._data.buffer.byteLength;
            const i3 = 3 * e3;
            if (e3 > this.length) {
              if (this._data.buffer.byteLength >= 4 * i3) this._data = new Uint32Array(this._data.buffer, 0, i3);
              else {
                const e4 = new Uint32Array(i3);
                e4.set(this._data), this._data = e4;
              }
              for (let i4 = this.length; i4 < e3; ++i4) this.setCell(i4, t3);
            } else {
              this._data = this._data.subarray(0, i3);
              const t4 = Object.keys(this._combined);
              for (let i4 = 0; i4 < t4.length; i4++) {
                const s4 = parseInt(t4[i4], 10);
                s4 >= e3 && delete this._combined[s4];
              }
              const s3 = Object.keys(this._extendedAttrs);
              for (let t5 = 0; t5 < s3.length; t5++) {
                const i4 = parseInt(s3[t5], 10);
                i4 >= e3 && delete this._extendedAttrs[i4];
              }
            }
            return this.length = e3, 4 * i3 * 2 < this._data.buffer.byteLength;
          }
          cleanupMemory() {
            if (4 * this._data.length * 2 < this._data.buffer.byteLength) {
              const e3 = new Uint32Array(this._data.length);
              return e3.set(this._data), this._data = e3, 1;
            }
            return 0;
          }
          fill(e3, t3 = false) {
            if (t3) for (let t4 = 0; t4 < this.length; ++t4) this.isProtected(t4) || this.setCell(t4, e3);
            else {
              this._combined = {}, this._extendedAttrs = {};
              for (let t4 = 0; t4 < this.length; ++t4) this.setCell(t4, e3);
            }
          }
          copyFrom(e3) {
            this.length !== e3.length ? this._data = new Uint32Array(e3._data) : this._data.set(e3._data), this.length = e3.length, this._combined = {};
            for (const t3 in e3._combined) this._combined[t3] = e3._combined[t3];
            this._extendedAttrs = {};
            for (const t3 in e3._extendedAttrs) this._extendedAttrs[t3] = e3._extendedAttrs[t3];
            this.isWrapped = e3.isWrapped;
          }
          clone() {
            const e3 = new h(0);
            e3._data = new Uint32Array(this._data), e3.length = this.length;
            for (const t3 in this._combined) e3._combined[t3] = this._combined[t3];
            for (const t3 in this._extendedAttrs) e3._extendedAttrs[t3] = this._extendedAttrs[t3];
            return e3.isWrapped = this.isWrapped, e3;
          }
          getTrimmedLength() {
            for (let e3 = this.length - 1; e3 >= 0; --e3) if (4194303 & this._data[3 * e3 + 0]) return e3 + (this._data[3 * e3 + 0] >> 22);
            return 0;
          }
          getNoBgTrimmedLength() {
            for (let e3 = this.length - 1; e3 >= 0; --e3) if (4194303 & this._data[3 * e3 + 0] || 50331648 & this._data[3 * e3 + 2]) return e3 + (this._data[3 * e3 + 0] >> 22);
            return 0;
          }
          copyCellsFrom(e3, t3, i3, s3, r2) {
            const n2 = e3._data;
            if (r2) for (let r3 = s3 - 1; r3 >= 0; r3--) {
              for (let e4 = 0; e4 < 3; e4++) this._data[3 * (i3 + r3) + e4] = n2[3 * (t3 + r3) + e4];
              268435456 & n2[3 * (t3 + r3) + 2] && (this._extendedAttrs[i3 + r3] = e3._extendedAttrs[t3 + r3]);
            }
            else for (let r3 = 0; r3 < s3; r3++) {
              for (let e4 = 0; e4 < 3; e4++) this._data[3 * (i3 + r3) + e4] = n2[3 * (t3 + r3) + e4];
              268435456 & n2[3 * (t3 + r3) + 2] && (this._extendedAttrs[i3 + r3] = e3._extendedAttrs[t3 + r3]);
            }
            const o2 = Object.keys(e3._combined);
            for (let s4 = 0; s4 < o2.length; s4++) {
              const r3 = parseInt(o2[s4], 10);
              r3 >= t3 && (this._combined[r3 - t3 + i3] = e3._combined[r3]);
            }
          }
          translateToString(e3, t3, i3, s3) {
            t3 = t3 ?? 0, i3 = i3 ?? this.length, e3 && (i3 = Math.min(i3, this.getTrimmedLength())), s3 && (s3.length = 0);
            let r2 = "";
            for (; t3 < i3; ) {
              const e4 = this._data[3 * t3 + 0], i4 = 2097151 & e4, a2 = 2097152 & e4 ? this._combined[t3] : i4 ? (0, o.stringFromCodePoint)(i4) : n.WHITESPACE_CELL_CHAR;
              if (r2 += a2, s3) for (let e5 = 0; e5 < a2.length; ++e5) s3.push(t3);
              t3 += e4 >> 22 || 1;
            }
            return s3 && s3.push(t3), r2;
          }
        }
        t2.BufferLine = h;
      }, 4841: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.getRangeLength = void 0, t2.getRangeLength = function(e3, t3) {
          if (e3.start.y > e3.end.y) throw new Error(`Buffer range end (${e3.end.x}, ${e3.end.y}) cannot be before start (${e3.start.x}, ${e3.start.y})`);
          return t3 * (e3.end.y - e3.start.y) + (e3.end.x - e3.start.x + 1);
        };
      }, 4634: (e2, t2) => {
        function i2(e3, t3, i3) {
          if (t3 === e3.length - 1) return e3[t3].getTrimmedLength();
          const s2 = !e3[t3].hasContent(i3 - 1) && 1 === e3[t3].getWidth(i3 - 1), r = 2 === e3[t3 + 1].getWidth(0);
          return s2 && r ? i3 - 1 : i3;
        }
        Object.defineProperty(t2, "__esModule", { value: true }), t2.getWrappedLineTrimmedLength = t2.reflowSmallerGetNewLineLengths = t2.reflowLargerApplyNewLayout = t2.reflowLargerCreateNewLayout = t2.reflowLargerGetLinesToRemove = void 0, t2.reflowLargerGetLinesToRemove = function(e3, t3, s2, r, n) {
          const o = [];
          for (let a = 0; a < e3.length - 1; a++) {
            let h = a, c = e3.get(++h);
            if (!c.isWrapped) continue;
            const l = [e3.get(a)];
            for (; h < e3.length && c.isWrapped; ) l.push(c), c = e3.get(++h);
            if (r >= a && r < h) {
              a += l.length - 1;
              continue;
            }
            let d = 0, _ = i2(l, d, t3), u = 1, f = 0;
            for (; u < l.length; ) {
              const e4 = i2(l, u, t3), r2 = e4 - f, o2 = s2 - _, a2 = Math.min(r2, o2);
              l[d].copyCellsFrom(l[u], f, _, a2, false), _ += a2, _ === s2 && (d++, _ = 0), f += a2, f === e4 && (u++, f = 0), 0 === _ && 0 !== d && 2 === l[d - 1].getWidth(s2 - 1) && (l[d].copyCellsFrom(l[d - 1], s2 - 1, _++, 1, false), l[d - 1].setCell(s2 - 1, n));
            }
            l[d].replaceCells(_, s2, n);
            let v = 0;
            for (let e4 = l.length - 1; e4 > 0 && (e4 > d || 0 === l[e4].getTrimmedLength()); e4--) v++;
            v > 0 && (o.push(a + l.length - v), o.push(v)), a += l.length - 1;
          }
          return o;
        }, t2.reflowLargerCreateNewLayout = function(e3, t3) {
          const i3 = [];
          let s2 = 0, r = t3[s2], n = 0;
          for (let o = 0; o < e3.length; o++) if (r === o) {
            const i4 = t3[++s2];
            e3.onDeleteEmitter.fire({ index: o - n, amount: i4 }), o += i4 - 1, n += i4, r = t3[++s2];
          } else i3.push(o);
          return { layout: i3, countRemoved: n };
        }, t2.reflowLargerApplyNewLayout = function(e3, t3) {
          const i3 = [];
          for (let s2 = 0; s2 < t3.length; s2++) i3.push(e3.get(t3[s2]));
          for (let t4 = 0; t4 < i3.length; t4++) e3.set(t4, i3[t4]);
          e3.length = t3.length;
        }, t2.reflowSmallerGetNewLineLengths = function(e3, t3, s2) {
          const r = [], n = e3.map(((s3, r2) => i2(e3, r2, t3))).reduce(((e4, t4) => e4 + t4));
          let o = 0, a = 0, h = 0;
          for (; h < n; ) {
            if (n - h < s2) {
              r.push(n - h);
              break;
            }
            o += s2;
            const c = i2(e3, a, t3);
            o > c && (o -= c, a++);
            const l = 2 === e3[a].getWidth(o - 1);
            l && o--;
            const d = l ? s2 - 1 : s2;
            r.push(d), h += d;
          }
          return r;
        }, t2.getWrappedLineTrimmedLength = i2;
      }, 5295: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferSet = void 0;
        const s2 = i2(8460), r = i2(844), n = i2(9092);
        class o extends r.Disposable {
          constructor(e3, t3) {
            super(), this._optionsService = e3, this._bufferService = t3, this._onBufferActivate = this.register(new s2.EventEmitter()), this.onBufferActivate = this._onBufferActivate.event, this.reset(), this.register(this._optionsService.onSpecificOptionChange("scrollback", (() => this.resize(this._bufferService.cols, this._bufferService.rows)))), this.register(this._optionsService.onSpecificOptionChange("tabStopWidth", (() => this.setupTabStops())));
          }
          reset() {
            this._normal = new n.Buffer(true, this._optionsService, this._bufferService), this._normal.fillViewportRows(), this._alt = new n.Buffer(false, this._optionsService, this._bufferService), this._activeBuffer = this._normal, this._onBufferActivate.fire({ activeBuffer: this._normal, inactiveBuffer: this._alt }), this.setupTabStops();
          }
          get alt() {
            return this._alt;
          }
          get active() {
            return this._activeBuffer;
          }
          get normal() {
            return this._normal;
          }
          activateNormalBuffer() {
            this._activeBuffer !== this._normal && (this._normal.x = this._alt.x, this._normal.y = this._alt.y, this._alt.clearAllMarkers(), this._alt.clear(), this._activeBuffer = this._normal, this._onBufferActivate.fire({ activeBuffer: this._normal, inactiveBuffer: this._alt }));
          }
          activateAltBuffer(e3) {
            this._activeBuffer !== this._alt && (this._alt.fillViewportRows(e3), this._alt.x = this._normal.x, this._alt.y = this._normal.y, this._activeBuffer = this._alt, this._onBufferActivate.fire({ activeBuffer: this._alt, inactiveBuffer: this._normal }));
          }
          resize(e3, t3) {
            this._normal.resize(e3, t3), this._alt.resize(e3, t3), this.setupTabStops(e3);
          }
          setupTabStops(e3) {
            this._normal.setupTabStops(e3), this._alt.setupTabStops(e3);
          }
        }
        t2.BufferSet = o;
      }, 511: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CellData = void 0;
        const s2 = i2(482), r = i2(643), n = i2(3734);
        class o extends n.AttributeData {
          constructor() {
            super(...arguments), this.content = 0, this.fg = 0, this.bg = 0, this.extended = new n.ExtendedAttrs(), this.combinedData = "";
          }
          static fromCharData(e3) {
            const t3 = new o();
            return t3.setFromCharData(e3), t3;
          }
          isCombined() {
            return 2097152 & this.content;
          }
          getWidth() {
            return this.content >> 22;
          }
          getChars() {
            return 2097152 & this.content ? this.combinedData : 2097151 & this.content ? (0, s2.stringFromCodePoint)(2097151 & this.content) : "";
          }
          getCode() {
            return this.isCombined() ? this.combinedData.charCodeAt(this.combinedData.length - 1) : 2097151 & this.content;
          }
          setFromCharData(e3) {
            this.fg = e3[r.CHAR_DATA_ATTR_INDEX], this.bg = 0;
            let t3 = false;
            if (e3[r.CHAR_DATA_CHAR_INDEX].length > 2) t3 = true;
            else if (2 === e3[r.CHAR_DATA_CHAR_INDEX].length) {
              const i3 = e3[r.CHAR_DATA_CHAR_INDEX].charCodeAt(0);
              if (55296 <= i3 && i3 <= 56319) {
                const s3 = e3[r.CHAR_DATA_CHAR_INDEX].charCodeAt(1);
                56320 <= s3 && s3 <= 57343 ? this.content = 1024 * (i3 - 55296) + s3 - 56320 + 65536 | e3[r.CHAR_DATA_WIDTH_INDEX] << 22 : t3 = true;
              } else t3 = true;
            } else this.content = e3[r.CHAR_DATA_CHAR_INDEX].charCodeAt(0) | e3[r.CHAR_DATA_WIDTH_INDEX] << 22;
            t3 && (this.combinedData = e3[r.CHAR_DATA_CHAR_INDEX], this.content = 2097152 | e3[r.CHAR_DATA_WIDTH_INDEX] << 22);
          }
          getAsCharData() {
            return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
          }
        }
        t2.CellData = o;
      }, 643: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.WHITESPACE_CELL_CODE = t2.WHITESPACE_CELL_WIDTH = t2.WHITESPACE_CELL_CHAR = t2.NULL_CELL_CODE = t2.NULL_CELL_WIDTH = t2.NULL_CELL_CHAR = t2.CHAR_DATA_CODE_INDEX = t2.CHAR_DATA_WIDTH_INDEX = t2.CHAR_DATA_CHAR_INDEX = t2.CHAR_DATA_ATTR_INDEX = t2.DEFAULT_EXT = t2.DEFAULT_ATTR = t2.DEFAULT_COLOR = void 0, t2.DEFAULT_COLOR = 0, t2.DEFAULT_ATTR = 256 | t2.DEFAULT_COLOR << 9, t2.DEFAULT_EXT = 0, t2.CHAR_DATA_ATTR_INDEX = 0, t2.CHAR_DATA_CHAR_INDEX = 1, t2.CHAR_DATA_WIDTH_INDEX = 2, t2.CHAR_DATA_CODE_INDEX = 3, t2.NULL_CELL_CHAR = "", t2.NULL_CELL_WIDTH = 1, t2.NULL_CELL_CODE = 0, t2.WHITESPACE_CELL_CHAR = " ", t2.WHITESPACE_CELL_WIDTH = 1, t2.WHITESPACE_CELL_CODE = 32;
      }, 4863: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Marker = void 0;
        const s2 = i2(8460), r = i2(844);
        class n {
          get id() {
            return this._id;
          }
          constructor(e3) {
            this.line = e3, this.isDisposed = false, this._disposables = [], this._id = n._nextId++, this._onDispose = this.register(new s2.EventEmitter()), this.onDispose = this._onDispose.event;
          }
          dispose() {
            this.isDisposed || (this.isDisposed = true, this.line = -1, this._onDispose.fire(), (0, r.disposeArray)(this._disposables), this._disposables.length = 0);
          }
          register(e3) {
            return this._disposables.push(e3), e3;
          }
        }
        t2.Marker = n, n._nextId = 1;
      }, 7116: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DEFAULT_CHARSET = t2.CHARSETS = void 0, t2.CHARSETS = {}, t2.DEFAULT_CHARSET = t2.CHARSETS.B, t2.CHARSETS[0] = { "`": "\u25C6", a: "\u2592", b: "\u2409", c: "\u240C", d: "\u240D", e: "\u240A", f: "\xB0", g: "\xB1", h: "\u2424", i: "\u240B", j: "\u2518", k: "\u2510", l: "\u250C", m: "\u2514", n: "\u253C", o: "\u23BA", p: "\u23BB", q: "\u2500", r: "\u23BC", s: "\u23BD", t: "\u251C", u: "\u2524", v: "\u2534", w: "\u252C", x: "\u2502", y: "\u2264", z: "\u2265", "{": "\u03C0", "|": "\u2260", "}": "\xA3", "~": "\xB7" }, t2.CHARSETS.A = { "#": "\xA3" }, t2.CHARSETS.B = void 0, t2.CHARSETS[4] = { "#": "\xA3", "@": "\xBE", "[": "ij", "\\": "\xBD", "]": "|", "{": "\xA8", "|": "f", "}": "\xBC", "~": "\xB4" }, t2.CHARSETS.C = t2.CHARSETS[5] = { "[": "\xC4", "\\": "\xD6", "]": "\xC5", "^": "\xDC", "`": "\xE9", "{": "\xE4", "|": "\xF6", "}": "\xE5", "~": "\xFC" }, t2.CHARSETS.R = { "#": "\xA3", "@": "\xE0", "[": "\xB0", "\\": "\xE7", "]": "\xA7", "{": "\xE9", "|": "\xF9", "}": "\xE8", "~": "\xA8" }, t2.CHARSETS.Q = { "@": "\xE0", "[": "\xE2", "\\": "\xE7", "]": "\xEA", "^": "\xEE", "`": "\xF4", "{": "\xE9", "|": "\xF9", "}": "\xE8", "~": "\xFB" }, t2.CHARSETS.K = { "@": "\xA7", "[": "\xC4", "\\": "\xD6", "]": "\xDC", "{": "\xE4", "|": "\xF6", "}": "\xFC", "~": "\xDF" }, t2.CHARSETS.Y = { "#": "\xA3", "@": "\xA7", "[": "\xB0", "\\": "\xE7", "]": "\xE9", "`": "\xF9", "{": "\xE0", "|": "\xF2", "}": "\xE8", "~": "\xEC" }, t2.CHARSETS.E = t2.CHARSETS[6] = { "@": "\xC4", "[": "\xC6", "\\": "\xD8", "]": "\xC5", "^": "\xDC", "`": "\xE4", "{": "\xE6", "|": "\xF8", "}": "\xE5", "~": "\xFC" }, t2.CHARSETS.Z = { "#": "\xA3", "@": "\xA7", "[": "\xA1", "\\": "\xD1", "]": "\xBF", "{": "\xB0", "|": "\xF1", "}": "\xE7" }, t2.CHARSETS.H = t2.CHARSETS[7] = { "@": "\xC9", "[": "\xC4", "\\": "\xD6", "]": "\xC5", "^": "\xDC", "`": "\xE9", "{": "\xE4", "|": "\xF6", "}": "\xE5", "~": "\xFC" }, t2.CHARSETS["="] = { "#": "\xF9", "@": "\xE0", "[": "\xE9", "\\": "\xE7", "]": "\xEA", "^": "\xEE", _: "\xE8", "`": "\xF4", "{": "\xE4", "|": "\xF6", "}": "\xFC", "~": "\xFB" };
      }, 2584: (e2, t2) => {
        var i2, s2, r;
        Object.defineProperty(t2, "__esModule", { value: true }), t2.C1_ESCAPED = t2.C1 = t2.C0 = void 0, (function(e3) {
          e3.NUL = "\0", e3.SOH = "", e3.STX = "", e3.ETX = "", e3.EOT = "", e3.ENQ = "", e3.ACK = "", e3.BEL = "\x07", e3.BS = "\b", e3.HT = "	", e3.LF = "\n", e3.VT = "\v", e3.FF = "\f", e3.CR = "\r", e3.SO = "", e3.SI = "", e3.DLE = "", e3.DC1 = "", e3.DC2 = "", e3.DC3 = "", e3.DC4 = "", e3.NAK = "", e3.SYN = "", e3.ETB = "", e3.CAN = "", e3.EM = "", e3.SUB = "", e3.ESC = "\x1B", e3.FS = "", e3.GS = "", e3.RS = "", e3.US = "", e3.SP = " ", e3.DEL = "\x7F";
        })(i2 || (t2.C0 = i2 = {})), (function(e3) {
          e3.PAD = "\x80", e3.HOP = "\x81", e3.BPH = "\x82", e3.NBH = "\x83", e3.IND = "\x84", e3.NEL = "\x85", e3.SSA = "\x86", e3.ESA = "\x87", e3.HTS = "\x88", e3.HTJ = "\x89", e3.VTS = "\x8A", e3.PLD = "\x8B", e3.PLU = "\x8C", e3.RI = "\x8D", e3.SS2 = "\x8E", e3.SS3 = "\x8F", e3.DCS = "\x90", e3.PU1 = "\x91", e3.PU2 = "\x92", e3.STS = "\x93", e3.CCH = "\x94", e3.MW = "\x95", e3.SPA = "\x96", e3.EPA = "\x97", e3.SOS = "\x98", e3.SGCI = "\x99", e3.SCI = "\x9A", e3.CSI = "\x9B", e3.ST = "\x9C", e3.OSC = "\x9D", e3.PM = "\x9E", e3.APC = "\x9F";
        })(s2 || (t2.C1 = s2 = {})), (function(e3) {
          e3.ST = `${i2.ESC}\\`;
        })(r || (t2.C1_ESCAPED = r = {}));
      }, 7399: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.evaluateKeyboardEvent = void 0;
        const s2 = i2(2584), r = { 48: ["0", ")"], 49: ["1", "!"], 50: ["2", "@"], 51: ["3", "#"], 52: ["4", "$"], 53: ["5", "%"], 54: ["6", "^"], 55: ["7", "&"], 56: ["8", "*"], 57: ["9", "("], 186: [";", ":"], 187: ["=", "+"], 188: [",", "<"], 189: ["-", "_"], 190: [".", ">"], 191: ["/", "?"], 192: ["`", "~"], 219: ["[", "{"], 220: ["\\", "|"], 221: ["]", "}"], 222: ["'", '"'] };
        t2.evaluateKeyboardEvent = function(e3, t3, i3, n) {
          const o = { type: 0, cancel: false, key: void 0 }, a = (e3.shiftKey ? 1 : 0) | (e3.altKey ? 2 : 0) | (e3.ctrlKey ? 4 : 0) | (e3.metaKey ? 8 : 0);
          switch (e3.keyCode) {
            case 0:
              "UIKeyInputUpArrow" === e3.key ? o.key = t3 ? s2.C0.ESC + "OA" : s2.C0.ESC + "[A" : "UIKeyInputLeftArrow" === e3.key ? o.key = t3 ? s2.C0.ESC + "OD" : s2.C0.ESC + "[D" : "UIKeyInputRightArrow" === e3.key ? o.key = t3 ? s2.C0.ESC + "OC" : s2.C0.ESC + "[C" : "UIKeyInputDownArrow" === e3.key && (o.key = t3 ? s2.C0.ESC + "OB" : s2.C0.ESC + "[B");
              break;
            case 8:
              o.key = e3.ctrlKey ? "\b" : s2.C0.DEL, e3.altKey && (o.key = s2.C0.ESC + o.key);
              break;
            case 9:
              if (e3.shiftKey) {
                o.key = s2.C0.ESC + "[Z";
                break;
              }
              o.key = s2.C0.HT, o.cancel = true;
              break;
            case 13:
              o.key = e3.altKey ? s2.C0.ESC + s2.C0.CR : s2.C0.CR, o.cancel = true;
              break;
            case 27:
              o.key = s2.C0.ESC, e3.altKey && (o.key = s2.C0.ESC + s2.C0.ESC), o.cancel = true;
              break;
            case 37:
              if (e3.metaKey) break;
              a ? (o.key = s2.C0.ESC + "[1;" + (a + 1) + "D", o.key === s2.C0.ESC + "[1;3D" && (o.key = s2.C0.ESC + (i3 ? "b" : "[1;5D"))) : o.key = t3 ? s2.C0.ESC + "OD" : s2.C0.ESC + "[D";
              break;
            case 39:
              if (e3.metaKey) break;
              a ? (o.key = s2.C0.ESC + "[1;" + (a + 1) + "C", o.key === s2.C0.ESC + "[1;3C" && (o.key = s2.C0.ESC + (i3 ? "f" : "[1;5C"))) : o.key = t3 ? s2.C0.ESC + "OC" : s2.C0.ESC + "[C";
              break;
            case 38:
              if (e3.metaKey) break;
              a ? (o.key = s2.C0.ESC + "[1;" + (a + 1) + "A", i3 || o.key !== s2.C0.ESC + "[1;3A" || (o.key = s2.C0.ESC + "[1;5A")) : o.key = t3 ? s2.C0.ESC + "OA" : s2.C0.ESC + "[A";
              break;
            case 40:
              if (e3.metaKey) break;
              a ? (o.key = s2.C0.ESC + "[1;" + (a + 1) + "B", i3 || o.key !== s2.C0.ESC + "[1;3B" || (o.key = s2.C0.ESC + "[1;5B")) : o.key = t3 ? s2.C0.ESC + "OB" : s2.C0.ESC + "[B";
              break;
            case 45:
              e3.shiftKey || e3.ctrlKey || (o.key = s2.C0.ESC + "[2~");
              break;
            case 46:
              o.key = a ? s2.C0.ESC + "[3;" + (a + 1) + "~" : s2.C0.ESC + "[3~";
              break;
            case 36:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "H" : t3 ? s2.C0.ESC + "OH" : s2.C0.ESC + "[H";
              break;
            case 35:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "F" : t3 ? s2.C0.ESC + "OF" : s2.C0.ESC + "[F";
              break;
            case 33:
              e3.shiftKey ? o.type = 2 : e3.ctrlKey ? o.key = s2.C0.ESC + "[5;" + (a + 1) + "~" : o.key = s2.C0.ESC + "[5~";
              break;
            case 34:
              e3.shiftKey ? o.type = 3 : e3.ctrlKey ? o.key = s2.C0.ESC + "[6;" + (a + 1) + "~" : o.key = s2.C0.ESC + "[6~";
              break;
            case 112:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "P" : s2.C0.ESC + "OP";
              break;
            case 113:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "Q" : s2.C0.ESC + "OQ";
              break;
            case 114:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "R" : s2.C0.ESC + "OR";
              break;
            case 115:
              o.key = a ? s2.C0.ESC + "[1;" + (a + 1) + "S" : s2.C0.ESC + "OS";
              break;
            case 116:
              o.key = a ? s2.C0.ESC + "[15;" + (a + 1) + "~" : s2.C0.ESC + "[15~";
              break;
            case 117:
              o.key = a ? s2.C0.ESC + "[17;" + (a + 1) + "~" : s2.C0.ESC + "[17~";
              break;
            case 118:
              o.key = a ? s2.C0.ESC + "[18;" + (a + 1) + "~" : s2.C0.ESC + "[18~";
              break;
            case 119:
              o.key = a ? s2.C0.ESC + "[19;" + (a + 1) + "~" : s2.C0.ESC + "[19~";
              break;
            case 120:
              o.key = a ? s2.C0.ESC + "[20;" + (a + 1) + "~" : s2.C0.ESC + "[20~";
              break;
            case 121:
              o.key = a ? s2.C0.ESC + "[21;" + (a + 1) + "~" : s2.C0.ESC + "[21~";
              break;
            case 122:
              o.key = a ? s2.C0.ESC + "[23;" + (a + 1) + "~" : s2.C0.ESC + "[23~";
              break;
            case 123:
              o.key = a ? s2.C0.ESC + "[24;" + (a + 1) + "~" : s2.C0.ESC + "[24~";
              break;
            default:
              if (!e3.ctrlKey || e3.shiftKey || e3.altKey || e3.metaKey) if (i3 && !n || !e3.altKey || e3.metaKey) !i3 || e3.altKey || e3.ctrlKey || e3.shiftKey || !e3.metaKey ? e3.key && !e3.ctrlKey && !e3.altKey && !e3.metaKey && e3.keyCode >= 48 && 1 === e3.key.length ? o.key = e3.key : e3.key && e3.ctrlKey && ("_" === e3.key && (o.key = s2.C0.US), "@" === e3.key && (o.key = s2.C0.NUL)) : 65 === e3.keyCode && (o.type = 1);
              else {
                const t4 = r[e3.keyCode], i4 = t4?.[e3.shiftKey ? 1 : 0];
                if (i4) o.key = s2.C0.ESC + i4;
                else if (e3.keyCode >= 65 && e3.keyCode <= 90) {
                  const t5 = e3.ctrlKey ? e3.keyCode - 64 : e3.keyCode + 32;
                  let i5 = String.fromCharCode(t5);
                  e3.shiftKey && (i5 = i5.toUpperCase()), o.key = s2.C0.ESC + i5;
                } else if (32 === e3.keyCode) o.key = s2.C0.ESC + (e3.ctrlKey ? s2.C0.NUL : " ");
                else if ("Dead" === e3.key && e3.code.startsWith("Key")) {
                  let t5 = e3.code.slice(3, 4);
                  e3.shiftKey || (t5 = t5.toLowerCase()), o.key = s2.C0.ESC + t5, o.cancel = true;
                }
              }
              else e3.keyCode >= 65 && e3.keyCode <= 90 ? o.key = String.fromCharCode(e3.keyCode - 64) : 32 === e3.keyCode ? o.key = s2.C0.NUL : e3.keyCode >= 51 && e3.keyCode <= 55 ? o.key = String.fromCharCode(e3.keyCode - 51 + 27) : 56 === e3.keyCode ? o.key = s2.C0.DEL : 219 === e3.keyCode ? o.key = s2.C0.ESC : 220 === e3.keyCode ? o.key = s2.C0.FS : 221 === e3.keyCode && (o.key = s2.C0.GS);
          }
          return o;
        };
      }, 482: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Utf8ToUtf32 = t2.StringToUtf32 = t2.utf32ToString = t2.stringFromCodePoint = void 0, t2.stringFromCodePoint = function(e3) {
          return e3 > 65535 ? (e3 -= 65536, String.fromCharCode(55296 + (e3 >> 10)) + String.fromCharCode(e3 % 1024 + 56320)) : String.fromCharCode(e3);
        }, t2.utf32ToString = function(e3, t3 = 0, i2 = e3.length) {
          let s2 = "";
          for (let r = t3; r < i2; ++r) {
            let t4 = e3[r];
            t4 > 65535 ? (t4 -= 65536, s2 += String.fromCharCode(55296 + (t4 >> 10)) + String.fromCharCode(t4 % 1024 + 56320)) : s2 += String.fromCharCode(t4);
          }
          return s2;
        }, t2.StringToUtf32 = class {
          constructor() {
            this._interim = 0;
          }
          clear() {
            this._interim = 0;
          }
          decode(e3, t3) {
            const i2 = e3.length;
            if (!i2) return 0;
            let s2 = 0, r = 0;
            if (this._interim) {
              const i3 = e3.charCodeAt(r++);
              56320 <= i3 && i3 <= 57343 ? t3[s2++] = 1024 * (this._interim - 55296) + i3 - 56320 + 65536 : (t3[s2++] = this._interim, t3[s2++] = i3), this._interim = 0;
            }
            for (let n = r; n < i2; ++n) {
              const r2 = e3.charCodeAt(n);
              if (55296 <= r2 && r2 <= 56319) {
                if (++n >= i2) return this._interim = r2, s2;
                const o = e3.charCodeAt(n);
                56320 <= o && o <= 57343 ? t3[s2++] = 1024 * (r2 - 55296) + o - 56320 + 65536 : (t3[s2++] = r2, t3[s2++] = o);
              } else 65279 !== r2 && (t3[s2++] = r2);
            }
            return s2;
          }
        }, t2.Utf8ToUtf32 = class {
          constructor() {
            this.interim = new Uint8Array(3);
          }
          clear() {
            this.interim.fill(0);
          }
          decode(e3, t3) {
            const i2 = e3.length;
            if (!i2) return 0;
            let s2, r, n, o, a = 0, h = 0, c = 0;
            if (this.interim[0]) {
              let s3 = false, r2 = this.interim[0];
              r2 &= 192 == (224 & r2) ? 31 : 224 == (240 & r2) ? 15 : 7;
              let n2, o2 = 0;
              for (; (n2 = 63 & this.interim[++o2]) && o2 < 4; ) r2 <<= 6, r2 |= n2;
              const h2 = 192 == (224 & this.interim[0]) ? 2 : 224 == (240 & this.interim[0]) ? 3 : 4, l2 = h2 - o2;
              for (; c < l2; ) {
                if (c >= i2) return 0;
                if (n2 = e3[c++], 128 != (192 & n2)) {
                  c--, s3 = true;
                  break;
                }
                this.interim[o2++] = n2, r2 <<= 6, r2 |= 63 & n2;
              }
              s3 || (2 === h2 ? r2 < 128 ? c-- : t3[a++] = r2 : 3 === h2 ? r2 < 2048 || r2 >= 55296 && r2 <= 57343 || 65279 === r2 || (t3[a++] = r2) : r2 < 65536 || r2 > 1114111 || (t3[a++] = r2)), this.interim.fill(0);
            }
            const l = i2 - 4;
            let d = c;
            for (; d < i2; ) {
              for (; !(!(d < l) || 128 & (s2 = e3[d]) || 128 & (r = e3[d + 1]) || 128 & (n = e3[d + 2]) || 128 & (o = e3[d + 3])); ) t3[a++] = s2, t3[a++] = r, t3[a++] = n, t3[a++] = o, d += 4;
              if (s2 = e3[d++], s2 < 128) t3[a++] = s2;
              else if (192 == (224 & s2)) {
                if (d >= i2) return this.interim[0] = s2, a;
                if (r = e3[d++], 128 != (192 & r)) {
                  d--;
                  continue;
                }
                if (h = (31 & s2) << 6 | 63 & r, h < 128) {
                  d--;
                  continue;
                }
                t3[a++] = h;
              } else if (224 == (240 & s2)) {
                if (d >= i2) return this.interim[0] = s2, a;
                if (r = e3[d++], 128 != (192 & r)) {
                  d--;
                  continue;
                }
                if (d >= i2) return this.interim[0] = s2, this.interim[1] = r, a;
                if (n = e3[d++], 128 != (192 & n)) {
                  d--;
                  continue;
                }
                if (h = (15 & s2) << 12 | (63 & r) << 6 | 63 & n, h < 2048 || h >= 55296 && h <= 57343 || 65279 === h) continue;
                t3[a++] = h;
              } else if (240 == (248 & s2)) {
                if (d >= i2) return this.interim[0] = s2, a;
                if (r = e3[d++], 128 != (192 & r)) {
                  d--;
                  continue;
                }
                if (d >= i2) return this.interim[0] = s2, this.interim[1] = r, a;
                if (n = e3[d++], 128 != (192 & n)) {
                  d--;
                  continue;
                }
                if (d >= i2) return this.interim[0] = s2, this.interim[1] = r, this.interim[2] = n, a;
                if (o = e3[d++], 128 != (192 & o)) {
                  d--;
                  continue;
                }
                if (h = (7 & s2) << 18 | (63 & r) << 12 | (63 & n) << 6 | 63 & o, h < 65536 || h > 1114111) continue;
                t3[a++] = h;
              }
            }
            return a;
          }
        };
      }, 225: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.UnicodeV6 = void 0;
        const s2 = i2(1480), r = [[768, 879], [1155, 1158], [1160, 1161], [1425, 1469], [1471, 1471], [1473, 1474], [1476, 1477], [1479, 1479], [1536, 1539], [1552, 1557], [1611, 1630], [1648, 1648], [1750, 1764], [1767, 1768], [1770, 1773], [1807, 1807], [1809, 1809], [1840, 1866], [1958, 1968], [2027, 2035], [2305, 2306], [2364, 2364], [2369, 2376], [2381, 2381], [2385, 2388], [2402, 2403], [2433, 2433], [2492, 2492], [2497, 2500], [2509, 2509], [2530, 2531], [2561, 2562], [2620, 2620], [2625, 2626], [2631, 2632], [2635, 2637], [2672, 2673], [2689, 2690], [2748, 2748], [2753, 2757], [2759, 2760], [2765, 2765], [2786, 2787], [2817, 2817], [2876, 2876], [2879, 2879], [2881, 2883], [2893, 2893], [2902, 2902], [2946, 2946], [3008, 3008], [3021, 3021], [3134, 3136], [3142, 3144], [3146, 3149], [3157, 3158], [3260, 3260], [3263, 3263], [3270, 3270], [3276, 3277], [3298, 3299], [3393, 3395], [3405, 3405], [3530, 3530], [3538, 3540], [3542, 3542], [3633, 3633], [3636, 3642], [3655, 3662], [3761, 3761], [3764, 3769], [3771, 3772], [3784, 3789], [3864, 3865], [3893, 3893], [3895, 3895], [3897, 3897], [3953, 3966], [3968, 3972], [3974, 3975], [3984, 3991], [3993, 4028], [4038, 4038], [4141, 4144], [4146, 4146], [4150, 4151], [4153, 4153], [4184, 4185], [4448, 4607], [4959, 4959], [5906, 5908], [5938, 5940], [5970, 5971], [6002, 6003], [6068, 6069], [6071, 6077], [6086, 6086], [6089, 6099], [6109, 6109], [6155, 6157], [6313, 6313], [6432, 6434], [6439, 6440], [6450, 6450], [6457, 6459], [6679, 6680], [6912, 6915], [6964, 6964], [6966, 6970], [6972, 6972], [6978, 6978], [7019, 7027], [7616, 7626], [7678, 7679], [8203, 8207], [8234, 8238], [8288, 8291], [8298, 8303], [8400, 8431], [12330, 12335], [12441, 12442], [43014, 43014], [43019, 43019], [43045, 43046], [64286, 64286], [65024, 65039], [65056, 65059], [65279, 65279], [65529, 65531]], n = [[68097, 68099], [68101, 68102], [68108, 68111], [68152, 68154], [68159, 68159], [119143, 119145], [119155, 119170], [119173, 119179], [119210, 119213], [119362, 119364], [917505, 917505], [917536, 917631], [917760, 917999]];
        let o;
        t2.UnicodeV6 = class {
          constructor() {
            if (this.version = "6", !o) {
              o = new Uint8Array(65536), o.fill(1), o[0] = 0, o.fill(0, 1, 32), o.fill(0, 127, 160), o.fill(2, 4352, 4448), o[9001] = 2, o[9002] = 2, o.fill(2, 11904, 42192), o[12351] = 1, o.fill(2, 44032, 55204), o.fill(2, 63744, 64256), o.fill(2, 65040, 65050), o.fill(2, 65072, 65136), o.fill(2, 65280, 65377), o.fill(2, 65504, 65511);
              for (let e3 = 0; e3 < r.length; ++e3) o.fill(0, r[e3][0], r[e3][1] + 1);
            }
          }
          wcwidth(e3) {
            return e3 < 32 ? 0 : e3 < 127 ? 1 : e3 < 65536 ? o[e3] : (function(e4, t3) {
              let i3, s3 = 0, r2 = t3.length - 1;
              if (e4 < t3[0][0] || e4 > t3[r2][1]) return false;
              for (; r2 >= s3; ) if (i3 = s3 + r2 >> 1, e4 > t3[i3][1]) s3 = i3 + 1;
              else {
                if (!(e4 < t3[i3][0])) return true;
                r2 = i3 - 1;
              }
              return false;
            })(e3, n) ? 0 : e3 >= 131072 && e3 <= 196605 || e3 >= 196608 && e3 <= 262141 ? 2 : 1;
          }
          charProperties(e3, t3) {
            let i3 = this.wcwidth(e3), r2 = 0 === i3 && 0 !== t3;
            if (r2) {
              const e4 = s2.UnicodeService.extractWidth(t3);
              0 === e4 ? r2 = false : e4 > i3 && (i3 = e4);
            }
            return s2.UnicodeService.createPropertyValue(0, i3, r2);
          }
        };
      }, 5981: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.WriteBuffer = void 0;
        const s2 = i2(8460), r = i2(844);
        class n extends r.Disposable {
          constructor(e3) {
            super(), this._action = e3, this._writeBuffer = [], this._callbacks = [], this._pendingData = 0, this._bufferOffset = 0, this._isSyncWriting = false, this._syncCalls = 0, this._didUserInput = false, this._onWriteParsed = this.register(new s2.EventEmitter()), this.onWriteParsed = this._onWriteParsed.event;
          }
          handleUserInput() {
            this._didUserInput = true;
          }
          writeSync(e3, t3) {
            if (void 0 !== t3 && this._syncCalls > t3) return void (this._syncCalls = 0);
            if (this._pendingData += e3.length, this._writeBuffer.push(e3), this._callbacks.push(void 0), this._syncCalls++, this._isSyncWriting) return;
            let i3;
            for (this._isSyncWriting = true; i3 = this._writeBuffer.shift(); ) {
              this._action(i3);
              const e4 = this._callbacks.shift();
              e4 && e4();
            }
            this._pendingData = 0, this._bufferOffset = 2147483647, this._isSyncWriting = false, this._syncCalls = 0;
          }
          write(e3, t3) {
            if (this._pendingData > 5e7) throw new Error("write data discarded, use flow control to avoid losing data");
            if (!this._writeBuffer.length) {
              if (this._bufferOffset = 0, this._didUserInput) return this._didUserInput = false, this._pendingData += e3.length, this._writeBuffer.push(e3), this._callbacks.push(t3), void this._innerWrite();
              setTimeout((() => this._innerWrite()));
            }
            this._pendingData += e3.length, this._writeBuffer.push(e3), this._callbacks.push(t3);
          }
          _innerWrite(e3 = 0, t3 = true) {
            const i3 = e3 || Date.now();
            for (; this._writeBuffer.length > this._bufferOffset; ) {
              const e4 = this._writeBuffer[this._bufferOffset], s3 = this._action(e4, t3);
              if (s3) {
                const e5 = (e6) => Date.now() - i3 >= 12 ? setTimeout((() => this._innerWrite(0, e6))) : this._innerWrite(i3, e6);
                return void s3.catch(((e6) => (queueMicrotask((() => {
                  throw e6;
                })), Promise.resolve(false)))).then(e5);
              }
              const r2 = this._callbacks[this._bufferOffset];
              if (r2 && r2(), this._bufferOffset++, this._pendingData -= e4.length, Date.now() - i3 >= 12) break;
            }
            this._writeBuffer.length > this._bufferOffset ? (this._bufferOffset > 50 && (this._writeBuffer = this._writeBuffer.slice(this._bufferOffset), this._callbacks = this._callbacks.slice(this._bufferOffset), this._bufferOffset = 0), setTimeout((() => this._innerWrite()))) : (this._writeBuffer.length = 0, this._callbacks.length = 0, this._pendingData = 0, this._bufferOffset = 0), this._onWriteParsed.fire();
          }
        }
        t2.WriteBuffer = n;
      }, 5941: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.toRgbString = t2.parseColor = void 0;
        const i2 = /^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/, s2 = /^[\da-f]+$/;
        function r(e3, t3) {
          const i3 = e3.toString(16), s3 = i3.length < 2 ? "0" + i3 : i3;
          switch (t3) {
            case 4:
              return i3[0];
            case 8:
              return s3;
            case 12:
              return (s3 + s3).slice(0, 3);
            default:
              return s3 + s3;
          }
        }
        t2.parseColor = function(e3) {
          if (!e3) return;
          let t3 = e3.toLowerCase();
          if (0 === t3.indexOf("rgb:")) {
            t3 = t3.slice(4);
            const e4 = i2.exec(t3);
            if (e4) {
              const t4 = e4[1] ? 15 : e4[4] ? 255 : e4[7] ? 4095 : 65535;
              return [Math.round(parseInt(e4[1] || e4[4] || e4[7] || e4[10], 16) / t4 * 255), Math.round(parseInt(e4[2] || e4[5] || e4[8] || e4[11], 16) / t4 * 255), Math.round(parseInt(e4[3] || e4[6] || e4[9] || e4[12], 16) / t4 * 255)];
            }
          } else if (0 === t3.indexOf("#") && (t3 = t3.slice(1), s2.exec(t3) && [3, 6, 9, 12].includes(t3.length))) {
            const e4 = t3.length / 3, i3 = [0, 0, 0];
            for (let s3 = 0; s3 < 3; ++s3) {
              const r2 = parseInt(t3.slice(e4 * s3, e4 * s3 + e4), 16);
              i3[s3] = 1 === e4 ? r2 << 4 : 2 === e4 ? r2 : 3 === e4 ? r2 >> 4 : r2 >> 8;
            }
            return i3;
          }
        }, t2.toRgbString = function(e3, t3 = 16) {
          const [i3, s3, n] = e3;
          return `rgb:${r(i3, t3)}/${r(s3, t3)}/${r(n, t3)}`;
        };
      }, 5770: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.PAYLOAD_LIMIT = void 0, t2.PAYLOAD_LIMIT = 1e7;
      }, 6351: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DcsHandler = t2.DcsParser = void 0;
        const s2 = i2(482), r = i2(8742), n = i2(5770), o = [];
        t2.DcsParser = class {
          constructor() {
            this._handlers = /* @__PURE__ */ Object.create(null), this._active = o, this._ident = 0, this._handlerFb = () => {
            }, this._stack = { paused: false, loopPosition: 0, fallThrough: false };
          }
          dispose() {
            this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
            }, this._active = o;
          }
          registerHandler(e3, t3) {
            void 0 === this._handlers[e3] && (this._handlers[e3] = []);
            const i3 = this._handlers[e3];
            return i3.push(t3), { dispose: () => {
              const e4 = i3.indexOf(t3);
              -1 !== e4 && i3.splice(e4, 1);
            } };
          }
          clearHandler(e3) {
            this._handlers[e3] && delete this._handlers[e3];
          }
          setHandlerFallback(e3) {
            this._handlerFb = e3;
          }
          reset() {
            if (this._active.length) for (let e3 = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e3 >= 0; --e3) this._active[e3].unhook(false);
            this._stack.paused = false, this._active = o, this._ident = 0;
          }
          hook(e3, t3) {
            if (this.reset(), this._ident = e3, this._active = this._handlers[e3] || o, this._active.length) for (let e4 = this._active.length - 1; e4 >= 0; e4--) this._active[e4].hook(t3);
            else this._handlerFb(this._ident, "HOOK", t3);
          }
          put(e3, t3, i3) {
            if (this._active.length) for (let s3 = this._active.length - 1; s3 >= 0; s3--) this._active[s3].put(e3, t3, i3);
            else this._handlerFb(this._ident, "PUT", (0, s2.utf32ToString)(e3, t3, i3));
          }
          unhook(e3, t3 = true) {
            if (this._active.length) {
              let i3 = false, s3 = this._active.length - 1, r2 = false;
              if (this._stack.paused && (s3 = this._stack.loopPosition - 1, i3 = t3, r2 = this._stack.fallThrough, this._stack.paused = false), !r2 && false === i3) {
                for (; s3 >= 0 && (i3 = this._active[s3].unhook(e3), true !== i3); s3--) if (i3 instanceof Promise) return this._stack.paused = true, this._stack.loopPosition = s3, this._stack.fallThrough = false, i3;
                s3--;
              }
              for (; s3 >= 0; s3--) if (i3 = this._active[s3].unhook(false), i3 instanceof Promise) return this._stack.paused = true, this._stack.loopPosition = s3, this._stack.fallThrough = true, i3;
            } else this._handlerFb(this._ident, "UNHOOK", e3);
            this._active = o, this._ident = 0;
          }
        };
        const a = new r.Params();
        a.addParam(0), t2.DcsHandler = class {
          constructor(e3) {
            this._handler = e3, this._data = "", this._params = a, this._hitLimit = false;
          }
          hook(e3) {
            this._params = e3.length > 1 || e3.params[0] ? e3.clone() : a, this._data = "", this._hitLimit = false;
          }
          put(e3, t3, i3) {
            this._hitLimit || (this._data += (0, s2.utf32ToString)(e3, t3, i3), this._data.length > n.PAYLOAD_LIMIT && (this._data = "", this._hitLimit = true));
          }
          unhook(e3) {
            let t3 = false;
            if (this._hitLimit) t3 = false;
            else if (e3 && (t3 = this._handler(this._data, this._params), t3 instanceof Promise)) return t3.then(((e4) => (this._params = a, this._data = "", this._hitLimit = false, e4)));
            return this._params = a, this._data = "", this._hitLimit = false, t3;
          }
        };
      }, 2015: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.EscapeSequenceParser = t2.VT500_TRANSITION_TABLE = t2.TransitionTable = void 0;
        const s2 = i2(844), r = i2(8742), n = i2(6242), o = i2(6351);
        class a {
          constructor(e3) {
            this.table = new Uint8Array(e3);
          }
          setDefault(e3, t3) {
            this.table.fill(e3 << 4 | t3);
          }
          add(e3, t3, i3, s3) {
            this.table[t3 << 8 | e3] = i3 << 4 | s3;
          }
          addMany(e3, t3, i3, s3) {
            for (let r2 = 0; r2 < e3.length; r2++) this.table[t3 << 8 | e3[r2]] = i3 << 4 | s3;
          }
        }
        t2.TransitionTable = a;
        const h = 160;
        t2.VT500_TRANSITION_TABLE = (function() {
          const e3 = new a(4095), t3 = Array.apply(null, Array(256)).map(((e4, t4) => t4)), i3 = (e4, i4) => t3.slice(e4, i4), s3 = i3(32, 127), r2 = i3(0, 24);
          r2.push(25), r2.push.apply(r2, i3(28, 32));
          const n2 = i3(0, 14);
          let o2;
          for (o2 in e3.setDefault(1, 0), e3.addMany(s3, 0, 2, 0), n2) e3.addMany([24, 26, 153, 154], o2, 3, 0), e3.addMany(i3(128, 144), o2, 3, 0), e3.addMany(i3(144, 152), o2, 3, 0), e3.add(156, o2, 0, 0), e3.add(27, o2, 11, 1), e3.add(157, o2, 4, 8), e3.addMany([152, 158, 159], o2, 0, 7), e3.add(155, o2, 11, 3), e3.add(144, o2, 11, 9);
          return e3.addMany(r2, 0, 3, 0), e3.addMany(r2, 1, 3, 1), e3.add(127, 1, 0, 1), e3.addMany(r2, 8, 0, 8), e3.addMany(r2, 3, 3, 3), e3.add(127, 3, 0, 3), e3.addMany(r2, 4, 3, 4), e3.add(127, 4, 0, 4), e3.addMany(r2, 6, 3, 6), e3.addMany(r2, 5, 3, 5), e3.add(127, 5, 0, 5), e3.addMany(r2, 2, 3, 2), e3.add(127, 2, 0, 2), e3.add(93, 1, 4, 8), e3.addMany(s3, 8, 5, 8), e3.add(127, 8, 5, 8), e3.addMany([156, 27, 24, 26, 7], 8, 6, 0), e3.addMany(i3(28, 32), 8, 0, 8), e3.addMany([88, 94, 95], 1, 0, 7), e3.addMany(s3, 7, 0, 7), e3.addMany(r2, 7, 0, 7), e3.add(156, 7, 0, 0), e3.add(127, 7, 0, 7), e3.add(91, 1, 11, 3), e3.addMany(i3(64, 127), 3, 7, 0), e3.addMany(i3(48, 60), 3, 8, 4), e3.addMany([60, 61, 62, 63], 3, 9, 4), e3.addMany(i3(48, 60), 4, 8, 4), e3.addMany(i3(64, 127), 4, 7, 0), e3.addMany([60, 61, 62, 63], 4, 0, 6), e3.addMany(i3(32, 64), 6, 0, 6), e3.add(127, 6, 0, 6), e3.addMany(i3(64, 127), 6, 0, 0), e3.addMany(i3(32, 48), 3, 9, 5), e3.addMany(i3(32, 48), 5, 9, 5), e3.addMany(i3(48, 64), 5, 0, 6), e3.addMany(i3(64, 127), 5, 7, 0), e3.addMany(i3(32, 48), 4, 9, 5), e3.addMany(i3(32, 48), 1, 9, 2), e3.addMany(i3(32, 48), 2, 9, 2), e3.addMany(i3(48, 127), 2, 10, 0), e3.addMany(i3(48, 80), 1, 10, 0), e3.addMany(i3(81, 88), 1, 10, 0), e3.addMany([89, 90, 92], 1, 10, 0), e3.addMany(i3(96, 127), 1, 10, 0), e3.add(80, 1, 11, 9), e3.addMany(r2, 9, 0, 9), e3.add(127, 9, 0, 9), e3.addMany(i3(28, 32), 9, 0, 9), e3.addMany(i3(32, 48), 9, 9, 12), e3.addMany(i3(48, 60), 9, 8, 10), e3.addMany([60, 61, 62, 63], 9, 9, 10), e3.addMany(r2, 11, 0, 11), e3.addMany(i3(32, 128), 11, 0, 11), e3.addMany(i3(28, 32), 11, 0, 11), e3.addMany(r2, 10, 0, 10), e3.add(127, 10, 0, 10), e3.addMany(i3(28, 32), 10, 0, 10), e3.addMany(i3(48, 60), 10, 8, 10), e3.addMany([60, 61, 62, 63], 10, 0, 11), e3.addMany(i3(32, 48), 10, 9, 12), e3.addMany(r2, 12, 0, 12), e3.add(127, 12, 0, 12), e3.addMany(i3(28, 32), 12, 0, 12), e3.addMany(i3(32, 48), 12, 9, 12), e3.addMany(i3(48, 64), 12, 0, 11), e3.addMany(i3(64, 127), 12, 12, 13), e3.addMany(i3(64, 127), 10, 12, 13), e3.addMany(i3(64, 127), 9, 12, 13), e3.addMany(r2, 13, 13, 13), e3.addMany(s3, 13, 13, 13), e3.add(127, 13, 0, 13), e3.addMany([27, 156, 24, 26], 13, 14, 0), e3.add(h, 0, 2, 0), e3.add(h, 8, 5, 8), e3.add(h, 6, 0, 6), e3.add(h, 11, 0, 11), e3.add(h, 13, 13, 13), e3;
        })();
        class c extends s2.Disposable {
          constructor(e3 = t2.VT500_TRANSITION_TABLE) {
            super(), this._transitions = e3, this._parseStack = { state: 0, handlers: [], handlerPos: 0, transition: 0, chunkPos: 0 }, this.initialState = 0, this.currentState = this.initialState, this._params = new r.Params(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, this._printHandlerFb = (e4, t3, i3) => {
            }, this._executeHandlerFb = (e4) => {
            }, this._csiHandlerFb = (e4, t3) => {
            }, this._escHandlerFb = (e4) => {
            }, this._errorHandlerFb = (e4) => e4, this._printHandler = this._printHandlerFb, this._executeHandlers = /* @__PURE__ */ Object.create(null), this._csiHandlers = /* @__PURE__ */ Object.create(null), this._escHandlers = /* @__PURE__ */ Object.create(null), this.register((0, s2.toDisposable)((() => {
              this._csiHandlers = /* @__PURE__ */ Object.create(null), this._executeHandlers = /* @__PURE__ */ Object.create(null), this._escHandlers = /* @__PURE__ */ Object.create(null);
            }))), this._oscParser = this.register(new n.OscParser()), this._dcsParser = this.register(new o.DcsParser()), this._errorHandler = this._errorHandlerFb, this.registerEscHandler({ final: "\\" }, (() => true));
          }
          _identifier(e3, t3 = [64, 126]) {
            let i3 = 0;
            if (e3.prefix) {
              if (e3.prefix.length > 1) throw new Error("only one byte as prefix supported");
              if (i3 = e3.prefix.charCodeAt(0), i3 && 60 > i3 || i3 > 63) throw new Error("prefix must be in range 0x3c .. 0x3f");
            }
            if (e3.intermediates) {
              if (e3.intermediates.length > 2) throw new Error("only two bytes as intermediates are supported");
              for (let t4 = 0; t4 < e3.intermediates.length; ++t4) {
                const s4 = e3.intermediates.charCodeAt(t4);
                if (32 > s4 || s4 > 47) throw new Error("intermediate must be in range 0x20 .. 0x2f");
                i3 <<= 8, i3 |= s4;
              }
            }
            if (1 !== e3.final.length) throw new Error("final must be a single byte");
            const s3 = e3.final.charCodeAt(0);
            if (t3[0] > s3 || s3 > t3[1]) throw new Error(`final must be in range ${t3[0]} .. ${t3[1]}`);
            return i3 <<= 8, i3 |= s3, i3;
          }
          identToString(e3) {
            const t3 = [];
            for (; e3; ) t3.push(String.fromCharCode(255 & e3)), e3 >>= 8;
            return t3.reverse().join("");
          }
          setPrintHandler(e3) {
            this._printHandler = e3;
          }
          clearPrintHandler() {
            this._printHandler = this._printHandlerFb;
          }
          registerEscHandler(e3, t3) {
            const i3 = this._identifier(e3, [48, 126]);
            void 0 === this._escHandlers[i3] && (this._escHandlers[i3] = []);
            const s3 = this._escHandlers[i3];
            return s3.push(t3), { dispose: () => {
              const e4 = s3.indexOf(t3);
              -1 !== e4 && s3.splice(e4, 1);
            } };
          }
          clearEscHandler(e3) {
            this._escHandlers[this._identifier(e3, [48, 126])] && delete this._escHandlers[this._identifier(e3, [48, 126])];
          }
          setEscHandlerFallback(e3) {
            this._escHandlerFb = e3;
          }
          setExecuteHandler(e3, t3) {
            this._executeHandlers[e3.charCodeAt(0)] = t3;
          }
          clearExecuteHandler(e3) {
            this._executeHandlers[e3.charCodeAt(0)] && delete this._executeHandlers[e3.charCodeAt(0)];
          }
          setExecuteHandlerFallback(e3) {
            this._executeHandlerFb = e3;
          }
          registerCsiHandler(e3, t3) {
            const i3 = this._identifier(e3);
            void 0 === this._csiHandlers[i3] && (this._csiHandlers[i3] = []);
            const s3 = this._csiHandlers[i3];
            return s3.push(t3), { dispose: () => {
              const e4 = s3.indexOf(t3);
              -1 !== e4 && s3.splice(e4, 1);
            } };
          }
          clearCsiHandler(e3) {
            this._csiHandlers[this._identifier(e3)] && delete this._csiHandlers[this._identifier(e3)];
          }
          setCsiHandlerFallback(e3) {
            this._csiHandlerFb = e3;
          }
          registerDcsHandler(e3, t3) {
            return this._dcsParser.registerHandler(this._identifier(e3), t3);
          }
          clearDcsHandler(e3) {
            this._dcsParser.clearHandler(this._identifier(e3));
          }
          setDcsHandlerFallback(e3) {
            this._dcsParser.setHandlerFallback(e3);
          }
          registerOscHandler(e3, t3) {
            return this._oscParser.registerHandler(e3, t3);
          }
          clearOscHandler(e3) {
            this._oscParser.clearHandler(e3);
          }
          setOscHandlerFallback(e3) {
            this._oscParser.setHandlerFallback(e3);
          }
          setErrorHandler(e3) {
            this._errorHandler = e3;
          }
          clearErrorHandler() {
            this._errorHandler = this._errorHandlerFb;
          }
          reset() {
            this.currentState = this.initialState, this._oscParser.reset(), this._dcsParser.reset(), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, 0 !== this._parseStack.state && (this._parseStack.state = 2, this._parseStack.handlers = []);
          }
          _preserveStack(e3, t3, i3, s3, r2) {
            this._parseStack.state = e3, this._parseStack.handlers = t3, this._parseStack.handlerPos = i3, this._parseStack.transition = s3, this._parseStack.chunkPos = r2;
          }
          parse(e3, t3, i3) {
            let s3, r2 = 0, n2 = 0, o2 = 0;
            if (this._parseStack.state) if (2 === this._parseStack.state) this._parseStack.state = 0, o2 = this._parseStack.chunkPos + 1;
            else {
              if (void 0 === i3 || 1 === this._parseStack.state) throw this._parseStack.state = 1, new Error("improper continuation due to previous async handler, giving up parsing");
              const t4 = this._parseStack.handlers;
              let n3 = this._parseStack.handlerPos - 1;
              switch (this._parseStack.state) {
                case 3:
                  if (false === i3 && n3 > -1) {
                    for (; n3 >= 0 && (s3 = t4[n3](this._params), true !== s3); n3--) if (s3 instanceof Promise) return this._parseStack.handlerPos = n3, s3;
                  }
                  this._parseStack.handlers = [];
                  break;
                case 4:
                  if (false === i3 && n3 > -1) {
                    for (; n3 >= 0 && (s3 = t4[n3](), true !== s3); n3--) if (s3 instanceof Promise) return this._parseStack.handlerPos = n3, s3;
                  }
                  this._parseStack.handlers = [];
                  break;
                case 6:
                  if (r2 = e3[this._parseStack.chunkPos], s3 = this._dcsParser.unhook(24 !== r2 && 26 !== r2, i3), s3) return s3;
                  27 === r2 && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
                  break;
                case 5:
                  if (r2 = e3[this._parseStack.chunkPos], s3 = this._oscParser.end(24 !== r2 && 26 !== r2, i3), s3) return s3;
                  27 === r2 && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
              }
              this._parseStack.state = 0, o2 = this._parseStack.chunkPos + 1, this.precedingJoinState = 0, this.currentState = 15 & this._parseStack.transition;
            }
            for (let i4 = o2; i4 < t3; ++i4) {
              switch (r2 = e3[i4], n2 = this._transitions.table[this.currentState << 8 | (r2 < 160 ? r2 : h)], n2 >> 4) {
                case 2:
                  for (let s4 = i4 + 1; ; ++s4) {
                    if (s4 >= t3 || (r2 = e3[s4]) < 32 || r2 > 126 && r2 < h) {
                      this._printHandler(e3, i4, s4), i4 = s4 - 1;
                      break;
                    }
                    if (++s4 >= t3 || (r2 = e3[s4]) < 32 || r2 > 126 && r2 < h) {
                      this._printHandler(e3, i4, s4), i4 = s4 - 1;
                      break;
                    }
                    if (++s4 >= t3 || (r2 = e3[s4]) < 32 || r2 > 126 && r2 < h) {
                      this._printHandler(e3, i4, s4), i4 = s4 - 1;
                      break;
                    }
                    if (++s4 >= t3 || (r2 = e3[s4]) < 32 || r2 > 126 && r2 < h) {
                      this._printHandler(e3, i4, s4), i4 = s4 - 1;
                      break;
                    }
                  }
                  break;
                case 3:
                  this._executeHandlers[r2] ? this._executeHandlers[r2]() : this._executeHandlerFb(r2), this.precedingJoinState = 0;
                  break;
                case 0:
                  break;
                case 1:
                  if (this._errorHandler({ position: i4, code: r2, currentState: this.currentState, collect: this._collect, params: this._params, abort: false }).abort) return;
                  break;
                case 7:
                  const o3 = this._csiHandlers[this._collect << 8 | r2];
                  let a2 = o3 ? o3.length - 1 : -1;
                  for (; a2 >= 0 && (s3 = o3[a2](this._params), true !== s3); a2--) if (s3 instanceof Promise) return this._preserveStack(3, o3, a2, n2, i4), s3;
                  a2 < 0 && this._csiHandlerFb(this._collect << 8 | r2, this._params), this.precedingJoinState = 0;
                  break;
                case 8:
                  do {
                    switch (r2) {
                      case 59:
                        this._params.addParam(0);
                        break;
                      case 58:
                        this._params.addSubParam(-1);
                        break;
                      default:
                        this._params.addDigit(r2 - 48);
                    }
                  } while (++i4 < t3 && (r2 = e3[i4]) > 47 && r2 < 60);
                  i4--;
                  break;
                case 9:
                  this._collect <<= 8, this._collect |= r2;
                  break;
                case 10:
                  const c2 = this._escHandlers[this._collect << 8 | r2];
                  let l = c2 ? c2.length - 1 : -1;
                  for (; l >= 0 && (s3 = c2[l](), true !== s3); l--) if (s3 instanceof Promise) return this._preserveStack(4, c2, l, n2, i4), s3;
                  l < 0 && this._escHandlerFb(this._collect << 8 | r2), this.precedingJoinState = 0;
                  break;
                case 11:
                  this._params.reset(), this._params.addParam(0), this._collect = 0;
                  break;
                case 12:
                  this._dcsParser.hook(this._collect << 8 | r2, this._params);
                  break;
                case 13:
                  for (let s4 = i4 + 1; ; ++s4) if (s4 >= t3 || 24 === (r2 = e3[s4]) || 26 === r2 || 27 === r2 || r2 > 127 && r2 < h) {
                    this._dcsParser.put(e3, i4, s4), i4 = s4 - 1;
                    break;
                  }
                  break;
                case 14:
                  if (s3 = this._dcsParser.unhook(24 !== r2 && 26 !== r2), s3) return this._preserveStack(6, [], 0, n2, i4), s3;
                  27 === r2 && (n2 |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
                  break;
                case 4:
                  this._oscParser.start();
                  break;
                case 5:
                  for (let s4 = i4 + 1; ; s4++) if (s4 >= t3 || (r2 = e3[s4]) < 32 || r2 > 127 && r2 < h) {
                    this._oscParser.put(e3, i4, s4), i4 = s4 - 1;
                    break;
                  }
                  break;
                case 6:
                  if (s3 = this._oscParser.end(24 !== r2 && 26 !== r2), s3) return this._preserveStack(5, [], 0, n2, i4), s3;
                  27 === r2 && (n2 |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
              }
              this.currentState = 15 & n2;
            }
          }
        }
        t2.EscapeSequenceParser = c;
      }, 6242: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.OscHandler = t2.OscParser = void 0;
        const s2 = i2(5770), r = i2(482), n = [];
        t2.OscParser = class {
          constructor() {
            this._state = 0, this._active = n, this._id = -1, this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
            }, this._stack = { paused: false, loopPosition: 0, fallThrough: false };
          }
          registerHandler(e3, t3) {
            void 0 === this._handlers[e3] && (this._handlers[e3] = []);
            const i3 = this._handlers[e3];
            return i3.push(t3), { dispose: () => {
              const e4 = i3.indexOf(t3);
              -1 !== e4 && i3.splice(e4, 1);
            } };
          }
          clearHandler(e3) {
            this._handlers[e3] && delete this._handlers[e3];
          }
          setHandlerFallback(e3) {
            this._handlerFb = e3;
          }
          dispose() {
            this._handlers = /* @__PURE__ */ Object.create(null), this._handlerFb = () => {
            }, this._active = n;
          }
          reset() {
            if (2 === this._state) for (let e3 = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e3 >= 0; --e3) this._active[e3].end(false);
            this._stack.paused = false, this._active = n, this._id = -1, this._state = 0;
          }
          _start() {
            if (this._active = this._handlers[this._id] || n, this._active.length) for (let e3 = this._active.length - 1; e3 >= 0; e3--) this._active[e3].start();
            else this._handlerFb(this._id, "START");
          }
          _put(e3, t3, i3) {
            if (this._active.length) for (let s3 = this._active.length - 1; s3 >= 0; s3--) this._active[s3].put(e3, t3, i3);
            else this._handlerFb(this._id, "PUT", (0, r.utf32ToString)(e3, t3, i3));
          }
          start() {
            this.reset(), this._state = 1;
          }
          put(e3, t3, i3) {
            if (3 !== this._state) {
              if (1 === this._state) for (; t3 < i3; ) {
                const i4 = e3[t3++];
                if (59 === i4) {
                  this._state = 2, this._start();
                  break;
                }
                if (i4 < 48 || 57 < i4) return void (this._state = 3);
                -1 === this._id && (this._id = 0), this._id = 10 * this._id + i4 - 48;
              }
              2 === this._state && i3 - t3 > 0 && this._put(e3, t3, i3);
            }
          }
          end(e3, t3 = true) {
            if (0 !== this._state) {
              if (3 !== this._state) if (1 === this._state && this._start(), this._active.length) {
                let i3 = false, s3 = this._active.length - 1, r2 = false;
                if (this._stack.paused && (s3 = this._stack.loopPosition - 1, i3 = t3, r2 = this._stack.fallThrough, this._stack.paused = false), !r2 && false === i3) {
                  for (; s3 >= 0 && (i3 = this._active[s3].end(e3), true !== i3); s3--) if (i3 instanceof Promise) return this._stack.paused = true, this._stack.loopPosition = s3, this._stack.fallThrough = false, i3;
                  s3--;
                }
                for (; s3 >= 0; s3--) if (i3 = this._active[s3].end(false), i3 instanceof Promise) return this._stack.paused = true, this._stack.loopPosition = s3, this._stack.fallThrough = true, i3;
              } else this._handlerFb(this._id, "END", e3);
              this._active = n, this._id = -1, this._state = 0;
            }
          }
        }, t2.OscHandler = class {
          constructor(e3) {
            this._handler = e3, this._data = "", this._hitLimit = false;
          }
          start() {
            this._data = "", this._hitLimit = false;
          }
          put(e3, t3, i3) {
            this._hitLimit || (this._data += (0, r.utf32ToString)(e3, t3, i3), this._data.length > s2.PAYLOAD_LIMIT && (this._data = "", this._hitLimit = true));
          }
          end(e3) {
            let t3 = false;
            if (this._hitLimit) t3 = false;
            else if (e3 && (t3 = this._handler(this._data), t3 instanceof Promise)) return t3.then(((e4) => (this._data = "", this._hitLimit = false, e4)));
            return this._data = "", this._hitLimit = false, t3;
          }
        };
      }, 8742: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.Params = void 0;
        const i2 = 2147483647;
        class s2 {
          static fromArray(e3) {
            const t3 = new s2();
            if (!e3.length) return t3;
            for (let i3 = Array.isArray(e3[0]) ? 1 : 0; i3 < e3.length; ++i3) {
              const s3 = e3[i3];
              if (Array.isArray(s3)) for (let e4 = 0; e4 < s3.length; ++e4) t3.addSubParam(s3[e4]);
              else t3.addParam(s3);
            }
            return t3;
          }
          constructor(e3 = 32, t3 = 32) {
            if (this.maxLength = e3, this.maxSubParamsLength = t3, t3 > 256) throw new Error("maxSubParamsLength must not be greater than 256");
            this.params = new Int32Array(e3), this.length = 0, this._subParams = new Int32Array(t3), this._subParamsLength = 0, this._subParamsIdx = new Uint16Array(e3), this._rejectDigits = false, this._rejectSubDigits = false, this._digitIsSub = false;
          }
          clone() {
            const e3 = new s2(this.maxLength, this.maxSubParamsLength);
            return e3.params.set(this.params), e3.length = this.length, e3._subParams.set(this._subParams), e3._subParamsLength = this._subParamsLength, e3._subParamsIdx.set(this._subParamsIdx), e3._rejectDigits = this._rejectDigits, e3._rejectSubDigits = this._rejectSubDigits, e3._digitIsSub = this._digitIsSub, e3;
          }
          toArray() {
            const e3 = [];
            for (let t3 = 0; t3 < this.length; ++t3) {
              e3.push(this.params[t3]);
              const i3 = this._subParamsIdx[t3] >> 8, s3 = 255 & this._subParamsIdx[t3];
              s3 - i3 > 0 && e3.push(Array.prototype.slice.call(this._subParams, i3, s3));
            }
            return e3;
          }
          reset() {
            this.length = 0, this._subParamsLength = 0, this._rejectDigits = false, this._rejectSubDigits = false, this._digitIsSub = false;
          }
          addParam(e3) {
            if (this._digitIsSub = false, this.length >= this.maxLength) this._rejectDigits = true;
            else {
              if (e3 < -1) throw new Error("values lesser than -1 are not allowed");
              this._subParamsIdx[this.length] = this._subParamsLength << 8 | this._subParamsLength, this.params[this.length++] = e3 > i2 ? i2 : e3;
            }
          }
          addSubParam(e3) {
            if (this._digitIsSub = true, this.length) if (this._rejectDigits || this._subParamsLength >= this.maxSubParamsLength) this._rejectSubDigits = true;
            else {
              if (e3 < -1) throw new Error("values lesser than -1 are not allowed");
              this._subParams[this._subParamsLength++] = e3 > i2 ? i2 : e3, this._subParamsIdx[this.length - 1]++;
            }
          }
          hasSubParams(e3) {
            return (255 & this._subParamsIdx[e3]) - (this._subParamsIdx[e3] >> 8) > 0;
          }
          getSubParams(e3) {
            const t3 = this._subParamsIdx[e3] >> 8, i3 = 255 & this._subParamsIdx[e3];
            return i3 - t3 > 0 ? this._subParams.subarray(t3, i3) : null;
          }
          getSubParamsAll() {
            const e3 = {};
            for (let t3 = 0; t3 < this.length; ++t3) {
              const i3 = this._subParamsIdx[t3] >> 8, s3 = 255 & this._subParamsIdx[t3];
              s3 - i3 > 0 && (e3[t3] = this._subParams.slice(i3, s3));
            }
            return e3;
          }
          addDigit(e3) {
            let t3;
            if (this._rejectDigits || !(t3 = this._digitIsSub ? this._subParamsLength : this.length) || this._digitIsSub && this._rejectSubDigits) return;
            const s3 = this._digitIsSub ? this._subParams : this.params, r = s3[t3 - 1];
            s3[t3 - 1] = ~r ? Math.min(10 * r + e3, i2) : e3;
          }
        }
        t2.Params = s2;
      }, 5741: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.AddonManager = void 0, t2.AddonManager = class {
          constructor() {
            this._addons = [];
          }
          dispose() {
            for (let e3 = this._addons.length - 1; e3 >= 0; e3--) this._addons[e3].instance.dispose();
          }
          loadAddon(e3, t3) {
            const i2 = { instance: t3, dispose: t3.dispose, isDisposed: false };
            this._addons.push(i2), t3.dispose = () => this._wrappedAddonDispose(i2), t3.activate(e3);
          }
          _wrappedAddonDispose(e3) {
            if (e3.isDisposed) return;
            let t3 = -1;
            for (let i2 = 0; i2 < this._addons.length; i2++) if (this._addons[i2] === e3) {
              t3 = i2;
              break;
            }
            if (-1 === t3) throw new Error("Could not dispose an addon that has not been loaded");
            e3.isDisposed = true, e3.dispose.apply(e3.instance), this._addons.splice(t3, 1);
          }
        };
      }, 8771: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferApiView = void 0;
        const s2 = i2(3785), r = i2(511);
        t2.BufferApiView = class {
          constructor(e3, t3) {
            this._buffer = e3, this.type = t3;
          }
          init(e3) {
            return this._buffer = e3, this;
          }
          get cursorY() {
            return this._buffer.y;
          }
          get cursorX() {
            return this._buffer.x;
          }
          get viewportY() {
            return this._buffer.ydisp;
          }
          get baseY() {
            return this._buffer.ybase;
          }
          get length() {
            return this._buffer.lines.length;
          }
          getLine(e3) {
            const t3 = this._buffer.lines.get(e3);
            if (t3) return new s2.BufferLineApiView(t3);
          }
          getNullCell() {
            return new r.CellData();
          }
        };
      }, 3785: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferLineApiView = void 0;
        const s2 = i2(511);
        t2.BufferLineApiView = class {
          constructor(e3) {
            this._line = e3;
          }
          get isWrapped() {
            return this._line.isWrapped;
          }
          get length() {
            return this._line.length;
          }
          getCell(e3, t3) {
            if (!(e3 < 0 || e3 >= this._line.length)) return t3 ? (this._line.loadCell(e3, t3), t3) : this._line.loadCell(e3, new s2.CellData());
          }
          translateToString(e3, t3, i3) {
            return this._line.translateToString(e3, t3, i3);
          }
        };
      }, 8285: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferNamespaceApi = void 0;
        const s2 = i2(8771), r = i2(8460), n = i2(844);
        class o extends n.Disposable {
          constructor(e3) {
            super(), this._core = e3, this._onBufferChange = this.register(new r.EventEmitter()), this.onBufferChange = this._onBufferChange.event, this._normal = new s2.BufferApiView(this._core.buffers.normal, "normal"), this._alternate = new s2.BufferApiView(this._core.buffers.alt, "alternate"), this._core.buffers.onBufferActivate((() => this._onBufferChange.fire(this.active)));
          }
          get active() {
            if (this._core.buffers.active === this._core.buffers.normal) return this.normal;
            if (this._core.buffers.active === this._core.buffers.alt) return this.alternate;
            throw new Error("Active buffer is neither normal nor alternate");
          }
          get normal() {
            return this._normal.init(this._core.buffers.normal);
          }
          get alternate() {
            return this._alternate.init(this._core.buffers.alt);
          }
        }
        t2.BufferNamespaceApi = o;
      }, 7975: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.ParserApi = void 0, t2.ParserApi = class {
          constructor(e3) {
            this._core = e3;
          }
          registerCsiHandler(e3, t3) {
            return this._core.registerCsiHandler(e3, ((e4) => t3(e4.toArray())));
          }
          addCsiHandler(e3, t3) {
            return this.registerCsiHandler(e3, t3);
          }
          registerDcsHandler(e3, t3) {
            return this._core.registerDcsHandler(e3, ((e4, i2) => t3(e4, i2.toArray())));
          }
          addDcsHandler(e3, t3) {
            return this.registerDcsHandler(e3, t3);
          }
          registerEscHandler(e3, t3) {
            return this._core.registerEscHandler(e3, t3);
          }
          addEscHandler(e3, t3) {
            return this.registerEscHandler(e3, t3);
          }
          registerOscHandler(e3, t3) {
            return this._core.registerOscHandler(e3, t3);
          }
          addOscHandler(e3, t3) {
            return this.registerOscHandler(e3, t3);
          }
        };
      }, 7090: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.UnicodeApi = void 0, t2.UnicodeApi = class {
          constructor(e3) {
            this._core = e3;
          }
          register(e3) {
            this._core.unicodeService.register(e3);
          }
          get versions() {
            return this._core.unicodeService.versions;
          }
          get activeVersion() {
            return this._core.unicodeService.activeVersion;
          }
          set activeVersion(e3) {
            this._core.unicodeService.activeVersion = e3;
          }
        };
      }, 744: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.BufferService = t2.MINIMUM_ROWS = t2.MINIMUM_COLS = void 0;
        const n = i2(8460), o = i2(844), a = i2(5295), h = i2(2585);
        t2.MINIMUM_COLS = 2, t2.MINIMUM_ROWS = 1;
        let c = t2.BufferService = class extends o.Disposable {
          get buffer() {
            return this.buffers.active;
          }
          constructor(e3) {
            super(), this.isUserScrolling = false, this._onResize = this.register(new n.EventEmitter()), this.onResize = this._onResize.event, this._onScroll = this.register(new n.EventEmitter()), this.onScroll = this._onScroll.event, this.cols = Math.max(e3.rawOptions.cols || 0, t2.MINIMUM_COLS), this.rows = Math.max(e3.rawOptions.rows || 0, t2.MINIMUM_ROWS), this.buffers = this.register(new a.BufferSet(e3, this));
          }
          resize(e3, t3) {
            this.cols = e3, this.rows = t3, this.buffers.resize(e3, t3), this._onResize.fire({ cols: e3, rows: t3 });
          }
          reset() {
            this.buffers.reset(), this.isUserScrolling = false;
          }
          scroll(e3, t3 = false) {
            const i3 = this.buffer;
            let s3;
            s3 = this._cachedBlankLine, s3 && s3.length === this.cols && s3.getFg(0) === e3.fg && s3.getBg(0) === e3.bg || (s3 = i3.getBlankLine(e3, t3), this._cachedBlankLine = s3), s3.isWrapped = t3;
            const r2 = i3.ybase + i3.scrollTop, n2 = i3.ybase + i3.scrollBottom;
            if (0 === i3.scrollTop) {
              const e4 = i3.lines.isFull;
              n2 === i3.lines.length - 1 ? e4 ? i3.lines.recycle().copyFrom(s3) : i3.lines.push(s3.clone()) : i3.lines.splice(n2 + 1, 0, s3.clone()), e4 ? this.isUserScrolling && (i3.ydisp = Math.max(i3.ydisp - 1, 0)) : (i3.ybase++, this.isUserScrolling || i3.ydisp++);
            } else {
              const e4 = n2 - r2 + 1;
              i3.lines.shiftElements(r2 + 1, e4 - 1, -1), i3.lines.set(n2, s3.clone());
            }
            this.isUserScrolling || (i3.ydisp = i3.ybase), this._onScroll.fire(i3.ydisp);
          }
          scrollLines(e3, t3, i3) {
            const s3 = this.buffer;
            if (e3 < 0) {
              if (0 === s3.ydisp) return;
              this.isUserScrolling = true;
            } else e3 + s3.ydisp >= s3.ybase && (this.isUserScrolling = false);
            const r2 = s3.ydisp;
            s3.ydisp = Math.max(Math.min(s3.ydisp + e3, s3.ybase), 0), r2 !== s3.ydisp && (t3 || this._onScroll.fire(s3.ydisp));
          }
        };
        t2.BufferService = c = s2([r(0, h.IOptionsService)], c);
      }, 7994: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CharsetService = void 0, t2.CharsetService = class {
          constructor() {
            this.glevel = 0, this._charsets = [];
          }
          reset() {
            this.charset = void 0, this._charsets = [], this.glevel = 0;
          }
          setgLevel(e3) {
            this.glevel = e3, this.charset = this._charsets[e3];
          }
          setgCharset(e3, t3) {
            this._charsets[e3] = t3, this.glevel === e3 && (this.charset = t3);
          }
        };
      }, 1753: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CoreMouseService = void 0;
        const n = i2(2585), o = i2(8460), a = i2(844), h = { NONE: { events: 0, restrict: () => false }, X10: { events: 1, restrict: (e3) => 4 !== e3.button && 1 === e3.action && (e3.ctrl = false, e3.alt = false, e3.shift = false, true) }, VT200: { events: 19, restrict: (e3) => 32 !== e3.action }, DRAG: { events: 23, restrict: (e3) => 32 !== e3.action || 3 !== e3.button }, ANY: { events: 31, restrict: (e3) => true } };
        function c(e3, t3) {
          let i3 = (e3.ctrl ? 16 : 0) | (e3.shift ? 4 : 0) | (e3.alt ? 8 : 0);
          return 4 === e3.button ? (i3 |= 64, i3 |= e3.action) : (i3 |= 3 & e3.button, 4 & e3.button && (i3 |= 64), 8 & e3.button && (i3 |= 128), 32 === e3.action ? i3 |= 32 : 0 !== e3.action || t3 || (i3 |= 3)), i3;
        }
        const l = String.fromCharCode, d = { DEFAULT: (e3) => {
          const t3 = [c(e3, false) + 32, e3.col + 32, e3.row + 32];
          return t3[0] > 255 || t3[1] > 255 || t3[2] > 255 ? "" : `\x1B[M${l(t3[0])}${l(t3[1])}${l(t3[2])}`;
        }, SGR: (e3) => {
          const t3 = 0 === e3.action && 4 !== e3.button ? "m" : "M";
          return `\x1B[<${c(e3, true)};${e3.col};${e3.row}${t3}`;
        }, SGR_PIXELS: (e3) => {
          const t3 = 0 === e3.action && 4 !== e3.button ? "m" : "M";
          return `\x1B[<${c(e3, true)};${e3.x};${e3.y}${t3}`;
        } };
        let _ = t2.CoreMouseService = class extends a.Disposable {
          constructor(e3, t3) {
            super(), this._bufferService = e3, this._coreService = t3, this._protocols = {}, this._encodings = {}, this._activeProtocol = "", this._activeEncoding = "", this._lastEvent = null, this._onProtocolChange = this.register(new o.EventEmitter()), this.onProtocolChange = this._onProtocolChange.event;
            for (const e4 of Object.keys(h)) this.addProtocol(e4, h[e4]);
            for (const e4 of Object.keys(d)) this.addEncoding(e4, d[e4]);
            this.reset();
          }
          addProtocol(e3, t3) {
            this._protocols[e3] = t3;
          }
          addEncoding(e3, t3) {
            this._encodings[e3] = t3;
          }
          get activeProtocol() {
            return this._activeProtocol;
          }
          get areMouseEventsActive() {
            return 0 !== this._protocols[this._activeProtocol].events;
          }
          set activeProtocol(e3) {
            if (!this._protocols[e3]) throw new Error(`unknown protocol "${e3}"`);
            this._activeProtocol = e3, this._onProtocolChange.fire(this._protocols[e3].events);
          }
          get activeEncoding() {
            return this._activeEncoding;
          }
          set activeEncoding(e3) {
            if (!this._encodings[e3]) throw new Error(`unknown encoding "${e3}"`);
            this._activeEncoding = e3;
          }
          reset() {
            this.activeProtocol = "NONE", this.activeEncoding = "DEFAULT", this._lastEvent = null;
          }
          triggerMouseEvent(e3) {
            if (e3.col < 0 || e3.col >= this._bufferService.cols || e3.row < 0 || e3.row >= this._bufferService.rows) return false;
            if (4 === e3.button && 32 === e3.action) return false;
            if (3 === e3.button && 32 !== e3.action) return false;
            if (4 !== e3.button && (2 === e3.action || 3 === e3.action)) return false;
            if (e3.col++, e3.row++, 32 === e3.action && this._lastEvent && this._equalEvents(this._lastEvent, e3, "SGR_PIXELS" === this._activeEncoding)) return false;
            if (!this._protocols[this._activeProtocol].restrict(e3)) return false;
            const t3 = this._encodings[this._activeEncoding](e3);
            return t3 && ("DEFAULT" === this._activeEncoding ? this._coreService.triggerBinaryEvent(t3) : this._coreService.triggerDataEvent(t3, true)), this._lastEvent = e3, true;
          }
          explainEvents(e3) {
            return { down: !!(1 & e3), up: !!(2 & e3), drag: !!(4 & e3), move: !!(8 & e3), wheel: !!(16 & e3) };
          }
          _equalEvents(e3, t3, i3) {
            if (i3) {
              if (e3.x !== t3.x) return false;
              if (e3.y !== t3.y) return false;
            } else {
              if (e3.col !== t3.col) return false;
              if (e3.row !== t3.row) return false;
            }
            return e3.button === t3.button && e3.action === t3.action && e3.ctrl === t3.ctrl && e3.alt === t3.alt && e3.shift === t3.shift;
          }
        };
        t2.CoreMouseService = _ = s2([r(0, n.IBufferService), r(1, n.ICoreService)], _);
      }, 6975: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.CoreService = void 0;
        const n = i2(1439), o = i2(8460), a = i2(844), h = i2(2585), c = Object.freeze({ insertMode: false }), l = Object.freeze({ applicationCursorKeys: false, applicationKeypad: false, bracketedPasteMode: false, origin: false, reverseWraparound: false, sendFocus: false, wraparound: true });
        let d = t2.CoreService = class extends a.Disposable {
          constructor(e3, t3, i3) {
            super(), this._bufferService = e3, this._logService = t3, this._optionsService = i3, this.isCursorInitialized = false, this.isCursorHidden = false, this._onData = this.register(new o.EventEmitter()), this.onData = this._onData.event, this._onUserInput = this.register(new o.EventEmitter()), this.onUserInput = this._onUserInput.event, this._onBinary = this.register(new o.EventEmitter()), this.onBinary = this._onBinary.event, this._onRequestScrollToBottom = this.register(new o.EventEmitter()), this.onRequestScrollToBottom = this._onRequestScrollToBottom.event, this.modes = (0, n.clone)(c), this.decPrivateModes = (0, n.clone)(l);
          }
          reset() {
            this.modes = (0, n.clone)(c), this.decPrivateModes = (0, n.clone)(l);
          }
          triggerDataEvent(e3, t3 = false) {
            if (this._optionsService.rawOptions.disableStdin) return;
            const i3 = this._bufferService.buffer;
            t3 && this._optionsService.rawOptions.scrollOnUserInput && i3.ybase !== i3.ydisp && this._onRequestScrollToBottom.fire(), t3 && this._onUserInput.fire(), this._logService.debug(`sending data "${e3}"`, (() => e3.split("").map(((e4) => e4.charCodeAt(0))))), this._onData.fire(e3);
          }
          triggerBinaryEvent(e3) {
            this._optionsService.rawOptions.disableStdin || (this._logService.debug(`sending binary "${e3}"`, (() => e3.split("").map(((e4) => e4.charCodeAt(0))))), this._onBinary.fire(e3));
          }
        };
        t2.CoreService = d = s2([r(0, h.IBufferService), r(1, h.ILogService), r(2, h.IOptionsService)], d);
      }, 9074: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.DecorationService = void 0;
        const s2 = i2(8055), r = i2(8460), n = i2(844), o = i2(6106);
        let a = 0, h = 0;
        class c extends n.Disposable {
          get decorations() {
            return this._decorations.values();
          }
          constructor() {
            super(), this._decorations = new o.SortedList(((e3) => e3?.marker.line)), this._onDecorationRegistered = this.register(new r.EventEmitter()), this.onDecorationRegistered = this._onDecorationRegistered.event, this._onDecorationRemoved = this.register(new r.EventEmitter()), this.onDecorationRemoved = this._onDecorationRemoved.event, this.register((0, n.toDisposable)((() => this.reset())));
          }
          registerDecoration(e3) {
            if (e3.marker.isDisposed) return;
            const t3 = new l(e3);
            if (t3) {
              const e4 = t3.marker.onDispose((() => t3.dispose()));
              t3.onDispose((() => {
                t3 && (this._decorations.delete(t3) && this._onDecorationRemoved.fire(t3), e4.dispose());
              })), this._decorations.insert(t3), this._onDecorationRegistered.fire(t3);
            }
            return t3;
          }
          reset() {
            for (const e3 of this._decorations.values()) e3.dispose();
            this._decorations.clear();
          }
          *getDecorationsAtCell(e3, t3, i3) {
            let s3 = 0, r2 = 0;
            for (const n2 of this._decorations.getKeyIterator(t3)) s3 = n2.options.x ?? 0, r2 = s3 + (n2.options.width ?? 1), e3 >= s3 && e3 < r2 && (!i3 || (n2.options.layer ?? "bottom") === i3) && (yield n2);
          }
          forEachDecorationAtCell(e3, t3, i3, s3) {
            this._decorations.forEachByKey(t3, ((t4) => {
              a = t4.options.x ?? 0, h = a + (t4.options.width ?? 1), e3 >= a && e3 < h && (!i3 || (t4.options.layer ?? "bottom") === i3) && s3(t4);
            }));
          }
        }
        t2.DecorationService = c;
        class l extends n.Disposable {
          get isDisposed() {
            return this._isDisposed;
          }
          get backgroundColorRGB() {
            return null === this._cachedBg && (this.options.backgroundColor ? this._cachedBg = s2.css.toColor(this.options.backgroundColor) : this._cachedBg = void 0), this._cachedBg;
          }
          get foregroundColorRGB() {
            return null === this._cachedFg && (this.options.foregroundColor ? this._cachedFg = s2.css.toColor(this.options.foregroundColor) : this._cachedFg = void 0), this._cachedFg;
          }
          constructor(e3) {
            super(), this.options = e3, this.onRenderEmitter = this.register(new r.EventEmitter()), this.onRender = this.onRenderEmitter.event, this._onDispose = this.register(new r.EventEmitter()), this.onDispose = this._onDispose.event, this._cachedBg = null, this._cachedFg = null, this.marker = e3.marker, this.options.overviewRulerOptions && !this.options.overviewRulerOptions.position && (this.options.overviewRulerOptions.position = "full");
          }
          dispose() {
            this._onDispose.fire(), super.dispose();
          }
        }
      }, 4348: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.InstantiationService = t2.ServiceCollection = void 0;
        const s2 = i2(2585), r = i2(8343);
        class n {
          constructor(...e3) {
            this._entries = /* @__PURE__ */ new Map();
            for (const [t3, i3] of e3) this.set(t3, i3);
          }
          set(e3, t3) {
            const i3 = this._entries.get(e3);
            return this._entries.set(e3, t3), i3;
          }
          forEach(e3) {
            for (const [t3, i3] of this._entries.entries()) e3(t3, i3);
          }
          has(e3) {
            return this._entries.has(e3);
          }
          get(e3) {
            return this._entries.get(e3);
          }
        }
        t2.ServiceCollection = n, t2.InstantiationService = class {
          constructor() {
            this._services = new n(), this._services.set(s2.IInstantiationService, this);
          }
          setService(e3, t3) {
            this._services.set(e3, t3);
          }
          getService(e3) {
            return this._services.get(e3);
          }
          createInstance(e3, ...t3) {
            const i3 = (0, r.getServiceDependencies)(e3).sort(((e4, t4) => e4.index - t4.index)), s3 = [];
            for (const t4 of i3) {
              const i4 = this._services.get(t4.id);
              if (!i4) throw new Error(`[createInstance] ${e3.name} depends on UNKNOWN service ${t4.id}.`);
              s3.push(i4);
            }
            const n2 = i3.length > 0 ? i3[0].index : t3.length;
            if (t3.length !== n2) throw new Error(`[createInstance] First service dependency of ${e3.name} at position ${n2 + 1} conflicts with ${t3.length} static arguments`);
            return new e3(...[...t3, ...s3]);
          }
        };
      }, 7866: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a2 = e3.length - 1; a2 >= 0; a2--) (r2 = e3[a2]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.traceCall = t2.setTraceLogger = t2.LogService = void 0;
        const n = i2(844), o = i2(2585), a = { trace: o.LogLevelEnum.TRACE, debug: o.LogLevelEnum.DEBUG, info: o.LogLevelEnum.INFO, warn: o.LogLevelEnum.WARN, error: o.LogLevelEnum.ERROR, off: o.LogLevelEnum.OFF };
        let h, c = t2.LogService = class extends n.Disposable {
          get logLevel() {
            return this._logLevel;
          }
          constructor(e3) {
            super(), this._optionsService = e3, this._logLevel = o.LogLevelEnum.OFF, this._updateLogLevel(), this.register(this._optionsService.onSpecificOptionChange("logLevel", (() => this._updateLogLevel()))), h = this;
          }
          _updateLogLevel() {
            this._logLevel = a[this._optionsService.rawOptions.logLevel];
          }
          _evalLazyOptionalParams(e3) {
            for (let t3 = 0; t3 < e3.length; t3++) "function" == typeof e3[t3] && (e3[t3] = e3[t3]());
          }
          _log(e3, t3, i3) {
            this._evalLazyOptionalParams(i3), e3.call(console, (this._optionsService.options.logger ? "" : "xterm.js: ") + t3, ...i3);
          }
          trace(e3, ...t3) {
            this._logLevel <= o.LogLevelEnum.TRACE && this._log(this._optionsService.options.logger?.trace.bind(this._optionsService.options.logger) ?? console.log, e3, t3);
          }
          debug(e3, ...t3) {
            this._logLevel <= o.LogLevelEnum.DEBUG && this._log(this._optionsService.options.logger?.debug.bind(this._optionsService.options.logger) ?? console.log, e3, t3);
          }
          info(e3, ...t3) {
            this._logLevel <= o.LogLevelEnum.INFO && this._log(this._optionsService.options.logger?.info.bind(this._optionsService.options.logger) ?? console.info, e3, t3);
          }
          warn(e3, ...t3) {
            this._logLevel <= o.LogLevelEnum.WARN && this._log(this._optionsService.options.logger?.warn.bind(this._optionsService.options.logger) ?? console.warn, e3, t3);
          }
          error(e3, ...t3) {
            this._logLevel <= o.LogLevelEnum.ERROR && this._log(this._optionsService.options.logger?.error.bind(this._optionsService.options.logger) ?? console.error, e3, t3);
          }
        };
        t2.LogService = c = s2([r(0, o.IOptionsService)], c), t2.setTraceLogger = function(e3) {
          h = e3;
        }, t2.traceCall = function(e3, t3, i3) {
          if ("function" != typeof i3.value) throw new Error("not supported");
          const s3 = i3.value;
          i3.value = function(...e4) {
            if (h.logLevel !== o.LogLevelEnum.TRACE) return s3.apply(this, e4);
            h.trace(`GlyphRenderer#${s3.name}(${e4.map(((e5) => JSON.stringify(e5))).join(", ")})`);
            const t4 = s3.apply(this, e4);
            return h.trace(`GlyphRenderer#${s3.name} return`, t4), t4;
          };
        };
      }, 7302: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.OptionsService = t2.DEFAULT_OPTIONS = void 0;
        const s2 = i2(8460), r = i2(844), n = i2(6114);
        t2.DEFAULT_OPTIONS = { cols: 80, rows: 24, cursorBlink: false, cursorStyle: "block", cursorWidth: 1, cursorInactiveStyle: "outline", customGlyphs: true, drawBoldTextInBrightColors: true, documentOverride: null, fastScrollModifier: "alt", fastScrollSensitivity: 5, fontFamily: "courier-new, courier, monospace", fontSize: 15, fontWeight: "normal", fontWeightBold: "bold", ignoreBracketedPasteMode: false, lineHeight: 1, letterSpacing: 0, linkHandler: null, logLevel: "info", logger: null, scrollback: 1e3, scrollOnUserInput: true, scrollSensitivity: 1, screenReaderMode: false, smoothScrollDuration: 0, macOptionIsMeta: false, macOptionClickForcesSelection: false, minimumContrastRatio: 1, disableStdin: false, allowProposedApi: false, allowTransparency: false, tabStopWidth: 8, theme: {}, rescaleOverlappingGlyphs: false, rightClickSelectsWord: n.isMac, windowOptions: {}, windowsMode: false, windowsPty: {}, wordSeparator: " ()[]{}',\"`", altClickMovesCursor: true, convertEol: false, termName: "xterm", cancelEvents: false, overviewRulerWidth: 0 };
        const o = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"];
        class a extends r.Disposable {
          constructor(e3) {
            super(), this._onOptionChange = this.register(new s2.EventEmitter()), this.onOptionChange = this._onOptionChange.event;
            const i3 = { ...t2.DEFAULT_OPTIONS };
            for (const t3 in e3) if (t3 in i3) try {
              const s3 = e3[t3];
              i3[t3] = this._sanitizeAndValidateOption(t3, s3);
            } catch (e4) {
              console.error(e4);
            }
            this.rawOptions = i3, this.options = { ...i3 }, this._setupOptions(), this.register((0, r.toDisposable)((() => {
              this.rawOptions.linkHandler = null, this.rawOptions.documentOverride = null;
            })));
          }
          onSpecificOptionChange(e3, t3) {
            return this.onOptionChange(((i3) => {
              i3 === e3 && t3(this.rawOptions[e3]);
            }));
          }
          onMultipleOptionChange(e3, t3) {
            return this.onOptionChange(((i3) => {
              -1 !== e3.indexOf(i3) && t3();
            }));
          }
          _setupOptions() {
            const e3 = (e4) => {
              if (!(e4 in t2.DEFAULT_OPTIONS)) throw new Error(`No option with key "${e4}"`);
              return this.rawOptions[e4];
            }, i3 = (e4, i4) => {
              if (!(e4 in t2.DEFAULT_OPTIONS)) throw new Error(`No option with key "${e4}"`);
              i4 = this._sanitizeAndValidateOption(e4, i4), this.rawOptions[e4] !== i4 && (this.rawOptions[e4] = i4, this._onOptionChange.fire(e4));
            };
            for (const t3 in this.rawOptions) {
              const s3 = { get: e3.bind(this, t3), set: i3.bind(this, t3) };
              Object.defineProperty(this.options, t3, s3);
            }
          }
          _sanitizeAndValidateOption(e3, i3) {
            switch (e3) {
              case "cursorStyle":
                if (i3 || (i3 = t2.DEFAULT_OPTIONS[e3]), !/* @__PURE__ */ (function(e4) {
                  return "block" === e4 || "underline" === e4 || "bar" === e4;
                })(i3)) throw new Error(`"${i3}" is not a valid value for ${e3}`);
                break;
              case "wordSeparator":
                i3 || (i3 = t2.DEFAULT_OPTIONS[e3]);
                break;
              case "fontWeight":
              case "fontWeightBold":
                if ("number" == typeof i3 && 1 <= i3 && i3 <= 1e3) break;
                i3 = o.includes(i3) ? i3 : t2.DEFAULT_OPTIONS[e3];
                break;
              case "cursorWidth":
                i3 = Math.floor(i3);
              case "lineHeight":
              case "tabStopWidth":
                if (i3 < 1) throw new Error(`${e3} cannot be less than 1, value: ${i3}`);
                break;
              case "minimumContrastRatio":
                i3 = Math.max(1, Math.min(21, Math.round(10 * i3) / 10));
                break;
              case "scrollback":
                if ((i3 = Math.min(i3, 4294967295)) < 0) throw new Error(`${e3} cannot be less than 0, value: ${i3}`);
                break;
              case "fastScrollSensitivity":
              case "scrollSensitivity":
                if (i3 <= 0) throw new Error(`${e3} cannot be less than or equal to 0, value: ${i3}`);
                break;
              case "rows":
              case "cols":
                if (!i3 && 0 !== i3) throw new Error(`${e3} must be numeric, value: ${i3}`);
                break;
              case "windowsPty":
                i3 = i3 ?? {};
            }
            return i3;
          }
        }
        t2.OptionsService = a;
      }, 2660: function(e2, t2, i2) {
        var s2 = this && this.__decorate || function(e3, t3, i3, s3) {
          var r2, n2 = arguments.length, o2 = n2 < 3 ? t3 : null === s3 ? s3 = Object.getOwnPropertyDescriptor(t3, i3) : s3;
          if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o2 = Reflect.decorate(e3, t3, i3, s3);
          else for (var a = e3.length - 1; a >= 0; a--) (r2 = e3[a]) && (o2 = (n2 < 3 ? r2(o2) : n2 > 3 ? r2(t3, i3, o2) : r2(t3, i3)) || o2);
          return n2 > 3 && o2 && Object.defineProperty(t3, i3, o2), o2;
        }, r = this && this.__param || function(e3, t3) {
          return function(i3, s3) {
            t3(i3, s3, e3);
          };
        };
        Object.defineProperty(t2, "__esModule", { value: true }), t2.OscLinkService = void 0;
        const n = i2(2585);
        let o = t2.OscLinkService = class {
          constructor(e3) {
            this._bufferService = e3, this._nextId = 1, this._entriesWithId = /* @__PURE__ */ new Map(), this._dataByLinkId = /* @__PURE__ */ new Map();
          }
          registerLink(e3) {
            const t3 = this._bufferService.buffer;
            if (void 0 === e3.id) {
              const i4 = t3.addMarker(t3.ybase + t3.y), s4 = { data: e3, id: this._nextId++, lines: [i4] };
              return i4.onDispose((() => this._removeMarkerFromLink(s4, i4))), this._dataByLinkId.set(s4.id, s4), s4.id;
            }
            const i3 = e3, s3 = this._getEntryIdKey(i3), r2 = this._entriesWithId.get(s3);
            if (r2) return this.addLineToLink(r2.id, t3.ybase + t3.y), r2.id;
            const n2 = t3.addMarker(t3.ybase + t3.y), o2 = { id: this._nextId++, key: this._getEntryIdKey(i3), data: i3, lines: [n2] };
            return n2.onDispose((() => this._removeMarkerFromLink(o2, n2))), this._entriesWithId.set(o2.key, o2), this._dataByLinkId.set(o2.id, o2), o2.id;
          }
          addLineToLink(e3, t3) {
            const i3 = this._dataByLinkId.get(e3);
            if (i3 && i3.lines.every(((e4) => e4.line !== t3))) {
              const e4 = this._bufferService.buffer.addMarker(t3);
              i3.lines.push(e4), e4.onDispose((() => this._removeMarkerFromLink(i3, e4)));
            }
          }
          getLinkData(e3) {
            return this._dataByLinkId.get(e3)?.data;
          }
          _getEntryIdKey(e3) {
            return `${e3.id};;${e3.uri}`;
          }
          _removeMarkerFromLink(e3, t3) {
            const i3 = e3.lines.indexOf(t3);
            -1 !== i3 && (e3.lines.splice(i3, 1), 0 === e3.lines.length && (void 0 !== e3.data.id && this._entriesWithId.delete(e3.key), this._dataByLinkId.delete(e3.id)));
          }
        };
        t2.OscLinkService = o = s2([r(0, n.IBufferService)], o);
      }, 8343: (e2, t2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.createDecorator = t2.getServiceDependencies = t2.serviceRegistry = void 0;
        const i2 = "di$target", s2 = "di$dependencies";
        t2.serviceRegistry = /* @__PURE__ */ new Map(), t2.getServiceDependencies = function(e3) {
          return e3[s2] || [];
        }, t2.createDecorator = function(e3) {
          if (t2.serviceRegistry.has(e3)) return t2.serviceRegistry.get(e3);
          const r = function(e4, t3, n) {
            if (3 !== arguments.length) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
            !(function(e5, t4, r2) {
              t4[i2] === t4 ? t4[s2].push({ id: e5, index: r2 }) : (t4[s2] = [{ id: e5, index: r2 }], t4[i2] = t4);
            })(r, e4, n);
          };
          return r.toString = () => e3, t2.serviceRegistry.set(e3, r), r;
        };
      }, 2585: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.IDecorationService = t2.IUnicodeService = t2.IOscLinkService = t2.IOptionsService = t2.ILogService = t2.LogLevelEnum = t2.IInstantiationService = t2.ICharsetService = t2.ICoreService = t2.ICoreMouseService = t2.IBufferService = void 0;
        const s2 = i2(8343);
        var r;
        t2.IBufferService = (0, s2.createDecorator)("BufferService"), t2.ICoreMouseService = (0, s2.createDecorator)("CoreMouseService"), t2.ICoreService = (0, s2.createDecorator)("CoreService"), t2.ICharsetService = (0, s2.createDecorator)("CharsetService"), t2.IInstantiationService = (0, s2.createDecorator)("InstantiationService"), (function(e3) {
          e3[e3.TRACE = 0] = "TRACE", e3[e3.DEBUG = 1] = "DEBUG", e3[e3.INFO = 2] = "INFO", e3[e3.WARN = 3] = "WARN", e3[e3.ERROR = 4] = "ERROR", e3[e3.OFF = 5] = "OFF";
        })(r || (t2.LogLevelEnum = r = {})), t2.ILogService = (0, s2.createDecorator)("LogService"), t2.IOptionsService = (0, s2.createDecorator)("OptionsService"), t2.IOscLinkService = (0, s2.createDecorator)("OscLinkService"), t2.IUnicodeService = (0, s2.createDecorator)("UnicodeService"), t2.IDecorationService = (0, s2.createDecorator)("DecorationService");
      }, 1480: (e2, t2, i2) => {
        Object.defineProperty(t2, "__esModule", { value: true }), t2.UnicodeService = void 0;
        const s2 = i2(8460), r = i2(225);
        class n {
          static extractShouldJoin(e3) {
            return 0 != (1 & e3);
          }
          static extractWidth(e3) {
            return e3 >> 1 & 3;
          }
          static extractCharKind(e3) {
            return e3 >> 3;
          }
          static createPropertyValue(e3, t3, i3 = false) {
            return (16777215 & e3) << 3 | (3 & t3) << 1 | (i3 ? 1 : 0);
          }
          constructor() {
            this._providers = /* @__PURE__ */ Object.create(null), this._active = "", this._onChange = new s2.EventEmitter(), this.onChange = this._onChange.event;
            const e3 = new r.UnicodeV6();
            this.register(e3), this._active = e3.version, this._activeProvider = e3;
          }
          dispose() {
            this._onChange.dispose();
          }
          get versions() {
            return Object.keys(this._providers);
          }
          get activeVersion() {
            return this._active;
          }
          set activeVersion(e3) {
            if (!this._providers[e3]) throw new Error(`unknown Unicode version "${e3}"`);
            this._active = e3, this._activeProvider = this._providers[e3], this._onChange.fire(e3);
          }
          register(e3) {
            this._providers[e3.version] = e3;
          }
          wcwidth(e3) {
            return this._activeProvider.wcwidth(e3);
          }
          getStringCellWidth(e3) {
            let t3 = 0, i3 = 0;
            const s3 = e3.length;
            for (let r2 = 0; r2 < s3; ++r2) {
              let o = e3.charCodeAt(r2);
              if (55296 <= o && o <= 56319) {
                if (++r2 >= s3) return t3 + this.wcwidth(o);
                const i4 = e3.charCodeAt(r2);
                56320 <= i4 && i4 <= 57343 ? o = 1024 * (o - 55296) + i4 - 56320 + 65536 : t3 += this.wcwidth(i4);
              }
              const a = this.charProperties(o, i3);
              let h = n.extractWidth(a);
              n.extractShouldJoin(a) && (h -= n.extractWidth(i3)), t3 += h, i3 = a;
            }
            return t3;
          }
          charProperties(e3, t3) {
            return this._activeProvider.charProperties(e3, t3);
          }
        }
        t2.UnicodeService = n;
      } }, t = {};
      function i(s2) {
        var r = t[s2];
        if (void 0 !== r) return r.exports;
        var n = t[s2] = { exports: {} };
        return e[s2].call(n.exports, n, n.exports, i), n.exports;
      }
      var s = {};
      return (() => {
        var e2 = s;
        Object.defineProperty(e2, "__esModule", { value: true }), e2.Terminal = void 0;
        const t2 = i(9042), r = i(3236), n = i(844), o = i(5741), a = i(8285), h = i(7975), c = i(7090), l = ["cols", "rows"];
        class d extends n.Disposable {
          constructor(e3) {
            super(), this._core = this.register(new r.Terminal(e3)), this._addonManager = this.register(new o.AddonManager()), this._publicOptions = { ...this._core.options };
            const t3 = (e4) => this._core.options[e4], i2 = (e4, t4) => {
              this._checkReadonlyOptions(e4), this._core.options[e4] = t4;
            };
            for (const e4 in this._core.options) {
              const s2 = { get: t3.bind(this, e4), set: i2.bind(this, e4) };
              Object.defineProperty(this._publicOptions, e4, s2);
            }
          }
          _checkReadonlyOptions(e3) {
            if (l.includes(e3)) throw new Error(`Option "${e3}" can only be set in the constructor`);
          }
          _checkProposedApi() {
            if (!this._core.optionsService.rawOptions.allowProposedApi) throw new Error("You must set the allowProposedApi option to true to use proposed API");
          }
          get onBell() {
            return this._core.onBell;
          }
          get onBinary() {
            return this._core.onBinary;
          }
          get onCursorMove() {
            return this._core.onCursorMove;
          }
          get onData() {
            return this._core.onData;
          }
          get onKey() {
            return this._core.onKey;
          }
          get onLineFeed() {
            return this._core.onLineFeed;
          }
          get onRender() {
            return this._core.onRender;
          }
          get onResize() {
            return this._core.onResize;
          }
          get onScroll() {
            return this._core.onScroll;
          }
          get onSelectionChange() {
            return this._core.onSelectionChange;
          }
          get onTitleChange() {
            return this._core.onTitleChange;
          }
          get onWriteParsed() {
            return this._core.onWriteParsed;
          }
          get element() {
            return this._core.element;
          }
          get parser() {
            return this._parser || (this._parser = new h.ParserApi(this._core)), this._parser;
          }
          get unicode() {
            return this._checkProposedApi(), new c.UnicodeApi(this._core);
          }
          get textarea() {
            return this._core.textarea;
          }
          get rows() {
            return this._core.rows;
          }
          get cols() {
            return this._core.cols;
          }
          get buffer() {
            return this._buffer || (this._buffer = this.register(new a.BufferNamespaceApi(this._core))), this._buffer;
          }
          get markers() {
            return this._checkProposedApi(), this._core.markers;
          }
          get modes() {
            const e3 = this._core.coreService.decPrivateModes;
            let t3 = "none";
            switch (this._core.coreMouseService.activeProtocol) {
              case "X10":
                t3 = "x10";
                break;
              case "VT200":
                t3 = "vt200";
                break;
              case "DRAG":
                t3 = "drag";
                break;
              case "ANY":
                t3 = "any";
            }
            return { applicationCursorKeysMode: e3.applicationCursorKeys, applicationKeypadMode: e3.applicationKeypad, bracketedPasteMode: e3.bracketedPasteMode, insertMode: this._core.coreService.modes.insertMode, mouseTrackingMode: t3, originMode: e3.origin, reverseWraparoundMode: e3.reverseWraparound, sendFocusMode: e3.sendFocus, wraparoundMode: e3.wraparound };
          }
          get options() {
            return this._publicOptions;
          }
          set options(e3) {
            for (const t3 in e3) this._publicOptions[t3] = e3[t3];
          }
          blur() {
            this._core.blur();
          }
          focus() {
            this._core.focus();
          }
          input(e3, t3 = true) {
            this._core.input(e3, t3);
          }
          resize(e3, t3) {
            this._verifyIntegers(e3, t3), this._core.resize(e3, t3);
          }
          open(e3) {
            this._core.open(e3);
          }
          attachCustomKeyEventHandler(e3) {
            this._core.attachCustomKeyEventHandler(e3);
          }
          attachCustomWheelEventHandler(e3) {
            this._core.attachCustomWheelEventHandler(e3);
          }
          registerLinkProvider(e3) {
            return this._core.registerLinkProvider(e3);
          }
          registerCharacterJoiner(e3) {
            return this._checkProposedApi(), this._core.registerCharacterJoiner(e3);
          }
          deregisterCharacterJoiner(e3) {
            this._checkProposedApi(), this._core.deregisterCharacterJoiner(e3);
          }
          registerMarker(e3 = 0) {
            return this._verifyIntegers(e3), this._core.registerMarker(e3);
          }
          registerDecoration(e3) {
            return this._checkProposedApi(), this._verifyPositiveIntegers(e3.x ?? 0, e3.width ?? 0, e3.height ?? 0), this._core.registerDecoration(e3);
          }
          hasSelection() {
            return this._core.hasSelection();
          }
          select(e3, t3, i2) {
            this._verifyIntegers(e3, t3, i2), this._core.select(e3, t3, i2);
          }
          getSelection() {
            return this._core.getSelection();
          }
          getSelectionPosition() {
            return this._core.getSelectionPosition();
          }
          clearSelection() {
            this._core.clearSelection();
          }
          selectAll() {
            this._core.selectAll();
          }
          selectLines(e3, t3) {
            this._verifyIntegers(e3, t3), this._core.selectLines(e3, t3);
          }
          dispose() {
            super.dispose();
          }
          scrollLines(e3) {
            this._verifyIntegers(e3), this._core.scrollLines(e3);
          }
          scrollPages(e3) {
            this._verifyIntegers(e3), this._core.scrollPages(e3);
          }
          scrollToTop() {
            this._core.scrollToTop();
          }
          scrollToBottom() {
            this._core.scrollToBottom();
          }
          scrollToLine(e3) {
            this._verifyIntegers(e3), this._core.scrollToLine(e3);
          }
          clear() {
            this._core.clear();
          }
          write(e3, t3) {
            this._core.write(e3, t3);
          }
          writeln(e3, t3) {
            this._core.write(e3), this._core.write("\r\n", t3);
          }
          paste(e3) {
            this._core.paste(e3);
          }
          refresh(e3, t3) {
            this._verifyIntegers(e3, t3), this._core.refresh(e3, t3);
          }
          reset() {
            this._core.reset();
          }
          clearTextureAtlas() {
            this._core.clearTextureAtlas();
          }
          loadAddon(e3) {
            this._addonManager.loadAddon(this, e3);
          }
          static get strings() {
            return t2;
          }
          _verifyIntegers(...e3) {
            for (const t3 of e3) if (t3 === 1 / 0 || isNaN(t3) || t3 % 1 != 0) throw new Error("This API only accepts integers");
          }
          _verifyPositiveIntegers(...e3) {
            for (const t3 of e3) if (t3 && (t3 === 1 / 0 || isNaN(t3) || t3 % 1 != 0 || t3 < 0)) throw new Error("This API only accepts positive integers");
          }
        }
        e2.Terminal = d;
      })(), s;
    })()));
  }
});

// node_modules/@xterm/addon-fit/lib/addon-fit.js
var require_addon_fit = __commonJS({
  "node_modules/@xterm/addon-fit/lib/addon-fit.js"(exports, module2) {
    !(function(e, t) {
      "object" == typeof exports && "object" == typeof module2 ? module2.exports = t() : "function" == typeof define && define.amd ? define([], t) : "object" == typeof exports ? exports.FitAddon = t() : e.FitAddon = t();
    })(self, (() => (() => {
      "use strict";
      var e = {};
      return (() => {
        var t = e;
        Object.defineProperty(t, "__esModule", { value: true }), t.FitAddon = void 0, t.FitAddon = class {
          activate(e2) {
            this._terminal = e2;
          }
          dispose() {
          }
          fit() {
            const e2 = this.proposeDimensions();
            if (!e2 || !this._terminal || isNaN(e2.cols) || isNaN(e2.rows)) return;
            const t2 = this._terminal._core;
            this._terminal.rows === e2.rows && this._terminal.cols === e2.cols || (t2._renderService.clear(), this._terminal.resize(e2.cols, e2.rows));
          }
          proposeDimensions() {
            if (!this._terminal) return;
            if (!this._terminal.element || !this._terminal.element.parentElement) return;
            const e2 = this._terminal._core, t2 = e2._renderService.dimensions;
            if (0 === t2.css.cell.width || 0 === t2.css.cell.height) return;
            const r = 0 === this._terminal.options.scrollback ? 0 : e2.viewport.scrollBarWidth, i = window.getComputedStyle(this._terminal.element.parentElement), o = parseInt(i.getPropertyValue("height")), s = Math.max(0, parseInt(i.getPropertyValue("width"))), n = window.getComputedStyle(this._terminal.element), l = o - (parseInt(n.getPropertyValue("padding-top")) + parseInt(n.getPropertyValue("padding-bottom"))), a = s - (parseInt(n.getPropertyValue("padding-right")) + parseInt(n.getPropertyValue("padding-left"))) - r;
            return { cols: Math.max(2, Math.floor(a / t2.css.cell.width)), rows: Math.max(1, Math.floor(l / t2.css.cell.height)) };
          }
        };
      })(), e;
    })()));
  }
});

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  NS: () => NS,
  PANEL_ID: () => PANEL_ID,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// node_modules/@xterm/xterm/css/xterm.css
var xterm_default = `/**
 * Copyright (c) 2014 The xterm.js authors. All rights reserved.
 * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)
 * https://github.com/chjj/term.js
 * @license MIT
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 *
 * Originally forked from (with the author's permission):
 *   Fabrice Bellard's javascript vt100 for jslinux:
 *   http://bellard.org/jslinux/
 *   Copyright (c) 2011 Fabrice Bellard
 *   The original design remains. The terminal itself
 *   has been extended to include xterm CSI codes, among
 *   other features.
 */

/**
 *  Default styles for xterm.js
 */

.xterm {
    cursor: text;
    position: relative;
    user-select: none;
    -ms-user-select: none;
    -webkit-user-select: none;
}

.xterm.focus,
.xterm:focus {
    outline: none;
}

.xterm .xterm-helpers {
    position: absolute;
    top: 0;
    /**
     * The z-index of the helpers must be higher than the canvases in order for
     * IMEs to appear on top.
     */
    z-index: 5;
}

.xterm .xterm-helper-textarea {
    padding: 0;
    border: 0;
    margin: 0;
    /* Move textarea out of the screen to the far left, so that the cursor is not visible */
    position: absolute;
    opacity: 0;
    left: -9999em;
    top: 0;
    width: 0;
    height: 0;
    z-index: -5;
    /** Prevent wrapping so the IME appears against the textarea at the correct position */
    white-space: nowrap;
    overflow: hidden;
    resize: none;
}

.xterm .composition-view {
    /* TODO: Composition position got messed up somewhere */
    background: #000;
    color: #FFF;
    display: none;
    position: absolute;
    white-space: nowrap;
    z-index: 1;
}

.xterm .composition-view.active {
    display: block;
}

.xterm .xterm-viewport {
    /* On OS X this is required in order for the scroll bar to appear fully opaque */
    background-color: #000;
    overflow-y: scroll;
    cursor: default;
    position: absolute;
    right: 0;
    left: 0;
    top: 0;
    bottom: 0;
}

.xterm .xterm-screen {
    position: relative;
}

.xterm .xterm-screen canvas {
    position: absolute;
    left: 0;
    top: 0;
}

.xterm .xterm-scroll-area {
    visibility: hidden;
}

.xterm-char-measure-element {
    display: inline-block;
    visibility: hidden;
    position: absolute;
    top: 0;
    left: -9999em;
    line-height: normal;
}

.xterm.enable-mouse-events {
    /* When mouse events are enabled (eg. tmux), revert to the standard pointer cursor */
    cursor: default;
}

.xterm.xterm-cursor-pointer,
.xterm .xterm-cursor-pointer {
    cursor: pointer;
}

.xterm.column-select.focus {
    /* Column selection mode */
    cursor: crosshair;
}

.xterm .xterm-accessibility:not(.debug),
.xterm .xterm-message {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    right: 0;
    z-index: 10;
    color: transparent;
    pointer-events: none;
}

.xterm .xterm-accessibility-tree:not(.debug) *::selection {
  color: transparent;
}

.xterm .xterm-accessibility-tree {
  user-select: text;
  white-space: pre;
}

.xterm .live-region {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
}

.xterm-dim {
    /* Dim should not apply to background, so the opacity of the foreground color is applied
     * explicitly in the generated class and reset to 1 here */
    opacity: 1 !important;
}

.xterm-underline-1 { text-decoration: underline; }
.xterm-underline-2 { text-decoration: double underline; }
.xterm-underline-3 { text-decoration: wavy underline; }
.xterm-underline-4 { text-decoration: dotted underline; }
.xterm-underline-5 { text-decoration: dashed underline; }

.xterm-overline {
    text-decoration: overline;
}

.xterm-overline.xterm-underline-1 { text-decoration: overline underline; }
.xterm-overline.xterm-underline-2 { text-decoration: overline double underline; }
.xterm-overline.xterm-underline-3 { text-decoration: overline wavy underline; }
.xterm-overline.xterm-underline-4 { text-decoration: overline dotted underline; }
.xterm-overline.xterm-underline-5 { text-decoration: overline dashed underline; }

.xterm-strikethrough {
    text-decoration: line-through;
}

.xterm-screen .xterm-decoration-container .xterm-decoration {
	z-index: 6;
	position: absolute;
}

.xterm-screen .xterm-decoration-container .xterm-decoration.xterm-decoration-top-layer {
	z-index: 7;
}

.xterm-decoration-overview-ruler {
    z-index: 8;
    position: absolute;
    top: 0;
    right: 0;
    pointer-events: none;
}

.xterm-decoration-top {
    z-index: 2;
    position: relative;
}
`;

// src/client/styles.ts
var SKYTERM_CSS = `
.skyterm-panel,
.skyterm-panel *,
.skyterm-settings,
.skyterm-settings * {
  box-sizing: border-box;
}

.skyterm-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px;
  line-height: 20px;
}

/* ============ \u6807\u9898\u680F ============ */
.skyterm-titlebar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  min-height: 34px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

/* ============ Claude \u9ED1\u76AE\u80A4\uFF08\u6696\u9ED1 + \u6A59\u8272\u5F3A\u8C03\uFF0C\u8986\u76D6 DSH token\uFF09 ============ */
.skyterm-panel[data-skin='claude-dark'] {
  --dsw-alias-bg-base: #1f1e1b;
  --dsw-alias-bg-layer-1: #24231f;
  --dsw-alias-bg-layer-2: #2b2925;
  --dsw-alias-bg-layer-3: #33312c;
  --dsw-alias-bg-module-platform: #2a2824;
  --dsw-alias-label-primary: #ece8df;
  --dsw-alias-label-secondary: #b9b3a7;
  --dsw-alias-label-tertiary: #8b8578;
  --dsw-alias-label-primary-inverted: #1f1e1b;
  --dsw-alias-label-on-color: #ffffff;
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.05);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.10);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.17);
  --dsw-alias-border-selected: #d97757;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.07);
  --dsw-alias-button-primary-fill: #d97757;
  --dsw-alias-button-primary-hover: #e58965;
  --dsw-alias-button-tool-bar-fill: rgba(255, 255, 255, 0.05);
  --dsw-alias-button-tool-bar-hover: rgba(255, 255, 255, 0.10);
  --dsw-alias-state-business-primary: #e08b5f;
  --dsw-alias-state-success-primary: #8fbf8a;
  --dsw-alias-state-error-primary: #e58a7d;
  --dsw-alias-state-warn-primary: #e0b15a;
  --dsw-alias-state-idle-primary: #6c675e;
  --dsw-alias-markdown-code-block: #181715;
  --dsw-alias-settings-card-fill: #24231f;
  --dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.09);
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.5);
  color-scheme: dark;
  background: #1f1e1b;
  color: #ece8df;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-titlebar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-menubar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-toolbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-pluginbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-tabs,
.skyterm-panel[data-skin='claude-dark'] .skyterm-workspace-row,
.skyterm-panel[data-skin='claude-dark'] .skyterm-workspace,
.skyterm-panel[data-skin='claude-dark'] .skyterm-quick,
.skyterm-panel[data-skin='claude-dark'] .skyterm-composer,
.skyterm-panel[data-skin='claude-dark'] .skyterm-statusbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-messagebar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-infobar {
  background: #1f1e1b;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-inputrow {
  background: #141312;
  border-color: rgba(255, 255, 255, 0.12);
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-inputrow:focus-within {
  border-color: #d97757;
  box-shadow: 0 0 0 3px rgba(217, 119, 87, 0.22);
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-tab[data-active='true'] {
  background: #24231f;
  border-color: rgba(255, 255, 255, 0.10);
  border-top-color: #d97757;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-pane-head { background: #24231f; }
.skyterm-panel[data-skin='claude-dark'] .skyterm-suggest { background: #24231f; }

/* ============ eTerm \u767D\u76AE\u80A4\uFF1A\u8F6F\u4EF6\u754C\u9762\u767D\u8272\uFF08\u56FA\u5B9A\u6D45\u8272\uFF0C\u4E0D\u968F DSH \u660E\u6697\u53D8\u5316\uFF09\uFF0C\u64CD\u4F5C\u533A\uFF08\u7EC8\u7AEF + \u6307\u4EE4\u8F93\u5165\uFF09\u9ED1\u8272 ============ */
.skyterm-panel[data-skin='eterm-light'] {
  --dsw-alias-bg-base: #ffffff;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-bg-layer-2: #f7f8fa;
  --dsw-alias-bg-layer-3: #eef1f5;
  --dsw-alias-bg-module-platform: #eef1f5;
  --dsw-alias-label-primary: #0f1115;
  --dsw-alias-label-secondary: #5b6472;
  --dsw-alias-label-tertiary: #8791a0;
  --dsw-alias-label-primary-inverted: #ffffff;
  --dsw-alias-label-on-color: #ffffff;
  --dsw-alias-border-l1: rgba(0, 0, 0, 0.04);
  --dsw-alias-border-l2: rgba(0, 0, 0, 0.10);
  --dsw-alias-border-l3: rgba(0, 0, 0, 0.14);
  --dsw-alias-border-selected: #6b7a90;
  --dsw-alias-interactive-bg-hover: rgba(38, 49, 72, 0.06);
  --dsw-alias-button-primary-fill: #111827;
  --dsw-alias-button-primary-hover: #1f2937;
  --dsw-alias-state-business-primary: #2563eb;
  --dsw-alias-state-success-primary: #16a34a;
  --dsw-alias-state-error-primary: #dc2626;
  --dsw-alias-state-warn-primary: #d97706;
  --dsw-alias-state-idle-primary: #9ca3af;
  --dsw-alias-settings-card-fill: #ffffff;
  --dsw-alias-settings-card-stroke: rgba(0, 0, 0, 0.10);
  color-scheme: light;
  background: #ffffff;
  color: #0f1115;
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-titlebar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-menubar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-toolbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-pluginbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-tabs,
.skyterm-panel[data-skin='eterm-light'] .skyterm-workspace-row,
.skyterm-panel[data-skin='eterm-light'] .skyterm-workspace,
.skyterm-panel[data-skin='eterm-light'] .skyterm-quick,
.skyterm-panel[data-skin='eterm-light'] .skyterm-statusbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-messagebar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-infobar { background: #ffffff; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow {
  background: #0a0a0a;
  border-color: rgba(255, 255, 255, 0.18);
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow:focus-within {
  border-color: #5b9bff;
  box-shadow: 0 0 0 3px rgba(91, 155, 255, 0.22);
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-commandinput { color: #f0f0f0; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-commandinput::placeholder { color: #9a9a9a; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-prompt { color: #7ee787; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary {
  background: #238636;
  color: #ffffff;
  border-color: transparent;
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary:hover:not(:disabled) { background: #2ea043; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary:disabled { background: #238636; }

.skyterm-brand { display: flex; align-items: center; gap: 8px; min-width: 0; flex: none; }

.skyterm-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex: none;
}

.skyterm-brand-name { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); white-space: nowrap; }

.skyterm-titletext {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.skyterm-spacer { flex: 1; }

/* ============ \u83DC\u5355\u680F ============ */
.skyterm-menubar {
  position: relative;
  z-index: 70;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding: 1px 6px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.skyterm-menu { position: relative; }

.skyterm-menubtn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 18px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
}
.skyterm-menubtn:hover,
.skyterm-menubtn[data-open='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-menubtn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: -1px; }

.skyterm-dropdown {
  position: absolute;
  top: calc(100% + 1px);
  left: 0;
  min-width: 236px;
  padding: 5px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.2);
  z-index: 90;
}

.skyterm-menuitem {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 18px;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
}
.skyterm-menuitem:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-menuitem:disabled { opacity: 0.4; cursor: default; }
.skyterm-menuitem[data-separator='true'] { margin-top: 8px; position: relative; }
.skyterm-menuitem[data-separator='true']::before {
  content: '';
  position: absolute;
  left: 6px; right: 6px; top: -5px;
  height: 1px;
  background: var(--dsw-alias-border-l2);
}
.skyterm-menu-sep { height: 1px; margin: 4px 6px; background: var(--dsw-alias-border-l2); }
.skyterm-menuitem-check { width: 14px; flex: none; font-size: 11px; color: var(--dsw-alias-label-primary); text-align: center; }
.skyterm-menuitem-label { flex: 1; }
.skyterm-menuitem-shortcut { margin-left: 20px; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 11px; color: var(--dsw-alias-label-tertiary); }

/* ============ \u5DE5\u5177\u680F ============ */
.skyterm-toolbar {
  position: relative;
  z-index: 60;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
  padding: 4px 8px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  overflow: visible;
}

.skyterm-toolbar-cell { position: relative; display: inline-flex; align-items: center; flex: none; }
.skyterm-toolbar-sep { width: 1px; height: 18px; margin: 0 5px; background: var(--dsw-alias-border-l2); }

.skyterm-iconbtn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.skyterm-iconbtn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-iconbtn:disabled { opacity: 0.36; cursor: not-allowed; }
.skyterm-iconbtn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: -1px; }
.skyterm-icon { display: block; flex: none; }
/* \u5DE5\u5177\u680F\u81EA\u5B9A\u4E49\u60AC\u505C\u63D0\u793A\uFF08\u4E0D\u4F9D\u8D56\u7CFB\u7EDF title\uFF09 */
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip::after {
  content: attr(data-tip);
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(-2px);
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
  padding: 4px 9px;
  border-radius: 6px;
  background: #1f1e1b;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.26);
  font-family: var(--dsw-font-family, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 16px;
  transition: opacity 0.1s ease, transform 0.1s ease;
}
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip:hover::after,
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}
.skyterm-toolbar-cell:last-child .skyterm-iconbtn.skyterm-has-tip::after { left: auto; right: 0; transform: translateY(-2px); }
.skyterm-toolbar-cell:last-child .skyterm-iconbtn.skyterm-has-tip:hover::after { transform: translateY(0); }

/* ============ \u63D2\u4EF6\u680F ============ */
.skyterm-pluginbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 12px;
  min-height: 28px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-pluginbar-label { font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.skyterm-pluginbtn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 11.5px;
  line-height: 18px;
  cursor: pointer;
}
.skyterm-pluginbtn:hover { background: var(--dsw-alias-interactive-bg-hover); }

/* ============ \u4F1A\u8BDD\u6807\u7B7E ============ */
.skyterm-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px 10px 0;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  overflow-x: auto;
}

.skyterm-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px 5px 10px;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  position: relative;
  top: 1px;
}
.skyterm-tab:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-tab[data-active='true'] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2);
  border-top: 2px solid var(--dsw-alias-state-business-primary);
  font-weight: 500;
}
.skyterm-tab-dot, .skyterm-pane-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); flex: none; display: inline-block; }
.skyterm-tab-dot[data-status='connected'], .skyterm-pane-dot[data-status='connected'] { background: var(--dsw-alias-state-success-primary); }
.skyterm-tab-dot[data-status='error'], .skyterm-pane-dot[data-status='error'] { background: var(--dsw-alias-state-error-primary); }
.skyterm-tab-dot[data-status='connecting'], .skyterm-tab-dot[data-status='reconnecting'], .skyterm-pane-dot[data-status='connecting'], .skyterm-pane-dot[data-status='reconnecting'] { background: var(--dsw-alias-state-warn-primary); }
.skyterm-tab-close {
  border: none; background: transparent; color: var(--dsw-alias-label-tertiary);
  font-size: 14px; line-height: 14px; padding: 0 2px; border-radius: 4px; cursor: pointer;
}
.skyterm-tab-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-tab-add {
  border: none; background: transparent; color: var(--dsw-alias-label-secondary);
  font-size: 15px; line-height: 18px; padding: 3px 8px; border-radius: 6px; cursor: pointer; flex: none;
}
.skyterm-tab-add:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }

/* ============ \u5DE5\u4F5C\u533A ============ */
.skyterm-workspace-row { flex: 1; min-height: 0; display: flex; background: var(--dsw-alias-bg-base); }

.skyterm-workspace {
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 12px 6px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.skyterm-workspace[data-layout='tile'] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  grid-auto-rows: 1fr;
  gap: 8px;
}

.skyterm-workspace[data-layout='cascade'] { display: block; padding: 0; }
.skyterm-workspace[data-layout='cascade'] .skyterm-pane {
  position: absolute;
  flex: none;
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
  background: var(--dsw-alias-bg-base);
}
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-floating .skyterm-pane-head {
  cursor: grab;
  user-select: none;
  background: var(--dsw-alias-bg-layer-1);
}
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-floating .skyterm-pane-head:active { cursor: grabbing; }

.skyterm-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.skyterm-workspace[data-layout='tile'] .skyterm-pane-active,
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-active {
  border-color: var(--dsw-alias-state-business-primary);
}

.skyterm-pane-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  font-size: 11.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  flex: none;
}
.skyterm-pane-title { font-weight: 500; color: var(--dsw-alias-label-primary); }
.skyterm-pane-status { flex: 1; text-align: right; color: var(--dsw-alias-label-tertiary); }
.skyterm-pane-close {
  border: none; background: transparent; color: var(--dsw-alias-label-tertiary);
  font-size: 14px; line-height: 14px; padding: 0 3px; border-radius: 4px; cursor: pointer;
}
.skyterm-pane-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }

.skyterm-canvas-wrap {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  padding: 8px 6px 6px 10px;
  background: var(--skyterm-term-bg, #f6f8fa);
}
.skyterm-canvas { flex: 1; min-width: 0; min-height: 0; }
.skyterm-canvas .xterm { height: 100%; }
.skyterm-canvas .xterm-viewport { background: transparent !important; }

.skyterm-place-banner {
  position: absolute;
  left: 50%;
  top: 14px;
  transform: translateX(-50%);
  z-index: 50;
  padding: 4px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-state-warn-primary);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 18px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
  pointer-events: none;
  white-space: nowrap;
}

/* \u7A7A\u72B6\u6001 */
.skyterm-emptystate {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: 32px;
}
.skyterm-emptystate-mark {
  width: 46px; height: 46px;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 12px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 17px; font-weight: 700;
}
.skyterm-emptystate-title { margin: 4px 0 0; font-size: 17px; line-height: 24px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-emptystate-desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); max-width: 420px; }
.skyterm-emptystate-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 6px; }

/* ============ \u4FE1\u606F\u680F ============ */
.skyterm-infobar {
  width: 256px;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-left: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.skyterm-infobar-head {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 4px 0 6px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-infobar-tabs { display: flex; flex: 1; gap: 2px; }
.skyterm-infobar-tab {
  border: none; background: transparent;
  padding: 6px 8px;
  font: inherit; font-size: 12px; line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
}
.skyterm-infobar-tab:hover { color: var(--dsw-alias-label-primary); }
.skyterm-infobar-tab[data-active='true'] {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  border-bottom-color: var(--dsw-alias-state-business-primary);
}
.skyterm-infobar-body { flex: 1; min-height: 0; overflow-y: auto; padding: 8px 6px; }
.skyterm-infobar-hint { padding: 2px 6px 8px; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.skyterm-infobar-hint code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; }
.skyterm-airline {
  display: flex; align-items: center; gap: 8px; width: 100%;
  padding: 5px 8px; border: none; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12px; line-height: 18px; text-align: left; cursor: pointer;
}
.skyterm-airline:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-airline-code { width: 28px; flex: none; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-weight: 600; font-size: 11.5px; color: var(--dsw-alias-state-business-primary); }
.skyterm-infobar-empty { margin: 4px; padding: 16px 12px; line-height: 19px; }

/* ============ \u6D88\u606F\u680F ============ */
.skyterm-messagebar {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 4px 14px;
  max-height: 64px;
  overflow-y: auto;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  font-size: 11.5px;
  line-height: 17px;
}
.skyterm-messagebar-line { display: flex; gap: 8px; color: var(--dsw-alias-label-secondary); }
.skyterm-messagebar-line[data-level='warn'] { color: var(--dsw-alias-state-warn-primary); }
.skyterm-messagebar-line[data-level='error'] { color: var(--dsw-alias-state-error-primary); }
.skyterm-messagebar-time { flex: none; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; color: var(--dsw-alias-label-tertiary); }
.skyterm-messagebar-empty { color: var(--dsw-alias-label-tertiary); }

/* ============ composer ============ */
.skyterm-composer { position: relative; padding: 4px 12px 6px; background: var(--dsw-alias-bg-base); }

.skyterm-suggest {
  position: absolute;
  left: 12px; right: 12px;
  bottom: calc(100% - 2px);
  z-index: 30;
  padding: 4px;
  max-height: 260px;
  overflow-y: auto;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}

.skyterm-suggest-item {
  display: flex; align-items: baseline; gap: 10px; width: 100%;
  text-align: left; border: none; background: transparent; font: inherit;
  padding: 6px 9px; border-radius: 7px; cursor: pointer; color: var(--dsw-alias-label-primary);
}
.skyterm-suggest-item:hover,
.skyterm-suggest-item[data-active='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-suggest-verb { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; font-weight: 600; min-width: 52px; }
.skyterm-suggest-name { font-size: 12px; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.skyterm-suggest-syntax {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 11px; color: var(--dsw-alias-label-tertiary);
  margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

.skyterm-inputrow {
  display: flex; align-items: center; gap: 8px;
  min-height: 38px;
  padding: 3px 6px 3px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.skyterm-inputrow:focus-within {
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 20%, transparent);
}
.skyterm-inputrow[data-disabled='true'] { opacity: 0.6; }

.skyterm-prompt {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 14px; font-weight: 700;
  color: var(--dsw-alias-state-business-primary);
  user-select: none; flex: none;
}

.skyterm-commandinput {
  flex: 1; min-width: 0; height: 28px;
  border: none; outline: none; background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 13px; line-height: 28px; padding: 0;
}
.skyterm-commandinput::placeholder { color: var(--dsw-alias-label-tertiary); }
.skyterm-commandinput:disabled { cursor: not-allowed; }
.skyterm-composer .skyterm-btn { height: 28px; padding: 0 12px; font-size: 12px; border-radius: 8px; }

.skyterm-danger {
  display: flex; align-items: center; gap: 6px;
  padding: 4px 6px 0;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px; line-height: 18px;
}

/* quick chips */
.skyterm-quick {
  position: relative;
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
  padding: 2px 12px 6px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-quick-label { font-size: 11px; color: var(--dsw-alias-label-tertiary); margin-right: 2px; white-space: nowrap; }
.skyterm-chip {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 11px; line-height: 16px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}
.skyterm-chip:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l3); }
.skyterm-chip:disabled { opacity: 0.45; cursor: not-allowed; }
.skyterm-chip-ghost { border-color: transparent; }

/* \u5386\u53F2\u6307\u4EE4\u5F39\u5C42\uFF08\u5FEB\u901F\u56DE\u586B\u7EC8\u7AEF\u8F93\u5165\u884C\uFF09 */
.skyterm-history {
  position: absolute;
  right: 12px;
  bottom: calc(100% + 4px);
  z-index: 60;
  width: min(480px, calc(100% - 24px));
  max-height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 4px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}
.skyterm-history-head {
  padding: 6px 8px;
  margin-bottom: 2px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
}
.skyterm-history-empty { padding: 12px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.skyterm-history-item {
  display: block;
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 12px;
  line-height: 18px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.skyterm-history-item:hover { background: var(--dsw-alias-interactive-bg-hover); }

/* ============ \u72B6\u6001\u680F ============ */
.skyterm-statusbar {
  display: flex;
  align-items: stretch;
  flex-wrap: nowrap;
  overflow-x: auto;
  min-height: 24px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}
.skyterm-status-seg {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-right: 1px solid var(--dsw-alias-border-l2);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  flex: none;
}
.skyterm-status-conn { color: var(--dsw-alias-label-secondary); border-right: none; border-left: 1px solid var(--dsw-alias-border-l2); }
.skyterm-status-conn[data-connected='true'] { color: var(--dsw-alias-state-success-primary); }

/* ============ \u901A\u7528\u6309\u94AE / \u8868\u5355\uFF08\u8BBE\u7F6E\u9875\u4E0E\u5BF9\u8BDD\u6846\u5171\u7528\uFF09 ============ */
.skyterm-select,
.skyterm-input,
.skyterm-input-narrow {
  height: 32px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  padding: 0 10px;
  font-family: inherit;
  font-size: 13px;
  line-height: 30px;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.skyterm-select:hover,
.skyterm-input:hover,
.skyterm-input-narrow:hover { border-color: var(--dsw-alias-border-l3); }
.skyterm-select:focus,
.skyterm-input:focus,
.skyterm-input-narrow:focus {
  outline: none;
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 22%, transparent);
}
.skyterm-select:disabled { opacity: 0.5; cursor: not-allowed; }
.skyterm-input { flex: 1; min-width: 120px; }
.skyterm-input-narrow { width: 92px; }
.skyterm-select { cursor: pointer; }
.skyterm-titlebar-select { height: 24px; line-height: 22px; font-size: 11.5px; padding: 0 6px; border-radius: 6px; flex: none; }

.skyterm-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 32px; padding: 0 14px;
  border-radius: 8px;
  font-family: inherit; font-size: 13px; line-height: 20px; font-weight: 500;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  cursor: pointer; white-space: nowrap;
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
}
.skyterm-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-btn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 1px; }
.skyterm-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.skyterm-btn-primary { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-inverted); border-color: transparent; }
.skyterm-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.skyterm-btn-danger { background: transparent; color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent); }
.skyterm-btn-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.skyterm-btn-sm { height: 28px; padding: 0 10px; font-size: 12px; border-radius: 7px; }
.skyterm-btn-ghost { background: transparent; border-color: transparent; color: var(--dsw-alias-label-secondary); }

.skyterm-seg {
  display: inline-flex; align-items: center; padding: 2px; gap: 2px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-module-platform);
  border: 1px solid var(--dsw-alias-border-l1);
}
.skyterm-seg-btn {
  appearance: none; border: none; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 12px; line-height: 18px;
  padding: 4px 10px; border-radius: 7px; cursor: pointer; white-space: nowrap;
  transition: background 0.12s ease, color 0.12s ease;
}
.skyterm-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.skyterm-seg-btn[data-active='true'] {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.10);
}

.skyterm-kbd {
  display: inline-block;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 10px; line-height: 14px;
  padding: 1px 5px; border-radius: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
}

/* ============ \u8BBE\u7F6E\u9875 ============ */
.skyterm-settings {
  display: flex; flex-direction: column; gap: 16px;
  padding: 20px 24px 32px;
  width: 100%; max-width: 920px; min-width: 0; margin: 0 auto;
  overflow-x: clip;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px; line-height: 20px;
}
.skyterm-page-title { margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-page-desc { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.skyterm-card {
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1));
  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-md, 12px);
  padding: 18px 20px;
  min-width: 0;
  max-width: 100%;
}
.skyterm-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.skyterm-card-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-card-desc { margin: 3px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.skyterm-serverrow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 10px;
  align-items: flex-end;
  min-width: 0;
  padding: 10px 12px;
  margin-bottom: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-serverfield { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.skyterm-serverfield .skyterm-input,
.skyterm-serverfield .skyterm-select { width: 100%; min-width: 0; flex: none; }
.skyterm-serverfield-name { flex: 1 1 150px; }
.skyterm-serverfield-host { flex: 2 1 190px; }
.skyterm-serverfield-port { flex: 0 1 92px; width: 92px; }
.skyterm-serverfield-proto { flex: 0 1 124px; width: 124px; }
.skyterm-server-delete { flex: none; height: 32px; }
.skyterm-empty {
  border: 1px dashed var(--dsw-alias-border-l3);
  border-radius: 10px;
  padding: 18px 16px;
  text-align: center;
  font-size: 12.5px; line-height: 19px;
  color: var(--dsw-alias-label-secondary);
}
.skyterm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px 16px; }
.skyterm-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
.skyterm-field-label { font-size: 12px; line-height: 18px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.skyterm-field .skyterm-input,
.skyterm-field .skyterm-input-narrow,
.skyterm-field .skyterm-select { width: 100%; min-width: 0; }
.skyterm-checkrow { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 14px; }
.skyterm-check { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--dsw-alias-label-primary); cursor: pointer; }
.skyterm-check input { width: 15px; height: 15px; margin: 0; accent-color: var(--dsw-alias-state-business-primary); cursor: pointer; }
.skyterm-settings-footer { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
.skyterm-saved { font-size: 12px; color: var(--dsw-alias-state-success-primary); }
.skyterm-settings-seg { align-self: flex-start; }

/* ============ \u5BF9\u8BDD\u6846 ============ */
.skyterm-modal-backdrop {
  position: fixed; inset: 0; z-index: 200;
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.36);
  backdrop-filter: blur(2px);
}
.skyterm-modal {
  width: 100%; max-width: 520px; max-height: 86vh;
  display: flex; flex-direction: column;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
  overflow: hidden;
}
.skyterm-modal-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px 10px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  flex: none;
}
.skyterm-modal-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-modal-body { padding: 14px 16px; overflow-y: auto; font-size: 13px; line-height: 20px; }
.skyterm-modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  flex: none; flex-wrap: wrap;
}
.skyterm-dialog-meta { margin-right: auto; font-size: 11.5px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.skyterm-form-stack { display: flex; flex-direction: column; gap: 12px; }
.skyterm-form-error { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.skyterm-textarea {
  width: 100%;
  padding: 8px 10px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 12.5px; line-height: 19px;
  resize: vertical;
}
.skyterm-textarea:focus {
  outline: none;
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 20%, transparent);
}
.skyterm-printpreview {
  margin: 0; padding: 12px;
  max-height: 52vh; overflow: auto;
  background: var(--dsw-alias-markdown-code-block);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 12px; line-height: 18px;
  white-space: pre-wrap; word-break: break-all;
  color: var(--dsw-alias-label-primary);
}
.skyterm-notepad { min-height: 280px; }

.skyterm-calc-display {
  padding: 8px 10px; margin-bottom: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
}
.skyterm-calc-input {
  width: 100%; border: none; outline: none; background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 18px; text-align: right;
}
.skyterm-calc-result {
  min-height: 18px; text-align: right;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.skyterm-calc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.skyterm-calc-key {
  height: 38px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 14px; cursor: pointer;
}
.skyterm-calc-key:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-calc-key:active { transform: scale(0.97); }
.skyterm-calc-eq { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-inverted); border-color: transparent; }

.skyterm-calendar-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font-size: 13px; }
.skyterm-calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
.skyterm-calendar-weekday { font-size: 11px; color: var(--dsw-alias-label-tertiary); padding: 4px 0; }
.skyterm-calendar-day { height: 32px; line-height: 32px; border-radius: 8px; font-size: 12px; color: var(--dsw-alias-label-primary); }
.skyterm-calendar-today { background: var(--dsw-alias-state-business-primary); color: var(--dsw-alias-label-on-color, #fff); font-weight: 600; }

.skyterm-wizard-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; }
.skyterm-wizard-list { margin: 0; padding-left: 18px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 20px; display: flex; flex-direction: column; gap: 4px; }
.skyterm-wizard-choices { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
.skyterm-wizard-card {
  display: flex; flex-direction: column; gap: 2px;
  text-align: left; padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit; cursor: pointer;
}
.skyterm-wizard-card:hover { border-color: var(--dsw-alias-border-selected); }
.skyterm-wizard-card strong { font-size: 13px; font-weight: 600; }
.skyterm-wizard-card span { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.skyterm-wizard-actions { display: flex; gap: 8px; }

.skyterm-about { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
.skyterm-about-mark {
  width: 40px; height: 40px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 10px;
  background: var(--dsw-alias-bg-module-platform);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 15px; font-weight: 700;
}
.skyterm-about-name { font-size: 15px; font-weight: 600; }
.skyterm-about-ver { font-size: 12px; font-weight: 400; color: var(--dsw-alias-label-tertiary); margin-left: 4px; }

.skyterm-loglist { max-height: 48vh; overflow-y: auto; display: flex; flex-direction: column; gap: 1px; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace); font-size: 11.5px; line-height: 17px; }
.skyterm-logline { display: grid; grid-template-columns: 130px 48px 1fr; gap: 8px; padding: 2px 4px; border-bottom: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.skyterm-logline[data-level='error'] .skyterm-logtext { color: var(--dsw-alias-state-error-primary); }
.skyterm-logline[data-level='warn'] .skyterm-logtext { color: var(--dsw-alias-state-warn-primary); }
.skyterm-logtime { color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.skyterm-logsrc { color: var(--dsw-alias-state-business-primary); font-size: 10px; }
.skyterm-logtext { color: var(--dsw-alias-label-primary); white-space: pre-wrap; word-break: break-all; }

.skyterm-helptabs { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
.skyterm-helpsearch { flex: 1; min-width: 180px; max-width: 300px; }
.skyterm-help-list { max-height: 46vh; overflow-y: auto; display: flex; flex-direction: column; gap: 1px; }
.skyterm-help-row {
  display: grid;
  grid-template-columns: 72px 40px minmax(0, 1fr) minmax(0, 200px);
  gap: 8px; align-items: start;
  padding: 6px 4px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.skyterm-help-verb { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-help-badge { font-size: 10px; line-height: 16px; padding: 0 4px; border-radius: 4px; text-align: center; background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); width: fit-content; }
.skyterm-help-main { min-width: 0; }
.skyterm-help-name { font-size: 12.5px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.skyterm-help-desc { font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-secondary); word-break: break-word; }
.skyterm-help-desc code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; }
.skyterm-help-syntax { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); justify-self: end; text-align: right; word-break: break-all; }
.skyterm-help-danger { margin-left: 6px; font-size: 10px; color: var(--dsw-alias-state-error-primary); border: 1px solid currentColor; border-radius: 4px; padding: 0 4px; }
.skyterm-shortcut-row { display: flex; align-items: center; gap: 10px; padding: 6px 4px; font-size: 12.5px; border-bottom: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); }

.skyterm-param-row { display: flex; align-items: flex-end; gap: 8px; }
.skyterm-commandpreview {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 8px 10px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-size: 11.5px;
}
.skyterm-commandpreview code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); word-break: break-all; color: var(--dsw-alias-label-primary); }

.skyterm-settings-modal .skyterm-modal-body { padding: 0; }
.skyterm-settings-dialog .skyterm-settings { padding: 16px 20px 22px; max-width: none; background: transparent; }

@media (max-width: 720px) {
  .skyterm-titletext { display: none; }
  .skyterm-settings { padding: 16px; }
  .skyterm-infobar { width: 220px; min-width: 200px; }
}

/* ============ \u5DE5\u5177\u680F\u9644\u52A0\u5BF9\u8BDD\u6846 ============ */
.skyterm-colorpresets { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 8px; margin: 12px 0; }
.skyterm-colorbtn {
  display: flex; align-items: center; gap: 8px; padding: 6px 8px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; cursor: pointer;
}
.skyterm-colorbtn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-colorbtn[data-active='true'] { border-color: var(--dsw-alias-border-selected); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent); }
.skyterm-colorswatch { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 13px; font-weight: 700; }
.skyterm-colorcustom { margin: 10px 0; }
.skyterm-colorpreview {
  margin-top: 10px; padding: 12px 14px; border-radius: 8px; background: #000000;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12.5px; line-height: 1.65;
}
.skyterm-colorpreview-title { font-weight: 700; margin-bottom: 4px; }
.skyterm-lcclist { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 4px 8px; margin-top: 10px; max-height: 50vh; overflow-y: auto; }
.skyterm-gp-row { display: flex; gap: 8px; align-items: center; flex: 1; min-width: 0; width: 100%; max-width: 100%; overflow: hidden; }
.skyterm-gp-row .skyterm-input { flex: 1; min-width: 0; }

/* ============ \u53C2\u6570\u8BBE\u7F6E\uFF08eTerm 3 \u98CE\u683C\u6811\u5F62\u8BBE\u7F6E\uFF09 ============ */
.skyterm-paramsettings .skyterm-modal-body { padding: 0; }
.skyterm-ps-layout { display: flex; height: 560px; max-height: calc(86vh - 118px); min-height: 0; }
.skyterm-ps-tree {
  width: 208px; flex: none; display: flex; flex-direction: column; gap: 1px;
  padding: 8px 6px; overflow-y: auto; border-right: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.skyterm-ps-treeitem {
  border: none; background: transparent; text-align: left; font-family: inherit; font-size: 12.5px; line-height: 18px;
  padding: 4px 8px; border-radius: 5px; color: var(--dsw-alias-label-primary); cursor: pointer;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.skyterm-ps-treeitem[data-depth='1'] { padding-left: 16px; }
.skyterm-ps-treeitem[data-depth='2'] { padding-left: 30px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-treeitem[data-group='true'] { font-weight: 600; }
.skyterm-ps-treeitem:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-ps-treeitem[data-active='true'] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-label-primary); font-weight: 600;
}
.skyterm-ps-content { flex: 1; min-width: 0; overflow-y: auto; padding: 18px 22px 22px; background: var(--dsw-alias-bg-base); }
.skyterm-ps-page { display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
.skyterm-ps-heading { margin: 0 0 2px; font-size: 13.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-ps-note {
  margin: 0; padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary);
}
.skyterm-ps-checks { display: flex; flex-direction: column; gap: 11px; align-items: flex-start; padding: 14px max(18px, 15%); }
.skyterm-ps-numrow { display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: var(--dsw-alias-label-primary); margin-top: 2px; }
.skyterm-ps-logo {
  margin-top: 10px; padding: 6px 10px 5px; background: #c8281e; color: #ffffff; text-align: center;
  line-height: 1.05; font-weight: 800; letter-spacing: 1px; border-radius: 2px; min-width: 124px;
}
.skyterm-ps-logo-cn { font-size: 21px; }
.skyterm-ps-logo-en { font-size: 15px; font-family: Arial, sans-serif; letter-spacing: 0.4px; }
.skyterm-ps-descpage { display: flex; justify-content: center; padding: 22px 6px; }
.skyterm-ps-desc-card {
  width: 100%; max-width: 500px; min-height: 300px; display: flex; flex-direction: column; gap: 18px;
  padding: 26px 22px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 6px;
}
.skyterm-ps-desc-title { font-size: 12.5px; font-weight: 500; text-align: center; color: var(--dsw-alias-label-primary); margin-bottom: 4px; }
.skyterm-ps-desc-item { display: flex; gap: 14px; align-items: flex-start; }
.skyterm-ps-desc-icon { flex: none; width: 38px; display: flex; justify-content: center; color: var(--dsw-alias-label-secondary); padding-top: 2px; }
.skyterm-ps-desc-item strong { font-size: 12.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-ps-desc-item p { margin: 4px 0 0; font-size: 12.5px; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-fieldset { margin: 0; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; padding: 12px 14px 14px; min-width: 0; }
.skyterm-ps-fieldset legend { padding: 0 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-fieldset:disabled { opacity: 0.6; }
.skyterm-ps-form { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.skyterm-ps-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1; }
.skyterm-ps-field .skyterm-input, .skyterm-ps-field .skyterm-select { width: 100%; min-width: 0; flex: none; }
.skyterm-ps-field-wide { width: 100%; }
.skyterm-ps-row2 { display: flex; gap: 12px 16px; align-items: flex-end; flex-wrap: wrap; }
.skyterm-ps-row2 > .skyterm-ps-field { flex: 1 1 150px; }
.skyterm-ps-inlinecheck { display: flex; align-items: center; align-self: flex-end; padding-bottom: 6px; }
.skyterm-ps-inlinechecks { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; margin: 2px 0; }
.skyterm-ps-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.skyterm-ps-btnrow-mobile { display: none; }
.skyterm-ps-hint { font-size: 12px; color: var(--dsw-alias-state-success-primary); }
.skyterm-ps-tablewrap { border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; overflow: auto; max-height: 210px; background: var(--dsw-alias-bg-base); }
.skyterm-ps-table { width: 100%; border-collapse: collapse; font-size: 12px; line-height: 17px; color: var(--dsw-alias-label-primary); }
.skyterm-ps-table th {
  position: sticky; top: 0; z-index: 1; padding: 5px 8px; text-align: left; font-weight: 500;
  background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-ps-table td { padding: 4px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: nowrap; }
.skyterm-ps-table tbody tr { cursor: pointer; }
.skyterm-ps-table tbody tr:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-ps-table tbody tr[data-selected='true'] { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
.skyterm-ps-keyform { display: flex; gap: 12px; align-items: flex-end; }
.skyterm-ps-keyinputs { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
.skyterm-ps-btncol { display: flex; flex-direction: column; gap: 6px; flex: none; }
.skyterm-ps-batchgrid { display: flex; gap: 10px; align-items: flex-start; }
.skyterm-ps-batchtable { flex: 1; max-height: 210px; }
.skyterm-ps-batchform { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; }
.skyterm-ps-daycheck { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; color: var(--dsw-alias-label-primary); cursor: pointer; }
.skyterm-ps-coltable { max-height: 330px; }
.skyterm-ps-coltable td { padding: 2px 4px; }
.skyterm-ps-cellinput {
  width: 100%; min-width: 70px; border: 1px solid transparent; background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12px; line-height: 18px; padding: 2px 4px; border-radius: 4px; outline: none;
}
.skyterm-ps-cellinput:focus { border-color: var(--dsw-alias-border-selected); background: var(--dsw-alias-bg-base); }
.skyterm-ps-searchrow { display: flex; gap: 8px; align-items: center; max-width: 360px; }
@media (max-width: 720px) {
  .skyterm-ps-tree { width: 150px; }
  .skyterm-ps-keyinputs { grid-template-columns: 1fr; }
  .skyterm-ps-keyform { flex-direction: column; align-items: stretch; }
  .skyterm-ps-btncol { flex-direction: row; flex-wrap: wrap; }
}

/* \u53C2\u6570\u8BBE\u7F6E\uFF1A\u5B57\u4F53/\u989C\u8272\u9875\u4E0E Session \u5C42\u7EA7 */
.skyterm-ps-treeitem[data-depth='3'] { padding-left: 46px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.skyterm-ps-fontlabel { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 6px; }
.skyterm-ps-fontpreview {
  max-width: 480px; padding: 10px 12px; border-radius: 4px; overflow-x: auto; white-space: pre;
  font-family: 'SF Mono', Menlo, Consolas, monospace; line-height: 1.5; border: 1px solid rgba(255, 255, 255, 0.12);
}
.skyterm-ps-fonteditor {
  display: flex; align-items: flex-end; gap: 8px; flex-wrap: wrap; margin: 10px 0 0; padding: 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1);
}
.skyterm-ps-fontbuttons { margin-top: 10px; position: relative; }
.skyterm-ps-fontmeta { margin-top: 8px; font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.skyterm-hidden-colorinput { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; border: 0; padding: 0; }

/* ============ \u81EA\u52A9\u57F9\u8BAD\uFF08\u5E2E\u52A9\u4E2D\u5FC3\uFF09 ============ */
.skyterm-selfhelp-modal .skyterm-modal-body { padding: 0; }
.skyterm-sh { display: flex; flex-direction: column; height: 560px; max-height: calc(86vh - 100px); min-height: 0; }
.skyterm-sh-toolbar {
  display: flex; align-items: center; gap: 6px; padding: 6px 10px; flex-wrap: wrap;
  border-bottom: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
}
.skyterm-sh-tool {
  display: inline-flex; flex-direction: column; align-items: center; gap: 2px;
  border: none; background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 11px; line-height: 16px; padding: 4px 8px; border-radius: 6px; cursor: pointer; min-width: 46px;
}
.skyterm-sh-tool:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-tool:disabled { opacity: 0.38; cursor: not-allowed; }
.skyterm-sh-toolbar-note { margin-left: auto; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.skyterm-sh-body { display: flex; flex: 1; min-height: 0; }
.skyterm-sh-side {
  width: 212px; flex: none; display: flex; flex-direction: column; min-height: 0;
  border-right: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
}
.skyterm-sh-tabs { display: flex; gap: 2px; padding: 6px 6px 0; border-bottom: 1px solid var(--dsw-alias-border-l2); }
.skyterm-sh-tabs button {
  border: 1px solid transparent; border-bottom: none; background: transparent; padding: 4px 10px;
  font: inherit; font-size: 12px; color: var(--dsw-alias-label-secondary); border-radius: 5px 5px 0 0; cursor: pointer;
}
.skyterm-sh-tabs button[data-active='true'] {
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2); font-weight: 600;
}
.skyterm-sh-list { flex: 1; overflow-y: auto; padding: 6px 4px; display: flex; flex-direction: column; gap: 1px; }
.skyterm-sh-topic {
  display: flex; align-items: center; gap: 6px; text-align: left; border: none; background: transparent;
  padding: 4px 6px; border-radius: 5px; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer;
}
.skyterm-sh-topic:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-topic[data-active='true'] { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
.skyterm-sh-q {
  display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex: none;
  border-radius: 3px; background: var(--dsw-alias-state-business-primary); color: #ffffff; font-size: 10px; font-weight: 700;
}
.skyterm-sh-main { flex: 1; min-width: 0; overflow-y: auto; padding: 16px 24px 22px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); line-height: 1.65; }
.skyterm-sh-title { margin: 0 0 10px; font-size: 1.15em; font-weight: 700; color: var(--dsw-alias-label-primary); }
.skyterm-sh-para { margin: 0 0 10px; color: var(--dsw-alias-label-primary); }
.skyterm-sh-rows { margin: 0; padding-left: 24px; display: flex; flex-direction: column; gap: 6px; }
.skyterm-sh-rows li { padding-left: 2px; }
.skyterm-sh-rowlabel { margin-right: 8px; }
.skyterm-sh-code {
  display: inline-block; padding: 1px 6px; border-radius: 2px; background: #0f3d1f; color: #7ee787;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 0.92em; font-weight: 600; line-height: 1.45;
}
.skyterm-sh-pairs { display: flex; flex-direction: column; gap: 5px; margin-top: 4px; }
.skyterm-sh-pair { display: flex; align-items: baseline; gap: 12px; font-size: 0.95em; }
.skyterm-sh-pairleft { min-width: 150px; }
.skyterm-sh-return { display: flex; justify-content: flex-end; margin-top: 18px; }
.skyterm-sh-link {
  border: none; background: transparent; color: var(--dsw-alias-state-business-primary);
  font: inherit; font-size: 0.95em; cursor: pointer; padding: 4px 6px; border-radius: 4px;
}
.skyterm-sh-link:hover { text-decoration: underline; }
.skyterm-sh-toc { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px; }
.skyterm-sh-tocitem {
  display: flex; align-items: center; gap: 6px; text-align: left; border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 0.92em; padding: 6px 8px; cursor: pointer;
}
.skyterm-sh-tocitem:hover { background: var(--dsw-alias-interactive-bg-hover); }

.skyterm-ps-fontpage { gap: 8px; }
.skyterm-ps-fontpage .skyterm-ps-form { gap: 6px; }
.skyterm-ps-fontpage .skyterm-ps-field { gap: 3px; }
.skyterm-ps-fontpage .skyterm-input, .skyterm-ps-fontpage .skyterm-select { height: 28px; line-height: 26px; font-size: 12px; }
.skyterm-ps-fontpage .skyterm-ps-fieldset { padding: 6px 12px 10px; }
.skyterm-ps-fontpage .skyterm-ps-inlinechecks { gap: 4px 16px; margin: 0; }
.skyterm-ps-fontpage .skyterm-check { font-size: 12px; }
.skyterm-ps-fontpage .skyterm-ps-heading { font-size: 12.5px; }
.skyterm-ps-fontpage .skyterm-ps-fontpreview { padding: 7px 10px; line-height: 1.35; font-size: 12px !important; }
.skyterm-ps-fontpage .skyterm-ps-fontbuttons { margin-top: 8px; }
.skyterm-ps-fontpage .skyterm-ps-fontmeta { margin-top: 6px; }
.skyterm-ps-fontpage .skyterm-btn { height: 28px; font-size: 12px; padding: 0 10px; }

/* \u81EA\u52A9\u57F9\u8BAD\uFF1A\u65E5\u5E38\u5DE5\u4F5C\u6D41\u7A0B */
.skyterm-sh-group {
  padding: 8px 8px 3px; font-size: 11px; font-weight: 600; letter-spacing: 0.4px;
  color: var(--dsw-alias-label-tertiary); user-select: none;
}
.skyterm-sh-workflow-overview { display: flex; flex-direction: column; gap: 3px; max-width: 560px; }
.skyterm-sh-ovitem {
  display: flex; align-items: center; gap: 10px; text-align: left; border: none; background: transparent;
  padding: 6px 8px; border-radius: 7px; font: inherit; font-size: 1em; line-height: 1.5;
  color: var(--dsw-alias-label-primary); cursor: pointer;
}
.skyterm-sh-ovitem:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-ovnum { width: 24px; flex: none; text-align: right; color: var(--dsw-alias-label-tertiary); font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 0.85em; }
.skyterm-sh-workflow { display: flex; flex-direction: column; gap: 1px; }
.skyterm-sh-line { white-space: pre-wrap; word-break: break-word; line-height: 1.75; color: var(--dsw-alias-label-primary); }
.skyterm-sh-line-heading { font-weight: 600; margin-top: 10px; color: var(--dsw-alias-label-primary); }
.skyterm-sh-workflow .skyterm-sh-code {
  display: inline; white-space: pre-wrap; word-break: break-word; padding: 1px 6px; margin: 1px 2px;
  font-weight: 600; line-height: 1.6;
}

/* \u81EA\u52A9\u57F9\u8BAD\uFF1A\u4E25\u683C\u76EE\u5F55 / \u65E5\u5E38\u5DE5\u4F5C\u6D41\u7A0B\u5355\u9875 / \u4E16\u754C\u57CE\u5E02\u8868 */
.skyterm-sh-title-center { text-align: center; margin-bottom: 16px; font-size: 1.25em; }
.skyterm-sh-workflow-toc { margin: 10px 0 18px 36px; padding-left: 20px; display: flex; flex-direction: column; gap: 5px; }
.skyterm-sh-workflow-toc li::marker { color: var(--dsw-alias-state-business-primary); }
.skyterm-sh-chapter-link {
  border: none; background: transparent; padding: 0; margin: 0; text-align: left; cursor: pointer;
  font: inherit; font-size: 1em; line-height: 1.6; color: var(--dsw-alias-state-business-primary);
}
.skyterm-sh-chapter-link:hover { text-decoration: underline; }
.skyterm-sh-hr { height: 1px; background: var(--dsw-alias-border-l3); margin: 18px 0 12px; }
.skyterm-sh-chapter { scroll-margin-top: 10px; }
.skyterm-sh-chapter-title { margin: 0 0 8px; font-size: 1.08em; font-weight: 700; color: var(--dsw-alias-label-primary); }
.skyterm-sh-tablewrap {
  overflow: auto; max-height: calc(86vh - 180px); margin-top: 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 6px; background: var(--dsw-alias-bg-base);
}
.skyterm-sh-worldtable { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 11.5px; line-height: 1.5; color: var(--dsw-alias-label-primary); }
.skyterm-sh-worldtable th:nth-child(1) { width: 20%; } .skyterm-sh-worldtable th:nth-child(2) { width: 9%; } .skyterm-sh-worldtable th:nth-child(3) { width: 22%; } .skyterm-sh-worldtable th:nth-child(4) { width: 9%; } .skyterm-sh-worldtable th:nth-child(5) { width: 27%; } .skyterm-sh-worldtable th:nth-child(6) { width: 13%; }
.skyterm-sh-worldtable th {
  position: sticky; top: 0; z-index: 1; padding: 6px 10px; text-align: left; font-weight: 600;
  background: var(--dsw-alias-bg-layer-1); border-bottom: 1px solid var(--dsw-alias-border-l2); white-space: nowrap;
}
.skyterm-sh-worldtable td { padding: 3px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: normal; word-break: break-word; vertical-align: top; }
.skyterm-sh-worldtable td:nth-child(2), .skyterm-sh-worldtable td:nth-child(4) { white-space: nowrap; }
.skyterm-sh-worldtable tbody tr:nth-child(even) { background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent); }
.skyterm-sh-worldtable tbody tr:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-tdcode { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-weight: 600; }
`;

// src/client/service.ts
var API = "/skyterm/api";
var STREAM = "/skyterm/stream";
var DEFAULT_CONFIG = {
  servers: [],
  defaultMode: "offline",
  cols: 80,
  rows: 24,
  skin: "eterm-light",
  fontSize: 15,
  auditEnabled: true,
  policy: {
    heartbeatIntervalMs: 3e4,
    heartbeatString: "\r",
    heartbeatTimeoutMs: 9e4,
    keepAlive: true,
    keepAliveDelayMs: 3e4,
    reconnect: true,
    maxReconnect: 0,
    backoffBaseMs: 1e3,
    backoffMaxMs: 3e4,
    maxBufferedBytes: 2 * 1024 * 1024
  }
};
var MAX_LOGS = 600;
var SkyTermClient = class {
  constructor() {
    __publicField(this, "streams", /* @__PURE__ */ new Map());
    __publicField(this, "state", { sessions: [], activeId: void 0, logs: [], lastMessage: "" });
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "configListeners", /* @__PURE__ */ new Set());
    __publicField(this, "configCache", DEFAULT_CONFIG);
    __publicField(this, "seq", 0);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }
  getState() {
    return this.state;
  }
  getConfig() {
    return this.configCache;
  }
  /** 订阅配置变更（DSH 设置页 / 面板设置对话框保存后同步到主面板）。 */
  subscribeConfig(listener) {
    this.configListeners.add(listener);
    return () => this.configListeners.delete(listener);
  }
  notifyConfig() {
    for (const listener of this.configListeners) listener(this.configCache);
  }
  getActive() {
    return this.state.sessions.find((s) => s.id === this.state.activeId);
  }
  /** 建立连接并打开 SSE；成功返回新会话 id，失败返回 undefined 并记日志。 */
  async connect(opts) {
    const res = await this.api("connect", opts);
    if (!res.ok) {
      const message = String(res.error ?? "\u8FDE\u63A5\u5931\u8D25");
      this.appendLog("error", message);
      return void 0;
    }
    const snapshot = res.snapshot;
    if (this.state.sessions.length === 0) this.seq = 0;
    this.seq += 1;
    const existing = this.state.sessions.map((s) => s.title === "SESSION 1" ? { ...s, title: "SESSION 1:1" } : s);
    const record = {
      id: snapshot.sessionId,
      title: this.seq === 1 ? "SESSION 1" : `SESSION 1:${this.seq}`,
      mode: snapshot.mode,
      serverId: snapshot.serverId,
      serverName: snapshot.serverName,
      account: opts.account,
      status: snapshot.status,
      output: ""
    };
    this.state = {
      ...this.state,
      sessions: [...existing, record],
      activeId: record.id
    };
    this.appendLog("info", `\u5DF2\u8FDE\u63A5 ${record.mode === "online" ? `\u5728\u7EBF\u4E3B\u673A ${record.serverName ?? record.serverId ?? ""}` : "\u79BB\u7EBF\u6A21\u62DF\u5668"} \xB7 ${record.title}`);
    this.openStream(record.id);
    this.notify();
    return record.id;
  }
  /** 发送指令。 */
  async send(sessionId, data) {
    const session = this.find(sessionId);
    if (!session) return;
    const res = await this.api("send", { sessionId, data });
    if (!res.ok) {
      const message = String(res.error ?? "\u53D1\u9001\u5931\u8D25");
      this.patchSession(sessionId, { error: message });
      this.appendLog("error", `${session.title}: ${message}`);
      return;
    }
    if (session.error) this.patchSession(sessionId, { error: void 0 });
    this.appendLog("info", `${session.title} \u2192 ${data}`);
  }
  /** 断开连接（保留标签，便于重新连接）。 */
  async disconnect(sessionId) {
    const session = this.find(sessionId);
    if (!session) return;
    await this.api("close", { sessionId });
    this.closeStream(sessionId);
    this.patchSession(sessionId, { status: "closed" });
    this.appendLog("info", `${session.title} \u5DF2\u65AD\u5F00`);
  }
  /** 关闭并移除会话标签。 */
  async closeSession(sessionId) {
    const session = this.find(sessionId);
    if (!session) return;
    await this.api("close", { sessionId });
    this.closeStream(sessionId);
    const sessions = this.state.sessions.filter((s) => s.id !== sessionId);
    let activeId = this.state.activeId;
    if (activeId === sessionId) activeId = sessions[sessions.length - 1]?.id;
    this.state = { ...this.state, sessions, activeId };
    this.appendLog("info", `\u5DF2\u5173\u95ED ${session.title}`);
  }
  setActive(sessionId) {
    if (sessionId === this.state.activeId) return;
    if (!this.find(sessionId)) return;
    this.state = { ...this.state, activeId: sessionId };
    this.notify();
  }
  /** 重命名会话标签。 */
  renameSession(sessionId, title) {
    const clean = title.trim().slice(0, 40);
    if (!clean) return;
    this.patchSession(sessionId, { title: clean });
    this.notify();
  }
  /** 拉取配置。 */
  async refreshConfig() {
    const res = await this.api("config", {});
    if (res.ok) {
      this.configCache = res.config;
      this.notifyConfig();
    }
    return this.configCache;
  }
  /** 保存配置。 */
  async saveConfig(patch) {
    const res = await this.api("saveConfig", { config: patch });
    if (res.ok) {
      this.configCache = res.config;
      this.notifyConfig();
    } else this.appendLog("error", String(res.error ?? "\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25"));
    return this.configCache;
  }
  /** 拉取宿主审计日志（在线/离线连接与指令留痕）。 */
  async fetchAudit() {
    const res = await this.api("audit", {});
    if (res.ok && Array.isArray(res.entries)) return res.entries;
    return [];
  }
  /** 记录一条客户端消息（同时进入消息栏与 Log 窗口）。 */
  log(text, level = "info") {
    this.appendLog(level, text);
  }
  find(sessionId) {
    return this.state.sessions.find((s) => s.id === sessionId);
  }
  patchSession(sessionId, patch) {
    const sessions = this.state.sessions.map((s) => s.id === sessionId ? { ...s, ...patch } : s);
    this.state = { ...this.state, sessions };
    this.notify();
  }
  openStream(sessionId) {
    this.closeStream(sessionId);
    const es = new EventSource(`${STREAM}?sessionId=${encodeURIComponent(sessionId)}`);
    this.streams.set(sessionId, es);
    es.onmessage = (event) => {
      try {
        const frame = JSON.parse(event.data);
        this.applyFrame(sessionId, frame);
      } catch {
      }
    };
    es.onerror = () => {
      const session = this.find(sessionId);
      if (session && !session.error) this.patchSession(sessionId, { error: "\u5B9E\u65F6\u8F93\u51FA\u6D41\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8BD5\u2026" });
    };
  }
  applyFrame(sessionId, frame) {
    const session = this.find(sessionId);
    if (!session) return;
    if (frame.type === "output" && frame.data !== void 0) {
      this.patchSession(sessionId, { output: session.output + frame.data });
    } else if (frame.type === "status" && frame.status) {
      const status = frame.status;
      const changed = status !== session.status;
      this.patchSession(sessionId, {
        status,
        error: frame.error ?? (status === "connected" ? void 0 : session.error)
      });
      if (changed && (status === "reconnecting" || status === "connected" || status === "error" || status === "closed")) {
        const label = { reconnecting: "\u91CD\u8FDE\u4E2D", connected: "\u5DF2\u8FDE\u63A5", error: "\u8FDE\u63A5\u9519\u8BEF", closed: "\u5DF2\u65AD\u5F00" };
        this.appendLog(status === "error" ? "error" : "info", `${session.title} \u72B6\u6001\uFF1A${label[status] ?? status}${frame.error ? `\uFF08${frame.error}\uFF09` : ""}`);
      }
    }
  }
  closeStream(sessionId) {
    const es = this.streams.get(sessionId);
    if (es) {
      es.close();
      this.streams.delete(sessionId);
    }
  }
  appendLog(level, text) {
    const entry = { ts: Date.now(), level, text };
    const logs = [...this.state.logs, entry].slice(-MAX_LOGS);
    this.state = { ...this.state, logs, lastMessage: text };
    this.notify();
  }
  notify() {
    for (const listener of this.listeners) listener(this.state);
  }
  async api(action, payload) {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...payload })
      });
      return await res.json();
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : "\u7F51\u7EDC\u9519\u8BEF" };
    }
  }
};
SkyTermClient.prototype.detectPrinters = async function detectPrinters() {
  const res = await this.api("printers", {});
  if (res.ok && res.printers && typeof res.printers === "object") return res.printers;
  return void 0;
};

// src/client/SkyTermPanel.tsx
var import_react7 = require("react");

// src/client/theme.ts
var ANSI_DARK = ["#484f58", "#ff7b72", "#3fb950", "#d29922", "#58a6ff", "#bc8cff", "#39c5cf", "#b1bac4"];
var ANSI_LIGHT = ["#1f2328", "#cf222e", "#1a7f37", "#9a6700", "#0969da", "#8250df", "#1b7c83", "#6e7781"];
var BUILTIN_THEMES = {
  "eterm-light": {
    id: "eterm-light",
    name: "eTerm \u767D\uFF08\u767D\u6846\u9ED1\u5C4F\uFF09",
    background: "#000000",
    foreground: "#e2e2e2",
    cursor: "#ffffff",
    selection: "#264f78",
    ansi: ["#000000", "#cd3131", "#0dbc79", "#e5e510", "#2472c8", "#bc3fbc", "#11a8cd", "#e5e5e5"]
  },
  "claude-dark": {
    id: "claude-dark",
    name: "Claude \u9ED1",
    background: "#181715",
    foreground: "#ece8df",
    cursor: "#e08b5f",
    selection: "#3b352d",
    ansi: ["#2a2822", "#e08a7a", "#8fbf8a", "#e0b15a", "#7fa6d9", "#c79ad6", "#7fc4c0", "#d8d3c8"]
  },
  "follow-dsh": {
    id: "follow-dsh",
    name: "\u8DDF\u968F DSH",
    background: "#f6f8fa",
    foreground: "#1f2328",
    cursor: "#4d6bfe",
    selection: "#4d6bfe",
    ansi: ANSI_LIGHT
  },
  "follow-system": {
    id: "follow-system",
    name: "\u8DDF\u968F\u7CFB\u7EDF",
    background: "#000000",
    foreground: "#cccccc",
    cursor: "#ffffff",
    selection: "#264f78",
    ansi: ["#000000", "#cd0000", "#00cd00", "#cdcd00", "#0000ee", "#cd00cd", "#00cdcd", "#e5e5e5"]
  },
  "classic-green": {
    id: "classic-green",
    name: "\u7ECF\u5178\u7EFF",
    background: "#001400",
    foreground: "#33ff33",
    cursor: "#33ff33",
    selection: "#003d00",
    ansi: ["#001400", "#00aa00", "#33ff33", "#aaffaa", "#00e05c", "#55ff55", "#00ffd0", "#d0ffd0"]
  },
  amber: {
    id: "amber",
    name: "\u7425\u73C0",
    background: "#1a0f00",
    foreground: "#ffb000",
    cursor: "#ffb000",
    selection: "#3d2500",
    ansi: ["#1a0f00", "#cc5500", "#ffb000", "#ffd080", "#ffa000", "#ff8c00", "#ffc040", "#fff0d0"]
  },
  paper: {
    id: "paper",
    name: "\u767D\u5E95",
    background: "#fdfdf6",
    foreground: "#1a1a1a",
    cursor: "#1a1a1a",
    selection: "#cfe3ff",
    ansi: ["#fdfdf6", "#c0392b", "#27ae60", "#e67e22", "#2980b9", "#8e44ad", "#16a085", "#34495e"]
  },
  "high-contrast": {
    id: "high-contrast",
    name: "\u9AD8\u5BF9\u6BD4",
    background: "#000000",
    foreground: "#ffffff",
    cursor: "#ffff00",
    selection: "#0040ff",
    ansi: ["#000000", "#ff0000", "#00ff00", "#ffff00", "#0000ff", "#ff00ff", "#00ffff", "#ffffff"]
  },
  midnight: {
    id: "midnight",
    name: "\u6DF1\u84DD",
    background: "#0a0e27",
    foreground: "#c8d0ff",
    cursor: "#7c9cff",
    selection: "#27336b",
    ansi: ["#0a0e27", "#ff6b6b", "#6bff8a", "#ffd86b", "#7c9cff", "#c08cff", "#6bfff0", "#e0e5ff"]
  }
};
function readCssVar(name, fallback) {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.body).getPropertyValue(name).trim();
  return value.length > 0 ? value : fallback;
}
function systemScheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function resolveTheme(mode, scheme) {
  if (mode === "follow-dsh") {
    const dark = scheme === "dark";
    const background = readCssVar("--dsw-alias-markdown-code-block", dark ? "#1b1b1c" : "#f6f8fa");
    const foreground = readCssVar("--dsw-alias-label-primary", dark ? "#f7f8fa" : "#1f2328");
    const accent = readCssVar("--dsw-alias-brand-primary", dark ? "#f7f8fa" : "#1f2328");
    const selection = readCssVar("--dsw-alias-button-info-fill", "#4d6bfe");
    return {
      id: "follow-dsh",
      name: "\u8DDF\u968F DSH",
      background,
      foreground,
      cursor: accent,
      selection,
      ansi: dark ? ANSI_DARK : ANSI_LIGHT
    };
  }
  if (mode === "follow-system") {
    const dark = systemScheme() === "dark";
    return {
      id: "follow-system",
      name: "\u8DDF\u968F\u7CFB\u7EDF",
      background: dark ? "#0c0c0d" : "#ffffff",
      foreground: dark ? "#e6e6e6" : "#1f2328",
      cursor: dark ? "#ffffff" : "#1f2328",
      selection: "#4d6bfe",
      ansi: dark ? ANSI_DARK : ANSI_LIGHT
    };
  }
  return BUILTIN_THEMES[mode];
}
function toXtermTheme(theme) {
  const result = {
    background: theme.background,
    foreground: theme.foreground,
    cursor: theme.cursor,
    cursorAccent: theme.background,
    selectionBackground: theme.selection
  };
  theme.ansi.forEach((color, index) => {
    result[`ansi${index}`] = color;
  });
  return result;
}

// src/client/MenuBar.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function MenuBar({ menus, onAfterAction }) {
  const [open, setOpen] = (0, import_react.useState)(null);
  const rootRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (open === null) return;
    const onDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(null);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skyterm-menubar", ref: rootRef, role: "menubar", children: menus.map((menu) => {
    const isOpen = open === menu.id;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "skyterm-menu", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          role: "menuitem",
          "aria-haspopup": "menu",
          "aria-expanded": isOpen,
          "data-open": isOpen,
          className: "skyterm-menubtn",
          onClick: () => setOpen(isOpen ? null : menu.id),
          onMouseEnter: () => {
            if (open !== null && open !== menu.id) setOpen(menu.id);
          },
          children: menu.label
        }
      ),
      isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skyterm-dropdown", role: "menu", "aria-label": menu.label, children: menu.items.map((item, index) => {
        if (item === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skyterm-menu-sep", role: "separator" }, `sep-${index}`);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "skyterm-menuitem",
            "data-separator": item.separatorBefore === true,
            disabled: item.disabled === true,
            onClick: () => {
              setOpen(null);
              item.onSelect();
              onAfterAction?.();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "skyterm-menuitem-check", "aria-hidden": "true", children: item.checked ? "\u2713" : "" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "skyterm-menuitem-label", children: item.label }),
              item.shortcut ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "skyterm-menuitem-shortcut", children: item.shortcut }) : null
            ]
          },
          item.id
        );
      }) }) : null
    ] }, menu.id);
  }) });
}

// src/client/icons.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var PATHS = {
  new: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 8v8M8 12h8" })
  ] }),
  connect: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0V8z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 16v6" })
  ] }),
  disconnect: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 2v5M15 2v5M7 8h10v3a5 5 0 0 1-8 4M12 18v4M4 4l16 16" }) }),
  print: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 9V3h12v6" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 14h12v7H6z" })
  ] }),
  settings: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" })
  ] }),
  calculator: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "4", y: "2", width: "16", height: "20", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8" })
  ] }),
  notepad: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "5", y: "3", width: "14", height: "18", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 8h6M9 12h6M9 16h4" })
  ] }),
  calendar: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3 10h18M8 3v4M16 3v4" })
  ] }),
  help: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" })
  ] }),
  info: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 11v6M12 7h.01" })
  ] }),
  mail: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M22 6l-10 7L2 6" })
  ] }),
  copy: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
  ] }),
  paste: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1zM8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 12h8M8 16h6" })
  ] }),
  cut: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "6", cy: "6", r: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "6", cy: "18", r: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8.5 8.5L20 20M20 4L8.5 15.5" })
  ] }),
  undo: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 14L4 9l5-5" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 9h10a6 6 0 0 1 0 12h-3" })
  ] }),
  redo: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M15 14l5-5-5-5" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M20 9H10a6 6 0 0 0 0 12h3" })
  ] }),
  search: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M21 21l-4.3-4.3" })
  ] }),
  close: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }),
  plugin: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v5" }) }),
  log: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 4h14M5 9h14M5 14h9M5 19h6" }),
  tile: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "3", width: "8", height: "8", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "13", y: "3", width: "8", height: "8", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "13", width: "8", height: "8", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "13", y: "13", width: "8", height: "8", rx: "1" })
  ] }),
  cascade: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "3", width: "12", height: "12", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "9", y: "9", width: "12", height: "12", rx: "1" })
  ] }),
  build: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3v5M9.5 5.5h5" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 10h12v3a6 6 0 0 1-12 0v-3z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 19v3" })
  ] }),
  sysparams: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "15", cy: "7", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "9", cy: "12", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "17", cy: "17", r: "2" })
  ] }),
  batch: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 6h11M4 11h8M4 16h8M4 21h6" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M15 10l6 4-6 4z" })
  ] }),
  fontcolor: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h1a5 5 0 0 0 5-5c0-4-4-7-9-7z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "7.5", cy: "12", r: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "10", cy: "8", r: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "14", cy: "8", r: "1" })
  ] }),
  seal: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M18 3v4h-4M6 21v-4h4" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 12l2 2 4-4" })
  ] }),
  soe: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M7 4l12 8-12 8z" }),
  tabstop: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 3l8 9-8 9-8-9z" }),
  xmit: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M10 14L5 9l5-5" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M5 9h11a4 4 0 0 1 4 4v6" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M16 16l4 3 4-3" })
  ] }),
  hotel: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3 19V7M3 15h18v4M21 19v-6a2 2 0 0 0-2-2h-8v4" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "7", cy: "11", r: "2" })
  ] }),
  lcc: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M9 8l3 4 3-4M8 12h8M8 15h8M12 12v6" })
  ] }),
  gp: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6zM10 21v-5h4v5" }) })
};
function Icon({ name, size = 15 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "svg",
    {
      className: "skyterm-icon",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: PATHS[name]
    }
  );
}

// src/client/Toolbar.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var ITEMS = [
  { action: "build", icon: "build", label: "\u5EFA\u7ACB" },
  { action: "disconnect", icon: "disconnect", label: "\u65AD\u5F00" },
  { action: "sysparams", icon: "sysparams", label: "\u8BBE\u7F6E\u7CFB\u7EDF\u53C2\u6570", dividerBefore: true },
  { action: "batch", icon: "batch", label: "\u6279\u5904\u7406\u8BBE\u5B9A" },
  { action: "fontcolor", icon: "fontcolor", label: "\u5F53\u524D\u5C4F\u5E55\u5B57\u4F53\u989C\u8272" },
  { action: "seal", icon: "seal", label: "\u5C01\u53E3\u56DE\u8C03" },
  { action: "soe", icon: "soe", label: "Set SOE", dividerBefore: true },
  { action: "tabstop", icon: "tabstop", label: "Set TabStop" },
  { action: "xmit", icon: "xmit", label: "XMIT" },
  { action: "cut", icon: "cut", label: "\u526A\u5207", dividerBefore: true },
  { action: "copy", icon: "copy", label: "\u590D\u5236" },
  { action: "paste", icon: "paste", label: "\u7C98\u8D34" },
  { action: "print", icon: "print", label: "\u6253\u5370", dividerBefore: true },
  { action: "email", icon: "mail", label: "\u53D1\u9001\u7535\u5B50\u90AE\u4EF6" },
  { action: "notepad", icon: "notepad", label: "\u8BB0\u4E8B\u672C" },
  { action: "calc", icon: "calculator", label: "\u8BA1\u7B97\u5668" },
  { action: "calendar", icon: "calendar", label: "\u65E5\u5386" },
  { action: "hotel", icon: "hotel", label: "\u9152\u5E97\u9884\u8BA2\u8F85\u52A9\u7CFB\u7EDF", dividerBefore: true },
  { action: "newwindow", icon: "new", label: "\u65B0\u5EFA\u7A97\u53E3" },
  { action: "help", icon: "help", label: "\u5E2E\u52A9\u4E2D\u5FC3" },
  { action: "lcc", icon: "lcc", label: "\u4F4E\u6210\u672C\u822A\u7A7A\u516C\u53F8" },
  { action: "gp", icon: "gp", label: "\u653F\u5E9C\u91C7\u8D2D" },
  { action: "printer3in1", icon: "print", label: "3in1 printer", dividerBefore: true }
];
function Toolbar({ connected, hasSession, onAction }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "skyterm-toolbar", role: "toolbar", "aria-label": "SkyTerm \u5DE5\u5177\u680F", children: ITEMS.map((item) => {
    const disabled = (item.action === "disconnect" || item.action === "xmit" || item.action === "soe" || item.action === "tabstop") && !connected || item.action === "print" && !hasSession;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "skyterm-toolbar-cell", children: [
      item.dividerBefore ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "skyterm-toolbar-sep", "aria-hidden": "true" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: "skyterm-iconbtn skyterm-has-tip",
          "data-tip": item.label,
          "aria-label": item.label,
          disabled,
          onClick: () => onAction(item.action),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: item.icon, size: 16 })
        }
      )
    ] }, item.action);
  }) });
}

// src/client/TerminalCanvas.tsx
var import_react2 = require("react");
var import_xterm = __toESM(require_xterm(), 1);
var import_addon_fit = __toESM(require_addon_fit(), 1);

// src/eterm/commands.ts
var RES_COMMANDS = [
  // —— 系统 / 工作区 ——
  { verb: "$$OPEN", domain: "res", category: "system", name: "\u8FDB\u5165\u7CFB\u7EDF", desc: "\u8FDB\u5165\u8BA2\u5EA7\u7CFB\u7EDF", syntax: "$$OPEN TIPC3", example: "$$OPEN TIPC3" },
  { verb: "DA", domain: "res", category: "system", name: "\u5DE5\u4F5C\u533A\u663E\u793A", desc: "\u663E\u793A\u8425\u4E1A\u5458\u5DE5\u4F5C\u533A\u4FE1\u606F", syntax: "DA", example: "DA" },
  { verb: "SI", domain: "res", category: "system", name: "\u8F93\u5165\u5DE5\u4F5C\u53F7", desc: "\u8F93\u5165\u8425\u4E1A\u5458\u5DE5\u4F5C\u53F7", syntax: "SI:\u5DE5\u4F5C\u53F7/\u5BC6\u7801", example: "SI:12345/ABC" },
  { verb: "AN", domain: "res", category: "system", name: "\u4FEE\u6539\u5BC6\u7801", desc: "\u4FEE\u6539\u8425\u4E1A\u5458\u5BC6\u7801", syntax: "AN:\u65E7\u5BC6\u7801/\u65B0\u5BC6\u7801", example: "AN:ABC/XYZ" },
  { verb: "AO", domain: "res", category: "system", name: "\u4E34\u65F6\u9000\u51FA", desc: "\u4E34\u65F6\u9000\u51FA\u7CFB\u7EDF", syntax: "AO", example: "AO" },
  { verb: "AI", domain: "res", category: "system", name: "\u6062\u590D\u9000\u51FA", desc: "\u6062\u590D\u4E34\u65F6\u9000\u51FA", syntax: "AI:\u5DE5\u4F5C\u533A", example: "AI:12345" },
  { verb: "SO", domain: "res", category: "system", name: "\u9000\u51FA\u5DE5\u4F5C\u53F7", desc: "\u9000\u51FA\u5DE5\u4F5C\u53F7", syntax: "SO", example: "SO" },
  // —— 航班信息查询 ——
  { verb: "SK", domain: "res", category: "flight-query", name: "\u822A\u73ED\u65F6\u523B\u663E\u793A", desc: "\u663E\u793A\u822A\u73ED\u65F6\u523B\u8868", syntax: "SK:\u57CE\u5E02\u5BF9/\u65E5\u671F/\u822A\u53F8", example: "SK:PEKSHA/27DEC/CA" },
  { verb: "DS", domain: "res", category: "flight-query", name: "\u73ED\u673A\u65F6\u523B\u8868", desc: "\u6307\u5B9A\u65E5\u671F\u7684\u73ED\u673A\u65F6\u523B\u8868", syntax: "DS:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "DS:PEKSHA/27DEC" },
  { verb: "AV", domain: "res", category: "flight-query", name: "\u5269\u4F59\u5EA7\u4F4D", desc: "\u53EF\u9884\u8BA2\u7684\u5269\u4F59\u5EA7\u4F4D\u72B6\u6001\u663E\u793A", syntax: "AV:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "AV:PEKSHA/27DEC" },
  { verb: "FV", domain: "res", category: "flight-query", name: "\u6700\u65E9\u53EF\u5229\u7528\u822A\u73ED", desc: "\u6700\u65E9\u53EF\u5229\u7528\u822A\u73ED\u663E\u793A", syntax: "FV:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "FV:PEKSHA/27DEC" },
  { verb: "IT", domain: "res", category: "flight-query", name: "\u822A\u7A0B\u60C5\u51B5", desc: "\u822A\u7A0B\u60C5\u51B5\u663E\u793A", syntax: "IT:\u57CE\u5E02\u5BF9", example: "IT:PEKSHA" },
  { verb: "FF", domain: "res", category: "flight-query", name: "\u822A\u73ED\u60C5\u51B5", desc: "\u822A\u73ED\u60C5\u51B5\u663E\u793A", syntax: "FF:\u822A\u73ED\u53F7/\u65E5\u671F", example: "FF:CA123/27DEC" },
  { verb: "DSG", domain: "res", category: "flight-query", name: "\u822A\u6BB5\u60C5\u51B5", desc: "\u822A\u6BB5\u60C5\u51B5\u663E\u793A", syntax: "DSG:\u822A\u73ED\u53F7/\u65E5\u671F", example: "DSG:CA123/27DEC" },
  { verb: "FD", domain: "res", category: "flight-query", name: "\u7968\u4EF7\u663E\u793A", desc: "\u7968\u4EF7\u663E\u793A", syntax: "FD:\u57CE\u5E02\u5BF9/\u8231\u4F4D/\u65E5\u671F", example: "FD:PEKSHA/Y/27DEC" },
  // —— 旅客订座记录（PNR）——
  { verb: "NM", domain: "res", category: "pnr", name: "\u59D3\u540D\u7EC4", desc: "\u8F93\u5165\u65C5\u5BA2\u59D3\u540D", syntax: "NM:1\u59D3\u6C0F/\u540D 2\u59D3\u6C0F/\u540D", example: "NM:1WANG/LI 2ZHANG/SAN" },
  { verb: "SS", domain: "res", category: "pnr", name: "\u5EFA\u7ACB\u822A\u6BB5\u7EC4", desc: "\u76F4\u63A5\u5EFA\u7ACB\u822A\u6BB5\u7EC4", syntax: "SS:\u822A\u73ED\u53F7 \u8231\u4F4D \u65E5\u671F \u57CE\u5E02\u5BF9 \u4EBA\u6570", example: "SS:CA123 Y 27DEC PEKSHA NN1" },
  { verb: "SD", domain: "res", category: "pnr", name: "\u822A\u6BB5\u663E\u793A", desc: "\u663E\u793A\u822A\u6BB5\u53EF\u7528\u72B6\u6001/\u5EFA\u7ACB\u822A\u6BB5", syntax: "SD:\u822A\u73ED\u53F7/\u8231\u4F4D/\u65E5\u671F", example: "SD:CA123/Y/27DEC" },
  { verb: "SA", domain: "res", category: "pnr", name: "\u9700\u6C42\u822A\u6BB5", desc: "\u5EFA\u7ACB\u9700\u6C42\u822A\u6BB5", syntax: "SA:\u822A\u73ED\u53F7 \u8231\u4F4D \u65E5\u671F \u57CE\u5E02\u5BF9 \u4EBA\u6570", example: "SA:CA123 Y 27DEC PEKSHA NN1" },
  { verb: "SN", domain: "res", category: "pnr", name: "\u822A\u73ED\u8854\u63A5", desc: "\u5EFA\u7ACB\u822A\u73ED\u8854\u63A5", syntax: "SN:\u822A\u73ED\u53F7/\u65E5\u671F \u57CE\u5E02\u5BF9", example: "SN:CA123/27DEC PEKSHA" },
  { verb: "CT", domain: "res", category: "pnr", name: "\u8054\u7CFB\u7EC4", desc: "\u8F93\u5165\u8054\u7CFB\u4FE1\u606F", syntax: "CT:\u57CE\u5E02 \u7535\u8BDD", example: "CT:PEK 13800000000" },
  { verb: "TK", domain: "res", category: "pnr", name: "\u51FA\u7968\u7EC4", desc: "\u8F93\u5165\u51FA\u7968\u65F6\u9650", syntax: "TK:TL/\u65E5\u671F", example: "TK:TL/28DEC" },
  { verb: "SSR", domain: "res", category: "pnr", name: "\u7279\u6B8A\u670D\u52A1\u7EC4", desc: "\u8F93\u5165\u7279\u6B8A\u670D\u52A1\u7533\u8BF7", syntax: "SSR:\u7C7B\u578B \u822A\u53F8 \u6570\u91CF/\u6587\u672C", example: "SSR:WCHR CA NN1" },
  { verb: "OSI", domain: "res", category: "pnr", name: "\u5176\u4ED6\u670D\u52A1", desc: "\u8F93\u5165\u5176\u4ED6\u670D\u52A1\u60C5\u51B5", syntax: "OSI:\u822A\u53F8 \u6587\u672C", example: "OSI:CA PLS CONTACT PAX" },
  { verb: "RMK", domain: "res", category: "pnr", name: "\u5907\u6CE8\u7EC4", desc: "\u8F93\u5165\u5907\u6CE8", syntax: "RMK:\u6587\u672C", example: "RMK:VIP PAX" },
  { verb: "MA", domain: "res", category: "pnr", name: "\u90AE\u5BC4\u5730\u5740", desc: "\u8F93\u5165\u90AE\u5BC4\u5730\u5740\u7EC4", syntax: "MA:\u5730\u5740", example: "MA:BEIJING/CHINA" },
  { verb: "OP", domain: "res", category: "pnr", name: "\u9009\u62E9\u5904\u7406\u7EC4", desc: "\u8F93\u5165\u9009\u62E9\u5904\u7406\u7EC4", syntax: "OP:\u5185\u5BB9", example: "OP:XXX" },
  { verb: "BA", domain: "res", category: "pnr", name: "\u5F00\u5E10\u5730\u5740\u7EC4", desc: "\u8F93\u5165\u5F00\u5E10\u5730\u5740", syntax: "BA:\u5730\u5740", example: "BA:BEIJING/CHINA" },
  { verb: "RT", domain: "res", category: "pnr", name: "\u63D0\u53D6\u8BB0\u5F55", desc: "\u6309\u8BB0\u5F55\u7F16\u53F7\u63D0\u53D6 PNR", syntax: "RT:\u8BB0\u5F55\u7F16\u53F7", example: "RT:H3K2LM" },
  { verb: "RTC", domain: "res", category: "pnr", name: "\u63D0\u53D6\u5B8C\u6574\u8BB0\u5F55", desc: "\u63D0\u53D6\u5B8C\u6574 PNR", syntax: "RTC:\u8BB0\u5F55\u7F16\u53F7", example: "RTC:H3K2LM" },
  { verb: "RTN", domain: "res", category: "pnr", name: "\u6309\u59D3\u540D\u63D0\u53D6", desc: "\u6309\u65C5\u5BA2\u59D3\u540D\u63D0\u53D6 PNR", syntax: "RTN:\u59D3\u540D/\u822A\u73ED/\u65E5\u671F", example: "RTN:WANG/CA123/27DEC" },
  { verb: "CS", domain: "res", category: "pnr", name: "\u8C03\u6574\u822A\u6BB5\u987A\u5E8F", desc: "\u8C03\u6574\u822A\u6BB5\u987A\u5E8F", syntax: "CS:\u5E8F\u53F7/\u5E8F\u53F7", example: "CS:2/1" },
  { verb: "ES", domain: "res", category: "pnr", name: "\u5E76\u5165\u822A\u6BB5", desc: "\u5C06\u5EFA\u7ACB\u7684\u822A\u6BB5\u5E76\u5165 PNR", syntax: "ES:\u5185\u5BB9", example: "ES:CA123" },
  { verb: "SP", domain: "res", category: "pnr", name: "\u5206\u79BB PNR", desc: "\u5206\u79BB\u65C5\u5BA2\u8BA2\u5EA7\u8BB0\u5F55", syntax: "SP:\u5E8F\u53F7", example: "SP:2" },
  { verb: "GN", domain: "res", category: "pnr", name: "\u56E2\u4F53\u59D3\u540D\u7EC4", desc: "\u5EFA\u7ACB\u56E2\u4F53\u59D3\u540D\u7EC4", syntax: "GN:\u4EBA\u6570 \u56E2\u4F53\u540D", example: "GN:10 TOUR/BEIJING" },
  { verb: "ML", domain: "res", category: "pnr", name: "\u540D\u5355\u63D0\u53D6", desc: "\u6839\u636E\u65C5\u5BA2\u540D\u5355\u63D0\u53D6 PNR", syntax: "ML:\u9009\u9879/\u822A\u73ED\u53F7/\u65E5\u671F", example: "ML:C/CA123/27DEC" },
  { verb: "IG", domain: "res", category: "pnr", name: "\u5FFD\u7565/\u8FD8\u539F", desc: "\u8FD8\u539F PNR \u5F53\u524D\u4FEE\u6539", syntax: "IG", example: "IG" },
  { verb: "@", domain: "res", category: "pnr", name: "\u5C01\u53E3", desc: "PNR \u751F\u6548\u5C01\u53E3\uFF08\u6216 \\\uFF09", syntax: "@", example: "@" },
  { verb: "XE", domain: "res", category: "pnr", name: "\u53D6\u6D88", desc: "\u53D6\u6D88\u822A\u6BB5/\u5143\u7D20", syntax: "XE:\u5E8F\u53F7", example: "XE:2", dangerous: true },
  // —— 机上座位 ——
  { verb: "ASR", domain: "res", category: "seat", name: "\u673A\u4E0A\u5EA7\u4F4D\u9884\u5B9A", desc: "\u663E\u793A ASR \u822A\u73ED\u5E76\u9884\u5B9A\u5EA7\u4F4D", syntax: "ASR:\u822A\u73ED/\u65E5\u671F/\u5EA7\u4F4D", example: "ASR:CA123/27DEC/12A" },
  { verb: "ADM", domain: "res", category: "seat", name: "\u5EA7\u4F4D\u56FE", desc: "\u663E\u793A\u822A\u73ED\u5EA7\u4F4D\u56FE", syntax: "ADM:\u822A\u73ED/\u65E5\u671F", example: "ADM:CA123/27DEC" },
  // —— 出票 / 运价 ——
  { verb: "DETR", domain: "res", category: "ticket", name: "\u63D0\u53D6\u5BA2\u7968", desc: "\u63D0\u53D6\u5BA2\u7968\u4FE1\u606F", syntax: "DETR:TN/\u7968\u53F7", example: "DETR:TN/999-1234567890" },
  { verb: "DETN", domain: "res", category: "ticket", name: "\u7968\u9762\u663E\u793A", desc: "\u663E\u793A\u5BA2\u7968\u7968\u9762", syntax: "DETN:TN/\u7968\u53F7", example: "DETN:TN/999-1234567890" },
  { verb: "PAT", domain: "res", category: "ticket", name: "\u8FD0\u4EF7\u8BA1\u7B97", desc: "\u81EA\u52A8\u8FD0\u4EF7\u8BA1\u7B97", syntax: "PAT:A*\u7A0E\u8D39\u9009\u9879", example: "PAT:A*CNY" },
  { verb: "FC", domain: "res", category: "ticket", name: "\u7968\u4EF7\u8BA1\u7B97", desc: "\u8BA1\u7B97\u7968\u4EF7", syntax: "FC:\u57CE\u5E02\u5BF9 \u8231\u4F4D/\u65E5\u671F", example: "FC:PEKSHA Y/27DEC" },
  { verb: "FN", domain: "res", category: "ticket", name: "\u7968\u4EF7\u6784\u6210", desc: "\u7968\u4EF7\u6784\u6210\u663E\u793A", syntax: "FN:FCNY...", example: "FN:FCNY1234.00" },
  { verb: "FP", domain: "res", category: "ticket", name: "\u4ED8\u6B3E\u65B9\u5F0F", desc: "\u8F93\u5165\u4ED8\u6B3E\u65B9\u5F0F", syntax: "FP:CASH/\u8D27\u5E01", example: "FP:CASH/CNY" },
  { verb: "ET", domain: "res", category: "ticket", name: "\u51FA\u7968\u65F6\u9650", desc: "\u8BBE\u7F6E\u51FA\u7968\u65F6\u9650", syntax: "ET:\u8BB0\u5F55/\u65F6\u9650", example: "ET:H3K2LM/28DEC" },
  { verb: "TKTL", domain: "res", category: "ticket", name: "\u51FA\u7968\u65F6\u9650\u663E\u793A", desc: "\u663E\u793A\u51FA\u7968\u65F6\u9650", syntax: "TKTL:\u8BB0\u5F55/\u65E5\u671F", example: "TKTL:H3K2LM/28DEC" },
  { verb: "ETDZ", domain: "res", category: "ticket", name: "\u5C01\u53E3\u5E76\u6253\u7968", desc: "\u5C01\u53E3\u5E76\u6253\u7535\u5B50\u5BA2\u7968", syntax: "ETDZ", example: "ETDZ" },
  { verb: "DZ", domain: "res", category: "ticket", name: "\u5C01\u53E3\u5E76\u6253\u7968", desc: "\u5C01\u53E3\u5E76\u6253\u7968", syntax: "DZ", example: "DZ" },
  { verb: "TRFD", domain: "res", category: "ticket", name: "\u9000\u7968", desc: "\u9000\u7968\u5904\u7406", syntax: "TRFD:\u7968\u53F7/\u539F\u56E0", example: "TRFD:999-1234567890/REFUND", dangerous: true },
  { verb: "RFND", domain: "res", category: "ticket", name: "\u9000\u6B3E", desc: "\u9000\u6B3E\u5904\u7406", syntax: "RFND:\u8BB0\u5F55/\u91D1\u989D", example: "RFND:H3K2LM/CNY1000", dangerous: true },
  // —— 里程兑换 ——
  { verb: "FAM", domain: "res", category: "mileage", name: "\u91CC\u7A0B\u67E5\u8BE2", desc: "\u67E5\u8BE2\u4F1A\u5458\u91CC\u7A0B", syntax: "FAM:\u5361\u53F7", example: "FAM:CA123456" },
  { verb: "FGS", domain: "res", category: "mileage", name: "\u91CC\u7A0B\u5238\u6CE8\u518C", desc: "\u91CC\u7A0B\u5238\u6CE8\u518C", syntax: "FGS:\u5361\u53F7/\u91CC\u7A0B", example: "FGS:CA123456/10000" },
  { verb: "FRP", domain: "res", category: "mileage", name: "\u4EA4\u6613\u67E5\u8BE2", desc: "\u91CC\u7A0B\u4EA4\u6613\u67E5\u8BE2", syntax: "FRP:\u5361\u53F7/\u65E5\u671F", example: "FRP:CA123456/27DEC" },
  { verb: "FXE", domain: "res", category: "mileage", name: "\u4EA4\u6613\u53D6\u6D88", desc: "\u53D6\u6D88\u91CC\u7A0B\u4EA4\u6613", syntax: "FXE:\u4EA4\u6613\u53F7", example: "FXE:123456", dangerous: true },
  { verb: "FRB", domain: "res", category: "mileage", name: "\u53D6\u6D88\u6307\u5B9A\u4EA4\u6613", desc: "\u53D6\u6D88\u6307\u5B9A\u7684\u91CC\u7A0B\u4EA4\u6613", syntax: "FRB:\u4EA4\u6613\u53F7", example: "FRB:123456", dangerous: true },
  { verb: "FPS", domain: "res", category: "mileage", name: "\u4FEE\u6539\u4F1A\u5458\u5361\u5BC6\u7801", desc: "\u4FEE\u6539\u4F1A\u5458\u5361\u5BC6\u7801", syntax: "FPS:\u5361\u53F7/\u5BC6\u7801", example: "FPS:CA123456/1234" },
  { verb: "FPW", domain: "res", category: "mileage", name: "\u9690\u853D\u8F93\u5165\u5BC6\u7801", desc: "\u9690\u853D\u8F93\u5165\u4F1A\u5458\u5361\u5BC6\u7801", syntax: "FPW:\u5361\u53F7", example: "FPW:CA123456" },
  // —— 信箱 ——
  { verb: "QT", domain: "res", category: "queue", name: "\u663E\u793A\u4FE1\u7BB1", desc: "\u663E\u793A\u4FE1\u7BB1\u79CD\u7C7B\u53CA\u4FE1\u4EF6\u6570\u91CF", syntax: "QT:\u4FE1\u7BB1/\u65E5\u671F", example: "QT:KK/27DEC" },
  { verb: "QS", domain: "res", category: "queue", name: "\u5F00\u59CB\u5904\u7406", desc: "\u4FE1\u7BB1\u5F00\u59CB\u5904\u7406", syntax: "QS:\u4FE1\u7BB1", example: "QS:KK" },
  { verb: "QD", domain: "res", category: "queue", name: "\u5EF6\u8FDF\u5904\u7406", desc: "\u4FE1\u4EF6\u5EF6\u8FDF\u5904\u7406", syntax: "QD:\u4FE1\u7BB1/\u65E5\u671F", example: "QD:KK/28DEC" },
  { verb: "QN", domain: "res", category: "queue", name: "\u91CA\u653E", desc: "\u4FE1\u7BB1\u91CA\u653E", syntax: "QN:\u4FE1\u7BB1", example: "QN:KK" },
  { verb: "QR", domain: "res", category: "queue", name: "\u91CD\u65B0\u663E\u793A", desc: "\u91CD\u65B0\u663E\u793A\u5F53\u524D\u4FE1\u7BB1", syntax: "QR", example: "QR" },
  { verb: "QC", domain: "res", category: "queue", name: "\u8F6C\u79FB", desc: "\u4FE1\u7BB1\u8F6C\u79FB", syntax: "QC:\u4FE1\u7BB1/\u76EE\u6807", example: "QC:KK/TL" },
  { verb: "QE", domain: "res", category: "queue", name: "\u53D1\u9001", desc: "\u4FE1\u7BB1\u53D1\u9001", syntax: "QE:\u4FE1\u7BB1", example: "QE:KK" },
  // —— 公用信息 ——
  { verb: "GI", domain: "res", category: "misc", name: "\u9759\u6001\u6570\u636E", desc: "\u67E5\u8BE2\u516C\u7528\u9759\u6001\u6570\u636E", syntax: "GI:\u4EE3\u7801", example: "GI:PEK" },
  { verb: "HELP", domain: "res", category: "misc", name: "\u5E2E\u52A9", desc: "\u6307\u4EE4\u5E2E\u52A9", syntax: "HELP:\u52A8\u8BCD", example: "HELP:AV" }
];
var DCS_COMMANDS = [
  // —— 基本指令 / 工作区 ——
  { verb: "DA", domain: "dcs", category: "system", name: "\u5DE5\u4F5C\u533A\u663E\u793A", desc: "\u663E\u793A\u79BB\u6E2F\u5DE5\u4F5C\u533A", syntax: "DA", example: "DA" },
  { verb: "SI", domain: "dcs", category: "system", name: "\u8F93\u5165\u5DE5\u4F5C\u53F7", desc: "\u8F93\u5165\u5DE5\u4F5C\u53F7/\u7EC8\u7AEF\u53F7", syntax: "SI:\u5DE5\u4F5C\u53F7/\u5BC6\u7801", example: "SI:12345/ABC" },
  { verb: "AN", domain: "dcs", category: "system", name: "\u4FEE\u6539\u5BC6\u7801", desc: "\u4FEE\u6539\u5BC6\u7801", syntax: "AN:\u65E7/\u65B0", example: "AN:ABC/XYZ" },
  { verb: "AO", domain: "dcs", category: "system", name: "\u4E34\u65F6\u9000\u51FA", desc: "\u4E34\u65F6\u9000\u51FA", syntax: "AO", example: "AO" },
  { verb: "AI", domain: "dcs", category: "system", name: "\u6062\u590D\u9000\u51FA", desc: "\u6062\u590D\u4E34\u65F6\u9000\u51FA", syntax: "AI:\u5DE5\u4F5C\u533A", example: "AI:12345" },
  { verb: "SO", domain: "dcs", category: "system", name: "\u9000\u51FA\u5DE5\u4F5C\u53F7", desc: "\u9000\u51FA\u5DE5\u4F5C\u53F7", syntax: "SO", example: "SO" },
  { verb: "PG", domain: "dcs", category: "system", name: "\u9875\u9762\u663E\u793A", desc: "\u663E\u793A\u9875\u9762", syntax: "PG", example: "PG" },
  { verb: "PF", domain: "dcs", category: "system", name: "\u4E0A\u9875", desc: "\u663E\u793A\u4E0A\u4E00\u9875", syntax: "PF", example: "PF" },
  { verb: "PN", domain: "dcs", category: "system", name: "\u4E0B\u9875", desc: "\u663E\u793A\u4E0B\u4E00\u9875", syntax: "PN", example: "PN" },
  { verb: "PB", domain: "dcs", category: "system", name: "\u9996\u9875", desc: "\u663E\u793A\u9996\u9875", syntax: "PB", example: "PB" },
  { verb: "PL", domain: "dcs", category: "system", name: "\u672B\u9875", desc: "\u663E\u793A\u672B\u9875", syntax: "PL", example: "PL" },
  { verb: "MW", domain: "dcs", category: "system", name: "\u62A5\u6587\u91CA\u653E", desc: "\u91CA\u653E\u62A5\u6587", syntax: "MW", example: "MW" },
  { verb: "CD", domain: "dcs", category: "system", name: "\u57CE\u5E02\u4EE3\u7801", desc: "\u663E\u793A\u57CE\u5E02/\u673A\u573A\u4E09\u5B57\u7801", syntax: "CD:\u4EE3\u7801", example: "CD:PEK" },
  { verb: "CNTD", domain: "dcs", category: "system", name: "\u56FD\u5BB6\u4EE3\u7801", desc: "\u663E\u793A\u56FD\u5BB6\u4EE3\u7801", syntax: "CNTD:\u4EE3\u7801", example: "CNTD:CN" },
  { verb: "CO", domain: "dcs", category: "system", name: "\u822A\u53F8\u4EE3\u7801", desc: "\u663E\u793A\u822A\u7A7A\u516C\u53F8\u4EE3\u7801", syntax: "CO:\u4EE3\u7801", example: "CO:CA" },
  { verb: "TIME", domain: "dcs", category: "system", name: "\u65F6\u95F4\u663E\u793A", desc: "\u663E\u793A\u7CFB\u7EDF\u65F6\u95F4", syntax: "TIME", example: "TIME" },
  { verb: "ACRT", domain: "dcs", category: "system", name: "\u673A\u573A\u4EE3\u7801", desc: "\u663E\u793A\u673A\u573A\u4EE3\u7801", syntax: "ACRT:\u4EE3\u7801", example: "ACRT:PEK" },
  { verb: "HELP", domain: "dcs", category: "system", name: "\u5E2E\u52A9", desc: "\u6307\u4EE4\u5E2E\u52A9", syntax: "HELP:\u52A8\u8BCD", example: "HELP:PD" },
  // —— 建立计划航班信息 ——
  { verb: "EX", domain: "dcs", category: "flight-build", name: "\u67E5\u770B\u673A\u578B", desc: "\u67E5\u770B\u673A\u578B", syntax: "EX:\u673A\u578B", example: "EX:738" },
  { verb: "CND", domain: "dcs", category: "flight-build", name: "\u5E03\u5C40\u8868\u53F7", desc: "\u663E\u793A\u5E03\u5C40\u8868\u53F7", syntax: "CND:\u673A\u578B", example: "CND:738" },
  { verb: "SEI", domain: "dcs", category: "flight-build", name: "\u5EA7\u4F4D\u6E90\u56FE", desc: "\u663E\u793A\u5EA7\u4F4D\u6E90\u56FE", syntax: "SEI:\u673A\u578B/\u5E03\u5C40", example: "SEI:738/1" },
  { verb: "SEM", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u5EA7\u4F4D\u56FE", desc: "\u4FEE\u6539\u5EA7\u4F4D\u6E90\u56FE", syntax: "SEM:\u673A\u578B/\u5E03\u5C40", example: "SEM:738/1" },
  { verb: "BF", domain: "dcs", category: "flight-build", name: "\u5B63\u8282\u6027\u822A\u73ED", desc: "\u663E\u793A/\u5EFA\u7ACB/\u4FEE\u6539\u5B63\u8282\u6027\u822A\u73ED", syntax: "BF:T/\u822A\u73ED", example: "BF:T/CA123" },
  { verb: "SFL", domain: "dcs", category: "flight-build", name: "\u8FC7\u6E21\u533A\u822A\u73ED", desc: "\u67E5\u770B\u8FC7\u6E21\u533A\u822A\u73ED", syntax: "SFL:\u822A\u73ED", example: "SFL:CA123" },
  { verb: "BP", domain: "dcs", category: "flight-build", name: "\u751F\u6548\u8FC7\u6E21\u533A", desc: "\u751F\u6548\u8FC7\u6E21\u533A\u4E2D\u7684\u822A\u73ED", syntax: "BP:R/ACT \u822A\u73ED", example: "BP:R/CA123" },
  { verb: "AFL", domain: "dcs", category: "flight-build", name: "\u751F\u6548\u822A\u73ED", desc: "\u67E5\u770B\u751F\u6548\u822A\u73ED", syntax: "AFL:\u822A\u73ED", example: "AFL:CA123" },
  { verb: "FI", domain: "dcs", category: "flight-build", name: "\u67E5\u770B\u822A\u73ED\u4FE1\u606F", desc: "\u67E5\u770B\u822A\u73ED\u4FE1\u606F", syntax: "FI:\u822A\u73ED/\u65E5\u671F", example: "FI:CA123/27DEC" },
  { verb: "FU", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", syntax: "FU:\u822A\u73ED/\u65E5\u671F", example: "FU:CA123/27DEC" },
  { verb: "FDC", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F\uFF08\u663E\u793A\uFF09", syntax: "FDC:\u822A\u73ED/\u65E5\u671F", example: "FDC:CA123/27DEC" },
  { verb: "FDU", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F\uFF08\u66F4\u65B0\uFF09", syntax: "FDU:\u822A\u73ED/\u65E5\u671F", example: "FDU:CA123/27DEC" },
  { verb: "CSD", domain: "dcs", category: "flight-build", name: "\u7F16\u76EE\u822A\u73ED\u663E\u793A", desc: "\u663E\u793A\u7F16\u76EE\u822A\u73ED\u4FE1\u606F", syntax: "CSD:\u822A\u73ED/\u65E5\u671F", example: "CSD:CA123/27DEC" },
  { verb: "CSM", domain: "dcs", category: "flight-build", name: "\u7F16\u76EE\u822A\u73ED\u4FEE\u6539", desc: "\u4FEE\u6539\u7F16\u76EE\u822A\u73ED\u4FE1\u606F", syntax: "CSM:\u822A\u73ED/\u65E5\u671F", example: "CSM:CA123/27DEC" },
  // —— 准备值机航班 ——
  { verb: "IF", domain: "dcs", category: "checkin-prep", name: "\u521D\u59CB\u5316\u822A\u73ED", desc: "\u521D\u59CB\u5316\u503C\u673A\u822A\u73ED", syntax: "IF:\u822A\u73ED/\u65E5\u671F", example: "IF:CA123/27DEC" },
  { verb: "MB", domain: "dcs", category: "checkin-prep", name: "\u540D\u5355\u62A5\u72B6\u6001", desc: "\u65C5\u5BA2\u540D\u5355\u62A5\u72B6\u6001\u663E\u793A", syntax: "MB:\u822A\u73ED/\u65E5\u671F", example: "MB:CA123/27DEC" },
  { verb: "MD", domain: "dcs", category: "checkin-prep", name: "\u540D\u5355\u62A5\u8BE6\u60C5", desc: "\u663E\u793A\u540D\u5355\u62A5\u8BE6\u7EC6\u5185\u5BB9", syntax: "MD:\u822A\u73ED/\u65E5\u671F", example: "MD:CA123/27DEC" },
  { verb: "FT", domain: "dcs", category: "checkin-prep", name: "\u8BBE\u7F6E\u7F3A\u7701\u822A\u73ED", desc: "\u8BBE\u7F6E\u7F3A\u7701\u822A\u73ED", syntax: "FT:\u822A\u73ED/\u65E5\u671F", example: "FT:CA123/27DEC" },
  { verb: "SY", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u72B6\u6001\u663E\u793A", desc: "\u822A\u73ED\u72B6\u6001\u663E\u793A", syntax: "SY:\u822A\u73ED/\u65E5\u671F", example: "SY:CA123/27DEC" },
  { verb: "DFL", domain: "dcs", category: "checkin-prep", name: "\u5220\u9664\u521D\u59CB\u5316", desc: "\u5220\u9664\u822A\u73ED\u521D\u59CB\u5316", syntax: "DFL:\u822A\u73ED/\u65E5\u671F", example: "DFL:CA123/27DEC", dangerous: true },
  { verb: "SE", domain: "dcs", category: "checkin-prep", name: "\u5EA7\u4F4D\u56FE\u663E\u793A", desc: "\u822A\u73ED\u5EA7\u4F4D\u56FE\u663E\u793A", syntax: "SE:\u822A\u73ED/\u65E5\u671F", example: "SE:CA123/27DEC" },
  { verb: "BS", domain: "dcs", category: "checkin-prep", name: "\u9501\u5B9A\u5EA7\u4F4D", desc: "\u9501\u5B9A\u5EA7\u4F4D", syntax: "BS:\u5EA7\u4F4D/\u822A\u73ED", example: "BS:12A/CA123" },
  { verb: "SU", domain: "dcs", category: "checkin-prep", name: "\u6539\u53D8\u5EA7\u4F4D\u6027\u8D28", desc: "\u6539\u53D8\u5EA7\u4F4D\u6027\u8D28", syntax: "SU:\u5EA7\u4F4D/\u6027\u8D28", example: "SU:12A/B" },
  { verb: "RS", domain: "dcs", category: "checkin-prep", name: "\u4FDD\u7559\u5EA7\u4F4D", desc: "\u4FDD\u7559\u5EA7\u4F4D", syntax: "RS:\u5EA7\u4F4D", example: "RS:12A" },
  { verb: "BT", domain: "dcs", category: "checkin-prep", name: "\u9501\u8FC7\u7AD9\u5EA7\u4F4D", desc: "\u9501\u5B9A\u8FC7\u7AD9\u5EA7\u4F4D", syntax: "BT:\u5EA7\u4F4D", example: "BT:12A" },
  { verb: "AL", domain: "dcs", category: "checkin-prep", name: "\u5206\u914D\u5EA7\u4F4D", desc: "\u5206\u914D\u5EA7\u4F4D", syntax: "AL:\u5EA7\u4F4D", example: "AL:12A" },
  { verb: "JCS", domain: "dcs", category: "checkin-prep", name: "\u9884\u7559\u5EA7\u4F4D", desc: "\u9884\u7559\u5EA7\u4F4D", syntax: "JCS:\u5EA7\u4F4D#\u6570\u91CF", example: "JCS:12A#2" },
  { verb: "JCR", domain: "dcs", category: "checkin-prep", name: "\u9884\u7559\u5EA7\u4F4D", desc: "\u9884\u7559\u5EA7\u4F4D", syntax: "JCR:\u5EA7\u4F4D#\u6570\u91CF", example: "JCR:12A#2" },
  { verb: "RA", domain: "dcs", category: "checkin-prep", name: "\u91CA\u653E\u4FDD\u7559\u5EA7\u4F4D", desc: "\u91CA\u653E\u4FDD\u7559\u5EA7\u4F4D", syntax: "RA:\u5EA7\u4F4D", example: "RA:12A" },
  { verb: "GS", domain: "dcs", category: "checkin-prep", name: "GO-SHOW \u9650\u989D", desc: "\u8BBE\u5B9A/\u4FEE\u6539 GO-SHOW \u9650\u989D", syntax: "GS:\u6570\u91CF", example: "GS:5" },
  { verb: "HL", domain: "dcs", category: "checkin-prep", name: "\u767B\u673A\u4EBA\u6570\u9650\u5236", desc: "\u767B\u673A\u4EBA\u6570\u9650\u5236", syntax: "HL:\u6570\u91CF", example: "HL:150" },
  { verb: "SL", domain: "dcs", category: "checkin-prep", name: "\u5019\u8865\u9650\u5236", desc: "\u5019\u8865\u72B6\u6001\u65C5\u5BA2\u9650\u5236", syntax: "SL:\u6570\u91CF", example: "SL:5" },
  { verb: "ID", domain: "dcs", category: "checkin-prep", name: "\u6298\u6263\u7968\u9650\u989D", desc: "\u8BBE\u5B9A/\u8C03\u6574\u6301\u6298\u6263\u7968\u65C5\u5BA2\u9650\u989D", syntax: "ID:\u6570\u91CF", example: "ID:10" },
  { verb: "HO", domain: "dcs", category: "checkin-prep", name: "\u4FDD\u6301/\u62D2\u7EDD\u63A5\u6536", desc: "\u8BBE\u5B9A\u822A\u73ED\u4FDD\u6301/\u62D2\u7EDD\u63A5\u6536", syntax: "HO:\u9009\u9879", example: "HO:1" },
  { verb: "PO", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u4FDD\u62A4", desc: "\u822A\u73ED\u4FDD\u62A4", syntax: "PO:\u9009\u9879", example: "PO:1" },
  { verb: "POC", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u4FDD\u62A4\u663E\u793A", desc: "\u822A\u73ED\u4FDD\u62A4\u663E\u793A", syntax: "POC", example: "POC" },
  { verb: "RK", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u5907\u6CE8", desc: "\u822A\u73ED\u5907\u6CE8\u4FE1\u606F\u663E\u793A\u4E0E\u4FEE\u6539", syntax: "RK:\u6587\u672C", example: "RK:NOTE" },
  { verb: "CFL", domain: "dcs", category: "checkin-prep", name: "\u503C\u673A\u822A\u73ED\u5217\u8868", desc: "\u503C\u673A\u822A\u73ED\u5217\u8868", syntax: "CFL", example: "CFL" },
  // —— 办理值机手续 ——
  { verb: "PD", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u540D\u5355", desc: "\u663E\u793A\u65C5\u5BA2\u540D\u5355", syntax: "PD:\u9009\u9879", example: "PD:ALL" },
  { verb: "RL", domain: "dcs", category: "checkin", name: "\u6309\u540D\u5355\u63D0\u53D6", desc: "\u6309\u65C5\u5BA2\u540D\u5355\u63D0\u53D6\u8BB0\u5F55", syntax: "RL:\u59D3\u540D", example: "RL:WANG" },
  { verb: "RN", domain: "dcs", category: "checkin", name: "\u6309\u59D3\u540D\u63D0\u53D6", desc: "\u6309\u59D3\u540D\u63D0\u53D6\u8BB0\u5F55", syntax: "RN:\u59D3\u540D", example: "RN:WANG/LI" },
  { verb: "FB", domain: "dcs", category: "checkin", name: "\u6309\u767B\u673A\u53F7\u63D0\u53D6", desc: "\u6309\u767B\u673A\u53F7\u63D0\u53D6\u8BB0\u5F55", syntax: "FB:\u767B\u673A\u53F7", example: "FB:10" },
  { verb: "FSN", domain: "dcs", category: "checkin", name: "\u6309\u5EA7\u4F4D\u63D0\u53D6", desc: "\u6309\u5EA7\u4F4D\u53F7\u63D0\u53D6\u8BB0\u5F55", syntax: "FSN:\u5EA7\u4F4D", example: "FSN:12A" },
  { verb: "PR", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u8BE6\u7EC6\u8BB0\u5F55", desc: "\u63D0\u53D6\u65C5\u5BA2\u8BE6\u7EC6\u8BB0\u5F55", syntax: "PR:\u59D3\u540D", example: "PR:WANG/LI" },
  { verb: "ETKD", domain: "dcs", category: "checkin", name: "\u63D0\u53D6\u7535\u5B50\u5BA2\u7968", desc: "\u4ECE\u8BA2\u5EA7\u7CFB\u7EDF\u63D0\u53D6\u7535\u5B50\u5BA2\u7968\u65C5\u5BA2\u8BB0\u5F55", syntax: "ETKD:\u7968\u53F7", example: "ETKD:999-1234567890" },
  { verb: "PA", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u65C5\u5BA2", desc: "\u63A5\u6536\u65C5\u5BA2\u529E\u7406\u503C\u673A", syntax: "PA:\u65C5\u5BA2/\u5EA7\u4F4D", example: "PA:WANG/LI/12A" },
  { verb: "PU", domain: "dcs", category: "checkin", name: "\u4FEE\u6539\u65C5\u5BA2\u8BB0\u5F55", desc: "\u4FEE\u6539\u65C5\u5BA2\u8BB0\u5F55", syntax: "PU:\u65C5\u5BA2/\u9879", example: "PU:WANG/LI/1" },
  { verb: "PW", domain: "dcs", category: "checkin", name: "\u5220\u9664\u65C5\u5BA2\u8BB0\u5F55", desc: "\u5220\u9664\u65C5\u5BA2\u8BB0\u5F55\u6216\u6570\u636E\u9879", syntax: "PW:\u65C5\u5BA2/\u9879", example: "PW:WANG/LI/1", dangerous: true },
  { verb: "SBY", domain: "dcs", category: "checkin", name: "\u4EA7\u751F\u5019\u8865", desc: "\u4EA7\u751F\u5019\u8865\u539F\u56E0\u4EE3\u7801", syntax: "SBY:\u539F\u56E0", example: "SBY:V" },
  { verb: "SB", domain: "dcs", category: "checkin", name: "\u663E\u793A\u5019\u8865", desc: "\u663E\u793A\u5019\u8865\u65C5\u5BA2", syntax: "SB:\u9009\u9879", example: "SB:ALL" },
  { verb: "JC", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u5019\u8865", desc: "\u63A5\u6536\u5019\u8865\u65C5\u5BA2", syntax: "JC:\u65C5\u5BA2/\u5EA7\u4F4D", example: "JC:WANG/LI/12A" },
  { verb: "AC", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u65C5\u5BA2", desc: "\u63A5\u6536\u5019\u8865\u65C5\u5BA2", syntax: "AC:\u65C5\u5BA2/\u5EA7\u4F4D", example: "AC:WANG/LI/12A" },
  // —— 关闭航班及发报 ——
  { verb: "CI", domain: "dcs", category: "close", name: "\u521D\u59CB\u5173\u95ED", desc: "\u822A\u73ED\u521D\u59CB\u5173\u95ED", syntax: "CI:\u822A\u73ED/\u65E5\u671F", example: "CI:CA123/27DEC" },
  { verb: "CCL", domain: "dcs", category: "close", name: "\u4E2D\u95F4\u5173\u95ED", desc: "\u822A\u73ED\u4E2D\u95F4\u5173\u95ED", syntax: "CCL:\u822A\u73ED/\u65E5\u671F", example: "CCL:CA123/27DEC" },
  { verb: "CC", domain: "dcs", category: "close", name: "\u6700\u540E\u5173\u95ED", desc: "\u822A\u73ED\u6700\u540E\u5173\u95ED", syntax: "CC:\u822A\u73ED/\u65E5\u671F", example: "CC:CA123/27DEC", dangerous: true },
  { verb: "LR", domain: "dcs", category: "close", name: "\u624B\u5DE5\u53D1\u62A5", desc: "\u624B\u5DE5\u53D1\u62A5", syntax: "LR:\u62A5\u6587", example: "LR:XXX" },
  { verb: "JL", domain: "dcs", category: "close", name: "\u767B\u673A\u540D\u5355", desc: "\u65C5\u5BA2\u767B\u673A\u540D\u5355\u7684\u4EA7\u751F", syntax: "JL:\u822A\u73ED/\u65E5\u671F", example: "JL:CA123/27DEC" },
  { verb: "MSG", domain: "dcs", category: "close", name: "\u7CFB\u7EDF\u53D1\u62A5", desc: "\u7CFB\u7EDF\u5185\u90E8\u53D1\u62A5", syntax: "MSG:\u5185\u5BB9", example: "MSG:XXX" },
  // —— 特殊情况处理及统计 ——
  { verb: "MBP", domain: "dcs", category: "stats", name: "\u624B\u5DE5\u52A0 PNL", desc: "\u624B\u5DE5\u52A0\u5165 PNL \u540D\u5355\u62A5", syntax: "MBP:\u822A\u73ED/\u65E5\u671F", example: "MBP:CA123/27DEC" },
  { verb: "MBA", domain: "dcs", category: "stats", name: "\u624B\u5DE5\u540D\u5355\u589E\u51CF", desc: "\u624B\u5DE5\u8F93\u5165\u540D\u5355\u589E\u51CF\u62A5", syntax: "MBA:\u822A\u73ED/\u65E5\u671F", example: "MBA:CA123/27DEC" },
  { verb: "AEC", domain: "dcs", category: "stats", name: "\u81EA\u52A8\u6362\u98DE\u673A", desc: "\u5DF2\u6709\u503C\u673A\u65C5\u5BA2\u65F6\u6362\u98DE\u673A", syntax: "AEC:\u822A\u73ED/\u65E5\u671F", example: "AEC:CA123/27DEC" },
  { verb: "REA", domain: "dcs", category: "stats", name: "\u6362\u98DE\u673A", desc: "\u5DF2\u6709\u503C\u673A\u65C5\u5BA2\u65F6\u6362\u98DE\u673A", syntax: "REA:\u822A\u73ED/\u65E5\u671F", example: "REA:CA123/27DEC" },
  { verb: "BR", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362", desc: "\u822A\u73ED\u8F6C\u6362", syntax: "BR:\u822A\u73ED/\u65E5\u671F", example: "BR:CA123/27DEC" },
  { verb: "BRC", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362\u663E\u793A", desc: "\u822A\u73ED\u8F6C\u6362\u663E\u793A", syntax: "BRC:\u822A\u73ED/\u65E5\u671F", example: "BRC:CA123/27DEC" },
  { verb: "BRN", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362", desc: "\u822A\u73ED\u8F6C\u6362", syntax: "BRN:\u822A\u73ED/\u65E5\u671F", example: "BRN:CA123/27DEC" },
  { verb: "JFL", domain: "dcs", category: "stats", name: "\u7EDF\u8BA1", desc: "\u822A\u73ED\u7EDF\u8BA1", syntax: "JFL:\u822A\u73ED/\u65E5\u671F", example: "JFL:CA123/27DEC" },
  { verb: "ACPT", domain: "dcs", category: "stats", name: "\u63A5\u6536\u7EDF\u8BA1", desc: "\u63A5\u6536\u65C5\u5BA2\u7EDF\u8BA1", syntax: "ACPT:\u822A\u73ED/\u65E5\u671F", example: "ACPT:CA123/27DEC" },
  { verb: "ACL", domain: "dcs", category: "stats", name: "\u540D\u5355\u7EDF\u8BA1", desc: "\u65C5\u5BA2\u540D\u5355\u7EDF\u8BA1", syntax: "ACL:\u822A\u73ED/\u65E5\u671F", example: "ACL:CA123/27DEC" },
  { verb: "JB", domain: "dcs", category: "stats", name: "\u767B\u673A\u7EDF\u8BA1", desc: "\u767B\u673A\u65C5\u5BA2\u7EDF\u8BA1", syntax: "JB:\u822A\u73ED/\u65E5\u671F", example: "JB:CA123/27DEC" },
  { verb: "FSD", domain: "dcs", category: "stats", name: "\u5EA7\u4F4D\u7EDF\u8BA1", desc: "\u5EA7\u4F4D\u7EDF\u8BA1", syntax: "FSD:\u822A\u73ED/\u65E5\u671F", example: "FSD:CA123/27DEC" },
  { verb: "DIL", domain: "dcs", category: "stats", name: "\u822A\u6BB5\u7EDF\u8BA1", desc: "\u822A\u6BB5\u7EDF\u8BA1", syntax: "DIL:\u822A\u73ED/\u65E5\u671F", example: "DIL:CA123/27DEC" },
  { verb: "AIL", domain: "dcs", category: "stats", name: "\u822A\u6BB5\u7EDF\u8BA1", desc: "\u822A\u6BB5\u7EDF\u8BA1", syntax: "AIL:\u822A\u73ED/\u65E5\u671F", example: "AIL:CA123/27DEC" },
  { verb: "CSTD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSTD:\u822A\u73ED/\u65E5\u671F", example: "CSTD:CA123/27DEC" },
  { verb: "CSBD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSBD:\u822A\u73ED/\u65E5\u671F", example: "CSBD:CA123/27DEC" },
  { verb: "CSFD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSFD:\u822A\u73ED/\u65E5\u671F", example: "CSFD:CA123/27DEC" },
  // —— 配载平衡（LDP）——
  { verb: "LCFD", domain: "dcs", category: "load", name: "\u914D\u8F7D\u822A\u73ED\u663E\u793A", desc: "\u663E\u793A\u914D\u8F7D\u822A\u73ED", syntax: "LCFD:\u822A\u73ED/\u65E5\u671F", example: "LCFD:CA123/27DEC" },
  { verb: "LCFU", domain: "dcs", category: "load", name: "\u914D\u8F7D\u822A\u73ED\u4FEE\u6539", desc: "\u4FEE\u6539\u914D\u8F7D\u822A\u73ED", syntax: "LCFU:\u822A\u73ED/\u65E5\u671F", example: "LCFU:CA123/27DEC" },
  { verb: "LFFD", domain: "dcs", category: "load", name: "\u6CB9\u91CF\u663E\u793A", desc: "\u822A\u73ED\u6CB9\u91CF\u6570\u636E\u663E\u793A", syntax: "LFFD:\u822A\u73ED/\u65E5\u671F", example: "LFFD:CA123/27DEC" },
  { verb: "LFFU", domain: "dcs", category: "load", name: "\u6CB9\u91CF\u4FEE\u6539", desc: "\u822A\u73ED\u6CB9\u91CF\u6570\u636E\u4FEE\u6539", syntax: "LFFU:\u822A\u73ED/\u65E5\u671F", example: "LFFU:CA123/27DEC" },
  { verb: "LODD", domain: "dcs", category: "load", name: "\u64CD\u4F5C\u6570\u636E\u663E\u793A", desc: "\u822A\u73ED\u64CD\u4F5C\u6570\u636E\u663E\u793A", syntax: "LODD:\u822A\u73ED/\u65E5\u671F", example: "LODD:CA123/27DEC" },
  { verb: "LODU", domain: "dcs", category: "load", name: "\u64CD\u4F5C\u6570\u636E\u4FEE\u6539", desc: "\u822A\u73ED\u64CD\u4F5C\u6570\u636E\u4FEE\u6539", syntax: "LODU:\u822A\u73ED/\u65E5\u671F", example: "LODU:CA123/27DEC" },
  { verb: "LPAD", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u8F93\u5165", desc: "\u4E1A\u8F7D\u6570\u636E\u663E\u793A\u548C\u8F93\u5165", syntax: "LPAD:\u822A\u73ED/\u65E5\u671F", example: "LPAD:CA123/27DEC" },
  { verb: "LPAU", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u4FEE\u6539", desc: "\u4E1A\u8F7D\u6570\u636E\u4FEE\u6539", syntax: "LPAU:\u822A\u73ED/\u65E5\u671F", example: "LPAU:CA123/27DEC", dangerous: true },
  { verb: "LPDD", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u5206\u5E03", desc: "\u4E1A\u8F7D\u7684\u5206\u5E03\u663E\u793A", syntax: "LPDD:\u822A\u73ED/\u65E5\u671F", example: "LPDD:CA123/27DEC" },
  { verb: "LFSD", domain: "dcs", category: "load", name: "\u822A\u73ED\u72B6\u6001/\u5173\u95ED", desc: "\u822A\u73ED\u72B6\u6001\u663E\u793A\u548C\u822A\u73ED\u5173\u95ED", syntax: "LFSD:\u822A\u73ED/\u65E5\u671F", example: "LFSD:CA123/27DEC", dangerous: true },
  { verb: "LLSP", domain: "dcs", category: "load", name: "\u6253\u5370\u8231\u5355", desc: "\u6253\u5370\u8231\u5355", syntax: "LLSP:\u822A\u73ED/\u65E5\u671F", example: "LLSP:CA123/27DEC" },
  { verb: "LAID", domain: "dcs", category: "load", name: "\u822A\u7AD9\u4FE1\u606F\u663E\u793A", desc: "\u822A\u7AD9\u4FE1\u606F\u663E\u793A", syntax: "LAID:\u822A\u7AD9", example: "LAID:PEK" },
  { verb: "LAIU", domain: "dcs", category: "load", name: "\u822A\u7AD9\u4FE1\u606F\u4FEE\u6539", desc: "\u822A\u7AD9\u4FE1\u606F\u4FEE\u6539", syntax: "LAIU:\u822A\u7AD9", example: "LAIU:PEK" },
  { verb: "LLPM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LLPM:\u62A5\u6587", example: "LLPM:XXX" },
  { verb: "LLDM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LLDM:\u62A5\u6587", example: "LLDM:XXX" },
  { verb: "LCPM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LCPM:\u62A5\u6587", example: "LCPM:XXX" },
  { verb: "LUCM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LUCM:\u62A5\u6587", example: "LUCM:XXX" },
  { verb: "LDSP", domain: "dcs", category: "load", name: "\u6253\u5370\u88C5\u673A\u5355", desc: "\u6253\u5370\u88C5\u673A\u5355", syntax: "LDSP:\u822A\u73ED/\u65E5\u671F", example: "LDSP:CA123/27DEC" },
  { verb: "LLAF", domain: "dcs", category: "load", name: "\u673A\u961F\u6570\u636E", desc: "\u822A\u7A7A\u516C\u53F8\u914D\u8F7D\u673A\u961F\u6570\u636E\u663E\u793A", syntax: "LLAF:\u822A\u53F8", example: "LLAF:CA" },
  { verb: "LADD", domain: "dcs", category: "load", name: "\u9759\u6001\u6570\u636E", desc: "\u98DE\u673A\u9759\u6001\u6570\u636E\u7684\u663E\u793A", syntax: "LADD:\u673A\u578B", example: "LADD:738" },
  { verb: "LDPD", domain: "dcs", category: "load", name: "\u6253\u5370\u5386\u53F2", desc: "\u98DE\u673A\u6253\u5370\u5386\u53F2\u6570\u636E\u663E\u793A", syntax: "LDPD:\u822A\u73ED/\u65E5\u671F", example: "LDPD:CA123/27DEC" },
  { verb: "LLOG", domain: "dcs", category: "load", name: "\u5386\u53F2\u64CD\u4F5C", desc: "\u914D\u8F7D\u822A\u73ED\u7684\u5386\u53F2\u64CD\u4F5C", syntax: "LLOG:\u822A\u73ED/\u65E5\u671F", example: "LLOG:CA123/27DEC" },
  // —— 护照校验 APP / AQQ-ESTA ——
  { verb: "JAPP", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2 APP", desc: "\u65C5\u5BA2\u62A4\u7167\u4FE1\u606F\u6821\u9A8C", syntax: "JAPP:\u65C5\u5BA2", example: "JAPP:WANG/LI" },
  { verb: "CWD", domain: "dcs", category: "checkin", name: "\u673A\u7EC4\u663E\u793A", desc: "\u673A\u7EC4\u5904\u7406\uFF08\u663E\u793A\uFF09", syntax: "CWD:\u822A\u73ED/\u65E5\u671F", example: "CWD:CA123/27DEC" },
  { verb: "CWI", domain: "dcs", category: "checkin", name: "\u673A\u7EC4\u8F93\u5165", desc: "\u673A\u7EC4\u5904\u7406\uFF08\u8F93\u5165\uFF09", syntax: "CWI:\u822A\u73ED/\u65E5\u671F", example: "CWI:CA123/27DEC" },
  { verb: "CWW", domain: "dcs", category: "checkin", name: "\u673A\u7EC4", desc: "\u673A\u7EC4\u5904\u7406", syntax: "CWW:\u822A\u73ED/\u65E5\u671F", example: "CWW:CA123/27DEC" },
  { verb: "BAB", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u767B\u673A", desc: "AQQ/ESTA \u65C5\u5BA2\u767B\u673A", syntax: "BAB:\u65C5\u5BA2", example: "BAB:WANG/LI" },
  { verb: "BAS", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u767B\u673A", desc: "AQQ/ESTA \u65C5\u5BA2\u767B\u673A", syntax: "BAS:\u65C5\u5BA2", example: "BAS:WANG/LI" }
];
var ETERM_COMMANDS = [...RES_COMMANDS, ...DCS_COMMANDS];
var RES_INDEX = new Map(RES_COMMANDS.map((d) => [d.verb, d]));
var DCS_INDEX = new Map(DCS_COMMANDS.map((d) => [d.verb, d]));
var DANGEROUS_VERBS = new Set(
  ETERM_COMMANDS.filter((d) => d.dangerous).map((d) => d.verb)
);
function completeVerb(prefix, limit = 10) {
  const p = prefix.toUpperCase();
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const def of ETERM_COMMANDS) {
    if (p.length > 0 && !def.verb.startsWith(p)) continue;
    if (seen.has(def.verb)) continue;
    seen.add(def.verb);
    out.push(def);
    if (out.length >= limit) break;
  }
  return out;
}

// src/client/history.ts
var HISTORY_KEY = "skyterm.history.v1";
var HISTORY_LIMIT = 200;
function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => typeof item === "string").slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}
function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)));
  } catch {
  }
}
function pushHistory(line) {
  const next = [line, ...loadHistory().filter((item) => item !== line)].slice(0, HISTORY_LIMIT);
  saveHistory(next);
  return next;
}

// src/client/TerminalCanvas.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var DEFAULT_MONO = '"JetBrains Mono", "SF Mono", "SFMono-Regular", Menlo, Consolas, "PingFang SC", monospace';
var WELCOME = "\x1B[2mSkyTerm \xB7 ETERM \u9ED1\u5C4F\u4EFF\u771F\u7EC8\u7AEF \u2014 \u79BB\u7EBF\u7EC3\u4E60\u9ED8\u8BA4\u5C31\u7EEA\uFF1B\u5728\u7EBF\u4E1A\u52A1\u8BF7\u5728\u9876\u90E8\u9009\u62E9\u670D\u52A1\u5668\u5E76\u8FDE\u63A5\u3002\x1B[0m\r\n\r\n";
var PROMPT = "\x1B[1m\u276F\x1B[0m ";
var UNDO_LIMIT = 200;
function isWide(ch) {
  const cp = ch.codePointAt(0) ?? 0;
  return cp >= 4352 && cp <= 4447 || cp >= 11904 && cp <= 42191 || cp >= 44032 && cp <= 55203 || cp >= 63744 && cp <= 64255 || cp >= 65072 && cp <= 65103 || cp >= 65280 && cp <= 65376 || cp >= 65504 && cp <= 65510 || cp >= 131072 && cp <= 262141;
}
function displayWidth(text) {
  let width = 0;
  for (const ch of text) width += isWide(ch) ? 2 : 1;
  return width;
}
function TerminalCanvas({
  output,
  theme,
  fontSize,
  cols,
  rows,
  sessionId,
  clearKey,
  interactive = false,
  tabStops = [],
  onSubmit,
  onCursor,
  onApi,
  onGridClick,
  onOverwriteChange
}) {
  const containerRef = (0, import_react2.useRef)(null);
  const termRef = (0, import_react2.useRef)(null);
  const writtenRef = (0, import_react2.useRef)(0);
  const sessionRef = (0, import_react2.useRef)(sessionId);
  const clearRef = (0, import_react2.useRef)(clearKey ?? 0);
  const outputRef = (0, import_react2.useRef)(output);
  outputRef.current = output;
  const onCursorRef = (0, import_react2.useRef)(onCursor);
  onCursorRef.current = onCursor;
  const onApiRef = (0, import_react2.useRef)(onApi);
  onApiRef.current = onApi;
  const onGridClickRef = (0, import_react2.useRef)(onGridClick);
  onGridClickRef.current = onGridClick;
  const onSubmitRef = (0, import_react2.useRef)(onSubmit);
  onSubmitRef.current = onSubmit;
  const onOverwriteRef = (0, import_react2.useRef)(onOverwriteChange);
  onOverwriteRef.current = onOverwriteChange;
  const interactiveRef = (0, import_react2.useRef)(interactive);
  interactiveRef.current = interactive;
  const tabStopsRef = (0, import_react2.useRef)(tabStops);
  tabStopsRef.current = tabStops;
  const lineRef = (0, import_react2.useRef)("");
  const caretRef = (0, import_react2.useRef)(0);
  const histIdxRef = (0, import_react2.useRef)(-1);
  const draftRef = (0, import_react2.useRef)("");
  const overwriteRef = (0, import_react2.useRef)(false);
  const undoStackRef = (0, import_react2.useRef)([]);
  const redoStackRef = (0, import_react2.useRef)([]);
  (0, import_react2.useEffect)(() => {
    const container = containerRef.current;
    if (!container) return;
    const term = new import_xterm.Terminal({
      cols,
      rows,
      fontSize,
      fontFamily: theme.fontFamily ?? DEFAULT_MONO,
      cursorBlink: true,
      cursorStyle: "bar",
      scrollback: 1e4,
      disableStdin: true,
      convertEol: false,
      theme: toXtermTheme(theme)
    });
    const fit = new import_addon_fit.FitAddon();
    term.loadAddon(fit);
    term.open(container);
    term.write(WELCOME);
    termRef.current = term;
    writtenRef.current = 0;
    const reportCursor = () => {
      onCursorRef.current?.(term.buffer.active.cursorY + 1, term.buffer.active.cursorX + 1);
    };
    const cursorDisposable = term.onCursorMove(reportCursor);
    const redrawLine = () => {
      term.write("\r\x1B[2K");
      term.write(PROMPT + lineRef.current);
      const back = displayWidth(lineRef.current.slice(caretRef.current));
      if (back > 0) term.write(`\x1B[${back}D`);
      reportCursor();
    };
    const pushUndo = () => {
      undoStackRef.current.push(lineRef.current);
      if (undoStackRef.current.length > UNDO_LIMIT) undoStackRef.current.shift();
      redoStackRef.current = [];
    };
    const replaceLine = (next, caret = next.length) => {
      if (next === lineRef.current && caret === caretRef.current) return;
      pushUndo();
      lineRef.current = next;
      caretRef.current = caret;
      histIdxRef.current = -1;
      redrawLine();
    };
    const resetLineState = () => {
      lineRef.current = "";
      caretRef.current = 0;
      histIdxRef.current = -1;
      draftRef.current = "";
      undoStackRef.current = [];
      redoStackRef.current = [];
    };
    const submitLine = () => {
      const value = lineRef.current.trim();
      if (value.length === 0) {
        redrawLine();
        return;
      }
      term.write("\r\n");
      resetLineState();
      pushHistory(value);
      onSubmitRef.current?.(value);
      reportCursor();
    };
    const historyPrev = () => {
      const history = loadHistory();
      if (history.length === 0) return;
      if (histIdxRef.current === -1) {
        draftRef.current = lineRef.current;
        histIdxRef.current = history.length - 1;
      } else {
        histIdxRef.current = Math.max(0, histIdxRef.current - 1);
      }
      replaceLine(history[histIdxRef.current] ?? "");
    };
    const historyNext = () => {
      if (histIdxRef.current === -1) return;
      const history = loadHistory();
      if (histIdxRef.current >= history.length - 1) {
        histIdxRef.current = -1;
        replaceLine(draftRef.current);
      } else {
        histIdxRef.current += 1;
        replaceLine(history[histIdxRef.current] ?? "");
      }
    };
    const eraseBack = () => {
      const caret = caretRef.current;
      if (caret <= 0) return;
      let start = caret - 1;
      const code = lineRef.current.charCodeAt(start);
      if (code >= 56320 && code <= 57343 && start > 0) start -= 1;
      replaceLine(lineRef.current.slice(0, start) + lineRef.current.slice(caret), start);
    };
    const deleteForward = () => {
      const caret = caretRef.current;
      const line = lineRef.current;
      if (caret >= line.length) return;
      let end = caret + 1;
      const code = line.charCodeAt(caret);
      if (code >= 55296 && code <= 56319 && end < line.length) end += 1;
      replaceLine(line.slice(0, caret) + line.slice(end), caret);
    };
    const moveLeft = () => {
      if (caretRef.current <= 0) return;
      let next = caretRef.current - 1;
      const code = lineRef.current.charCodeAt(next);
      if (code >= 56320 && code <= 57343 && next > 0) next -= 1;
      caretRef.current = next;
      redrawLine();
    };
    const moveRight = () => {
      const line = lineRef.current;
      if (caretRef.current >= line.length) return;
      let next = caretRef.current + 1;
      const code = line.charCodeAt(caretRef.current);
      if (code >= 55296 && code <= 56319 && next < line.length) next += 1;
      caretRef.current = next;
      redrawLine();
    };
    const toggleOverwrite = () => {
      overwriteRef.current = !overwriteRef.current;
      onOverwriteRef.current?.(overwriteRef.current);
    };
    const completeInline = () => {
      const raw = lineRef.current;
      const candidates = /^[$@A-Za-z]+$/.test(raw) ? completeVerb(raw, 8) : [];
      if (candidates.length > 0) {
        let common = candidates[0].verb;
        for (const c of candidates.slice(1)) {
          while (!c.verb.startsWith(common)) common = common.slice(0, -1);
        }
        let filled;
        if (candidates.length === 1) {
          const verb = candidates[0].verb;
          filled = verb === "@" || verb.startsWith("$$") ? verb : `${verb}:`;
        } else if (common.length > raw.length) {
          filled = common;
        } else {
          const verb = candidates[0].verb;
          filled = verb === "@" || verb.startsWith("$$") ? verb : `${verb}:`;
        }
        replaceLine(filled);
        return;
      }
      const stops = [...tabStopsRef.current].sort((a, b) => a - b);
      if (stops.length === 0) return;
      const caret = caretRef.current;
      const target = stops.map((col) => Math.max(0, col - 1)).find((pos) => pos > caret) ?? Math.max(0, stops[0] - 1);
      caretRef.current = Math.min(target, lineRef.current.length);
      redrawLine();
    };
    const sequences = [
      ["\x1B[A", historyPrev],
      ["\x1BOA", historyPrev],
      ["\x1B[B", historyNext],
      ["\x1BOB", historyNext],
      ["\x1B[C", moveRight],
      ["\x1BOC", moveRight],
      ["\x1B[D", moveLeft],
      ["\x1BOD", moveLeft],
      ["\x1B[3~", deleteForward],
      ["\x1B[2~", toggleOverwrite],
      ["\x1B[H", () => {
        caretRef.current = 0;
        redrawLine();
      }],
      ["\x1BOH", () => {
        caretRef.current = 0;
        redrawLine();
      }],
      ["\x1B[1~", () => {
        caretRef.current = 0;
        redrawLine();
      }],
      ["\x1B[F", () => {
        caretRef.current = lineRef.current.length;
        redrawLine();
      }],
      ["\x1BOF", () => {
        caretRef.current = lineRef.current.length;
        redrawLine();
      }],
      ["\x1B[4~", () => {
        caretRef.current = lineRef.current.length;
        redrawLine();
      }]
    ];
    const dataDisposable = term.onData((chunk) => {
      if (!interactiveRef.current) return;
      let i = 0;
      while (i < chunk.length) {
        const rest = chunk.slice(i);
        const matched = sequences.find(([seq]) => rest.startsWith(seq));
        if (matched) {
          i += matched[0].length;
          matched[1]();
          continue;
        }
        if (rest.startsWith("\x1B")) {
          const escape = /^\x1b(?:\[[0-9;?]*[A-Za-z~]|O[A-Za-z]|.)/.exec(rest);
          i += escape ? escape[0].length : 1;
          continue;
        }
        const cp = chunk.codePointAt(i) ?? 0;
        const ch = String.fromCodePoint(cp);
        i += ch.length;
        if (ch === "\r" || ch === "\n") {
          submitLine();
          continue;
        }
        if (ch === "\x7F" || ch === "\b") {
          eraseBack();
          continue;
        }
        if (ch === "	") {
          completeInline();
          continue;
        }
        if (ch === "") {
          replaceLine("");
          term.write("^C\r\n");
          redrawLine();
          continue;
        }
        if (ch === "\f") {
          term.clear();
          resetLineState();
          redrawLine();
          continue;
        }
        if (ch === "") {
          replaceLine("");
          continue;
        }
        if (ch === "") {
          caretRef.current = 0;
          redrawLine();
          continue;
        }
        if (ch === "") {
          caretRef.current = lineRef.current.length;
          redrawLine();
          continue;
        }
        if (ch >= " " && ch !== "\x7F") {
          const caret = caretRef.current;
          const line = lineRef.current;
          if (overwriteRef.current && caret < line.length) {
            let end = caret + 1;
            const code = line.charCodeAt(caret);
            if (code >= 55296 && code <= 56319 && end < line.length) end += 1;
            replaceLine(line.slice(0, caret) + ch + line.slice(end), caret + ch.length);
          } else {
            replaceLine(line.slice(0, caret) + ch + line.slice(caret), caret + ch.length);
          }
        }
      }
    });
    const api = {
      getSelection: () => term.getSelection(),
      clearSelection: () => term.clearSelection(),
      focus: () => term.focus(),
      setInputLine: (text) => {
        replaceLine(text);
        term.focus();
      },
      insertText: (text) => {
        const caret = caretRef.current;
        const line = lineRef.current;
        replaceLine(line.slice(0, caret) + text + line.slice(caret), caret + text.length);
        term.focus();
      },
      submitText: (text) => {
        lineRef.current = text;
        caretRef.current = text.length;
        redrawLine();
        submitLine();
      },
      getInputLine: () => lineRef.current,
      undo: () => {
        const prev = undoStackRef.current.pop();
        if (prev === void 0) return false;
        redoStackRef.current.push(lineRef.current);
        lineRef.current = prev;
        caretRef.current = prev.length;
        redrawLine();
        return true;
      },
      redo: () => {
        const next = redoStackRef.current.pop();
        if (next === void 0) return false;
        undoStackRef.current.push(lineRef.current);
        lineRef.current = next;
        caretRef.current = next.length;
        redrawLine();
        return true;
      },
      xmit: () => {
        submitLine();
      }
    };
    onApiRef.current?.(api);
    const onMouseDown = () => {
      if (interactiveRef.current) term.focus();
    };
    container.addEventListener("mousedown", onMouseDown);
    const onClick = (event) => {
      if (!onGridClickRef.current) return;
      const screen = container.querySelector(".xterm-screen");
      const rect = (screen ?? container).getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const col = Math.min(term.cols, Math.max(1, Math.floor((event.clientX - rect.left) / rect.width * term.cols) + 1));
      const row = Math.min(term.rows, Math.max(1, Math.floor((event.clientY - rect.top) / rect.height * term.rows) + 1));
      onGridClickRef.current(row, col);
    };
    container.addEventListener("click", onClick);
    const safeFit = () => {
      if (container.clientWidth < 20 || container.clientHeight < 20) return;
      try {
        fit.fit();
      } catch {
      }
    };
    safeFit();
    reportCursor();
    let raf = 0;
    const scheduleFit = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(safeFit);
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleFit) : void 0;
    observer?.observe(container);
    window.addEventListener("resize", scheduleFit);
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("resize", scheduleFit);
      container.removeEventListener("mousedown", onMouseDown);
      container.removeEventListener("click", onClick);
      dataDisposable.dispose();
      cursorDisposable.dispose();
      onApiRef.current?.(null);
      term.dispose();
      termRef.current = null;
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    interactiveRef.current = interactive;
    const term = termRef.current;
    if (!term) return;
    term.options.disableStdin = !interactive;
    if (interactive) {
      const raf = requestAnimationFrame(() => {
        try {
          term.focus();
        } catch {
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    return void 0;
  }, [interactive]);
  (0, import_react2.useEffect)(() => {
    const term = termRef.current;
    if (!term) return;
    if (sessionRef.current !== sessionId) {
      sessionRef.current = sessionId;
      term.reset();
      writtenRef.current = 0;
      lineRef.current = "";
      caretRef.current = 0;
      histIdxRef.current = -1;
      draftRef.current = "";
      undoStackRef.current = [];
      redoStackRef.current = [];
      overwriteRef.current = false;
      onOverwriteRef.current?.(false);
    }
    if (output.length < writtenRef.current) {
      term.reset();
      writtenRef.current = 0;
      lineRef.current = "";
      caretRef.current = 0;
    }
    if (output.length > writtenRef.current) {
      term.write(output.slice(writtenRef.current));
      writtenRef.current = output.length;
    }
  }, [output, sessionId]);
  (0, import_react2.useEffect)(() => {
    if (clearKey === void 0 || clearKey === clearRef.current) return;
    clearRef.current = clearKey;
    const term = termRef.current;
    if (!term) return;
    term.clear();
    lineRef.current = "";
    caretRef.current = 0;
    histIdxRef.current = -1;
    undoStackRef.current = [];
    redoStackRef.current = [];
    term.write(WELCOME + PROMPT);
    writtenRef.current = outputRef.current.length;
  }, [clearKey]);
  (0, import_react2.useEffect)(() => {
    const term = termRef.current;
    if (!term) return;
    term.options.fontSize = fontSize;
    term.options.fontFamily = theme.fontFamily ?? DEFAULT_MONO;
    term.options.theme = toXtermTheme(theme);
  }, [theme, fontSize]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ref: containerRef, className: "skyterm-canvas" });
}

// src/client/dialogs.tsx
var import_react3 = require("react");

// src/client/utils.ts
function stripAnsi(text) {
  return text.replace(/\x1b\][^\x07]*(?:\x07|\x1b\\)/g, "").replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, "").replace(/\r\n/g, "\n").replace(/\r/g, "");
}
function printText(text) {
  try {
    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;
    if (!doc || !win) {
      iframe.remove();
      return false;
    }
    doc.open();
    doc.write('<!doctype html><html><head><meta charset="utf-8"><title>SkyTerm \u6253\u5370</title><style>body{margin:16px;font-family:"SF Mono",Menlo,Consolas,monospace;font-size:12px;line-height:1.45;color:#111;background:#fff}pre{white-space:pre-wrap;word-break:break-all}</style></head><body><pre></pre></body></html>');
    doc.close();
    const pre = doc.querySelector("pre");
    if (pre) pre.textContent = text;
    const cleanup = () => {
      window.setTimeout(() => iframe.remove(), 500);
    };
    win.addEventListener("afterprint", cleanup);
    window.setTimeout(() => {
      try {
        win.focus();
        win.print();
      } catch {
        iframe.remove();
      }
    }, 60);
    window.setTimeout(() => {
      if (!iframe.isConnected) return;
      iframe.remove();
    }, 6e4);
    return true;
  } catch {
    return false;
  }
}
function evaluateExpression(input) {
  const s = input.replace(/\s+/g, "");
  if (s.length === 0) throw new Error("\u8BF7\u8F93\u5165\u8868\u8FBE\u5F0F");
  let i = 0;
  const parseExpr = () => {
    let value = parseTerm();
    while (s[i] === "+" || s[i] === "-") {
      const op = s[i++];
      const right = parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  };
  const parseTerm = () => {
    let value = parseFactor();
    while (s[i] === "*" || s[i] === "/" || s[i] === "%") {
      const op = s[i++];
      const right = parseFactor();
      if ((op === "/" || op === "%") && right === 0) throw new Error("\u9664\u6570\u4E0D\u80FD\u4E3A 0");
      value = op === "*" ? value * right : op === "/" ? value / right : value % right;
    }
    return value;
  };
  const parseFactor = () => {
    if (s[i] === "+") {
      i++;
      return parseFactor();
    }
    if (s[i] === "-") {
      i++;
      return -parseFactor();
    }
    if (s[i] === "(") {
      i++;
      const value = parseExpr();
      if (s[i] !== ")") throw new Error("\u7F3A\u5C11\u53F3\u62EC\u53F7");
      i++;
      return value;
    }
    const start = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (start === i) throw new Error("\u8868\u8FBE\u5F0F\u65E0\u6548");
    const num = Number(s.slice(start, i));
    if (!Number.isFinite(num)) throw new Error("\u6570\u5B57\u65E0\u6548");
    return num;
  };
  const result = parseExpr();
  if (i !== s.length) throw new Error("\u8868\u8FBE\u5F0F\u65E0\u6548");
  if (!Number.isFinite(result)) throw new Error("\u7ED3\u679C\u65E0\u6548");
  return result;
}
function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
function formatTime(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function formatDateTime(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${formatTime(ts)}`;
}

// src/client/dialogs.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Dialog({ title, onClose, children, footer, width, className }) {
  (0, import_react3.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      className: "skyterm-modal-backdrop",
      role: "presentation",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: `skyterm-modal${className ? ` ${className}` : ""}`,
          style: width ? { maxWidth: width } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-label": title,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-modal-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "skyterm-modal-title", children: title }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-iconbtn", "aria-label": "\u5173\u95ED", onClick: onClose, children: "\u2715" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-modal-body", children }),
            footer ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-modal-foot", children: footer }) : null
          ]
        }
      )
    }
  );
}
function ConnectionDialog({ initialMode, servers, onClose, onConnect }) {
  const [mode, setMode] = (0, import_react3.useState)(initialMode);
  const [serverId, setServerId] = (0, import_react3.useState)(servers[0]?.id ?? "");
  const [account, setAccount] = (0, import_react3.useState)("");
  const [error, setError] = (0, import_react3.useState)(void 0);
  const [busy, setBusy] = (0, import_react3.useState)(false);
  const submit = async () => {
    if (mode === "online" && !serverId) {
      setError(servers.length === 0 ? "\u5C1A\u672A\u767B\u8BB0\u670D\u52A1\u5668\u3002\u8BF7\u5148\u5230\u300C\u8BBE\u7F6E \u2192 SkyTerm\u300D\u6DFB\u52A0\u8FDC\u7A0B\u670D\u52A1\u5668\u3002" : "\u8BF7\u9009\u62E9\u8981\u8FDE\u63A5\u7684\u670D\u52A1\u5668\u3002");
      return;
    }
    setError(void 0);
    setBusy(true);
    const ok = await onConnect({ mode, serverId: mode === "online" ? serverId : void 0, account: account.trim() || void 0 });
    setBusy(false);
    if (ok) onClose();
    else setError("\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u5E95\u90E8\u6D88\u606F\u680F\u4E0E Log \u7A97\u53E3\u3002");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "\u8FDE\u63A5\u901A\u4FE1\u670D\u52A1\u5668",
      onClose,
      width: 460,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", disabled: busy, onClick: () => {
          void submit();
        }, children: busy ? "\u8FDE\u63A5\u4E2D\u2026" : "\u8FDE\u63A5" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u8FD0\u884C\u6A21\u5F0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-seg skyterm-settings-seg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-seg-btn", "data-active": mode === "offline", onClick: () => setMode("offline"), children: "\u79BB\u7EBF\u7EC3\u4E60" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-seg-btn", "data-active": mode === "online", onClick: () => setMode("online"), children: "\u5728\u7EBF\u4E1A\u52A1" })
          ] })
        ] }),
        mode === "online" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u8FDC\u7A0B\u670D\u52A1\u5668\uFF08\u5DF2\u767B\u8BB0\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("select", { className: "skyterm-select", value: serverId, onChange: (e) => setServerId(e.target.value), children: [
              servers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: "\uFF08\u5C1A\u672A\u767B\u8BB0\uFF0C\u8BF7\u5230\u8BBE\u7F6E\u4E2D\u6DFB\u52A0\uFF09" }) : null,
              servers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("option", { value: s.id, children: [
                s.name,
                " \u2014 ",
                s.host,
                ":",
                s.port,
                " (",
                s.protocol.toUpperCase(),
                ")"
              ] }, s.id))
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u5DE5\u4F5C\u53F7 / \u8D26\u53F7\uFF08\u53EF\u9009\uFF0C\u7528\u4E8E\u6743\u9650\u6821\u9A8C\u4E0E\u5BA1\u8BA1\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input", value: account, onChange: (e) => setAccount(e.target.value), placeholder: "\u5982 O59DE281" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "\u5728\u7EBF\u8FDE\u63A5\u4E3A\u957F\u8FDE\u63A5\uFF1A\u9ED8\u8BA4 30 \u79D2\u5FC3\u8DF3\u300190 \u79D2\u8D85\u65F6\u5224\u5B9A\u3001\u65AD\u7EBF\u6307\u6570\u9000\u907F\u91CD\u8FDE\u3002\u9000\u51FA\u65F6\u8BF7\u4F7F\u7528\u300C\u7F51\u7EDC \u2192 \u65AD\u5F00\u8FDE\u63A5\u300D\u3002" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "\u79BB\u7EBF\u7EC3\u4E60\u4F7F\u7528\u672C\u5730 ETERM \u6A21\u62DF\u5668\u4E0E\u5185\u7F6E\u5267\u672C\uFF08\u8BA2\u5EA7 / \u79BB\u6E2F\uFF09\uFF0C\u4E0D\u8FDE\u63A5\u4EFB\u4F55\u771F\u5B9E\u4E3B\u673A\u3002" }),
        error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-form-error", children: error }) : null
      ] })
    }
  );
}
function PrintPreviewDialog({ text, onClose, onPrint }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "\u6253\u5370\u9884\u89C8",
      onClose,
      width: 820,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: onPrint, children: "\u6253\u5370(P)" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("pre", { className: "skyterm-printpreview", children: text || "\uFF08\u5F53\u524D\u4F1A\u8BDD\u6682\u65E0\u5185\u5BB9\uFF09" })
    }
  );
}
var NOTEPAD_KEY = "skyterm.notepad.v1";
function NotepadDialog({ onClose }) {
  const [text, setText] = (0, import_react3.useState)(() => {
    try {
      return localStorage.getItem(NOTEPAD_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [savedAt, setSavedAt] = (0, import_react3.useState)(void 0);
  const onChange = (event) => {
    const next = event.target.value;
    setText(next);
    try {
      localStorage.setItem(NOTEPAD_KEY, next);
      setSavedAt(Date.now());
    } catch {
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "\u8BB0\u4E8B\u672C",
      onClose,
      width: 620,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-dialog-meta", children: savedAt ? `\u5DF2\u81EA\u52A8\u4FDD\u5B58 ${formatDateTime(savedAt)}` : "\u5185\u5BB9\u81EA\u52A8\u4FDD\u5B58\u5230\u672C\u673A" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("textarea", { className: "skyterm-textarea skyterm-notepad", value: text, onChange, placeholder: "\u968F\u624B\u8BB0\u5F55 PNR\u3001\u65C5\u5BA2\u4FE1\u606F\u3001\u6307\u4EE4\u7247\u6BB5\u2026", spellCheck: false })
    }
  );
}
var CALC_KEYS = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+", "C", "(", ")", "\u2190"];
function CalculatorDialog({ onClose }) {
  const [expr, setExpr] = (0, import_react3.useState)("");
  const [result, setResult] = (0, import_react3.useState)(void 0);
  const [error, setError] = (0, import_react3.useState)(void 0);
  const compute = () => {
    try {
      const value = evaluateExpression(expr);
      setResult(String(Number(value.toFixed(10))));
      setError(void 0);
    } catch (err) {
      setResult(void 0);
      setError(err instanceof Error ? err.message : "\u8868\u8FBE\u5F0F\u65E0\u6548");
    }
  };
  const press = (key) => {
    setError(void 0);
    if (key === "C") {
      setExpr("");
      setResult(void 0);
      return;
    }
    if (key === "\u2190") {
      setExpr(expr.slice(0, -1));
      return;
    }
    if (key === "=") {
      compute();
      return;
    }
    setExpr(expr + key);
    setResult(void 0);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Dialog, { title: "\u8BA1\u7B97\u5668", onClose, width: 320, footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-calc-display", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "input",
        {
          className: "skyterm-calc-input",
          value: expr,
          placeholder: "0",
          inputMode: "text",
          onChange: (e) => {
            setExpr(e.target.value);
            setResult(void 0);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") compute();
          },
          "aria-label": "\u8BA1\u7B97\u8868\u8FBE\u5F0F"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-calc-result", children: error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-form-error", children: error }) : `= ${result ?? "\u2014"}` })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-calc-grid", children: CALC_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "button",
      {
        type: "button",
        className: `skyterm-calc-key${key === "=" ? " skyterm-calc-eq" : ""}`,
        onClick: () => press(key),
        children: key
      },
      key
    )) })
  ] });
}
var WEEKDAYS = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
function CalendarDialog({ onClose }) {
  const today = (0, import_react3.useMemo)(() => /* @__PURE__ */ new Date(), []);
  const [year, setYear] = (0, import_react3.useState)(today.getFullYear());
  const [month, setMonth] = (0, import_react3.useState)(today.getMonth());
  const shift = (delta) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: firstWeekday }, () => void 0),
    ...Array.from({ length: daysInMonth }, (_, idx) => idx + 1)
  ];
  const isToday = (day) => year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    Dialog,
    {
      title: "\u65E5\u5386",
      onClose,
      width: 340,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
          setYear(today.getFullYear());
          setMonth(today.getMonth());
        }, children: "\u4ECA\u5929" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" })
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-calendar-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-iconbtn", "aria-label": "\u4E0A\u4E2A\u6708", onClick: () => shift(-1), children: "\u2039" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("strong", { children: [
            year,
            " \u5E74 ",
            month + 1,
            " \u6708"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-iconbtn", "aria-label": "\u4E0B\u4E2A\u6708", onClick: () => shift(1), children: "\u203A" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-calendar-grid", children: [
          WEEKDAYS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-calendar-weekday", children: w }, w)),
          cells.map((day, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `skyterm-calendar-day${day !== void 0 && isToday(day) ? " skyterm-calendar-today" : ""}`, children: day ?? "" }, idx))
        ] })
      ]
    }
  );
}
function BatchDialog({ running, onClose, onStart, onStop }) {
  const [text, setText] = (0, import_react3.useState)("AV:PEKSHA/27DEC\nRT:H3K2LM\nSY:CA123/27DEC");
  const [interval, setIntervalMs] = (0, import_react3.useState)(1200);
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "\u8FD0\u884C\u6279\u5904\u7406",
      onClose,
      width: 560,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-dialog-meta", children: running ? "\u6279\u5904\u7406\u8FD0\u884C\u4E2D\u2026" : `${lines.length} \u6761\u6307\u4EE4 \xB7 \u95F4\u9694 ${interval} ms` }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-danger", disabled: !running, onClick: onStop, children: "\u505C\u6B62\u6279\u5904\u7406" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", disabled: running || lines.length === 0, onClick: () => onStart(lines, Math.max(100, interval)), children: "\u5F00\u59CB\u8FD0\u884C" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u6BCF\u884C\u4E00\u6761 ETERM \u6307\u4EE4\uFF0C\u6309\u987A\u5E8F\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("textarea", { className: "skyterm-textarea", rows: 9, value: text, spellCheck: false, onChange: (e) => setText(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u6307\u4EE4\u95F4\u9694\uFF08ms\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input", style: { maxWidth: 140 }, type: "number", min: 100, step: 100, value: interval, onChange: (e) => setIntervalMs(Number(e.target.value) || 1e3) })
        ] })
      ] })
    }
  );
}
var DEFAULT_SYSPARAMS = { workNo: "", terminalNo: "", department: "", city: "PEK", printer: "" };
var PARAM_FIELDS = [
  { key: "workNo", label: "\u8425\u4E1A\u5458\u5DE5\u4F5C\u53F7", placeholder: "\u5982 O59DE281" },
  { key: "terminalNo", label: "\u7EC8\u7AEF\u53F7", placeholder: "\u5982 11111" },
  { key: "department", label: "\u90E8\u95E8\u53F7", placeholder: "\u5982 0831" },
  { key: "city", label: "\u6240\u5728\u57CE\u5E02 / \u4E09\u5B57\u7801", placeholder: "\u5982 PEK" },
  { key: "printer", label: "\u7CFB\u7EDF\u6253\u5370\u673A\u540D\u79F0", placeholder: "\u7559\u7A7A\u663E\u793A\u300C\u7CFB\u7EDF\u6253\u5370\u673A\u672A\u5B9A\u4E49\u300D" }
];
function SystemParamsDialog({ params, onClose, onSave, onInsert }) {
  const [draft, setDraft] = (0, import_react3.useState)(params);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "\u7CFB\u7EDF\u53C2\u6570",
      onClose,
      width: 560,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-dialog-meta", children: "\u300C\u63D2\u5165\u5230\u6307\u4EE4\u300D\u628A\u53C2\u6570\u503C\u5199\u5165\u6307\u4EE4\u8F93\u5165\u6846\u5149\u6807\u5904" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: () => {
          onSave(draft);
          onClose();
        }, children: "\u4FDD\u5B58" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-form-stack", children: PARAM_FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-param-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", style: { flex: 1 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: field.label }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "input",
            {
              className: "skyterm-input",
              value: draft[field.key],
              placeholder: field.placeholder,
              onChange: (e) => setDraft({ ...draft, [field.key]: e.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", disabled: draft[field.key].length === 0, onClick: () => onInsert(draft[field.key]), children: "\u63D2\u5165\u5230\u6307\u4EE4" })
      ] }, field.key)) })
    }
  );
}
function WizardDialog({ serverCount, onClose, onOffline, onOpenConnection }) {
  const [step, setStep] = (0, import_react3.useState)(0);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    Dialog,
    {
      title: "SkyTerm \u5411\u5BFC",
      onClose,
      width: 480,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-dialog-meta", children: [
          "\u6B65\u9AA4 ",
          step + 1,
          " / 3"
        ] }),
        step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => setStep(step - 1), children: "\u4E0A\u4E00\u6B65" }) : null,
        step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: () => setStep(1), children: "\u5F00\u59CB" }) : null,
        step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: onClose, children: "\u5B8C\u6210" }) : null
      ] }),
      children: [
        step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-wizard-title", children: "\u6B22\u8FCE\u4F7F\u7528 SkyTerm \u2014 ETERM \u7EC8\u7AEF\u5DE5\u4F5C\u53F0" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "\u4E09\u6B65\u5B8C\u6210\u4E0A\u624B\uFF1A\u9009\u62E9\u8FD0\u884C\u6A21\u5F0F \u2192 \u8FDE\u63A5\u4E3B\u673A\u6216\u4F7F\u7528\u79BB\u7EBF\u6A21\u62DF\u5668 \u2192 \u8F93\u5165 ETERM \u6307\u4EE4\u529E\u7406\u4E1A\u52A1\u3002" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { className: "skyterm-wizard-list", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "\u79BB\u7EBF\u7EC3\u4E60\uFF1A\u65AD\u7F51\u53EF\u7528\uFF0C\u5185\u7F6E\u8BA2\u5EA7 / \u79BB\u6E2F\u5267\u672C\u3002" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "\u5728\u7EBF\u4E1A\u52A1\uFF1A\u8FDE\u63A5\u5DF2\u767B\u8BB0\u7684\u8FDC\u7A0B ETERM \u4E3B\u673A\uFF0C\u5FC3\u8DF3\u4FDD\u6D3B\u3001\u65AD\u7EBF\u91CD\u8FDE\u3002" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "\u6307\u4EE4\u8F93\u5165\uFF1A\u8F93\u5165\u52A8\u8BCD\u524D\u7F00\u81EA\u52A8\u5F39\u51FA\u5019\u9009\uFF0CTab \u8865\u5168\uFF0C\u2191\u2193 \u5386\u53F2\u3002" })
          ] })
        ] }) : null,
        step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-wizard-title", children: "\u9009\u62E9\u8FD0\u884C\u6A21\u5F0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-wizard-choices", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-wizard-card", onClick: () => {
              onOffline();
              onClose();
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "\u79BB\u7EBF\u7EC3\u4E60" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u6253\u5F00\u672C\u5730\u6A21\u62DF\u5668\uFF0C\u7ACB\u5373\u5F00\u59CB\u7EC3\u4E60" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-wizard-card", onClick: () => setStep(2), children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "\u5728\u7EBF\u4E1A\u52A1" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u8FDE\u63A5\u5DF2\u767B\u8BB0\u7684\u8FDC\u7A0B\u4E3B\u673A\u529E\u7406\u4E1A\u52A1" })
            ] })
          ] })
        ] }) : null,
        step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-wizard-title", children: "\u8FDE\u63A5\u8FDC\u7A0B\u4E3B\u673A" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "skyterm-card-desc", children: [
            "\u5F53\u524D\u5DF2\u767B\u8BB0 ",
            serverCount,
            " \u53F0\u670D\u52A1\u5668\u3002",
            serverCount === 0 ? "\u8BF7\u5148\u5230\u300C\u8BBE\u7F6E \u2192 SkyTerm\u300D\u767B\u8BB0\u670D\u52A1\u5668\u5730\u5740\u3001\u7AEF\u53E3\u4E0E\u534F\u8BAE\u3002" : "\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u9009\u62E9\u670D\u52A1\u5668\u5E76\u8FDE\u63A5\u3002"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-wizard-actions", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: () => {
            onClose();
            onOpenConnection();
          }, children: "\u8FDE\u63A5\u901A\u4FE1\u670D\u52A1\u5668\u2026" }) })
        ] }) : null
      ]
    }
  );
}
function AboutDialog({ onClose, version }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Dialog, { title: "\u5173\u4E8E SkyTerm", onClose, width: 430, footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: onClose, children: "\u786E\u5B9A" }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-about", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-about-mark", children: ">_" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-about-name", children: [
          "SkyTerm ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-about-ver", children: [
            "v",
            version
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-card-desc", children: "ETERM \u9ED1\u5C4F\u4EFF\u771F\u7EC8\u7AEF \xB7 DeepSeek Harness \u63D2\u4EF6" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "\u652F\u6301\u8BA2\u5EA7\uFF08RES\uFF09\u4E0E\u79BB\u6E2F\uFF08DCS\uFF09\u53CC\u6307\u4EE4\u4F53\u7CFB\u3001\u79BB\u7EBF\u7EC3\u4E60 / \u5728\u7EBF\u4E1A\u52A1\u53CC\u6A21\u5F0F\u3001\u5FC3\u8DF3\u4FDD\u6D3B\u4E0E\u65AD\u7EBF\u91CD\u8FDE\u3001\u591A\u4F1A\u8BDD\u7A97\u53E3\u3001\u76AE\u80A4\u968F DSH / \u7CFB\u7EDF\u8054\u52A8\u3002" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "skyterm-card-desc", children: [
      "\u4ED3\u5E93\uFF1A",
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: "https://github.com/ArberChang/SkyTerm", target: "_blank", rel: "noreferrer", children: "github.com/ArberChang/SkyTerm" }),
      " \xB7 MIT License"
    ] })
  ] });
}
function PluginDialog({ onClose, onPrint, onEmail, onFax }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Dialog, { title: "3in1 Printer \u63D2\u4EF6", onClose, width: 460, footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "eTerm \u7ECF\u5178\u4E09\u5408\u4E00\u5916\u8BBE\u63D2\u4EF6\uFF08\u6253\u5370 / \u90AE\u4EF6 / \u4F20\u771F\uFF09\u3002SkyTerm \u4E2D\u6253\u5370\u4E0E\u90AE\u4EF6\u4F7F\u7528\u6D4F\u89C8\u5668\u80FD\u529B\u5B9E\u73B0\uFF1B\u4F20\u771F\u9700\u5916\u63A5\u7F51\u5173\u3002" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-wizard-choices", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-wizard-card", onClick: () => {
        onPrint();
        onClose();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "\u6253\u5370\u5F53\u524D\u5C4F\u5E55" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u8C03\u7528\u7CFB\u7EDF\u6253\u5370\u5BF9\u8BDD\u6846" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-wizard-card", onClick: () => {
        onEmail();
        onClose();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "\u53D1\u9001\u7535\u5B50\u90AE\u4EF6" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u7528\u672C\u673A\u90AE\u4EF6\u5BA2\u6237\u7AEF\u53D1\u9001\u5F53\u524D\u5C4F\u5E55" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-wizard-card", onClick: onFax, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "\u4F20\u771F" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u672A\u914D\u7F6E\u4F20\u771F\u7F51\u5173" })
      ] })
    ] })
  ] });
}
function LogDialog({ entries, onClose, onRefresh }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Dialog,
    {
      title: "Log \u7A97\u53E3",
      onClose,
      width: 760,
      className: "skyterm-log-modal",
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-dialog-meta", children: [
          "\u5171 ",
          entries.length,
          " \u6761 \xB7 \u5BBF\u4E3B\u5BA1\u8BA1\u65E5\u5FD7\uFF08~/.dsh/skyterm-audit/audit.jsonl\uFF09+ \u5BA2\u6237\u7AEF\u4E8B\u4EF6"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onRefresh, children: "\u5237\u65B0" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-loglist", children: entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-empty", children: "\u6682\u65E0\u65E5\u5FD7\u3002" }) : entries.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-logline", "data-level": entry.level, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-logtime", children: formatDateTime(entry.ts) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-logsrc", children: entry.source === "host" ? "HOST" : "CLIENT" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-logtext", children: entry.text })
      ] }, idx)) })
    }
  );
}
var SHORTCUTS = [
  ["Enter", "\u6267\u884C\u6307\u4EE4 / \u786E\u8BA4\u5371\u9669\u6307\u4EE4"],
  ["Tab", "\u8865\u5168\u6307\u4EE4\u52A8\u8BCD\u524D\u7F00"],
  ["\u2191 / \u2193", "\u9009\u62E9\u5019\u9009\u52A8\u8BCD\uFF1B\u65E0\u5019\u9009\u65F6\u7FFB\u9605\u5386\u53F2"],
  ["Esc", "\u6536\u8D77\u5019\u9009 / \u5173\u95ED\u5BF9\u8BDD\u6846"],
  ["Insert", "\u5207\u6362\u63D2\u5165 / \u6539\u5199\u6A21\u5F0F"],
  ["Ctrl+N", "\u65B0\u5EFA\u4F1A\u8BDD\u7A97\u53E3"],
  ["Ctrl+P", "\u6253\u5370\u5F53\u524D\u5C4F\u5E55"],
  ["Ctrl+X / C / V", "\u526A\u5207 / \u590D\u5236 / \u7C98\u8D34\uFF08\u6307\u4EE4\u8F93\u5165\u6216\u7EC8\u7AEF\u9009\u533A\uFF09"],
  ["Ctrl+Z / Y", "\u64A4\u6D88 / \u6062\u590D"],
  ["Ctrl+\u6EDA\u8F6E / \u9009\u533A\u62D6\u62FD", "\u7EC8\u7AEF\u56DE\u770B\u3001\u9009\u62E9\u4E0E\u590D\u5236"]
];
function HelpDialog({ onClose }) {
  const [tab, setTab] = (0, import_react3.useState)("commands");
  const [query, setQuery] = (0, import_react3.useState)("");
  const filtered = (0, import_react3.useMemo)(() => {
    const q = query.trim().toUpperCase();
    if (!q) return ETERM_COMMANDS;
    return ETERM_COMMANDS.filter((c) => c.verb.includes(q) || c.name.toUpperCase().includes(q) || c.desc.toUpperCase().includes(q));
  }, [query]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    Dialog,
    {
      title: "\u5E2E\u52A9\u4E3B\u9898",
      onClose,
      width: 760,
      className: "skyterm-help-modal",
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-dialog-meta", children: [
        "\u6307\u4EE4\u4F9D\u636E\u4E2D\u56FD\u822A\u4FE1\u5B98\u65B9\u624B\u518C\u6574\u7406 \xB7 \u5171 ",
        ETERM_COMMANDS.length,
        " \u6761"
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-helptabs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-seg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-seg-btn", "data-active": tab === "commands", onClick: () => setTab("commands"), children: "\u6307\u4EE4\u5E2E\u52A9" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-seg-btn", "data-active": tab === "shortcuts", onClick: () => setTab("shortcuts"), children: "\u5FEB\u6377\u952E" })
          ] }),
          tab === "commands" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input skyterm-helpsearch", value: query, placeholder: "\u641C\u7D22\u52A8\u8BCD / \u4E2D\u6587\u540D / \u8BF4\u660E\uFF0C\u5982 AV\u3001\u8BA2\u5EA7\u3001\u503C\u673A", onChange: (e) => setQuery(e.target.value) }) : null
        ] }),
        tab === "commands" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-help-list", children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-empty", children: "\u672A\u627E\u5230\u5339\u914D\u7684\u6307\u4EE4\u3002" }) : filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-help-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-help-verb", children: c.verb }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-help-badge", children: c.domain === "res" ? "\u8BA2\u5EA7" : "\u79BB\u6E2F" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-help-main", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-help-name", children: [
              c.name,
              c.dangerous ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-help-danger", children: "\u5371\u9669" }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-help-desc", children: [
              c.desc,
              " \xB7 \u793A\u4F8B ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: c.example })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { className: "skyterm-help-syntax", children: c.syntax })
        ] }, `${c.domain}-${c.verb}`)) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-help-list", children: SHORTCUTS.map(([key, desc]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-shortcut-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("kbd", { className: "skyterm-kbd", children: key }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: desc })
        ] }, key)) })
      ]
    }
  );
}
var LCC_AIRLINES = [
  ["9C", "\u6625\u79CB\u822A\u7A7A"],
  ["PN", "\u897F\u90E8\u822A\u7A7A"],
  ["AQ", "\u4E5D\u5143\u822A\u7A7A"],
  ["KN", "\u4E2D\u56FD\u8054\u5408\u822A\u7A7A"],
  ["8L", "\u7965\u9E4F\u822A\u7A7A"],
  ["UQ", "\u4E4C\u9C81\u6728\u9F50\u822A\u7A7A"],
  ["FU", "\u798F\u5DDE\u822A\u7A7A"],
  ["GX", "\u5317\u90E8\u6E7E\u822A\u7A7A"],
  ["9H", "\u957F\u5B89\u822A\u7A7A"],
  ["GT", "\u6842\u6797\u822A\u7A7A"],
  ["Y8", "\u91D1\u9E4F\u822A\u7A7A"],
  ["LT", "\u9F99\u6C5F\u822A\u7A7A"]
];
function LccDialog({ onClose, onInsert }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Dialog, { title: "\u4F4E\u6210\u672C\u822A\u7A7A\u516C\u53F8", onClose, width: 460, footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" }), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "skyterm-card-desc", children: [
      "\u5E38\u89C1\u4F4E\u6210\u672C\u822A\u7A7A\u516C\u53F8\u4E8C\u5B57\u4EE3\u7801\u3002\u70B9\u51FB\u4E00\u884C\u628A ",
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: "CO:\u4EE3\u7801" }),
      " \u67E5\u8BE2\u6307\u4EE4\u63D2\u5165\u5230\u6307\u4EE4\u8F93\u5165\u6846\u3002"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "skyterm-lcclist", children: LCC_AIRLINES.map(([code, name]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "skyterm-airline", onClick: () => {
      onInsert(`CO:${code}`);
      onClose();
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-airline-code", children: code }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: name })
    ] }, code)) })
  ] });
}
function GpDialog({ onClose, onInsert, onLog }) {
  const [budgetNo, setBudgetNo] = (0, import_react3.useState)("");
  const [org, setOrg] = (0, import_react3.useState)("");
  const [date, setDate] = (0, import_react3.useState)("");
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    Dialog,
    {
      title: "\u653F\u5E9C\u91C7\u8D2D",
      onClose,
      width: 500,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-dialog-meta", children: "\u53C2\u6570\u4EC5\u5728\u672C\u7A97\u53E3\u5185\u4F7F\u7528\uFF0C\u4E0D\u5199\u5165\u914D\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u5173\u95ED" })
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "skyterm-card-desc", children: "\u653F\u5E9C\u91C7\u8D2D\u673A\u7968\u8F85\u52A9\u9762\u677F\uFF1A\u8BB0\u5F55\u672C\u6B21\u91C7\u8D2D\u7684\u9884\u7B97\u7F16\u53F7\u3001\u91C7\u8D2D\u5355\u4F4D\u4E0E\u51FA\u884C\u65E5\u671F\uFF0C\u53EF\u4E00\u952E\u63D2\u5165\u5230\u6307\u4EE4\u8F93\u5165\u6846\uFF0C\u968F\u540E\u5728\u4F1A\u8BDD\u4E2D\u63D0\u4EA4\u7ED9\u822A\u4FE1\u653F\u5E9C\u91C7\u8D2D\uFF08GP\uFF09\u4E1A\u52A1\u7CFB\u7EDF\u529E\u7406\u3002" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-form-stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u91C7\u8D2D\u7F16\u53F7 / \u9884\u7B97\u7F16\u53F7" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-gp-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input", value: budgetNo, onChange: (e) => setBudgetNo(e.target.value), placeholder: "\u5982 GP20260001" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", disabled: !budgetNo.trim(), onClick: () => onInsert(budgetNo.trim()), children: "\u63D2\u5165\u5230\u6307\u4EE4" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u91C7\u8D2D\u5355\u4F4D / \u90E8\u95E8" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-gp-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input", value: org, onChange: (e) => setOrg(e.target.value), placeholder: "\u9884\u7B97\u5355\u4F4D\u540D\u79F0\u6216\u4EE3\u7801" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", disabled: !org.trim(), onClick: () => onInsert(org.trim()), children: "\u63D2\u5165\u5230\u6307\u4EE4" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: "skyterm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "skyterm-field-label", children: "\u51FA\u884C\u65E5\u671F" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "skyterm-gp-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { className: "skyterm-input", value: date, onChange: (e) => setDate(e.target.value), placeholder: "\u5982 27DEC" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", disabled: !date.trim(), onClick: () => onInsert(date.trim()), children: "\u63D2\u5165\u5230\u6307\u4EE4" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "skyterm-dialog-meta", style: { marginRight: 0 }, children: [
            "\u63D0\u793A\uFF1A\u653F\u5E9C\u91C7\u8D2D\u4E1A\u52A1\u9700\u5DF2\u5F00\u901A\u822A\u4FE1 GP \u6743\u9650\uFF1B\u672C\u9762\u677F\u4E0D\u4EE3\u66FF GP \u6821\u9A8C\u3002",
            budgetNo || org || date ? " \u5DF2\u586B\u5199\u5185\u5BB9\u53EF\u590D\u5236\u5230\u6307\u4EE4\u3002" : "",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", style: { marginLeft: 8 }, onClick: () => onLog("\u653F\u5E9C\u91C7\u8D2D\u8F85\u52A9\u9762\u677F\uFF1A\u5DF2\u67E5\u770B\u586B\u5199\u5185\u5BB9"), children: "\u8BB0\u5F55\u5230\u65E5\u5FD7" })
          ] })
        ] })
      ]
    }
  );
}

// src/client/ParamSettings.tsx
var import_react4 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var STORAGE_KEY = "skyterm.params.settings.v1";
var DEFAULT_KEYS = [
  { func: "DUPLICATE_LINE", desc: "\u590D\u5236\u5F53\u524D\u884C", key: "Ctrl+L" },
  { func: "ERASE_ALL_EXCEPT_ATTRIBUTES", desc: "\u6E05\u5C4F\uFF08\u4E0D\u5305\u62EC\u5C5E\u6027\uFF09", key: "Ctrl+PageUp" },
  { func: "ERASE_ALL_INCLUDE_ATTRIBUTES", desc: "\u6E05\u5C4F\uFF08\u5305\u62EC\u5C5E\u6027\uFF09", key: "Ctrl+A" },
  { func: "ERASE_TO_LINEEND", desc: "\u6E05\u9664\u5230\u884C\u672B", key: "Ctrl+E" },
  { func: "ERASE_TO_SCREENEND", desc: "\u6E05\u9664\u5230\u5C4F\u5E55\u672B", key: "Ctrl+PageDown" },
  { func: "ERASE_WHOLELINE", desc: "\u5220\u9664\u5F53\u524D\u884C", key: "Ctrl+D" },
  { func: "FUNCTION1", desc: "FUNCTION1", key: "F1" },
  { func: "FUNCTION2", desc: "FUNCTION2", key: "F2" },
  { func: "FUNCTION3", desc: "FUNCTION3", key: "F3" },
  { func: "FUNCTION4", desc: "FUNCTION4", key: "F4" },
  { func: "FUNCTION5", desc: "FUNCTION5", key: "F5" }
];
var DEFAULT_BATCH = [
  { key: "Ctrl+F1", name: "HELP:\u8981\u67E5\u8BE2\u7684\u6307\u4EE4" },
  { key: "Ctrl+F2", name: "SI:\u5DE5\u4F5C\u53F7/\u5BC6\u7801\uFF08\u8BF7\u8865\u5145\uFF09" },
  { key: "Ctrl+F3", name: "\u5FEB\u901F\u8BA2\u4F4D\uFF08\u8BF7\u8865\u5145office\u53F7\uFF09" },
  { key: "Ctrl+F4", name: "\u56FD\u5185\u8BC1\u4EF6\u4FE1\u606F" },
  { key: "Ctrl+F5", name: "\u56FD\u9645\u8BC1\u4EF6\u4FE1\u606F" },
  { key: "Ctrl+F6", name: "EI\u7B7E\u6CE81" },
  { key: "Ctrl+F7", name: "EI\u7B7E\u6CE82" },
  { key: "Ctrl+F8", name: "\u4F2A\u51FA\u7968\u65F6\u9650\uFF08\u8BF7\u8865\u5145office\u53F7\uFF09" }
];
var DEFAULT_CITIES = [
  { name: "\u963F\u52D2\u6CF0", pinyin: "ALTAY", code: "AAT" },
  { name: "\u5174\u4E49", pinyin: "XINGYI", code: "ACX" },
  { name: "\u5B89\u5EB7", pinyin: "ANKANG", code: "AKA" },
  { name: "\u5965\u514B\u5170", pinyin: "AUCKLAND", code: "AKL" },
  { name: "\u963F\u514B\u82CF", pinyin: "AKSU", code: "AKU" },
  { name: "\u963F\u62C9\u6728\u56FE", pinyin: "ALMATY", code: "ALA" },
  { name: "\u963F\u59C6\u65AF\u7279\u4E39", pinyin: "AMSTERDAM", code: "AMS" },
  { name: "\u5B89\u514B\u96F7\u5947", pinyin: "ANCHORAGE", code: "ANC" },
  { name: "\u978D\u5C71", pinyin: "ANSHAN", code: "AOG" },
  { name: "\u5B89\u5E86", pinyin: "ANQING", code: "AQG" },
  { name: "\u5B89\u9633", pinyin: "ANYANG", code: "AYN" },
  { name: "\u5B89\u987A", pinyin: "ANSHUN", code: "AVA" },
  { name: "\u5305\u5934", pinyin: "BAOTOU", code: "BAV" },
  { name: "\u868C\u57E0", pinyin: "BENGBU", code: "BFU" },
  { name: "\u5317\u6D77", pinyin: "BEIHAI", code: "BHY" },
  { name: "\u66FC\u8C37", pinyin: "BANGKOK", code: "BKK" },
  { name: "\u90A6\u8FBE", pinyin: "CHANGDU", code: "BPX" },
  { name: "\u5E03\u62C9\u683C\u7EF4\u7533\u65AF\u514B", pinyin: "BLAGOVESCHENSK", code: "BQS" },
  { name: "\u5E03\u9C81\u585E\u5C14", pinyin: "BRUSSELS", code: "BRU" }
];
var DEFAULT_AIRLINES = [
  { cn: "\u963F\u83B1\u6069\u65AF\u822A\u7A7A\u516C\u53F8", en: "ALLIANCE", code: "3J" },
  { cn: "\u897F\u5948\u822A\u7A7A\u516C\u53F8", en: "AIR SINAI", code: "4D" },
  { cn: "\u5317\u90E8\u822A\u7A7A\u516C\u53F8", en: "AIR NORTH", code: "4N" },
  { cn: "\u822A\u592B\u822A\u7A7A\u516C\u53F8", en: "VOYAGEUR AIRWAYS", code: "4V" },
  { cn: "\u5317\u6781\u5708\u822A\u7A7A\u670D\u52A1\u516C\u53F8", en: "ARCTIC CIRCLE AIR", code: "5F" },
  { cn: "\u73BB\u5229\u7EF4\u4E9A\u822A\u7A7A\u516C\u53F8", en: "AEROSUR", code: "5L" },
  { cn: "\u8054\u5408\u5305\u88F9\u516C\u53F8", en: "UNITED PARCEL SERVICE", code: "5X" },
  { cn: "\u963F\u7EF4\u4E9A\u514B\u8428\u822A\u7A7A\u516C\u53F8", en: "AVIACSA", code: "6A" },
  { cn: "\u9A6C\u5C14\u83AB\u822A\u7A7A\u516C\u53F8", en: "MALMO AVIATION", code: "6E" },
  { cn: "\u4E4C\u514B\u5170\u822A\u7A7A\u516C\u53F8", en: "AIR UKRAINE", code: "6U" },
  { cn: "\u7EF4\u52A0\u65AF\u822A\u7A7A\u516C\u53F8", en: "AIR VEGAS", code: "6V" },
  { cn: "\u5C3C\u52A0\u62C9\u74DC\u822A\u7A7A\u516C\u53F8", en: "NICARAGUENSES DE AVIAC", code: "6Y" },
  { cn: "\u51A0\u519B\u822A\u7A7A\u516C\u53F8", en: "FIRST AIR", code: "7F" },
  { cn: "\u7EAA\u5143\u822A\u7A7A\u516C\u53F8", en: "ERA AVIATION", code: "7H" },
  { cn: "\u4E07\u80FD\u6377\u8FD0\u516C\u53F8", en: "GP EXPRESS AIRLINES", code: "8G" },
  { cn: "\u5854\u5C14\u55B7\u6C14\u822A\u7A7A\u516C\u53F8", en: "JET ALL", code: "8J" },
  { cn: "\u585E\u5C14\u822A\u7A7A\u516C\u53F8", en: "SAL AIR", code: "8S" },
  { cn: "\u5927\u897F\u6D0B\u822A\u7A7A\u516C\u53F8", en: "AIR ATLANTIC", code: "9A" },
  { cn: "\u5409\u5C14\u822A\u7A7A\u516C\u53F8", en: "GILL AIRWAYS", code: "9C" }
];
var DEFAULT_SETTINGS = {
  general: {
    sealCallback: true,
    viewNews: true,
    ringOnMessage: true,
    startMinimized: false,
    showSplash: true,
    testMode: false,
    startAi: false,
    autoUpdate: true,
    monitorPrinter: true,
    maxHistoryScreens: 20
  },
  user: { username: "", authMode: "\u5BC6\u7801\u8BA4\u8BC1", secureTransport: true, remember: true, server: "119.254.234.92", port: 443, servers: ["119.254.234.92"] },
  proxy: { enabled: false, noAuth: true, username: "", remember: false, type: "Socks5", host: "", port: 1080 },
  mail: { useOutlook: true, noAuth: true, username: "", remember: false, smtpHost: "", smtpPort: 25 },
  db: { noAuth: true, username: "", remember: false, dsn: "", table: "", useBackend: false, host: "", database: "", user: "" },
  printer: { mode: "\u672C\u5730\u76F4\u63A5\u6253\u5370", fontSize: 50, port: "LPT1", model: "\u7C7B\u578B8(BSP)", fullScreen: false, toFile: false, filePath: "", overwrite: false, printServer: false, netHost: "172.20.2.87", netPort: 5e4 },
  keys: DEFAULT_KEYS,
  batch: { bindings: DEFAULT_BATCH, draftContent: "" },
  worklog: { perSession: false, disabled: true, recordTime: true, target: "\u6587\u4EF6", defaultName: true, fileName: "2026_12_29.log", defaultPath: true, path: "D:\\Program Files (x86)\\Travelsky\\eTerm3", overwrite: true },
  cities: DEFAULT_CITIES,
  airlines: DEFAULT_AIRLINES,
  appearance: { fontFamily: "", fontSize: 15, foreground: "#33ff33", background: "#000000" }
};
function loadParamSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      general: { ...DEFAULT_SETTINGS.general, ...parsed.general ?? {} },
      user: { ...DEFAULT_SETTINGS.user, ...parsed.user ?? {} },
      proxy: { ...DEFAULT_SETTINGS.proxy, ...parsed.proxy ?? {} },
      mail: { ...DEFAULT_SETTINGS.mail, ...parsed.mail ?? {} },
      db: { ...DEFAULT_SETTINGS.db, ...parsed.db ?? {} },
      printer: { ...DEFAULT_SETTINGS.printer, ...parsed.printer ?? {} },
      keys: Array.isArray(parsed.keys) && parsed.keys.length > 0 ? parsed.keys : DEFAULT_KEYS,
      batch: { ...DEFAULT_SETTINGS.batch, ...parsed.batch ?? {} },
      worklog: { ...DEFAULT_SETTINGS.worklog, ...parsed.worklog ?? {} },
      cities: Array.isArray(parsed.cities) && parsed.cities.length > 0 ? parsed.cities : DEFAULT_CITIES,
      airlines: Array.isArray(parsed.airlines) && parsed.airlines.length > 0 ? parsed.airlines : DEFAULT_AIRLINES,
      appearance: { ...DEFAULT_SETTINGS.appearance, ...parsed.appearance ?? {} }
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
  }
}
var TREE = [
  { id: "general", label: "\u5168\u5C40\u53C2\u6570\u914D\u7F6E", depth: 0, hasChildren: true },
  { id: "users-info", label: "\u7528\u6237\u3001\u4EE3\u7406\u670D\u52A1\u5668\u8BBE\u5B9A", depth: 1, hasChildren: true },
  { id: "user", label: "\u7528\u6237\u8BBE\u5B9A", depth: 2 },
  { id: "proxy", label: "\u4EE3\u7406\u670D\u52A1\u5668\u8BBE\u5B9A", depth: 2 },
  { id: "mail-info", label: "\u90AE\u4EF6\u3001\u6570\u636E\u5E93\u8BBE\u5B9A", depth: 1, hasChildren: true },
  { id: "mail", label: "\u90AE\u4EF6\u8BBE\u5B9A", depth: 2 },
  { id: "db", label: "\u6570\u636E\u5E93\u8BBE\u5B9A", depth: 2 },
  { id: "printer", label: "\u672C\u5730\u6253\u5370\u8BBE\u5B9A", depth: 1 },
  { id: "keyboard-info", label: "\u952E\u76D8\u8BBE\u5B9A", depth: 1, hasChildren: true },
  { id: "keyboard", label: "\u952E\u76D8\u8BBE\u5B9A", depth: 2 },
  { id: "batch", label: "\u6279\u5904\u7406\u8BBE\u5B9A", depth: 2 },
  { id: "worklog", label: "\u5DE5\u4F5C\u65E5\u5FD7\u8BBE\u5B9A", depth: 1 },
  { id: "cities", label: "\u57CE\u5E02\u4EE3\u7801\u8BBE\u5B9A", depth: 1 },
  { id: "airlines", label: "\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u8BBE\u5B9A", depth: 1 },
  { id: "session-info", label: "Session\u53C2\u6570\u8BBE\u5B9A", depth: 1, hasChildren: true },
  { id: "session1-info", label: "Session1 \u53C2\u6570\u8BBE\u5B9A", depth: 2, hasChildren: true },
  { id: "session-print", label: "\u6253\u5370\u8BBE\u5B9A", depth: 3 },
  { id: "session-font", label: "\u5B57\u4F53/\u989C\u8272\u8BBE\u5B9A", depth: 3 }
];
function Check({ label, checked, onChange, disabled = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "skyterm-check", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { type: "checkbox", checked, disabled, onChange: (e) => onChange(e.target.checked) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: label })
  ] });
}
function Field({ label, children, wide = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: `skyterm-ps-field${wide ? " skyterm-ps-field-wide" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-field-label", children: label }),
    children
  ] });
}
function NumInput({ value, onChange, min = 0, max = 999999, width }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "input",
    {
      className: "skyterm-input",
      style: width ? { maxWidth: width } : void 0,
      type: "number",
      min,
      max,
      value,
      onChange: (e) => onChange(Number(e.target.value) || 0)
    }
  );
}
function ParamSettingsDialog({ onClose, onLog, initialPage, onAppearance }) {
  const [settings, setSettings] = (0, import_react4.useState)(loadParamSettings);
  const [page, setPage] = (0, import_react4.useState)(initialPage ?? "general");
  const [dirty, setDirty] = (0, import_react4.useState)(false);
  const [passwords, setPasswords] = (0, import_react4.useState)({});
  const setSlice = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };
  const password = (name) => passwords[name] ?? "";
  const setPassword = (name, value) => {
    setPasswords((prev) => ({ ...prev, [name]: value }));
    setDirty(true);
  };
  const apply2 = () => {
    saveSettings(settings);
    setDirty(false);
    onLog?.("\u53C2\u6570\u8BBE\u7F6E\u5DF2\u5E94\u7528\u5230\u672C\u673A");
  };
  const confirm2 = () => {
    saveSettings(settings);
    setDirty(false);
    onClose();
  };
  const content = (() => {
    switch (page) {
      case "general":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GeneralPage, { value: settings.general, onChange: (v) => setSlice("general", v) });
      case "users-info":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(UsersInfoPage, {});
      case "user":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(UserPage, { value: settings.user, onChange: (v) => setSlice("user", v), password: password("user"), onPassword: (v) => setPassword("user", v) });
      case "proxy":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ProxyPage, { value: settings.proxy, onChange: (v) => setSlice("proxy", v), password: password("proxy"), onPassword: (v) => setPassword("proxy", v) });
      case "mail-info":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(MailInfoPage, {});
      case "mail":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(MailPage, { value: settings.mail, onChange: (v) => setSlice("mail", v), password: password("mail"), onPassword: (v) => setPassword("mail", v) });
      case "db":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(DbPage, { value: settings.db, onChange: (v) => setSlice("db", v), password: password("db"), onPassword: (v) => setPassword("db", v) });
      case "printer":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PrinterPage, { value: settings.printer, onChange: (v) => setSlice("printer", v) });
      case "keyboard-info":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(KeyboardInfoPage, {});
      case "keyboard":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(KeyboardPage, { value: settings.keys, onChange: (v) => setSlice("keys", v) });
      case "batch":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BatchPage, { value: settings.batch, onChange: (v) => setSlice("batch", v) });
      case "worklog":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(WorklogPage, { value: settings.worklog, onChange: (v) => setSlice("worklog", v) });
      case "cities":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          ColumnListPage,
          {
            title: "\u57CE\u5E02\u4EE3\u7801",
            columns: ["\u57CE\u5E02\u540D\u5B57", "\u57CE\u5E02\u62FC\u97F3", "\u4E09\u5B57\u7801"],
            rows: settings.cities.map((c) => [c.name, c.pinyin, c.code]),
            onChange: (rows) => setSlice("cities", rows.map((r) => ({ name: r[0] ?? "", pinyin: r[1] ?? "", code: r[2] ?? "" }))),
            onSave: apply2
          }
        );
      case "airlines":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          ColumnListPage,
          {
            title: "\u822A\u7A7A\u516C\u53F8\u4EE3\u7801",
            columns: ["\u822A\u7A7A\u516C\u53F8\u4E2D\u6587\u540D\u79F0", "\u822A\u7A7A\u516C\u53F8\u82F1\u6587\u540D\u79F0", "\u4E8C\u5B57\u4EE3\u7801"],
            rows: settings.airlines.map((a) => [a.cn, a.en, a.code]),
            onChange: (rows) => setSlice("airlines", rows.map((r) => ({ cn: r[0] ?? "", en: r[1] ?? "", code: r[2] ?? "" }))),
            onSave: apply2
          }
        );
      case "session-info":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "Session \u53C2\u6570\u8BBE\u5B9A" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "notepad", size: 30 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "Session \u53C2\u6570\u8BBE\u5B9A" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u53EF\u5BF9\u4E0D\u540C Session \u5206\u522B\u8BBE\u7F6E\u6253\u5370\u4E0E\u5B57\u4F53\u989C\u8272\u3002\u5F53\u524D\u7248\u672C\u63D0\u4F9B Session1 \u7684\u300C\u6253\u5370\u8BBE\u5B9A\u300D\u4E0E\u300C\u5B57\u4F53/\u989C\u8272\u8BBE\u5B9A\u300D\u3002" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u8BF7\u5728\u5DE6\u4FA7\u5C55\u5F00 Session1 \u53C2\u6570\u8BBE\u5B9A\u540E\u9009\u62E9\u5BF9\u5E94\u9879\u76EE\u3002" })
            ] })
          ] })
        ] });
      case "session1-info":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "Session1 \u53C2\u6570\u8BBE\u5B9A" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "settings", size: 30 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "Session1 \u53C2\u6570\u8BBE\u5B9A" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u8BF7\u9009\u62E9\u5DE6\u4FA7\u7684\u300C\u6253\u5370\u8BBE\u5B9A\u300D\u6216\u300C\u5B57\u4F53/\u989C\u8272\u8BBE\u5B9A\u300D\u3002" })
            ] })
          ] })
        ] });
      case "session-print":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "Session1 \u6253\u5370\u8BBE\u5B9A" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "print", size: 30 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "Session1 \u6253\u5370\u8BBE\u5B9A" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { children: [
                "\u5F53\u524D Session1 \u7684\u6253\u5370\u8F93\u51FA\u6CBF\u7528\u300C\u672C\u5730\u6253\u5370\u8BBE\u5B9A\u300D\uFF1A",
                settings.printer.mode,
                " \xB7 ",
                settings.printer.port,
                " \xB7 ",
                settings.printer.model,
                "\u3002"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u5982\u9700\u66F4\u6539\uFF0C\u8BF7\u5230\u5DE6\u4FA7\u300C\u672C\u5730\u6253\u5370\u8BBE\u5B9A\u300D\u3002" })
            ] })
          ] })
        ] });
      case "session-font":
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          FontColorPage,
          {
            worklog: settings.worklog,
            onWorklogChange: (v) => setSlice("worklog", v),
            appearance: settings.appearance,
            onAppearanceChange: (next, applied) => {
              setSlice("appearance", next);
              if (applied) onAppearance?.(next);
            }
          }
        );
    }
  })();
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    Dialog,
    {
      title: "\u53C2\u6570\u8BBE\u7F6E",
      onClose,
      width: 900,
      className: "skyterm-paramsettings",
      footer: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-dialog-meta", children: "\u517C\u5BB9 eTerm 3 \u53C2\u6570\u8BBE\u7F6E \xB7 \u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668 \xB7 \u5BC6\u7801\u4EC5\u672C\u6B21\u4F1A\u8BDD\u5185\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", disabled: !dirty, onClick: apply2, children: "\u5E94\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: confirm2, children: "\u786E\u5B9A" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-layout", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("nav", { className: "skyterm-ps-tree", "aria-label": "\u53C2\u6570\u8BBE\u7F6E\u5BFC\u822A", children: TREE.map((node) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            type: "button",
            className: "skyterm-ps-treeitem",
            "data-depth": node.depth,
            "data-active": page === node.id,
            "data-group": node.hasChildren === true,
            onClick: () => setPage(node.id),
            children: [
              node.hasChildren === true ? "\u25BE " : node.depth > 0 ? "\xB7 " : "",
              node.label
            ]
          },
          node.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-content", children: content })
      ] })
    }
  );
}
function GeneralPage({ value, onChange }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-page skyterm-ps-general", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-checks", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u5C01\u53E3\u56DE\u8C03", checked: value.sealCallback, onChange: (v) => set({ sealCallback: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u67E5\u770B\u65B0\u95FB", checked: value.viewNews, onChange: (v) => set({ viewNews: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BAF\u606F\u5230\u8FBE\u65F6\u54CD\u94C3\u63D0\u793A", checked: value.ringOnMessage, onChange: (v) => set({ ringOnMessage: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u7CFB\u7EDF\u542F\u52A8\u540E\u7A97\u4F53\u6700\u5C0F\u5316", checked: value.startMinimized, disabled: true, onChange: (v) => set({ startMinimized: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u663E\u793A\u542F\u52A8\u753B\u9762", checked: value.showSplash, onChange: (v) => set({ showSplash: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u6D4B\u8BD5\u6A21\u5F0F", checked: value.testMode, disabled: true, onChange: (v) => set({ testMode: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u542F\u52A8AI\u529F\u80FD", checked: value.startAi, onChange: (v) => set({ startAi: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u542F\u52A8\u81EA\u52A8\u66F4\u65B0", checked: value.autoUpdate, onChange: (v) => set({ autoUpdate: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4E0D\u76D1\u63A7\u6253\u5370\u673A\u72B6\u6001", checked: value.monitorPrinter, onChange: (v) => set({ monitorPrinter: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-numrow", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.maxHistoryScreens, min: 1, max: 999, onChange: (n) => set({ maxHistoryScreens: n }), width: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55\u7684\u6700\u5927\u5C4F\u5E55\u6570" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-logo", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-logo-cn", children: "\u4E2D\u56FD\u822A\u4FE1" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-logo-en", children: "TravelSky" })
    ] })
  ] }) });
}
function DescCard({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-descpage", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-card", children }) });
}
function UsersInfoPage() {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "\u5728\u8BE5\u5904\u60A8\u53EF\u4EE5\u8FDB\u884C\u5982\u4E0B\u8BBE\u7F6E\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "sysparams", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "1\u3001\u7528\u6237\u8BBE\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "eTerm \u8F6F\u4EF6\u7684\u8BA4\u8BC1\u65B9\u5F0F\u6709\u53E3\u4EE4\u65B9\u5F0F\u548C\u5730\u5740\u65B9\u5F0F\u4E24\u79CD\uFF1A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u53E3\u4EE4\u8BA4\u8BC1\u65B9\u5F0F\uFF1AeTerm \u542F\u52A8\u540E\u5219\u4F1A\u5F39\u51FA\u201C\u8F93\u5165\u7528\u6237\u540D\u548C\u5BC6\u7801\u201D\u5BF9\u8BDD\u6846\u8BE2\u95EE\u7528\u6237\u7684\u7528\u6237\u540D\u548C\u5BC6\u7801\uFF0C\u8F93\u5165\u6B63\u786E\u7684\u7528\u6237\u540D\u548C\u5BC6\u7801\u540E\uFF0CeTerm \u5C06\u4E0E\u8BA4\u8BC1\u670D\u52A1\u5668\u8FDB\u884C\u8FDE\u63A5\u3002" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u5730\u5740\u8BA4\u8BC1\u65B9\u5F0F\uFF1AeTerm \u5728\u542F\u52A8\u540E\u81EA\u52A8\u4E0E\u901A\u4FE1\u670D\u52A1\u5668\u8FDB\u884C\u8FDE\u63A5\u3002" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "connect", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "2\u3001\u4EE3\u7406\u670D\u52A1\u5668\u8BBE\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u7528\u6237\u53EF\u4EE5\u9009\u62E9\u662F\u5426\u4F7F\u7528\u4EE3\u7406\u670D\u52A1\u5668\u8FDB\u884C\u8FDE\u63A5\uFF0C\u5E76\u5BF9\u4EE3\u7406\u670D\u52A1\u5668\u8FDB\u884C\u76F8\u5E94\u8BBE\u7F6E\u3002" })
      ] })
    ] })
  ] });
}
function MailInfoPage() {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "\u5728\u8BE5\u5904\u60A8\u53EF\u4EE5\u8FDB\u884C\u5982\u4E0B\u8BBE\u7F6E\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "mail", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "1\u3001\u7535\u5B50\u90AE\u4EF6\u8BBE\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u60A8\u53EF\u4EE5\u9009\u62E9\u4F7F\u7528 Outlook \u4F5C\u4E3A\u9ED8\u8BA4\u90AE\u4EF6\u7CFB\u7EDF\uFF0C\u5176\u4ED6\u90AE\u4EF6\u7CFB\u7EDF\u6682\u4E0D\u652F\u6301\u3002" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u5982\u679C\u60A8\u9700\u8981\u4F7F\u7528 eTerm \u5BA2\u6237\u7AEF\u53D1\u9001\u90AE\u4EF6\uFF0C\u8BF7\u60A8\u5728 eTerm \u7684\u90AE\u4EF6\u5BA2\u6237\u7AEF\u4E2D\u8FDB\u884C\u8BBE\u7F6E\u3002" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "sysparams", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "2\u3001\u6570\u636E\u5E93\u8BBE\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u5982\u679C\u60A8\u5728\u5DE5\u4F5C\u65E5\u5FD7\u4E2D\u9009\u62E9\u4E86\u8BB0\u5F55\u5230\u6570\u636E\u5E93\uFF0C\u8BF7\u60A8\u5728\u8BE5\u5904\u8BBE\u7F6E\u6570\u636E\u5E93\u7684\u76F8\u5173\u4FE1\u606F\u3002" })
      ] })
    ] })
  ] });
}
function KeyboardInfoPage() {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(DescCard, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-desc-title", children: "\u5728\u8BE5\u5904\u60A8\u53EF\u4EE5\u8FDB\u884C\u5982\u4E0B\u8BBE\u7F6E\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "notepad", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "1\u3001\u529F\u80FD - \u952E\u503C\u8BBE\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u7528\u6237\u53EF\u4EE5\u5BF9\u5DF2\u6709\u529F\u80FD\u5B9A\u4E49\u65B0\u7684\u952E\u503C\u6216\u5BF9\u5DF2\u6709\u529F\u80FD\u7684\u952E\u503C\u8FDB\u884C\u4FEE\u6539\u6216\u5220\u9664\u3002" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-desc-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-ps-desc-icon", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "notepad", size: 30 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: "2\u3001\u547D\u4EE4\u7EC4 - \u952E\u503C\u8BBE\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u7528\u6237\u53EF\u4EE5\u8BBE\u7F6E\u957F\u5EA6\u5C0F\u4E8E 1920\uFF08\u6BCF\u4E2A\u6C49\u5B57\u7684\u957F\u5EA6\u4E3A 2\uFF09\u7684\u5B57\u7B26\u4E32\u4F5C\u4E3A\u4E00\u4E2A\u81EA\u5B9A\u4E49\u952E\uFF0C\u4E5F\u53EF\u4EE5\u5B9A\u4E49\u7279\u6B8A\u529F\u80FD\u952E\u3002" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "\u4F8B\u5982\uFF0C\u5373\u53EF\u4EE5\u5B9A\u4E49\u4E00\u4E9B\u5982 DA\u3001SI\u3001SO \u7B49\u5E38\u7528\u7684\u547D\u4EE4\uFF0C\u4E5F\u53EF\u4EE5\u5B9A\u4E49 XMIT \u952E\u3002" })
      ] })
    ] })
  ] });
}
function UserPage({ value, onChange, password, onPassword }) {
  const [message, setMessage] = (0, import_react4.useState)("");
  const set = (patch) => onChange({ ...value, ...patch });
  const servers = value.servers.length > 0 ? value.servers : [value.server];
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "skyterm-ps-note", children: "eTerm \u517C\u5BB9\u7684\u767B\u5F55\u53C2\u6570\uFF08\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\uFF1B\u5BC6\u7801\u53EA\u5728\u672C\u6B21\u4F1A\u8BDD\u5185\u5B58\u4E2D\uFF0C\u4E0D\u843D\u76D8\uFF09\u3002SkyTerm \u5B9E\u9645\u8FDE\u63A5\u4E3B\u673A\u8BF7\u5728\u300C\u8BBE\u7F6E \u2192 SkyTerm \u2192 \u8FDC\u7A0B\u670D\u52A1\u5668\u300D\u4E2D\u767B\u8BB0\u3002" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u8BA4\u8BC1" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7528\u6237\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: value.username, onChange: (e) => set({ username: e.target.value }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5BC6\u7801", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", type: "password", value: password, autoComplete: "off", onChange: (e) => onPassword(e.target.value) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u4F4F\u5BC6\u7801\uFF0C\u4E0B\u6B21\u767B\u9646\u4E0D\u518D\u8F93\u5165", checked: value.remember, onChange: (v) => set({ remember: v }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u8BA4\u8BC1\u6A21\u5F0F", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", value: value.authMode, onChange: (e) => set({ authMode: e.target.value }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "\u5BC6\u7801\u8BA4\u8BC1", children: "\u5BC6\u7801\u8BA4\u8BC1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "\u5730\u5740\u8BA4\u8BC1", children: "\u5730\u5740\u8BA4\u8BC1" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("label", { className: "skyterm-ps-inlinecheck", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u5B89\u5168\u4F20\u8F93", checked: value.secureTransport, onChange: (v) => set({ secureTransport: v }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Field, { label: "\u670D\u52A1\u5668\u5730\u5740", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", list: "skyterm-ps-servers", value: value.server, onChange: (e) => set({ server: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("datalist", { id: "skyterm-ps-servers", children: servers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: s }, s)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7AEF\u53E3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.port, min: 1, max: 65535, onChange: (n) => set({ port: n }), width: 96 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
        const server = value.server.trim();
        if (!server) return;
        const next = [.../* @__PURE__ */ new Set([server, ...servers])];
        set({ servers: next });
        setMessage(`\u5DF2\u6DFB\u52A0\u670D\u52A1\u5668 ${server}`);
      }, children: "\u6DFB\u52A0\u670D\u52A1\u5668(A)" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
        const server = value.server.trim();
        if (!servers.includes(server)) {
          setMessage("\u5F53\u524D\u670D\u52A1\u5668\u5730\u5740\u4E0D\u5728\u5217\u8868\u4E2D\uFF0C\u65E0\u6CD5\u8BBE\u4E3A\u9ED8\u8BA4\u503C");
          return;
        }
        set({ servers: [server, ...servers.filter((s) => s !== server)] });
        setMessage(`\u5DF2\u5C06 ${server} \u8BBE\u4E3A\u9ED8\u8BA4\u503C`);
      }, children: "\u8BBE\u4E3A\u9ED8\u8BA4\u503C(P)" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
        const server = value.server.trim();
        const next = servers.filter((s) => s !== server);
        set({ servers: next, server: next[0] ?? "" });
        setMessage(`\u5DF2\u5220\u9664\u670D\u52A1\u5668 ${server}`);
      }, children: "\u5220\u9664\u5F53\u524D\u670D\u52A1\u5668(D)" })
    ] }),
    message ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-hint", children: message }) : null
  ] });
}
function ProxyPage({ value, onChange, password, onPassword }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u4EE3\u7406\u670D\u52A1\u5668\u8BBE\u5B9A\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4F7F\u7528\u4EE3\u7406\u670D\u52A1\u5668", checked: value.enabled, onChange: (v) => set({ enabled: v }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", disabled: !value.enabled, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u8BA4\u8BC1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4E0D\u9700\u8981\u8BA4\u8BC1", checked: value.noAuth, onChange: (v) => set({ noAuth: v }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7528\u6237\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: !value.enabled || value.noAuth, value: value.username, onChange: (e) => set({ username: e.target.value }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5BC6\u7801", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", type: "password", disabled: !value.enabled || value.noAuth, value: password, onChange: (e) => onPassword(e.target.value) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u4F4F\u5BC6\u7801\uFF0C\u4E0B\u6B21\u767B\u9646\u4E0D\u518D\u8F93\u5165", checked: value.remember, disabled: !value.enabled || value.noAuth, onChange: (v) => set({ remember: v }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u4EE3\u7406\u7C7B\u578B", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", disabled: !value.enabled, value: value.type, onChange: (e) => set({ type: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "Socks5" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "HTTP" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "Socks4" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u670D\u52A1\u5668\u5730\u5740", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: !value.enabled, value: value.host, onChange: (e) => set({ host: e.target.value }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7AEF\u53E3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.port, min: 1, max: 65535, onChange: (n) => set({ port: n }), width: 96 }) })
      ] })
    ] })
  ] });
}
function MailPage({ value, onChange, password, onPassword }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u7535\u5B50\u90AE\u4EF6\u8BBE\u5B9A\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4F7F\u7528 Outlook", checked: value.useOutlook, onChange: (v) => set({ useOutlook: v }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", disabled: value.useOutlook, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u8BA4\u8BC1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4E0D\u9700\u8981\u8BA4\u8BC1", checked: value.noAuth, onChange: (v) => set({ noAuth: v }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7528\u6237\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: value.useOutlook || value.noAuth, value: value.username, onChange: (e) => set({ username: e.target.value }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5BC6\u7801", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", type: "password", disabled: value.useOutlook || value.noAuth, value: password, onChange: (e) => onPassword(e.target.value) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u4F4F\u5BC6\u7801\uFF0C\u4E0B\u6B21\u767B\u9646\u4E0D\u518D\u8F93\u5165", checked: value.remember, disabled: value.useOutlook || value.noAuth, onChange: (v) => set({ remember: v }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "SMTP\u670D\u52A1\u5668\u5730\u5740", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: value.useOutlook, value: value.smtpHost, onChange: (e) => set({ smtpHost: e.target.value }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7AEF\u53E3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.smtpPort, min: 1, max: 65535, onChange: (n) => set({ smtpPort: n }), width: 96 }) })
      ] })
    ] })
  ] });
}
function DbPage({ value, onChange, password, onPassword }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u6570\u636E\u5E93\u8BBE\u5B9A\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u8BA4\u8BC1" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4E0D\u9700\u8981\u8BA4\u8BC1", checked: value.noAuth, onChange: (v) => set({ noAuth: v }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7528\u6237\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: value.noAuth, value: value.username, onChange: (e) => set({ username: e.target.value }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5BC6\u7801", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", type: "password", disabled: value.noAuth, value: password, onChange: (e) => onPassword(e.target.value) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u4F4F\u5BC6\u7801\uFF0C\u4E0B\u6B21\u767B\u9646\u4E0D\u518D\u8F93\u5165", checked: value.remember, disabled: value.noAuth, onChange: (v) => set({ remember: v }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6570\u636E\u6E90(DSN)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: value.dsn, onChange: (e) => set({ dsn: e.target.value }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u8868\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: value.table, onChange: (e) => set({ table: e.target.value }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u540E\u53F0\u6570\u636E\u5E93\u8BBE\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4F7F\u7528\u540E\u53F0\u6570\u636E\u5E93", checked: value.useBackend, onChange: (v) => set({ useBackend: v }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u670D\u52A1\u5668", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: !value.useBackend, value: value.host, onChange: (e) => set({ host: e.target.value }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6570\u636E\u5E93", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: !value.useBackend, value: value.database, onChange: (e) => set({ database: e.target.value }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7528\u6237\u540D", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: !value.useBackend, value: value.user, onChange: (e) => set({ user: e.target.value }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5BC6\u7801", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", type: "password", disabled: !value.useBackend, value: password, onChange: (e) => onPassword(e.target.value) }) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function PrinterPage({ value, onChange }) {
  const set = (patch) => onChange({ ...value, ...patch });
  const fileRef = (0, import_react4.useRef)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u6253\u5370\u673A\u53CA\u76F8\u5173\u8BBE\u5B9A\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6253\u5370\u6A21\u5F0F", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", value: value.mode, onChange: (e) => set({ mode: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u672C\u5730\u76F4\u63A5\u6253\u5370" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u7F51\u7EDC\u6253\u5370" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u6253\u5370\u5230\u6587\u4EF6" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-field-label", style: { alignSelf: "center" }, children: "\u5B57\u4F53\u5927\u5C0F\uFF1A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.fontSize, min: 6, max: 200, onChange: (n) => set({ fontSize: n }), width: 96 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6253\u5370\u7AEF\u53E3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", value: value.port, onChange: (e) => set({ port: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "LPT1" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "LPT2" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "COM1" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "USB001" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => set({ port: value.port === "LPT1" ? "USB001" : "LPT1" }), children: "Com \u7AEF\u53E3\u8BBE\u5B9A" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6253\u5370\u673A\u578B\u53F7", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", value: value.model, onChange: (e) => set({ model: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u7C7B\u578B8(BSP)" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u7C7B\u578B4(BSP)" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u901A\u7528\u6253\u5370\u673A" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => set({ mode: "\u672C\u5730\u76F4\u63A5\u6253\u5370" }), children: "IER \u8BBE\u5B9A" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-inlinechecks", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u5168\u5C4F\u5E55", checked: value.fullScreen, onChange: (v) => set({ fullScreen: v }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8F93\u51FA\u5230\u6587\u4EF6", checked: value.toFile, onChange: (v) => set({ toFile: v }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => fileRef.current?.click(), children: "\u6D4F\u89C8\u2026" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: fileRef, type: "file", style: { display: "none" }, onChange: (e) => {
          const f = e.target.files?.[0];
          if (f) set({ filePath: f.name, toFile: true });
          e.target.value = "";
        } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: value.filePath, placeholder: "\u8F93\u51FA\u6587\u4EF6\u8DEF\u5F84\uFF08\u6D4F\u89C8\u9009\u62E9\u540E\u663E\u793A\u6587\u4EF6\u540D\uFF09", onChange: (e) => set({ filePath: e.target.value }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-inlinechecks", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8986\u76D6\u5DF2\u5B58\u5728\u7684\u6587\u4EF6", checked: value.overwrite, onChange: (v) => set({ overwrite: v }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u6253\u5370\u673A\u670D\u52A1\u5668", checked: value.printServer, onChange: (v) => set({ printServer: v }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { children: "\u672C\u5730\u7F51\u7EDC\u6253\u5370\u8BBE\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u670D\u52A1\u5668\u5730\u5740", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: value.netHost, onChange: (e) => set({ netHost: e.target.value }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u7AEF\u53E3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: value.netPort, min: 1, max: 65535, onChange: (n) => set({ netPort: n }), width: 110 }) })
        ] })
      ] })
    ] })
  ] });
}
function KeyboardPage({ value, onChange }) {
  const [selected, setSelected] = (0, import_react4.useState)(-1);
  const [func, setFunc] = (0, import_react4.useState)("");
  const [desc, setDesc] = (0, import_react4.useState)("");
  const [key, setKey] = (0, import_react4.useState)("");
  const [message, setMessage] = (0, import_react4.useState)("");
  const fileRef = (0, import_react4.useRef)(null);
  const selectRow = (idx) => {
    setSelected(idx);
    const row = value[idx];
    if (row) {
      setFunc(row.func);
      setDesc(row.desc);
      setKey(row.key);
    }
  };
  const add = () => {
    if (!func.trim() || !key.trim()) {
      setMessage("\u8BF7\u586B\u5199\u529F\u80FD\u4E0E\u952E\u503C");
      return;
    }
    onChange([...value, { func: func.trim(), desc: desc.trim() || func.trim(), key: key.trim() }]);
    setMessage("\u5DF2\u589E\u52A0\u5B9A\u4E49");
  };
  const modify = () => {
    if (selected < 0 || selected >= value.length) {
      setMessage("\u8BF7\u5148\u5728\u8868\u683C\u4E2D\u9009\u62E9\u8981\u4FEE\u6539\u7684\u884C");
      return;
    }
    if (!func.trim() || !key.trim()) {
      setMessage("\u8BF7\u586B\u5199\u529F\u80FD\u4E0E\u952E\u503C");
      return;
    }
    onChange(value.map((row, idx) => idx === selected ? { func: func.trim(), desc: desc.trim() || func.trim(), key: key.trim() } : row));
    setMessage("\u5DF2\u4FEE\u6539\u5B9A\u4E49");
  };
  const remove = () => {
    if (selected < 0 || selected >= value.length) {
      setMessage("\u8BF7\u5148\u5728\u8868\u683C\u4E2D\u9009\u62E9\u8981\u53D6\u6D88\u7684\u884C");
      return;
    }
    onChange(value.filter((_, idx) => idx !== selected));
    setSelected(-1);
    setMessage("\u5DF2\u53D6\u6D88\u5B9A\u4E49");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u5B9A\u4E49\uFF1A\u529F\u80FD---\u952E" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "skyterm-ps-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "\u529F\u80FD" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "\u529F\u80FD\u63CF\u8FF0" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "\u952E\u503C" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: value.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { "data-selected": selected === idx, onClick: () => selectRow(idx), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: row.func }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: row.desc }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: row.key })
      ] }, `${row.func}-${idx}`)) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-keyform", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-keyinputs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u529F\u80FD", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: func, onChange: (e) => setFunc(e.target.value) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u529F\u80FD\u63CF\u8FF0", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: desc, onChange: (e) => setDesc(e.target.value) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u952E\u503C", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: key, onChange: (e) => setKey(e.target.value), placeholder: "\u5982 Ctrl+L / F6" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-btncol", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: add, children: "\u589E\u52A0\u5B9A\u4E49" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: modify, children: "\u4FEE\u6539\u5B9A\u4E49" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: remove, children: "\u53D6\u6D88\u5B9A\u4E49" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => downloadJson("skyterm-keybindings.json", value), children: "\u53E6\u5B58\u4E3A" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => fileRef.current?.click(), children: "\u5BFC\u5165" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
        onChange(DEFAULT_KEYS);
        setSelected(-1);
        setMessage("\u5DF2\u6062\u590D\u9ED8\u8BA4\u952E\u503C");
      }, children: "\u9ED8\u8BA4\u503C" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: fileRef, type: "file", accept: "application/json,.json", style: { display: "none" }, onChange: (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        void f.text().then((text) => {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            onChange(parsed);
            setMessage("\u5DF2\u5BFC\u5165\u952E\u503C");
          } else setMessage("\u5BFC\u5165\u5931\u8D25\uFF1A\u4E0D\u662F\u6709\u6548\u7684\u952E\u503C\u6570\u7EC4");
        }).catch(() => setMessage("\u5BFC\u5165\u5931\u8D25\uFF1AJSON \u89E3\u6790\u9519\u8BEF"));
        e.target.value = "";
      } })
    ] }),
    message ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-hint", children: message }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "skyterm-ps-note", children: "\u8BF4\u660E\uFF1A\u672C\u8868\u4E3A eTerm \u517C\u5BB9\u7684\u952E\u503C\u914D\u7F6E\uFF08\u968F\u53C2\u6570\u4FDD\u5B58/\u5BFC\u51FA\uFF09\uFF1B\u7EC8\u7AEF\u5185\u8054\u7F16\u8F91\u539F\u751F\u652F\u6301 Ctrl+C / Ctrl+L / Ctrl+U / \u2191\u2193 / Tab\u3002" })
  ] });
}
var WEEKDAYS_CN = ["\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D", "\u5468\u65E5"];
function BatchPage({ value, onChange }) {
  const [selected, setSelected] = (0, import_react4.useState)(0);
  const first = value.bindings[0];
  const [name, setName] = (0, import_react4.useState)(first?.name ?? "");
  const [hotkey, setHotkey] = (0, import_react4.useState)(first?.key ?? "");
  const [content, setContent] = (0, import_react4.useState)(first?.content ?? "");
  const [days, setDays] = (0, import_react4.useState)(() => Array.from({ length: 7 }, (_, i) => first?.days?.[i] ?? false));
  const [time, setTime] = (0, import_react4.useState)(first?.time ?? "");
  const [session, setSession] = (0, import_react4.useState)(first?.session ?? "1");
  const [message, setMessage] = (0, import_react4.useState)("");
  const fileRef = (0, import_react4.useRef)(null);
  const loadRow = (idx) => {
    setSelected(idx);
    const row = value.bindings[idx];
    if (!row) return;
    setName(row.name);
    setHotkey(row.key);
    setContent(row.content ?? "");
    setDays(Array.from({ length: 7 }, (_, i) => row.days?.[i] ?? false));
    setTime(row.time ?? "");
    setSession(row.session ?? "1");
  };
  const applyForm = () => {
    if (!name.trim() && !hotkey.trim()) {
      setMessage("\u8BF7\u586B\u5199\u6279\u5904\u7406\u540D\u79F0\u4E0E\u5FEB\u6377\u952E");
      return;
    }
    const updated = { key: hotkey.trim() || "Ctrl+F9", name: name.trim(), content, days, time, session };
    const next = value.bindings.map((row, idx) => idx === selected ? updated : row);
    onChange({ ...value, bindings: next });
    setMessage(`\u5DF2\u4FDD\u5B58\u6279\u5904\u7406\u300C${updated.name}\u300D`);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u5B9A\u4E49\uFF1A\u6279\u5904\u7406---\u952E" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-batchgrid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-tablewrap skyterm-ps-batchtable", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "skyterm-ps-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "\u952E\u503C" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "\u6279\u5904\u7406\u540D\u79F0" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: value.bindings.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { "data-selected": selected === idx, onClick: () => loadRow(idx), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: row.key }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: row.name })
        ] }, `${row.key}-${idx}`)) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-btncol", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => loadRow(selected), children: "\u4FEE\u6539" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => loadRow(selected), children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => fileRef.current?.click(), children: "\u5BFC\u5165" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => downloadJson("skyterm-batch.json", value.bindings), children: "\u5BFC\u51FA" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: fileRef, type: "file", accept: "application/json,.json", style: { display: "none" }, onChange: (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          void f.text().then((text) => {
            const parsed = JSON.parse(text);
            if (Array.isArray(parsed)) {
              onChange({ ...value, bindings: parsed });
              setMessage("\u5DF2\u5BFC\u5165\u6279\u5904\u7406");
            } else setMessage("\u5BFC\u5165\u5931\u8D25\uFF1A\u683C\u5F0F\u65E0\u6548");
          }).catch(() => setMessage("\u5BFC\u5165\u5931\u8D25\uFF1AJSON \u89E3\u6790\u9519\u8BEF"));
          e.target.value = "";
        } })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-batchform", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6279\u5904\u7406\u540D\u79F0", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: name, onChange: (e) => setName(e.target.value) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5FEB\u6377\u952E", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: hotkey, onChange: (e) => setHotkey(e.target.value), placeholder: "\u5982 Ctrl+F1" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6279\u5904\u7406\u5185\u5BB9", wide: true, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("textarea", { className: "skyterm-textarea", rows: 4, value: content, onChange: (e) => setContent(e.target.value), placeholder: "\u6BCF\u884C\u4E00\u6761 ETERM \u6307\u4EE4\uFF1B\u53EF\u7528\u53F3\u4FA7\u6309\u94AE\u63D2\u5165 SOE / Tab Stop \u6807\u8BB0" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-inlinechecks", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-field-label", children: "\u6709\u6548\u65E5\u671F" }),
        WEEKDAYS_CN.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "skyterm-ps-daycheck", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { type: "checkbox", checked: days[i] ?? false, onChange: (e) => {
            const next = [...days];
            next[i] = e.target.checked;
            setDays(next);
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: label })
        ] }, label))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-row2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6267\u884C\u65F6\u95F4(HH:MM:SS)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", value: time, onChange: (e) => setTime(e.target.value), placeholder: "\u5982 09:30:00" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6267\u884CSession", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("select", { className: "skyterm-select", value: session, onChange: (e) => setSession(e.target.value), children: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: String(n), children: n }, n)) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => setContent((c) => `${c}[SOE]`), children: "SOE" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => setContent((c) => `${c}[Tab Stop]`), children: "Tab Stop" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => {
          window.dispatchEvent(new CustomEvent("skyterm-send-line", { detail: content }));
          setMessage("\u5DF2\u628A\u6279\u5904\u7406\u5185\u5BB9\u4F20\u9001\u5230\u5F53\u524D\u4F1A\u8BDD");
        }, children: "\u4F20\u9001" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "skyterm-spacer" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary skyterm-btn-sm", onClick: applyForm, children: "\u4FDD\u5B58" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-btnrow-mobile", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => loadRow(selected), children: "\u4FEE\u6539" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => loadRow(selected), children: "\u53D6\u6D88" })
      ] })
    ] }),
    message ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-hint", children: message }) : null
  ] });
}
function WorklogGroup({ value, onChange, compact = false }) {
  const set = (patch) => onChange({ ...value, ...patch });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-form", children: [
    !compact ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u6839\u636E\u4E0D\u540C\u7684Session\u5206\u522B\u7EAA\u5F55(\u8BF7\u5230session worklog\u91CC\u53BB\u8BBE\u7F6E)", checked: value.perSession, onChange: (v) => set({ perSession: v }) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-inlinechecks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4E0D\u5199\u5165\u65E5\u5FD7", checked: value.disabled, onChange: (v) => set({ disabled: v }) }),
      !compact ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u5F55\u5DE5\u4F5C\u65F6\u95F4", checked: value.recordTime, disabled: value.disabled, onChange: (v) => set({ recordTime: v }) }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-row2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u65E5\u5FD7\u8BB0\u5165\uFF1A", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("select", { className: "skyterm-select", disabled: value.disabled, value: value.target, onChange: (e) => set({ target: e.target.value }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u6587\u4EF6" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { children: "\u6570\u636E\u5E93" })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4F7F\u7528\u9ED8\u8BA4\u7684\u6587\u4EF6\u540D\u79F0(\u683C\u5F0F: yyyy_mm_dd.log)", checked: value.defaultName, disabled: value.disabled, onChange: (v) => set({ defaultName: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-row2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u6587\u4EF6\u540D\u79F0\uFF1A", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: value.disabled || value.defaultName, value: value.fileName, onChange: (e) => set({ fileName: e.target.value }) }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u4F7F\u7528\u9ED8\u8BA4\u7684\u6587\u4EF6\u8DEF\u5F84", checked: value.defaultPath, disabled: value.disabled, onChange: (v) => set({ defaultPath: v }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u65E5\u5FD7\u4FDD\u5B58\u8DEF\u5F84\uFF1A", wide: true, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "skyterm-gp-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-input", disabled: value.disabled || value.defaultPath, value: value.path, onChange: (e) => set({ path: e.target.value }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", disabled: value.disabled || value.defaultPath, onClick: () => set({ path: `${value.path}${value.path.endsWith("\\") ? "" : "\\"}logs` }), children: "\u6D4F\u89C8\u2026" })
    ] }) }),
    compact ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-inlinechecks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8986\u76D6\u539F\u6587\u4EF6", checked: value.overwrite, disabled: value.disabled, onChange: (v) => set({ overwrite: v }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8BB0\u5F55\u5DE5\u4F5C\u65F6\u95F4", checked: value.recordTime, disabled: value.disabled, onChange: (v) => set({ recordTime: v }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Check, { label: "\u8986\u76D6\u539F\u6587\u4EF6", checked: value.overwrite, disabled: value.disabled, onChange: (v) => set({ overwrite: v }) })
  ] });
}
function WorklogPage({ value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u5DE5\u4F5C\u65E5\u5FD7\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(WorklogGroup, { value, onChange })
  ] });
}
var FONT_FAMILIES = [
  ["", "\u7B49\u5BBD\u9ED8\u8BA4\uFF08\u8DDF\u968F\u7CFB\u7EDF\uFF09"],
  ['"JetBrains Mono", monospace', "JetBrains Mono"],
  ['"SF Mono", Menlo, monospace', "SF Mono"],
  ["Menlo, Consolas, monospace", "Menlo / Consolas"],
  ["Consolas, monospace", "Consolas"],
  ['"PingFang SC", "Microsoft YaHei", monospace', "\u82F9\u65B9 / \u5FAE\u8F6F\u96C5\u9ED1"]
];
function FontColorPage({ worklog, onWorklogChange, appearance, onAppearanceChange }) {
  const [fontEditorOpen, setFontEditorOpen] = (0, import_react4.useState)(false);
  const [draftFamily, setDraftFamily] = (0, import_react4.useState)(appearance.fontFamily);
  const [draftSize, setDraftSize] = (0, import_react4.useState)(appearance.fontSize);
  const fgRef = (0, import_react4.useRef)(null);
  const bgRef = (0, import_react4.useRef)(null);
  const update = (patch) => onAppearanceChange({ ...appearance, ...patch }, true);
  const familyLabel = FONT_FAMILIES.find(([v]) => v === appearance.fontFamily)?.[1] ?? "\u81EA\u5B9A\u4E49\u7B49\u5BBD";
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page skyterm-ps-fontpage", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u5DE5\u4F5C\u65E5\u5FD7\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("fieldset", { className: "skyterm-ps-fieldset", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(WorklogGroup, { value: worklog, onChange: onWorklogChange, compact: true }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: "\u5B57\u4F53\u3001\u989C\u8272\u8BBE\u5B9A\uFF1A" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "skyterm-ps-fieldset", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-fontlabel", children: "\u989C\u8272\u3001\u5B57\u4F53\u9884\u89C8\uFF1A" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "div",
        {
          className: "skyterm-ps-fontpreview",
          style: {
            background: appearance.background,
            color: appearance.foreground,
            fontFamily: appearance.fontFamily || void 0,
            fontSize: Math.min(Math.max(appearance.fontSize, 10), 20)
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: "Aa" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: "A  8888 24Mar 1536 9 PEK099" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: "B  9999 24Mar 5188 43 BJS191" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: "C   AVAIL" })
          ]
        }
      ),
      fontEditorOpen ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-fonteditor", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5B57\u4F53", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("select", { className: "skyterm-select", value: draftFamily, onChange: (e) => setDraftFamily(e.target.value), children: FONT_FAMILIES.map(([v, label]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: v, children: label }, label)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\u5B57\u53F7\uFF08px\uFF09", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NumInput, { value: draftSize, min: 10, max: 32, onChange: setDraftSize, width: 96 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary skyterm-btn-sm", onClick: () => {
          update({ fontFamily: draftFamily, fontSize: draftSize });
          setFontEditorOpen(false);
        }, children: "\u5E94\u7528\u5B57\u4F53" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => setFontEditorOpen(false), children: "\u53D6\u6D88" })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-actions skyterm-ps-fontbuttons", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
          setDraftFamily(appearance.fontFamily);
          setDraftSize(appearance.fontSize);
          setFontEditorOpen(true);
        }, children: "\u8BBE\u7F6E\u5B57\u4F53" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => {
          update({ fontFamily: "", fontSize: 15 });
          setDraftFamily("");
          setDraftSize(15);
        }, children: "\u6062\u590D\u9ED8\u8BA4\u5B57\u4F53" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => fgRef.current?.click(), children: "\u8BBE\u7F6E\u524D\u666F\u8272" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => bgRef.current?.click(), children: "\u8BBE\u7F6E\u80CC\u666F\u8272" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: fgRef, className: "skyterm-hidden-colorinput", type: "color", value: appearance.foreground, onChange: (e) => update({ foreground: e.target.value }), "aria-label": "\u9009\u62E9\u524D\u666F\u8272" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: bgRef, className: "skyterm-hidden-colorinput", type: "color", value: appearance.background, onChange: (e) => update({ background: e.target.value }), "aria-label": "\u9009\u62E9\u80CC\u666F\u8272" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-fontmeta", children: [
        "\u5F53\u524D\uFF1A",
        familyLabel,
        " \xB7 \u5B57\u53F7 ",
        appearance.fontSize,
        "px \xB7 \u524D\u666F ",
        appearance.foreground,
        " \xB7 \u80CC\u666F ",
        appearance.background,
        "\uFF08\u7ACB\u5373\u5E94\u7528\u5230\u5F53\u524D\u4F1A\u8BDD\uFF09"
      ] })
    ] })
  ] });
}
function ColumnListPage({ title, columns, rows, onChange, onSave }) {
  const [selected, setSelected] = (0, import_react4.useState)(-1);
  const [query, setQuery] = (0, import_react4.useState)("");
  const [message, setMessage] = (0, import_react4.useState)("");
  const searchRef = (0, import_react4.useRef)(null);
  const visible = (0, import_react4.useMemo)(() => {
    const q = query.trim().toUpperCase();
    if (!q) return rows.map((row, idx) => ({ row, idx }));
    return rows.map((row, idx) => ({ row, idx })).filter(({ row }) => row.some((cell) => cell.toUpperCase().includes(q)));
  }, [rows, query]);
  const updateCell = (rowIdx, colIdx, value) => {
    onChange(rows.map((row, idx) => idx === rowIdx ? row.map((cell, ci) => ci === colIdx ? value : cell) : row));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "skyterm-ps-heading", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-searchrow", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { ref: searchRef, className: "skyterm-input", value: query, placeholder: `\u67E5\u627E${title}\uFF08\u8F93\u5165\u5173\u952E\u5B57\u8FC7\u6EE4\uFF09`, onChange: (e) => setQuery(e.target.value) }),
      query ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => setQuery(""), children: "\u6E05\u9664" }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-tablewrap skyterm-ps-coltable", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "skyterm-ps-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tr", { children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: c }, c)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: visible.map(({ row, idx }) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tr", { "data-selected": selected === idx, onClick: () => setSelected(idx), children: row.map((cell, ci) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("input", { className: "skyterm-ps-cellinput", value: cell, onChange: (e) => updateCell(idx, ci, e.target.value) }) }, ci)) }, idx)) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "skyterm-ps-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => {
        onChange([...rows, ["", "", ""]]);
        setMessage("\u5DF2\u589E\u52A0\u4E00\u884C\uFF0C\u8BF7\u586B\u5199\u5185\u5BB9\u540E\u4FDD\u5B58");
      }, children: "\u589E\u52A0" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => {
        if (selected < 0 || selected >= rows.length) {
          setMessage("\u8BF7\u5148\u9009\u62E9\u8981\u5220\u9664\u7684\u884C");
          return;
        }
        onChange(rows.filter((_, idx) => idx !== selected));
        setSelected(-1);
        setMessage("\u5DF2\u5220\u9664\u6240\u9009\u884C");
      }, children: "\u5220\u9664" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => {
        if (selected < 0) {
          setMessage("\u8BF7\u5148\u70B9\u51FB\u9009\u62E9\u8981\u4FEE\u6539\u7684\u884C");
          return;
        }
        const el = document.querySelector(`.skyterm-ps-coltable tbody tr[data-selected='true'] input`);
        el?.focus();
        setMessage("\u53EF\u76F4\u63A5\u5728\u8868\u683C\u4E2D\u4FEE\u6539\u5355\u5143\u683C");
      }, children: "\u4FEE\u6539" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => searchRef.current?.focus(), children: "\u67E5\u627E" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary skyterm-btn-sm", onClick: () => {
        onSave();
        setMessage("\u5DF2\u4FDD\u5B58");
      }, children: "\u4FDD\u5B58" })
    ] }),
    message ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "skyterm-ps-hint", children: message }) : null
  ] });
}

// src/client/SelfHelp.tsx
var import_react5 = require("react");

// src/client/workflowHelp.ts
var WORKFLOW_CHAPTERS = [
  {
    id: "wf-login",
    title: "\u767B\u5F55",
    body: `1.\u8FDB\u5165\u7CFB\u7EDF >$$OPEN TIPC3
2.\u8F93\u5165\u5DE5\u4F5C\u53F7 >SI\uFF1A\u5DE5\u4F5C\u53F7/\u5BC6\u7801
3.\u67E5\u770BPID\u72B6\u6001 >DA
4.\u9000\u51FA\u7CFB\u7EDF >SO
5.\u4FEE\u6539\u5BC6\u7801 >AN\uFF1A\u65E7\u5BC6\u7801/\u65B0\u5BC6\u7801
6.\u968F\u65F6\u67E5\u770BSIGN-IN\u4FE1\u606F >SIIF:
7.\u6307\u4EE4\u4F7F\u7528\u5E2E\u52A9 >HELP: \u6307\u4EE4
8.\u5C4F\u5E55\u5411\u4E0A\u4E00\u9875 >PB
9.\u5C4F\u5E55\u5411\u4E0B\u4E00\u9875 >PN
10.\u6E05\u5C4F\u6307\u4EE4 >CP
11.\u91CD\u590D\u663E\u793A\u5F53\u524D\u9875 >PG
12.\u4E00\u5C4F\u663E\u793A\u6240\u6709\u5185\u5BB9 >PN1`
  },
  {
    id: "wf-query",
    title: "\u67E5\u8BE2",
    body: `1. \u822A\u73ED\u5EA7\u4F4D\u53EF\u5229\u7528\u663E\u793A >AV: H/\u57CE\u5E02\u5BF9/\u65E5\u671F/\u65F6\u95F4/ \u822A\u7A7A\u516C\u53F8\u4EE3\u7801\uFF08\u6216GDS\u4EE3\u7801)
2. \u6700\u65E9\u6709\u5EA7\u4F4D\u822A\u73ED\u67E5\u8BE2 >FV: \u57CE\u5E02\u5BF9/\u65E5\u671F/\u8D77\u98DE\u65F6\u95F4/\u5EA7\u4F4D\u6570/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\uFF08\u6216GDS\u4EE3\u7801)/\u7ECF\u505C\u6807\u5FD7 / \u8231\u4F4D
3. \u822A\u73ED\u98DE\u884C\u5468\u671F\u7684\u67E5\u8BE2 >SK: \u57CE\u5E02\u5BF9/\u65E5\u671F/\u65F6\u95F4/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801/ \u8231\u4F4D
4. \u822A\u73ED\u7ECF\u505C\u70B9\u548C\u8D77\u964D\u65F6\u95F4\u7684\u663E\u793A\u6307\u4EE4 >FF: \u822A\u73ED\u53F7/\u65E5\u671F
5. \u6307\u5B9A\u65E5\u671F\u7684\u822A\u6BB5\u4E0A\u7684\u822A\u73ED\u8BE6\u7EC6\u4FE1\u606F\u663E\u793A >DSG:C/\u822A\u73ED\u53F7/\u5EA7\u4F4D\u7B49\u7EA7/\u65E5\u671F/\u822A\u6BB5
\u6216 RT\u4E4B\u540E\uFF0C >DSG: \u822A\u73ED\u5E8F\u53F7`
  },
  {
    id: "wf-info",
    title: "\u4FE1\u606F\u67E5\u8BE2\u53CA\u8F85\u52A9\u529F\u80FD",
    body: `\u4E00\u300124\u5C0F\u65F6\u5317\u4EAC\u5929\u6C14\u9884\u62A5 WF >WF \u57CE\u5E02\u4E09\u5B57\u4EE3\u7801

\u4E8C\u3001\u673A\u573A\u8F6C\u673A\u4FE1\u606F\u67E5\u8BE2 DSM >DSM: PEK

\u4E09\u3001\u673A\u573A\u3001\u56FD\u5BB6\u3001\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u67E5\u8BE2 CNTD/CD
1)\u67E5\u8BE2\u57CE\u5E02\u4E09\u5B57\u4EE3\u7801>CNTD T/BEIJING
2)\u67E5\u8BE2\u57CE\u5E02\u540D\u79F0>CD PEK
3)\u67E5\u8BE2\u4E00\u4E2A\u56FD\u5BB6\u6240\u6709\u57CE\u5E02>CNTD A/CN
4)\u67E5\u8BE2\u56FD\u5BB6\u5168\u79F0>CNTD C/CN
5)\u67E5\u8BE2\u56FD\u5BB6\u4E24\u5B57\u7801>CNTD N/CHINA
6)\u67E5\u8BE2\u822A\u7A7A\u516C\u53F8\u4FE1\u606F>CNTD D/CA
7)\u67E5\u8BE2\u822A\u7A7A\u516C\u53F8\u4E24\u5B57\u4EE3\u7801>CNTD M/AIR CHINA

\u56DB\u3001\u8BA1\u7B97CO
1)\u56DB\u5219\u8FD0\u7B97>CO 100+2
2)\u8BA1\u7B97\u5317\u4EAC\u548C\u5DF4\u9ECE\u7684\u65F6\u5DEE>CO T/PEKCDG
3)\u663E\u793A\u5DF4\u9ECE10\u67081\u65E50\u70B9\u7684GMT\u6807\u51C6\u65F6\u95F4>CO T/CDG/1OCT/0000
4)\u82F1\u91CC\u6362\u7B97\u6210\u516C\u91CC>CO K/\u82F1\u91CC\u6570
5)\u516C\u91CC\u6362\u7B97\u6210\u82F1\u91CC>CO M/\u516C\u91CC\u6570

\u4E94\u3001\u65E5\u671F\u67E5\u8BE2DATE
1)\u663E\u793A\u5F53\u524D\u65E5\u671F\u548C\u661F\u671F\u51E0>DATE
2)\u663E\u793A10\u5929\uFF0C90\u5929\u540E\u7684\u65E5\u671F>DATE 10/90
3)\u663E\u793A2004\u5E741\u67081\u65E5\u7684\u524D2\u5929\uFF0C\u53CA\u540E20\u5929\u7684\u65E5\u671F>DATE 1JAN04/-2/20

\u516D\u3001\u65F6\u95F4\u67E5\u8BE2TIME
1)\u663E\u793A\u5F53\u524D\u65F6\u95F4>TIME
2)\u5317\u4EAC\u65F6\u95F42004\u5E741\u67081\u65E5\u96F6\u70B9\u7684\u5DF4\u9ECE\u65F6\u95F4>TIME 1JAN04/0000/CDG
3)\u7EBD\u7EA6\u65F6\u95F42004\u5E741\u67081\u65E5\u96F6\u70B9\u7684\u5317\u4EAC\u3001\u5DF4\u9ECE\u65F6\u95F4>TIME NYC/1JAN/0000/PEK/CDG

\u4E03\u3001\u957F\u5EA6\u3001\u91CD\u91CF\u3001\u6E29\u5EA6\u6362\u7B97 CV
1)100\u516C\u91CC\u6362\u7B97\u6210\u82F1\u91CC>CV 100KM
2)100\u82F1\u91CC\u6362\u7B97\u6210\u516C\u91CC>CV 100MI
3)\u6444\u6C0F35\u5EA6\u8F6C\u5316\u4E3A\u534E\u6C0F\u5EA6>CV 35C
4)\u534E\u6C0F95\u5EA6\u8F6C\u5316\u4E3A\u6444\u6C0F\u5EA6>CV 95F
5)10\u82F1\u9551\u8F6C\u5316\u4E3A\u516C\u65A4>CV 10LB
6)10\u516C\u65A4\u8F6C\u5316\u4E3A\u82F1\u9551\uFF0D\u78C5>CV 10KG

\u516B\u3001\u67E5\u8BE2\u4E2D\u6587\u4FE1\u606FYI
1)\u663E\u793A\u6240\u6709\u9759\u6001\u4FE1\u606F\u7684\u76EE\u5F55>YI
2)\u663E\u793A\u4E0D\u542B\u526F\u6807\u9898\u7684\u516C\u544A>YI\u6807\u9898
3)\u663E\u793A\u6709\u526F\u6807\u9898\u7684\u516C\u544A>YI I/\u67D0\u6807\u9898

\u4E5D\u3001\u65C5\u6E38\u4FE1\u606F\u67E5\u8BE2TIM
1)\u67E5\u8BE2\u7B7E\u8BC1\u4FE1\u606F>TIM TIFV
2)\u67E5\u8BE2\u5065\u5EB7\u68C0\u75AB\u4FE1\u606F>TIM TIFH
3)\u540C\u65F6\u67E5\u8BE2\u7B7E\u8BC1\u3001\u5065\u5EB7\u68C0\u75AB\u4FE1\u606F >TIM TIFA
4)\u67E5\u8BE2\u4E0E\u51FA\u5165\u5883\u6709\u5173\u7684\u4FE1\u606F>TIM TIDFT/\u57CE\u5E02/\u7AE0\u8282/\u5C0F\u6807\u9898/\u9875\u7801
5)\u663E\u793ATIM\u5E2E\u52A9\u529F\u80FD>TIM TIHELP
6)\u663E\u793ATIM\u4E2D\u6709\u5173\u89C4\u5219>TIM TIRULES
7)\u663E\u793A\u7EFC\u5408\u65C5\u6E38\u4FE1\u606F\u65B0\u95FB>TIM TINEWS
8)\u663E\u793A\u4E0B\u4E00\u9875>TIPN
9)\u663E\u793A\u4E0A\u4E00\u9875>TIPB`
  },
  {
    id: "wf-pnr",
    title: "\u5EFA\u7ACBPNR",
    body: `\u4E00\u3001\u822A\u6BB5\u9884\u8BA2
1)\u76F4\u63A5\u5EFA\u7ACB\u822A\u6BB5\u7EC4 SS>SS CA1537/Y/1OCT/PEKNKGNN1/1225 1400
2)\u95F4\u63A5\u5EFA\u7ACB\u822A\u6BB5\u7EC4 SD>AV PEKCAN
>SD 1Y1
3)OPEN\u822A\u6BB5\u7684\u5EFA\u7ACB SN>SN YY/F/PEKCAN
>SN CZ/F/PEKCAN
4)ARNK\u6BB5\u7684\u5EFA\u7ACB SA >SA TSNPEK
5) \u65C5\u5BA2\u884C\u7A0B\u63D0\u793A>SA MU5119Y1OCT SHAPEK HK
6)\u8C03\u6574\u822A\u6BB5\u987A\u5E8F CS>CS 2/1

\u4E8C\u3001\u59D3\u540D\u8F93\u5165 NM
1)\u82F1\u6587\u59D3\u540D\u7684\u8F93\u5165>NM 1STEPHEN/HAETTI 1ZHU/QI
2)\u540C\u59D3\u65C5\u5BA2\u82F1\u6587\u540D\u7684\u8F93\u5165>NM 2ZHANG/JIAN/QIANG
3)\u4E2D\u6587\u59D3\u540D\u7684\u8F93\u5165>NM 1\u6768\u632F\u632F 1\u9A6C\u6C38
4)\u65E0\u4EBA\u966A\u4F34\u513F\u7AE5\u59D3\u540D\u8F93\u5165>NM 1\u9A6C\u6653\u6D8C(UM4)
5)\u5E26\u4E00\u4E2A\u5A74\u513F\u7684\u6210\u4EBA\u8F93\u5165\u59D3\u540D>NM 1\u9A6C\u6C38
>XN IN/\u9A6C\u6653\u6D8CINF(MAR01)P1
6)\u5EFA\u7ACB\u4E00\u4E2A\u56E2\u540D\u4E3ACHANGYOU\u768412\u4EBA\u7684\u56E2\u4F53PNR>GN 12CHANGYOU

\u4E09\u3001\u8054\u7CFB\u65B9\u5F0F CT >CT PEK/1234567

\u56DB\u3001\u8BC1\u4EF6\u4FE1\u606F\u8F93\u5165 SSR (\u6CE8\u610F\uFF1ACA\u8868\u793A\u76F8\u5E94\u7684\u822A\u7A7A\u516C\u53F8\u4EE3\u7801)
1) \u56FD\u5185\u65C5\u5BA2 >SSR FOID CA HK/\u8BC1\u4EF6\u4EE3\u7801\u53CA\u53F7\u7801/Pn \u8BC1\u4EF6\u79CD\u7C7B\u4EE3\u7801\uFF1ANI-\u8EAB\u4EFD\u8BC1\uFF1B PP-\u62A4\u7167\uFF1B ID-\u5176\u4ED6\u8BC1\u4EF6
2) \u56FD\u9645\u65C5\u5BA2>SSR PSPT CA HK/\u62A4\u7167\u53F7\u7801/\u56FD\u7C4D/\u65C5\u5BA2\u751F\u65E5/\u65C5\u5BA2\u59D3/\u65C5\u5BA2\u540D/\u6027\u522B\u53CA\u5A74\u513F\u6807\u8BC6/\u6301\u6709\u4EBA\u6807\u8BC6/Pn
\u6CE8\uFF1A\u4E0B\u5212\u7EBF\u90E8\u5206\u4E3A\u5FC5\u8F93\u9879

\u4E94\u3001\u51FA\u7968\u65F6\u9650 TKTL >TK:TL/1200/01OCT/BJS123

\u516D\u3001\u624B\u5DE5\u7968\u53F7\u8F93\u5165 TKT>TKT/783-2203752149/P1

\u4E03\u3001\u7968\u4EF7\u4FE1\u606F\u7684\u7B80\u6613\u8F93\u5165 FC/FN

\u516B\u3001\u9009\u62E9\u5236\u5B9A\u822A\u6BB5\u8FDB\u884C\u7968\u4EF7\u8BA1\u7B97\u6216\u6253\u7968SEL>SEL: \u6307\u5B9A\u822A\u6BB5\u5E8F\u53F7

\u4E5D\u3001 \u56FD\u5185BSP\u5BA2\u7968\u81EA\u52A8\u751F\u6210FN/FC/FP\u9879\uFF1A>PAT:

\u5341\u3001\u56FD\u9645\u5BA2\u7968\u7ECF\u8FC7QTE/XS FSQ, \u81EA\u52A8\u751F\u6210FN/FC\u9879\uFF1A >DFSQ:

\u5341\u4E00\u3001\u4ED8\u6B3E\u65B9\u5F0F\u7EC4 FP>FP:CASH/ CHECK,CNY

\u5341\u4E8C\u3001\u7B7E\u6CE8\u4FE1\u606F\u7EC4 EI

\u5341\u4E09\u3001\u65C5\u6E38\u4EE3\u7801\u7EC4 TC (\u4E00\u822C\u6309\u7167\u822A\u7A7A\u516C\u53F8\u8981\u6C42\u8F93\u5165)

\u5341\u56DB\u3001\u6253\u7968\u9884\u89C8 TKTV>TKTV: \u6253\u7968\u673A\u5E8F\u53F7

\u5341\u4E94\u3001\u7968\u53F7\u81EA\u52A8\u4F20\u8F93 STN>STN: \u7968\u53F7/Pn/\u6307\u5B9A\u822A\u6BB5\u5E8F\u53F7

\u5341\u516D\u3001\u5BA2\u7968\u6253\u5370 DZ
\u6253\u5370PNR\u4E2D\u6240\u6709\u4EBA\u7684\u5BA2\u7968>DZ:1
\u4EC5\u6253\u5370\u7B2C\u4E00\u4E2A\u6210\u4EBA\u6240\u643A\u5E26\u7684\u5A74\u513F\u5BA2\u7968>DZ:1/P1, INF
\u4EC5\u6253\u5370\u7B2C\u4E00\u4E2A\u6210\u4EBA\u7684\u5BA2\u7968>DZ:1/P1, ADL
\u6253\u5370PNR\u4E2D\u6240\u6709\u5A74\u513F\u5BA2\u7968>DZ:1,INF
\u6253\u5370PNR\u4E2D\u6240\u6709\u6210\u4EBA\u5BA2\u7968>DZ:1, ADL`
  },
  {
    id: "wf-ssr",
    title: "\u7279\u6B8A\u670D\u52A1 SSR",
    body: `\u4E00\u3001\u67E5\u770B\u822A\u73ED\u5EA7\u4F4D\u56FEADM>ADM:\u822A\u6BB5\u5E8F\u53F7/\u822A\u6BB5
\u4E8C\u3001\u8FDB\u884C\u673A\u4E0A\u5EA7\u4F4D\u9884\u8BA2 ASR>ASR: \u822A\u6BB5\u5E8F\u53F7/\u5EA7\u4F4D\u53F7
\u4E09\u3001\u91CC\u7A0B\u8F93\u5165 >SSR FQTV\u627F\u8FD0\u822A\u7A7A\u516C\u53F8\u4EE3\u7801HK1/\u53D1\u5361\u822A\u7A7A\u516C\u53F8\u4EE3\u7801 \u5361\u53F7/Pn
\u56DB\u3001\u5176\u4ED6\u7279\u6B8A\u670D\u52A1\u7684\u7533\u8BF7
>SSR \u7279\u6B8A\u670D\u52A1\u4EE3\u7801 \u822A\u7A7A\u516C\u53F8 NN\u6570\u91CF/Pn/Sn

\u5E38\u7528\u7279\u6B8A\u670D\u52A1\u4EE3\u7801\uFF1A
\u673A\u4F4D\u7533\u8BF7
NSSA\uFF1A\u65E0\u70DF\u9760\u8D70\u5ECA\u7684\u5EA7\u4F4D   NSSW\uFF1A\u65E0\u70DF\u9760\u7A97\u7684\u5EA7\u4F4D
NSST\uFF1A\u65E0\u70DF\u5EA7\u4F4D   SMSA\uFF1A\u5438\u70DF\u9760\u8D70\u5ECA\u7684\u5EA7\u4F4D
SMSW\uFF1A\u5438\u70DF\u9760\u7A97\u7684\u5EA7\u4F4D  SMST\uFF1A\u5438\u70DF\u5EA7\u4F4D

\u7279\u6B8A\u9910\u98DF
AVML\uFF1A\u4E9A\u6D32\u7D20\u98DF   BLML\uFF1A\u6D41\u98DF
CHML\uFF1A\u513F\u7AE5\u9910   DBML\uFF1A\u7CD6\u5C3F\u75C5\u60A3\u8005\u9910
FPML\uFF1A\u6C34\u679C\u62FC\u76D8   SFML\uFF1A\u6D77\u6D0B\u9910
HFML\uFF1A\u9AD8\u7EA4\u7EF4\u9910   HNML\uFF1A\u5370\u5EA6\u9910
BBML\uFF1A\u5A74\u513F\u9910   KSML\uFF1A\u72B9\u592A\u6559\u9910
LCML\uFF1A\u4F4E\u5361\u8DEF\u91CC\u9910   LFML\uFF1A\u4F4E\u80C6\u56FA\u9187\u3001\u4F4E\u8102\u80AA\u9910
LSML\uFF1A\u65E0\u76D0\u9910   MOML\uFF1A\u7A46\u65AF\u6797\u9910
VLML\uFF1A\u7D20\u98DF\uFF08\u542B\u7CD6\u3001\u9E21\u86CB)  VGML\uFF1A\u7D20\u98DF\uFF08\u65E0\u7CD6)

\u5176\u4ED6
PETC\uFF1A\u5BA0\u7269\uFF08\u9700\u8981\u8BE6\u7EC6\u8BF4\u660E)   BSCT\uFF1A\u6447\u7BEE\u8F66/\u540A\u5E8A/\u5A74\u513F\u6447\u7BEE
BIKE\uFF1A\u81EA\u884C\u8F66\uFF08\u987B\u8BF4\u660E\u6570\u91CF)   SLPR\uFF1A\u673A\u8231\u5185\u5E8A\u94FA\uFF08\u4E0D\u5305\u62EC\u62C5\u67B6)
BLND\uFF1A\u76F2\u4EBA\u65C5\u5BA2\uFF08\u5982\u679C\u6709\u5BFC\u76F2\u72AC\u6216\u5176\u4ED6\u52A8\u7269\u966A\u4F34\uFF0C\u987B\u8BE6\u7EC6\u8BF4\u660E)
BULK\uFF1A\u8D85\u5927\u884C\u674E\uFF08\u987B\u8BF4\u660E\u6570\u91CF\u3001\u91CD\u91CF\u548C\u5C3A\u5BF8)
CBBG\uFF1A\u653E\u7F6E\u673A\u8231\u884C\u674E\uFF08\u8D2D\u4E70\u4E86\u989D\u5916\u5EA7\u4F4D\uFF0C\u987B\u8BF4\u660E\u6570\u91CF\uFF0C\u91CD\u91CF\u53CA\u5C3A\u5BF8)
DEAF\uFF1A\u804B\u54D1\u65C5\u5BA2\uFF08\u5982\u679C\u6709\u52A9\u542C\u72D7\u6216\u5176\u4ED6\u52A8\u7269\u966A\u4F34\uFF0C\u987B\u8BE6\u7EC6\u8BF4\u660E)
DEPA\uFF1A\u88AB\u9A71\u9010\u51FA\u5883\uFF08\u6709\u4EBA\u966A\u4F34)   DEPU\uFF1A\u88AB\u9A71\u9010\u5904\u5883\uFF08\u65E0\u4EBA\u966A\u4F34)
XBAG\uFF1A\u989D\u5916\u884C\u674E\uFF08\u987B\u8BF4\u660E\u6570\u91CF\u3001\u91CD\u91CF\u548C\u5C3A\u5BF8)
FRAG\uFF1A\u6613\u788E\u884C\u674E\uFF08\u987B\u8BF4\u660E\u6570\u91CF\u3001\u91CD\u91CF\u548C\u5C3A\u5BF8)
MEDA\uFF1A\u5065\u5EB7\u72B6\u51B5\uFF08\u9700\u8981\u65C5\u5BA2\u533B\u7597\u72B6\u51B5\u8BC1\u660E)
SPEQ\uFF1A\u4F53\u80B2\u8BBE\u65BD\uFF08\u987B\u6307\u660E\u8BBE\u5907\u7C7B\u578B\u3001\u6570\u91CF\u3001\u91CD\u91CF\u548C\u5C3A\u5BF8)
STCR\uFF1A\u62C5\u67B6\u65C5\u5BA2   UMNR\uFF1A\u65E0\u4EBA\u966A\u4F34\u513F\u7AE5`
  },
  {
    id: "wf-retrieve",
    title: "PNR\u63D0\u53D6\u548C\u4FEE\u6539",
    body: `\u4E00\u3001PNR\u63D0\u53D6
1)\u8BB0\u5F55\u7F16\u53F7\u63D0\u53D6PNR >RT \u8BB0\u5F55\u7F16\u53F7
2)\u6839\u636E\u65C5\u5BA2\u540D\u5355\u63D0\u53D6PNR >RT\u65C5\u5BA2\u59D3\u540D/\u822A\u73ED\u53F7/\u65E5\u671F
3)\u63D0\u53D6\u5B8C\u6574PNR >RT C/\u8BB0\u5F55\u7F16\u53F7
4)\u63D0\u53D6PNR\u7684\u5386\u53F2\u90E8\u5206 >RT U
5)\u8FD4\u56DE\u5230PNR\u7684\u73B0\u884C\u90E8\u5206 >RT A
6)\u6309\u7167\u822A\u73ED\u7684\u65C5\u5BA2\u540D\u5355\u63D0\u53D6>ML C/CA1301/10DEC >RT \u5E8F\u53F7
7) \u63D0\u53D6\u672C\u90E8\u95E8\u5728\u8BE5\u822A\u73ED\u7684\u6240\u6709\u8BA2\u5EA7\u8BB0\u5F55\uFF08RR\u3001HK\u3001HN\u3001HL\u3001HX\uFF09>ML C/CA1321/7OCT
8)\u63D0\u53D6\u6240\u6709\u56E2\u4F53PNR\u8BB0\u5F55>ML G/CA1321/7OCT
9)\u63D0\u53D6\u6240\u6709\u8BA2\u59A5\u5EA7\u4F4D\u7684\u8BB0\u5F55>ML B/CA1321/7OCT
10)\u63D0\u53D6\u6240\u6709\u672A\u8BC1\u5B9E\u5EA7\u4F4D\u7684\u8BB0\u5F55>ML U/CA1321/7OCT
11)\u63D0\u53D6\u6240\u6709\u975E\u56E2\u4F53PNR\u8BB0\u5F55>ML NG/CA1321/7OCT

\u4E8C\u3001\u56FD\u5185\u822A\u7A7A\u516C\u53F8\u8BB0\u5F55\u7684\u63D0\u53D6\u548C\u8F6C\u6362
>RRT: V/\u822A\u7A7A\u516C\u53F8\u8BB0\u5F55\u7F16\u53F7/\u822A\u73ED\u53F7/\u65E5\u671F
>@OK

\u4E09\u3001\u8BB0\u5F55\u5206\u79BBSP >SP 1/3

\u56DB\u3001\u8BB0\u5F55\u4FEE\u6539
1)\u65C5\u5BA2\u59D3\u540D\u4FEE\u6539>1/1\u6768\u632F
2)\u5220\u9664\u59D3\u540D\u7EC4\u4EE5\u5916\u7684\u5185\u5BB9>XE \u5E8F\u53F7
3)\u53D6\u6D88PNR>XEPNR@

\u4E94\u3001\u8BB0\u5F55\u5C01\u53E3 @
1)\u6B63\u5E38\u5C01\u53E3>@
2)\u4EE5\u4E0B\u51E0\u79CD\u60C5\u51B5\u53EF\u4F7F\u7528@K\u5C01\u53E3>@K
a)\u5C06KK,KL\u6216TK\u53D8\u4E3AHK
b)\u5C06UU,US\u6216TL\u53D8\u4E3AHL
c)\u5C06TN\u53D8\u4E3AHN
d)\u5C06\u5E26\u6709NI,UC,UN\u7684\u9879\u79FB\u5230PNR\u7684\u5386\u53F2\u90E8\u5206
3)\u4EE5\u4E0B\u60C5\u51B5\u53EF\u4F7F\u7528@I\u5C01\u53E3>@I
a)\u822A\u6BB5\u4E0D\u8FDE\u7EED
b)\u6709\u822A\u73ED\u53D8\u66F4\u6807\u8BC6
c)\u4E24\u4E2A\u8FDE\u63A5\u822A\u6BB5\u7684\u505C\u7559\u65F6\u95F4\u5C0F\u4E8E\u6700\u5C0F\u8FDE\u63A5\u65F6\u95F4`
  },
  {
    id: "wf-fare",
    title: "\u516C\u5E03\u8FD0\u4EF7\u7684\u67E5\u8BE2",
    body: `\u4E00\u3001\u56FD\u5185\u516C\u5E03\u8FD0\u4EF7\u67E5\u8BE2\uFF1A
1).\u67E5\u8BE2\u57CE\u5E02\u5BF9\u95F4\u5F53\u524D\u53EF\u7528\u7968\u4EF7FD
>FD:\u57CE\u5E02\u5BF9/\u65E5\u671F/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801/\u67E5\u8BE2\u9009\u9879\uFF08S\u6392\u5E8F\u7531\u4F4E\u5230\u9AD8\uFF1BL\u6700\u4F4E\u4EF7)
2).\u8FD0\u4EF7\u9650\u5236\u6761\u4EF6\u4FE1\u606F\u67E5\u8BE2PFN
>PFN: \u89C4\u5219\u53F7/ \u627F\u8FD0\u4EBA \u6216 \u5728FD\u7684\u57FA\u7840\u4E0A >PFN: \u8FD0\u4EF7\u5E8F\u53F7
3).\u67E5\u8BE2\u8FD0\u4EF7\u7684\u822A\u7EBF\u9650\u5236 PFR
\u5728FD\u57FA\u7840\u4E0A\u6709\u822A\u7EBF\u9650\u5236\u6807\u8BC6\u7684\u60C5\u51B5\u4E0B >PFR: \u8FD0\u4EF7\u5E8F\u53F7

\u4E8C\u3001\u822A\u7A7A\u516C\u53F8\u51C0\u4EF7\u67E5\u8BE2\uFF1A\uFF08\u9700\u8981\u822A\u7A7A\u516C\u53F8\u6388\u6743)
1.\u67E5\u8BE2\u8FD0\u4EF7\u603B\u5219 >NFN:GR00/CA
2.\u6309\u57CE\u5E02\u5BF9\u67E5\u8BE2\u7968\u4EF7\u4FE1\u606F\uFF1A >NFD:PEKLON/CA
3.\u6307\u5B9A\u65C5\u884C\u65E5\u671F\u67E5\u8BE2\uFF1A >NFD:PEKLON/21MAY04/CA
4.\u67E5\u8BE2\u5355\u7A0B\u7968\u4EF7 >NFD:PEKLON/CA*OW
5.\u67E5\u8BE2M\u8231\u7968\u4EF7 >NFD:PEKLON/CA#M
6.\u67E5\u8BE2\u8FD0\u4EF7\u57FA\u7840\u4E3AHIT\u7684\u7968\u4EF7 >NFD:PEKLON/CA@HIT
7.\u67E5\u8BE2\u5B66\u751F\u7968\u4EF7 >NFD:PEKLON/CA*SD
8.\u67E5\u8BE2\u56E2\u961F\u7968\u4EF7 >NFD:PEKLON/CA*GC
9.\u663E\u793A\u7B2C3\u6761\u7968\u4EF7\u7684\u89C4\u5219\u9650\u5236 >NFN:3
10.\u663E\u793A\u7B2C3\u6761\u7968\u4EF7\u7684\u822A\u7EBF\u89C4\u5B9A >NFR:3
11.\u663E\u793A\u7B2C4\u6761\u7968\u4EF7\u7684\u7B7E\u6CE8\u4FE1\u606F >NFE:4
12. \u4FEE\u6539\u67E5\u8BE2\u6761\u4EF6\uFF0C\u5FEB\u901F\u91CD\u65B0\u67E5\u8BE2\u7968\u4EF7\uFF1A >NFC:
13.\u6307\u5B9A\u822A\u7EBF\u67E5\u8BE2 >NFQ:PEK15MAY04LONPEK/CA
14. \u6309\u534F\u8BAE\u67E5\u8BE2 >NFL:/CA
15. \u663E\u793A\u7B2C2\u6761\u534F\u8BAE\u7684\u5185\u5BB9 >NFL:2
16.\u663E\u793A\u7B2C2\u6761\u534F\u8BAE\u4E2D\u7684\u6240\u6709\u7968\u4EF7 >NFL:2*ALL

\u64CD\u4F5C\u6D41\u7A0B\u793A\u4F8B\uFF1A
\u67D0\u5317\u4EAC\u65C5\u5BA2\u8981\u57285\u67081\u65E5\u53BB\u65B0\u52A0\u5761\u6216\u5409\u9686\u5761\uFF0C5\u67087\u65E5\u56DE\u5317\u4EAC\uFF0C\u5E0C\u671B\u83B7\u5F97\u6700\u4FBF\u5B9C\u7684\u5F80\u8FD4\u5BA2\u7968\u3002\u5219\u5EFA\u8BAE\u67E5\u8BE2\u6D41\u7A0B\u5982\u4E0B\uFF1A
1.\u67E5\u8BE2\u56FD\u822A\uFF08\u6216\u5176\u4ED6\u822A\u7A7A\u516C\u53F8)\u5317\u4EAC\u81F3\u65B0\u52A0\u5761\u7684\u5F80\u8FD4\u7968\u4EF7\uFF1A
>NFD:PEKSIN/01MAY04/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801*RT
2.\u66F4\u6539\u4E3A\u67E5\u8BE2\u5317\u4EAC\u81F3\u5409\u9686\u5761\u7684\u7968\u4EF7\uFF1A >NFC:KUL
3.\u67E5\u770B\u7B2C\u4E00\u6761\u8FD0\u4EF7\u7684\u89C4\u5219\u9650\u5236\uFF1A >NFN:1
4.\u82E5\u8BE5\u8FD0\u4EF7\u6700\u540E\u6709\u6807\u8BC6R\uFF0C\u5219\u5FC5\u987B\u67E5\u8BE2\u8BE5\u8FD0\u4EF7\u7684\u822A\u7EBF\u9650\u5236\uFF1A >NFR:1
5.\u67E5\u8BE2\u8BE5\u8FD0\u4EF7\u7684\u7B7E\u6CE8\u4FE1\u606F\uFF1A >NFE:1
6.\u4E00\u5B9A\u8981\u67E5\u8BE2\u822A\u7A7A\u516C\u53F8\u7684\u8FD0\u4EF7\u4F7F\u7528\u6761\u4EF6\u603B\u5219\uFF1A>NFN:GR01/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801
7.\u590D\u6742\u7684\u884C\u7A0B\u5E94\u8BE5\u7528NFQ\u8BA1\u7B97\u4E00\u904D\uFF1A >NFQ:PEK01MAY04KUL07MAY04PEK/\u822A\u7A7A\u516C\u53F8\u4EE3\u7801`
  },
  {
    id: "wf-bsp",
    title: "BSP\u6253\u7968",
    body: `1.\u663E\u793A\u6253\u7968\u673A\u5DE5\u4F5C\u72B6\u6001 >DI\uFF1A\u6253\u7968\u673A\u5E8F\u53F7
2.\u5EFA\u7ACB\u6253\u7968\u673A\u63A7\u5236 >EC: \u6253\u7968\u673A\u5E8F\u53F7
3. \u8F93\u5165\u6B63\u786E\u7968\u53F7\u7684\u6D41\u7A0B >XO: \u6253\u7968\u673A\u5E8F\u53F7
>TN: \u6253\u7968\u673A\u5E8F\u53F7X /\u8D77\u59CB\u7968\u53F7 \u68C0\u67E5\u4F4D-\u7ED3\u675F\u7968\u53F7
>TO: \u6253\u7968\u673A\u5E8F\u53F7
4.\u6E05\u9664\u79EF\u7968\u7684\u6D41\u7A0B >DI: \u6253\u7968\u673A\u5E8F\u53F7
>TE:1/X
>DQ: \u6253\u7968\u673A\u5E8F\u53F7
>TE: \u6253\u7968\u673A\u5E8F\u53F7/U
5. \u5C06\u79EF\u538B\u5BA2\u7968\u6253\u5370\u51FA\u6765\u7684\u6D41\u7A0B >DI: \u6253\u7968\u673A\u5E8F\u53F7 (\u68C0\u67E5\u79EF\u7968\u60C5\u51B5\u548C\u7968\u53F7)
>XO: \u6253\u7968\u673A\u5E8F\u53F7
>TO: \u6253\u7968\u673A\u5E8F\u53F7
6. \u4F5C\u5E9F\u7A7A\u8BB0\u5F55\u7968\u53F7 >VT: \u6253\u7968\u673A\u5E8F\u53F7/\u7968\u53F7\uFF08\u8303\u56F4)
7. \u4F5C\u5E9F\u5BA2\u7968 >VT: \u6253\u7968\u673A\u5E8F\u53F7/\u7968\u53F7\uFF08\u8303\u56F4)/PNR
8. \u6062\u590D\u5F53\u5929\u4F5C\u5E9F\u7684\u5BA2\u7968\u6307\u4EE4 >VT: \u6253\u7968\u673A\u5E8F\u53F7/\u7968\u53F7\uFF08\u8303\u56F4)/PNR/R
9. \u9000\u7968\u6307\u4EE4 TRFD
\u81EA\u52A8\u751F\u6210\u534A\u5C4F\u9000\u7968\u5355 >TRFD:AM/1/D (\u56FD\u51851\u53F7\u6253\u7968\u673A)
\u81EA\u52A8\u751F\u6210\u9000\u7968\u5355\u53F7\uFF0C\u5E76\u5168\u5C4F\u663E\u793A\u9000\u7968\u8BB0\u5F55 >TRFD:A/1/D
\u5DF2\u77E5\u9000\u7968\u5355\u53F7\u521B\u5EFA\u534A\u5C4F\u9000\u7968\u5355 >TRFD:M/1/D/40000001
\u7528\u7968\u53F7\u548C\u534A\u5C4F\u65B9\u5F0F\u63D0\u53D6\u9000\u7968\u5355 >TRFD:TM/1/D/999-1234567890
\u6253\u5370\u5E76\u7528\u534A\u5C4F\u65B9\u5F0F\u663E\u793A\u9000\u7968\u5355 >TRFD:H/1/D/40000001
\u7528\u7968\u53F7\u63D0\u53D6\u5E76\u6253\u5370\u9000\u7968\u5355 >TRFD:TH/1/D/999-1234567890
10.\u67E5\u770B\u65E5\u5E38\u9500\u552E\u62A5\u544A TSL
\u663E\u793A\u4E00\u53F0\u6253\u7968\u673A\u5168\u90E8\u6570\u636E\uFF08\u4E0D\u542B\u7EDF\u8BA1\u6570\u636E) >TSL:1
\u663E\u793A\u4E00\u53F0\u6253\u7968\u673A\u5168\u90E8\u6570\u636E\uFF08\u542B\u7EDF\u8BA1\u6570\u636E) >TSL:C/1
\u663E\u793A\u4E00\u53F0\u6253\u7968\u673A\u5F53\u65E5\u4F5C\u5E9F\u5BA2\u7968\u6570\u636E >TSL:V/1
\u663E\u793A\u4E00\u53F0\u6253\u7968\u673A\u5F53\u5929\u6240\u6709\u9000\u7968\u6307\u4EE4 >TSL:R/1
11.\u67E5\u8BE2\u540C\u4E00\u7ED3\u62A5\u671F\u5185\u6253\u7968\u6570\u636E\u7684\u67E5\u8BE2 TPR
\u6309\u7167\u822A\u7A7A\u516C\u53F8\u663E\u793A\u67D0\u5929\u7684\u51FA\u7968\u91CF >TPR\uFF1AF/1/01DEC04
\u663E\u793A\u4F5C\u5E9F\u5BA2\u7968\u6570\u636E >TPR\uFF1AV/1/01DEC04
\u663E\u793A\u7EDF\u8BA1\u5C0F\u8282\u6570\u636E >TPR\uFF1AT/1/01DEC04
12.\u7EDF\u8BA1\u6307\u4EE4 AB
\u63D0\u53D601DEC \u7684\u6240\u6709\u8BA2\u5EA7\u8BB0\u5F55 >AB:01DEC
\u63D0\u53D601DEC \u822A\u6BB5CANPEK\u7684\u6240\u6709\u8BB0\u5F55 >AB:01DEC/CANPEK
\u63D0\u53D601DEC \u6240\u6709Y\u8231\u7684\u8BA2\u5EA7\u8BB0\u5F55 >AB:01DEC/,/Y
\u63D0\u53D601DEC \u822A\u73ED\u53F7\u4E3ACA1501\u7684\u6240\u6709\u8BB0\u5F55 >AB:01DEC/,/,/CA1501
\u63D0\u53D601DEC \u6240\u6709CA\u7684\u8BA2\u5EA7\u8BB0\u5F55 >AB:01DEC/,/,/CA`
  },
  {
    id: "wf-intl",
    title: "\u56FD\u9645\u8FD0\u4EF7\u67E5\u8BE2",
    body: `\u4E00\u3001\u7968\u4EF7\u663E\u793A
1)\u6307\u5B9A\u822A\u7A7A\u516C\u53F8/\u65E5\u671F/\u7968\u4EF7\u7C7B\u578B
\u6309\u7167\u8231\u4F4D\u67E5\u8BE2 >XS FSD BJSPDX/10NOV/NW/*Q (*OW /*RT)
\u4F18\u5148\u663E\u793A\u4F4E\u7968\u4EF7 >XS FSD BJSPDX/10NOV/NW/X
\u6309\u7167\u7968\u4EF7\u7C7B\u578B\u67E5\u8BE2 >XS FSD BJSSFO/UA/SPCL(APEX\u2026..)
\u67E5\u8BE2\u73AF\u7403\u7968\u4EF7(\u73AF\u7403\u7968\u4EF7\u7C7B\u578B\u4EE3\u7801\uFF1ARW) >XS FSD SHASHA/LH/RW

2)\u67E5\u8BE2\u7968\u4EF7NUC\u6570\u503C
\u67E5\u8BE2\u6307\u5B9A\u8231\u4F4D\u7684NUC\u6570\u503C >XS FSD SHASFO/NW/*H/NUC
\u67E5\u8BE2\u6307\u5B9A\u8231\u4F4D\u76841/2RT\u7684NUC\u6570\u503C >XS FSD SHASFO/NW/*M/2(*HR)
\u67E5\u8BE2\u6307\u5B9A\u8231\u4F4D\u7684\u5355\u7A0B\u7684NUC\u6570\u503C >XS FSD SHASFO/UA/*Q/*OW/NUC
\u67E5\u8BE2\u5F80\u8FD4\u7968\u4EF7\u7684NUC\u6570\u503C >XS FSD SHASFO/UA/*RT/NUC
\u67E5\u8BE2\u5355\u7A0B\u7968\u4EF7\u7684NUC\u6570\u503C >XS FSD SHASFO/UA/*OW/NUC

3)\u67E5\u8BE2\u5317\u7F8E\u7968\u4EF7
\u6BD4\u8F833\u5BB6\u822A\u7A7A\u516C\u53F8\u7684\u7968\u4EF7 >XS FSD BJSLAX/10NOV/S/UA-NW-AC
\u67E5\u8BE2\u6307\u5B9A\u8231\u4F4D\u7684\u6700\u4F4E\u7968\u4EF7 >XS FSD BJSSFO/10NOV/S/*Q

4)\u67E5\u8BE2\u542B\u7A0E\u7684\u7968\u4EF7
\u5355\u7A0B\u7968\u4EF7 >XS FSP SHA10NOV#CUASFO#R/UA
\u5F80\u8FD4\u7968\u4EF7 >XS FSP SHA10NOV#CUASFO:09DEC#R/UA
\u5F00\u53E3\u7A0B\u7968\u4EF7 >XS FSP BJS#NLHFRA//MUC20NOVBJS#R/LH
\u6709\u8F6C\u673A\u70B9\u7684\u5F00\u53E3\u7A0B\u7968\u4EF7 >XS FSP BJS#NAFCDG-LON- -MAN#NKLAMS-BJS#R/AF

\u4E8C\u3001\u7968\u4EF7\u89C4\u5219\u663E\u793A
1)\u7968\u4EF7\u89C4\u5219\u6587\u672C\u663E\u793A\u65B9\u6CD5 >XS FSN1//6-9
2)\u7968\u4EF7\u9650\u5236\u6761\u4EF6\u663E\u793A >XS FSD
3)\u7968\u4EF7\u89C4\u5219\u6587\u672C\u4E2D\u4F7F\u7528\u6761\u4EF6\u67E5\u8BE2
\u9002\u7528\u822A\u73ED >XS FSN1//FLIGHT or >XS FSN1//4
\u7968\u4EF7\u7B7E\u6CE8\u680F >XS FSN1//EN or >XS FSN1//18
\u6700\u77ED\u505C\u7559\u671F\u548C\u6700\u957F\u505C\u7559\u671F >XS FSN1//MIX/MAX or >XS FSN1//6/7
\u7ECF\u505C\u70B9\u548C\u8F6C\u673A\u70B9 >XS FSN1//STOPS/TRAN or >XS FSN1//8/9
\u6539\u671F\u3001\u66F4\u6539\u884C\u7A0B\u3001\u9000\u7968\u3001\u53D6\u6D88\u8BF4\u660E >XS FSN1//PE or >XS FSN1//16
\u513F\u7AE5\u548C\u5A74\u513F\u6298\u6263 >XS FSN1//CH or >XS FSN1//19

\u4E09\u3001\u81EA\u52A8\u8BA1\u7B97\u7968\u4EF7\u6307\u4EE4
\u6307\u5B9A\u51FA\u7968\u822A\u7A7A\u516C\u53F8 >QTE:/airline
\u8BA1\u7B97\u513F\u7AE5\uFF08\u5A74\u513F)\u7968\u4EF7 >QTE:CH(IN)/airline
\u8BA1\u7B97\u6700\u4F4E\u7968\u4EF7 >QTE:/airline*
\u8BA1\u7B97\u4E0E\u6307\u5B9A\u822A\u7A7A\u516C\u53F8\u6709\u4EE3\u7406\u534F\u8BAE\u7684\u7968\u4EF7 >QTE:/airline+
\u514D\u9664\u6307\u5B9A\u7A0E >QTE:/airline///#E*E----
\u6307\u5B9A\u51FA\u7968\u65E5\u671F >QTE:/airline//.25NOV05
\u6307\u5B9A\u7968\u4EF7\u4EE3\u53F7\uFF08YEE3M) >QTE:*YEE3M/airline

\u56DB\u3001\u8F85\u52A9\u7968\u4EF7\u8BA1\u7B97
1)NUC\u6570\u503C\u67E5\u8BE2 >XS FSD SHAHEL/10NOV/AY/NUC
>XS FSD SHAHEL/10NOV/AY/2
>XS FSD SHAHEL/10NOV/AY/OW/NUC
2)\u7968\u4EF7\u89C4\u5219\u67E5\u8BE2
\u5728\u7968\u4EF7\u663E\u793A\u57FA\u7840\u4E0A\uFF0C\u67E5\u8BE2\u6307\u5B9A\u7968\u4EF7\u7684\u89C4\u5219 >XS FSN
\u5728\u7968\u4EF7\u8BA1\u7B97\u57FA\u7840\u4E0A\uFF0C\u67E5\u8BE2\u6307\u5B9A\u7968\u4EF7\u7684\u89C4\u5219 >XS FSG
3)\u7A0E\u3001\u8D39\u67E5\u8BE2
\u6307\u5B9A\u56FD\u5BB6\u7684\u7A0E\u79CD\u67E5\u8BE2 >XS FXT CN
\u6307\u5B9A\u7A0E\u540D\u67E5\u8BE2 >XS FXT CN/AE
\u67E5\u8BE2XF\u7A0E\u7684\u5185\u5BB9 >XS FXP SFO/UA
\u67E5\u8BE2\u9644\u52A0\u8D39\u7684\u5185\u5BB9 >XS FSN//12 (XS FSG//12)
\u67E5\u8BE2\u6307\u5B9A\u884C\u7A0B\u7684\u7A0E\u603B\u548C >XS FSU1/TAX
4)\u91CC\u7A0B\u67E5\u8BE2
\u73AF\u7403\u7A0B\u91CC\u7A0B\u67E5\u8BE2 >XS FSM BJS NRT SFO NYC FRA BJS
5)NUC/ROE/\u8D27\u5E01\u8F6C\u6362
CNY\u8F6C\u6362NUC >XS FSC 1500CNY/NUC
\u4E24\u79CD\u8D27\u5E01\u7684\u6362\u7B97 >XS FSC 150JPY/USD
6)\u56FD\u5BB6/\u57CE\u5E02/\u8D27\u5E01\u8F6C\u6362
\u56FD\u5BB6\u4EE3\u7801\u2014\u2014\u56FD\u540D >XS FXR/CHINA
\u57CE\u5E02\u4EE3\u7801\u2014\u2014\u57CE\u5E02 >XS FXR/PDX
\u8D27\u5E01\u4EE3\u7801\u2014\u2014\u8D27\u5E01\u540D\u79F0 >XS FXR/CU/SKK`
  },
  {
    id: "wf-eticket",
    title: "\u7535\u5B50\u5BA2\u7968\u5E38\u7528\u6307\u4EE4",
    body: `\u7535\u5B50\u5BA2\u7968\u7684\u57FA\u672C\u8BA2\u5EA7\u4E0E\u666E\u901A\u5BA2\u7968\u6CA1\u4EC0\u4E48\u533A\u522B\uFF0C\u57FA\u672C\u9879\u7684\u5EFA\u7ACB\u4E00\u6837\u3002

\u4E00\u3001\u7535\u5B50\u5BA2\u7968\u6253\u7968 >ETDZ: \u6253\u7968\u673A\u53F7/Pn (\u64CD\u4F5C\u540E\u5728PNR\u4E2D\u5F62\u6210\u4E00\u4E2A\u7535\u5B50\u7968\u53F7SSR TKNE\u9879)

\u4E8C\u3001\u7535\u5B50\u5BA2\u7968\u7684\u63D0\u53D6
1) \u6839\u636E\u8BB0\u5F55\u53F7\u63D0\u53D6\u8BB0\u5F55 >DETR:CN/\u8BB0\u5F55\u7F16\u53F7
2) \u6839\u636E\u8EAB\u4EFD\u8BC1\u53F7\u63D0\u53D6\u8BB0\u5F55 >DETR:NI/\u8EAB\u4EFD\u8BC1\u53F7
3) \u6839\u636E\u65C5\u5BA2\u59D3\u540D\u63D0\u53D6\u8BB0\u5F55 >DETR:NM/\u65C5\u5BA2\u59D3\u540D
4) \u6839\u636E\u7968\u53F7\u63D0\u53D6\u8BB0\u5F55 >DETR:TN/\u7968\u53F7

\u4E09\u3001\u6253\u5370T4\u8054 >DETR:CN/\u8BB0\u5F55\u7F16\u53F7\uFF0CR

\u56DB\u3001\u63D0\u53D6\u5386\u53F2\u7EAA\u5F55 >DETR:TN/\u7968\u53F7\uFF0CH

\u4E94\u3001\u51FA\u7968\u91CD\u8BD5 >ETRY:

\u516D\u3001\u4F5C\u5E9F\u5BA2\u7968 >VT:\u6253\u7968\u673A\u53F7/\u8D77\u59CB\u7968\u53F7-\u7ED3\u675F\u7968\u53F7/\u8BB0\u5F55\u7F16\u53F7

\u4E03\u3001\u9000\u7968 >ETRF:\u822A\u6BB5\u53F7/\u7968\u53F7/\u8D27\u5E01\u4EE3\u7801\u548C\u91D1\u989D/PRNT/\u6253\u7968\u673A\u53F7`
  },
  {
    id: "wf-queue",
    title: "Q\u4FE1\u7BB1\u5904\u7406",
    body: `1.Q\u663E\u793A\u6307\u4EE4 >QT
2.Q\u5F00\u59CB\u5904\u7406\u6307\u4EE4 >QS
3.Q\u5EF6\u8FDF\u5904\u7406\u6307\u4EE4 >QD
4.Q\u91CA\u653E\u6307\u4EE4 >QN
5.Q\u91CD\u65B0\u663E\u793A\u6307\u4EE4 >QR
6.Q\u8F6C\u79FB\u6307\u4EE4 >QC
7.\u53D1\u9001\u6307\u4EE4 >QE`
  },
  {
    id: "wf-api",
    title: "\u624B\u5DE5\u8F93\u5165API\u4FE1\u606F",
    body: `1\u3001\u8F93\u5165\u65C5\u5BA2\u7684\u62A4\u7167\u7B49\u8BC1\u4EF6\u4FE1\u606F
>SSR DOCS \u822A\u7A7A\u516C\u53F8\u4EE3\u7801 Action-Code 1 \u8BC1\u4EF6\u7C7B\u578B/\u53D1\u8BC1\u56FD\u5BB6/\u8BC1\u4EF6\u53F7\u7801/\u56FD\u7C4D/\u51FA\u751F\u65E5\u671F/\u6027\u522B /\u8BC1\u4EF6\u6709\u6548\u671F\u9650/SURNAME(\u59D3)/FIRST-NAME(\u540D)/MID-NAME(\u4E2D\u95F4\u540D)/\u6301\u6709\u4EBA\u6807\u8BC6H/P1

2\u3001\u8F93\u5165\u65C5\u5BA2\u7684\u5C45\u4F4F\u5730\u4EE5\u53CA\u76EE\u7684\u5730\u5730\u5740\u4FE1\u606F
>SSR DOCA \u822A\u7A7A\u516C\u53F8\u4EE3\u7801 HK1 \u5730\u5740\u7C7B\u578B/\u56FD\u5BB6/\u8BE6\u7EC6\u5730\u5740/\u57CE\u5E02/\u6240\u5728\u7701\u5E02\uFF08\u5DDE)\u4FE1\u606F/\u90AE\u7F16/I\u5A74\u513F\u6807\u8BC6/P1

3\u3001\u8F93\u5165\u65C5\u5BA2\u7684\u5176\u4ED6\u76F8\u5173\u4FE1\u606F
>SSR DOCO/ \u822A\u7A7A\u516C\u53F8\u4EE3\u7801 HK1 \u51FA\u751F\u5730/\u7C7B\u578BV/VISA\u5361\u53F7\u7801/\u53D1\u5361\u5730\u533A/\u53D1\u5361\u65E5\u671F/\u5361\u6709\u6548\u56FD\u5BB6\u6216\u5730\u533A/\u5A74\u513F\u6807\u8BC6I/P1

\u6CE8\uFF1A\u6A2A\u7EBF\u5904\u7684\u4FE1\u606F\u5FC5\u987B\u8F93\u5165`
  }
];

// src/client/worldCities.ts
var WORLD_CITIES_RAW = String.raw`Calgary YYC Calgary YYC CANADA North America
International YEG Edmonton YEA CANADA North America
Montreal YMQ Montreal YMQ CANADA North America
Mirabel YMX Mirabel YMX CANADA North America
Ottawa YOW Ottawa YOW CANADA North America
Pearson Int. YYZ Toronto YTO CANADA North America
Vancouver YVR Vancouver YVR CANADA North America
Atlanta ATL Atlanta ATL UNITED STATES-USA North America
Boston BOS Boston BOS UNITED STATES-USA North America
Dallas DFW Dallas DFW UNITED STATES-USA North America
Metropolitan DTW Detroit DTT UNITED STATES-USA North America
Intercontinental\ IAH Houston HOU UNITED STATES-USA North America
Los Angeles LAX Los Angeles LAX UNITED STATES-USA North America
Miami MIA Miami MIA UNITED STATES-USA North America
John F Kennedy JFK New York NYC UNITED STATES-USA North America
La Guardia LGA New York NYC UNITED STATES-USA North America
Newark EWR New York NYC UNITED STATES-USA North America
Philadelphia PHL Philadelphia PHL UNITED STATES-USA North America
San Francisco SFO San Francisco SFO UNITED STATES-USA North America
Seattle SEA Seattle SEA UNITED STATES-USA North America
Dulles International IAD Washington WAS UNITED STATES-USA North America
National DCA Washington WAS UNITED STATES-USA North America
Nassau NAS Nassau NAS BAHAMAS North America
Bridgetown BGI Bridgetown BGI BARBADDS North America
San Jose SJO San Jose SJO COSTA RICA North America
Fort de France, Martinique FDF Fort de France, Martinique FDF FRENCH WEST INDIES North America
Pointe-a-Pite, Guadaioupe PTP Pointe-a-Pite, Guadaioupe PTP FRENCH WEST INDIES North America
Port au prince PAP Port au prince PAP HAITI North America
Tegucigalpa TGU Tegucigalpa TGU HONDURAS North America
Kingston KIN Kingston KIN JAMAICA North America
Acapulco ACA Acapulco ACA MEXICO North America
Guadalajara GDL Guadalajara GDL MEXICO North America
Mexico City MEX Mexico City MEX MEXICO North America
Managua MGA Managua MGA NICARAGUA North America
Panama City PTY Panama City PTY PANAMA North America
Port of Spain POS Port of Spain POS TRINIDAD & TOBAGO North America
Ministro Pistarini EZE Buenos Aires BUE ARGENTINA South America
La Paz LPB La Paz LPB BOLIVIA South America
Brasilia BSB Brasilia BSB BRAZIL South America
Manaus MAO Manaus MAO BRAZIL South America
Recife REC Recife REC BRAZIL South America
International GIG Rio de Janeiro RIO BRAZIL South America
Santos dumont SDU Rio de Janeiro RIO BRAZIL South America
Congonhas CGH Sao Paulo SAO BRAZIL South America
Guarulhos international GRU Sao Paulo SAO BRAZIL South America
Viracopos VCP Sao Paulo SAO BRAZIL South America
Santiago de Chile SCL Santiago de Chile SCL CHILE South America
Bogot? BOG Bogot? BOG COLOMBIA South America
Quito UIO Quito UIO ECUADOR South America
Asuncion ASU Asuncion ASU PARAGUAY South America
Lima LIM Lima LIM PERU South America
Paramaribo PBM Paramaribo PBM SURINAM South America
Montevideo MVD Montevideo MVD URUGUAY South America
Caracas CCS Caracas CCS VENEZUELA South America
Vienna VIE Vienna VIE AUSTRIA Europe
Minsk MSQ Minsk MSQ BELARUS Europe
Brussels BRU Brussels BRU BELGIUM Europe
Sofia SOF Sofia SOF BULGARIA Europe
Zagreb ZAG Zagreb ZAG CROATIA Europe
Lamaca LCA Lamaca LCA CYPRUS Europe
Prague PRG Prague PRG CZECH REPUBLIC Europe
Copenhagen CPH Copenhagen CPH DENMARK Europe
Helsinki HEL Helsinki HEL FINLAND Europe
Lyon LYS Lyon LYS FRANCE Europe
Marseille MRS Marseille MRS FRANCE Europe
Nice NCE Nice NCE FRANCE Europe
Charles de Gaulle CDG Paris PAR FRANCE Europe
Orly ORY Paris PAR FRANCE Europe
Tegel TXL Berlin BER GERMANY Europe
Tempelhof THF Berlin BER GERMANY Europe
Schoenenfeld SXF Berlin BER GERMANY Europe
Cologne/Bonn CGN Cologne/Bonn CGN GERMANY Europe
Dusseldorf DUS Dusseldorf DUS GERMANY Europe
Frankfurt FRA Frankfurt FRA GERMANY Europe
Hamburg HAM Hamburg HAM GERMANY Europe
Munich MUC Munich MUC GERMANY Europe
Stuttgart STR Stuttgart STR GERMANY Europe
Athens ATH Athens ATH GREECE Europe
Budapest BUD Budapest BUD HUNGARY Europe
Reykjavik REK Reykjavik REK ICLAND Europe
Keflavek International KEF Keflavek International KEF ICLAND Europe
Dublin DUB Dublin DUB IRELAND Europe
Linate LIN Milan MIL ITALY Europe
Naples NAP Naples NAP ITALY Europe
Leonardo da Vinci (Fiumicino) FCO Rome ROM ITALY Europe
Turin TRN Turin TRN ITALY Europe
Venice VCE Venice VCE ITALY Europe
Malta (Valleta) MLA Malta (Valleta) MLA MALTA Europe
Amsterdam AMS Amsterdam AMS NETHERLANDS Europe
Rotterdam RTM Rotterdam RTM NETHERLANDS Europe
Fornebu Airport FBU Oslo OSL NORWAY Europe
Warsaw WAW Warsaw WAW POLAND Europe
Lisbon LIS Lisbon LIS PORTUGAL Europe
Bucharest BUH Bucharest BUH ROUMANIA Europe
Otopeni OTP Otopeni OTP ROUMANIA Europe
Moscow MOW Moscow MOW RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
Sheremetyevo SVO Sheremetyevo SVO RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
St.Petersburg LED St.Petersburg LED RUSSIAN FEDERATION-(West of the Ural Mountains)  Europe
Ljubijana LJU Ljubijana LJU SLOVENIA Europe
Barcelona BCN Barcelona BCN SPAIN Europe
Gran Canaria, Las Palmas LPA Gran Canaria, Las Palmas LPA SPAIN Europe
Madrid MAD Madrid MAD SPAIN Europe
Malaga AGP Malaga AGP SPAIN Europe
Palma de Maliorca PMI Palma de Maliorca PMI SPAIN Europe
Arlanda ARN Stockholm STO SWEDEN Europe
Geneva GVA Geneva GVA SWITZERLAND Europe
Zurich ZRH Zurich ZRH SWITZERLAND Europe
Esenboga ESB Ankara ANK TURKEY Europe
Istanbul IST Istanbul IST TURKEY Europe
Kiev IEV Kiev IEV UKRAINE Europe
Edinburgh EDI Birmingham BHX UNITED KINGDOM Europe
Glasgow GLA Glasgow GLA UNITED KINGDOM Europe
Heathrow LHR London LON UNITED KINGDOM Europe
Gatwick LGW London LON UNITED KINGDOM Europe
London City LOY London LON UNITED KINGDOM Europe
Luton International LTN London LON UNITED KINGDOM Europe
Stansted STN London LON UNITED KINGDOM Europe
Manchester MAN Manchester MAN UNITED KINGDOM Europe
Belgrade BEG Belgrade BEG YUGOSLAVIA Europe
Algiers ALG Algiers ALG ALGERIA Africa
Luanda LAD Luanda LAD ANGOLA Africa
Douala DLA Douala DLA CAMEROON Africa
Brazzaville BZV Brazzaville BZV CONGO Africa
Abidjan ABJ Abidjan ABJ CONGO Africa
Cairo CAI Cairo CAI EGYPT Africa
Addis Ababa ADD Addis Ababa ADD ETHIOPIA Africa
Libreville LBV Libreville LBV GABON Africa
Accra ACC Accra ACC GHANA Africa
Conakry OKY Conakry OKY GUINEA Africa
Nairobi NBO Nairobi NBO KENYA Africa
Monrovia MLW Monrovia MLW LIBERIA Africa
Tripoli TIP Tripoli TIP LIBYAN ARAB JAMAHIRIYA Africa
Antananarivo TNR Antananarivo TNR MADAGASCAR Africa
Lilongwe LLW Lilongwe LLW MALAWI Africa
Mauritius (Port Louis) MRU Mauritius (Port Louis) MRU MAURITIUS Africa
Casablanca CAS Casablanca CAS MOROCCO Africa
Maputo MPM Maputo MPM MOZAMBIQUE Africa
Windhoek WDH Windhoek WDH NAMIBIA Africa
Lagos LOS Lagos LOS NIGERIA Africa
Kigali KGL Kigali KGL RWANDA Africa
Dakar DKR Dakar DKR SENEGAL Africa
Freetown FNA Freetown FNA SIERRA LEONE Africa
Cape Town CPT Cape Town CPT SOUTH AFRICA Africa
Durban DUR Durban DUR SOUTH AFRICA Africa
Johannesburg JNB Johannesburg JNB SOUTH AFRICA Africa
Khartoum KRT Khartoum KRT SUDAN Africa
Dar es Salaam DAR Dar es Salaam DAR TANZANIA Africa
Tunis TUN Tunis TUN TUNISIA Africa
Entebbe EBB Entebbe EBB UGANDA Africa
Kinshasa FIH Kinshasa FIH ZAIRE Africa
Lusaka LUN Lusaka LUN ZAMBIA Africa
Harare HRE Harare HRE ZIMBABWE Africa
Bahrain BAH Bahrain BAH BAHRAIN Middle East
Tehran THR Tehran THR IRAN Middle East
Baghdad BGW Baghdad BGW IRAQ Middle East
Tel Aviv TLV Tel Aviv TLV ISRAEL Middle East
Amman AMM Amman AMM JORDAN Middle East
Kuwait KWI Kuwait KWI KUWAIT Middle East
Beirut BEY Beirut BEY LEBANON Middle East
Doha DOH Doha DOH QATAR Middle East
Jeddah JED Jeddah JED SAUDIA ARABI Middle East
Riyadh RUH Riyadh RUH SAUDIA ARABI Middle East
Damascus DAM Damascus DAM SYRIA Middle East
Abu Dhabi AUH Abu Dhabi AUH UNITED ARAB EMIRATES Middle East
Dubai DXB Dubai DXB UNITED ARAB EMIRATES Middle East
Kabul KBL Kabul KBL AFGHANISTAN Asia
Dhaka DAC Dhaka DAC BANGLADESH Asia
Bandar Seri Begawan BWN Bandar Seri Begawan BWN BRUNEI DARUSSALAM Asia
Beijing BJS Beijing BJS CHINA Asia
Capital PEK Capital PEK CHINA Asia
Guangzhou CAN Guangzhou CAN CHINA Asia
Pudong PVG Shanghai SHA CHINA Asia
Hong Kong HKG Hong Kong HKG HONG KONG Asia
Mumbay (former Bombay) BOM Mumbay (former Bombay) BOM INDIA Asia
Calcutta CCU Calcutta CCU INDIA Asia
Delhi DEL Delhi DEL INDIA Asia
Chennai(former Madras) MAA Chennai(former Madras) MAA INDIA Asia
Jakarta JKT Jakarta JKT INDONESIA Asia
Osaka OSA Osaka OSA JAPAN Asia
Narita NRT Tokyo TYO JAPAN Asia
Haneda HND Tokyo TYO JAPAN Asia
Pyongyang FNJ Pyongyang FNJ KOREA, DEMOCRATIC Asia
Seoul SEL Seoul SEL KOREA, REPUBLIC OF Asia
Kuala Lumpur KUL Kuala Lumpur KUL MALAYSIA Asia
Ulan Bator ULN Ulan Bator ULN MONGOLIA Asia
Katmandu KTM Katmandu KTM NEPAL Asia
Karachi KHI Karachi KHI PAKISTAN Asia
Manila MNL Manila MNL PHILIPPINES Asia
Omsk OMS Omsk OMS RUSSIAN FEDER ATION (East of the Ural) Asia
Khabarovsk KHV Khabarovsk KHV RUSSIAN FEDER ATION (East of the Ural) Asia
Singapore SIN Singapore SIN SINGAPORE Asia
Colombo CMB Colombo CMB SRI LANKA Asia
Taipei TPE Taipei TPE TAIWAN Asia
Bangkok BKK Bangkok BKK THAILAND Asia
Hanoi HAN Hanoi HAN VIET NAM Asia
Ho Chi Mink City SGN Ho Chi Mink City SGN VIET NAM Asia
Adelaide ADL Adelaide ADL AUSTRALIA Australia and the pacific
Brisbane BNE Brisbane BNE AUSTRALIA Australia and the pacific
Canberra CBR Canberra CBR AUSTRALIA Australia and the pacific
Melbourne MEL Melbourne MEL AUSTRALIA Australia and the pacific
Perth PER Perth PER AUSTRALIA Australia and the pacific
Sydney SYD Sydney SYD AUSTRALIA Australia and the pacific
Nadi NAN Nadi NAN FIJI Australia and the pacific
Papeete PPT Papeete PPT FRENCH POL YNESIA Australia and the pacific
Honolulu HNL Honolulu HNL HAWALL, USA Australia and the pacific
Noumea NOU Noumea NOU NEW CALEDONIA Australia and the pacific
Auckland AKL Auckland AKL NEW ZEALAND Australia and the pacific
Christchurch CHC Christchurch CHC NEW ZEALAND Australia and the pacific
Port Moresby POM Port Moresby POM PAPUA NEW GUINEA Australia and the pacific`;
var CONTINENTS = ["North America", "South America", "Europe", "Africa", "Middle East", "Asia", "Australia and the pacific"];
function parseWorldCities(raw) {
  const rows = [];
  for (const rawLine of raw.split("\n")) {
    const line = rawLine.trim().replace(/\s+/g, " ");
    if (!line) continue;
    const continent = CONTINENTS.find((c) => line.endsWith(` ${c}`));
    if (!continent) continue;
    const head = line.slice(0, line.length - continent.length).trim();
    const match = /^(.*?)\s+([A-Z]{3})\s+(.*?)\s+([A-Z]{3})\s+([A-Z].*)$/.exec(head);
    if (!match) continue;
    rows.push({ airport: match[1].trim(), airportCode: match[2], city: match[3].trim(), cityCode: match[4], country: match[5].trim(), continent });
  }
  return rows;
}
var WORLD_CITY_ROWS = parseWorldCities(WORLD_CITIES_RAW);

// src/client/ocrHelp.ts
var OCR_HELP = {
  "address": "\u2022 \u5FC5\u7F8E\u56FD\u822A\u7A7A\u516C\u53F8\n\u2022 AC\u52A0\u62FF\u5927\u822A\u7A7A\u516C\u53F8\n\u2022\u8FCE\u6CD5\u56FD\u822A\u7A7A\u516C\u53F8\n\u2022 AY\u82AC\u5170\u822A\u7A7A\u516C\u53F8\n\u2022\u8FBD\u610F\u5927\u5229\u822A\u7A7A\u516C\u53F8\n\u2022BA\u82F1\u56FD\u822A\u7A7A\u516C\u53F8\n\u2022 BI\u6C76\u83B1\u822A\u7A7A\u516C\u53F8\n\u2022 BR\u957F\u8363\u822A\u7A7A\u516C\u53F8\n\u2022 CI\u4E2D\u534E\u822A\u7A7A\u516C\u53F8\n\u202200\u5927\u9646\u822A\u7A7A\u516C\u53F8\n\u2022 CX\u56FD\u6CF0\u822A\u7A7A\u516C\u53F8\n\u2022 \u5805\u963F\u8054\u914B\u822A\u7A7A\u516C\u53F8\n\u2022 F\u51B0\u5C9B\u822A\u7A7A\u516C\u53F8\n\u2022GA\u5609\u9C81\u8FBE\u5370\u5EA6\u5C3C\u897F\u4E9A\u822A\u7A7A\u516C\u53F8\n\u2022\u5EF6\u53F0\u6E7E\u590D\u5174\u822A\u7A7A\u516C\u53F8\n\u2022 \u6B63\u65E5\u672C\u822A\u7A7A\u516C\u53F8\n\u2022 KA\u6E2F\u9F99\u822A\u7A7A\u516C\u53F8\n\u2022\u5EF6\u5927\u97E9\u822A\u7A7A\u516C\u53F8\n\u2022 K\u8377\u5170\u822A\u7A7A\u516C\u53F8\n\u2022LH\u6C49\u838E\u822A\u7A7A\u516C\u53F8\n\u2022 NH\u9A6C\u6765\u897F\u4E9A\u822A\u7A7A\u516C\u53F8\n\u2022 NH\u5168\u65E5\u7A7A\u822A\u7A7A\u516C\u53F8\n\u2022 W\u7F8E\u56FD\u897F\u5317\u822A\u7A7A\u516C\u53F8\n\u2022W\u65B0\u897F\u5170\u822A\u7A7A\u516C\u53F8\n\u2022OS\u5965\u5730\u5229\u822A\u7A7A\u516C\u53F8\n\u2022\u8679\u97E9\u4E9A\u822A\u7A7A\u516C\u53F8\n\u2022PR\u83F2\u5F8B\u5BBE\u822A\u7A7A\u516C\u53F8\n\u2022\u5375\u6FB3\u6D32\u822A\u7A7A\u516C\u53F8\n\u2022\u5438\u5361\u5854\u5C14\u822A\u7A7A\u516C\u53F8\n\u2022 RG\u5DF4\u897F\u822A\u7A7A\u516C\u53F8\n\u2022 SK\u5317\u6B27\u822A\u7A7A\u516C\u53F8\n\u20223Q\u65B0\u52A0\u5761\u822A\u81F3\u516C\u53F8\n\u2022 S\u4FC4\u7F57\u65AF\u822A\u7A7A\u516C\u53F8\n\u2022TG\u6CF0\u56FD\u822A\u7A7A\u516C\u53F8\n\u20221\u571F\u8033\u5176\u822A\u7A7A\u516C\u53F8\n\u20221\u7F8E\u56FD\u8054\u5408\u822A\u7A7A\u516C\u53F8\n\u2022\u4E9A\u65AF\u91CC\u5170\u5361\u822A\u7A7A\u516C\u53F8\n\u2022\u6536\u897F\u73ED\u7259\u6B27\u6D32\u822A\u7A7A\u516C\u53F8\n\u2022 VS\u7DAD\u73CD\u822A\u7A7A\u516C\u53F8\nAA\u7F8E\u56FD\u822A\u7A7A\u516C\u53F8\n\u4E2D\u56FD\u533A\u9884\u8BA2\u4E2D\u5FC3\uFF1A\uFF08021\uFF09 -63758686\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u9EC4\u9642\u5317\u8DEF227\u53F7\u4E2D\u533A\u5E7F\u573A702\u5BA4\n\u90AE\u7F16\uFF1A200003\n\u7535\u8BDD\uFF1A\uFF08021\uFF0963758610\n\u4F20\u771F\uFF1A\uFF08021\uFF09 63758611\nEMAIL: SHA. SALESOAA. COM\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u9EA6\u5B50\u5E97\u885737\u53F7\u76DB\u798F\u5927\u53A6100\u5BA4\n\u90AE\u7F16\uFF1A100026\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 85276188\n\u4F20\u771F\uFF1A\uFF08010\uFF0985276189\nEMAIL: XIANG. ZHOUOAA.COK\nNCHENOHUNGNKIT. COM\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u73AF\u5E02\u4E1C\u8DEF368\u53F7\u82B1\u56ED\u5927\u53A61213-15\u5BA4\n\u90AE\u7F16\uFF1A510064\n\u7535\u8BDD\uFF1A\uFF08020\uFF0983878389\n\u4F20\u771F\uFF1A\uFF08020\uFF09 83879055\nEMATL: ELINOHUNGNKIT.COM\n\nAC\u52A0\u62FF\u5927\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\u71D5\u838E\u4E2D\u5FC3C301\u5BA4\n\u90AE\u7F16\uFF1A100016\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 64649168\n\u4F20\u771F\uFF1A\uFF08010\uFF09 64625772\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF1468\u53F7\u4E2D\u6B23\u5927\u53A63901\u5BA4\n\u90AE\u7F16\uFF1A200040\nTEL: 021-62472967\nFAX:021-62472971\nAF\u6CD5\u56FD\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u671D\u5916\u5927\u885718\u53F7\u4E30\u8054\u5E7F\u573A\u5927\u53A6512-515\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65881395/96/97\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65881426\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF128\u53F7\u6C38\u65B0\u5E7F\u573A1301\u5BA4\n\u9500\u552E\u90E8BSP\u7968\uFF1A\uFF08021\uFF0963509164\n\u4F20\u771F\uFF1A\uFF08021\uFF09 63509161\n10\u4EBA\u4EE5\u4E0A\u56E2\u961F\u7968\uFF1A\uFF08021\uFF09 63509199\n\u7968\u53F0\uFF1A\nEmai1:mail.cto. SHA@airfrance.fr\n\u4F20\u771F\uFF1A\uFF08021\uFF09 63606655\n\u673A\u573A\u5BA2\u6237\u70ED\u7EBF\uFF1A\uFF08021\uFF09 68355666\uFF0816\u70B9\u4EE5\u540E\uFF09\n\u6CD5\u822A\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u4F53\u80B2\u897F\u8DEF109\u53F7\u9AD8\u76DB\u5927\u53A613\u697C\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 38785201\n\u4F20\u771F\uFF1A\uFF08020\uFF0938785200\n\u987E\u5BA2\u670D\u52A1\u70ED\u7EBF\uFF1A4008 808 808\n\u4F20\u771F\uFF1A\uFF08020\uFF0938782255\n\u673A\u573A\u5BA2\u6237\u70ED\u7EBF\uFF1A\uFF08020\uFF09 35067521\n\u6CD5\u822A\u5317\u4EAC/\u4E0A\u6D77/\u5E7F\u5DDE\u91CC\u7A0B\u5361\n\u7535\u8BDD\uFF1A4008 808 808\n\u4F20\u771F\uFF1A\uFF08020\uFF093878 5401\nEmail: mail. frequenceplus. china@airfrance.fr\n\u5883\u5916\u5BA2\u7968\u7684\u53D8\u66F4\uFF1A\n\u7535\u8BDD\uFF1A4008 808 808\n\u4F20\u771F\uFF1A\uFF08020\uFF09 38785225\nAY\u82AC\u5170\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5EFA\u56FD\u95E8\u5916\u5927\u885722\u53F7\u8D5B\u7279\u5927\u53A6204\u5BA4\n\u90AE\u7DE8\uFF1A100004\n\u9500\u552E\u90E8\u7535\u8BDD\uFF1A\n\uFF08010\uFF0965120856\u300113901247506\n\uFF08010\uFF09 65120962\u300113910080225\n\uFF08010\uFF09 65150096\u300113911815650\n\uFF08010\uFF09 65150397\u300113910560811\n\u9884\u8BA2\u90E8\u7535\u8BDD\uFF1A\uFF08010\uFF0965127180/65127181\n\u4F20\u771F\uFF1A\uFF08010\uFF0965127182\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u5357\u4EAC\u897F\u8DEF1168\u53F7\u4E2D\u4FE1\u6CF0\u5BCC\u5E7F\u573A2406\u5BA4\n\u90AE\u7DE8\uFF1A200041\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 52928534/52929543/52929544\n\nAZ\u610F\u5927\u5229\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u5EFA\u56FD\u8DEF118\u53F7\u62DB\u5546\u5C40\u5927\u53A618\u697C1828\u623F\u95F4\n\u90AE\u7F16\uFF1A100022\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65672299\n\u4F20\u771F\uFF1A\uFF08010\uFF0965662721\nEmai1: alitalia055@vip.sina. com\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u957F\u4E50\u8DEF989\u53F7\u4E16\u7EAA\u5546\u8D38\u5E7F\u573A36\u697C3607\u623F\u95F4\n\u90AE\u7F16\uFF1A200031\n\u7535\u8BDD\uFF1A\uFF08021\uFF0961031133\u8F6C100\nBA\u82F1\u56FD\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u5EFA\u56FD\u95E8\u5916\u5927\u885722\u53F7\u8D5B\u7279\u5927\u53A6210\u5BA4\n\u90AE\u7DE8\uFF1A100004\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 85115599/\u9884\u5B9A\u7535\u8BDD\n\uFF08010\uFF09 85116699/\u9500\u552E\u7535\u8BDD\n\u4F20\u771F\uFF1A\uFF08010\uFF0965123637\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u7535\u8BDD\uFF1A\uFF08021\uFF0932100258\u8F6C105\u6216109\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62714947\n\u4E2D\u56FD\u533A\uFF1A\n\u9884\u5B9A\u53CA\u51FA\u7968\u514D\u8D39\u70ED\u7EBF\uFF1A8008108012 \u82F1\u822A\u7F51\u7AD9\uFF1Awww.ba.com\n\u82F1\u822A\u5B66\u751F\u4E2D\u6587\u7F51\u7AD9\uFF1A\nwww.BAstudents.com\n\u82F1\u822A\u4F1A\u5458\u4FF1\u4E50\u90E8\u514D\u8D39\u70ED\u7EBF\uFF1A\n10800-440-0031\nBI\u6C76\u83B1\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 52986688\n\u4F20\u771F\uFF1A\uFF08021\uFF09 52985241\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u73AF\u5E02\u4E1C\u8DEF368\u53F7\u82B1\u56ED\u5927\u53A6937\u5BA4\n\u90AE\u7F16\uFF1A510064\n\u7535\u8BDD\uFF1A\uFF08020\uFF0983871335\u6216\n\uFF08020\uFF09 83313575\n\u4F20\u771F\uFF1A83313865\nBR\u957F\u8363\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u4E1C\u57CE\u533A\u4E1C\u957F\u5B89\u88571\u53F7\u4E1C\u65B9\u5E7F\u573A\u897F\u4E09\u5199\u5B57\u697C1504\u5BA4\n\u90AE\u7F16\uFF1A100738\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 85181985\n\u4F20\u771F\uFF1A\uFF08010\uFF09 85181529\n\u8FD9\u53E3\u4E09\u5DEB\n\nGE\u53F0\u6E7E\u590D\u5174\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u8BA2\u4F4D\u670D\u52A1\uFF08\u65E0\u529E\u4E8B\u5904\uFF09\n\u7535\u8BDD\uFF1A\uFF08021\uFF095308 3238-3236\u6216 \uFF08021\uFF09 53083280\n\u4FE1\u7BB1\uFF1Aanichi@email. tna. com. tw\nJL\u65E5\u672C\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u5EFA\u56FD\u95E8\u5916\u5927\u8857\u753226\u53F7\u957F\u5BCC\u5BAB\u529E\u516C\u697C1F\n\u90AE\u7DE8\uFF1A100022\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65139863\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65139865\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF1266\u53F7\u6052\u9686\u5E7F\u573A\u5546\u573A435\u5BA4\n\u90AE\u7DE8\uFF1A200000\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 62882599\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62882502\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u6D41\u82B1\u8DEF\u4E2D\u56FD\u5927\u9152\u5E97A203\u5BA4\n\u90AE\u7F16\uFF1A510000\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 86665602\n\u4F20\u771F\uFF1A\uFF08020\uFF09 86665603\nKA\u6E2F\u9F99\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u6DEE\u6D77\u4E2D\u8DEF138\u53F7\u4E0A\u6D77\u5E7F\u573A\u529E\u516C\u697C2101-2104\u5BA4\n\u90AE\u7F16\uFF1A200000\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 63756375\n\u4F20\u771F\uFF1A\uFF08021\uFF09 63756700\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u4E1C\u57CE\u533A\u5EFA\u56FD\u95E8\u5185\u5927\u885718\u53F7\u6052\u57FA\u4E2D\u5FC3\u529E\u516C\u697C1\u5EA717\u697C1710\u5BA4\n\u90AE\u7DE8\uFF1A100000\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65139863\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65139865\nKE\u5927\u97E9\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u9704\u4E91\u8DEF38\u53F7\u76DB\u4E16\u5927\u53A61602\u5BA4\n\u90AE\u7F16\uFF1A100027\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 84538134/35\n\u4F20\u771F\uFF1A\uFF08010\uFF09 84538124\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5174\u4E49\u8DEF8\u53F7\u4E07\u90FD\u4E2D\u5FC334\u697C3406\u5BA4\n\u90AE\u7DE8\uFF1A200336\n\u7535\u8BDD\uFF1A021-52082113\n\u4F20\u771F\uFF1A021-52082772\n\u4E2D\u56FD\u9884\u8BA2\u4E2D\u5FC3\u7535\u8BDD\uFF1A40065-88888\nKL\u8377\u5170\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u56FD\u9645\u8D38\u6613\u4E2D\u5FC3\u529E\u516C\u5927\u53A6\u897F\u697C501B\u5BA4\n\u90AE\u7F16\uFF1A100004\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65054838\u62166505489\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65054835\n\u8FD4\u56DE\u4E14\u5F55\n\nCI\u4E2D\u534E\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u4ED9\u971E\u8DEF299\u53F7\u8FDC\u4E1C\u56FD\u9645\u5E7F\u573AB\u5EA71906\u5BA4\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 51095297\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62351476\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u4E1C\u57CE\u533A\u5EFA\u56FD\u95E8\u5185\u5927\u88577\u53F7\u5149\u534E\u957F\u5B89\u5927\u53A61\u5EA7601\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65102671/73/74\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65102677\nCO\u5927\u9646\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u671D\u9633\u533A\u9EA6\u5B50\u5E97\u885737\u53F7\u76DB\u798F\u5927\u53A6500\u5BA4\n\u90AE\u7DE8\uFF1A100026\n\u8BA2\u7968\u7535\u8BDD\uFF1A\uFF08010\uFF09 85276686\n\u9500\u552E\u7535\u8BDD\uFF1A\uFF08010\uFF09 85276696\n\u4F20\u771F\uFF1A\uFF08010\uFF09 85276680\nCX\u56FD\u6CF0\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u4E4C\u9C81\u6728\u9F50\u5317\u8DEF457\u53F7\u671D\u4EE3\u5546\u52A1\u4E2D\u5FC3711\u5BA4\n\u90AE\u7F16\uFF1A200040\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 62495398\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62495399\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u65B0\u6E90\u5357\u8DEF6\u53F7\u4EAC\u57CE\u5927\u53A61701\u5BA4\n\u90AE\u7DE8\uFF1A100004\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 84868536\n\u4F20\u771F\uFF1A\uFF08010\uFF09 84861701\nEK\u963F\u8054\u914B\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF1468\u53F7\u4E2D\u6B23\u5927\u53A63302-3303\u5BA4\n\u90AE\u7F16\uFF1A200040\n\u7535\u8BDD\uFF1A\uFF08021\uFF0932229999\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62899808\nET\u57C3\u53CA\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u5EFA\u56FD\u95E8\u5916\u5927\u88571\u53F7\u56FD\u8D38\u5927\u53A62\u5EA7L203\u5BA4\n\u90AE\u7DE8\uFF1A100004\n\u7535\u8BDD\uFF1A\uFF08010\uFF0965050315\n\u4F20\u771F\uFF1A\uFF08010\uFF0965054120\nFI\u51B0\u5C9B\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6CB31\u5EA76310\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65906699\u8F6C680681\n\u4F20\u771F\uFF1A\uFF08010\uFF0965906691\nGA\u5609\u9C81\u8FBE\u5370\u5EA6\u5C3C\u897F\u4E9A\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u671D\u9633\u533A\u5149\u534E\u8DEF1\u53F7\u5609\u91CC\u4E2D\u5FC3\u5357\u5199\u5B57\u697C7\u5C42717-720\u5BA4\n\u90AE\u7F16\uFF1A100020\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65613399\u621665614499\n\u8FD4\u56DE\u4E14\u5F55\n\nLH\u6C49\u838E\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\u71D5\u838E\u4E2D\u5FC3\u5199\u5B57\u697CC202\u5BA4\n\u90AE\u7F16\uFF1A100016\n\u7535\u8BDD\uFF1A\n\uFF08010\uFF0964688838->\u62D41\u4E2D\u6587\u670D\u52A1->\u518D\u62D43\n\u56E2\u961F\u9884\u5B9A\uFF1A\uFF08010\uFF0964653535\n\u91CC\u7A0B\u7D2F\u8BA1\u4F1A\u5458\u4E13\u7EBF\uFF1A\n\uFF08010\uFF09 64688838->\u62D41\u4E2D\u6587\u670D\u52A1->\u518D\u62D42\n\u4F20\u771F\uFF1A\uFF08010\uFF0964653223\n\u5E02\u573A\u9500\u552E\u90E8\uFF1A\uFF08010\uFF09 64688838->\u62D41\u4E2D\u6587\u670D\u52A1->\u518D\u62D4\u52A85->\u518D\u62D4\u5206\u673A\u53F7\n\u4F20\u771F\uFF1A\uFF08010\uFF09 64651826\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5362\u6E7E\u533A\u6E56\u6EE8\u8DEF222\u53F7\u4F01\u4E1A\u5929\u57301\u53F7\u697C\u4E09\u697C\n\u90AE\u7F16\uFF1A200021\nTEL\uFF1A 021-53524999\nFAX: 021-63406889\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u6D41\u82B1\u8DEF\u4E2D\u56FD\u5927\u9152\u5E97C1557-1559\n\u90AE\u7DE8\uFF1A510620\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 28326588\n\u4F20\u771F\uFF1A\uFF08021\uFF09 28326589\nMH\u9A6C\u6765\u897F\u4E9A\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u5EFA\u56FD\u95E8\u5916\u5927\u8857\u4E00\u53F7\u56FD\u8D38\u5927\u53A62\u5EA710\u5C421005\n\u90AE\u7DE8\uFF1A100000\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65052681\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65052680\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF1376\u53F7\u4E0A\u6D77\u5546\u57CE\u4E1C\u5CF0209\u5BA4\n\u90AE\u7F16\uFF1A200040\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 62798579\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62798657\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u73AF\u5E02\u4E1C\u8DEF\u4E09\u516D\u516B\u53F7\u82B1\u56ED\u9152\u5E97104-05\n\u90AE\u7F16\uFF1A510000\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 83358828\n\u4F20\u771F\uFF1A\uFF08020\uFF09 83358898\n\u53A6\u95E8\u529E\u4E8B\u5904\n\u53A6\u95E8\u5E02\u9547\u6D77\u8DEF\u5341\u4E8C\u53F7\u4E4B\u516B\u53A6\u95E8\u5047\u65E5\u6D77\u666F\u5927\u9152\u5E97\u4E8C\u5C42\n\u90AE\u7F16\uFF1A361001\n\u7535\u8BDD\uFF1A\uFF080592\uFF09 2108388\u62162030823\n\u4F20\u771F\uFF1A\uFF080592\uFF09 2108988\n\nNH\u5168\u65E5\u7A7A\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4E1C\u4E09\u73AF\u5317\u8DEF5\u53F7\u5317\u4EAC\u53D1\u5C55\u5927\u53A6\u4E00\u5C42\n\u90AE\u7F16\uFF1A100004\n\u9884\u5B9A\u90E8\u7535\u8BDD\uFF1A\uFF08010\uFF096590 9191\n\u9500\u552E\u90E8\u7535\u8BDD\uFF1A\uFF08010\uFF09 6590 9177\n\u4F20\u771F\uFF1A\uFF08010\uFF09 6590 9185\nE-MAIL: agentdesk-bjs@ana.co. jp\n\u5929\u6D25\u529E\u4E8B\u5904\n\u5929\u6D25\u5E02\u548C\u5E73\u533A\u89E3\u653E\u5317\u8DEF219\u53F7\u5929\u6D25\u51EF\u60A6\u9152\u5E97\u4E00\u5C42\n\u90AE\u7DE8\uFF1A300042\n\u7535\u8BDD\uFF1A\uFF08022\uFF09 2339 6688\n\u4F20\u771F\uFF1A\uFF08022\uFF09 2330 4275\nE-MAIL: bsptsn@ana. co.Jp\n\u53A6\u95E8\u529E\u4E8B\u5904\n\u53A6\u95E8\u5E02\u9547\u6D77\u8DEF12-8\u53F7\u53A6\u95E8\u5047\u65E5\u6D77\u666F\u5927\u9152\u5E97205\n\u90AE\u7DE8\uFF1A361001\n\u9884\u5B9A\u90E8\u7535\u8BDD\uFF1A\uFF080592\uFF09205 1888\n\u9500\u552E\u90E8\u7535\u8BDD\uFF1A\uFF080592\uFF09 211 2317\n\u4F20\u771F\uFF1A\uFF080592\uFF09 211 0537\nE-MAIL\uFF1A xmnsseana. co. Jp\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5357\u4EAC\u897F\u8DEF1376\u53F7\u4E0A\u6D77\u5546\u57CE208A\n\u90AE\u7DE8\uFF1A200040\n\u9884\u5B9A\u90E8\u7535\u8BDD\uFF1A\uFF08021\uFF09 6279 7000\n\u9500\u552E\u90E8\u7535\u8BDD\uFF1A\n\uFF08021\uFF09 6279 7003\n\u4F20\u771F\uFF1A\uFF08021\uFF09 6279 7002\nE-MAIL: BSPSHA@ana. co. Jp\n\u6C88\u9633\u529E\u4E8B\u5904\n\u6C88\u9633\u5E02\u548C\u5E73\u533A\u5357\u4EAC\u5317\u8DEF206\u53F7\u57CE\u5E02\u5E7F\u573A\u4E00\u5EA72-116\u53F7\n\u90AE\u7DE8\uFF1A110001\n\u7535\u8BDD\uFF1A\uFF08024\uFF09 2334 1811\n\u4F20\u771F\uFF1A\uFF08024\uFF09 2334 1100\nE-MAIL\uFF1A sales-SHE@ana. co. jp\n\u9752\u5C9B\u529E\u4E8B\u5904\n\u9752\u5C9B\u5E02\u9999\u6E2F\u4E2D\u8DEF76\u53F7\u9752\u5C9B\u9890\u4E2D\u5047\u65E5\u9152\u5E976\u5C42\n\u90AE\u7F16\uFF1A266071\n\u7535\u8BDD\uFF1A\uFF080532\uFF09 578 3311\n\u4F20\u771F\uFF1A\uFF080532\uFF09 578 5504\nE-MAIL\uFF1A SAC. tanakalana. co.jp\n\u5927\u8FDE\u529E\u4E8B\u5904\n\u5927\u8FDE\u5E02\u897F\u5C97\u533A\u4E2D\u5C71\u8DEF147\u53F7\u68EE\u8302\u5927\u53A6\u4E00\u5C42\n\u90AE\u7F16\uFF1A116011\n\u7535\u8BDD\uFF1A\uFF080411\uFF09 360 5511\n\u4F20\u771F\uFF1A\uFF080411\uFF09360 6622\nE-MAIL\uFF1A BSP-DLC@ana. co. jp\n\nNW\u7F8E\u56FD\u897F\u5317\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5E02\u5185\u529E\u4E8B\u5904\uFF1A\u5317\u4EAC\u5EFA\u56FD\u95E8\u5916\u5927\u88571\u53F7\u4E2D\u56FD\u56FD\u8D38\u5927\u53A6\u897F\u697C5\u5C42 \u90AE\u7F16\uFF1A100004\n\u673A\u573A\u529E\u4E8B\u5904\uFF1A\u5317\u4EAC\u9996\u90FD\u56FD\u9645\u673A\u573A2\u53F7\u822A\u7AD9\u697C32271\u5BA4 \u90AE\u7F16\uFF1A100621\n\u9884\u8BA2/\u7968\u52A1\u90E8\uFF1A\u7535\u8BDD\uFF08010\uFF09 6505 3505\n\u4F20\u771F\uFF08010\uFF09 6505 5506\n\u9500\u552E\u90E8\uFF1A\u7535\u8BDD\uFF08010\uFF096505 1353/4\u8F6C\n\u4F20\u771F\uFF08010\uFF096505 2919\n\u673A\u573A\u529E\u4E8B\u5904\uFF1A\u7535\u8BDD \uFF08010\uFF09 6459 8891/2/3\n\u4F20\u771F\uFF08010\uFF096459 1294\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u5E02\u5185\u529E\u4E8B\u5904\uFF1A\u4E2D\u56FD\u4E0A\u6D77\u5357\u4EAC\u897F\u8DEF1376\u53F7\u4E0A\u6D77\u5546\u57CE207\u5BA4 \u90AE\u7F16\uFF1A200040\n\u673A\u573A\u529E\u4E8B\u5904\uFF1A\u4E2D\u56FD\u4E0A\u6D77\u6D66\u4E1C\u56FD\u9645\u673A\u573A\u822A\u7AD9\u697CB3-106\u5BA4 \u90AE\u7F16\uFF1A201202\n\u9884\u8BA2/\u7968\u52A1\u90E8\uFF1A\u7535\u8BDD \uFF08021\uFF09 6884 6884\n\u4F20\u771F800 810 1855\n\u9500\u552E\u90E8\uFF1A\u7535\u8BDD\uFF08021\uFF09 6279 8789\n\u4F20\u771F \uFF08021\uFF096279 8007\n\u673A\u573A\u529E\u4E8B\u5904\uFF1A\u7535\u8BDD \uFF08021\uFF09 6835 5492/3/4\n\u4F20\u771F\uFF08021\uFF09 6835 54 97\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u6D41\u82B1\u8DEF\u4E2D\u56FD\u5927\u9152\u5E97C\u5EA7509\u5BA4\n\u90AE\u7F16\uFF1A510015\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 86266868\n\u4F20\u771F\uFF1A\uFF08020\uFF09 86662020\nNZ\u65B0\u897F\u5170\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5357\u4EAC\u897F\u8DEF1168\u53F7\u4E2D\u4FE1\u6CF0\u5BCC\u5E7F\u573A35\u697C3511\u5BA4\n\u90AE\u7F16\uFF1A200041\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 51119006\n\u4F20\u771F\uFF1A\uFF08021\uFF09 51119007\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u5149\u534E\u8DEF1\u53F7\u5609\u91CC\u4E2D\u5FC3\u5317\u697C\u4E09\u5C42\n\u90AE\u7F16\uFF1A100020\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 85296568\n\u4F20\u771F\uFF1A\uFF08010\uFF09 85296569\nOS\u5965\u5730\u5229\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\u51EF\u5BBE\u65AF\u57FA\u996D\u5E97\u529E\u516C\u697CC215\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 6462 2161\n\u4F20\u771F\uFF1A\uFF08010\uFF09 6462 2166\nE-mai1:office. bei jing@AUA. com\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u9EC4\u6D66\u533A\u897F\u85CF\u4E2D\u8DEF268\u53F7\u6765\u798F\u58EB\u5E7F\u573A\u529E\u516C\u697C2904\u5BA4\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 6340 3411 800-810-0556\n\u4F20\u771F\uFF1A\uFF08021\uFF09 6340 3415\nE-mai1:AUA. SHA@163.com\n\nOZ\u97E9\u4E9A\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\u71D5\u838E\u4E2D\u5FC3W.102\n\u90AE\u7DE8\uFF1A100016\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 6468-4000\n\u4F20\u771F\uFF1A\uFF08010\uFF096468-1266\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5EF6\u5B89\u897F\u8DEF2000\u53F7\u8679\u6865\u99862\u5C42\n\u90AE\u7DE8\uFF1A200051\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 6219-4000\n\u4F20\u771F\uFF1A\uFF08021\uFF09 6270-3167\n\u957F\u6625\u529E\u4E8B\u5904\n\u957F\u6625\u5E02\u9999\u683C\u91CC\u62C9819\u53F7\n\u90AE\u7F16\uFF1A130061\n\u7535\u8BDD\uFF1A\uFF080431\uFF09 894-8948\n\u4F20\u771F\uFF1A\uFF080431\uFF09 896-3694\n\u54C8\u5C14\u6EE8\u529E\u4E8B\u5904\n\u54C8\u5C14\u6EE8\u5E02\u4E2D\u5C71\u8DEF93\u53F7\u4FDD\u5229\u5927\u53A6603\u5BA4\n\u90AE\u7DE8\uFF1A150036\n\u7535\u8BDD\uFF1A\uFF080451\uFF09 8234-4000\n\u4F20\u771F\uFF1A\uFF080451\uFF09 8232-5652\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u73AF\u5E02\u4E1C\u8DEF\u4E16\u754C\u8D38\u6613\u4E2D\u5FC3\u5357\u5854906\u5BA4\n\u90AE\u7F16\uFF1A510095\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 8760-6677\n\u4F20\u771F\uFF1A\uFF08020\uFF09 8760-4108\n\u70DF\u53F0\u529E\u4E8B\u5904\n\u70DF\u53F0\u5E02\u5357\u5927\u8857236\u53F7\u78A7\u6D77\u5927\u53A61\u5C42\n\u90AE\u7F16\uFF1A264001\n\u7535\u8BDD\uFF1A\uFF080535\uFF09663-0080\n\u4F20\u771F\uFF1A\uFF080535\uFF09 663-0324\n\u6842\u6797\u529E\u4E8B\u5904\n\u6842\u6797\u5E02\u6F13\u6C5F\u8DEF\u6842\u6797\u89C2\u5149\u9152\u5E972\u5C42\n\u90AE\u7DE8\uFF1A541004\n\u7535\u8BDD\uFF1A\uFF080773\uFF09 588-4000\n\u4F20\u771F\uFF1A\uFF080773\uFF09 588-4880\n\u897F\u5B89\u529E\u4E8B\u5904\n\u9655\u897F\u7701\u897F\u5B89\u5E02\u52B3\u52A8\u5357\u8DEF296\u53F7\u897F\u5317\u6C11\u822A\u5927\u53A61621\u623F\n\u90AE\u7F16\uFF1A710082\n\u7535\u8BDD\uFF1A\uFF08029\uFF09 8879-3405\n\u4F20\u771F\uFF1A\uFF08029\uFF09 8879-3048\n\u5357\u4EAC\u529E\u4E8B\u5904\n\u5357\u4EAC\u5E02\u4E2D\u5C71\u5357\u8DEF49\u53F7\u5546\u8302\u4E16\u7EAA\u5E7F\u573A16\u697CA5\n\u90AE\u7F16\uFF1A210005\n\u7535\u8BDD\uFF1A\uFF08025\uFF098689-3143\n\u4F20\u771F\uFF1A\uFF08025\uFF09 8689-3145\n\u6210\u90FD\u529E\u4E8B\u5904\n\u6210\u90FD\u5E02\u63D0\u7763\u885788\u53F7\u56DB\u5DDD\u5EFA\u884C\u5927\u53A62801\u5BA4\n\u90AE\u7DE8\uFF1A610047\n\u7535\u8BDD\uFF1A\uFF08028\uFF09 8676-7518\n\u4F20\u771F\uFF1A\uFF08028\uFF09 8676-7388\n\u91CD\u5E86\u529E\u4E8B\u5904\n\u91CD\u5E86\u5E02\u6E1D\u4E2D\u533A\u4E2D\u5C71\u4E09\u8DEF139\u53F7\u5E0C\u5C14\u987F\u5546\u52A1\u5927\u53A6601\u5BA4\n\u90AE\u7F16\uFF1A400015\n\u7535\u8BDD\uFF1A\uFF08023\uFF09 8903-9441\n\u4F20\u771F\uFF1A\uFF08023\uFF09 8903-9444\n\n\u5357\u4EAC\u529E\u4E8B\u5904\n\u5357\u4EAC\u5E02\u4E2D\u5C71\u5357\u8DEF49\u53F7\u5546\u8302\u4E16\u7EAA\u5E7F\u573A16\u697CA5\n\u90AE\u7F16\uFF1A210005\n\u7535\u8BDD\uFF1A\uFF08025\uFF09 8689-3143\n\u4F20\u771F\uFF1A\uFF08025\uFF09 8689-3145\n\u6210\u90FD\u529E\u4E8B\u5904\n\u6210\u90FD\u5E02\u63D0\u7763\u885788\u53F7\u56DB\u5DDD\u5EFA\u884C\u5927\u53A62801\u5BA4\n\u90AE\u7F16\uFF1A610047\n\u7535\u8BDD\uFF1A\uFF08028\uFF09 8676-7518\n\u4F20\u771F\uFF1A\uFF08028\uFF09 8676-7388\n\u91CD\u5E86\u529E\u4E8B\u5904\n\u91CD\u5E86\u5E02\u6E1D\u4E2D\u533A\u4E2D\u5C71\u4E09\u8DEF139\u53F7\u5E0C\u5C14\u987F\u5546\u52A1\u5927\u53A6601\u5BA4\n\u90AE\u7F16\uFF1A400015\n\u7535\u8BDD\uFF1A\uFF08023\uFF09 8903-9441\n\u4F20\u771F\uFF1A\uFF08023\uFF09 8903-9444\n\u676D\u5DDE\u529E\u4E8B\u5904\n\u676D\u5DDE\u5E02\u5EF6\u5B89\u897F\u8DEF528\u53F7\u6807\u529B\u5927\u53A620\u5C42\n\u90AE\u7F16\uFF1A300016\n\u7535\u8BDD\uFF1A\uFF080571\uFF09 8577-3699\n\u4F20\u771F\uFF1A\uFF080571\uFF09 8577-4307\n\u6DF1\u5733\u529E\u4E8B\u5904\n\u6DF1\u5733\u5E02\u9EC4\u7530\u673A\u573A\u822A\u7A7A\u8D27\u8FD0\u7AD9312\u623F\n\u90AE\u7F16\uFF1A518218\n\u7535\u8BDD\uFF1A\uFF080755\uFF092777-0552\n\u4F20\u771F\uFF1A\uFF080755\uFF09 2777-0553\n\u6C88\u9633\u529E\u4E8B\u5904\n\u6C88\u9633\u5E02\u548C\u5E73\u533A\u548C\u5E73\u5317\u5927\u885769\u53F7\u603B\u7EDF\u5927\u53A6C\u5EA71108\u5BA4\n\u90AE\u7F16\uFF1A110003\n\u7535\u8BDD\uFF1A\uFF08024\uFF09 2281-5077\n\u4F20\u771F\uFF1A\uFF08024\uFF09 2281-5522\n\u9752\u5C9B\u529E\u4E8B\u5904\n\u9752\u5C9B\u5E02\u5357\u533A\u9999\u6E2F\u4E2D\u8DEF38\u53F7\u9633\u5149\u767E\u8D27\u65D7\u9753\u5927\u53A66\u5C42\n\u90AE\u7F16\uFF1A266071\n\u7535\u8BDD\uFF1A\uFF080532\uFF09 6677-171\n\u4F20\u771F\uFF1A\uFF080532\uFF09 6677-187\n\u5929\u6D25\u529E\u4E8B\u5904\n\u5929\u6D25\u5E02\u6CB3\u897F\u533A\u5357\u4EAC\u8DEF20\u53F7\u91D1\u7687\u5927\u53A62808\u5BA4\n\u90AE\u7DE8\uFF1A300042\n\u7535\u8BDD\uFF1A\uFF08022\uFF09 2302-9333\n\u4F20\u771F\uFF1A\uFF08022\uFF09 2302-9336\n\u5A01\u6D77\u529E\u4E8B\u5904\n\u5A01\u6D77\u5E02\u56FD\u9645\u673A\u573A\uFF08\u5927\u6C34\u6CCA\u56FD\u9645\u673A\u573A\uFF09\u516C\u5B89\u697C2\u5C42\n\u90AE\u7F16\uFF1A264200\n\u7535\u8BDD\uFF1A\uFF080631\uFF09864-2000\n\u4F20\u771F\uFF1A\uFF080631\uFF09 864-7766\n\u5EF6\u5409\u529E\u4E8B\u5904\n\u5EF6\u5409\u5E02\u89E3\u653E\u8DEF50\u53F7\u6210\u5B9D\u5927\u53A615\u697C1508\u5BA4\n\u90AE\u7F16\uFF1A133000\n\u7535\u8BDD\uFF1A\uFF080433\uFF09 291-4545\n\u4F20\u771F\uFF1A\uFF080433\uFF09 291-6464\n\u9999\u6E2F\u529E\u4E8B\u5904\nUNIT3407-8, GLOUCESTER TOWER, LANDMARK 11 PEDDER STREET, CENTRAL, HK\n\u7535\u8BDD\uFF1A\uFF080852\uFF09 2523-8585\n\u4F20\u771F\uFF1A\uFF080852\uFF09 2524-6152\n\u8FD4\u56DE\u76EE\u5F55\uFF0C\n\nQR\u5361\u5854\u5C14\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u671D\u9633\u95E8\u5916\u5927\u885726\u53F7\uFF0C\u671D\u5916IEN\u5199\u5B57\u4E2D\u5FC3\u6CA1\u5EA71202\u5BA4\n\u7535\u8BDD\uFF1A010-51266833\n\u4F20\u771F\uFF1A010-65887762\n\u90AE\u7DE8\uFF1A100020\nhttp://www.qatarairways.com\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u6D66\u4E1C\u5357\u8DEF256\u53F7\u534E\u590F\u94F6\u884C\u5927\u53A62202\u5BA4\n\u90AE\u7DE8\uFF1A200120\n\u7535\u8BDD\uFF1A\uFF08021\uFF0968866633\n\u4F20\u771F\uFF1A\uFF08021\uFF09 68866623\nRG\u5DF4\u897F\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4E1C\u4E09\u73AF\u5317\u8DEF6\u53F7\u4EAE\u9A6C\u6CB3\u5927\u53A62\u5EA71302\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65907520\n\u4F20\u771F\uFF1A\uFF08010\uFF0965900743\nSK\u5317\u6B27\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u9EA6\u5B50\u5E97\u885737\u53F7\u76DB\u798F\u5927\u53A61830\u5BA4\n\u90AE\u7F16\uFF1A100026\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 85276100\n\u4F20\u771F\uFF1A\uFF08010\uFF09 85276111\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u9759\u5B89\u533A\u5357\u4EAC\u897F\u8DEF580\u53F7\u5357\u8BC1\u5927\u53A63901\u5BA4\n\u90AE\u7F16\uFF1A200041\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 52285001\n\u4F20\u771F\uFF1A\uFF08021\uFF0952285002\nSQ\u65B0\u52A0\u5761\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u5EFA\u56FD\u95E8\u5916\u5927\u8857\u4E00\u53F7\u56FD\u8D38\u5927\u53A62\u5EA78\u5C42\n\u90AE\u7DE8\uFF1A100004\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 65050368\n\u4F20\u771F\uFF1A\uFF08010\uFF09 65051178\nsU\u4FC4\u7F57\u65AF\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u95E8\u5317\u5927\u88572\u53F7\u6E2F\u6FB3\u4E2D\u5FC3\u745E\u58EB\u9152\u5E97\n\u90AE\u7F16\uFF1A100027\n\u7535\u8BDD\uFF1A\uFF08010\uFF0965002412\n\u4F20\u771F\uFF1A\uFF08010\uFF0965941869\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u5357\u4EAC\u897F\u8DEF1376\u53F7\u4E0A\u6D77\u5546\u57CE\n\u90AE\u7DE8\uFF1A200040\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 62798033\n\u4F20\u771F\uFF1A\uFF08021\uFF09 62798035\n\u8FD4\u56DE\u4E14\u5F55\n\nTG\u6CF0\u56FD\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u4E1C\u57CE\u533A\u4E1C\u957F\u5B89\u88571\u53F7\u4E1C\u65B9\u5E7F\u573A\u4E1C\u65B9\u7ECF\u8D38\u57CE\uFF08W3\uFF09\u529E\u516C\u697C3\u5C42303-4\u5BA4\n\u7535\u8BDD\uFF1A\uFF08010\uFF0985150088\u621685151134/35\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5357\u4EAC\u897F\u8DEF1515\u53F7\u4E0A\u6D77\u5609\u91CC\u4E2D\u5FC3105\u5BA4\n\u7535\u8BDD\uFF1A\uFF08021\uFF0952985090\u621652986089\n\u5E7F\u5DDE\u529E\u4E8B\u5904\n\u5E7F\u5DDE\u5E02\u73AF\u5E02\u4E1C\u8DEF368\u53F7\u82B1\u56ED\u9152\u5E97\u897F\u7FFCG3\n\u7535\u8BDD\uFF1A\uFF08020\uFF09 83652333\u621683652431\n\u4F20\u771F\uFF1A\uFF08020\uFF0983652300\u621683652488\n\u6210\u90FD\u529E\u4E8B\u5904\n\u6210\u90FD\u603B\u5E9C\u8DEF31\u53F7\u56DB\u5DDD\u996D\u5E971\u5C42610016\n\u7535\u8BDD\uFF1A\uFF08028\uFF09 6757755\u62166785408\n\u6606\u660E\u529E\u4E8B\u5904\n\u6606\u660E\u5E02\u5317\u4EAC\u8DEF98\u53F7\u6606\u660E\u9526\u6C5F\u5927\u9152\u5E97\u9644\u697C\u4E8C\u697C\n\u7535\u8BDD\uFF1A\uFF080871\uFF093511515\n\u4F20\u771F\uFF1A\uFF080871\uFF09 3167351\n\u53A6\u95E8\u529E\u4E8B\u5904\n\u53A6\u95E8\u9E6D\u6C5F\u90538\u53F7\u56FD\u9645\u94F6\u884C\u5927\u53A61\u5C42\n\u7535\u8BDD\uFF1A\uFF080592\uFF09 2261688\u62162261678\nTK\u571F\u8033\u5176\u822A\u7A7A\u516C\u53F8\n\u516C\u53F8\u7F51\u5740\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\uFF0C\u5317\u4EAC\u71D5\u838E\u4E2D\u5FC3C808\uFF0C809\u5BA4\n\u90AE\u7F16\uFF1A100016\n\u7535\u8BDD\uFF1A010-64651867/68/69/70\n\u4F20\u771F\uFF1A010-64651865/64682984\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5357\u4EAC\u897F\u8DEF1376\u53F7\u4E0A\u6D77\u5546\u57CE\n\u90AE\u7DE8\uFF1A200040\n\u7535\u8BDD\uFF1A\uFF08021\uFF0932220022\nUA\u7F8E\u56FD\u8054\u5408\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u71D5\u838E\u4E2D\u5FC3\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\n\u90AE\u7DE8\uFF1A100016\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 64631111/64638563\n\u621664638364\n800-8108282\uFF08\u5168\u56FD\u514D\u8D39\uFF09\n\u4FE1\u7BB1\uFF1AFLYUAQUNITED. COM\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u6DEE\u6D77\u4E2D\u8DEF381\u53F7\u4E2D\u73AF\u5E7F\u573A33\u697C3301-3317\u5BA4\n\u90AE\u7DE8\uFF1A200020\n\u7535\u8BDD\uFF1A\uFF08021\uFF09 33114567/33114568\u621663916737\nIL\u65AF\u91CC\u5170\u5361\u822A\u7A7A\u516C\u53F8\n\u5317\u4EAC\u529E\u4E8B\u5904\n\u5317\u4EAC\u5E02\u671D\u9633\u533A\u4EAE\u9A6C\u6865\u8DEF50\u53F7\u71D5\u838E\u4E2D\u5FC3S119\u5BA4\n\u90AE\u7F16\uFF1A100016\n\u7535\u8BDD\uFF1A\uFF08010\uFF09 64617208\n\u4F20\u771F\uFF1A\uFF08010\uFF0964616081\n\u767B\u76EE\u53EF\n\nVS\u7EF4\u73CD\u822A\u7A7A\u516C\u53F8\n\u4E0A\u6D77\u529E\u4E8B\u5904\n\u4E0A\u6D77\u5E02\u5916\u6EE9\u4E2D\u5C711\u8DEF12\u53F7221\u5BA4\n\u90AE\u7F16\uFF1A200002\n\u7535\u8BDD\uFF1A\uFF08021\uFF0953534600\u621653534601\n\u8FD9\u53E3\u65E5\u4E1E",
  "stuck": "\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u9690\u5DBD\n\uFF1F\uFF3D \u673A\u578B\u4EE3\u7801\u8868\n\u5019\u7684\u60A8\u4E00\u5B9A\u975E\u5E38\u7740\u6025\uFF0C\n\u4F60\u51E0\u4E2A\u5904\u7406\u6253\u7968\u673A\u5E38\u89C1\u95EE\u9898\u548C\u6545\u969C\u7684\u65B9\u6CD5\u3002\n\u7B2C\u4E00\u79CD\u5E38\u89C1\u95EE\u9898\uFF1ASTATUS: DOWN Q\n\u8F93\u5165\u53E3I\u6307\u4EE4\u67E5\u770B\u6253\u7968\u673A\u72B6\u6001\uFF0C\u5C4F\u5E55\u663E\u793A\uFF1A\nDEVICE NFORMATTON DISPLAY -DEVICE3\nDEVICE STATUS DEVICE DEFINITION\nCONTROL PID : 34825 OFFICE: PEK099\nCONTROL ACENT: 991 PID : 30487\nSTATUS : DOWIT Q ATTRIBUTE: TAT\nINPUT: ACTIVE HODE: DEMAND\nOUTPU: ACTIVE TYPE:4\nNACK\uFF1A\nCURRENCY: CNY2\nTICKETS\uFF1A*1\nBOARD ING PASS: 0|\nAMS PID\uFF1A\nLAST TKT # AIRLINE TICKET NUEER RANCE\n6091230028 BSP 6091230015/6091230499\n\u95EE\u9898\u5206\u6790\uFF0C\u6211\u4EEC\u9996\u5148\u8981\u6CE8\u610F\u6253\u7968\u673A\u5728 DI \u663E\u793A\u4E2D\u7684\u72B6\u6001\u3002\u901A\u5E38DI\u663E\u793A\u53EF\u4EE5\u7ED9\u5904\u7406\u6253\u7968\u673A\u95EE\u9898\u63D0\u4F9B\u5F88\u591A\u7684\u4FE1\n\u60F3\u3002\u8BF7\u6CE8\u610F\u4F8B\u4E00\u663E\u793A\u4E2D\u9650\u5F71\u52D5\u90E8\u971C\u51AC\nSTATUS:DOWN Q\uFF0C\u8FD9\u91CC\u7684STATUS\u6B62\u5E38\u663E\u793A\u5E94\u8BE5\u662FU\uFF0C\u6B64\u65F6\u5E94\u5904\u7406\u5982\u4E0B\uFF1A\n\u7B2C\u4E00\u6B65\uFF1A\u8F93\u5165\u5982\u4E0B\u6307\u4EE4\uFF0C\u663E\u793A\u6253\u7968\u673A\u961F\u5217\u72B6\u6001\n>PDQ D 30487\n\u7CFB\u7EDF\u8F93\u51FA\nPSQ STATUS DOWN TYPE TKTP\nPID HOLD ALT PRIORITY NBR\n30487\nN\n30487\nN\n30487\n30487\nN\nTOTAL\n\u7B2C\u4E8C\u6B65\uFF0C\u7EE7\u7EED\u8F93\u5165\u6307\u4EE4\uFF1A\n>PDQ U 30487\n\u7CFB\u7EDF\u8F93\u51FA\uFF1A\nPDQ STATUS UP TYPE TKTP\nPID HOLD ALT PRIORITY NBR\n30487\nN\n1\n0\n30487\nN\n30487\n3\n0\n30487 W\n4\nTOTAL O\n\u7ECF\u8FC7\u8FD9\u6837\u4E24\u6B65\u8C03\u6574\u540E\uFF0C\u5728\u8F93\u5165DI\u67E5\u770B\u6253\u7968\u673A\u72B6\u6001\uFF0C\u7CFB\u7EDF\u5C06\u663E\u793A\uFF1A\nDEVICE INFORIATION DISPLY -DEVICE 3\nDEVICE STATUS DEVICE DEFINITION\nIIIIIIIIIIII IIIIIIIIIIlll\nCONTROL PID: 34825 OFFICE: PEK099\nCONTROL AGENT: 991 PID: 30487\nSTATUS: UF ATTRIBUTE: TAT\nINPUT: ACTIVE HODE: DEKAND\nOUTPUT: ACTIVE TYPE: 4\nNACK:CURRENCY: CNY2\nTICKETS\uFF1A *1\nBOARDING PASS: 0\nAMS PID\uFF1A\nLAST TKT# AIRLINE TICKET NUKBER RANGE\n6091230028 BSP 6091230015/6091230499\n\u72B6\u6001\u6B63\u5E38\uFF1A\u5219\u8981\u6B21\u758F\u901A\u6253\u666F\u673A\u65F6\u9109\u51FA\uFF0C\n\u8F93\u5165\uFF1APDQ D 30487\uFF0C\u5982\u679C\u8F93\u5165\u51FA\u663E\u793A\u4ECD\u65E7\u4E3APDQ\n\u505A\u5982\u4E0B\u64CD\u4F5C\uFF1A\n\u8F93\u5165\uFF1A\nDOWN\uFF0C\u5219\u9700\u8981\u5728\u76F8\u5E94\u6253\u7968\u673A\u5C4F\u5E55\u4E0A\uFF08B\u5C4F\uFF09\n\uFF1E $$OPEN\nTIPC3\n1. \u5982\u7CFB\u7EDF\u663E\u793A\u63D0\u793A\uFF1A\nQ\u641C\u7D22\nPK6\n\u96F24\uFF09\n15:24\n\n\u8A8D eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E3B\u9875\u9009\u9879\uFF080\uFF09\n\u7D20\u5F15|\uFF08N\uFF09\n30487 N\n0\nTOTAL\n0\n\u7B2C\u4E8C\u6B65\uFF1A\u7EE7\u7EED\u8F93\u5165\u6307\u4EE4\uFF1A\n>PDQ U 30487\n\u7CFB\u7EDF\u8F93\u51FA\uFF1A\nPDQ STATUS UP TYPE TKTP\nPID HOLD ALT PRIORITY NBR\n30487\nN\n0\n30487\nN\n30487\nY\n30487\nN\n3\n4\nTOTAL O\n\u7ECF\u8FC7\u8FD9\u6837\u4E24\u6B65\u8C03\u6574\u540E\uFF0C\u5728\u8F93\u5165DI\u67E5\u770B\u6253\u7968\u673A\u72B6\u6001\uFF0C\u7CFB\u7EDF\u5C06\u663E\u793A\uFF1A\nDEVICE INFORMATION DISPLY -DEVICE 3\nDEVICE STATUS DEVICE DEFINITION\nCONTROL PID: 34825 OFFICE: PEK099\nCONTROL AGENT: 991 PID: 30487\nSTATUS\uFF1A\nUP ATTRIBUTE: TAT\nINPUT: ACTIVE HODE: DEMAND\nOUTPUT: ACTIVE TYPE:4\nNACK\uFF1A\nCURRENCY :CNY2\nTICKETS\uFF1A *1|\nBOARDING PASS: 0\nAIS PID\uFF1A\nLAST TKT# AIRLINE TICKET NUMBER RANGE\n6091230028 BSP 6091230015/6091230499\n\u4E09\u6B65\uFF1A\u6B64\u65F6STATUS\n\u6545X0\uFF1A3\u548CTO\uFF1A3\uFF0C\n\u8F93\u5165\uFF1APDQ D 30487\uFF0C\u5982\u679C\u8F93\u5165\u51FA\u663E\u793A\u4ECD\u65E7\u4E3APDQ\n\u505A\u5982\u4E0B\u64CD\u4F5C\uFF1A\n\u8F93\u5165\uFF1A\nDOWN\uFF0C\u5219\u9700\u8981\u5728\u76F8\u5E94\u7684\u6253\u7968\u673A\u5C4F\u5E55\u4E0A\uFF08B\u5C4F\uFF09\n>$9OPEN TIPC3\n1. \u5982\u7CFB\u7EDF\u663E\u793A\u63D0\u793A\uFF1A\nSESSION PATH OPEN TO: TIPC3\n\u5219\u518D\u8F93\u5165\u5982\u4E0B\u6307\u4EE4\u8C03\u6574\u6253\u7968\u673A\u72B6\u6001\u5373\u53EF\uFF1A\n>PDQ\n30487\n*NETWORK OPEN REQUEST\nFAILED: PATH TO\nDESTINATION IS\nDOWN*\n\u5219\u8BF4\u660E\uFF0C\u7F51\u7EDC\u6CA1\u6709\u6B63\u5E38\u6253\u5F00\uFF0C\u9700\u8981\u8054\u7CFB\u5F53\u5730\u8282\u70B9/\u51EF\u4E9A\u516C\u53F8\u7684\u7F51\u7EDC\u90E8\u95E8\u68C0\u67E5\u6545\u969C\u3002\n\u7B2C\u4E8C\u79CD\u5E38\u89C1\u95EE\u9898\uFF1ANACK\uFF1AX\n\u8F93\u5165DI\u6307\u4EE4\u67E5\u770B\u6253\u7968\u673A\u72B6\u6001\uFF0C\u5C4F\u5E55\u663E\u793A\uFF1A\nDEVICE\nINFORMATION DISPLAY\n-DEVICE 3\nDEVICE STATUS\nDEVICE\nDEFINITION\nCONTROL\nPID: 34825\nCONTROL\nAGENT:991\nSTATUS:UP\nI NPUT:ACIIVE\nOUTPUT :INACTIVE\nNACK:X\nOFFICE:PEK099\nPID:30487\nATTRIBUTE:TAT\nMODE:HEMAND\nTYPE:4\nCURRENCY :CNY2\nTICKETS\uFF1A*2\nBOARDING PASS: 0\nAJS PID\uFF1A\nLAST\nTKT#\nAIRLINE\nTICKET\nNOMBER\nRANGE\n6091230028\nBSP\n6091230015/6091230499\nDI \u663E\u793A\u4E2D\u53EF\u4EE5\u770B\u5230MACK:x\u7684\u9519\u8BEF\u63D0\u793A\uFF0C\u8FD9\u8868\u660E\u6570\u636E\u8F93\u51FA\u51FA\u73B0\u95EE\u9898\u3002\u9700\u8981\u68C0\u67E5\u672C\u5730\u6253\u5370\u673A\u72B6\u6001\u53CA\u8FDE\u63A5\u662F\u5426\n\u6B63\u5E38\u3002\u5EFA\u8BAE\u6309\u7167\u5982\u4E0B\u6B65\u9AA4\u8FDB\u884C\u68C0\u67E5\uFF1A\n1. \u67E5\u770B\u6253\u5370\u673A\u9762\u677F\u4E0A\u6600ON LINE\u706F\u662F\u5426\u4E3A\u4EAE\uFF0C\u5982\u4E0D\u4EAE\uFF0C\u5219\u68C0\u67E5\u6253\u7968\u673A\u8BBE\u5907\u3002\n\u80FD\u663E\u793A\u4E3ADEF\uFF08\u6CA1\u6709\u8FDE\u63A5\u597D\uFF09\uFF0CRDY\uFF08\u8FDE\u63A5\u6B63\u5E38\uFF09\uFF0C\u5982\u679C\u663E\u793A\u4E3ADEF\u7684\u72B6\u6001\uFF0C\u7528\u6237\u53EF\u4E0E\u5F53\u5730\u8282\u70B9/\u51EF\u4E9A\u516C\u53F8\u8054\u7CFB\u5DF7\n\u67E5\u672C\u5730\u7535\u7F06\u548C\u7AEF\u53E3\u7684\u8FDE\u63A5\u3002\n3.\u68C0\u67E5\u4E00\u5207\u6B63\u5E38\u540E\uFF0C\u505ATO\u6307\u4EE4\u6253\u5F00\u8F93\u51FA\uFF0C\u5BA2\u7968\u65E2\u53EF\u6B63\u5E38\u6253\u5370\u3002\u4EE5\u4E0A\u4E24\u4E2A\u4F8B\u5B50\u662F\u5426\u5728\u60A8\u7684\u65E5\u5E38\u5DE5\u4F5C\u4E2D\u5F88\u5E38\u89C1\u5462\uFF1F\n\u5E0C\u671B\u6211\u4EEC\u63D0\u4F9B\u6600\u5904\u7406\u4E07\u6CD5\u53EF\u4EE5\u7F29\u77ED\u60A8\u89E3\u5FEB\u6545\u969C\u6600\u65F6\u95F4\uFF0C\u5BF9\u60A8\u6600\u51FA\u7968\u5DE5\u4F5C\u5E26\u6765\u4E00\u70B9\u5E2E\u52A9\u3002\u5982\u679C\u60A8\u7684\u6253\u7968\u673A\u8FD8\u4F1A\u7ECF\n\u5E38\u51FA\u73B0\u4E00\u4E9B\u5176\u4ED6\u7684\u6BD4\u8F83\u5178\u578B\u7684\u95EE\u9898\uFF0C\u6B22\u8FCE\u60A8\u901A\u8FC7\u5404\u79CD\u65B9\u5F0F\u5411\u6211\u4EEC\u53CD\u6620\uFF0C\u6211\u4EEC\u4E00\u5B9A\u4F1A\u53CA\u65F6\u4E3A\u60A8\u89E3\u7B54\u7684\u3002",
  "refund": "\u4ECB\n\u4E0A\u4E00\u6B65\u524D\u8FDB\n\u90E8\u5206\u822A\u7A7A\u516C\u53F8\u5730\u5740\u7535\u8BDD\u67E5\u95F4\u8868\n\u6708\u4EFD\u548C\u661F\u671F\u82F1\u6587\u7F29\u4E0E\n\u79EF\u538B\u5BA2\u7968\u5904\u7406\n\uFF3DCRS\u7CFB\u7EDF\u6307\u4EE4\u82F1\u6587\u5168\u79F0\n\uFF5C\u673A\u578B\u4EE3\u7801\u8868\nTRFD\u9000\u7968\u529F\u80FD\u65B0\u589E\u81EA\u52A8\u9000\u7968\u9009\u9879\uFF1ATRFD\uFF1AL/\uFF3BMN-M8BB00\uFF3D/\uFF3B\u539F\u8F93\u5165\u53C2\u6570\u683C\u5F0F\uFF3D\n\u4E00\u3001\u7B80\u4ECB\uFF1A\n\u539FTRFD\u9000\u7968\u529F\u80FD\u8981\u6C42\u4EE3\u7406\u4EBA\u5728\u9000\u7968\u5355\u754C\u9762\u4E0A\u624B\u5DE5\u8F93\u5165\u591A\u9879\u4FE1\u606F\uFF0C\u4E3A\u7B80\u5316\u7528\u6237\u64CD\u4F5C\uFF0C\u73B0\u63D0\u4F9B\u81EA\u52A8\u586B\u5199\u9000\u7968\u5355\n\u529F\u80FD\u3002\n\u4EE3\u7406\u4EBA\u4F7F\u7528TRFD\uFF1AL\u65B0\u6307\u4EE4\uFF0C\u7CFB\u7EDF\u5728\u521B\u5EFA\u9000\u7968\u5355\u540C\u65F6\uFF0C\u81EA\u52A8\u6839\u636E\u7968\u9762\u60C5\u51B5\u586B\u5145\u6570\u636E\u9879\uFF0C\u7531\u4EE3\u7406\u4EBA\u6839\u636E\u9700\n\u8981\u8865\u5145\u548C\u8C03\u6574\uFF0C\u5E76\u8FDB\u884C\u6570\u636E\u6838\u67E5\u3002\n\u6B64\u5916\uFF0C\u8BE5\u529F\u80FD\u5F25\u8865\u4E86\u56FD\u5185BSP\u201C3+X\u201D\u51C0\u4EF7\u7ED3\u7B97\u5728\u9000\u6B3E\u529F\u80FD\u4E0A\u539F\u6765\u7684\u4E0D\u8DB3\u4E4B\u5904\uFF0C\u80FD\u591F\u5B9E\u73B0\u9000\u7968z\u503C\u540E\u53F0\u81EA\u52A8\n\u5904\u7406\uFF0C\u4E3A\u822A\u7A7A\u516C\u53F8\u9000\u7968\u5BA1\u6838\u63D0\u4F9B\u53EF\u9760\u7535\u5B50\u6570\u636E\u3002\n\u540C\u65F6\uFF0CTRFD\uFF1AH\u6253\u5370\u9000\u7968\u5355\u529F\u80FD\u4EE5\u53CA\u4F7F\u7528TSL\u3001TPR\u529F\u80FD\u63D0\u53D6\u9500\u552E\u62A5\u544A\u4E5F\u80FD\u591F\u6807\u8BC6\u4F7F\u7528\u4E86\u81EA\u52A8\u9000\u7968\u53CAZ\u503C\u81EA\n\u52A8\u5904\u7406\u529F\u80FD\u9000\u7968\u6570\u636E\u3002\n\u4E8C\u3001\u6307\u4EE4\u8BF4\u660E\uFF1A\n1\u3001 TRFD:L\n\uFF081\uFF09\u8F93\u5165\uFF1A\n\u5728\u539F\u8F93\u5165\u53C2\u6570\u683C\u5F0F\u57FA\u7840\u4E0A\uFF0C\u589E\u52A0\u6307\u5B9A\u7968\u53F7\u8F93\u5165\u53C2\u6570\u201C1\u201D\uFF0C\u586B\u5165\u5341\u4E09\u4F4D\u7968\u53F7\uFF0C\u540E\u63A5\u539F\u8F93\u5165\u53C2\u6570\uFF0C\u81EA\u52A8\u65B0\u5EFA\n\u9000\u7968\u5355\u3002\nTRFD :L/\uFF3BADD-MDDBBDDW\uFF3D/\uFF3B\u539F\u8F93\u5165\u53C2\u6570\u683C\u5F0F\uFF3D\nL\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u65B9\u5F0F\u63D0\u53D6\u7968\u9762\u4FE1\u606F\n\uFF3B13\u4F4D\u7968\u53F7\uFF3D\u6807\u51C6\u768413\u4F4D\u7968\u53F7\u8F93\u5165\u683C\u5F0F HIIN-BWDBBCDDBGN\n\uFF3B\u539F\u8F93\u5165\u53C2\u6570\u683C\u5F0F\u3011\u539F\u8F93\u4EBA\u53C2\u6570\u683C\u5F0F\u53EA\u652F\u63011\u30012\u30017\u30018\u9879\uFF0C\u5BF9\u5176\u5B83\u9879\u8FD4\u56DE\u51FA\u9519\u63D0\u793A\uFF0C\u5BF9\n\u4E8E\u683C\u5F0F1\u30012\uFF0C\u5982\u679C\u6307\u5B9A\u9000\u7968\u5355\u53F7\u5DF2\u7ECF\u88AB\u4F7F\u7528\uFF0C\u4FDD\u5B58\u9000\u7968\u8BB0\u5F55\u65F6\u8FD4\n\u539FTRFD\u53C2\u6570\uFF1A\n1\u65E0 \u5728\u5168\u5C4F\u5E55\u65B9\u5F0F\u4E0B\u65B0\u5EFA/\u67E5\u770B\u9000\u7968\u8BB0\u5F55\uFF0C\u9700\u8981\u8F93\u5165\u9000\u7968\u5355\u53F7\n3 H \u6253\u5370\u9000\u7968\u5355\uFF0C\u5E76\u7528\u975E\u5168\u5C4F\u65B9\u5F0F\u663E\u793A\u6240\u6253\u5370\u7684\u9000\u7968\u8BB0\u5F55\uFF0C\u9700\u8981\u8F93\u5165\u9000\u7968\u5355\u53F7\n4T \u5728\u5168\u5C4F\u5E55\u65B9\u5F0F\u4E0B\u7528\u7968\u53F7\u63D0\u53D6\u9000\u7968\u8BB0\u5F55\u5E76\u67E5\u770B\u3002\u8BE5\u9009\u9879\u4E0D\u80FD\u7528\u6765\u521B\u5EFA\u9000\u7968\u8BB0\u5F55\uFF0C\u6307\u4EE4\u6700\u540E\u4E00\u9879\u9700\u8981\u8F93\u5165\n13\u4F4D\u6709\u6548\u7968\u53F7\n5 TM\u5728\u975E\u5168\u5C4F\u65B9\u5F0F\u4E0B\u7528\u7968\u53F7\u63D0\u53D6\u9000\u7968\u8BB0\u5F55\u5E76\u67E5\u770B\u3002\u8BE5\u9009\u9879\u4E0D\u80FD\u7528\u6765\u521B\u5EFA\u9000\u7968\u8BB0\u5F55\uFF0C\u6307\u4EE4\u6700\u540E\u4E00\u9879\u9700\u8981\u8F93\u5165\n13\u4F4D\u6709\u6548\u7968\u53F7\n6 TH \u7528\u7968\u53F7\u63D0\u53D6\u9000\u7968\u8BB0\u5F55\uFF0C\u6253\u5370\u9000\u7968\u5355\uFF0C\u5E76\u7528\u975E\u5168\u5C4F\u65B9\u5F0F\u663E\u793A\u6240\u6253\u5370\u7684\u9000\u7968\u8BB0\u5F55\uFF0C\u6307\u4EE4\u6700\u540E\u4E00\u9879\u9700\u8981\u8F93\u5165\n13\u4F4D\u6709\u6548\u7968\u53F7\n\uFF1FA \u5728\u5168\u5C4F\u6155\u65B9\u5F0F\u4E0B\u4EE5\u81EA\u52A8\u4EA7\u751F\u9000\u7968\u5355\u53F7\u65B9\u5F0F\u521B\u5EFA\u9000\u7968\u8BB0\u5F55\uFF0C\u4F7F\u7528\u8BE5\u9009\u9879\u65F6\u4E0D\u8981\u8F93\u5165\u9000\u7968\u5355\u53F7\u6216\u7968\u53F7\uFF0C\u5426\n\u5219\u4F1A\u63D0\u793A\u8F93\u5165\u9519\u8BEF\n8 AM \u5728\u975E\u5168\u5C4F\u65B9\u5F0F\u4E0B\u4EE5\u81EA\u52A8\u4EA7\u751F\u9000\u7968\u5355\u53F7\u65B9\u5F0F\u521B\u5EFA\u9000\u7968\u8BB0\u5F55\uFF0C\u4F7F\u7528\u8BE5\u9009\u9879\u65F6\u4E0D\u8981\u8F93\u5165\u9000\u7968\u5355\u53F7\u6216\u7968\u53F7\uFF0C\u5426\n\u5219\u4F1A\u63D0\u793A\u9519\u8BEF\n\u6307\u4EE4\u683C\u5F0F\u4E3E\u4F8B\uFF1A\n>TRFD :L./784-5805431488/A/1/D\n\uFF082\uFF09 \u8F93\u51FA\uFF1A\n\u5206\u4E3AMASK\u5C4F\uFF08\u534A\u5C4F\u3009\u548CDPS\u5C4F\uFF08\u5168\u5C4F\u3009\u3002\u5728\u5EFA\u7ACB\u9000\u7968\u5355\u65F6\uFF0C\u7CFB\u7EDF\u5C06\u81EA\u52A8\u586B\u5165\u8BE5\u7968\u53F7\u5BF9\u5E94\u65F6\u4FE1\u606F\u3002\u8BB0\u5F55\u4E2D2\u503C\n\u4E0D\u4E3AO\u7684\u60C5\u51B5\uFF0CComnitment\u503C\u56FA\u5B9A\u4E3A3.00\uFF0C\u540E\u9762\u6DFB\u52A02\u503C\u6807\u8BC6\u201C+1C\u201D\uFF08\u5C4F\u853D\u5177\u4F53\u503C\uFF09\uFF0C\u5E76\u9650\u5236\u7528\u6237\u5BF9\u5176\u8FDB\u884C\u4FEE\n\u6539\uFF1B\u5BF9\u4E8E\u7968\u4E2D\u5305\u542B TOUR CODE\u7684\u60C5\u51B5\uFF0C\u5728\u81EA\u52A8\u9000\u7968\u8F93\u51FA\u4E2D\uFF0C\u4E5F\u7528\u201C+1C\u201D\u6807\u8BC6\uFF08\u5C4F\u853D\u5177\u4F53\u503C\uFF09\u3002\u4EE3\u7406\u4EBA\u6839\u636E\u9700\u8981\n\u8865\u5145\u548C\u8C03\u6574\uFF0C\u5E76\u8FDB\u884C\u6570\u636E\u6838\u67E5\uFF0C\u8F93\u5165\u540E\u7CFB\u7EDF\u81EA\u52A8\u8BA1\u7B97\u51C0\u9000\u6B3E\u989D\uFF08\u542BZ\u503C\u8BA1\u7B97\u5904\u7406\u3009\u3002\u4E0B\u9762\u662F\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\n\u540E\u81EA\u52A8\u586B\u5199\u6570\u636E\u9879\uFF08\u542BZ\u503C\uFF09\uFF1A\nATRLTNE/BSP\nTICKET\nREFUND\nINFPORMATIOK\nFOR\n\n\u4E2A\n\u76DB\n\u7D20\u5F15\uFF08N\uFF09\n\u3010\u81EA\u52A8\u9000\u7968\u529F\u80FD\u7B80\u660E\u624B\u518C\n\u51FA\u9519\u4FE1\u606F\u7D20\u5F15\n\u30D5\u30D5\u30EAO\u30ED\u30EA/\u3057\u3001COIILCICTL\u65E7E\u65E5\u6B62\u5165\u3044O\u3001\u56DE\u304CJ\u304B\u304B10\n\u5F00\u670D\u516D\u4EF617\uFF0CTT\u9650\u521A\u5200/\u4E3A\u5F00\u5DF4\u95E8\u4FEE\n\u6539\uFF1B\u5BF9\u4E8E\u7968\u4E2D\u5305\u542B TOUR CODE\u60C5\u51B5\uFF0C\u5728\u81EA\u52A8\u9000\u7968\u8F93\u51FA\u4E2D\uFF0C\u4E5F\u7528\u201C+1C\u201D\u6807\u8BC6\uFF08\u5C4F\u853D\u5177\u4F53\u503C\u300B\u3002\u4EE3\u7406\u4EBA\u6839\u636E\u9700\u8981\n\u8865\u5145\u548C\u8C03\u6574\uFF0C\u5E76\u8FDB\u884C\u6570\u636E\u6838\u67E5\uFF0C\u8F93\u5165\u540E\u7CFB\u7EDF\u81EA\u52A8\u8BA1\u7B97\u51C0\u9000\u6B3E\u989D\uFF08\u542BZ\u503C\u7684\u8BA1\u7B97\u5904\u7406\u3009\u3002\u4E0B\u9762\u662F\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\n\u540E\u81EA\u52A8\u586B\u5199\u6570\u636E\u9879\uFF08\u542BZ\u503C\uFF09\uFF1A\nAT RLTNE/BSP\nTIUKT\nINPOFMATION\nPORT\nRefund Kunber: 94724164 Refund Type\uFF1A\nDONESTIC Device-TD:1\nDate/Time: 050CT05/1436 Agent: 8888 IATA: 08050254\nOEEice:CAN 824\nAirline Code\uFF1A\n784 Ticket Ho.\uFF1A\nConjunction No.\uFF1A 1|\nCoupon No.\uFF1A 1:1000\nPassenger Wame\uFF1A\nXHOLTU/000\nGross Refund\uFF1A\n-1700.00 Payment Forn\uFF09\n5805430421-|\n54304211\n3:0000\nCheck\uFF1A-\n4:0000\nCASH Currency Code:CMY-2\nSH CD AMOUATT \uFF08SH-sequence nunber :CD-tar code\uFF09\nTI 1 CH\n\u201450.00\n40.00\nET-\uFF08Y/N\uFF09\uFF1A\n13\n17\nXI25\nCommitment: 3.00% +1C Other Deduction\uFF1A\nKet Refund\uFF1A__1518.00 CMY\nCredit Card\uFF1A\nP\uFF08Frint\uFF09c\uFF08Copy\uFF09 S\uFF08Save\uFF09 D\uFF08Delete\uFF09 I/F3 \uFF08Tsno\uFF09 WT4 \uFF08REF\uFF09 E/P5\uFF08Exit\uFF09 \u4E00\n\uFF083\uFF09 \u51FA\u9519\u8FD4\u56DE\uFF1A\n\u539F\u6709TRFD\u51FA\u9519\u8FD4\u56DE\u4E0D\u53D8\uFF0C\u65B0\u589E\u4E0B\u5217\u60C5\u51B5\u51FA\u9519\u8FD4\u56DE\uFF1A\nOPTION\n\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\u65F6\u53EA\u652F\u6301\u65B0\u5EFA\u9000\u7968\u8BB0\u5F55\u60C5\u51B5\uFF0C\u4F7F\u7528\u5176\u5B83\u53C2\u6570\u65F6\u663E\u793AOPTION\nREFUND # ALREADY EXIST\u5728\u6307\u5B9A\u9000\u7968\u5355\u65B9\u5F0F\u4E0B\uFF0C\u5982\u679C\u9000\u7968\u5355\u53F7\u5DF2\u88AB\u4F7F\u7528\uFF0C\u4E0D\u80FD\u63D0\u53D6\u7968\u9762\nTKT# MISMATCH, REOPEN IT\n\u5728MASK\u65B9\u5F0F\u4E0B\uFF0C\u5982\u679C\u7968\u9762\u5305\u542B\u975E02\u503C\u6216TOURCODE\u65F6\uFF0C\u4E0D\u53EF\u4EE5\u91C7\u7528\u5BF9\u7968\n\u53F7\u8FDB\u884C\u4FEE\u6539\u65B9\u5F0F\u53E6\u5916\u5EFA\u7ACB\u4E00\u4E2A\u65B0\u9000\u7968\u8BB0\u5F55\uFF08\u65B0\u8BB0\u5F55\u53EF\u80FD\u6709\u4E0D\u540C2\u503C\uFF09\uFF0C\u9700\u8981\n\u91CD\u65B0\u63D0\u53D6\u7968\u9762\u65B9\u5F0F\u5EFA\u7ACB\u3002\nINCORRECT COMMISSTON RATE\n\u5728\u8D8ASK\u65B9\u5F0F\u4E0B\uFF0C\u5982\u679C\u7968\u9762\u5305\u542B\u975E02\u503C\u6216TOURCODE\u65F6\u5BF8\uFF0CCORDIISSIOI RATE\n\u5FC5\u987B\u4E3A3.00\nTKT# FORMAT ERROR\nFILL THE FORM MANUALLY\nTKT LOADING FATLED\nTINE OUT - RETRY LATER\nAUTHORITY\n\u8F93\u5165\u7968\u53F7\u683C\u5F0F\u9519\n\u65E0\u6CD5\u8BC6\u522B\u6307\u5B9A\u7968\u53F7\uFF0C\u624B\u5DE5\u586B\u5199\u9000\u7968\u5355\n\u6307\u5B9A\u7968\u53F7\u5BF9\u5E94\u6253\u7968\u8BB0\u5F55\u4E0D\u5B58\u5728\uFF0C\u624B\u5DE5\u586B\u5199\u9000\u7968\u5355\n\u8BBF\u95EE\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\uFF0C\u6216\u76F4\u63A5\u624B\u52A8\u586B\u5199\u9000\u7968\u8BB0\u5F55\n\u53EA\u80FD\u5728\u51FA\u7968OFFICE\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\n\uFF084\uFF09\u6CE8\u610F\u4E8B\u9879\n\u25C6 \u5B8C\u6210\u5269\u4F59\u6570\u636E\u9879\u8F93\u5165\u9879\u5E76\u68C0\u67E5\uFF1A\n\u81EA\u52A8\u9000\u7968\u529F\u80FD\u53EF\u4EE5\u81EA\u52A8\u5BFC\u5165\u7968\u9762\u4E0A\u786E\u5B9A\u6570\u636E\u9879\uFF0C\u5728\u9000\u7968\u5355\u4E2D\uFF0C\u4ECD\u7136\u6709\u5C11\u90E8\u5206\u6570\u636E\u9879\u662F\u53EF\u9009\u6216\u53EF\u8BBE\u7F6E\n\u767D\uFF0C\u8FD9\u4E9B\u9879\u5FC5\u987B\u7531\u7528\u6237\u624B\u5DE5\u5B8C\u6210\u8F93\u5165\u3002\u5BF9\u4E8E\u81EA\u52A8\u586B\u5145\u6570\u636E\u9879\uFF0C\u7528\u6237\u9700\u8981\u4ED4\u7EC6\u6838\u5BF9\u662F\u5426\u6EE1\u8DB3\u8981\u6C42\uFF0C\u5E76\u5BF9\u4E0D\u4E00\u81F4\n\u7684\u60C5\u51B5\u8FDB\u884C\u8C03\u6574\uFF0C\u4EE5\u4FDD\u8BC1\u7ED3\u7B97\u6B63\u786E\u6027\u3002\n\u4F8B\u5982\uFF0C\u5BF9\u4E8E\u8FDE\u7EED\u5BA2\u7968\uFF0C\u81EA\u52A8\u9000\u7968\u529F\u80FD\u5C06\u5168\u90E8\u76F8\u5173\u7968\u9762\u4E00\u6B21\u63D0\u53D6\u51FA\u6765\uFF0C\u5982\u679C\u7528\u6237\u53EA\u9700\u8981\u9000\u6700\u540E\u4E00\u8054\uFF0C\u5C31\u5FC5\u987B\n\u8FDB\u884C\u624B\u5DE5\u8C03\u6574\u3002\n\u25C6Z\u503C\u6216TOURCODE\uFF1A\n\u5EFA\u7ACB\u9000\u7968\u8BB0\u5F55\u65F6\uFF0C\u5982\u679C\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\u5E76\u6D89\u53CAz\u503C\u6216TOURCODE\u60C5\u51B5\uFF0C\u7531\u4E8E2\u503C\u6216TOURCODE\u7531\u7CFB\u7EDF\u81EA\u52A8\u5904\n\u7406\uFF0C\u4E0D\u663E\u793A\u5177\u4F53\u503C\uFF0C\u4E14\u4E0D\u80FD\u7531\u7528\u6237\u76F4\u63A5\u8F93\u5165\u3002\n\u5F53\u524D\u4E00\u4E2A\u9000\u7968\u8BB0\u5F55\u4F7F\u7528\u81EA\u52A8\u9000\u7968\u529F\u80FD\u5E76\u6D89\u53CAz\u503C\u6216TOURCODE\u89D2\u60C5\u51B5\uFF0C\u800C\u6700\u7EC8\u6CA1\u751F\u6210\u9000\u7968\u8BB0\u5F55\uFF0C\u5728\u5EFA\u7ACB\u65B0\u5411\u9000\n\u7968\u8BB0\u5F55\u65F6\uFF08\u91C7\u7528\u4EFB\u4F55\u65B9\u5F0F\uFF09\uFF0C\u8BF7\u4F7F\u7528\u6807\u51C6\u8F93\u5165\u65B9\u5F0F\u3002\n\u63A8\u8350\u7684\u6807\u51C6\u4F7F\u7528\u65B9\u5F0F\u662F TRFD:L./nmn-mnnmnmnnmn/A/1/D\n\u5728\u4F7F\u7528MSK\u65B9\u5F0F\u751F\u6210\u9000\u7968\u8BB0\u5F55\u65F6\uFF0C\u7CFB\u7EDF\u4F1A\u81EA\u52A8\u68C0\u67E5\u5F53\u524D\u9000\u7968\u7968\u53F7\u548C\u8BBE\u7F6E\u7684z\u503C\u6216TOURCODE\u6570\u636E\u662F\u5426\u548C\u91C7\u7528\u81EA\n\u52A8\u9000\u7968\u529F\u80FD\u63D0\u53D6\u6570\u636E\u4FDD\u6301\u4E00\u81F4\uFF0C\u5E76\u5BF9\u9519\u8BEF\u591F\u60C5\u51B5\u7ED9\u51FA\u63D0\u793A\u3002\n\u25C6 \u81EA\u52A8\u9000\u7968\u529F\u80FD\u4E0D\u9002\u7528\u4E8E\u4EE5\u4E0B\u60C5\u51B5\u3002\u5426\u5219\uFF0C\u53EF\u80FD\u9020\u6210\u9000\u7968\u4FE1\u606F\u4E22\u5931\u6216\u9519\u8BEF\uFF1A\n\u25C6\u5F53\u524D\u5C4F\u5E55\u663E\u793A\u5176\u5B83\u9000\u7968\u8BB0\u5F55\uFF0C\u76F4\u63A5\u5728\u5F53\u524D\u5C4F\u5E55\u663E\u793A\u5185\u5BB9\u57FA\u7840\u4E0A\u8FDB\u884C\u4FEE\u6539\uFF0C\u751F\u6210\u65B0\u9000\u7968\u8BB0\u5F55\u3002\n\u25C6\u624B\u5DE5\u8F93\u5165\u5168\u90E8\u9000\u7968\u5185\u5BB9\u6216\u91C7\u7528\u62F7\u8D1D\u65B9\u5F0F\u751F\u6210\u65B0\u9000\u7968\u8BB0\u5F55\u3002\n\u25C6 \u76EE\u524D\u81EA\u52A8\u586B\u5145\u9000\u7968\u5355\u5BA2\u7968\u6570\u636E\u8303\u56F4\u4E3A\u6253\u7968\u540E1.5\u4E2A\u6708\u5BA2\u7968\u8BB0\u5F55\u548C1\u5E74\u4EE5\u5185noshow\u7684\u5BA2\u7968\u8BB0\u5F55\u3002\u6B64\u8303\u56F4\u4EE5\n\u5916\u5BA2\u7968\u5728\u4F7F\u7528\u6B64\u529F\u80FD\u65F6\u4F1A\u51FA\u73B0\u6570\u636E\u52A0\u8F7D\u62A5\u9519\uFF08TKT LOADTNC FATLED\uFF09\uFF0C\u6B64\u65F6\u4EE5\u53CA\u5F53\u81EA\u52A8\u9000\u7968\u529F\u80FD\u51FA\u73B0\u5176\n\u4ED6\u5F02\u5E38\u65F6\uFF0C\u8BF7\u4F7F\u7528\u624B\u5DE5\u586B\u5199\u9000\u7968\u5355\u65B9\u5F0F\u3002\nTRFD\uFF1AH\u6253\u5370\u9000\u7968\u5355\u4E0A\u7528\u201C+1C\u201D\u6807\u8BC6\u4F7F\u7528\u4E86\u81EA\u52A8\u9000\u7968\u53CAZ\u503C\u81EA\u52A8\u5904\u7406\u529F\u80FD\u7684\u9000\u7968\u6570\u636E\u3002\nTSL\u3001TPR\u529F\u80FD\u63D0\u53D6\u9500\u552E\u62A5\u544A\u4E2D\u7528\u201C+1C\u201D\u6807\u8BC6\u4F7F\u7528\u4E86\u81EA\u52A8\u9000\u7968\u53CAZ\u503C\u81EA\u52A8\u5904\u7406\u529F\u80FD\u9000\u7968\u6570\u636E\u3002\n\u4E09\u3001\u4E3E\u4F8B\uFF1A\n1\u3001\u81EA\u52A8\u9000\u5168\u7968\n\u7968\u53F7\u4E3A784-5805431488\uFF0C\u9000\u7968\uFF0C\u663E\u793A\u8868\u793AZ\u503C\u201C+1C\u201D\n>TRFD :L/784-5805431488/A/1/D\n\n\u4E2A\n\u4E3B\u9875 \u9009\u9879\uFF08O\uFF09\n\u7D20\u5F15\uFF08N\uFF09\n\uFF1F1 \u79EF\u538B\u5BA2\u7968\u5904\u7406\n>TRFD :L/784-5805431488/A/1/D\nATRLTWE/BSP\nTICKET REFUND\nIAEOEMATIOI FORI\nRefund Kumber\uFF1A\n0 Refund Type\uFF1A\nDOMESTIC Device-TD\uFF1A\n1\nDate/Time:120CT05/0946 Agent: 8688 IATA: 08050254 Office:CAN 824\nAirline Code\uFF1A\n784\nTicket Ho.\uFF1A\nConjunction Ho.\uFF1A1\nCoupon No.\uFF1A 1:1000\n5805431488- 5431488\ncheck\uFF1A-\n3:0000 4:0000\nPassenger Name: XHLTU/AAA\nGross Refund\uFF1A\n-1700.00 Payment Form\uFF1A\nCASH Currency Code: CM1-2\nSH CD AMOURTT \uFF08SH-sequence mumber : CD-tar code\uFF09|\nTI 1 CH\n\u201450.00 2 Q\u2014 40.00 3-\n15\nET-\uFF08Y/N\uFF09\uFF1A\n4\u4E00\nA\uFF5C 13\n117\n\uFF5C21\nX| 25\n19\nCommi tment\uFF1A\n3.00% +1C Other Deduction\uFF1A\nNet Refund\uFF1A\n-K:L\nCredit Card\uFF1A\nP\uFF08Frint\uFF09 C\uFF08Copy\uFF09 S\uFF08Save\uFF09 D\uFF08Delete\uFF09 I/F3\uFF08T ano\uFF09 B/P4 \uFF08BEF\uFF09 B/P5\uFF08Exit\uFF09\n\u7968\u53F7\u4E3A784-5805431S04-05\uFF0C\u9000\u90E8\u5206\u822A\u6BB5\u9700\u8981\u7528\u6237\u624B\u5DE5\u4FEE\u6539\u9000\u7968\u5355\u4E0A\u7684\u7968\u8054\u548C\u9000\u7968\u6BDB\u989D\n\uFF081\uFF09\u9996\u5148\u5EFA\u7ACB\u9000\u7968\u5355\uFF1A\n>TRFD:L/784-5805431504/A/1/D\nAIRLINE/BSP\nTICKET\nFEFUND\nIAFOFMATIOI FOER\nRefund Kumber\uFF1A\n0 Refund Type\uFF1A\nDOMESTIC Device-ID: 11\nDate/Time: 120CT05/1352 Agent:8888 IATA: 08050254 Office:CAN 824\nAirLine Code\uFF1A\n784 Ticket Ho.\uFF1A\n5805431504- 5431505\nCheok\uFF1A-\nCorjunction Mo.\uFF1A 2\nCoupon Ho. \uFF1A 1:1200\n3:0000 4:0000\nFassenger Hame: XHLTI/KKK_\nGross Refund\uFF1A\n\u20145100.00 Payment Form: CASH_ Curreney Code:CHY-2\nSH CD AMOURTT \uFF08SH-sequence rumber: CD-tax code\uFF09\nTI 1CN_150.00\n5\nET-\uFF08Y/TT\uFF09\uFF1A1\nAl 13\n117\n\uFF5C21\nX 25\nCommi tment\uFF1A\n3.00%+1C\nOther Deduction\uFF1A\nHet Refund\uFF1A\nCredit Card\uFF1A_\n1K:L-\nF\uFF08Frint\uFF09 C\uFF08Copy\uFF09 s\uFF08Save\uFF09 D\uFF08Delete\uFF09 I/F3 \uFF08Tano\uFF09 \uFF3BVF4 \uFF08REF\uFF09 E/P5 \uFF08Exit\uFF09\n\uFF082\uFF09 \u7136\u540E\u4FEE\u6539\u8981\u9000\u822A\u6BB5\uFF0C\u9000\u6389\u7B2C\u4E00\u6BB5\nATRLTNE/BSP\nFEFUND\nIXFOFMATTOX\nPOFK\nRefund Fumber\uFF1A\n0 Refund Type\uFF1A\nDOMESTIC Devi ce-ID: 11\nDate/Time: 120CT05/1352 Agent: 8888 IATA: 08050254 OfEice:CAIT 824\nAirline Code\uFF1A\nTicket Ho.\uFF1A\n5805431504 - 5431505\nCheck\uFF1A-\nConjunotion Ho.\uFF1A2\nCoupon Ho. \uFF1A 1:1000\n3:0000 4:0000\nPassenger Hame: XHLTU/KKK\nGross Refund\uFF1A\n-1700.00 Fazment Form: CASH_ Currency Code:CA-2\nSH CD ANDURTT \uFF08SH-sequence rmber:CD-tax code\uFF09\nT 1CK\n50.00\n40.00\nET-\uFF08Y/E\uFF09\uFF1A X\n4--\nA\uFF5C 13\n\uFF5C17\n\uFF5C21\nXI 25\nCommi tment\uFF1A\n3.00%+1C\nOther Deducti on\uFF1A\nWet Refund\uFF1A\nCredit Card\uFF1A_\n\uFF08Frint\uFF09 C\uFF08Copy\uFF09 S\uFF08Sare\uFF09 D\uFF08Delete\uFF09 I/F3\uFF08Iano\uFF09 IF4\uFF08FEF\uFF09 E/F5\uFF08Exit\uFF09_\n\u548C\u7A05\u6B3E\u7B49\u3002\n\n00O 172.29.122.102\n\u8A8D eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u4E0A\u4E00\u6B65 \u524D\u8FDB\n\u4E3B\u9875 \u9009\u9879\uFF080\uFF09\n\u7D20\u5F15\uFF08N\uFF09\nNet ketund\uFF01\nLredit Card\n\uFF08Frint\uFF09 C\uFF08Copy\uFF09 S\uFF08Save\uFF09 D\uFF08Delete\uFF09 I/P3\uFF08Iano\uFF09 W/F4\uFF08REF\uFF09 B/P5 \uFF08Exit\uFF09\n\uFF083\uFF09Xmit\u4E4B\u540E\u81EA\u52A8\u8BA1\u8349\u51C0\u9000\u7968\u6B3E\nATRLTHE/BSP TICKET REFUND\nINPOFATATTON FOFM\nRefund Kumber\uFF1A\n0 Refund Type\uFF1A\nDONESTIC Device-TD: 1|\nDate/Time:120CT05/1352 Agent: 8888 IATA:08050254\nOffice:CAM 824\nAirline Code\uFF1A\n784 Ticket No.\uFF1A 5805431504 - 5431505\nConjunction Ho. \uFF1A 2\nCoupon Bo. \uFF1A 1:1000\ncheck\uFF1A-\n3:0000 4:0000\nPassenger Hame: XHLTU/KAK\nGross Refund\uFF1A\n-1700.00 Fayment Form: CASH_ Currency Code:C28-21\nSH CD AMOURIT \uFF08SH-sequence nanber\nTI 1 CH\n50.00\nCD-\nET-\uFF08Y/N\uFF09\uFF1AB\nX125-\nCommitment\uFF1A\nNet Refund\uFF1A\n3.00%+1C1\n1518.00 CHY\nDther Deduction\uFF1A\nCredit Card\uFF1A\u300F\n1\u8CAB\uFF1ALl\n\u2022\uFF08Print\uFF09 C\uFF08Copy\uFF09 S\uFF08Save\uFF09 D\uFF08Delete\uFF09 1/F3\uFF08T eno\uFF09 W/P4\uFF08REP\uFF09 B/P5\uFF08Exit\uFF09\n3\u3001TSL\u793A\u4F8B\nYTSL:1\n999-5805431502-03 \u662F\u8FDE\u7EED\u5BA2\u7968\u65E02\u503C\u65E0TOURCODE\u7684\u60C5\u51B5\n784-5805431504-05 \u662F\u53EA\u9000\u4E00\u4E2A\u822A\u6BB5\u6709z\u503C\u7684\u60C5\u51B5\n880-5805431506 \u662F\u53EA\u9000\u4E00\u4E2A\u822A\u6BB5\u6709TOURCODE\u7684\u60C5\u51B5\nCAAC NIS OPTAT DAILY-SALES-REPORT\nOFFICE\uFF1A CAN324\nDATE\n\uFF1A120CT\nIATA HUMBER: 08050254\nDEVICE:1/ 47547\nATRLTNE\uFF1A\nALL\nTKT-MUMBER\nDRIG-DEST COLLECTION\nTAKS\nPNR AGENT\n30-6805431506\nREFUNTD\n80-5805431506\nBJS BJS\n34-5805431505 C2\nREPURD\n84-5805431504 C1\nREFUND\n84-5805431505 C2 BJS CAK\n84-5805431504 C1 BJS CAN\n9-5805431503 C2\nREFUND\n9-5805431502 C1\nREFUND\n99-5805431503 C2 BJS SHA\n99-5805431502 C1 BJS SHA\n781-5805431501 C2 BTS SHA\n180.00 3.00+1C\n180.00 3.00\n8886\n8668\n4554.00\n5100.00\n90019\n00019\n4159.70\n4010.00\n00012\n00012\nPZROB\n8888\n8888\n8868\n8888\n8868\n8888\n8888\nTOTAL TICKETS\uFF1A\n11\uFF08\nD TICKETS VOTD /\n-HOFMCAL, TICKETS-\nNOFMEAL.\nFARE\u2014 AMDOURTT\uFF1A\n11370.00\nCEY\n4\u3001TRFD:H\u793A\u4F8B\n>TRFD:h/2/D/94902678\n******************* ATRLTNE / BSP AUTO REFUND FOFI\nREFURD HUNBER\uFF1A\n94902678\nREFUND TYPE\uFF1A\nCITY/OFFICE\uFF1A\nCAN324\nTATA HLMB ER\uFF1A\n080502541\nCURRENCY CODE\uFF1A\nCMY 2\nDATE / TEEE\uFF1A\nFORM PAMNENT\uFF1A\nPASSENGER HAR\uFF1A\nXHLTU/DDD\nATRLINE CODE\uFF1A\n784\nTICKET Ho.\nREFURND COUPON-\n1:1200\nREMARK\uFF1A\n5805636903 - 5805636903|\n3:0000\n4:0000\nCREDIT CARD\uFF1A\n5 TICKETS REPUND\uFF09\n\uFF0A\u4EAC\u4EAC\u4EAC\u4EAC\u6771\u4EAC\uFF0A\uFF0A\u4EAC\u6771\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\uFF0A\u6771\uFF0A\nDOMESTIC\n8888\n300CT05/1013\nCASH\nCONJUACTION: 1\nET \uFF08Y/N\uFF09\uFF1A1\nGROSS REFURD\uFF1A\nADD TAX \uFF08ES\uFF09\uFF1A+\nCOMBTSSTON\uFF1A-\nOTHER DEDUCTIOK\uFF1A-\nHET REFURD\uFF1A=\nTAX = CHY-2\n100.00 CH +\n4110.00\n180.00\n3.00% +1C\n4043.40 \uFF08CASH\nCHY-2\uFF09\n80.00 \u81F3Q\nATRI.INE / BSP AUTO REPURID POEA CORTP LETED *****\u8F66************",
  "printer": "\u7F16\u8F91\n\u8FDE\u63A5\n\u67E5\u770B\u7A97\u53E3\n\u5E2E\u52A9\nB eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u4E0A\u4E00\u6B65\u524D\u8FDB\n\u4E3B\u9875 \u9009\u9879\uFF080\uFF09\n\u7D20\u5F15I\uFF08N\uFF09\n\u663C1\u7C73\n\u8C46\u5305\n\u2022000\u520600\n12\u670829\u65E5\u5468\u4E8C 15:30\n\u4E00\u3001\u6253\u7968\u673A\u7684\u521D\u59CB\u5316\n\u6253\u7968\u673A\u578B\u53F7\nHDL-2000\nStar-NX600\n\u667A\u51EFPY-6180\nEPSON-670K+\n\u8BFB\u590D\u9ED8\u8BA4\u8BBE\u7F6E\n\u7C7B\u578B\n\u6309 \uFF08FONT\uFF09\u952E+ \uFF08OML.INE\uFF09\u952E\uFF0C\u5DE6\u53F3\u4E24\u8FB91+4\u5EFA\n\u6309\uFF08\u6253\u5370\u4E07\u5F0F\uFF09\u952E+\uFF08\u8054\u673A\u3009\u952E\uFF0C\u5DE6\u53F3\u4E24\u8FB91+4\u952E\n8\n\u6309\uFF08\u8054\u673A\uFF09+\uFF08\u9875\u9996/\u9000\u7968\uFF09+\uFF08\u4E0A\u7968\uFF0F\u63DB\u9875\uFF09\u5F00\n\u673A\uFF0C\n\u4E0A\u81F3\u4E0B1+3+5\u952E\n1.\u6309\u4F4F\u201C\u6682\u505C\u201D\uFF0B\u201C\u8FDB\u7EB8/\u7EB8\u201D\uFF0B\u201C\u5207\u7EB8/\u5B58\u6298\u201D\n\u952E\u5F00\u673A\uFF0C\u6062\u590D\u56FD\u5185\u673A\u7968\u9ED8\u8BA4\u8BBE\u7F6E\u3002\n\u952E\u5F00\u673A\uFF0C\u6062\u590D\u56FD\u9645\u673A\u7968\u9ED8\u8BA4\u8BBE\u7F6E\n\u9A71\u52A8\u7A0B\u5E8F\nStar LC-200\n\u822A\u610F\u9669\u6253\u5370\u673A\nStar-NX100+\n\u6309\uFF08\u6253\u5370\u65B9\u5F0F\u3009\u952E+\uFF08\u8054\u673A\u3009\u952E\uFF0C\u5DE6\u53F3\u4E24\u8FB91+4\u952E\n6\nStar-NX1000\n\u53EF\u4EE5\u4E0EeTerm\u914D\u5408\u4F7F\u7528\u7684\u6253\u5370\u673A\u5217\u8868\n1.\u673A\u7968\uFF08BSP\u7968/\u672C\u7968/T4\u8054\uFF09\u6253\u5370\n\u534E\u7F14\u9686HDL-2000\n\u534E\u7F14\u9686HDL-2010\nEPSON LQ680K\uFF08\u822A\u7A7A\u7248\uFF09\nEPSON LQ670K+T\uFF08\u822A\u7A7A\u7248\uFF09\n\u5B9E\u8FBE 670K+\u6C11\u822A\u6253\u7968\u673A\n\u667A\u51EFRICH PY-6810\u6C11\u822A\u6253\u7968\u673A\nSTAR MX-600\uFF08\u6C11\u822A\u7248\uFF09\nCPD KT-330\n\u534E\u7F14\u9686HDL-800OY\uFF08ATB2\u673A\u7968\u6253\u5370\u673A\uFF09\nEPSON LQ300K+\uFF08\u822A\u7A7A\u7248\uFF09\nTI 885/895\nCPD KT-780\nIER\u7CFB\u5217\u6253\u5370\u673A \uFF08IER 508/512/557\u7B49\uFF09\nHDL\u767B\u673A\u724C/\u884C\u674E\u5E26\u6253\u5370\u673A \uFF08HDL6000/7000/8000\u7B49\uFF09\nBOCA-411\u6253\u5370\u673A\nSATO-5900\u6253\u5370\u673A\n3.\u591A\u4E3B\u673A\u63A5\u5165\u5E73\u53F0\nTER\u7CFB\u5217\u6253\u5370\u673A\uFF08TER 508/512/557\u7B49\uFF09\nHDL\u767B\u673A\u724C/\u884C\u674E\u5E26\u6253\u5370\u673A \uFF08HDL6000/7000/8000\u7B49\uFF09\nSATO-5900\u6253\u5370\u673A\n\u7531\u4E8E\u65B0\u6253\u5370\u673A\u4EA7\u54C1\u4E0D\u65AD\u51FA\u73B0\uFF0C\u672C\u5217\u8868\u53EF\u80FD\u4E0D\u5B8C\u6574\u3002\u5982\u679C\u60A8\u5728\u9009\u62E9\u548C\u4F7F\u7528\u6253\u5370\u673A\u8FC7\u7A0B\u4E2D\u6709\u7591\u95EE\uFF0C\n\u4E5F\u5EFA\u8BAE\u60A8\u54A8\u8BE2\u6253\u5370\u673A\u5382\u5BB6\uFF0F\u5546\u5BB6\uFF0C\u786E\u8BA4\u8BE5\u578B\u53F7\u6253\u5370\u673A\u662F\u5426\u662F\u9488\u5BF9\u6C11\u822A\u6253\u5370\u884C\u4E1A\u7248\u672C\u3002\n\u4E8C\u3001\u914D\u7F6E\u6253\u7968\u673A\n\uFF08\u89C1eTerm3\u8BBE\u7F6E\uFF09\n\u25CF\u9A71\u52A8\u7A0B\u5E8F\n\u4E3A\u4E86\u6253\u5370\u673A\u7968\uFF0C\u9700\u8981\u5728windows\u4E0B\u7EDF\u4E00\u5B89\u88C5\u6253\u5370\u673A\u9A71\u52A8\u7A0B\u5E8FEPSON LQ-1600K\uFF0F1900K\u9A71\u52A8\u7A0B\u5E8F\u3002\n\u25CFeTerm3\u4E2D\u8BBE\u7F6E\n\u6253\u5370\u673A\u578B\u53F7\uFF1A\u4E00\u822C\u8BBE\u7F6E\u4E3A\u7C7B\u578B8\uFF08BSP\uFF09\n\u6253\u5370\u5EF6\u65F6\uFF1A\u6253\u5370\u4E00\u5F20\u673A\u7968\u65F6\u95F4\uFF0C\u968F\u6253\u5370\u673A\u800C\u4E0D\u540C\uFF0C\u4E00\u822C\u4E3A8000\u6BEB\u79D2\uFF0C\u4E5F\u53EF\u8BBE\u4E3A0\u6BEB\u79D2\n\u6253\u5370\u673A\u7AEF\u53E3\uFF1A\u8FDE\u63A5\u6253\u5370\u673A\u7AEF\u53E3\uFF0C\u4E00\u822C\u4E3AL2\uFF01\n\u25CF \u7ECF\u8FC7\u822A\u4FE1\u6D4B\u8BD5\u6253\u7968\u673A\u578B\u53F7\u5982\u4E0B\uFF1A\n1.TI885/TI895\nHDL-2000 3. RICH PY-6810 4.EPSON 670K+ 5.\u5B9E\u8FBE\u6253\u7968\u673A\n\u25CF\u7C7B\u578B7\u4E0E\u7C7B\u578B8\u533A\u522B\n\u7C7B\u578B7\u6253\u5370\u673A\n\u6253\u5370\u673A\u81EA\u5E26\u6C49\u5B57\u5B57\u5E93\u3001\u6C49\u5B57\u76F4\u63A5\u8F93\u51FA\n\u7C7B\u578B8\u6253\u5370\u673A\n\u6253\u5370\u673A\u6CA1\u6709\u6C49\u5B57\u5B57\u5E93\u3001\u6C49\u5B57\u4EE5\u70B9\u9635\u5F62\u5F0F\u8F93\u51FA\n\u4E00\u822C\u800C\u8A00\uFF0C\u5728eTerm\u4E2D\u4F7F\u7528\u6253\u7968\u673A\u5E94\u8BE5\u9009\u62E9\u7C7B\u578B8\u3002\u7C7B\u578B7\u6253\u5370\u5E26\u6C49\u5B57\u673A\u7968\u65F6\u53EF\u80FD\u51FA\u73B0\u9519\u4F4D\u3002\nEPSON 670k+\u6253\u5370\u673A\u6709\u591A\u79CD\u89C4\u683C\uFF0C\u5728eTerm3\u7248\u672C\u4E2D\u4E13\u95E8\u4F5C\u4E3A\u4E00\u79CD\u6253\u5370\u673A\u7C7B\u578B\u5217\u51FA\u6765\uFF0C\u8BBE\u7F6E\u4E3A\u7C7B\u578B8\u6253\u5370\u51FA\u9519\u65F6\uFF0C\u53EF\u4EE5\u9009\u62E9\u8BE5\n\u7C7B\u578B\u3002\neTerm\u6253\u5370\u5E38\u89C1\u95EE\u9898\n\u6709\u4E0D\u5C11\u7528\u6237\u53CD\u6620\u5728\u4F7F\u7528eTerm\u8F6F\u4EF6\u8FC7\u7A0B\u4E2D\u9047\u5230\u6253\u5370\u95EE\u9898\uFF1A\u6253\u5370\u79EF\u7968\u3001\u65E0\u6CD5\u6253\u5370\u3001\u9519\u884C\u3001\u8DF3\u53F7\u3001\u65E0\u6CD5\u6253\u5370\u767B\u673A\u724C\u7B49\u3002\n\u4E3B\u8981\u539F\u56E0\u6709\u4E8C\uFF1A\n\u4E00\u3001eTerm\u8F6F\u4EF6\u4E2D\u6253\u5370\u76F8\u5173\u53C2\u6570\u8BBE\u7F6E\u9519\u8BEF\uFF1B\n\u5173\u4E8E\u8FD9\u4E2A\u95EE\u9898\uFF0C\u6211\u4EEC\u5EFA\u8BAE\u60A8\u53C2\u8003eTerm\u8F6F\u4EF6\u5E2E\u52A9\u548CeTerm\u7F51\u7AD9\u4E0A\u7684\u8D44\u6599\uFF0C\u5728eTerm\u8F6F\u4EF6\u4E2D\u6B63\u786E\u8BBE\u7F6E\u6253\u5370\u76F8\u5173\u53C2\u6570\uFF0C\u8FD9\u91CC\n\u7279\u522B\u5F3A\u8C03\u6253\u5370\u673A\u7C7B\u578B\u548C\u6253\u5370\u5EF6\u65F6\u8FD9\u4E24\u4E2A\u53C2\u6570\uFF1A\u9519\u8BEF\u6253\u5370\u673A\u7C7B\u578B\u8BBE\u7F6E\u53EF\u80FD\u5BFC\u81F4\u6253\u5370\u5185\u5BB9\u9519\u8BEF\uFF1B\u9519\u8BEF\u6253\u5370\u5EF6\u65F6\u8BBE\u7F6E\u53EF\u80FD\u5BFC\u81F4\n\u79EF\u7968\u3002\n\u4E8C\u3001\u8BE5\u578B\u53F7\u6253\u5370\u673A\u65E0\u6CD5\u4E0EeTerm\u8F6F\u4EF6\u914D\u5408\u4F7F\u7528\u3002\n\u53C2\u8003eTerm\u8F6F\u4EF6\u914D\u5408\u4F7F\u7528\u6253\u5370\u673A\u5217\u8868\u3002\n\n\uFF090O 172.29.122.102\nB eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E0A\u4E00\u6B65 \u524D\u8FDB\n\u7D20\u5F15N\uFF09\n\u4E09\u3001\u6253\u7968\u673A\u4E0D\u6253\u5370\n\u25CF\u51FA\u672C\u7968\u65F6\uFF0C\u70B9\u201C\u5F00\u59CB\u6253\u5370\u201D\u6309\u94AE\u540E\uFF0C\u6253\u7968\u673A\u4E0D\u6253\u5370\uFF0C\u5982\u4F55\u5904\u7406\uFF1F\n\u25CF\u51FABSP\u7968\u65F6\uFF0CDZ\u540E\uFF0C\u6253\u7968\u673A\u4E0D\u6253\u5370\uFF0C\u5982\u4F55\u5904\u7406\uFF1F\n\u68C0\u67E5\u4E3B\u673A\u6253\u7968\u673A\u914D\u7F6E\n\u2022\u5982\u4F55\u68C0\u67E5\u6253\u7968\u673A\uFF1F\n\u68C0\u67E5\u6253\u5370\u673A\u662F\u5426\u7F3A\u7EB8\uFF0C\u662F\u5426\u8054\u673A\uFF0C\u6253\u5370\u7535\u7F06\u662F\u5426\u8FDE\u63A5\u7262\u9760\u7B49\u3002\n\u53EF\u4EE5\u7528\u8BB0\u4E8B\u672C\u7A0B\u5E8F\uFF08notepad\uFF09\u6253\u5370\u4E00\u4E9B\u5185\u5BB9\u5230\u6253\u7968\u673A\uFF08\u6302\u767D\u7EB8\u300B\uFF0C\u6253\u7968\u673A\u52A8\u4F5C\uFF0C\u5219\u6253\u7968\u673A\n\u25CF\u5982\u4F55\u68C0\u67E5\u7A0B\u5E8F\uFF1F\n\u68C0\u67E5\u662F\u67E5\u6CA1\u6709\u54CD\u8FD9\u6253\u7968\u7A0B\u5E8F\u5F39\u51FA\u5BF9\u8BDD\u6846\u3002\n\u6253\u7968\u7A0B\u5E2D\u5728\u6709\u4E9B\u60C5\u5F62\u4E0B\u4F1A\u5F39\u51FA\u5BF9\u8BDD\u6846\uFF0C\u8981\u6C42\u7528\u6237\u7ED9\u51FA\u4E0B\u4E00\u6B65\u5DE5\u4F5C\u767D\u6307\u793A\uFF0C\u5982\u679C\u7528\u6237\u6CA1\u6709\u54CD\n\u5E94\u4E4B\uFF0C\u5219\u540E\u7EED\u5DE5\u4F5C\u65E0\u6CD5\u7EE7\u7EED\u3002\u4F8B\u5982\uFF1A\u7A0B\u5E8F\u53D1\u73B0\u91CD\u590D\u6253\u5370\u65F6\uFF0C\u6216\u8005\u7A0B\u5E8F\u53D1\u73B0\u6253\u5370\u673A\u672A\u51C6\u5907\u597D\n\u65F6\uFF0C\u90FD\u4F1A\u5F39\u51FA\u5BF9\u8BDD\u6846\uFF0C\u8981\u6C42\u7528\u6237\u6307\u793A\u3002\n\u2022\u5982\u4F55\u68C0\u67E5\u4E3B\u673A\u6253\u7968\u673A\u914D\u7F6E\uFF1F\n\u5728\u9ED1\u5C4F\u505ADI\uFF0C\u68C0\u67E5\u6253\u7968\u673A\u72B6\u6001\uFF0C\u6B63\u5E38\u72B6\u6001\u5982\u4E0B\uFF1A\nSTATUS:UP, INPUT: ACTIVE, OUTPUT: ACTIVE,NACK\uFF1A\u7A7A\u767D\uFF08\u65E0X\uFF09\uFF0C\u8FD8\u6709\u53EF\u7528\u7968\u53F7\nDEVICE INFORMATION DISPLAS\nDEVICE STATUS\nCONIROL PID: 1832\nCONIROL AGEAT\uFF1A 8888\nSTATUS\uFF1A\uFF08E\nINPUT: CAUTIVES\nOUTPIT \uFF1A \uFF08ACTIVE>\nTICKETS\uFF1A $0\nBOARDING PASS:0\nAMS PID\uFF1A\nLAST TET #\n-1234567891\n- DEVICE 9\nDEVICE DEFINITION\nOFFICE: PEK099\nPID: 1839\nATTRIBUTE: TAT\nMODE:DEMAND\nTYPE:2\nCUFRENCY :CNY2\nAIRLINE\nBSP\nTICKET NUMBER RANGE\n1234567890 /1234567999\n\u25CF\u5982\u4F55\u68C0\u67E5\u901A\u4FE1\uFF1F\n\u5728\u6253\u5370\u5C4F\uFF08\u4E00\u822C\u4E3A\u9ED1\u5C4F\u7B2C2\u5C4F\uFF09\uFF1A\n1. \u505ADA\uFF0C\u901A\u4FE1\u6B63\u5E38\u65F6\u53EF\u4EE5\u7ACB\u5373\u770B\u5230\u56DE\u5E94\uFF0C\u5B57\u6837\u7C7B\u4F3C\u300A***THIS IS A PRINTER - PID 1839-\nHOST LILY ***\u201D\uFF1B\n3.\u518D\u6B21\u505ADA\uFF0C\u6D4B\u8BD5\u901A\u4FE1\u7EBF\u8DEF\u3002\n\u25CFBSP\u7968\u53F7\u63A7\u5236\u4E00\u822C\u539F\u5219\n\u7ECF\u5E38\u68C0\u67E5\u7968\u53F7\u4E00\u81F4\u6027\uFF0C\u6838\u5BF9\u6253\u5370\u51FA\u767D\u673A\u7968\uFF0C\u53D1\u73B0\u7968\u53F7\u4E0D\u4E00\u81F4\u65F6\u53CA\u65F6\u5904\u7406\n\u25CF\u4E3B\u673A\u7968\u53F7\u8D85\u524D\n\u73B0\u8C61\uFF1A\u673A\u7968\u672B\u6253\u51FA\uFF0C\u7968\u53F7\u5DF2\u8FC7\u3002\n\u89E3\u51B3\u65B9\u6CD5\uFF1A\u4F7F\u7528\u672C\u5730\u51FA\u7968\u7A0B\u5E8F\u9493BSP\u7968COPY\u6253\u5370\u529F\u80FD\u5C06\u672A\u6253\u51FA\u89D2\u673A\u7968\u6253\u5370\u51FA\u6765\u3002\n\u25CF\u4E3B\u673A\u7968\u53F7\u843D\u540E\n\u73B0\u8C61\uFF1A\u673A\u7968\u5DF2\u6253\u51FA\uFF0C\u7968\u53F7\u672A\u8FC7\uFF0C\n\u89E3\u51B3\u4E07\u6CD5\uFF1A\u7528AM\u8BA2\u8FC7\u7968\u53F7\uFF0C\u6216\u8005\u6302\u81EA\u7EB8\u5047\u6253\n\u25CFBSP\u7968\u91CD\u590D\u6253\u5370\n\u95EE\u9898\u5206\u6790\uFF1A\n\u51FA\u73B0\u8BE5\u95EE\u9898\u539F\u56E0\u662F\u867D\u7136\u673A\u7968\u6253\u5370\u6210\u529F\uFF0C\u4F46\u662F\u4E3B\u673A\u5E94\u7B54\u8D85\u65F6\uFF0C\u4E3B\u673A\u79EF\u538B\u7968\uFF0C\u7528\u6237\u53D1\u73B0XO\n\u540E\uFF0C\u76F4\u63A5TO\uFF0C\u5BFC\u81F4\u8BE5\u5F20\u673A\u7968\u91CD\u590D\u6253\u5370\u3002\n\u89E3\u51B3\u65B9\u6CD5\uFF1A\n\u6253\u7968\u7A0B\u5E8F\u5F39\u51FA\u5BF9\u8BDD\u6846\u63D0\u793A\u53D1\u73B0\u91CD\u590D\u6253\u5370\u65F6\uFF0C\u8BF7\u8BA4\u771F\u6838\u5BF9\u3002\n\u51FABSP\u7968\u65F6\uFF0C\u53D1\u73B0XO\uFF0C\u6CE8\u610F\u4EE5\u4E0B\u51E0\u70B9\uFF1A\n1.\u4E0D\u8981\u7ACB\u5373TO\n3.\u68C0\u67E5\u7968\u53F7\u4E00\u81F4\u6027\uFF0C\u53EF\u80FD\u9700\u8981\u624B\u5DE5\u505AAM\u8C03\u6574\n4.\u68C0\u67E5\u6253\u5370\u673A\uFF0C\u4E0A\u7EB8\u3001\u4E0A\u7968\u53F7\uFF0C\u4FDD\u8BC1\u6253\u5370\u673A\u5C31\u7EEA\n5.\u505ATO\u7EE7\u7EED\u6253\u5370\n\u25CF\u6B63\u5728\u6253\u5370\u65F6\uFF0C\u53D1\u73B0\u63A7\u5236\u53F7\u4E0E\u7269\u7406\u7968\u53F7\u4E0D\u4E00\u81F4\n1.\u5173\u6389\u6253\u5370\u673A\u7535\u6E90\n3.\u6E05\u9664\u79EF\u7968\n4.\u6DEE\u5907\u597D\u6253\u5370\u673A\n5.\u8C03\u6574\u7968\u53F7\n6.\u505ATO\n7.\u8BE5PNR\u91CD\u65B0\u51FA\u7968\n\u25CFBSP\u7968\u79EF\u538B\uFF0C\u540C\u65F6\u51FA\u7968\u7A0B\u5E8F\u5F39\u51FA\u5BF9\u8BDD\u6846\uFF0C\u63D0\u793A\u7528\u6237\u662F\u5426\u6253\u5370\n\u5BF9\u8BDD\u6846\u9009\u9999\uFF08\u4E0D\u6253\u5370\u3009\uFF0C\u9ED1\u5C4F\u505ATO\uFF0C\u5219\u53EF\u6B63\u5E38\u6253\u5370\u4E4B\n\n\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u4E0A\u4E00\u6B65 \u524D\u8FDB\n\u4E3B\u9875 \u9009\u9879\uFF080\uFF09\n\u7D20\u5F15\uFF08N\uFF09\n\u4E94\u3001\u6253\u7968\u673A\u7684\u63A7\u5236\u6307\u4EE4\n\u672C\u8282\u6D89\u53CA\u7684\u6307\u4EE4\u5982\u4E0B\uFF1A\nDI\nDevice Information display\nDDI\nDevice & office Information display\nEC\nEstablish control\nTI\nStart ticketing input\nTO\nStart ticketing output\nXI\nXO\nTE\nTicketing mode/status\nDQ\nAT\nxC\nRelease control\n\u663E\u793A\u6253\u7968\u673A\u72B6\u6001\n\u6539\u53D8\u6253\u7968\u72B6\u6001\n\u6E05\u9664\u79EF\u7968\n\u6062\u590D\u5E94\u7B1E\n\u9000\u51FA\u63A7\u5236\n1\u3001\u6253\u7968\u673A\u72B6\u6001\u4FE1\u606F\u6606\u793A\n\u4E00.\u663E\u793A\u4E00\u53F0\u6253\u7968\u673A\u7684\u5DE5\u4F5C\u72B6\u6001\u6307\u4EE4 DI\n>DI\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\n\uFF1EDI:1\n\u663E\u793A\u672C\u90E8\u95E8\u7684\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u72B6\u6001\n\u5C4F\u5E55\u8F93\u51FA\uFF1A\nDEVICE STATUS\nDEVICE INFORMATION DISPLAY DEVICEI\nDEVICE DEFINITION\nCONTROL PID:1013\nCONTROL AGENT: 984\nSTATUS: UP\nINPUT: ACTIVE\nOUTPUT:ACTIVE\nOFFICE: PEK099\nPID:1016\nATTRIBUTE: TAT\nMODE: DEMAND\nTYPE:2\nCURRENCY: CNY2/USD2\nTICKETS\uFF1A *0\nBOARDING PASS:0\nAIRLINE TICKET NUMBER RANGE\n60915880302\nBSP\n6091580300 /6091580399\n\u8BF4\n\u660E\uFF1A\n\u8BE5\u8F93\u51FA\u5185\u5BB9\u5206\u4E3A\u4E09\u90E8\u5206\uFF0C\u5373\u8BBE\u5907\u72B6\u6001\uFF0C\u8BBE\u5907\u5B9A\u4E49\u60C5\u51B5\u548C\u7968\u53F7\u4FE1\u606F\n1. \u5DE6\u4FA7\u72B6\u6001\u90E8\u5206\u7684\u5404\u9879\u5185\u5BB9\u4E3A\uFF1A\nCONTROL PID\uFF1A\n\u63A7\u5236\u7EC8\u7AEFPID\uFF0C\u82E5\u5EFA\u7ACB\u4E86\u63A7\u5236\uFF0C\u5219\u5728\u6B64\u5904\u663E\u793A\u63A7\u5236\u7EC8\u7AEF\u7684PID\u53F7\uFF0C\u5426\n\u5219\u4E3A\u7A7A\u767D\uFF1B\nCONTROL AGENT\uFF1A\u5EFA\u7ACB\u63A7\u5236\u7684\u5DE5\u4F5C\u4EBA\u5458\u7684\u5DE5\u4F5C\u53F7\uFF0C\u82E5\u672A\u5EFA\u7ACB\u63A7\u5236\uFF0C\u6B64\u5904\u4E3A\u7A7A\u767D\uFF1B\nSTATUS\uFF1A\n\u6253\u7968\u673A\u7684\u5DE5\u4F5C\u72B6\u6001\uFF0C\u5B83\u6709\u4E24\u79CD\u5F62\u5F0F\uFF1AUP\uFF08\u5DE5\u4F5C\u72B6\u6001\uFF09\u3001DOWN\uFF08\u975E\u5DE5\n\u4F5C\u72B6\u6001\uFF09\uFF0C\nINPUT\uFF1A\n\u8F93\u5165\u72B6\u6001\uFF0C\u662F\u6307\u6253\u7968\u673A\u662F\u5426\u5141\u8BB8\u5C06\u9700\u8981\u6253\u5370\u7684\u5BA2\u7968\u9001\u5165\u6253\u5370\u961F\u5217\u3002\n\u5B83\u6709\u4E24\u79CD\u72B6\u6001ACTIVE\uFF08\u5DE5\u4F5C\u72B6\u6001\uFF09\u3001INACTIVE\uFF08\u975E\u5DE5\u4F5C\u72B6\u6001\uFF09\uFF0C\nOUTPUT\uFF1A\n\u8F93\u51FA\u72B6\u6001\uFF0C\u662F\u6307\u6253\u7968\u673A\u662F\u5426\u5141\u8BB8\u8F93\u51FA\uFF0C\u5B83\u6709\u4E24\u79CD\u72B6\u6001ACTIVE\uFF08\u5DE5\n\u4F5C\u72B6\u6001\uFF09\u3001INACTIVE\uFF08\u975E\u5DE5\u4F5C\u72B6\u6001\uFF09\uFF1A\nNACK\uFF1A\n\u6570\u636E\u4F20\u8F93\u662F\u5426\u6B63\u5E38\u7684\u6807\u5FD7\uFF0C\u6B63\u5E38\u60C5\u51B5\u4E0B\u6B64\u5904\u4E3A\u7A7A\u767D\uFF0C\u82E5\u4E0D\u6B63\u5E38\uFF0C\u6B64\n\u5904\u4E3A\u201CX'\uFF1B\nTICKET\uFF1A\n\u7B49\u5F85\u6253\u5370\u7684\u5BA2\u7968\u6570\uFF0C\u6570\u5B57\u524D\u82E5\u6709\u4E00\u4E2A\u2018\uFF0A\u2019\u5373\u8868\u793A\u6253\u7968\u673A\u72B6\u6001\u6B63\u786E\uFF1B\nBOARDING PASS\uFF1A\u7B49\u5F85\u6253\u5370\u7684\u767B\u673A\u724C\u6570\uFF1B\nOFFICE\uFF1A\n\u8BE5\u6253\u7968\u673A\u5B9A\u4E49\u7684\u90E8\u95E8\u53F7\uFF0C\u5982PEK099\nPID\uFF1A\n\u8BE5\u6253\u7968\u673A\u7684PID\u53F7\nATTRIBUTE:TAT\u6253\u7968\u673A\nHODE\uFF1A\n\u6253\u7968\u673A\u7684\u5DE5\u4F5C\u65B9\u5F0F\uFF0C\u53EF\u4EE5\u5206\u4E3A\u5B9A\u65F6\u5F0F\u3001\u8BF7\u6C42\u5F0F\u548C\u5E76\u5B58\u5F0F\nTYPE\uFF1A\n\u6253\u7968\u673A\u7C7B\u578B\uFF0C\u53EF\u4EE5\u5206\u4E3A\u56DB\u79CD\u7C7B\u578B\na\uFF09\u666E\u901A\u56FD\u9645\nB\uFF09BSP\u56FD\u9645\n\u2022\uFF09\u664B\u901A\u56FD\u5185\ndBSP\u56FD\u5185\nCURRENCY\uFF1A\u6253\u7968\u673A\u53EF\u4EE5\u63A5\u53D7\u9493\u8D27\u5E02\u4EE3\u7801\uFF0C\u4EE5\u53CA\u5404\u79CD\u8D27\u5E02\u6240\u8981\u6C42\u4FDD\u7559\u65F6\u5C0F\u6570\u70B9\u4F4D\n3.\u5728\u8FD9\u4E2A\u4F8B\u5B50\u4E2D\u7684\u6700\u540E\u4E24\u884C\u5206\u522B\u8BB0\u5F55\u4E86\u6700\u540E\u4E00\u5F20\u6253\u5370\u5BA2\u7968\u7684\u7968\u53F7\uFF0C\u4EE5\u53CA\u5DE5\u4F5C\u4EBA\u5458\u5B9A\u4E49\u7684\u8FD9\u53F0\u6253\u7968\u673A\u6240\u5141\u8BB8\u7684\n\u7968\u53F7\u8303\u56F4\u3002\n\u82E5\u4ECE\u672A\u8F93\u5165\u8FC7\u7968\u53F7\u8303\u56F4\uFF0C\u5982\u6253\u7968\u673A\u7B2C\u4E00\u6B21\u4F7F\u7528\uFF0CDI\u65F6\u5C06\u4E0D\u663E\u793A\u8BE5\u5185\u5BB9\u3002\n\u672C\u90E8\u95E8\u4EFB\u4F55\u7EC8\u7AEF\u90FD\u53EF\u4EE5\u4F7F\u7528\u8BE5\u6307\u4EE4\u67E5\u770B\u6253\u7968\u673A\u4FE1\u606F\u3002\n\u4E8C\u663E\u793A\u90E8\u95E8\u7684BSP\u7528\u6237\u4FE1\u606F\u4E0E\u6253\u7968\u673A\u72B6\u6001 DDI\n\u683C\u5F0F\uFF1A>DDI\uFF1A\n\u5934\n\u4F8B\uFF1A>DDI\uFF1A\n\u4F5C \u7528\uFF1A\u663E\u793A\u672C\u90E8\u95E8\u7684BSP\u7528\u6237\u4FE1\u606F\uFF0C\u5305\u62EC\uFF1A\u90E8\u95E8\u4EE3\u53F7\uFF0C\u4EE3\u7406\u4EBA\u4EE3\u7801\uFF0C\u6388\u6743\u822A\u7A7A\u516C\n\u53F8\u4EE3\u7801\uFF0C\u53CA\u7528\u6237\u540D\u79F0\u3001\u5730\u5740\u3001\u7535\u8BDD\u7B49\u5185\u5BB9\u3002\n\u5C4F\u5E55\u8F93\u51FA\uFF1A\nTKT DEVICE INFORMATION DISPLAY\n\nerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u516B\u3009\n\u53C9\uFF08C\uFF09\n\u7CFB5NN\uFF09\n\u53EF\u4EE3\u7801\uFF0C\u53CA\u7528\u5C38\u540D\u79F0\u3001\u5730\u5740\u3001\u7535\u8BDD\u5BFA\u5185\u8C37\u3002\n\u5C4F\u5E55\u8F93\u51FA\uFF1A\nTKT DEVICE INFORMATION DISPLAY\nOFFICE: PEK099\nIATANBR: 08300025\nAUTHORIZED AIRLINE CODES\uFF1A\nCA MU CZ WH CJ SZ H4 SR PK BA AZ AN\n- AGENCY INEORMATIONS =\uFF1A\nPEK/T 010-66017755/CAAC MIS BSP TICKET GROUP /CAAC MIS\nCAAC MIS BSP TICKETS SUPPORT GROUP\nADDRESS:BEIJING XIDAN MIINHANG BUTLDING ROOM 523\nPHONE:010-66017755\nCONTACT :CAAC MIS\nFAX:010-66030831\n\u8BF4\n\u660E\uFF1A\n\u663E\u793A\u7684\u4E0A\u534A\u90E8\u5206\u662FBSP\u7528\u6237\u4FE1\u606F\uFF0C\u5404\u9879\u5185\u5BB9\u7684\u542B\u4E49\u4E3A\uFF1A\nOFFICE\uFF1A\n\u6307\u672C\u90E8\u95E8\u7684OFFICE\u53F7\nIATANBR\uFF1A\n\u672C\u90E8\u95E8\u7684IATA NUMBER\nAUTHORIZED ATRLINE CODES\uFF1A\u6388\u6743\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\n\u5DE7\uFF1A\n\u4F7F\u7528DDI\u547D\u4EE4\u65F6\uFF0C\u540E\u9762\u4E00\u5B9A\u8981\u6709\u5192\u53F7\uFF0C\u5373 >DDI\uFF1A\n\u5F0F\uFF1B\n\u5165\uFF1A\n\u51FA\uFF1A\n>EC\uFF1A\u6253\u7968\u673A\u623F\u53F7\n>EC\uFF1A1 \u5BF9\u672C\u90E8\u95E8\u7684\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u5EFA\u7ACB\u63A7\u5236\n>ACCEPTED\n\u660E\uFF1A\n\u4E00\u53F0\u6253\u7968\u673A\u53EA\u6709\u5728\u67D0\u53F0\u7EC8\u7AEF\u5EFA\u7ACB\u4E86\u63A7\u5236\u4E4B\u540E\u624D\u80FD\u4F7F\u7528\uFF0C\u800C\n\u5EFA\u7ACB\u63A7\u5236\u7684\u8FD9\u53F0\u7EC8\u7AEF\u5C31\u79F0\u4E4B\u4E3A\u63A7\u5236\u7EC8\u7AEF\uFF0C\u5B83\u5BF9\u51FA\u7968\u673A\u8FDB\u884C\n\u4EE5\u4E0B\u7684\u7BA1\u7406\uFF0C\n* \u8F93\u5165\u51FA\u7968\u673A\u8981\u6253\u5370\u7684\u81EA\u52A8\u7968\u7684\u7968\u53F7\u8303\u56F4 TN\n* \u63A7\u5236\u51FA\u7968\u673A\u7684\u8F93\u5165\u8F93\u51FA\u72B6\u6001TI TO XI\n* \u4F5C\u5E9F\u672A\u6253\u5370\u7684\u5BA2\u7968\u548C\u635F\u574F\u7684\u5BA2\u7968\u5E76\u8C03\u6574 VT NT\n* \u6E05\u7406\u79EF\u5728\u51FA\u7968\u673A\u4E2D\u4E0D\u51C6\u5907\u6253\u5370\u7684\u5BA2\u7968 TE DQ\n* \u9000\u51FA\u63A7\u5236 XC\n\u6280\u5DE7\uFF1A\n1.\u53EA\u6709\u5728\u63A7\u5236\u7EC8\u7AEF\u4E0A\u624D\u80FD\u4F7F\u7528\u8BE5\u6307\u4EE4\uFF0C\u5176\u4ED6\u7EC8\u7AEF\u4E0D\u53EF\u4EE5\u3002\n\u53F0\u6253\u7968\u673A\u3002\u4F7F\u7528\u8BE5\u529F\u80FD\u5EFA\u7ACB\u63A7\u5236\u65F6\uFF0C\u7EC8\u7AEF\u4E0E\u6253\u7968\u673A\u5FC5\u987B\u5B9A\u4E49\u5728\u540C\u4E00\nOFFICE\u4E2D\uFF0C\u5E76\u4E14\u6253\u7968\u673A\u4E0D\u80FD\u518D\u88AB\u5176\u4ED6\u7684\u7EC8\u7AEF\u63A7\u5236\u3002\n3.\u4E00\u822C\u5728\u8DDD\u79BB\u6253\u7968\u673A\u8F83\u8FD1\u7684\u7EC8\u7AEF\u4E0A\u5EFA\u7ACB\u63A7\u5236\uFF0C\u4EE5\u5229\u4E8E\u8F93\u5165\u7968\u53F7\u53CA\u5176\u4ED6\u63A7\u5236\u64CD\u4F5C\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\nFORMAT\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\nHAX DYC\n\u8BE5\u7EC8\u7AEF\u5DF2\u7ECF\u63A7\u5236\u4E86\u6700\u5927\u5141\u8BB85\u53F0\u6253\u7968\u673A\nUNABLE\n\u8BE5\u6253\u7968\u673A\u5DF2\u7ECF\u6709\u4E86\u63A7\u5236\u7EC8\u7AEF\n3\u3001 \u6253\u5F00\u6253\u7968\u673A\u8F93\u5165\u72B6\u6001 TI\n\u683C\u5F0F\uFF1A>TI\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\n\u8F93\u4EBA\uFF1A\n>TI\uFF1A1 \u542F\u52A8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u8F93\u5165\n\u8F93\u51FA\uFF1A\n>ACCEPTED\n\u8BF4\u660E\uFF1A\n\u8BE5\u529F\u80FD\u5141\u8BB8\u6307\u5B9A\u7684\u6253\u7968\u673A\u63A5\u53D7\u6253\u7968\u8BF7\u6C42\u5141\u8BB8\u672C\u90E8\u95E8\u4E2D\u7684\u7EC8\u7AEF\u5411\u6253\u7968\u673A\u8F93\n\u9001\u6253\u7968\u7684\u547D\u4EE4\u5403\uFF0C\u5E76\u5C06\u9700\u8981\u6253\u5370\u7684\u5BA2\u7968\u9001\u5165\u6253\u5370\u961F\u5217\u3002\u7CFB\u7EDF\u63A5\u6536\u540E\uFF0CDI\n\u4E2D\u7684INPUT\u9879\u7531INACTIVE\u53D8\u4E3AACTIVE\u3002\n\u6280\u5DE7\uFF1A\n1. \u8BE5\u529F\u80FD\u5FC5\u987B\u5728\u63A7\u5236\u7EC8\u7AEF\u4E0A\u8FDB\u884C\uFF1B\n3.\u82E5DI\u4E2DINPUT\u9876\u9493\u72B6\u6001\u662FINACTIVE\uFF0C\u7531\u7EC8\u7AEF\u505A\u53E3\u547D\u4EE4\u65F6\uFF0C\u4F1A\u663E\u793A\nINPUT INACTIVE\uFF0C\u8FD9\u65F6\u9700\u505A >TI:1\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nUNABLE\nAUTHORITY\n\u6253\u7968\u673A\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\n\u8BE5\u6253\u7968\u673A\u8F93\u5165\u72B6\u6001\u5DF2\u7ECF\u662FACTIVE\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u6600\u63A7\u5236\u7EC8\u7AEF\n4\u3001\u6253\u5F00\u6253\u7968\u673A\u8F93\u51FA\u72B6\u6001 TO\n>TO\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\uFF3B/I\uFF3D\n>TO\uFF1A1 \u542F\u52A8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u8F93\u51FA\n>ACCEPTED\n\u8BE5\u529F\u80FD\u5141\u8BB8\u6307\u5B9A\u9493\u6253\u7968\u673A\u5C06\u6253\u5370\u961F\u5217\u4E2D\u7684\u5BA2\u7968\u6253\u5370\u51FA\u6765\u3002\u7CFB\u7EDF\u63A5\u6536\u540E\uFF0C\nDI\u4E2D\u9493INPUT\u9879\u7531INACTIVE\u53D8\u4E3AACTIVE\u3002\u5982\u679C\u7968\u5728\u8F93\u51FA\u961F\u5217\u4E2D\u7B49\u5F85\uFF0C\n\u5219\u6253\u5370\u547D\u4EE4\u7ACB\u5373\u5F00\u59CB\u3002\n\u6280\u5DE7\uFF1A\n\n\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u9690\u5DBD\n\u4E0A\u4E00\u6B65\u524D\u8FDB\n4\u3001\u6253\u5F00\u6253\u7968\u673A\u8F93\u51FA\u72B6\u6001 TO\n>TO\uFF1A\u6253\u7968\u673A\u4EAD\u53F7\uFF3B/I\uFF3D\n>TO\uFF1A1 \u542F\u52A8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u8F93\u51FA\n>ACCEPTED\n\u8BE5\u529F\u80FD\u5141\u8BB8\u6307\u5B9A\u6253\u7968\u673A\u5C06\u6253\u5370\u961F\u5217\u4E2D\u7684\u5BA2\u7968\u6253\u5370\u51FA\u6765\u3002\u7CFB\u7EDF\u63A5\u6536\u540E\uFF0C\nDI\u4E2D\u7684INPUT\u9879\u7531INACTIVE\u53D8\u4E3AACTIVE\u3002\u5982\u679C\u7968\u5728\u8F93\u51FA\u961F\u5217\u4E2D\u7B49\u5F85\uFF0C\n\u5219\u6253\u5370\u547D\u4EE4\u7ACB\u5373\u5F00\u59CB\u3002\n\u6280\u5DE7\uFF1A\n1.\u8BE5\u529F\u80FD\u5FC5\u987B\u5728\u63A7\u5236\u7EC8\u7AEF\u4E0A\u8FDB\u884C\u3002\n3. \u82E5DI\u4E2DOUTPUT\u9879\u7684\u72B6\u6001\u662FINACTIVE\uFF0C\u6253\u7968\u673A\u4E0D\u8FDB\u884C\u6253\u5370\u3002\n\u91CD\u65B0\u542F\u52A8\u5E94\u8F93\u5165 >TO:1\u3002\n\u51FA\u932F\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nUNABLE\nAUTHORITY\nSTOCK\n\u6253\u7968\u673A\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u51FA\u683C\u5F0F\u4E0D\u6B63\u786E\n\u8F93\u51FA\u72B6\u6001\u5DF2\u7ECF\u662FACTIVE\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n\u7968\u53F7\u8303\u56F4\u5C1A\u672A\u8F93\u5165\uFF0C\u5FC5\u987B\u5148\u8F93\u5165\u7968\u53F7\n5\u3001\u5173\u95ED\u6253\u7968\u673A\u8F93\u5165\u72B6\u6001 XI\n\u683C\u5F0F\uFF1A>XI\uFF0C\u6253\u7968\u673A\u5E8F\u53F7\n\u5B9E\n\u4F8B\uFF1A>XI:1 \u7EC8\u6B62\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u8F93\u5165\n\u8F93\n\u51FA\uFF1A>ACCEPTED\n\u660E\uFF1A\n\u8BE5\u529F\u80FD\u5C06\u53E3\u4E2D\u7684INPUT\u9879\u7531ACTIVE\u53D8\u4E3AINACTIVE\uFF0C\u7EC8\u6B62\u7531\u7EC8\u7AEF\u5411\u6253 \u7968\u673A\u53D1\u9001\u6253\n\u5370\u5BA2\u7968\u7684\u547D\u4EE4\u3002\n\u6280\n\u5DE7\uFF1A\n1.\u8BE5\u529F\u80FD\u5FC5\u987B\u5728\u63A7\u5236\u7EC8\u7AEF\u4E0A\u8FDB\u884C\u3002\n3.\u6253\u7968\u673A\u51FA\u73B0\u6545\u969C\u65F6\uFF0C\u82E5\u7EE7\u7EED\u6253\u7968\u4F1A\u4EA7\u751F\u66F4\u591A\u7684\u95EE\u9898\uFF0C\u6B64\u65F6\u5E94\u6682\u65F6\u7EC8\u6B62\u8F93\u5165\n>XI\uFF1A1\uFF0C\u5F85\u6253\u7968\u673A\u6062\u590D\u6B63\u5E38\u65F6\uFF0C\u518D\u5C06\u8F93\u5165\u6253\u5F00 >TI:1\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORIAT\nUINABLE\nAUTHORITY\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\n\u8BE5\u6253\u7968\u673A\u7684\u8F93\u5165\u72B6\u6001\u5DF2\u7ECF\u662FINACTIVE\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n6\u3001\u5173\u95ED\u6253\u7968\u673A\u8F93\u51FA\u72B6\u6001 X0\n\u683C\u5F0F\uFF1A>X0\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\n\u4F8B\uFF1A>X0:1 \u7D42\u6B62\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u8F93\u5165\n\u5C4F\u5E55\u6986\u51FA\uFF1A>ACCEPTED\n\u8BF4\n\u660E\uFF1A\n\u8BE5\u529F\u80FD\u53EF\u4EE5\u7EC8\u6B62\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u8F93\u51FA\uFF0C\u7CFB\u7EDF\u63A5\u6536\u540E\uFF0CDI\u4E2D\u7684OUTPUT\u9879\n\u7531ACTIVE\u53D8\u4E3AINACTIVE\u3002\u5982\u679C\u6709\u7968\u5728\u8F93\u51FA\u961F\u5217\u4E2D\u7B49\u5F85\uFF0C\u5219\u79EF\u538B\u5728\u6253\u7968\n\u673A\u4E2D\u3002\n\u6280\n\u5DE7\uFF1A\n1. \u8BE5\u529F\u80FD\u5FC5\u987B\u5728\u63A7\u5236\u7EC8\u7AEF\u4E0A\u8FDB\u884C\u3002\n3. \u5728\u6253\u7968\u8FC7\u7A0B\u4E2D\u53D1\u73B0\u95EE\u9898\u65F6\uFF0C\u5E94\u53CA\u65F6\u7EC8\u6B62\u8F93\u51FA >X0:1\uFF0C\u4EE5\u514D\u4EA7\u751F\u66F4\u591A\u7684\u9519\u8BEF\uFF0C\u5F85\u6253\n\u7968\u673A\u6062\u590D\u6B63\u5E38\u65F6\uFF0C\u518D\u5C06\u8F93\u51FA\u6253\u5F00 >T0:1\n\u51FA\u932F\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nUNABLE\nAUTHORITY\n\u6253\u7968\u673A\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u51FA\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\n\u8F93\u51FA\u72B6\u6001\u5DF2\u7ECF\u662FINACTIVE\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n7\u3001\u51FA\u7968\u65B9\u5F0F\u4E0E\u72B6\u6001 TE\n\u683C\u5F0F\uFF1A>TE\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\uFF3B/u\uFF3D\uFF3B/x\uFF3D\n\u5B9E\u4F8B1\uFF1A\n>TE:1/X\n\u5C06\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3ADOWN\n\u8F93\u51FA\uFF1A\n>DEVICE 01 CLOSED DUE TO NOOP\n\u5B9E\u4F8B2\uFF1A\uFF1ETE\uFF1A1/U\n\u8F93\u51FA\uFF1A>\n\u8BF4\u660E\uFF1A\n\u5C06\u672C\u90E8\u95E8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3AUP\n\u6253\u7968\u673A\u51FA\u7968\u72B6\u6001\u6709\u4E24\u79CDUP\u548CDOWN\uFF0C\u6B63\u5E38\u60C5\u795D\u4E0B\u5E94\u4E3AUP\uFF0C\u5F53\u6253\u7968\u673A\n\u51FA\u73B0\u6545\u969C\u65F6\uFF0C\u72B6\u6001\u4F1A\u53D8\u4E3ADOWN\uFF0C\u8FD9\u65F6\u8425\u4E1A\u5458\u53EF\u4EE5\u7528T\u6307\u4EE4\u5C06\u6253\u7968\u673A\n\u72B6\u6001\u53D8\u4E3AUP\uFF0C\u91CD\u65B0\u5F00\u59CB\u6253\u7968\u3002\nQ\u641C\u7D22\n\u592E\n15:31\n\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u9690\u5DBD\n\u4E0A\u4E00\u6B65\u524D\u8FDB\n\u7D20\u5F15\uFF08N\uFF09\n7\u3001\u51FA\u7968\u65B9\u5F0F\u4E0E\u72B6\u6001 TE\n\u683C\u5F0F\uFF1A>TE\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\uFF3B/u\uFF3D\uFF3B/X\uFF3D\n\u4E70\u4F8B1\uFF1A\n>TE:1/X\n\u5C06\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3ADOWN\n\u8F93\u51FA\uFF1A\n>DEVICE 01 CLOSED DUE TO NOOP\n\u5B9E\u4F8B2\uFF1A\n>TE:1/0\n\u8F93\u51FA\uFF1A\uFF1E\n\u8BF4\u660E\uFF1A\n\u5C06\u672C\u90E8\u95E8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3AUF\n\u6253\u7968\u673A\u7684\u51FA\u7968\u72B6\u6001\u6709\u4E24\u79CDUP\u548CDOWN\uFF0C\u6B63\u5E38\u60C5\u8BF4\u4E0B\u5E94\u4E3AUP\uFF0C\u5F53\u6253\u7968\u673A\n\u51FA\u73B0\u6545\u969C\u65F6\uFF0C\u72B6\u6001\u4F1A\u53D8\u4E3ADOWN\uFF0C\u8FD9\u65F6\u8425\u4E1A\u5458\u53EF\u4EE5\u7528\u536BE\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\n\u72B6\u6001\u53D8\u4E3AUF\uFF0C\u91CD\u65B0\u5F00\u59CB\u6253\u7968\u3002\n\u6280\u5DE7\uFF1A\n\u53EA\u6709\u5728\u9700\u8981\u6E05\u9664\u6253\u7968\u673A\u5185\u79EF\u538B\u7684\u5BA2\u7968\u65F6\uFF0C\u624D\u8981\u5148\u5C06\u72B6\u6001\u53D8\u4E3ADOWN\u3002\n\u51FA\u932F\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORHAT\nAUTHORITY\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n8\u3001\u6E05\u9664\u6253\u7968\u673A\u5185\u79EF\u7968 DQ\n>DQ\uFF1A\n\u6253\u7968\u673A\u5E8F\u53F7\n>DQ\uFF1A1\u6E05\u9664\u672C\u90E8\u95E8\u7684\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u79EF\u7968\nDQ\u529F\u80FD\u53EF\u4EE5\u6E05\u9664\u6307\u5B9A\u7684\u6253\u7968\u673A\u4E0A\u79EF\u538B\u5BA2\u7968\u3002\u5F53\u6253\u7968\u673A\u53D1\u751F\u6545\u969C\u800C\n\u5728\u4E00\u6BB5\u65F6\u95F4\u5185\u4E0D\u80FD\u5DE5\u4F5C\uFF0C\u5E76\u79EF\u538B\u4E86\u4E00\u4E9B\u5BA2\u7968\u672A\u6253\u5370\uFF0C\u5E76\u4E14\u4E0D\u518D\u9700\u8981\u8FD9\n\u4E9B\u7968\u65F6\uFF0C\u53EF\u4EE5\u4F7F\u7528\u8BE5\u6307\u4EE4\u5C06\u79EF\u538B\u7684\u5BA2\u7968\u6E05\u7A7A\u3002\n\u6280\u5DE7\uFF1A\n\u5728\u4F7F\u7528DQ\u6307\u4EE4\u4E4B\u524D\uFF0C\u5E94\u5148\u901A\u8FC7\u536B\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3ADOWN\uFF0C\u5373\nTE\uFF1A1/X\uFF0C\u5426\u5219\uFF0C\u7CFB\u7EDF\u5C06\u4E0D\u63A5\u53D7DQ\u6307\u4EE4\u7684\u8F93\u5165\u3002\n\u4E0B\u9762\u662F\u4E00\u4E2A\u5E94\u7528DQ\u548CTE\u6307\u4EE4\u7684\u4F8B\u5B50\u3002\n\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u51FA\u73B05\u5F20\u79EF\u7968\uFF0C\nDEVICE INFORMATION DISPLAY DEVICE1\nDEVICE STATUS\nDEVICE DEFINITION\nCONTROL PID:1013\nCONTROL AGENT: 984\nSTATUS: UP\nINPUT: ACTIVE\nOUTPUT: ACTIVE\nNACK\uFF1A\nTICKETS\uFF1A *5\nBOARDING PASS:0\nOFFICE: PEK099\nPID: 14051\nATTRIBUTE: TAT\nMODE: DEMAND\nTYPE:3\nCURRENCY: CNY2/USD2\nLAST TKT#\nAIRLINE TICKET NUMBER RANGE\n6091580302\nBSP\n6091580300-6091580399\n1\uFF09 TE: 1/X\n3\uFF09 TE: 1/U\n---- \u7528\u4E0BE\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3ADOW\n--\u2014-\u7528\u52A0Q\u6307\u4EE4\u6E05\u9664\u6253\u7968\u673A\u79EFQUEUE\n---- \u7528\u6B63E\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\u72B6\u6001\u6062\u590D\u4E3AUP\n\u6253\u7968\u673A\u72B6\u6001\u5C06\u6062\u590D\u6B63\u5E38\uFF0CDI\u4E2D\u7968\u53F7\u5185\u5BB9\u4E0D\u53D8\u3002\n\u6211\u4EEC\u518D\u67E5\u770B\u73B0\u5728\u7684\u6253\u7968\u673A\u7684\u72B6\u6001\uFF1A\nDI:1\nDEVICE INFORMATION DISPLAY DEVICE1\nDEVICE STATUS\nDEVICE DEFINITION\nCONTROL PID: 1013\nCONTROL AGENT:984\nSTATUS:UP\nINPUT: ACTIVE\nOUTPUT: ACTIVE\nNACK\uFF1A\nTICKETS\uFF1A*0\nBOARDING PASS:0\nOFFICE: PEK099\nPID:14051\nATTRIBUTE: TAT\nMODE: DEMAND\nTYPE:2\nCURRENCY: CNY2/USD2\nLAST TKT#\nAIRLINE\nTICKET NUBER RANGE\n6091580302\nBSP\n6091580300/6091580399\nQ\u641C\u7D22\n\u82F1\n15:31\nL$\uFF092026/12/29\n\n\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u9690\u5DBD\n1\uFF09 TE: 1/X\n3\uFF09 TE: 1/U\n\u7528TE\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\u72B6\u6001\u53D8\u4E3ADOWN\n----\u7528DQ\u6307\u4EE4\u6E05\u9664\u6253\u7968\u673A\u7684\u79EFQUEUE\n---- \u7528\u4E0B\u6307\u4EE4\u5C06\u6253\u7968\u673A\u7684\u72B6\u6001\u6062\u590D\u4E3AUP\n\u6253\u7968\u673A\u72B6\u6001\u5C06\u6062\u590D\u6B63\u5E38\uFF0CDI\u4E2D\u7968\u53F7\u5185\u5BB9\u4E0D\u53D8\u3002\n\u6211\u4EEC\u518D\u67E5\u770B\u73B0\u5728\u7684\u6253\u7968\u673A\u7684\u72B6\u6001\uFF1A\nDI:1\nDEVICE INFORMATION DISPLAY DEVICE1\nDEVICE STATUS\nDEVICE DEFINITION\nCONTROL PID:1013\nCONTROL AGENT: 984\nSTATUS: UPP\nINPUT: ACTIVE\nOUTPUT: ACTIVE\nNACK\uFF1A\nTICKETS\uFF1A*0\nBOARDING PASS:0\nOFFICE: PEK099\nPID:14051\nATTRIBUTE: TAT\nMODE: DEMLAND\nTYPE:2\nCURRENCY: CNY2/USD2\nLASTTKT#\nAIRLINE TICKET NUMIBER RANGE\n6091580302\nBSP\n6091580300/6091580399\n\u53EF\u4EE5\u770B\u5230\uFF0C\u79EF\u538B\u76845\u5F20\u7968\u5DF2\u7ECF\u88AB\u6E05\u9664\u4E86\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nAUTHORITY\nACTIVE\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n\u6253\u7968\u673A\u72B6\u6001\u5E94\u4E3ADOWN\n9\u3001 \u6062\u590D\u5E94\u7B54 AM\n\u8F93\u5165\u683C\u5F0F\uFF1A\n>A\uFF1A\u6253\u7968\u673A\u623F\u53F7\n\u5B9E\u4F8B\uFF1A>AM:1\n\u5E94\u7B54\u672C\u90E8\u95E8\u7B2C\u4E00\u53F0\u6253\u7968\u673A\n\u8F93\u51FA\uFF1A>\n\u8BF4\u660E\uFF1A\n\u5F53\u8425\u4E1A\u5458\u53D1\u51FA\u6253\u7968\u7684\u547D\u4EE4\u65F6\uFF0C\u738B\u673A\u4F1A\u5C06\u7968\u7684\u4FE1\u606F\u4F20\u9001\u5230\u6253\u7968\u673A\u4E0A\uFF0C\u540C\n\u65F6\u6253\u7968\u673A\u4E5F\u8981\u56DE\u590D\u4E00\u4E2A\u4FE1\u606F\u8868\u793A\u6536\u5230\u8BE5\u4FE1\u606F\uFF0C\u7531\u4E8E\u6253\u7968\u7684\u5185\u5BB9\u662F\u5168\u5C4F\n\u663E\u793A\uFF0C\u5BF9\u4E8E\u4F20\u8F93\u8D28\u91CF\u6709\u8F83\u9AD8\u8981\u6C42\uFF0C\u5728\u4E0D\u80FD\u5B8C\u5168\u6EE1\u8DB3\u4F20\u8F93\u8981\u6C42\u65F6\uFF0C\u6216\u4E0D\n\u80FD\u5B8C\u6574\u63A5\u53D7\u4FE1\u606F\u65F6\uFF0C\u63A7\u5236\u7EC8\u7AEF\u4E0A\u4F1A\u6536\u5230ISG\uFF0C\u544A\u4E4B\u8425\u4E1A\u5458\u6253\u7968\u673A\u4E0D\u80FD\n\u6B63\u5E38\u5E94\u7B54\uFF0CISG\u7684\u5185\u5BB9\u662F \u2018DEVICE # NACK'\uFF0C\u6B64\u65F6\uFF0CDI\u663E\u793A\nNACK\u9879\u4F1A\u51FA\u73B0\u2018X\u2019\u3002\u6B64\u65F6\u7531\u4E8E\u51FA\u73B0\u95EE\u9898\uFF0C\u6253\u7968\u673A\u4E0D\u80FD\u6B63\u5E38\u5730\u5C06\u6B63\n\u786E\u7684\u4FE1\u606F\u4EA4\u4ED8\u7ED9\u7EC8\u7AEF\uFF0C\u56E0\u6B64\u4E3B\u673A\u7CFB\u7EDF\u4F1A\u8BA4\u4E3A\u8FD9\u5F20\u7968\u6CA1\u6709\u6253\u5370\u51FA\u6765\u3002\n\u6280\u5DE7\uFF1A\n1.\u5982\u679C\u8FD9\u5F20\u7968\u6253\u5370\u51FA\u6765\u4E86\uFF0C\u4E3B\u673A\u7CFB\u7EDF\u4F1A\u8BA4\u4E3A\u6CA1\u6709\u6253\uFF0C\u56E0\u6B64\u7968\u53F7\u6CA1\u8FC7\uFF1AAW\u544A\u77E5\u4E3B\n\u673A\u5DF2\u6253\uFF0C\u4E3B\u673A\u5C06\u7968\u53F7\u8FD4\u56DE\u3002\n\u9020\u6210\u7968\u53F7\u4E0D\u4E00\u81F4\u3002\u6B64\u65F6\u5E94\u505A\u3002\nXO:1\nTO:1\n\u6253\u7968\u673A\u6B63\u5E38\u7684\u60C5\u51B5\u4E0B\uFF0C\u8BE5\u6307\u4EE4\u65E0\u6548\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\nFORIAT\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\nAUTHORITY\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\nACK\n\u6253\u7968\u673A\u7684NACK\u9879\u6B63\u5E38\n11\u3001\u9000\u51FA\u6253\u7968\u673A\u63A7\u5236 XC\n\u5F0F\uFF1A\n>XC\uFF1A\u6253\u7968\u673A\u5E8F\u53F7\n>XC\uFF1A\n1\n\u9000\u51FA\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\n>ACCEPTED\n\u8BF4\nXC\u529F\u80FD\u662F\u4E0E\u914D\u529F\u80FD\u76F8\u53CD\u4E00\u5BF9\u6307\u4EE4\uFF0C\u9000\u51FA\u63A7\u5236\u4E4B\u540E\uFF0CDI\u663E\u793A\u4E2D\nCONTROL PID\u548CCONTROL AGENT\u968F\u4E4B\u53D8\u4E3A\u7A7A\u9879\u3002\n\u6280\n\u5DE7\uFF1A\n1.\u5728\u9000\u51FA\u6253\u7968\u673A\u63A7\u5236\u4E4B\u524D\uFF0C\u9996\u5148\u5E94\u8BE5\u67E5\u770BDI\u4E2D\u6253\u7968\u673A\u7684\u72B6\u6001\n1\uFF09 \u786E\u8BA4\u5728\u6253\u7968\u673A\u4E2D\u6CA1\u6709\u7B49\u5F85\u8F93\u51FA\u7684\u6253\u5370\u5BA2\u7968\u8BF7\u6C42\uFF0C\u5373DI\u663E\u793A\u4E2D\u7684TICKETS\u9879\u4E3A0\uFF1B\n\u4E14NACK\u9879\u662F\u7A7A\u767D\u800C\u4E0D\u662F\u201CX\u2019\uFF1A\n3\uFF09 \u8F93\u5165INPUT\u72B6\u6001\u5E94\u4E3AINACTIVE\uFF0C\u5426\u5219 >XI:1\uFF1A\n4\uFF09 \u4E0D\u662F\u5728\u6D4B\u8BD5\u72B6\u6001\u4E0B.\n\u7136\u540E\u624D\u53EF\u4EE5\u9000\u51FA\u6253\u7968\u673A\u7684\u63A7\u5236\u3002\n\u7EC8\u79AE\u4E0A\u4F1A\u6708\u793A\u2018TTCKFT DRTATTFR TA TISF\u2019\n\u9580\u5722\u4E9C\u673A\u6B63\u5728\u4F53\u7530\nQ\u641C\u7D22\n\u592E\n15:31\n\n\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u9690\u5DBD\n\uFF5C\u6708\u4EFD\u548C\u661F\u671F\u82F1\u6587\u7F29\u5199\n11\u3001\u9000\u51FA\u6253\u7968\u673A\u63A7\u5236 XC\n>XC\uFF1A\u6253\u7968\u673A\u623F\u53F7\n\u9000\u51FA\u7B2C\u4E00\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\n>ACCEPTED\nXC\u529F\u80FD\u662F\u4E0E\u914D\u529F\u80FD\u76F8\u53CD\u7684\u4E00\u5BF9\u6307\u4EE4\uFF0C\u9000\u51FA\u63A7\u5236\u4E4B\u540E\uFF0CDI\u663E\u793A\u4E2D\u7684\nCONTROL PID\u548CCONTROL AGENT\u968F\u4E4B\u53D8\u4E3A\u7A7A\u9879\u3002\n\u6280\u5DE7\uFF1A\n1. \u5728\u9000\u51FA\u6253\u7968\u673A\u7684\u63A7\u5236\u4E4B\u524D\uFF0C\u9996\u5148\u5E94\u8BE5\u67E5\u770B\u53E3I\u4E2D\u6253\u7968\u673A\u7684\u72B6\u6001\n1\uFF09 \u786E\u8BA4\u5728\u6253\u7968\u673A\u4E2D\u6CA1\u6709\u7B49\u5F85\u8F93\u51FA\u7684\u6253\u5370\u5BA2\u7968\u8BF7\u6C42\uFF0C\u5373DI\u663E\u793A\u4E2D\u7684TICKETS\u9879\u4E3Ao\uFF1B\n\uFF09\u4E14NACK\u9879\u662F\u7A7A\u767D\u800C\u4E0D\u662F\u201CX\u2019\uFF1A\n3\uFF09 \u8F93\u5165INPUT\u7684\u72B6\u6001\u5E94\u4E3AINACTIVE\uFF0C\u5426\u5219 >XI:1\uFF1A\n4\uFF09 \u4E0D\u662F\u5728\u6D4B\u8BD5\u72B6\u6001\u4E0B.\n\u7136\u540E\u624D\u53EF\u4EE5\u9000\u51FA\u6253\u7968\u673A\u7684\u63A7\u5236\u3002\n\u7EC8\u7AEF\u4E0A\u4F1A\u663E\u793A\u2018TICKET PRINTER IN USE\u2019\uFF0C\u5373\u6253\u7968\u673A\u6B63\u5728\u4F7F\u7528\uFF0C\n\u672A\u9000\u51FA\u63A7\u5236\uFF0C\u5E94\u505A >XC:1\u540E\u8425\u4E1A\u5458\u624D\u53EF\u4EE5s0\u9000\u51FA\u5DE5\u4F5C\u53F7\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nACK\nINPUT\nOUTPUT\nAUTHORITY\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\nNACK\u9879\u6709\uFF0CX' \u5E94\u53BB\u6389\n\u8F93\u5165\u9879INPUT\u5E94\u4E3AINACTIVE\nTICKETS\u9879\u4E0B\u4ECD\u6709\u7968\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n\u4E00\u5408PC\u673A\u62E8\u53F7\u4E0A\u7F51\uFF0C\u5728\u4E00\u4E2A\u5C40\u57DF\u7F51\uFF08LAN\uFF09\u4E0B\u591A\u5408PC\u673A\u80FD\u5426\u540C\u65F6\u4F7F\u7528\uFF0C\u5C31\n\u8C61\u6D4F\u89C8\u5668\u901A\u8FC7\u4EE3\u7406\u670D\u52A1\u5668\uFF08Proxy\uFF09\u4E0A\u7F51\u4E00\u6837\uFF1F\n\u7B2C\u4E00\u79CD\u65B9\u6848\uFF1A\u4F7F\u7528 WinGate \u6216\u7C7B\u4F3C\u8F6F\u4EF6\n1\u3001\u91C7\u7528 WinGate3.02 \u8FDB\u884C\u4E86\u6D4B\u8BD5\uFF0C\u4F7F\u7528 GateKeeper\u5728\u670D\u52A1\u4E2D\u6DFB\u52A0\u201CTCP MAPPING Service\u201D\u3002\u5982\u56FE\uFF1A\nDGatoleper - conected to WinGate on 1ocahost\n\u25A0\u53E3\u56F3\nEile Yiex Qptions Help\nGo OnEne Go OffLine\nSave\nContro1\nActivity\nHistory\nC2 Activity\nAPott\n\u65E5\u54C1 IXyi\nTo FTP Proxy sery\n& Adninistrator \uFF08Authenticete\nO Logfile Server\nStart\nD rinGate Login: Delete servi\nG POP3 Froxy ser\nStop\n\xA9 Redudio Prox\nBew service \u25B6\n\u2463 SOCKS Froxy s\nDelete\n\u2465 Telnet Proxy se\nProperties\nO VDOLive Proxy Feiver\n7000\nB Www Proxy server\n80\nBo Syetermn\uFF09 @ Servicesl& Users\nFor Keip, press BI\nTCP Mapping Service\nUDE Hepping Service\nYTY Proxy Service\nFOP3 Proxy Service\nFTP Proxy Service\nBealAudio Proxy Service\nVDOLive Proxy Service\nSOCKS Service\nTelnet Prozy Service\nXDHA Proxy Service\nDrt Fo roP Hopine Serwice properties\n\u56F3\u56DE\u533A\n\uFF3BGeneraL\uFF3DBindings |Inter faces \uFF5CMappings\uFF5CSessioM\u30C9\n5o FT\nService\nMATIP\nDescripti\nHATIP Mapping service\nCornections to service\nF Accept connections on |350\nPC\nRe\nSC\n-Default Mapping\nF Enable defauit mappin\nServer \uFF08202.106.139.19\nVC\nOw\n&o Sys\nFor Help.\nOK\n3\u3001\u5C06\u5C40\u57DF\u7F51\u4E2D\u5176\u4ED6 PC\u4E2D eTerm\u4E2D\u8FDE\u63A5\u670D\u52A1\u5668\u5730\u5740\u8BBE\u4E3A\u8FD9\u53F0\u8FD0\u884C WinGate \u591F PC\u673A\u7684 IP\u5730\u5740\u3002\n4\u3001\u53E6\u5916\uFF0CWinGate\u4E2D Timeout \u65F6\u95F4\u9ED8\u8BA4\u503C\u4E3A 60\u79D2\uFF0C\u4E5F\u5C31\u662F\u8BF4\u5982\u679C\u4E0D\u505A\u8F93\u5165\u548C\u8F93\u51FA\uFF0C\u4E00\u5206\u949F\u4E4B\u540E\u5C31\u4F1A\u81EA\u52A8\u65AD\u5F00\u8FDE\n\u63A5\u3002\u56E0\u6B64\u5EFA\u8BAE\u628A\u6B64\u503C\u8C03\u5927\u4E00\u4E9B\uFF0C\u5982 30 \u5206\u949F\uFF0C\u89C1\u56FE\uFF1A\nPGst\nFo TCP Mapping service properties\nQ\u641C\u7D22\n15:32\n\u96F2\u4E2D\uFF09 2026/12/29\n\n\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u9690\u5DBD\n\u7D20\u5F15\uFF08N\uFF09\nX\u77F3\u624D\u53EF\u4EE5\u8FD4\u51FA\u6253\u666F\u673A\u7684\u63A7\u523A\u3002\n\u7EC8\u7AEF\u4E0A\u4F1A\u663E\u793A\u2018TICKET PRINTER IN USE\u2019\uFF0C\u5373\u6253\u7968\u673A\u6B63\u5728\u4F7F\u7528\uFF0C\n\u672A\u9000\u51FA\u63A7\u5236\uFF0C\u5E94\u505A >XC:1\u540E\u8425\u4E1A\u5458\u624D\u53EF\u4EE5s0\u9000\u51FA\u5DE5\u4F5C\u53F7\u3002\n\u51FA\u9519\u4FE1\u606F\u63D0\u793A\uFF1A\nDEVICE\nFORMAT\nACK\nINPUT\nOUTPUT\nAUTHORITY\n\u6253\u7968\u673A\u7684\u6807\u5FD7\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u7684\u683C\u5F0F\u4E0D\u6B63\u786E\nNACK\u9876\u6709\uFF0CX \u5E94\u53BB\u6389\n\u8F93\u5165\u9879INPUT\u5E94\u4E3AINACTIVE\nTICKETS\u9879\u4E0B\u4ECD\u6709\u7968\n\u6743\u9650\uFF0C\u5373\u8BE5\u7EC8\u7AEF\u4E0D\u662F\u8FD9\u53F0\u6253\u7968\u673A\u7684\u63A7\u5236\u7EC8\u7AEF\n\u4E00\u53F0PC\u673A\u62E8\u53F7\u4E0A\u7F51\uFF0C\u5728\u4E00\u4E2A\u5C40\u57DF\u7F51\uFF08LAN\uFF09\u4E0B\u7684\u591A\u53F0PC\u673A\u80FD\u5426\u540C\u65F6\u4F7F\u7528\uFF0C\u5C31\n\u8C61\u6D4F\u89C8\u5668\u901A\u8FC7\u4EE3\u7406\u670D\u52A1\u5668\uFF08Proxy\uFF09\u4E0A\u7F51\u4E00\u6837\uFF1F\n\u7B2C\u4E00\u79CD\u65B9\u6848\uFF1A\u4F7F\u7528 WinGate\u6216\u7C7B\u4F3C\u8F6F\u4EF6\n1\u3001\u91C7\u7528 winGate3.02 \u8FDB\u884C\u4E86\u6D4B\u8BD5\uFF0C\u4F7F\u7528 GateKeeper\u5728\u670D\u52A1\u4E2D\u6DFB\u52A0\u201CTCP MAPPING Service\u201D\u3002\u5982\u56FE\uFF1A\nPGateleeper - sonnected to KinGate on localhost\n\u4E00\u53E3\u56F3\nEile Yier Qptions Help\n\u25A0\n\u56FE\nControl\nAetivity\nHistory\n\u300A Activity\nA Pot\n\u65E5\u54C1 Iy\nTo FTP Proxy se\n\u53CA Adninistrator \uFF08Authenticate\nD Logfile Server\nStart\nD rinGate Login: Delete servi\n\xA9 POP3 Prony ser\nStop\n\xA9 RedAudio Prox\n\xAE SOCKS Froxy s\nDelete\nG Tehet Proxy se\nProperties\n\u2460 VDOLive Proxy Seiver\n7000\n\u2465 Www.Proxy server\n80\n8o Syteny $ Services & Users\nFor Kelp, press FI\nKer service \u25B6 TCP Mapping Service\nUDP Happine Service\nYRY Proxy Service\nFOF3 Proxy Service\nFTP Proxy Service\nRealAudio Froxy Service\nVDOLive Proxy Service\nSOCKS Service\nTelnet Proxy Service\nXDEA Proxy Service\n\u56F3\u56DE\u533A\nFa TCP Mappine service propertier\uFF3D\n\uFF3BGenerd/ Bindines | Int orfaces \uFF5C Mappings |Sezzio/E\nService\nMATIP\nDescripti\nIHATIP Mappine service\n-Cornections to service\nOLo\n\u30DE Accept connections on |350\nOPC\nO Re\nnticate\ne servil\nDefeult Mappine\nF Enable defauit mappint\nServer \uFF08202.106.139.19\n\u3086Te\nOVD\nOw\non\n&0 Sys\nFor Help.\n3\u3001\u5C06\u5C40\u57DF\u7F51\u4E2D\u7684\u5176\u4ED6 PC\u4E2D eTerm \u4E2D\u8FDE\u63A5\u670D\u52A1\u5668\u5730\u5740\u8BBE\u4E3A\u8FD9\u53F0\u8FD0\u884C WinGate\u591F PC\u673A\u7684 IP\u5730\u5740\u3002\n4\u3001\u53E6\u5916\uFF0CWinGate\u4E2D Timeout \u65F6\u95F4\u9ED8\u8BA4\u503C\u4E3A 60\u79D2\uFF0C\u4E5F\u5C31\u662F\u8BF4\u5982\u679C\u4E0D\u505A\u8F93\u5165\u548C\u8F93\u51FA\uFF0C\u4E00\u5206\u949F\u4E4B\u540E\u5C31\u4F1A\u81EA\u52A8\u65AD\u5F00\u8FDE\n\u63A5\u3002\u56E0\u6B64\u5EFA\u8BAE\u628A\u6B64\u503C\u8C03\u5927\u4E00\u4E9B\uFF0C\u5982 30 \u5206\u949F\uFF0C\u89C1\u56FE\uFF1A\nKo TCP Moppine serVi Ca\n\u56F3\u56DE\u51F6\nBindings |Interfaces\uFF5CMappings \uFF3BSessionsPolicE\n-Timeouts\nM Sessions time out \uFF5C1800seconds of\n\u8272PC\nD Re\n\uFF09SC\nVC\now\nGO Sys\nQ\u641C\u7D22\n15:32\n\u96EA\u2192\uFF09 2026/12/29",
  "english": "\u8A8D eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u4E2A\n\u9690\u5DBD\n\u7D20\u5F15\uFF08N\uFF09\n\uFF1F\uFF3D \u5404\u7C7B\u6253\u7968\u673A\u5B89\u88C5\u8C03\u8BD5\n\uFF1F\uFF3D \u5404\u7C7B\u673A\u578B\u5EA7\u4F4D\u56FE\n\u9009\u9879\u24EA\uFF09\nCRS\u7CFB\u7D71\u6307\u4EE4\u82F1\u6587\u5168\u79F0\nAI\nAGENT IN\nAM\nACKNOWLEDGE\nA0\nAEGNT OUT\nAY\nDISPLAY &TAILABILITY\nCS\nREARRANGE SEGMENT CONTINUITY\nCT\nCONTACT ELEMENT\nDI\nDEVICE INFORMATION DISPLAY\nDQ\nDUP DEVICE QUEUE\nDS\nDISPLAY DATE SCHEDULE\nDSG\nDISPLAY SEGHENT INFORMATION DISPLAY\nDZ\nREQUEST DEMAND TICKET\nEC\nESTABLISH CONTROL\nEI\nENDORSENENTS INFORMATION\nES\nENTER NEWILY CREATED SEGHENT INTO AN EXISTING PNR\nFC\nFF\nFN\nFP\nFY\nGI\nGN\nIG\nFARE CALCULATION\nFLIGHT INFORMATION\nFARE\nFORM OF PAYMENT\nDISPLAY FIRST AVAILABILITY\nGENERAL INFORMATION\nCROUP NATE ELEMENT AND GROUP ELEMENT\nIGNORE\nMUL TISELECTION PASSENGER LIST\nNIA\nNANE ELEMENT\nOP\nOPTION ELEMENT\nOSI\nOTHER SERVICE INFORMATION\nPB\nPAGE BACK\nPF\nPAGE FIRST\nPG\nCURRENT PAGE\nPL\nPAGE LAST\nPN\nPAGE NEXT\nQB\nQUEUE BACK\nQD\nQUEUE DELAY\nQE\nQUEUE ENTER\nQN\nQUEUE NEXT\nQR\nQUEUE REPEAT\nQS\nQUEUE START\nQT\nQUEUE TOTAL\nRAK\nREMARK ELEMENT\nRT\nRETRIEVAL OF PNR\nSI\nSIGN IN\nSK\nDISPLAY SCHEDULE TIMETABLE\nSN\nOPEN SEGMENT CREATION\nSo\nSIGN OUT\nSP\nSPLIT\nSS\nACTIONABLE SEGMENT CREATION\nSSR SPECIAL SERVICE REQUIREMENT\nTC\nTOUR CODE\nTE\nTICKETING MODE/STATUS\nTI\nSTART TICKETING INPUT\nTN\nENTER START/END TICKET NUMBERS\nTO\nSTART TICKETING OUTPUT\nTSL TICKETING SUAIARY REPORT\nXE\nCANCEL PNR ELENENT\nTT\nVOID TICKET NURBER\nXC\nRELEASE CONIROL\nXI\nSTOP TICKETING INPUT\nXN\nSUPPLENENTARY NANE\nX0\nSTOP TICKETING OUTPUT\nQ\u641C\u7D22\nK\nG\n^\u2022\u2022\u82F1\n15:32\nG4\uFF09 2026/12/29",
  "errors": "\u2022 172.29.122.102\n\u7684 eTerm\u81EA\u52A9\u57F9\u8BAD\uFF080.4\u7248\uFF09\n\u9690\u5DBD\n\u7D20\u5F15\uFF08N\uFF09\nE \u56FD\u5185\u5E38\u7528\u57CE\u5E02\u673A\u573A\u4E09\u5B57\u4EE3\u7801\n\uFF1F\uFF3D \u5404\u7C7B\u673A\u578B\u5EA7\u4F4D\u56FE\n\uFF1F\uFF3D \u8054\u7CFB\u6211\u4EEC\nACTION\n\u884C\u52A8\u4EE3\u7801\u4E0D\u6B63\u786E\nAIRLINE\n\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u4E0D\u6B63\u786E\nAMOUNT\n\u6570\u91CF\uFF0C\u901A\u5E38\u6307PC\u3001F\u4E2D\u9493\u7968\u4EF7\u8F93\u5165\u4E0D\u6B63\u786E\nAUTHORITY\n\u6743\u9650\nCASH COLLECTION \uFF08SCNY222.37\uFF09 LOST\nFN\u4E2D\u7F3A\u5C11SCMY\u9879\nCHECK CONTINUTTY\nCOMMISSION \uFF08C2.22\uFF09 LOST\n\u68C0\u67E5\u822A\u6BB5\u8FDE\u7EED\u6027\uFF0C\u4F7F\u7528O\uFF0C\u6216\u589E\u52A0\u5730\u9762\u8FD0\u8F93\u822A\u6BB5\nFN\u4E2D\u7F3A\u5C11\u4EE3\u7406\u8D39\u7387\u9879\nCONTACT ELEMENT MISSING\n\u7F3A\u5C11\u8054\u7CFB\u7EC4\uFF0C\u5C06\u65C5\u5BA2\u9493\u8054\u7CFB\u7535\u8BDD\u8F93\u5165\u5230PNR\u4E2D\n\u8D27\u5E01\u4EE3\u7801\u4E0D\u6B63\u786E\n\u8F93\u5165\u65E5\u671F\u4E0D\u6B63\u786E\u3002\n\u6253\u7968\u673A\u5E8F\u53F7\u4E0D\u6B63\u786E\nPMR\u4E2D\u67D0\u9876\u91CD\u590D\uFF0C\u6216\u7F3A\u5C11\u65C5\u5BA2\u6807\u8BC6\n\u5E8F\u53F7\u4E0D\u6B63\u786E\n\u822A\u73ED\u53F7\u4E0D\u6B63\u786E\n\u8F93\u5165\u683C\u5F0F\u4E0D\u6B63\u786E\n\u4E0D\u548C\u6CD5\n\u68C0\u67E5\u6253\u7968\u673A\u5404\u9879\u72B6\u6001\n\u7F3A\u5C11\u5A74\u513F\u6807\u8BC6\n\u6253\u7968\u673A\u8F93\u5165\u72B6\u6001\n\u5B58\u5728\u975E\u6CD5\u5B57\u7B26\uFF0C\u6216\u7EC8\u7AEF\u53C2\u6570\u8BBE\u7F6E\u6709\u8BEF\nITINERARY DOES NOT MATCH FC\nPC\u4E0EPMR\u4E2D\u9493\u822A\u7A0B\u4E0D\u7B26\nMANUAL\n\u624B\u5DE5\u51FA\u7968\nMAX TINE FOR EOT - IGNORE PNR AND RESTART\n\u5EFA\u7ACB\u4E86\u822A\u6BB5\u7D44\uFF0C\u4F46\u672A\u5C01\u53E3\u65F6\u95F4\u8D85\u8FC75\u5206\u949F\uFF0C\u8FD9\u65F6\u7CFB\u7EDF\u5185\u90E8\u5DF2\u7ECF\u505A\u4E86IG\uFF0C\u5C06\u5EA7\u4F4D\u8FD8\u539F\uFF0C\u8425\u4E1A\u5458\u5E94\u505AIG\uFF0C\u5E76\u91CD\u65B0\u5EFA\u7ACBPMR\nNAME LENGTH\nNAMES\nNO DISPLAY\nNO NANE CHANGE FOR MU/Y\n\u59D3\u540D\u8D85\u957F\u6216\u59D3\u6C0F\u5C11\u4E8E\u4E24\u4E2A\u5B57\u7B26\nPMR\u4E2D\u7F3A\u5C11\u59D3\u540D\u9879\n\u6CA1\u6709\u663E\u793A\n\u67D0\u822A\u7A7A\u516C\u53F8\u4E0D\u5141\u8BB8\u4FEE\u6539\u59D3\u540D\nNO QUEUE\nOFFICE\nOUTPUT\nPEND ING\n\u8BF4\u660E\u8BE5\u90E8\u95E8\u6B64\u7C7B\u4FE1\u7A0D\u4E0D\u5B58\u5728\n\u90E8\u95E8\u4EE3\u53F7\u4E0D\u6B63\u786E\n\u6253\u7968\u673A\u8238\u8F93\u51FA\u72B6\u6001\n\u8868\u793A\u6709\u672A\u5B8C\u6210\u65C5\u5BA2\u8BA2\u5EA7PMR\uFF0C\u5728\u9000\u53F7\u524D\u5FC5\u987B\u5B8C\u6210\n\u6216\u653E\u5F03\u5B83\u3002\nPLEASE SICN IN FIRST\n\u8BF7\u5148\u8F93\u5165\u5DE5\u4F5C\u53F7\uFF0C\u518D\u8FDB\u884C\u67E5\u8BE2\nPLS INPUT FULL TICKET NURBER\n\u8F93\u5165\u5B8C\u6574\u7968\u53F7\uFF0C\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u53CA\u5341\u4F4D\u7968\u53F7\nPLS NR1X0Y00X/700000x\nPNR TKTD\nPROFILE PENDING\nPROT SET\nPSGR ID\nQ TYPE\nQ EAPTY\n\u59D3\u540D\u4E2D\u5E94\u52A0\u659C\u7EBF\uFF08/\uFF09\uFF0C\u6216\u659C\u7EBF\u6570\u91CF\u4E0D\u6B63\u786E\n\u8BE5\u8BB0\u5F55\u5DF2\u51FA\u8FC7\u7968\uFF0C\u53D6\u6D88PNR\u4E2D\u7968\u53F7\u9876\n\u8868\u793A\u672A\u5904\u7406\u5B8C\u5E38\u65C5\u5BA2\u8BA2\u5EA7\uFF0CPSS\uFF1AALI\u5904\u7406\n\u5DE5\u4F5C\u53F7\u5BC6\u7801\u8F93\u5165\u9519\u8BEF\n\u65C5\u5BA2\u6807\u8BC6\u4E0D\u6B63\u786E\n\u6240\u8981\u53D1\u9001\u5230\u5411\u4FE1\u7A0D\u79CD\u7C7B\u5728\u76EE\u90E8\u95E8\u4E2D\u6CA1\u6709\u5B9A\u4E49\n\u4FE1\u7A0D\u4E2D\u6B64\u7C7B\u4FE1\u7BB1\u4E3A\u7A7A\uFF0C\u5DF2\u5904\u7406\u5B8C\u6210\uFF0C\u6CA1\u6709\u9700\u8981\n\u5904\u7406\u5185\u5BB9\nQUE PENDING\nRL\nSCH NBR\nSEATS\n\u8868\u793A\u672A\u5904\u7406\u5B8C\u4FE1\u7740\u4E2D\u7684QUEUE\uFF0CQDE\u6216QNE\n\u8BB0\u5F55\u7F16\u53F7\u4E0D\u5B58\u5728\n\u822A\u7EBF\u5E8F\u53F7\u4E0D\u7B26\n\u8BA2\u5EA7\u6570\u4E0EPMR\u4E2D\u59D3\u540D\u6570\u4E0D\u4E00\u81F4\uFF0C\u53EFRT\u68C0\u67E5\u5F53\u524D\n\u767DPNR\nSEGMENT\n\u822A\u6BB5\nSIMUL TANEOUS MODIFICATTON-REENTER MODIFICATTON\n\u7C7B\u4F3C\u7684\u4FEE\u6539\uFF0CIG\uFF0C\u5E76\u91CD\u65B0\u8F93\u5165\u5F53\u524D\u4FEE\u6539\nSTOCK\n\u7968\u53F7\u4E0D\u6B63\u786E\nTICKET PRINTER IN UISE\n\u8868\u793A\u672A\u9000\u51FA\u6253\u7968\u673A\u7D04\u63A7\u5236\uFF0C\u9000\u51FA\u540E\u5373\u53EF\nTICKET STATUS ELEMENT MISSING\n\u7F3A\u5C11\u7968\u53F7\u7EC4\nTINE\n\u8F93\u5165\u65F6\u95F4\u4E0D\u6B63\u786E\nUNABLE\nUISER CRP\nWORKING Q\n\u5DE5\u4F5C\u53F7\u7EA7\u522B\u8F93\u5165\u9519\u8BEF\n\u8868\u793A\u8425\u4E1A\u5458\u6B63\u5728\u5BF9\u67D0\u4E00\u79CD\u4FE1\u7BB1\u8FDB\u884C\u5904\u7406\uFF0C\u672A\u5904\u7406\u5B8C\u65F6\uFF0C\u4E0D\u80FD\u518D\u5904\u7406\u53E6\u5916\u4E00\u79CDQ\u3002\u8FD9\u65F6\u82E5\u8981\u7ED3\u675F\u539F\u6765\u9493\u5904\u7406\uFF0C\u53EF\u4EE5\u505AQDE\u6216\nQNE\uFF0C\u7136\u540E\u518DQS\uFF1Axx\u3002\nQ \u641C\u7D22\nK\n15:32"
};

// src/client/SelfHelp.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var TOPICS = [
  {
    id: "login",
    title: "\u767B\u5F55",
    rows: [
      { label: "\u8FDB\u5165\u7CFB\u7EDF", code: "$$OPEN TIPC3" },
      { label: "\u8F93\u5165\u5DE5\u4F5C\u53F7", code: "SI: \u5DE5\u4F5C\u53F7/\u5BC6\u7801" },
      { label: "\u67E5\u770BPID\u72B6\u6001", code: "DA" },
      { label: "\u9000\u51FA\u7CFB\u7EDF", code: "SO" },
      { label: "\u4FEE\u6539\u5BC6\u7801", code: "AN: \u65E7\u5BC6\u7801/\u65B0\u5BC6\u7801" },
      { label: "\u968F\u65F6\u67E5\u770BSIGN-IN\u4FE1\u606F", code: "SIIF:" },
      { label: "\u6307\u4EE4\u4F7F\u7528\u5E2E\u52A9", code: "HELP: \u6307\u4EE4" },
      { label: "\u5C4F\u5E55\u5411\u4E0A\u4E00\u9875", code: "PB" },
      { label: "\u5C4F\u5E55\u5411\u4E0B\u4E00\u9875", code: "PN" },
      { label: "\u6E05\u5C4F\u6307\u4EE4", code: "CP" },
      { label: "\u91CD\u590D\u663E\u793A\u5F53\u524D\u9875", code: "PG" },
      { label: "\u4E00\u5C4F\u663E\u793A\u6240\u6709\u5185\u5BB9", code: "PNI" }
    ]
  },
  {
    id: "domestic",
    title: "\u56FD\u5185\u5E38\u7528\u57CE\u5E02\u673A\u573A\u4E09\u5B57\u4EE3\u7801",
    pairs: [
      ["\u5317\u4EAC\u9996\u90FD", "PEK"],
      ["\u5317\u4EAC\u5927\u5174", "PKX"],
      ["\u4E0A\u6D77\u8679\u6865", "SHA"],
      ["\u4E0A\u6D77\u6D66\u4E1C", "PVG"],
      ["\u5E7F\u5DDE\u767D\u4E91", "CAN"],
      ["\u6DF1\u5733\u5B9D\u5B89", "SZX"],
      ["\u6210\u90FD\u53CC\u6D41", "CTU"],
      ["\u6210\u90FD\u5929\u5E9C", "TFU"],
      ["\u91CD\u5E86\u6C5F\u5317", "CKG"],
      ["\u897F\u5B89\u54B8\u9633", "XIY"],
      ["\u676D\u5DDE\u8427\u5C71", "HGH"],
      ["\u5357\u4EAC\u7984\u53E3", "NKG"],
      ["\u6B66\u6C49\u5929\u6CB3", "WUH"],
      ["\u6606\u660E\u957F\u6C34", "KMG"],
      ["\u53A6\u95E8\u9AD8\u5D0E", "XMN"],
      ["\u9752\u5C9B\u80F6\u4E1C", "TAO"],
      ["\u5927\u8FDE\u5468\u6C34\u5B50", "DLC"],
      ["\u4E09\u4E9A\u51E4\u51F0", "SYX"],
      ["\u6D77\u53E3\u7F8E\u5170", "HAK"],
      ["\u5929\u6D25\u6EE8\u6D77", "TSN"]
    ]
  },
  {
    id: "world",
    title: "\u4E16\u754C\u4E3B\u8981\u57CE\u5E02\u673A\u573A\u4EE3\u7801\u8868",
    pairs: [
      ["\u9999\u6E2F", "HKG"],
      ["\u4E1C\u4EAC\u6210\u7530", "NRT"],
      ["\u4E1C\u4EAC\u7FBD\u7530", "HND"],
      ["\u9996\u5C14\u4EC1\u5DDD", "ICN"],
      ["\u65B0\u52A0\u5761\u6A1F\u5B9C", "SIN"],
      ["\u66FC\u8C37\u7D20\u4E07\u90A3\u666E", "BKK"],
      ["\u5409\u9686\u5761", "KUL"],
      ["\u4F26\u6566\u5E0C\u601D\u7F57", "LHR"],
      ["\u5DF4\u9ECE\u6234\u9AD8\u4E50", "CDG"],
      ["\u6CD5\u5170\u514B\u798F", "FRA"],
      ["\u963F\u59C6\u65AF\u7279\u4E39", "AMS"],
      ["\u6D1B\u6749\u77F6", "LAX"],
      ["\u7EBD\u7EA6\u80AF\u5C3C\u8FEA", "JFK"],
      ["\u6089\u5C3C", "SYD"],
      ["\u58A8\u5C14\u672C", "MEL"],
      ["\u8FEA\u62DC", "DXB"],
      ["\u591A\u54C8", "DOH"],
      ["\u65E7\u91D1\u5C71", "SFO"],
      ["\u6E29\u54E5\u534E", "YVR"],
      ["\u83AB\u65AF\u79D1", "SVO"]
    ]
  },
  {
    id: "airlines",
    title: "\u90E8\u5206\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u8868",
    pairs: [
      ["\u4E2D\u56FD\u56FD\u9645\u822A\u7A7A", "CA"],
      ["\u4E2D\u56FD\u4E1C\u65B9\u822A\u7A7A", "MU"],
      ["\u4E2D\u56FD\u5357\u65B9\u822A\u7A7A", "CZ"],
      ["\u6D77\u5357\u822A\u7A7A", "HU"],
      ["\u5409\u7965\u822A\u7A7A", "HO"],
      ["\u6625\u79CB\u822A\u7A7A", "9C"],
      ["\u6DF1\u5733\u822A\u7A7A", "ZH"],
      ["\u56DB\u5DDD\u822A\u7A7A", "3U"],
      ["\u53A6\u95E8\u822A\u7A7A", "MF"],
      ["\u5C71\u4E1C\u822A\u7A7A", "SC"],
      ["\u4E0A\u6D77\u822A\u7A7A", "FM"],
      ["\u4E2D\u56FD\u8054\u5408\u822A\u7A7A", "KN"],
      ["\u5929\u6D25\u822A\u7A7A", "GS"],
      ["\u9996\u90FD\u822A\u7A7A", "JD"]
    ]
  },
  {
    id: "address",
    title: "\u90E8\u5206\u822A\u7A7A\u516C\u53F8\u5730\u5740\u7535\u8BDD\u67E5\u8BE2\u8868",
    paragraphs: [
      "\u822A\u7A7A\u516C\u53F8\u603B\u90E8\u5730\u5740\u4E0E\u5BA2\u670D\u7535\u8BDD\u4F1A\u968F\u4E1A\u52A1\u8C03\u6574\u800C\u53D8\u5316\uFF0C\u8BF7\u4EE5\u5404\u822A\u7A7A\u516C\u53F8\u5B98\u7F51\u6216\u822A\u4FE1\u8FD0\u4EF7\u7CFB\u7EDF\u516C\u5E03\u7684\u4FE1\u606F\u4E3A\u51C6\u3002",
      "\u672C\u9875\u4EC5\u63D0\u4F9B\u5E38\u89C1\u822A\u53F8\u603B\u90E8\u6240\u5728\u57CE\u5E02\uFF0C\u4FBF\u4E8E\u4E1A\u52A1\u8BC6\u522B\uFF1A\u4E2D\u56FD\u56FD\u9645\u822A\u7A7A\uFF08\u5317\u4EAC\uFF09\u3001\u4E2D\u56FD\u4E1C\u65B9\u822A\u7A7A\uFF08\u4E0A\u6D77\uFF09\u3001\u4E2D\u56FD\u5357\u65B9\u822A\u7A7A\uFF08\u5E7F\u5DDE\uFF09\u3001\u6D77\u5357\u822A\u7A7A\uFF08\u6D77\u53E3/\u5317\u4EAC\uFF09\u3001\u5409\u7965\u822A\u7A7A\uFF08\u4E0A\u6D77\uFF09\u3001\u6625\u79CB\u822A\u7A7A\uFF08\u4E0A\u6D77\uFF09\u3001\u6DF1\u5733\u822A\u7A7A\uFF08\u6DF1\u5733\uFF09\u3001\u56DB\u5DDD\u822A\u7A7A\uFF08\u6210\u90FD\uFF09\u3002"
    ]
  },
  {
    id: "calendar",
    title: "\u6708\u4EFD\u548C\u661F\u671F\u82F1\u6587\u7F29\u5199",
    paragraphs: [
      "ETERM \u65E5\u671F\u683C\u5F0F\u4E3A\u300C\u65E5 + \u4E09\u4F4D\u82F1\u6587\u6708\u4EFD\u7F29\u5199\u300D\uFF0C\u4F8B\u5982 27DEC\u300101JAN\u300115AUG\u3002"
    ],
    pairs: [
      ["\u4E00\u6708", "JAN"],
      ["\u4E8C\u6708", "FEB"],
      ["\u4E09\u6708", "MAR"],
      ["\u56DB\u6708", "APR"],
      ["\u4E94\u6708", "MAY"],
      ["\u516D\u6708", "JUN"],
      ["\u4E03\u6708", "JUL"],
      ["\u516B\u6708", "AUG"],
      ["\u4E5D\u6708", "SEP"],
      ["\u5341\u6708", "OCT"],
      ["\u5341\u4E00\u6708", "NOV"],
      ["\u5341\u4E8C\u6708", "DEC"],
      ["\u661F\u671F\u4E00", "MON"],
      ["\u661F\u671F\u4E8C", "TUE"],
      ["\u661F\u671F\u4E09", "WED"],
      ["\u661F\u671F\u56DB", "THU"],
      ["\u661F\u671F\u4E94", "FRI"],
      ["\u661F\u671F\u516D", "SAT"],
      ["\u661F\u671F\u65E5", "SUN"]
    ]
  },
  {
    id: "structure",
    title: "\u6307\u4EE4\u5173\u7CFB\u7ED3\u6784",
    paragraphs: [
      "\u8BA2\u5EA7\u7CFB\u7EDF\uFF08RES\uFF09\uFF1A\u67E5\u8BE2\u822A\u73ED\uFF08AV / FV / SK\uFF09\u2192 \u5EFA\u7ACB\u6216\u663E\u793A\u822A\u6BB5\uFF08SS / SD\uFF09\u2192 \u8F93\u5165\u65C5\u5BA2\u59D3\u540D\uFF08NM\uFF09\u2192 \u8054\u7CFB\u7EC4\uFF08CT\uFF09\u4E0E\u51FA\u7968\u65F6\u9650\uFF08TK\uFF09\u2192 \u7279\u6B8A\u670D\u52A1\uFF08SSR / OSI\uFF09\u2192 \u63D0\u53D6\u6838\u5BF9\uFF08RT\uFF09\u2192 \u5C01\u53E3\u751F\u6548\uFF08@ / ETDZ\uFF09\u3002",
      "\u79BB\u6E2F\u7CFB\u7EDF\uFF08DCS\uFF09\uFF1A\u521D\u59CB\u5316\u822A\u73ED\uFF08IF\uFF09\u2192 \u663E\u793A\u4E0E\u63A5\u6536\u65C5\u5BA2\uFF08PD / PA\uFF09\u2192 \u5173\u95ED\u822A\u73ED\uFF08CI / CCL / CC\uFF09\u2192 \u914D\u8F7D\u4E0E\u53D1\u62A5\uFF08LFSD / LLSP \u7B49\uFF09\u3002",
      "\u8BA2\u5EA7\u4E0E\u79BB\u6E2F\u662F\u4E24\u5957\u72EC\u7ACB\u4E3B\u673A\u4E0E\u6307\u4EE4\u4F53\u7CFB\uFF1B\u6D77\u5916\u79BB\u6E2F\uFF08Angel Lite IP\uFF09\u4E3A\u56FE\u5F62\u5316\u524D\u7AEF\uFF0C\u4E1A\u52A1\u4ECD\u7531\u79BB\u6E2F\u4E3B\u673A\u5904\u7406\u3002"
    ]
  },
  {
    id: "stuck",
    title: "\u79EF\u538B\u5BA2\u7968\u7684\u5904\u7406",
    paragraphs: [
      "\u79EF\u538B\u5BA2\u7968\u901A\u5E38\u51FA\u73B0\u5728\u822A\u4FE1\u4E3B\u673A\u4E0E\u822A\u7A7A\u516C\u53F8\u7CFB\u7EDF\u6570\u636E\u4E0D\u540C\u6B65\u65F6\u3002\u5904\u7406\u524D\u5148\u63D0\u53D6\u8BA2\u5EA7\u8BB0\u5F55\u4E0E\u7968\u9762\u4FE1\u606F\uFF0C\u786E\u8BA4\u7968\u53F7\u3001\u822A\u73ED\u3001\u65E5\u671F\u53CA\u72B6\u6001\u3002",
      "\u5E38\u7528\u6307\u4EE4\uFF1ART:\u8BB0\u5F55\u7F16\u53F7 \u63D0\u53D6 PNR\uFF1BDETR:TN/\u7968\u53F7 \u63D0\u53D6\u5BA2\u7968\uFF1BDETN:TN/\u7968\u53F7 \u663E\u793A\u7968\u9762\uFF1BTKTL:\u8BB0\u5F55/\u65E5\u671F \u67E5\u770B\u51FA\u7968\u65F6\u9650\u3002",
      "\u6D89\u53CA\u9000\u7968\u3001\u6539\u671F\u6216\u91CD\u65B0\u51FA\u7968\u524D\uFF0C\u8BF7\u6309\u822A\u7A7A\u516C\u53F8\u4E1A\u52A1\u89C4\u5B9A\u6838\u5B9E\u5BA2\u7968\u72B6\u6001\uFF0C\u5E76\u7559\u5B58\u64CD\u4F5C\u8BB0\u5F55\u3002"
    ]
  },
  {
    id: "refund",
    title: "\u81EA\u52A8\u9000\u7968\u529F\u80FD\u7B80\u660E\u624B\u518C",
    paragraphs: [
      "\u81EA\u52A8\u9000\u7968\u5C5E\u4E8E\u4F1A\u6539\u53D8\u5BA2\u7968\u72B6\u6001\u7684\u9AD8\u98CE\u9669\u64CD\u4F5C\uFF0C\u5728\u7EBF\u6A21\u5F0F\u4E0B\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF0C\u5E76\u5728\u8F93\u5165\u65F6\u4E8C\u6B21\u786E\u8BA4\u3002",
      "\u57FA\u672C\u6D41\u7A0B\uFF1A\u63D0\u53D6 PNR \u4E0E\u5BA2\u7968\uFF08RT / DETR\uFF09\u2192 \u6838\u5BF9\u65C5\u5BA2\u3001\u822A\u73ED\u3001\u7968\u53F7\u3001\u7968\u4EF7\u4E0E\u7A0E\u8D39 \u2192 \u6267\u884C\u9000\u7968\u6307\u4EE4\uFF08TRFD:\u7968\u53F7/\u539F\u56E0\uFF09\u2192 \u9000\u6B3E\u5904\u7406\uFF08RFND:\u8BB0\u5F55/\u91D1\u989D\uFF09\u2192 \u6838\u5BF9\u8FD4\u56DE\u5E76\u7559\u5B58\u5BA1\u8BA1\u8BB0\u5F55\u3002",
      "\u793A\u4F8B\uFF1ADETR:TN/999-1234567890\uFF1BTRFD:999-1234567890/REFUND\uFF1BRFND:H3K2LM/CNY1000\u3002"
    ]
  },
  {
    id: "printer",
    title: "\u5404\u7C7B\u6253\u5370\u673A\u5B89\u88C5\u8C03\u8BD5",
    paragraphs: [
      "eTerm \u7684\u672C\u5730\u6253\u5370\u5728\u300C\u672C\u5730\u6253\u5370\u8BBE\u5B9A\u300D\u4E2D\u914D\u7F6E\u6253\u5370\u6A21\u5F0F\u3001\u7AEF\u53E3\u3001\u578B\u53F7\u4E0E\u7F51\u7EDC\u6253\u5370\u5730\u5740\uFF1BSkyTerm \u8FD0\u884C\u5728\u6D4F\u89C8\u5668\u73AF\u5883\uFF0C\u5B9E\u9645\u6253\u5370\u901A\u8FC7\u7CFB\u7EDF\u6253\u5370\u5BF9\u8BDD\u6846\u5B8C\u6210\u3002",
      "SkyTerm \u6253\u5370\u6B65\u9AA4\uFF1A\u786E\u8BA4\u5F53\u524D\u4F1A\u8BDD\u6709\u8F93\u51FA \u2192 \u5DE5\u5177\u680F\u300C\u6253\u5370\u300D\u6216 \u6587\u4EF6 \u2192 \u6253\u5370 \u2192 \u5728\u7CFB\u7EDF\u6253\u5370\u5BF9\u8BDD\u6846\u9009\u62E9\u6253\u5370\u673A \u2192 \u5982\u9700\u8981\u5148\u4F7F\u7528\u300CWINDOWS \u6253\u5370\u9884\u89C8\u300D\u68C0\u67E5\u7EAF\u6587\u672C\u5185\u5BB9\u3002"
    ]
  },
  {
    id: "english",
    title: "CBS\u7CFB\u7EDF\u6307\u4EE4\u82F1\u6587\u5168\u79F0",
    pairs: [
      ["AV", "Availability \u822A\u73ED\u53EF\u5229\u7528\u5EA7\u4F4D"],
      ["FV", "First available \u6700\u65E9\u53EF\u5229\u7528\u822A\u73ED"],
      ["SS", "Sell segment \u5EFA\u7ACB\u822A\u6BB5"],
      ["SD", "Sell display \u663E\u793A\u53EF\u7528\u822A\u6BB5"],
      ["NM", "Name \u65C5\u5BA2\u59D3\u540D\u7EC4"],
      ["RT", "Retrieve \u63D0\u53D6\u8BB0\u5F55"],
      ["DETR", "Display electronic ticket record"],
      ["FC", "Fare calculation \u7968\u4EF7\u8BA1\u7B97"],
      ["FN", "Fare note \u7968\u4EF7\u6784\u6210"],
      ["PAT", "Price analysis ticket \u81EA\u52A8\u8FD0\u4EF7"],
      ["TRFD", "Ticket refund \u9000\u7968"],
      ["RFND", "Refund \u9000\u6B3E"],
      ["IF", "Initialize flight \u521D\u59CB\u5316\u822A\u73ED"],
      ["PD", "Passenger display \u663E\u793A\u65C5\u5BA2\u540D\u5355"],
      ["PA", "Passenger accept \u63A5\u6536\u65C5\u5BA2"],
      ["CI", "Close initial \u822A\u73ED\u521D\u59CB\u5173\u95ED"],
      ["CCL", "Close check-in list \u4E2D\u95F4\u5173\u95ED"],
      ["CC", "Close flight \u6700\u540E\u5173\u95ED"]
    ]
  },
  {
    id: "errors",
    title: "\u51FA\u9519\u4FE1\u606F\u7D22\u5F15",
    pairs: [
      ["\u6307\u4EE4\u683C\u5F0F\u9519\u8BEF", "\u68C0\u67E5\u52A8\u8BCD\u3001\u5192\u53F7\u4E0E\u53C2\u6570\u4E4B\u95F4\u7684\u7A7A\u683C\uFF1B\u53EF\u7528 HELP:\u52A8\u8BCD \u67E5\u770B\u8BED\u6CD5"],
      ["\u8BB0\u5F55\u4E0D\u5B58\u5728 / \u65E0\u6548\u8BB0\u5F55\u7F16\u53F7", "\u786E\u8BA4 PNR \u6216\u7968\u53F7\u662F\u5426\u8F93\u5165\u6B63\u786E\uFF0C\u5FC5\u8981\u65F6\u91CD\u65B0 RT"],
      ["\u65E0\u6743\u6267\u884C\u8BE5\u6307\u4EE4", "\u5728\u7EBF\u6A21\u5F0F\u5371\u9669\u6307\u4EE4\u9700\u7BA1\u7406\u5458\u89D2\u8272\uFF1B\u8BF7\u6838\u5BF9\u5DE5\u4F5C\u53F7\u6743\u9650"],
      ["\u8FDE\u63A5\u8D85\u65F6 / \u5DF2\u65AD\u5F00", "\u68C0\u67E5\u8FDC\u7A0B\u670D\u52A1\u5668\u5730\u5740\u4E0E\u7F51\u7EDC\uFF1BSkyTerm \u4F1A\u6309\u5FC3\u8DF3\u4E0E\u9000\u907F\u7B56\u7565\u81EA\u52A8\u91CD\u8FDE"],
      ["\u4E0D\u80FD\u8BC6\u522B\u7684\u6307\u4EE4", "\u4F7F\u7528 Tab \u8865\u5168\u52A8\u8BCD\u524D\u7F00\uFF0C\u6216\u6253\u5F00\u5E2E\u52A9\u4E3B\u9898\u641C\u7D22\u6307\u4EE4"]
    ]
  },
  {
    id: "aircraft",
    title: "\u673A\u578B\u4EE3\u7801\u8868",
    pairs: [
      ["319", "\u7A7A\u5BA2 A319"],
      ["320", "\u7A7A\u5BA2 A320"],
      ["321", "\u7A7A\u5BA2 A321"],
      ["333", "\u7A7A\u5BA2 A330-300"],
      ["359", "\u7A7A\u5BA2 A350-900"],
      ["738", "\u6CE2\u97F3 737-800"],
      ["739", "\u6CE2\u97F3 737-900"],
      ["788", "\u6CE2\u97F3 787-8"],
      ["789", "\u6CE2\u97F3 787-9"],
      ["77W", "\u6CE2\u97F3 777-300ER"],
      ["74H", "\u6CE2\u97F3 747-400"],
      ["E90", "\u5DF4\u822A\u5DE5\u4E1A E190"]
    ]
  },
  {
    id: "seatmap",
    title: "\u5404\u7C7B\u673A\u578B\u5EA7\u4F4D\u56FE",
    paragraphs: [
      "\u5404\u822A\u7A7A\u516C\u53F8\u3001\u5404\u673A\u578B\u7684\u5EA7\u4F4D\u5E03\u5C40\u4E0D\u540C\uFF0C\u5B9E\u65F6\u5EA7\u4F4D\u4EE5\u4E3B\u673A\u8FD4\u56DE\u7684\u5EA7\u4F4D\u56FE\u4E3A\u51C6\u3002",
      "\u8BA2\u5EA7\u7CFB\u7EDF\u53EF\u7528 ADM:\u822A\u73ED/\u65E5\u671F \u663E\u793A\u5EA7\u4F4D\u56FE\uFF0CASR \u8FDB\u884C\u673A\u4E0A\u5EA7\u4F4D\u9884\u5B9A\uFF1B\u79BB\u6E2F\u7CFB\u7EDF\u53EF\u7528 SE:\u822A\u73ED/\u65E5\u671F \u67E5\u770B\u503C\u673A\u5EA7\u4F4D\u56FE\uFF0CPA:\u65C5\u5BA2/\u5EA7\u4F4D \u5206\u914D\u5EA7\u4F4D\u3002",
      "\u793A\u4F8B\uFF1AADM:CA123/27DEC\uFF1BSE:CA123/27DEC\uFF1BPA:WANG/LI/12A\u3002"
    ]
  },
  {
    id: "contact",
    title: "\u8054\u7CFB\u6211\u4EEC",
    paragraphs: [
      "\u4E2D\u56FD\u822A\u4FE1\u5BA2\u6237\u670D\u52A1\uFF08\u6458\u81EA\u64CD\u4F5C\u624B\u518C\uFF09\uFF1Ahelpdesk@travelsky.com\uFF0C\u7535\u8BDD (8610)84018401-3\u3002",
      "SkyTerm \u9879\u76EE\uFF1Ahttps://github.com/ArberChang/SkyTerm \u3002\u95EE\u9898\u53CD\u9988\u8BF7\u9644\u4E0A Log \u7A97\u53E3\u5185\u5BB9\u4E0E\u590D\u73B0\u6B65\u9AA4\u3002",
      "\u672C\u81EA\u52A9\u57F9\u8BAD\u5185\u5BB9\u7528\u4E8E SkyTerm \u5185\u7684\u4E1A\u52A1\u5B66\u4E60\uFF1B\u5982\u4E0E\u822A\u4FE1\u4E3B\u673A\u5B9E\u64CD\u6307\u4EE4\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u4EE5\u4E3B\u673A\u8FD4\u56DE\u8BF4\u660E\u4E3A\u51C6\u3002"
    ]
  }
];
var DIRECTORY_TOPICS = [
  { id: "workflow", title: "\u65E5\u5E38\u5DE5\u4F5C\u6D41\u7A0B" },
  ...TOPICS.filter((t) => t.id !== "login")
];
var FONT_SCALES = [12.5, 14, 16];
var FONT_LABELS = ["\u6807\u51C6\u5B57\u53F7", "\u8F83\u5927\u5B57\u53F7", "\u7279\u5927\u5B57\u53F7"];
function WorkflowBody({ body }) {
  const lines = body.split(/\r?\n/).map((line) => line.replace(/\s+$/, "")).filter((line) => line.trim().length > 0);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-workflow", children: lines.map((line, idx) => {
    const gt = line.indexOf(">");
    if (gt >= 0) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh-line", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "skyterm-sh-linelabel", children: line.slice(0, gt) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("code", { className: "skyterm-sh-code", children: line.slice(gt) })
      ] }, idx);
    }
    const heading = /^[一二三四五六七八九十]+、/.test(line) || /^(常用特殊服务代码|操作流程示例|机位申请|特殊餐食|其他)[：:]?$/.test(line);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `skyterm-sh-line${heading ? " skyterm-sh-line-heading" : ""}`, children: line }, idx);
  }) });
}
function WorldCityTable() {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("table", { className: "skyterm-sh-worldtable", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u673A\u573A\u540D\u79F0" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u673A\u573A\u4E09\u5B57\u7801" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u6240\u5C5E\u57CE\u5E02\u540D\u79F0" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u57CE\u5E02\u4EE3\u7801" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u6240\u5C5E\u56FD\u5BB6\u540D" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "\u6240\u5C5E\u5927\u6D32" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tbody", { children: WORLD_CITY_ROWS.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: row.airport }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "skyterm-sh-tdcode", children: row.airportCode }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: row.city }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "skyterm-sh-tdcode", children: row.cityCode }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: row.country }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: row.continent })
    ] }, `${idx}-${row.airportCode}-${row.cityCode}`)) })
  ] }) });
}
function SelfHelpDialog({ onClose }) {
  const [topicId, setTopicId] = (0, import_react5.useState)("workflow");
  const [history, setHistory] = (0, import_react5.useState)(["workflow"]);
  const [historyIndex, setHistoryIndex] = (0, import_react5.useState)(0);
  const [sideOpen, setSideOpen] = (0, import_react5.useState)(true);
  const [leftTab, setLeftTab] = (0, import_react5.useState)("\u76EE\u5F55");
  const [scaleIndex, setScaleIndex] = (0, import_react5.useState)(0);
  const mainRef = (0, import_react5.useRef)(null);
  const topic = (0, import_react5.useMemo)(() => DIRECTORY_TOPICS.find((t) => t.id === topicId) ?? DIRECTORY_TOPICS[0], [topicId]);
  const indexed = (0, import_react5.useMemo)(() => [...DIRECTORY_TOPICS].sort((a, b) => a.title.localeCompare(b.title, "zh-Hans-CN")), []);
  const scrollMainTop = (smooth = false) => {
    mainRef.current?.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  };
  const go = (id) => {
    const nextHistory = [...history.slice(0, historyIndex + 1), id];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setTopicId(id);
    requestAnimationFrame(() => scrollMainTop());
  };
  const back = () => {
    if (historyIndex <= 0) return;
    const idx = historyIndex - 1;
    setHistoryIndex(idx);
    setTopicId(history[idx]);
    requestAnimationFrame(() => scrollMainTop());
  };
  const forward = () => {
    if (historyIndex >= history.length - 1) return;
    const idx = historyIndex + 1;
    setHistoryIndex(idx);
    setTopicId(history[idx]);
    requestAnimationFrame(() => scrollMainTop());
  };
  const scrollToChapter = (chapterId) => {
    const el = document.getElementById(`skyterm-sh-chapter-${chapterId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const topicButton = (t) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "button",
    {
      type: "button",
      className: "skyterm-sh-topic",
      "data-active": t.id === topicId,
      onClick: () => go(t.id),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "skyterm-sh-q", "aria-hidden": "true", children: "?" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t.title })
      ]
    },
    t.id
  );
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    Dialog,
    {
      title: "eTerm \u81EA\u52A9\u57F9\u8BAD\uFF08SkyTerm 0.1.4 \u7248\uFF09",
      onClose,
      width: 1060,
      className: "skyterm-selfhelp-modal",
      children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "skyterm-sh-tool", onClick: () => setSideOpen((v) => !v), children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: sideOpen ? "close" : "log", size: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: sideOpen ? "\u9690\u85CF" : "\u663E\u793A" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "skyterm-sh-tool", disabled: historyIndex <= 0, onClick: back, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "undo", size: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u4E0A\u4E00\u6B65" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "skyterm-sh-tool", disabled: historyIndex >= history.length - 1, onClick: forward, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "redo", size: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u524D\u8FDB" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "skyterm-sh-tool", onClick: () => go("workflow"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "hotel", size: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u4E3B\u9875" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "skyterm-sh-tool", onClick: () => setScaleIndex((i) => (i + 1) % FONT_SCALES.length), children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { name: "settings", size: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u9009\u9879(O)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "skyterm-sh-toolbar-note", children: [
            "\u5F53\u524D\uFF1A",
            FONT_LABELS[scaleIndex],
            "\uFF08\u70B9\u51FB\u300C\u9009\u9879\u300D\u5207\u6362\uFF09"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh-body", children: [
          sideOpen ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { className: "skyterm-sh-side", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh-tabs", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", "data-active": leftTab === "\u76EE\u5F55", onClick: () => setLeftTab("\u76EE\u5F55"), children: "\u76EE\u5F55(C)" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", "data-active": leftTab === "\u7D22\u5F15", onClick: () => setLeftTab("\u7D22\u5F15"), children: "\u7D22\u5F15(N)" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-list", children: (leftTab === "\u76EE\u5F55" ? DIRECTORY_TOPICS : indexed).map(topicButton) })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("main", { ref: mainRef, className: "skyterm-sh-main", style: { fontSize: FONT_SCALES[scaleIndex] }, children: topic.id === "workflow" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "skyterm-sh-title skyterm-sh-title-center", children: "\u65E5\u5E38\u5DE5\u4F5C\u6D41\u7A0B" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "skyterm-sh-workflow-toc", children: WORKFLOW_CHAPTERS.map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "skyterm-sh-chapter-link", onClick: () => scrollToChapter(chapter.id), children: chapter.title }) }, chapter.id)) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-hr" }),
            WORKFLOW_CHAPTERS.map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { id: `skyterm-sh-chapter-${chapter.id}`, className: "skyterm-sh-chapter", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "skyterm-sh-chapter-title", children: chapter.title }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(WorkflowBody, { body: chapter.body }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-return", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "skyterm-sh-link", onClick: () => scrollMainTop(), children: "\u8FD4\u56DE\u76EE\u5F55" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-hr" })
            ] }, chapter.id))
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "skyterm-sh-title skyterm-sh-title-center", children: topic.title }),
            topic.id === "world" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(WorldCityTable, {}) : OCR_HELP[topic.id] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              topic.paragraphs?.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "skyterm-sh-para", children: p }, i)),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(WorkflowBody, { body: OCR_HELP[topic.id] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              topic.paragraphs?.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "skyterm-sh-para", children: p }, i)),
              topic.rows ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ol", { className: "skyterm-sh-rows", children: topic.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "skyterm-sh-rowlabel", children: row.label }),
                row.code ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("code", { className: "skyterm-sh-code", children: row.code }) : null
              ] }, row.label)) }) : null,
              topic.pairs ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-pairs", children: topic.pairs.map(([left, right]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "skyterm-sh-pair", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "skyterm-sh-pairleft", children: left }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("code", { className: "skyterm-sh-code", children: right })
              ] }, `${left}-${right}`)) }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "skyterm-sh-return", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "skyterm-sh-link", onClick: () => go("workflow"), children: "\u8FD4\u56DE\u76EE\u5F55" }) })
          ] }) })
        ] })
      ] })
    }
  );
}

// src/client/SkyTermSettings.tsx
var import_react6 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var SKINS = ["eterm-light", "claude-dark", "follow-dsh", "follow-system", "classic-green", "amber", "paper", "high-contrast", "midnight"];
var SKIN_LABELS = {
  "eterm-light": "eTerm \u767D\uFF08\u767D\u6846\u9ED1\u5C4F \xB7 \u9ED8\u8BA4\uFF09",
  "claude-dark": "Claude \u9ED1\uFF08\u5168\u9ED1\uFF09",
  "follow-dsh": "\u8DDF\u968F DSH",
  "follow-system": "\u8DDF\u968F\u7CFB\u7EDF",
  "classic-green": "\u7ECF\u5178\u7EFF \u2014 ETERM \u9ED1\u5C4F",
  amber: "\u7425\u73C0 \u2014 ETERM \u9ED1\u5C4F",
  paper: "\u767D\u5E95",
  "high-contrast": "\u9AD8\u5BF9\u6BD4",
  midnight: "\u6DF1\u84DD"
};
var DEFAULT_POLICY = {
  heartbeatIntervalMs: 3e4,
  heartbeatString: "\r",
  heartbeatTimeoutMs: 9e4,
  keepAlive: true,
  keepAliveDelayMs: 3e4,
  reconnect: true,
  maxReconnect: 0,
  backoffBaseMs: 1e3,
  backoffMaxMs: 3e4,
  maxBufferedBytes: 2 * 1024 * 1024
};
function SkyTermSettings({ client }) {
  const [servers, setServers] = (0, import_react6.useState)([]);
  const [defaultMode, setDefaultMode] = (0, import_react6.useState)("offline");
  const [skin, setSkin] = (0, import_react6.useState)("eterm-light");
  const [cols, setCols] = (0, import_react6.useState)(80);
  const [rows, setRows] = (0, import_react6.useState)(24);
  const [fontSize, setFontSize] = (0, import_react6.useState)(15);
  const [policy, setPolicy] = (0, import_react6.useState)(DEFAULT_POLICY);
  const [saved, setSaved] = (0, import_react6.useState)(false);
  const [paramOpen, setParamOpen] = (0, import_react6.useState)(false);
  (0, import_react6.useEffect)(() => {
    let cancelled = false;
    void client.refreshConfig().then((c) => {
      if (cancelled) return;
      setServers(c.servers);
      setDefaultMode(c.defaultMode);
      setSkin(c.skin);
      setCols(c.cols);
      setRows(c.rows);
      setFontSize(c.fontSize);
      setPolicy(c.policy);
    });
    return () => {
      cancelled = true;
    };
  }, [client]);
  const updateServer = (id, patch) => {
    setServers((prev) => prev.map((s) => s.id === id ? { ...s, ...patch } : s));
    setSaved(false);
  };
  const addServer = () => {
    setServers((prev) => [...prev, {
      id: crypto.randomUUID(),
      name: "\u65B0\u670D\u52A1\u5668",
      host: "127.0.0.1",
      port: 23,
      protocol: "tcp"
    }]);
    setSaved(false);
  };
  const removeServer = (id) => {
    setServers((prev) => prev.filter((s) => s.id !== id));
    setSaved(false);
  };
  const save = () => {
    void client.saveConfig({ servers, defaultMode, skin, cols, rows, fontSize, auditEnabled: true, policy }).then(() => {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2400);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-settings", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "skyterm-page-title", children: "SkyTerm \u7EC8\u7AEF\u8BBE\u7F6E" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "skyterm-page-desc", children: "\u914D\u7F6E\u8FDC\u7A0B ETERM \u4E3B\u673A\u3001\u9ED8\u8BA4\u8FD0\u884C\u6A21\u5F0F\u3001\u7EC8\u7AEF\u76AE\u80A4\u4E0E\u8FDE\u63A5\u4FDD\u6D3B\u7B56\u7565\u3002\u4FDD\u5B58\u540E\u5373\u65F6\u751F\u6548\uFF0C\u914D\u7F6E\u5199\u5165\u672C\u673A ~/.dsh/skyterm/config.json\u3002" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "skyterm-card", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-card-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "skyterm-card-title", children: "eTerm \u53C2\u6570\u8BBE\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "skyterm-card-desc", children: "\u5168\u5C40\u53C2\u6570\u914D\u7F6E\u3001\u7528\u6237\u8BBE\u5B9A\u3001\u4EE3\u7406\u670D\u52A1\u5668\u3001\u90AE\u4EF6\u3001\u6570\u636E\u5E93\u3001\u672C\u5730\u6253\u5370\u3001\u952E\u76D8\u8BBE\u5B9A\uFF08\u952E\u503C\u8868\uFF09\u3001\u6279\u5904\u7406\u8BBE\u5B9A\u3001\u5DE5\u4F5C\u65E5\u5FD7\u3001\u57CE\u5E02\u4EE3\u7801\u3001\u822A\u7A7A\u516C\u53F8\u4EE3\u7801\u3001Session \u5B57\u4F53/\u989C\u8272\u8BBE\u5B9A\u3002\u4E0E\u4E3B\u9762\u677F\u5DE5\u5177\u680F\u6309\u94AE\u300C\u8BBE\u7F6E\u7CFB\u7EDF\u53C2\u6570\u300D\u300C\u6279\u5904\u7406\u8BBE\u5B9A\u300D\u300C\u5F53\u524D\u5C4F\u5E55\u5B57\u4F53\u989C\u8272\u300D\u300C\u5C01\u53E3\u56DE\u8C03\u300D\u8054\u52A8\u3002" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: () => setParamOpen(true), children: "\u6253\u5F00\u53C2\u6570\u8BBE\u7F6E\u2026" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "skyterm-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-card-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "skyterm-card-title", children: "\u8FDC\u7A0B\u670D\u52A1\u5668" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "skyterm-card-desc", children: "\u5728\u7EBF\u4E1A\u52A1\u529E\u7406\u65F6\u8FDE\u63A5\u7684 ETERM \u4E3B\u673A\u6216\u7F51\u5173\u3002\u652F\u6301 TCP \u76F4\u8FDE\u3001TLS \u52A0\u5BC6\u76F4\u8FDE\u4E0E WebSocket \u7F51\u5173\u4E09\u79CD\u534F\u8BAE\u3002" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm", onClick: addServer, children: "\uFF0B \u65B0\u589E\u670D\u52A1\u5668" })
      ] }),
      servers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "skyterm-empty", children: "\u5C1A\u672A\u767B\u8BB0\u670D\u52A1\u5668\u3002\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u65B0\u589E\u670D\u52A1\u5668\u300D\uFF0C\u586B\u5199\u540D\u79F0\u3001\u4E3B\u673A\u5730\u5740\u4E0E\u7AEF\u53E3\u5373\u53EF\u3002" }) : servers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-serverrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-serverfield skyterm-serverfield-name", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u540D\u79F0" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              value: s.name,
              placeholder: "\u5982 \u79BB\u6E2F\u4E3B\u673A",
              onChange: (e) => updateServer(s.id, { name: e.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-serverfield skyterm-serverfield-host", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u4E3B\u673A\u5730\u5740" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              value: s.host,
              placeholder: "\u5982 10.0.0.8",
              spellCheck: false,
              onChange: (e) => updateServer(s.id, { host: e.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-serverfield skyterm-serverfield-port", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u7AEF\u53E3" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 1,
              max: 65535,
              value: s.port,
              onChange: (e) => updateServer(s.id, { port: Number(e.target.value) || 23 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-serverfield skyterm-serverfield-proto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u534F\u8BAE" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "select",
            {
              className: "skyterm-select",
              value: s.protocol,
              onChange: (e) => updateServer(s.id, { protocol: e.target.value }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "tcp", children: "TCP \u76F4\u8FDE" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "tls", children: "TLS \u52A0\u5BC6" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "gateway", children: "WS \u7F51\u5173" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-sm skyterm-btn-danger skyterm-server-delete", onClick: () => removeServer(s.id), children: "\u5220\u9664" })
      ] }, s.id))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "skyterm-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "skyterm-card-head", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "skyterm-card-title", children: "\u663E\u793A\u4E0E\u6A21\u5F0F" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "skyterm-card-desc", children: "\u6253\u5F00 SkyTerm \u65F6\u7684\u9ED8\u8BA4\u8FD0\u884C\u6A21\u5F0F\u3001\u7EC8\u7AEF\u76AE\u80A4\u4E0E\u5B57\u7B26\u7F51\u683C\u5C3A\u5BF8\u3002" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u9ED8\u8BA4\u8FD0\u884C\u6A21\u5F0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-seg skyterm-settings-seg", role: "tablist", "aria-label": "\u9ED8\u8BA4\u8FD0\u884C\u6A21\u5F0F", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": defaultMode === "offline",
                "data-active": defaultMode === "offline",
                className: "skyterm-seg-btn",
                onClick: () => {
                  setDefaultMode("offline");
                  setSaved(false);
                },
                children: "\u79BB\u7EBF\u7EC3\u4E60"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": defaultMode === "online",
                "data-active": defaultMode === "online",
                className: "skyterm-seg-btn",
                onClick: () => {
                  setDefaultMode("online");
                  setSaved(false);
                },
                children: "\u5728\u7EBF\u4E1A\u52A1"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u7EC8\u7AEF\u76AE\u80A4" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("select", { className: "skyterm-select", value: skin, onChange: (e) => {
            setSkin(e.target.value);
            setSaved(false);
          }, children: SKINS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: s, children: SKIN_LABELS[s] }, s)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u5217\u6570\uFF08cols\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 24,
              max: 200,
              value: cols,
              onChange: (e) => {
                setCols(Number(e.target.value));
                setSaved(false);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u884C\u6570\uFF08rows\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 5,
              max: 100,
              value: rows,
              onChange: (e) => {
                setRows(Number(e.target.value));
                setSaved(false);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u5B57\u53F7\uFF08px\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 8,
              max: 40,
              value: fontSize,
              onChange: (e) => {
                setFontSize(Number(e.target.value));
                setSaved(false);
              }
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "skyterm-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "skyterm-card-head", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "skyterm-card-title", children: "\u8FDE\u63A5\u7B56\u7565" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "skyterm-card-desc", children: "\u5FC3\u8DF3\u4FDD\u6D3B\u3001\u65AD\u7EBF\u81EA\u52A8\u91CD\u8FDE\u4E0E TCP keepalive\u3002\u9ED8\u8BA4\u6BCF 30 \u79D2\u53D1\u9001\u5FC3\u8DF3\uFF0C90 \u79D2\u65E0\u4EFB\u4F55\u6570\u636E\u5224\u5B9A\u65AD\u7EBF\u5E76\u81EA\u52A8\u91CD\u8FDE\u3002" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u5FC3\u8DF3\u95F4\u9694\uFF08ms\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 0,
              step: 1e3,
              value: policy.heartbeatIntervalMs,
              onChange: (e) => {
                setPolicy({ ...policy, heartbeatIntervalMs: Number(e.target.value) });
                setSaved(false);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u5FC3\u8DF3\u8D85\u65F6\uFF08ms\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 0,
              step: 1e3,
              value: policy.heartbeatTimeoutMs,
              onChange: (e) => {
                setPolicy({ ...policy, heartbeatTimeoutMs: Number(e.target.value) });
                setSaved(false);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u9000\u907F\u4E0A\u9650\uFF08ms\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              type: "number",
              min: 1e3,
              step: 1e3,
              value: policy.backoffMaxMs,
              onChange: (e) => {
                setPolicy({ ...policy, backoffMaxMs: Number(e.target.value) });
                setSaved(false);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-field-label", children: "\u5FC3\u8DF3\u5185\u5BB9\uFF08\\r \u8868\u793A\u56DE\u8F66\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              className: "skyterm-input",
              value: policy.heartbeatString,
              onChange: (e) => {
                setPolicy({ ...policy, heartbeatString: e.target.value });
                setSaved(false);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-checkrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-check", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "checkbox",
              checked: policy.reconnect,
              onChange: (e) => {
                setPolicy({ ...policy, reconnect: e.target.checked });
                setSaved(false);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "\u65AD\u7EBF\u81EA\u52A8\u91CD\u8FDE" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "skyterm-check", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "checkbox",
              checked: policy.keepAlive,
              onChange: (e) => {
                setPolicy({ ...policy, keepAlive: e.target.checked });
                setSaved(false);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "TCP keepalive" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "skyterm-settings-footer", children: [
      saved ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "skyterm-saved", children: "\u2713 \u5DF2\u4FDD\u5B58" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: save, children: "\u4FDD\u5B58\u8BBE\u7F6E" })
    ] }),
    paramOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      ParamSettingsDialog,
      {
        onClose: () => setParamOpen(false),
        onLog: (text) => client.log(text)
      }
    ) : null
  ] });
}

// src/client/SkyTermPanel.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var APP_VERSION = "0.1.4";
var VIEW_KEY = "skyterm.view.v1";
var PARAMS_KEY = "skyterm.params.v1";
var SKINS2 = ["eterm-light", "claude-dark", "follow-dsh", "follow-system", "classic-green", "amber", "paper", "high-contrast", "midnight"];
var SKIN_LABELS2 = {
  "eterm-light": "eTerm \u767D\uFF08\u767D\u6846\u9ED1\u5C4F \xB7 \u9ED8\u8BA4\uFF09",
  "claude-dark": "Claude \u9ED1\uFF08\u5168\u9ED1\uFF09",
  "follow-dsh": "\u8DDF\u968F DSH",
  "follow-system": "\u8DDF\u968F\u7CFB\u7EDF",
  "classic-green": "\u7ECF\u5178\u7EFF",
  amber: "\u7425\u73C0",
  paper: "\u767D\u5E95",
  "high-contrast": "\u9AD8\u5BF9\u6BD4",
  midnight: "\u6DF1\u84DD"
};
var DEFAULT_VIEW = { toolbar: true, info: false, messages: false };
var AIRLINES = [
  ["CA", "\u4E2D\u56FD\u56FD\u9645\u822A\u7A7A"],
  ["MU", "\u4E2D\u56FD\u4E1C\u65B9\u822A\u7A7A"],
  ["CZ", "\u4E2D\u56FD\u5357\u65B9\u822A\u7A7A"],
  ["HU", "\u6D77\u5357\u822A\u7A7A"],
  ["HO", "\u5409\u7965\u822A\u7A7A"],
  ["9C", "\u6625\u79CB\u822A\u7A7A"],
  ["ZH", "\u6DF1\u5733\u822A\u7A7A"],
  ["3U", "\u56DB\u5DDD\u822A\u7A7A"],
  ["MF", "\u53A6\u95E8\u822A\u7A7A"],
  ["SC", "\u5C71\u4E1C\u822A\u7A7A"],
  ["GS", "\u5929\u6D25\u822A\u7A7A"],
  ["JD", "\u9996\u90FD\u822A\u7A7A"],
  ["KN", "\u4E2D\u56FD\u8054\u5408\u822A\u7A7A"],
  ["FM", "\u4E0A\u6D77\u822A\u7A7A"]
];
function loadView() {
  try {
    const raw = localStorage.getItem(VIEW_KEY);
    if (!raw) return DEFAULT_VIEW;
    const parsed = JSON.parse(raw);
    return {
      toolbar: parsed.toolbar !== false,
      info: parsed.info === true,
      messages: parsed.messages === true
    };
  } catch {
    return DEFAULT_VIEW;
  }
}
function loadParams() {
  try {
    const raw = localStorage.getItem(PARAMS_KEY);
    if (!raw) return DEFAULT_SYSPARAMS;
    const parsed = JSON.parse(raw);
    return {
      workNo: typeof parsed.workNo === "string" ? parsed.workNo : "",
      terminalNo: typeof parsed.terminalNo === "string" ? parsed.terminalNo : "",
      department: typeof parsed.department === "string" ? parsed.department : "",
      city: typeof parsed.city === "string" ? parsed.city : DEFAULT_SYSPARAMS.city,
      printer: typeof parsed.printer === "string" ? parsed.printer : ""
    };
  } catch {
    return DEFAULT_SYSPARAMS;
  }
}
function statusLabel(status) {
  const map = {
    idle: "\u672A\u8FDE\u63A5",
    connecting: "\u8FDE\u63A5\u4E2D",
    connected: "\u5DF2\u8FDE\u63A5",
    reconnecting: "\u91CD\u8FDE\u4E2D",
    closed: "\u5DF2\u65AD\u5F00",
    error: "\u9519\u8BEF"
  };
  return map[status] ?? status;
}
function SkyTermPanel({ client, t, useTheme, onExit }) {
  const [cfg, setCfg] = (0, import_react7.useState)(DEFAULT_CONFIG);
  const [state, setState] = (0, import_react7.useState)(client.getState());
  const [skin, setSkin] = (0, import_react7.useState)("eterm-light");
  const [layout, setLayout] = (0, import_react7.useState)("tabs");
  const [view, setView] = (0, import_react7.useState)(loadView);
  const [infoTab, setInfoTab] = (0, import_react7.useState)("\u822A\u7A7A\u516C\u53F8");
  const [dialog, setDialog] = (0, import_react7.useState)(void 0);
  const [clearKey, setClearKey] = (0, import_react7.useState)(0);
  const [cursor, setCursor] = (0, import_react7.useState)({ row: 1, col: 1 });
  const [overwrite, setOverwrite] = (0, import_react7.useState)(false);
  const [sysParams, setSysParams] = (0, import_react7.useState)(loadParams);
  const [showTech, setShowTech] = (0, import_react7.useState)(false);
  const [placeMode, setPlaceMode] = (0, import_react7.useState)(void 0);
  const [soe, setSoe] = (0, import_react7.useState)(void 0);
  const [tabStops, setTabStops] = (0, import_react7.useState)([]);
  const [batchRunning, setBatchRunning] = (0, import_react7.useState)(false);
  const [hostAudit, setHostAudit] = (0, import_react7.useState)([]);
  const [exitConfirm, setExitConfirm] = (0, import_react7.useState)(false);
  const [historyOpen, setHistoryOpen] = (0, import_react7.useState)(false);
  const [sessionAppearance, setSessionAppearance] = (0, import_react7.useState)({});
  const [printerInfo, setPrinterInfo] = (0, import_react7.useState)(void 0);
  const [floatingPositions, setFloatingPositions] = (0, import_react7.useState)({});
  const autoStarted = (0, import_react7.useRef)(false);
  const termApis = (0, import_react7.useRef)(/* @__PURE__ */ new Map());
  const batchTimer = (0, import_react7.useRef)(void 0);
  const fileInputRef = (0, import_react7.useRef)(null);
  const workspaceRef = (0, import_react7.useRef)(null);
  const actionsRef = (0, import_react7.useRef)({ newSession: () => {
  }, printActive: () => {
  } });
  const dialogRef = (0, import_react7.useRef)(void 0);
  dialogRef.current = dialog;
  const scheme = useTheme((s) => s.active.colorScheme);
  const theme = (0, import_react7.useMemo)(() => resolveTheme(skin, scheme), [skin, scheme]);
  const sessionThemes = (0, import_react7.useMemo)(() => {
    const map = {};
    for (const s of state.sessions) {
      const a = sessionAppearance[s.id];
      map[s.id] = a ? { ...theme, foreground: a.foreground, background: a.background, fontFamily: a.fontFamily || theme.fontFamily } : theme;
    }
    return map;
  }, [theme, sessionAppearance, state.sessions]);
  const session = state.sessions.find((s) => s.id === state.activeId);
  const connected = session?.status === "connected";
  const busy = session !== void 0 && (connected || session.status === "connecting" || session.status === "reconnecting");
  (0, import_react7.useEffect)(() => {
    const unsubscribe = client.subscribe(setState);
    const unsubscribeConfig = client.subscribeConfig((c) => {
      setCfg(c);
      setSkin(c.skin);
    });
    let cancelled = false;
    void client.refreshConfig().then((c) => {
      if (cancelled) return;
      setCfg(c);
      setSkin(c.skin);
      if (c.defaultMode === "offline" && !autoStarted.current && client.getState().sessions.length === 0) {
        autoStarted.current = true;
        void client.connect({ mode: "offline", cols: c.cols, rows: c.rows });
      }
    });
    return () => {
      cancelled = true;
      unsubscribe();
      unsubscribeConfig();
    };
  }, [client]);
  (0, import_react7.useEffect)(() => () => {
    if (batchTimer.current !== void 0) window.clearTimeout(batchTimer.current);
  }, []);
  (0, import_react7.useEffect)(() => {
    if (!placeMode) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setPlaceMode(void 0);
        client.log("\u5DF2\u53D6\u6D88\u653E\u7F6E", "info");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [placeMode, client]);
  (0, import_react7.useEffect)(() => {
    if (!historyOpen) return;
    const onDown = (event) => {
      const target = event.target;
      if (!target?.closest(".skyterm-history, .skyterm-history-btn")) setHistoryOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [historyOpen]);
  (0, import_react7.useEffect)(() => {
    let cancelled = false;
    const refresh = () => {
      void client.detectPrinters().then((info) => {
        if (cancelled) return;
        setPrinterInfo(info ?? {
          detected: false,
          systemPrinter: null,
          localStatus: "\u672A\u77E5",
          port: "\u672A\u77E5",
          type: "\u672A\u77E5",
          detail: "\u5BBF\u4E3B\u672A\u8FD4\u56DE\u6253\u5370\u673A\u68C0\u6D4B\u7ED3\u679C",
          checkedAt: Date.now()
        });
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 6e4);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [client]);
  const restoreTerminalFocus = (0, import_react7.useCallback)(() => {
    window.setTimeout(() => {
      if (dialogRef.current !== void 0) return;
      const active = client.getActive();
      if (!active || active.status !== "connected") return;
      termApis.current.get(active.id)?.focus();
    }, 30);
  }, [client]);
  (0, import_react7.useEffect)(() => {
    if (dialog === void 0) restoreTerminalFocus();
  }, [dialog, restoreTerminalFocus]);
  const log = (0, import_react7.useCallback)((text, level = "info") => {
    client.log(text, level);
  }, [client]);
  const sendLine = (0, import_react7.useCallback)((line) => {
    const target = client.getActive();
    if (!target || target.status !== "connected") {
      client.log("\u672A\u8FDE\u63A5\uFF1A\u8BF7\u5148\u5728\u9ED1\u5C4F\u7EC8\u7AEF\u4E2D\u901A\u8FC7\u300C\u7F51\u7EDC \u2192 \u8FDE\u63A5\u901A\u4FE1\u670D\u52A1\u5668\u300D\u8FDE\u63A5\u3002", "warn");
      return;
    }
    const api = termApis.current.get(target.id);
    if (api) api.submitText(line);
    else void client.send(target.id, line);
  }, [client]);
  const connectRequest = (0, import_react7.useCallback)(async (request) => {
    const c = client.getConfig();
    const id = await client.connect({
      mode: request.mode,
      serverId: request.serverId,
      account: request.account,
      cols: c.cols,
      rows: c.rows
    });
    return id !== void 0;
  }, [client]);
  const newSession = (0, import_react7.useCallback)(() => {
    const c = client.getConfig();
    const current = client.getActive();
    const mode = current?.mode ?? c.defaultMode;
    if (mode === "online") {
      setDialog({ kind: "connection" });
      return;
    }
    void client.connect({ mode: "offline", cols: c.cols, rows: c.rows });
  }, [client]);
  const disconnectActive = (0, import_react7.useCallback)(() => {
    const target = client.getActive();
    if (!target) {
      client.log("\u6CA1\u6709\u53EF\u65AD\u5F00\u7684\u4F1A\u8BDD", "warn");
      return;
    }
    void client.disconnect(target.id);
  }, [client]);
  const printActive = (0, import_react7.useCallback)(() => {
    const target = client.getActive();
    if (!target) {
      client.log("\u6CA1\u6709\u53EF\u6253\u5370\u7684\u4F1A\u8BDD", "warn");
      return;
    }
    const plain = stripAnsi(target.output);
    if (plain.trim().length === 0) {
      client.log("\u5F53\u524D\u4F1A\u8BDD\u6682\u65E0\u53EF\u6253\u5370\u5185\u5BB9", "warn");
      return;
    }
    const ok = printText(plain);
    client.log(ok ? `\u5DF2\u8C03\u7528\u7CFB\u7EDF\u6253\u5370\u5BF9\u8BDD\u6846\uFF1A${target.title}\uFF08${plain.length} \u5B57\u7B26\uFF09` : "\u65E0\u6CD5\u521B\u5EFA\u6253\u5370\u4EFB\u52A1", ok ? "info" : "error");
  }, [client]);
  const previewPrint = (0, import_react7.useCallback)(() => {
    const target = client.getActive();
    setDialog({ kind: "printPreview", text: stripAnsi(target?.output ?? "") });
  }, [client]);
  const copySelection = (0, import_react7.useCallback)(async () => {
    const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
    if (!api) {
      client.log("\u6CA1\u6709\u5F53\u524D\u4F1A\u8BDD\uFF0C\u65E0\u6CD5\u590D\u5236", "warn");
      return;
    }
    const selection = api.getSelection();
    const input = api.getInputLine();
    const text = selection.length > 0 ? selection : input;
    if (text.length === 0) {
      client.log("\u6CA1\u6709\u53EF\u590D\u5236\u7684\u5185\u5BB9\uFF1A\u8BF7\u5148\u5728\u9ED1\u5C4F\u7EC8\u7AEF\u9009\u62E9\u6587\u672C\u6216\u8F93\u5165\u6307\u4EE4", "warn");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      client.log(selection.length > 0 ? `\u5DF2\u590D\u5236\u7EC8\u7AEF\u9009\u533A\uFF08${text.length} \u5B57\u7B26\uFF09` : `\u5DF2\u590D\u5236\u8F93\u5165\u884C\uFF08${text.length} \u5B57\u7B26\uFF09`);
    } catch {
      client.log("\u590D\u5236\u5931\u8D25\uFF1A\u526A\u8D34\u677F\u4E0D\u53EF\u7528", "error");
    }
  }, [client, state.activeId]);
  const pasteClipboard = (0, import_react7.useCallback)(async () => {
    const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
    if (!api) {
      client.log("\u6CA1\u6709\u5F53\u524D\u4F1A\u8BDD\uFF0C\u65E0\u6CD5\u7C98\u8D34", "warn");
      return;
    }
    try {
      const text = (await navigator.clipboard.readText()).replace(/\r?\n/g, " ");
      if (text.length === 0) {
        client.log("\u526A\u8D34\u677F\u4E3A\u7A7A", "warn");
        return;
      }
      api.insertText(text);
      api.focus();
      client.log(`\u5DF2\u7C98\u8D34 ${text.length} \u4E2A\u5B57\u7B26\u5230\u9ED1\u5C4F\u8F93\u5165\u884C\uFF08\u6309 Enter \u53D1\u9001\uFF09`);
    } catch {
      client.log("\u7C98\u8D34\u5931\u8D25\uFF1A\u526A\u8D34\u677F\u4E0D\u53EF\u8BFB\u6216\u6743\u9650\u4E0D\u8DB3", "warn");
    }
  }, [client, state.activeId]);
  const undoEdit = (0, import_react7.useCallback)(async () => {
    const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
    if (!api?.undo()) client.log("\u6CA1\u6709\u53EF\u64A4\u6D88\u7684\u8F93\u5165\u7F16\u8F91", "warn");
  }, [client, state.activeId]);
  const redoEdit = (0, import_react7.useCallback)(async () => {
    const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
    if (!api?.redo()) client.log("\u6CA1\u6709\u53EF\u6062\u590D\u7684\u8F93\u5165\u7F16\u8F91", "warn");
  }, [client, state.activeId]);
  const sendMail = (0, import_react7.useCallback)(() => {
    const target = client.getActive();
    const body = stripAnsi(target?.output ?? "").slice(-6e3);
    const subject = `SkyTerm \u5C4F\u5E55 - ${target?.title ?? "\u65E0\u4F1A\u8BDD"}`;
    const href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const a = document.createElement("a");
    a.href = href;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    client.log("\u5DF2\u8C03\u7528\u672C\u673A\u90AE\u4EF6\u5BA2\u6237\u7AEF", "info");
  }, [client]);
  const toggleView = (0, import_react7.useCallback)((key) => {
    setView((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(VIEW_KEY, JSON.stringify(next));
      } catch {
      }
      return next;
    });
  }, []);
  const insertText = (0, import_react7.useCallback)((text) => {
    const activeId = client.getState().activeId;
    const api = activeId ? termApis.current.get(activeId) : void 0;
    if (!api) {
      client.log("\u6CA1\u6709\u5F53\u524D\u4F1A\u8BDD\uFF0C\u65E0\u6CD5\u63D2\u5165\u5230\u9ED1\u5C4F\u8F93\u5165\u884C", "warn");
      return;
    }
    api.insertText(text);
    client.log(`\u5DF2\u586B\u5165\u9ED1\u5C4F\u8F93\u5165\u884C\uFF1A${text}\uFF08\u6309 Enter \u53D1\u9001\uFF09`);
  }, [client]);
  const updateSkin = (0, import_react7.useCallback)((next) => {
    setSkin(next);
    void client.saveConfig({ skin: next }).then(setCfg);
  }, [client]);
  const startPlace = (0, import_react7.useCallback)((kind) => {
    const target = client.getActive();
    if (!target || target.status !== "connected") {
      client.log("\u8BF7\u5148\u8FDE\u63A5\u540E\u518D\u653E\u7F6E\u6807\u8BB0", "warn");
      return;
    }
    setPlaceMode({ kind, sessionId: target.id });
    client.log(kind === "soe" ? "\u653E\u7F6E SOE\uFF1A\u8BF7\u5728\u7EC8\u7AEF\u753B\u9762\u4E2D\u70B9\u51FB\u76EE\u6807\u4F4D\u7F6E\uFF08Esc \u53D6\u6D88\uFF09" : "\u653E\u7F6E TAB STOP\uFF1A\u8BF7\u5728\u7EC8\u7AEF\u753B\u9762\u4E2D\u70B9\u51FB\u76EE\u6807\u5217\uFF08Esc \u53D6\u6D88\uFF09");
  }, [client]);
  const onGridClick = (0, import_react7.useCallback)((sessionId, row, col) => {
    if (!placeMode || placeMode.sessionId !== sessionId) return;
    if (placeMode.kind === "soe") {
      setSoe({ sessionId, row, col });
      client.log(`SOE \u5DF2\u653E\u7F6E\uFF1A\u884C ${row} \u5217 ${col}\uFF08${sessionId.slice(0, 8)}\uFF09`);
    } else {
      setTabStops((prev) => [.../* @__PURE__ */ new Set([...prev, col])].sort((a, b) => a - b));
      client.log(`TAB STOP \u5DF2\u653E\u7F6E\uFF1A\u884C ${row} \u5217 ${col}\uFF0C\u6307\u4EE4\u8F93\u5165 Tab \u5C06\u505C\u9760\u5230\u7B2C ${col} \u5217`);
    }
    setPlaceMode(void 0);
  }, [placeMode, client]);
  const saveSysParams = (0, import_react7.useCallback)((params) => {
    setSysParams(params);
    try {
      localStorage.setItem(PARAMS_KEY, JSON.stringify(params));
    } catch {
    }
    client.log("\u7CFB\u7EDF\u53C2\u6570\u5DF2\u4FDD\u5B58\u5230\u672C\u673A");
  }, [client]);
  const exportParams = (0, import_react7.useCallback)(() => {
    downloadJson("skyterm-params.json", { version: 1, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), params: sysParams });
    client.log("\u5DF2\u5BFC\u51FA\u7CFB\u7EDF\u53C2\u6570 skyterm-params.json");
  }, [sysParams, client]);
  const importParamsFile = (0, import_react7.useCallback)(async (file) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const source = parsed.params ?? parsed;
      const merged = {
        workNo: typeof source.workNo === "string" ? source.workNo : "",
        terminalNo: typeof source.terminalNo === "string" ? source.terminalNo : "",
        department: typeof source.department === "string" ? source.department : "",
        city: typeof source.city === "string" ? source.city : "",
        printer: typeof source.printer === "string" ? source.printer : ""
      };
      saveSysParams(merged);
      client.log(`\u5DF2\u5BFC\u5165\u7CFB\u7EDF\u53C2\u6570\uFF1A${file.name}`);
    } catch {
      client.log("\u5BFC\u5165\u7CFB\u7EDF\u53C2\u6570\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 JSON", "error");
    }
  }, [saveSysParams, client]);
  const startBatch = (0, import_react7.useCallback)((lines, intervalMs) => {
    const target = client.getActive();
    if (!target || target.status !== "connected") {
      client.log("\u6279\u5904\u7406\u9700\u8981\u5F53\u524D\u4F1A\u8BDD\u5DF2\u8FDE\u63A5", "warn");
      return;
    }
    if (lines.length === 0) return;
    if (batchTimer.current !== void 0) window.clearTimeout(batchTimer.current);
    setBatchRunning(true);
    client.log(`\u6279\u5904\u7406\u5F00\u59CB\uFF1A${lines.length} \u6761\u6307\u4EE4\uFF0C\u95F4\u9694 ${intervalMs} ms`);
    let index = 0;
    const step = () => {
      if (index >= lines.length) {
        setBatchRunning(false);
        batchTimer.current = void 0;
        client.log("\u6279\u5904\u7406\u5B8C\u6210");
        return;
      }
      const line = lines[index++];
      const api = termApis.current.get(target.id);
      if (api) api.submitText(line);
      else void client.send(target.id, line);
      batchTimer.current = window.setTimeout(step, intervalMs);
    };
    step();
  }, [client]);
  const stopBatch = (0, import_react7.useCallback)(() => {
    if (batchTimer.current !== void 0) {
      window.clearTimeout(batchTimer.current);
      batchTimer.current = void 0;
    }
    if (batchRunning) {
      setBatchRunning(false);
      client.log("\u6279\u5904\u7406\u5DF2\u505C\u6B62", "warn");
    }
  }, [client, batchRunning]);
  const exitAll = (0, import_react7.useCallback)(async () => {
    for (const s of client.getState().sessions) await client.closeSession(s.id);
    onExit?.();
  }, [client, onExit]);
  const refreshAudit = (0, import_react7.useCallback)(async () => {
    const entries = await client.fetchAudit();
    const mapped = entries.map((entry) => {
      const ts = typeof entry.ts === "number" ? entry.ts : Date.now();
      const event = typeof entry.event === "string" ? entry.event : "event";
      const detail = typeof entry.detail === "string" ? entry.detail : "";
      const account = typeof entry.account === "string" && entry.account ? ` \xB7 ${entry.account}` : "";
      const mode = typeof entry.mode === "string" ? `[${entry.mode}] ` : "";
      return { ts, source: "host", level: event === "deny" ? "error" : "info", text: `${mode}${event}: ${detail}${account}` };
    });
    setHostAudit(mapped);
  }, [client]);
  const openLog = (0, import_react7.useCallback)(() => {
    setDialog({ kind: "log" });
    void refreshAudit();
  }, [refreshAudit]);
  const openDialog = (0, import_react7.useCallback)((kind) => {
    setDialog(kind);
  }, []);
  actionsRef.current = { newSession, printActive };
  (0, import_react7.useEffect)(() => {
    const onKey = (event) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "n") {
        event.preventDefault();
        actionsRef.current.newSession();
      } else if (key === "p") {
        event.preventDefault();
        actionsRef.current.printActive();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const cutSelection = (0, import_react7.useCallback)(async () => {
    const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
    if (!api) {
      client.log("\u6CA1\u6709\u5F53\u524D\u4F1A\u8BDD\uFF0C\u65E0\u6CD5\u526A\u5207", "warn");
      return;
    }
    const selection = api.getSelection();
    const text = selection.length > 0 ? selection : api.getInputLine();
    if (text.length === 0) {
      client.log("\u6CA1\u6709\u53EF\u526A\u5207\u7684\u5185\u5BB9\uFF1A\u8BF7\u5148\u5728\u9ED1\u5C4F\u8F93\u5165\u6307\u4EE4\u6216\u9009\u62E9\u6587\u672C", "warn");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      if (selection.length > 0) api.clearSelection();
      else api.setInputLine("");
      client.log(`\u5DF2\u526A\u5207 ${text.length} \u4E2A\u5B57\u7B26\u5230\u526A\u8D34\u677F`);
    } catch {
      client.log("\u526A\u5207\u5931\u8D25\uFF1A\u526A\u8D34\u677F\u4E0D\u53EF\u7528", "warn");
    }
  }, [client, state.activeId]);
  const xmitCurrent = (0, import_react7.useCallback)(() => {
    const target = client.getActive();
    if (!target || target.status !== "connected") {
      client.log("\u672A\u8FDE\u63A5\uFF0C\u65E0\u6CD5\u4F20\u9001\uFF08XMIT\uFF09", "warn");
      return;
    }
    termApis.current.get(target.id)?.xmit();
  }, [client]);
  (0, import_react7.useEffect)(() => {
    const onSend = (event) => {
      const raw = String(event.detail ?? "");
      const lines = raw.split(/\r?\n/).map((line) => line.replace(/\[SOE\]|\[Tab Stop\]/g, "").trim()).filter((line) => line.length > 0);
      for (const line of lines) sendLine(line);
    };
    window.addEventListener("skyterm-send-line", onSend);
    return () => window.removeEventListener("skyterm-send-line", onSend);
  }, [sendLine]);
  const handleSeal = (0, import_react7.useCallback)(() => {
    const prefs = loadParamSettings();
    if (!prefs.general.sealCallback) {
      client.log("\u5C01\u53E3\u56DE\u8C03\u672A\u542F\u7528\uFF1A\u8BF7\u5728\u300C\u53C2\u6570\u8BBE\u7F6E \u2192 \u5168\u5C40\u53C2\u6570\u914D\u7F6E\u300D\u52FE\u9009\u300C\u5C01\u53E3\u56DE\u8C03\u300D", "warn");
      return;
    }
    const target = client.getActive();
    if (!target || target.status !== "connected") {
      client.log("\u672A\u8FDE\u63A5\uFF0C\u65E0\u6CD5\u6267\u884C\u5C01\u53E3\u56DE\u8C03", "warn");
      return;
    }
    const api = termApis.current.get(target.id);
    if (api) api.submitText("@");
    else void client.send(target.id, "@");
    client.log("\u5C01\u53E3\u56DE\u8C03\uFF1A\u5DF2\u5411\u5F53\u524D\u4F1A\u8BDD\u53D1\u9001\u5C01\u53E3\u6307\u4EE4 @");
  }, [client]);
  const onToolbar = (0, import_react7.useCallback)((action) => {
    switch (action) {
      case "build":
        setDialog({ kind: "connection" });
        break;
      case "disconnect":
        disconnectActive();
        break;
      case "sysparams":
        setDialog({ kind: "paramsettings", page: "user" });
        break;
      case "batch":
        setDialog({ kind: "paramsettings", page: "batch" });
        break;
      case "fontcolor":
        if (!session) client.log("\u6CA1\u6709\u5F53\u524D\u4F1A\u8BDD\uFF0C\u65E0\u6CD5\u8BBE\u7F6E\u5B57\u4F53\u989C\u8272", "warn");
        else setDialog({ kind: "paramsettings", page: "session-font" });
        break;
      case "seal":
        handleSeal();
        break;
      case "soe":
        startPlace("soe");
        break;
      case "tabstop":
        startPlace("tabstop");
        break;
      case "xmit":
        xmitCurrent();
        break;
      case "cut":
        void cutSelection();
        break;
      case "copy":
        void copySelection();
        break;
      case "paste":
        void pasteClipboard();
        break;
      case "print":
        printActive();
        break;
      case "email":
        sendMail();
        break;
      case "notepad":
        setDialog({ kind: "notepad" });
        break;
      case "calc":
        setDialog({ kind: "calculator" });
        break;
      case "calendar":
        setDialog({ kind: "calendar" });
        break;
      case "hotel":
        setInfoTab("\u9152\u5E97");
        if (!view.info) toggleView("info");
        break;
      case "newwindow":
        newSession();
        break;
      case "help":
        setDialog({ kind: "selfhelp" });
        break;
      case "lcc":
        setDialog({ kind: "lcc" });
        break;
      case "gp":
        setDialog({ kind: "gp" });
        break;
      case "printer3in1":
        setDialog({ kind: "plugin" });
        break;
    }
  }, [newSession, printActive, disconnectActive, copySelection, pasteClipboard, sendMail, startPlace, xmitCurrent, cutSelection, session, client, toggleView, view.info, handleSeal]);
  const menus = [
    {
      id: "file",
      label: "\u6587\u4EF6(F)",
      items: [
        { id: "print", label: "\u6253\u5370(P)...", shortcut: "Ctrl+P", onSelect: printActive },
        { id: "printPreview", label: "WINDOWS \u6253\u5370\u9884\u89C8(V)", onSelect: previewPrint },
        { id: "printSetup", label: "WINDOWS \u6253\u5370\u8BBE\u7F6E(R)", onSelect: () => {
          client.log("\u6253\u5370\u8BBE\u7F6E\u8BF7\u5728\u7CFB\u7EDF\u6253\u5370\u5BF9\u8BDD\u6846\u4E2D\u8C03\u6574");
          printActive();
        } },
        null,
        { id: "exit", label: "\u9000\u51FA(X)", onSelect: () => {
          setExitConfirm(true);
        } }
      ]
    },
    {
      id: "edit",
      label: "\u7F16\u8F91(E)",
      items: [
        { id: "cut", label: "\u526A\u5207(T)", shortcut: "Ctrl+X", onSelect: () => {
          void cutSelection();
        } },
        { id: "copy", label: "\u590D\u5236(C)", shortcut: "Ctrl+C", onSelect: () => {
          void copySelection();
        } },
        { id: "paste", label: "\u7C98\u8D34(P)", shortcut: "Ctrl+V", onSelect: () => {
          void pasteClipboard();
        } },
        null,
        { id: "undo", label: "\u64A4\u6D88(Z)", shortcut: "Ctrl+Z", onSelect: () => {
          void undoEdit();
        } },
        { id: "redo", label: "\u6062\u590D(Y)", shortcut: "Ctrl+Y", onSelect: () => {
          void redoEdit();
        } }
      ]
    },
    {
      id: "network",
      label: "\u7F51\u7EDC",
      items: [
        { id: "connect", label: "\u8FDE\u63A5\u901A\u4FE1\u670D\u52A1\u5668(C)", onSelect: () => setDialog({ kind: "connection" }) },
        { id: "disconnect", label: "\u65AD\u5F00\u8FDE\u63A5(D)", disabled: !connected, onSelect: disconnectActive },
        null,
        { id: "closeSession", label: "\u5173\u95ED\u5F53\u524D\u4F1A\u8BDD\u7A97\u53E3", disabled: session === void 0, onSelect: () => {
          if (session) void client.closeSession(session.id);
        } }
      ]
    },
    {
      id: "view",
      label: "\u67E5\u770B(V)",
      items: [
        { id: "toolbar", label: "\u5DE5\u5177\u680F(T)", checked: view.toolbar, onSelect: () => toggleView("toolbar") },
        { id: "info", label: "\u4FE1\u606F\u680F(I)", checked: view.info, onSelect: () => toggleView("info") },
        { id: "messages", label: "\u6D88\u606F\u680F(M)", checked: view.messages, onSelect: () => toggleView("messages") }
      ]
    },
    {
      id: "settings",
      label: "\u8BBE\u7F6E",
      items: [
        { id: "paramsettings", label: "\u53C2\u6570\u8BBE\u7F6E\u2026", onSelect: () => setDialog({ kind: "paramsettings" }) },
        null,
        { id: "soe", label: "\u653E\u7F6ESOE(S)", onSelect: () => startPlace("soe") },
        { id: "tabstop", label: "\u653E\u7F6ETAB STOP(T)", onSelect: () => startPlace("tabstop") },
        { id: "xmit", label: "XMIT(X)", onSelect: () => xmitCurrent() },
        { id: "sysparams", label: "\u653E\u7F6E\u7CFB\u7EDF\u53C2\u6570(M)", onSelect: () => setDialog({ kind: "params" }) },
        { id: "export", label: "\u5BFC\u51FA\u7CFB\u7EDF\u53C2\u6570", onSelect: exportParams },
        { id: "import", label: "\u5BFC\u5165\u7CFB\u7EDF\u53C2\u6570", onSelect: () => fileInputRef.current?.click() },
        null,
        { id: "batch", label: "\u8FD0\u884C\u6279\u5904\u7406(R)...", onSelect: () => setDialog({ kind: "batch" }) },
        { id: "stopbatch", label: "\u505C\u6B62\u6279\u5904\u7406(P)", disabled: !batchRunning, onSelect: stopBatch }
      ]
    },
    {
      id: "tools",
      label: "\u5DE5\u5177(T)",
      items: [
        { id: "names", label: "\u6279\u91CF\u5BFC\u5165\u59D3\u540D(B)", onSelect: () => setDialog({ kind: "names" }) },
        { id: "mail", label: "\u53D1\u9001\u7535\u5B50\u90AE\u4EF6(S)", onSelect: sendMail },
        { id: "notepad", label: "\u8BB0\u4E8B\u672C(N)", onSelect: () => setDialog({ kind: "notepad" }) },
        { id: "calc", label: "\u8BA1\u7B97\u5668(C)", onSelect: () => setDialog({ kind: "calculator" }) },
        { id: "calendar", label: "\u65E5\u5386(D)", onSelect: () => setDialog({ kind: "calendar" }) }
      ]
    },
    {
      id: "window",
      label: "\u7A97\u53E3(W)",
      items: [
        { id: "new", label: "\u65B0\u5EFA\u7A97\u53E3(N)", shortcut: "Ctrl+N", onSelect: newSession },
        { id: "cascade", label: "\u5C42\u53E0(C)", checked: layout === "cascade", onSelect: () => setLayout("cascade") },
        { id: "tile", label: "\u5E73\u94FA(T)", checked: layout === "tile", onSelect: () => setLayout("tile") },
        { id: "icons", label: "\u6392\u5217\u56FE\u6807(A)", checked: layout === "tabs", onSelect: () => setLayout("tabs") },
        ...state.sessions.length > 0 ? [null] : [],
        ...state.sessions.map((s, index) => ({
          id: `session-${s.id}`,
          label: `${index + 1} ${s.title} \xB7 ${s.mode === "offline" ? "\u79BB\u7EBF" : s.serverName ?? "\u5728\u7EBF"}${s.status === "connected" ? " \u25CF" : s.status === "closed" ? " \u25CB" : ""}`,
          checked: s.id === state.activeId,
          onSelect: () => client.setActive(s.id)
        }))
      ]
    },
    {
      id: "help",
      label: "\u5E2E\u52A9(H)",
      items: [
        { id: "selfhelp", label: "\u81EA\u52A9\u57F9\u8BAD\uFF08\u5E2E\u52A9\u4E2D\u5FC3\uFF09", onSelect: () => setDialog({ kind: "selfhelp" }) },
        { id: "topics", label: "\u5E2E\u52A9\u4E3B\u9898(H)", onSelect: () => setDialog({ kind: "help" }) },
        { id: "wizard", label: "\u663E\u793A SkyTerm \u5411\u5BFC(W)...", onSelect: () => setDialog({ kind: "wizard" }) },
        { id: "tech", label: "\u6807\u9898\u663E\u793A\u6280\u672F\u53C2\u6570", checked: showTech, onSelect: () => setShowTech((v) => !v) },
        { id: "log", label: "\u663E\u793ALog\u7A97\u53E3", onSelect: openLog },
        null,
        { id: "about", label: "\u5173\u4E8E SkyTerm(A)...", onSelect: () => setDialog({ kind: "about" }) }
      ]
    }
  ];
  const serverProfile = session?.serverId ? cfg.servers.find((s) => s.id === session.serverId) : void 0;
  const titleHost = !session ? "\u672A\u8FDE\u63A5" : session.mode === "offline" ? "\u79BB\u7EBF\u6A21\u62DF\u5668" : `${serverProfile?.host ?? session.serverName ?? "\u5728\u7EBF\u4E3B\u673A"}:${serverProfile?.port ?? ""}`;
  const titleText = `(\u53E3\u4EE4\u7248) - ${titleHost}${session?.account ? ` (\u7528\u6237\u540D: ${session.account})` : ""}${session ? ` - [${session.title}]` : ""}`;
  const techText = session ? ` \xB7 ${cfg.cols}\xD7${cfg.rows} \xB7 ${session.mode} \xB7 ${session.status} \xB7 ${session.id.slice(0, 8)}` : ` \xB7 ${cfg.cols}\xD7${cfg.rows}`;
  const lastLogs = state.logs.slice(-2);
  const logEntries = [
    ...state.logs.map((entry) => ({ ts: entry.ts, source: "client", level: entry.level, text: entry.text })),
    ...hostAudit
  ].sort((a, b) => a.ts - b.ts);
  const startFloatDrag = (0, import_react7.useCallback)((event, sessionId) => {
    if (event.button !== 0) return;
    if (event.target.closest("button")) return;
    const workspace = workspaceRef.current;
    const pane = event.currentTarget.parentElement;
    if (!workspace || !pane) return;
    event.preventDefault();
    client.setActive(sessionId);
    const wsRect = workspace.getBoundingClientRect();
    const paneRect = pane.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const originLeft = paneRect.left - wsRect.left;
    const originTop = paneRect.top - wsRect.top;
    const width = paneRect.width;
    const height = paneRect.height;
    const maxLeft = Math.max(0, wsRect.width - width);
    const maxTop = Math.max(0, wsRect.height - 36);
    const onMove = (ev) => {
      const nx = Math.min(Math.max(0, originLeft + ev.clientX - startX), maxLeft);
      const ny = Math.min(Math.max(0, originTop + ev.clientY - startY), maxTop);
      setFloatingPositions((prev) => ({ ...prev, [sessionId]: { x: nx, y: ny, w: width, h: height } }));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";
  }, [client]);
  const renderPane = (s, index, standalone) => {
    const isActive = s.id === state.activeId;
    const paneTheme = sessionThemes[s.id] ?? theme;
    const floating = layout === "cascade" && !standalone;
    let paneStyle;
    if (floating) {
      const wsRect = workspaceRef.current?.getBoundingClientRect();
      const workspaceW = wsRect?.width || 1e3;
      const workspaceH = wsRect?.height || 560;
      const saved = floatingPositions[s.id];
      const w = saved?.w ?? Math.min(760, Math.max(420, Math.round(workspaceW * 0.72)));
      const h = saved?.h ?? Math.min(560, Math.max(260, Math.round(workspaceH * 0.72)));
      const x = saved?.x ?? Math.min(20 + index * 40, Math.max(0, workspaceW - w));
      const y = saved?.y ?? Math.min(14 + index * 30, Math.max(0, workspaceH - 36));
      paneStyle = { position: "absolute", left: x, top: y, width: w, height: h, zIndex: isActive ? 100 + index : index + 1 };
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      "div",
      {
        className: `skyterm-pane${isActive ? " skyterm-pane-active" : ""}${floating ? " skyterm-pane-floating" : ""}`,
        style: paneStyle,
        onMouseDown: () => {
          if (!isActive) client.setActive(s.id);
          window.setTimeout(() => {
            termApis.current.get(s.id)?.focus();
          }, 30);
        },
        children: [
          !standalone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            "div",
            {
              className: "skyterm-pane-head",
              title: floating ? "\u6309\u4F4F\u62D6\u52A8\u79FB\u52A8\u7A97\u53E3" : void 0,
              onMouseDown: floating ? (event) => startFloatDrag(event, s.id) : void 0,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-pane-dot", "data-status": s.status }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-pane-title", children: [
                  index + 1,
                  " ",
                  s.title
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-pane-status", children: statusLabel(s.status) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-pane-close", "aria-label": `\u5173\u95ED ${s.title}`, onClick: (e) => {
                  e.stopPropagation();
                  void client.closeSession(s.id);
                }, children: "\xD7" })
              ]
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-canvas-wrap", style: { background: paneTheme.background }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            TerminalCanvas,
            {
              output: s.output,
              theme: paneTheme,
              fontSize: sessionAppearance[s.id]?.fontSize ?? cfg.fontSize,
              cols: cfg.cols,
              rows: cfg.rows,
              sessionId: s.id,
              clearKey: isActive ? clearKey : void 0,
              interactive: isActive && s.status === "connected",
              tabStops,
              onSubmit: (line) => {
                void client.send(s.id, line);
              },
              onCursor: isActive ? (row, col) => setCursor({ row, col }) : void 0,
              onOverwriteChange: isActive ? setOverwrite : void 0,
              onApi: (api) => {
                if (api) termApis.current.set(s.id, api);
                else termApis.current.delete(s.id);
              },
              onGridClick: placeMode?.sessionId === s.id ? (row, col) => onGridClick(s.id, row, col) : void 0
            }
          ) })
        ]
      },
      s.id
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-panel", "data-skin": skin, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-titlebar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-brand-mark", "aria-hidden": "true", children: ">_" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-brand-name", children: "SkyTerm" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-titletext", children: [
        titleText,
        showTech ? techText : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "select",
        {
          className: "skyterm-select skyterm-titlebar-select",
          value: skin,
          onChange: (e) => updateSkin(e.target.value),
          "aria-label": "\u7EC8\u7AEF\u76AE\u80A4",
          children: SKINS2.map((s) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: s, children: SKIN_LABELS2[s] }, s))
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(MenuBar, { menus, onAfterAction: restoreTerminalFocus }),
    view.toolbar ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Toolbar, { connected, hasSession: session !== void 0, onAction: (action) => {
      onToolbar(action);
      restoreTerminalFocus();
    } }) : null,
    state.sessions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-tabs", role: "tablist", "aria-label": "\u4F1A\u8BDD\u7A97\u53E3", children: [
      state.sessions.map((s, index) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          role: "tab",
          "aria-selected": s.id === state.activeId,
          className: "skyterm-tab",
          "data-active": s.id === state.activeId,
          onClick: () => client.setActive(s.id),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-tab-dot", "data-status": s.status }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-tab-label", children: [
              index + 1,
              " ",
              s.title
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "button",
              {
                type: "button",
                className: "skyterm-tab-close",
                "aria-label": `\u5173\u95ED ${s.title}`,
                onClick: (e) => {
                  e.stopPropagation();
                  void client.closeSession(s.id);
                },
                children: "\xD7"
              }
            )
          ]
        },
        s.id
      )),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-tab-add", title: "\u65B0\u5EFA\u7A97\u53E3 (Ctrl+N)", "aria-label": "\u65B0\u5EFA\u7A97\u53E3", onClick: newSession, children: "\uFF0B" })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-workspace-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          ref: workspaceRef,
          className: `skyterm-workspace${layout !== "tabs" && state.sessions.length > 0 ? " skyterm-workspace-multi" : ""}`,
          "data-layout": layout,
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) restoreTerminalFocus();
          },
          children: [
            state.sessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-emptystate", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-emptystate-mark", "aria-hidden": "true", children: ">_" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "skyterm-emptystate-title", children: "SkyTerm \xB7 ETERM \u7EC8\u7AEF\u5DE5\u4F5C\u53F0" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "skyterm-emptystate-desc", children: "\u79BB\u7EBF\u7EC3\u4E60\u5373\u5F00\u5373\u7528\uFF0C\u6216\u8FDE\u63A5\u5DF2\u767B\u8BB0\u7684\u8FDC\u7A0B\u4E3B\u673A\u529E\u7406\u5728\u7EBF\u4E1A\u52A1\u3002" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-emptystate-actions", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: () => {
                  void client.connect({ mode: "offline", cols: cfg.cols, rows: cfg.rows });
                }, children: "\u5F00\u59CB\u79BB\u7EBF\u7EC3\u4E60" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => setDialog({ kind: "connection" }), children: "\u8FDE\u63A5\u901A\u4FE1\u670D\u52A1\u5668\u2026" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => setDialog({ kind: "wizard" }), children: "\u65B0\u624B\u5411\u5BFC" })
              ] })
            ] }) : layout === "tabs" && session ? renderPane(session, state.sessions.findIndex((s) => s.id === session.id), true) : state.sessions.map((s, index) => renderPane(s, index, false)),
            placeMode ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-place-banner", children: [
              "\u8BF7\u5728\u7EC8\u7AEF\u753B\u9762\u4E2D\u70B9\u51FB\u653E\u7F6E ",
              placeMode.kind === "soe" ? "SOE" : "TAB STOP",
              "\uFF08Esc \u53D6\u6D88\uFF09"
            ] }) : null
          ]
        }
      ),
      view.info ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("aside", { className: "skyterm-infobar", "aria-label": "\u4FE1\u606F\u680F", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-infobar-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-infobar-tabs", role: "tablist", children: ["\u9152\u5E97", "\u79DF\u8F66", "\u822A\u7A7A\u516C\u53F8"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": infoTab === tab,
              className: "skyterm-infobar-tab",
              "data-active": infoTab === tab,
              onClick: () => setInfoTab(tab),
              children: tab
            },
            tab
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-iconbtn", "aria-label": "\u5173\u95ED\u4FE1\u606F\u680F", onClick: () => toggleView("info"), children: "\xD7" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-infobar-body", children: infoTab === "\u822A\u7A7A\u516C\u53F8" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-infobar-hint", children: [
            "\u70B9\u51FB\u822A\u53F8\u884C\u63D2\u5165 ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("code", { children: "CO:\u4EE3\u7801" }),
            " \u67E5\u8BE2\u6307\u4EE4"
          ] }),
          AIRLINES.map(([code, name]) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: "skyterm-airline", onClick: () => insertText(`CO:${code}`), children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-airline-code", children: code }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: name })
          ] }, code))
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-empty skyterm-infobar-empty", children: [
          infoTab,
          "\u4FE1\u606F\u6E90\u672A\u63A5\u5165\u3002",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
          "eTerm \u7684",
          infoTab,
          "\u5185\u5BB9\u7531\u7B2C\u4E09\u65B9\u8BA2\u9605\u63D0\u4F9B\uFF0CSkyTerm \u5F53\u524D\u7248\u672C\u4E0D\u5305\u542B\u8BE5\u6570\u636E\u6E90\u3002"
        ] }) })
      ] }) : null
    ] }),
    view.messages ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-messagebar", "aria-label": "\u6D88\u606F\u680F", children: lastLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-messagebar-empty", children: "\u6D88\u606F\u680F\uFF1A\u6682\u65E0\u6D88\u606F" }) : lastLogs.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-messagebar-line", "data-level": entry.level, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-messagebar-time", children: new Date(entry.ts).toLocaleTimeString("zh-CN", { hour12: false }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: entry.text })
    ] }, `${entry.ts}-${idx}`)) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-quick", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-quick-label", children: session?.mode === "online" ? "\u5E38\u7528\u6307\u4EE4" : "\u79BB\u7EBF\u7EC3\u4E60" }),
      (session?.mode === "online" ? ["AV:PEKSHA/27DEC", "RT:H3K2LM", "DETR:TN/999-1234567890", "SY:CA123/27DEC", "PD:ALL"] : ["AV:PEKSHA/27DEC", "RT:H3K2LM", "PAT:A*CNY", "SY:CA123/27DEC", "PD:ALL"]).map((command) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "button",
        {
          type: "button",
          className: "skyterm-chip",
          title: `\u586B\u5165\u9ED1\u5C4F\u8F93\u5165\u884C\uFF1A${command}\uFF08\u6309 Enter \u53D1\u9001\uFF09`,
          disabled: !connected,
          onClick: () => {
            const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
            if (api) {
              api.setInputLine(command);
              client.log(`\u5DF2\u586B\u5165\u9ED1\u5C4F\u8F93\u5165\u884C\uFF1A${command}\uFF08\u6309 Enter \u53D1\u9001\uFF09`);
            }
          },
          children: command
        },
        command
      )),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "button",
        {
          type: "button",
          className: "skyterm-chip skyterm-history-btn",
          title: "\u5386\u53F2\u6307\u4EE4\uFF1A\u70B9\u51FB\u56DE\u586B\u5230\u7EC8\u7AEF\u8F93\u5165\u884C\uFF08\u7EC8\u7AEF\u5185 \u2191\u2193 \u4E5F\u53EF\u7FFB\u9605\uFF09",
          onClick: () => setHistoryOpen((v) => !v),
          children: "\u5386\u53F2 \u25BE"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-chip skyterm-chip-ghost", title: "\u6E05\u5C4F", onClick: () => setClearKey((k) => k + 1), children: "\u6E05\u5C4F" }),
      historyOpen ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-history", role: "menu", "aria-label": "\u5386\u53F2\u6307\u4EE4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-history-head", children: "\u5386\u53F2\u6307\u4EE4 \xB7 \u70B9\u51FB\u56DE\u586B\u5230\u7EC8\u7AEF\u8F93\u5165\u884C" }),
        loadHistory().slice(0, 30).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-history-empty", children: "\u6682\u65E0\u5386\u53F2\u3002\u5728\u7EC8\u7AEF\u8F93\u5165\u6307\u4EE4\u540E\u56DE\u8F66\u5373\u53EF\u8BB0\u5F55\u3002" }) : loadHistory().slice(0, 30).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "skyterm-history-item",
            onClick: () => {
              const api = state.activeId ? termApis.current.get(state.activeId) : void 0;
              if (api) api.setInputLine(item);
              setHistoryOpen(false);
            },
            children: item
          },
          `${idx}-${item}`
        ))
      ] }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-statusbar", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", title: printerInfo?.detail ?? "\u6B63\u5728\u68C0\u6D4B\u672C\u673A\u6253\u5370\u673A", children: [
        "\u7CFB\u7EDF\u6253\u5370\u673A ",
        printerInfo ? printerInfo.systemPrinter ?? "\u672A\u5B9A\u4E49" : "\u68C0\u6D4B\u4E2D\u2026"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "\u672C\u5730\u6253\u5370\u673A\u72B6\u6001:",
        printerInfo?.localStatus ?? "\u68C0\u6D4B\u4E2D\u2026"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "\u672C\u5730\u6253\u5370\u673A\u7AEF\u53E3:",
        printerInfo?.port ?? "\u2014"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "\u672C\u5730\u6253\u5370\u673A\u7C7B\u578B:",
        printerInfo?.type ?? "\u2014"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-status-seg", children: connected ? "\u952E\u76D8\u53EF\u7528" : "\u952E\u76D8\u9501\u5B9A" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "\u884C: ",
        session ? cursor.row : 0
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "\u5217: ",
        session ? cursor.col : 0
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-status-seg", children: overwrite ? "\u6539\u5199" : "\u63D2\u5165" }),
      soe && soe.sessionId === state.activeId ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "SOE \u884C",
        soe.row,
        " \u5217",
        soe.col
      ] }) : null,
      tabStops.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "skyterm-status-seg", children: [
        "TAB ",
        tabStops.join(",")
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-status-seg skyterm-status-conn", "data-connected": connected, children: session ? session.status === "connected" ? session.mode === "online" ? "\u5DF2\u8FDE\u63A5\u670D\u52A1\u5668" : "\u5DF2\u8FDE\u63A5\u79BB\u7EBF\u6A21\u62DF\u5668" : statusLabel(session.status) : "\u672A\u8FDE\u63A5" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "input",
      {
        ref: fileInputRef,
        type: "file",
        accept: "application/json,.json",
        style: { display: "none" },
        onChange: (e) => {
          const file = e.target.files?.[0];
          if (file) void importParamsFile(file);
          e.target.value = "";
        }
      }
    ),
    dialog?.kind === "connection" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      ConnectionDialog,
      {
        initialMode: cfg.servers.length > 0 ? "online" : cfg.defaultMode,
        servers: cfg.servers,
        onClose: () => setDialog(void 0),
        onConnect: connectRequest
      }
    ) : null,
    dialog?.kind === "printPreview" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      PrintPreviewDialog,
      {
        text: dialog.text,
        onClose: () => setDialog(void 0),
        onPrint: () => {
          printText(dialog.text);
          setDialog(void 0);
        }
      }
    ) : null,
    dialog?.kind === "notepad" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NotepadDialog, { onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "calculator" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CalculatorDialog, { onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "calendar" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CalendarDialog, { onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "batch" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BatchDialog, { running: batchRunning, onClose: () => setDialog(void 0), onStart: startBatch, onStop: stopBatch }) : null,
    dialog?.kind === "names" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NamesImportDialog, { onClose: () => setDialog(void 0), onSend: (command) => {
      sendLine(command);
      setDialog(void 0);
    } }) : null,
    dialog?.kind === "params" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SystemParamsDialog,
      {
        params: sysParams,
        onClose: () => setDialog(void 0),
        onSave: saveSysParams,
        onInsert: insertText
      }
    ) : null,
    dialog?.kind === "wizard" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      WizardDialog,
      {
        serverCount: cfg.servers.length,
        onClose: () => setDialog(void 0),
        onOffline: () => {
          void client.connect({ mode: "offline", cols: cfg.cols, rows: cfg.rows });
        },
        onOpenConnection: () => setDialog({ kind: "connection" })
      }
    ) : null,
    dialog?.kind === "about" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AboutDialog, { version: APP_VERSION, onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "plugin" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      PluginDialog,
      {
        onClose: () => setDialog(void 0),
        onPrint: printActive,
        onEmail: sendMail,
        onFax: () => client.log("\u4F20\u771F\u672A\u914D\u7F6E\uFF1A\u9700\u8981\u5916\u63A5\u4F20\u771F\u7F51\u5173 / \u8C03\u5236\u89E3\u8C03\u5668", "warn")
      }
    ) : null,
    dialog?.kind === "log" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LogDialog, { entries: logEntries, onClose: () => setDialog(void 0), onRefresh: () => {
      void refreshAudit();
    } }) : null,
    dialog?.kind === "help" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HelpDialog, { onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "selfhelp" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SelfHelpDialog, { onClose: () => setDialog(void 0) }) : null,
    dialog?.kind === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Dialog, { title: "SkyTerm \u8BBE\u7F6E", onClose: () => {
      setDialog(void 0);
      void client.refreshConfig().then((c) => {
        setCfg(c);
        setSkin(c.skin);
      });
    }, width: 900, className: "skyterm-settings-modal", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-settings-dialog", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SkyTermSettings, { client, t }) }) }) : null,
    dialog?.kind === "paramsettings" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      ParamSettingsDialog,
      {
        initialPage: dialog.page,
        onClose: () => setDialog(void 0),
        onLog: (text) => client.log(text),
        onAppearance: (appearance) => {
          const sid = state.activeId;
          if (!sid) return;
          setSessionAppearance((prev) => ({ ...prev, [sid]: appearance }));
          client.log(`\u5B57\u4F53/\u989C\u8272\u5DF2\u5E94\u7528\u5230\u5F53\u524D\u4F1A\u8BDD\uFF1A${appearance.foreground} / ${appearance.background} / ${appearance.fontSize}px`);
        }
      }
    ) : null,
    dialog?.kind === "lcc" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      LccDialog,
      {
        onClose: () => setDialog(void 0),
        onInsert: (command) => {
          insertText(command);
        }
      }
    ) : null,
    dialog?.kind === "gp" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(GpDialog, { onClose: () => setDialog(void 0), onInsert: insertText, onLog: (text) => client.log(text) }) : null,
    exitConfirm ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-modal-backdrop", role: "presentation", onMouseDown: (e) => {
      if (e.target === e.currentTarget) setExitConfirm(false);
    }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-modal", role: "dialog", "aria-modal": "true", "aria-label": "\u9000\u51FA SkyTerm", style: { maxWidth: 400 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-modal-head", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "skyterm-modal-title", children: "\u9000\u51FA SkyTerm" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-modal-body", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "skyterm-card-desc", children: [
        "\u5C06\u65AD\u5F00\u5E76\u5173\u95ED\u5168\u90E8 ",
        state.sessions.length,
        " \u4E2A\u4F1A\u8BDD\uFF0C\u5E76\u8FD4\u56DE DSH \u4F1A\u8BDD\u89C6\u56FE\u3002\u672A\u5C01\u53E3\u7684 PNR \u4FEE\u6539\u4E0D\u4F1A\u4FDD\u5B58\u3002"
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-modal-foot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn", onClick: () => setExitConfirm(false), children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: () => {
          setExitConfirm(false);
          void exitAll();
        }, children: "\u9000\u51FA" })
      ] })
    ] }) }) : null
  ] });
}
function NamesImportDialog({ onClose, onSend }) {
  const [text, setText] = (0, import_react7.useState)("WANG/LI\nZHANG/SAN");
  const [error, setError] = (0, import_react7.useState)(void 0);
  const submit = () => {
    const names2 = text.split("\n").map((line) => line.trim()).filter((line) => line.length > 0);
    if (names2.length === 0) {
      setError("\u8BF7\u8F93\u5165\u81F3\u5C11\u4E00\u4E2A\u59D3\u540D\uFF0C\u6BCF\u884C\u4E00\u4E2A\uFF0C\u683C\u5F0F\uFF1A\u59D3/\u540D\uFF08\u5982 WANG/LI\uFF09");
      return;
    }
    const invalid = names2.find((name) => !/^[A-Za-z\u4e00-\u9fa5]+\/[A-Za-z\u4e00-\u9fa5]+$/.test(name));
    if (invalid) {
      setError(`\u59D3\u540D\u683C\u5F0F\u65E0\u6548\uFF1A\u300C${invalid}\u300D\uFF0C\u5E94\u4E3A \u59D3/\u540D\uFF0C\u5982 WANG/LI`);
      return;
    }
    const command = `NM:${names2.map((name, index) => `${index + 1}${name.toUpperCase()}`).join(" ")}`;
    setError(void 0);
    onSend(command);
  };
  const names = text.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
  const preview = names.length > 0 && !names.some((n) => !/^[A-Za-z\u4e00-\u9fa5]+\/[A-Za-z\u4e00-\u9fa5]+$/.test(n)) ? `NM:${names.map((name, index) => `${index + 1}${name.toUpperCase()}`).join(" ")}` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    Dialog,
    {
      title: "\u6279\u91CF\u5BFC\u5165\u59D3\u540D",
      onClose,
      width: 560,
      footer: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-dialog-meta", children: "\u5C06\u751F\u6210 NM \u59D3\u540D\u7EC4\u6307\u4EE4\u5E76\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn", onClick: onClose, children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "skyterm-btn skyterm-btn-primary", onClick: submit, children: "\u5BFC\u5165\u5E76\u53D1\u9001" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-form-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "skyterm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-field-label", children: "\u6BCF\u884C\u4E00\u4E2A\u65C5\u5BA2\u59D3\u540D\uFF0C\u683C\u5F0F\uFF1A\u59D3/\u540D\uFF08\u5982 WANG/LI\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("textarea", { className: "skyterm-textarea", rows: 6, value: text, spellCheck: false, onChange: (e) => {
            setText(e.target.value);
            setError(void 0);
          } })
        ] }),
        error ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skyterm-form-error", children: error }) : null,
        preview ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skyterm-commandpreview", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "skyterm-quick-label", children: "\u9884\u89C8" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("code", { children: preview })
        ] }) : null
      ] })
    }
  );
}

// src/client/locale.ts
var zh = {
  panel: "SkyTerm",
  title: "SkyTerm \u7EC8\u7AEF",
  description: "ETERM \u9ED1\u5C4F\u4EFF\u771F\u7EC8\u7AEF",
  settings: "SkyTerm \u8BBE\u7F6E",
  servers: "\u8FDC\u7A0B\u670D\u52A1\u5668",
  addServer: "\u65B0\u589E\u670D\u52A1\u5668",
  serverName: "\u540D\u79F0",
  serverHost: "\u4E3B\u673A\u5730\u5740",
  serverPort: "\u7AEF\u53E3",
  serverProtocol: "\u534F\u8BAE",
  defaultMode: "\u9ED8\u8BA4\u6A21\u5F0F",
  modeOffline: "\u79BB\u7EBF\u7EC3\u4E60",
  modeOnline: "\u5728\u7EBF\u4E1A\u52A1",
  cols: "\u5217\u6570",
  rows: "\u884C\u6570",
  skin: "\u76AE\u80A4",
  fontSize: "\u5B57\u53F7",
  auditEnabled: "\u542F\u7528\u5BA1\u8BA1\u65E5\u5FD7",
  connect: "\u8FDE\u63A5",
  disconnect: "\u65AD\u5F00",
  cancel: "\u53D6\u6D88",
  clear: "\u6E05\u5C4F",
  selectServer: "\u9009\u62E9\u670D\u52A1\u5668",
  status: "\u72B6\u6001",
  statusIdle: "\u672A\u8FDE\u63A5",
  statusConnecting: "\u8FDE\u63A5\u4E2D",
  statusConnected: "\u5DF2\u8FDE\u63A5",
  statusReconnecting: "\u91CD\u8FDE\u4E2D",
  statusClosed: "\u5DF2\u65AD\u5F00",
  statusError: "\u9519\u8BEF",
  commandPlaceholder: "\u8F93\u5165 ETERM \u6307\u4EE4\uFF0C\u5982 AV:PEKSHA/27DEC",
  noServers: "\u5C1A\u672A\u914D\u7F6E\u670D\u52A1\u5668\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u6DFB\u52A0",
  offlineHint: "\u79BB\u7EBF\u7EC3\u4E60\u6A21\u5F0F \u2014 \u4E0D\u8FDE\u63A5\u771F\u5B9E\u4E3B\u673A",
  quickCommands: "\u5E38\u7528",
  hintTab: "Tab \u8865\u5168",
  hintHistory: "\u2191\u2193 \u5386\u53F2",
  hintEnter: "Enter \u6267\u884C",
  offlineLabel: "\u79BB\u7EBF\u6A21\u62DF\u5668",
  onlineLabel: "\u5728\u7EBF\u4E3B\u673A",
  disconnectedHint: "\u672A\u8FDE\u63A5 \u2014 \u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u8FDE\u63A5\u300D\u5F00\u59CB"
};
var en = {
  panel: "SkyTerm",
  title: "SkyTerm Terminal",
  description: "ETERM black-screen terminal emulator",
  settings: "SkyTerm Settings",
  servers: "Remote Servers",
  addServer: "Add Server",
  serverName: "Name",
  serverHost: "Host",
  serverPort: "Port",
  serverProtocol: "Protocol",
  defaultMode: "Default Mode",
  modeOffline: "Offline Practice",
  modeOnline: "Online Business",
  cols: "Columns",
  rows: "Rows",
  skin: "Skin",
  fontSize: "Font Size",
  auditEnabled: "Enable Audit Log",
  connect: "Connect",
  disconnect: "Disconnect",
  cancel: "Cancel",
  clear: "Clear",
  selectServer: "Select a server",
  status: "Status",
  statusIdle: "Idle",
  statusConnecting: "Connecting",
  statusConnected: "Connected",
  statusReconnecting: "Reconnecting",
  statusClosed: "Closed",
  statusError: "Error",
  commandPlaceholder: "Type an ETERM command, e.g. AV:PEKSHA/27DEC",
  noServers: "No servers configured. Add one in Settings first.",
  offlineHint: "Offline practice mode \u2014 no real host connection",
  quickCommands: "Quick",
  hintTab: "Tab complete",
  hintHistory: "\u2191\u2193 history",
  hintEnter: "Enter run",
  offlineLabel: "Offline simulator",
  onlineLabel: "Online host",
  disconnectedHint: "Not connected \u2014 click Connect to start"
};

// src/client/index.ts
var import_jsx_runtime10 = require("react/jsx-runtime");
var NS = "skyterm";
var PANEL_ID = "skyterm";
var inject = ["slots", "locale", "theme", "layout"];
function SkyTermIcon({ size }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M6 9l2.5 3L6 15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M12 15h5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  ] });
}
function injectStyles() {
  const style = document.createElement("style");
  style.textContent = `${xterm_default}
${SKYTERM_CSS}`;
  document.head.appendChild(style);
}
function apply(ctx) {
  injectStyles();
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "skyterm: dictionaries");
  const client = new SkyTermClient();
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.slots.inject("main", function* () {
    yield ctx.slots.register({
      name: "main",
      key: PANEL_ID,
      locale: NS,
      inject: () => ({ client, onExit: () => ctx.layout.selectPanel(null) })
    }, SkyTermPanel);
  }), "skyterm: main panel");
  ctx.effect(() => ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 50,
    label: () => t("panel"),
    locale: NS
  }, SkyTermIcon)), "skyterm: sidebar entry");
  ctx.effect(() => ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "skyterm",
    order: 50,
    label: () => t("settings"),
    locale: NS,
    inject: () => ({ client })
  }, SkyTermSettings)), "skyterm: settings");
}

    return module.exports
  },
})
