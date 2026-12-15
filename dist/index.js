import { createRequire } from "node:module"; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = Symbol.for("yaml.alias");
    var DOC = Symbol.for("yaml.document");
    var MAP = Symbol.for("yaml.map");
    var PAIR = Symbol.for("yaml.pair");
    var SCALAR = Symbol.for("yaml.scalar");
    var SEQ = Symbol.for("yaml.seq");
    var NODE_TYPE = Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = Symbol("break visit");
    var SKIP = Symbol("skip children");
    var REMOVE = Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    function visit_(key, node, visitor, path) {
      const ctrl = callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visit_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path) {
      const ctrl = await callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visitAsync_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node, visitor, path) {
      if (typeof visitor === "function")
        return visitor(key, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path);
      return void 0;
    }
    function replaceNode(key, path, node) {
      const parent = path[path.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit;
    exports.visitAsync = visitAsync;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name2 = parts.shift();
        switch (name2) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name2}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name2 = `${prefix}${i}`;
        if (!exclude.has(name2))
          return name2;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count: count2, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count2);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const { anchors: anchors2, doc, maxAliasCount } = ctx;
        const source = this.resolve(doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        let data = anchors2.get(source);
        if (!data) {
          toJS.toJS(source, null, ctx);
          data = anchors2.get(source);
        }
        if (data?.res === void 0) {
          const msg = "This should not happen: Alias anchor was not resolved?";
          throw new ReferenceError(msg);
        }
        if (maxAliasCount >= 0) {
          data.count += 1;
          if (data.aliasCount === 0)
            data.aliasCount = getAliasCount(doc, source, anchors2);
          if (data.count * data.aliasCount > maxAliasCount) {
            const msg = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(msg);
          }
        }
        return data.res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count2 = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count2)
            count2 = c;
        }
        return count2;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports.createNode = createNode;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          const [key, ...rest] = path;
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key);
        const node = this.get(key, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.has(key);
        const node = this.get(key, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        const [key, ...rest] = path;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text.length <= endStep)
        return text;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text;
      if (onFold)
        onFold();
      let res = text.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold2 = folds[i2];
        const end2 = folds[i2 + 1] || text.length;
        if (fold2 === 0)
          res = `
${indent}${text.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold2])
            res += `${text[fold2]}\\`;
          res += `
${indent}${text.slice(fold2 + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text[++i];
        } else {
          do {
            ch = text[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code2 = json.substr(i + 2, 4);
                switch (code2) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code2.substr(0, 2) === "00")
                      str += "\\x" + code2.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name2 = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name2} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key))
            map.set(key, value2);
        } else if (map instanceof Set) {
          map.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
          Object.defineProperty(map, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent}${line}` : "\n";
        }
      }
      if (comment) {
        str += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
        if (i < items.length - 1) {
          str += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str += ",";
          }
        }
        if (comment)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment));
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent}${line}` : "\n";
          return `${str}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key, value] of obj)
            add(key, value);
        } else if (obj && typeof obj === "object") {
          for (const key of Object.keys(obj))
            add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node.minFractionDigits = str.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key, value;
          if (identity.isPair(pair)) {
            key = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key, ctx);
          } else {
            key = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        if (identity.isPair(key))
          pair = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair = new Pair.Pair(key.key, null);
        else
          pair = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        const pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name2) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name2 || prev.has(name2) ? anchors.findNewAnchor(name2 || "a", prev) : name2;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        if (Collection.isEmptyPath(path)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        if (Collection.isEmptyPath(path))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        if (Collection.isEmptyPath(path))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        if (Collection.isEmptyPath(path)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count: count2, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count2);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name2, pos, code2, message) {
        super();
        this.name = name2;
        this.code = code2;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code2, message) {
        super("YAMLParseError", pos, code2, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code2, message) {
        super("YAMLWarning", pos, code2, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count2 = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
          count2 = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count2);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep: sep2, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep2?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep2) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep2 ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep2, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep2 = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep2 + cb;
              sep2 = "";
              break;
            }
            case "newline":
              if (comment)
                sep2 += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep: sep2, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep2?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep2 && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep2 && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep2, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep2 ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep2)
                for (const st of sep2) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep2, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name2 = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name2} must end with a ${expectedEnd}` : `${name2} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports.composeCollection = composeCollection;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent;
      let offset = scalar.offset + header.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep2 = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep2 + indent.slice(trimIndent) + content;
          sep2 = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep2 === " ")
            sep2 = "\n";
          else if (!prevMoreIndented && sep2 === "\n")
            sep2 = "\n\n";
          value += sep2 + indent.slice(trimIndent) + content;
          sep2 = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep2 === "\n")
            value += "\n";
          else
            sep2 = "\n";
        } else {
          value += sep2 + content;
          sep2 = " ";
          prevMoreIndented = false;
        }
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code2, msg) => onError(offset + rel, code2, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return foldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return foldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function foldLines(source) {
      let first, line;
      try {
        first = new RegExp("(.*?)(?<![ 	])[ 	]*\r?\n", "sy");
        line = new RegExp("[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?\n", "sy");
      } catch {
        first = /(.*?)[ \t]*\r?\n/sy;
        line = /[ \t]*(.*?)[ \t]*\r?\n/sy;
      }
      let match = first.exec(source);
      if (!match)
        return source;
      let res = match[1];
      let sep2 = " ";
      let pos = first.lastIndex;
      line.lastIndex = pos;
      while (match = line.exec(source)) {
        if (match[1] === "") {
          if (sep2 === "\n")
            res += sep2;
          else
            sep2 = "\n";
        } else {
          res += sep2 + match[1];
          sep2 = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep2 + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold: fold2, offset } = foldNewline(source, i);
          res += fold2;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold2 = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold2 += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold2)
        fold2 = " ";
      return { fold: fold2, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "\x85",
      // Unicode next line
      _: "\xA0",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code2 = ok ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code2);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code2, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code2, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code2, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code2, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code2, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code2, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep: sep2, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep2)
        for (const st of sep2)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = Symbol("break visit");
    var SKIP = Symbol("skip children");
    var REMOVE = Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path) => {
      let item = cst;
      for (const [field, index] of path) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path) => {
      const parent = visit.itemAtPath(cst, path.slice(0, -1));
      const field = path[path.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
    }
    exports.visit = visit;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next = this.buffer[indent + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list2, type) {
      for (let i = 0; i < list2.length; ++i)
        if (list2[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list2) {
      for (let i = 0; i < list2.length; ++i) {
        switch (list2[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
      else
        for (let i = 0; i < source.length; ++i)
          target.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep2;
          if (scalar.end) {
            sep2 = scalar.end;
            sep2.push(this.sourceToken);
            delete scalar.end;
          } else
            sep2 = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep: sep2 }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep2 = it.sep;
                  sep2.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep: sep2 }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep2 = fc.end.splice(1, fc.end.length);
            sep2.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep: sep2 }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse2(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse2;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument;
    exports.stringify = stringify;
  }
});

// ../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "../../../../../../../../../Users/ohansemmanuel/Documents/dev/coldtea/node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit.visit;
    exports.visitAsync = visit.visitAsync;
  }
});

// src/main.ts
import { join as join2 } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync as spawnSync3 } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import {
  appendFileSync,
  existsSync,
  mkdirSync as mkdirSync2,
  readFileSync as readFileSync4,
  rmSync as rmSync3
} from "node:fs";

// ../ui/src/bobaAdapters/BobaCommand.ts
var BOBA_TEST_COMMAND = "BOBA_TEST_COMMAND";

// src/environment.ts
var DROPPED_PREFIXES = ["INPUT_", "ACTIONS_", "STATE_"];
var DROPPED_NAMES = /* @__PURE__ */ new Set([
  "GITHUB_TOKEN",
  "RUNNER_TRACKING_ID",
  BOBA_TEST_COMMAND
]);
var OIDC_REQUEST_NAMES = [
  "ACTIONS_ID_TOKEN_REQUEST_URL",
  "ACTIONS_ID_TOKEN_REQUEST_TOKEN"
];
function jobEnvironment(environment, secrets, oidc = false) {
  const hidden = new Set(secrets.filter(Boolean));
  return Object.fromEntries(
    Object.entries(environment).filter(
      (entry) => typeof entry[1] === "string" && (oidc && OIDC_REQUEST_NAMES.includes(entry[0]) || !DROPPED_NAMES.has(entry[0]) && !DROPPED_PREFIXES.some((prefix) => entry[0].startsWith(prefix)) && !hidden.has(entry[1]))
    )
  );
}
function suiteEnvironment(environment, suiteCommand, stepCommand) {
  const clean2 = { ...environment };
  delete clean2[BOBA_TEST_COMMAND];
  const command = suiteCommand || stepCommand;
  if (command) clean2[BOBA_TEST_COMMAND] = command;
  return clean2;
}

// src/reporters.ts
function trueOrFalse(environment, name2, fallback) {
  const value = environment[`INPUT_${name2.toUpperCase()}`]?.trim() ?? "";
  switch (value.toLowerCase()) {
    case "":
      return fallback;
    case "true":
      return true;
    case "false":
      return false;
    default:
      throw new Error(`${name2} is true or false, not ${value}`);
  }
}
function reporterInputs(environment) {
  const configReporters = trueOrFalse(environment, "config-reporters", true);
  const oidc = trueOrFalse(environment, "reporter-oidc", false);
  return { configReporters, oidc: configReporters && oidc };
}
function commandData(text) {
  return text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
}
function reporterWarningCommands(warnings, mask) {
  return warnings.map((line) => `::warning::${commandData(mask(line))}`);
}

// src/shellWords.ts
function shellWords(text, name2 = "args") {
  const words = [];
  let word = null;
  let quote = null;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quote === "'") {
      if (char === "'") quote = null;
      else word += char;
    } else if (quote === '"') {
      if (char === '"') quote = null;
      else if (char === "\\" && /[$`"\\]/.test(text[index + 1] ?? "")) {
        index += 1;
        word += text[index];
      } else word += char;
    } else if (char === "\\" && index + 1 < text.length) {
      index += 1;
      word = (word ?? "") + text[index];
    } else if (char === "'" || char === '"') {
      quote = char;
      word ??= "";
    } else if (/\s/.test(char)) {
      if (word !== null) words.push(word);
      word = null;
    } else {
      word = (word ?? "") + char;
    }
  }
  if (quote) throw new Error(`${name2} has an unclosed ${quote}`);
  if (word !== null) words.push(word);
  return words;
}

// src/outputs.ts
import { spawnSync } from "node:child_process";
import {
  constants,
  copyFileSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync as rmSync2,
  writeFileSync
} from "node:fs";
import {
  basename,
  dirname,
  extname,
  isAbsolute,
  join,
  normalize,
  relative,
  sep
} from "node:path";

// src/download.ts
import { Readable } from "node:stream";
import { randomUUID } from "node:crypto";
import { pipeline } from "node:stream/promises";
import { createWriteStream, renameSync, rmSync } from "node:fs";
async function writeArchive(body, destination) {
  const part = `${destination}.${randomUUID()}.part`;
  try {
    await pipeline(
      Readable.fromWeb(body),
      createWriteStream(part, { flags: "wx", mode: 384 })
    );
    renameSync(part, destination);
  } finally {
    rmSync(part, { force: true });
  }
}

// src/outputs.ts
function leftOutOf(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (typeof entry !== "object" || entry === null) return [];
    const report = Reflect.get(entry, "report");
    const reason = Reflect.get(entry, "reason");
    const path = Reflect.get(entry, "path");
    if (report !== "html" && report !== "json" && report !== "junit" || reason !== "too_large" && reason !== "not_checked" && reason !== "not_copied")
      return [];
    return [{ report, reason, ...typeof path === "string" ? { path } : {} }];
  });
}
function outputsInput(text) {
  return text.split("\n").map((line) => line.trim()).filter(Boolean);
}
function handedOf(header) {
  if (!header) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(header));
    if (typeof parsed !== "object" || parsed === null) return null;
    const list2 = (key) => {
      const value = Reflect.get(parsed, key);
      return Array.isArray(value) ? value.filter((each) => typeof each === "string") : [];
    };
    const count2 = (key) => {
      const value = Reflect.get(parsed, key);
      return typeof value === "number" ? value : 0;
    };
    const state = Reflect.get(parsed, "state");
    if (state !== "ready" && state !== "none" && state !== "withheld" && state !== "too_large")
      return null;
    const withheld = Reflect.get(parsed, "withheld");
    return {
      state,
      ...withheld === "holds_value" || withheld === "not_checked" ? { withheld } : {},
      files: count2("files"),
      bytes: count2("bytes"),
      folders: list2("folders"),
      refused: list2("refused"),
      collisions: list2("collisions"),
      cleaned: list2("cleaned"),
      refusedCount: count2("refusedCount"),
      collisionCount: count2("collisionCount"),
      leftOut: leftOutOf(Reflect.get(parsed, "leftOut"))
    };
  } catch {
    return null;
  }
}
var megabytes = (bytes2) => `${(bytes2 / 1048576).toFixed(1)} MB`;
var listed = (few, all) => few.join(", ") + (all > few.length ? ` and ${all - few.length} more` : "");
function withheldLine(reason) {
  switch (reason) {
    case "holds_value":
      return "Boba kept the files the suite wrote: one of them holds a value Boba masks in the report";
    case "not_checked":
      return "Boba kept the files the suite wrote: they could not be read whole for values Boba masks in the report";
    case void 0:
      return "Boba kept the files the suite wrote: they may hold values Boba masks in the report";
    default: {
      const never = reason;
      throw new Error(`Unknown withheld reason ${String(never)}`);
    }
  }
}
function outputsLines(handed) {
  const lines = [];
  switch (handed.state) {
    case "ready":
      lines.push(
        `Boba put ${handed.files} files (${megabytes(handed.bytes)}) the suite wrote into the checkout: ${handed.folders.join(", ")}`
      );
      break;
    case "none":
      lines.push("The suite wrote no files for the checkout");
      break;
    case "withheld":
      lines.push(withheldLine(handed.withheld));
      break;
    case "too_large":
      lines.push(
        "Boba kept the files the suite wrote: together they pass 1 GB packed"
      );
      break;
    default: {
      const never = handed.state;
      throw new Error(`Unknown outputs state ${String(never)}`);
    }
  }
  if (handed.refusedCount)
    lines.push(
      `Boba left out paths outside the checkout: ${listed(handed.refused, handed.refusedCount)}`
    );
  if (handed.collisionCount)
    lines.push(
      `Several machines wrote these files differently; the first is at its path, the others beside it as name.boba-N: ${listed(handed.collisions, handed.collisionCount)}`
    );
  for (const { report, path, reason } of handed.leftOut)
    lines.push(
      `Boba left out the merged ${REPORT_NAMES[report]} report${path === void 0 ? "" : ` for ${path}`}: ${LEFT_OUT_REASONS[reason]}`
    );
  return lines;
}
var REPORT_NAMES = {
  html: "HTML",
  json: "JSON",
  junit: "JUnit"
};
var LEFT_OUT_REASONS = {
  too_large: "with it the files would pass 1 GB packed",
  not_checked: "with it the files could not be read whole for values Boba masks in the report",
  not_copied: "it could not be copied from the machine that merged the reports"
};
function archiveRefusal(archive) {
  const names = spawnSync("tar", ["-tPzf", archive], {
    encoding: "utf8",
    maxBuffer: 256 * 1048576
  });
  const kinds = spawnSync("tar", ["-tvPzf", archive], {
    encoding: "utf8",
    maxBuffer: 256 * 1048576
  });
  if (names.status !== 0 || kinds.status !== 0)
    return "Boba could not read the archive";
  for (const name2 of names.stdout.split("\n").filter(Boolean)) {
    if (name2.startsWith("/") || name2.split("/").includes(".."))
      return `it names a path outside the checkout: ${name2}`;
  }
  for (const line of kinds.stdout.split("\n").filter(Boolean)) {
    if (!/^[-d]/.test(line))
      return `it holds something other than a file or folder: ${line}`;
  }
  return null;
}
function mergedLastRun(kept, incoming) {
  const read = (text) => {
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed !== "object" || parsed === null) return null;
      const status = Reflect.get(parsed, "status");
      const failed = Reflect.get(parsed, "failedTests");
      if (typeof status !== "string" || !Array.isArray(failed)) return null;
      return {
        status,
        failedTests: failed.filter(
          (each) => typeof each === "string"
        )
      };
    } catch {
      return null;
    }
  };
  const a = read(kept);
  const b = read(incoming);
  if (!a || !b) return null;
  return JSON.stringify(
    {
      status: a.status === "failed" || b.status === "failed" ? "failed" : a.status,
      failedTests: [.../* @__PURE__ */ new Set([...a.failedTests, ...b.failedTests])]
    },
    null,
    2
  );
}
function present(path) {
  try {
    return lstatSync(path);
  } catch {
    return null;
  }
}
function throughLink(workspace, path) {
  let at = workspace;
  for (const segment of path.split("/")) {
    at = join(at, segment);
    const kind = present(at);
    if (!kind) return false;
    if (kind.isSymbolicLink()) return true;
  }
  return false;
}
function placeIntoCheckout(staged, workspace, since2) {
  const collisions = [];
  const linked = [];
  for (const entry of readdirSync(staged, {
    recursive: true,
    withFileTypes: true
  })) {
    if (!entry.isFile()) continue;
    const from = join(entry.parentPath, entry.name);
    const path = relative(staged, from);
    const to = join(workspace, path);
    if (throughLink(workspace, path)) {
      linked.push(path);
      continue;
    }
    const kept = present(to);
    if (kept && !kept.isFile()) {
      collisions.push(path);
      continue;
    }
    if (kept && kept.mtimeMs >= since2) {
      const incoming = readFileSync(from);
      const own = readFileSync(to);
      if (incoming.equals(own)) continue;
      const merged = basename(path) === ".last-run.json" ? mergedLastRun(own.toString("utf8"), incoming.toString("utf8")) : null;
      if (merged !== null) {
        writeFileSync(to, merged);
        continue;
      }
      collisions.push(path);
      const extension = extname(path);
      const stem = to.slice(0, to.length - extension.length);
      let copy = 2;
      while (present(`${stem}.boba-${copy}${extension}`)) copy++;
      copyFileSync(
        from,
        `${stem}.boba-${copy}${extension}`,
        constants.COPYFILE_EXCL
      );
      continue;
    }
    try {
      mkdirSync(dirname(to), { recursive: true });
      copyFileSync(from, to, kept ? 0 : constants.COPYFILE_EXCL);
    } catch {
      collisions.push(path);
    }
  }
  return { collisions, linked };
}
function clearCleaned(workspace, folders, since2) {
  let removed = 0;
  for (const folder of folders) {
    const path = normalize(folder);
    if (isAbsolute(path) || path === "." || path === ".." || path.startsWith(`..${sep}`) || throughLink(workspace, path) || !present(join(workspace, path))?.isDirectory())
      continue;
    for (const entry of readdirSync(join(workspace, path), {
      recursive: true,
      withFileTypes: true
    })) {
      if (!entry.isFile()) continue;
      const file = join(entry.parentPath, entry.name);
      if ((present(file)?.mtimeMs ?? since2) >= since2) continue;
      rmSync2(file, { force: true });
      removed++;
    }
  }
  return removed;
}
async function receiveOutputs(url, workspace, archive, since2) {
  const staged = `${archive}.d`;
  try {
    const response = await fetch(url);
    if (response.status === 404) return;
    const handed = handedOf(response.headers.get("x-boba-outputs"));
    if (!handed || response.status !== 200 && response.status !== 204) {
      console.log(
        `Boba's outputs download answered ${response.status}; the files the suite wrote are not in the checkout`
      );
      return;
    }
    const cleared = clearCleaned(workspace, handed.cleaned, since2);
    if (cleared)
      console.log(
        `Boba removed ${cleared} older files from the coverage folders the suite cleans before a run`
      );
    if (response.status === 200 && response.body) {
      await writeArchive(response.body, archive);
      const refusal = archiveRefusal(archive);
      if (refusal) {
        console.log(`Boba's outputs were not unpacked: ${refusal}`);
        return;
      }
      rmSync2(staged, { recursive: true, force: true });
      mkdirSync(staged, { recursive: true });
      const unpacked = spawnSync(
        "tar",
        ["-xzf", archive, "-C", staged, "--no-same-owner"],
        { stdio: "inherit" }
      );
      if (unpacked.status !== 0) {
        console.log("Boba's outputs did not unpack into the checkout");
        return;
      }
      const placed = placeIntoCheckout(staged, workspace, since2);
      handed.collisions = [...handed.collisions, ...placed.collisions].slice(
        0,
        5
      );
      handed.collisionCount += placed.collisions.length;
      if (placed.linked.length)
        console.log(
          `Boba left out files whose place in the checkout goes through a link: ${listed(placed.linked.slice(0, 5), placed.linked.length)}`
        );
    }
    for (const line of outputsLines(handed)) console.log(line);
  } catch (error) {
    console.log(
      `Boba's outputs were not read: ${error instanceof Error ? error.message : String(error)}`
    );
  } finally {
    rmSync2(archive, { force: true });
    rmSync2(staged, { recursive: true, force: true });
  }
}

// src/suites.ts
var import_yaml = __toESM(require_dist(), 1);
var NAME_LIMIT = 100;
var KEYS = /* @__PURE__ */ new Set(["name", "config", "command", "args", "env"]);
var ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
function parseSuites(text) {
  if (!text.trim()) return null;
  let parsed;
  try {
    parsed = (0, import_yaml.parse)(text);
  } catch (error) {
    throw new Error(
      `suites is not YAML: ${error instanceof Error ? error.message : String(error)}`
    );
  }
  if (!Array.isArray(parsed) || parsed.length === 0)
    throw new Error("suites is a YAML list with at least one suite");
  return parsed.map((item, index) => {
    const at = `suites[${index}]`;
    if (typeof item !== "object" || item === null || Array.isArray(item))
      throw new Error(`${at} is a map of name, config, command, args and env`);
    const entry = item;
    const unknownKey = Object.keys(entry).find((key) => !KEYS.has(key));
    if (unknownKey)
      throw new Error(
        `${at} has ${unknownKey}; a suite takes name, config, command, args and env`
      );
    const command = optionalString(entry.command, `${at}.command`);
    return {
      ...command ? { command } : {},
      name: optionalString(entry.name, `${at}.name`),
      config: optionalString(entry.config, `${at}.config`) ?? "",
      args: argsOf(entry.args, `${at}.args`),
      env: envOf(entry.env, `${at}.env`)
    };
  });
}
function nameSuites(suites) {
  const taken = /* @__PURE__ */ new Set();
  const configOf2 = (suite) => suite.config || "playwright test";
  const counts = /* @__PURE__ */ new Map();
  const next = /* @__PURE__ */ new Map();
  for (const suite of suites) {
    if (suite.name !== null) continue;
    const config = configOf2(suite);
    counts.set(config, (counts.get(config) ?? 0) + 1);
  }
  return suites.map((suite) => {
    const config = configOf2(suite);
    const base = (suite.name ?? ((counts.get(config) ?? 0) > 1 ? [config, ...suite.args].join(" ") : config)).slice(0, NAME_LIMIT - 4);
    let name2 = base;
    let n = next.get(base) ?? 2;
    while (taken.has(name2)) {
      const suffix = ` (${n++})`;
      name2 = `${base.slice(0, NAME_LIMIT - suffix.length)}${suffix}`;
    }
    next.set(base, n);
    taken.add(name2);
    return { ...suite, name: name2 };
  });
}
function optionalString(value, at) {
  if (value === void 0 || value === null) return null;
  if (typeof value !== "string") throw new Error(`${at} is a string`);
  return value.trim() || null;
}
function argsOf(value, at) {
  if (value === void 0 || value === null) return [];
  if (typeof value === "string") return shellWords(value);
  if (Array.isArray(value) && value.every((arg) => typeof arg === "string"))
    return value.filter(Boolean);
  throw new Error(`${at} is a string, or a list of strings`);
}
function envOf(value, at) {
  if (value === void 0 || value === null) return {};
  if (typeof value !== "object" || Array.isArray(value))
    throw new Error(`${at} maps names to values`);
  return Object.fromEntries(
    Object.entries(value).map(([name2, entry]) => {
      if (!ENV_NAME.test(name2)) throw new Error(`${at}.${name2} is not a name`);
      if (typeof entry !== "string" && typeof entry !== "number" && typeof entry !== "boolean")
        throw new Error(`${at}.${name2} is a string, number or boolean`);
      return [name2, String(entry)];
    })
  );
}
async function startStepSuites(input2) {
  const { count: count2, deadline, create, waitForPlan } = input2;
  if (!count2 || Date.now() > deadline) return;
  const lead = await create(0, null);
  if (lead.startsTogether) {
    if (count2 > 1 && Date.now() > deadline)
      throw new Error(
        "The Boba step timed out before it could start every suite"
      );
    const started = await Promise.allSettled(
      Array.from(
        { length: count2 - 1 },
        (_, index) => create(index + 1, lead.jobId)
      )
    );
    const rejected = started.find((result) => result.status === "rejected");
    if (rejected) throw rejected.reason;
    return;
  }
  let previous = lead;
  for (let index = 1; index < count2; index++) {
    await waitForPlan(previous.jobId);
    if (Date.now() > deadline) return;
    previous = await create(index, lead.jobId);
  }
}

// src/report.ts
import { createHash } from "node:crypto";

// ../ui/src/utils/assertNever.ts
var assertNever = (value, context = "Unexpected value") => {
  throw new Error(`${context}: ${JSON.stringify(value)}`);
};

// ../ui/src/bobaAdapters/BobaTimeLimit.ts
var BOBA_LIMIT_MINUTES = 60;
function timedOutMessage(tier, minutes, { stepLimitMinutes: stepLimitMinutes2, inRunner } = {}) {
  const stopped = `Boba stopped this job at ${minutes} minutes.`;
  const capped = minutes === BOBA_LIMIT_MINUTES && stepLimitMinutes2 != null && stepLimitMinutes2 > BOBA_LIMIT_MINUTES ? " Your higher `timeout-minutes` did not raise Boba's 60-minute limit." : "";
  if (inRunner) return `${stopped} This job ran in its runner.${capped}`;
  switch (tier) {
    case "standard":
      return `${stopped} On Standard, this suite needs longer than that. Add \`turbo: true\` to the Boba step to run it faster, or split it into shards.${capped}`;
    case "turbo":
      return `${stopped} Split your suite into shards so each Boba job finishes within ${minutes} minutes.${capped}`;
    default:
      return assertNever(tier, "Unhandled Boba tier");
  }
}

// src/report.ts
var SUMMARY_LIMIT = 65535;
var ANNOTATIONS_PER_REQUEST = 50;
var COMMENT_MARKER = "<!-- coldtea-boba -->";
var MESSAGE_LIMIT = 4e3;
var RAW_DETAILS_LIMIT = 8e3;
var OPEN_FAILURE_LIMIT = 5;
var GROUP_LIST_LIMIT = 50;
var COMMENT_LIMIT = 65e3;
var FIRST_RUN = "Boba set up your app on this first run. Later pushes will reuse that setup and start faster.";
function maskedLine(count2) {
  return count2 === 1 ? "1 credential your setup signed in with is masked wherever the report shows it. It only opens this job's own app." : `${count2} credentials your setup signed in with are masked wherever the report shows them. They only open this job's own app.`;
}
function stoppedEarlyLine(stopped) {
  switch (stopped.of) {
    case "tests":
      return `Stopped after the first failure. ${stopped.notRun} of ${stopped.total} tests not run.`;
    case "files":
      return `Stopped after the first failure. ${stopped.notRun} of ${stopped.total} test files not run.`;
    case null:
      return "Stopped after the first failure. The tests after it were not run.";
    default: {
      const never = stopped;
      throw new Error(`Unknown stop ${JSON.stringify(never)}`);
    }
  }
}
function historyUnreadLine(error) {
  return `Boba could not read earlier results, so no failure is excused as also failing on main: ${error}`;
}
var HISTORY_LATE_LINE = "Earlier results were not back when the tests ended, so no failure is excused as also failing on main";
var NAMES_WITHHELD_LINE = "Test names and errors are withheld: this run wrote values Boba could not check for your secrets, so none of its text is shown.";
var ANSI = new RegExp(String.raw`\u001b\[[0-9;?]*[A-Za-z]`, "g");
var RERUN_ANNOTATION = "boba-rerun";
function failOnFlakyOf(report, adapter) {
  if (adapter) return false;
  const setting = report.config?.failOnFlakyTests;
  if (setting === true) return true;
  const version = /^(\d+)\.(\d+)\./.exec(String(report.config?.version));
  const keepsSetting = version !== null && (Number(version[1]) > 1 || Number(version[1]) === 1 && Number(version[2]) >= 61);
  return setting === false && keepsSetting ? false : null;
}
function quarantinedOf(outcomes, quarantine) {
  const rules = new Map(quarantine.tests.map((rule) => [rule.testId, rule]));
  const found = /* @__PURE__ */ new Map();
  if (!rules.size) return found;
  for (const outcome of outcomes) {
    const rule = rules.get(storedTestId(outcome.key, quarantine.suite));
    if (rule) found.set(outcome.key, rule);
  }
  return found;
}
function storedTestId(key, suite) {
  return suite === null ? key : createHash("sha256").update(JSON.stringify([suite, key])).digest("hex").slice(0, 16);
}
var NO_HISTORY = {
  main: null,
  previouslyFailing: null,
  changedFiles: [],
  changedFilesKnown: false
};
var INFRA_ERRORS = [
  // Boba's runner image keeps Playwright's browsers and ffmpeg here
  // (PLAYWRIGHT_BROWSERS_PATH); a customer's own executable is elsewhere.
  /Executable doesn't exist at \/opt\/pw-browsers\//,
  // Playwright's check of the machine itself, before any of the test's options.
  /Host system is missing dependencies to run browsers/
];
function infraError(result) {
  const message = result.errors?.[0]?.message ?? result.error?.message ?? "";
  return INFRA_ERRORS.some((pattern) => pattern.test(message));
}
var BROWSER_NOT_FOUND = /Executable doesn't exist at (?!\/opt\/pw-browsers\/)/;
var PLAYWRIGHTS_DOWNLOAD = /ms-playwright\/|npx playwright install/;
var BROWSERS_MISSING_HEADLINE = "Playwright's browsers aren't installed on the runner";
var INSTALL_BROWSERS_STEP = "- run: npx playwright install --with-deps";
function browsersMissing(outcomes) {
  const failed = outcomes.filter((outcome) => outcome.status === "unexpected");
  return failed.length > 0 && failed.every((outcome) => {
    const message = clean(outcome.error?.message);
    return BROWSER_NOT_FOUND.test(message) && PLAYWRIGHTS_DOWNLOAD.test(message);
  });
}
function reportCause(input2) {
  return input2.stopped === null && !input2.bobaFault && browsersMissing(input2.outcomes) ? "browsers_not_installed" : null;
}
var INERT_FILES = [
  /^\.boba-run$/,
  // The repository's own front-page prose, not a docs site's content.
  /^[^/]+\.(md|markdown|rst)$/i,
  /^(\.github\/)?(LICEN[CS]E|CHANGELOG|CODEOWNERS|AUTHORS|NOTICE)(\.(md|txt))?$/i,
  /^\.github\/(ISSUE_TEMPLATE\/|PULL_REQUEST_TEMPLATE|FUNDING\.yml$|dependabot\.yml$)/,
  /(^|\/)\.(gitignore|editorconfig|mailmap)$/,
  /^\.(vscode|devcontainer)\//
];
function runnableFile(file) {
  return !INERT_FILES.some((pattern) => pattern.test(file));
}
function blamesChange(history) {
  return history.main !== null && history.changedFilesKnown && history.changedFiles.some(runnableFile);
}
function pythonOf(folder, has) {
  const parts = folder.split("/").filter(Boolean);
  for (let depth = parts.length; depth >= 0; depth -= 1) {
    const at = (name2) => has([...parts.slice(0, depth), name2].join("/"));
    if (at("uv.lock")) return "uv run python";
    if (at("poetry.lock")) return "poetry run python";
  }
  return "python";
}
function pytestFolders(adapter) {
  const configs = new Set(Object.values(adapter.configs).flat());
  return [
    ...new Set(
      [...configs].map(
        (config) => adapter.directories[config] ?? config.slice(0, Math.max(0, config.lastIndexOf("/")))
      )
    )
  ];
}
function frameworkOf(input2) {
  return input2.adapter?.framework ?? "playwright";
}
function frameworkName(adapter) {
  if (!adapter) return "Playwright";
  switch (adapter.framework) {
    case "vitest":
      return "Vitest";
    case "pytest":
      return "pytest";
    default:
      return assertNever2(adapter.framework);
  }
}
function configOf(adapter, outcome) {
  const configs = adapter.configs[outcome.file] ?? [];
  return configs.find(
    (config) => outcome.project === config || outcome.project.startsWith(`${config} \u203A `)
  ) ?? configs[0] ?? "";
}
function relativeTo(folder, file) {
  return folder && file.startsWith(`${folder}/`) ? file.slice(folder.length + 1) : file;
}
function checkCommand(adapter, broken) {
  if (!adapter)
    return `npx playwright test ${[...new Set(broken.map((outcome) => outcome.file))].slice(0, 20).join(" ")}`;
  switch (adapter.framework) {
    case "vitest": {
      const byConfig = /* @__PURE__ */ new Map();
      for (const outcome of broken.slice(0, 20)) {
        const config = configOf(adapter, outcome);
        byConfig.set(
          config,
          (byConfig.get(config) ?? /* @__PURE__ */ new Set()).add(outcome.file)
        );
      }
      return [...byConfig].map(([config, files]) => {
        const folder = adapter.directories[config] ?? "";
        const run = [
          "npx vitest run",
          ...config ? [`--config ${shellArgument(relativeTo(folder, config))}`] : [],
          ...[...files].map(
            (file) => shellArgument(relativeTo(folder, file))
          )
        ].join(" ");
        return folder ? `(cd ${shellArgument(folder)} && ${run})` : run;
      }).join("; ");
    }
    case "pytest": {
      const byFolder = /* @__PURE__ */ new Map();
      for (const outcome of broken.slice(0, 20)) {
        const config = configOf(adapter, outcome);
        const folder = adapter.directories[config] ?? config.slice(0, Math.max(0, config.lastIndexOf("/")));
        const id = [relativeTo(folder, outcome.file), ...outcome.titlePath];
        byFolder.set(folder, [
          ...byFolder.get(folder) ?? [],
          shellArgument(id.join("::"))
        ]);
      }
      return [...byFolder].map(([folder, ids]) => {
        const python = adapter.pythons?.[folder] ?? "python";
        const run = `${python} -m pytest ${ids.join(" ")}`;
        return folder ? `(cd ${shellArgument(folder)} && ${run})` : run;
      }).join("; ");
    }
    default:
      return assertNever2(adapter.framework);
  }
}
function shellArgument(value) {
  return `"${value.replace(/[$`"\\]/g, "\\$&")}"`;
}
function testKey(input2) {
  return createHash("sha256").update(JSON.stringify([input2.project, input2.file, ...input2.titlePath])).digest("hex").slice(0, 16);
}
function globalErrorMessages(report) {
  return (report.errors ?? []).map(
    (error) => clean(error.message) || "Playwright reported an error outside any test"
  );
}
var SEVERITY = {
  skipped: 0,
  expected: 1,
  flaky: 2,
  unexpected: 3
};
function collectOutcomes(report) {
  const outcomes = /* @__PURE__ */ new Map();
  const walk = (suite, describes) => {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests) {
        const last = test.results[test.results.length - 1];
        const failing = [...test.results].reverse().find((result) => result.status !== "passed");
        const titlePath = [...describes, spec.title];
        const key = testKey({
          project: test.projectName,
          file: spec.file,
          titlePath
        });
        const seen = outcomes.get(key);
        if (seen && SEVERITY[seen.status] >= SEVERITY[test.status]) continue;
        const rerun = test.annotations?.find(
          (annotation) => annotation.type === RERUN_ANNOTATION
        )?.description;
        outcomes.set(key, {
          ...rerun === "passed" || rerun === "failed" ? { rerun } : {},
          key,
          specId: spec.id ?? null,
          titlePath,
          project: test.projectName,
          file: spec.file,
          line: spec.line,
          status: test.status,
          attempts: test.results.length,
          failedAttempts: test.results.filter(
            (result) => result.status === "failed" || result.status === "timedOut"
          ).length,
          infraAttempts: test.results.filter(
            (result) => (result.status === "failed" || result.status === "timedOut") && infraError(result)
          ).length,
          durationMs: test.results.reduce(
            (ms, result) => ms + result.duration,
            0
          ),
          error: failing?.errors?.[0] ?? failing?.error ?? last?.error ?? null,
          cutShort: test.results.some((result) => result.status === "interrupted") || test.status === "skipped" && test.expectedStatus !== void 0 && test.expectedStatus !== "skipped"
        });
      }
    }
    for (const child of suite.suites ?? []) {
      walk(child, [...describes, child.title]);
    }
  };
  for (const fileSuite of report.suites) walk(fileSuite, []);
  return [...outcomes.values()];
}
function maskOutcome(outcome, mask) {
  const { error } = outcome;
  return {
    ...outcome,
    titlePath: outcome.titlePath.map(mask),
    project: mask(outcome.project),
    file: mask(outcome.file),
    error: error && {
      ...error.message === void 0 ? {} : { message: mask(error.message) },
      ...error.stack === void 0 ? {} : { stack: mask(error.stack) }
    }
  };
}
function parseReport(text) {
  const parsed = JSON.parse(text);
  if (!isReport(parsed)) {
    throw new Error("results.json is not a Playwright JSON report");
  }
  return parsed;
}
function isReport(value) {
  return typeof value === "object" && value !== null && "suites" in value && Array.isArray(value.suites);
}
function countOutcomes(outcomes) {
  const counts = { passed: 0, failed: 0, flaky: 0, skipped: 0 };
  for (const outcome of outcomes) {
    switch (outcome.status) {
      case "expected":
        counts.passed += 1;
        break;
      case "unexpected":
        counts.failed += 1;
        break;
      case "flaky":
        counts.flaky += 1;
        break;
      case "skipped":
        counts.skipped += 1;
        break;
      default:
        return assertNever2(outcome.status);
    }
  }
  return counts;
}
function classify(outcomes, history, quarantined = /* @__PURE__ */ new Map()) {
  const failures = outcomes.filter(
    (outcome) => outcome.status === "unexpected"
  );
  const held = (outcome) => heldBack(outcome, quarantined);
  const unexpected = failures.filter((outcome) => !held(outcome));
  const failed = unexpected.filter((outcome) => !bobaOnly(outcome));
  const onMain = (outcome) => history.main?.tests[outcome.key] === "failed";
  const previously = new Set(history.previouslyFailing ?? []);
  return {
    broken: failed.filter((outcome) => !onMain(outcome)),
    failingOnMain: failed.filter(onMain),
    quarantined: failures.filter(held),
    bobaErrors: unexpected.filter(bobaOnly),
    flaky: outcomes.filter((outcome) => outcome.status === "flaky"),
    fixed: outcomes.filter(
      (outcome) => previously.has(outcome.key) && (outcome.status === "expected" || outcome.status === "flaky")
    ),
    counts: countOutcomes(outcomes)
  };
}
function heldBack(outcome, quarantined) {
  return outcome.status === "unexpected" && quarantined.has(outcome.key) && !bobaOnly(outcome);
}
var VERDICT_KEYS_LIMIT = 2e3;
function verdictKeys(outcomes, history, quarantined = /* @__PURE__ */ new Map()) {
  const classified = classify(outcomes, history, quarantined);
  const infrastructure = classified.bobaErrors.map((outcome) => outcome.key);
  const keys = {
    failingOnMain: classified.failingOnMain.map((outcome) => outcome.key),
    infrastructure,
    quarantined: [...quarantined.keys()].filter(
      (key) => !infrastructure.includes(key)
    )
  };
  return Object.values(keys).some((list2) => list2.length > VERDICT_KEYS_LIMIT) ? null : keys;
}
function toAnnotations(outcomes, quarantined = /* @__PURE__ */ new Map()) {
  return outcomes.flatMap((outcome) => {
    switch (outcome.status) {
      case "expected":
      case "skipped":
        return [];
      case "unexpected":
      case "flaky": {
        const message = withoutCodeFrame(clean(outcome.error?.message)) || "The test failed";
        const stack = clean(outcome.error?.stack);
        const line = Math.max(1, outcome.line);
        const held = heldBack(outcome, quarantined);
        return [
          {
            path: outcome.file,
            start_line: line,
            end_line: line,
            annotation_level: outcome.status === "unexpected" && !held ? "failure" : "warning",
            title: `${held ? "Quarantined: " : outcome.status === "flaky" ? "Flaky: " : ""}${outcome.titlePath.join(" \u203A ")}`,
            message: truncate(message, MESSAGE_LIMIT),
            ...stack && stack !== message ? { raw_details: truncate(stack, RAW_DETAILS_LIMIT) } : {}
          }
        ];
      }
      default:
        return assertNever2(outcome.status);
    }
  });
}
function chunk(items, size = ANNOTATIONS_PER_REQUEST) {
  const batches = [];
  for (let index = 0; index < items.length; index += size) {
    batches.push(items.slice(index, index + size));
  }
  return batches;
}
function formatDuration(ms) {
  if (ms === null) return "";
  const seconds = Math.round(ms / 1e3);
  if (seconds < 60) return `${seconds} s`;
  const minutes = `${Math.floor(seconds / 60)} min`;
  return seconds % 60 ? `${minutes} ${seconds % 60} s` : minutes;
}
var QUOTE = (text) => `\u201C${text}\u201D`;
function describeFailure(error, framework = "playwright") {
  const message = withoutCodeFrame(clean(error?.message));
  const lines = message.split("\n").map((line2) => line2.trim());
  const first = lines[0] ?? "";
  const field = (name2) => lines.find((line2) => name2.test(line2))?.replace(name2, "").trim() ?? null;
  const locator = field(/^Locator:\s*/);
  const matcher = /\.(to\w+)\(/.exec(first)?.[1] ?? null;
  const snapshots = [
    ...framework === "pytest" ? suiteSnapshotsOf(lines) : [],
    ...playwrightSnapshotsOf(lines, matcher)
  ];
  if (snapshots.length) {
    const [one, ...more] = snapshots;
    const each = (snapshot) => `${snapshot.name} ${snapshot.what}`;
    const tail = ` ${one.what}${more.length ? ` and ${more.length} more` : ""}`;
    return {
      // A long name gives way: the numbers are what the line is for.
      short: truncate(
        `${truncate(one.name, Math.max(20, 80 - tail.length))}${tail}`,
        80
      ),
      quote: truncate(
        more.length ? `${snapshots.length} screenshots differ from their saved snapshots: ${snapshots.map(each).join(", ")}` : `The screenshot ${each(one)}`,
        300
      ),
      // One snapshot's failures in every browser and theme are one cause.
      cause: `snapshot ${[...new Set(snapshots.map((snapshot) => snapshot.name.replace(/\[.*\]$/, "")))].sort().join(" ")}`
    };
  }
  const expected = unquote(
    field(/^Expected(?: substring| string| pattern)?:\s*/)
  );
  const received = unquote(field(/^Received(?: string)?:\s*/));
  if (matcher && expected !== null) {
    const cause = `${matcher} ${locator ?? ""}`;
    if (expected === "visible" || expected === "hidden")
      return {
        short: `${QUOTE(name(locator))} wasn't ${expected}`,
        quote: `The test expected ${code(locator ?? "the element")} to be ${expected}${received && received !== "<element(s) not found>" ? `, but it was ${received}` : ", but it wasn't on the page"}`,
        cause
      };
    return {
      short: `expected ${QUOTE(expected)}`,
      quote: received === null || received === "<element(s) not found>" ? `The test expected ${QUOTE(expected)}, but ${code(locator ?? "the element")} wasn't on the page` : `The page said ${QUOTE(received)} The test expected ${QUOTE(expected)}`,
      cause
    };
  }
  const action = /^(?:\w*Error:\s*)?(?:locator|page|frame)\.(\w+):/.exec(first);
  if (action) {
    const target = /waiting for\s+(.+)$/.exec(
      lines.find((line2) => /^- waiting for /.test(line2)) ?? ""
    )?.[1];
    const why = lines.filter((line2) => line2.startsWith("- ")).map((line2) => line2.slice(2)).reverse().find(
      (line2) => /outside of the viewport|not visible|not enabled|not stable|intercepts pointer events|detached/.test(
        line2
      )
    );
    const verb = action[1] === "click" || action[1] === "dblclick" ? "click" : action[1];
    const what = QUOTE(name(target ?? null));
    return {
      short: `couldn't ${verb} ${what}`,
      quote: `Playwright couldn't ${verb} ${what}${why ? ` because ${/intercepts pointer events/.test(why) ? "another element was on top of it" : why.replace(/^element is /, "it was ").replace("outside of", "outside")}` : /Timeout/.test(first) && !target ? " because it never appeared" : ""}`,
      cause: `${verb} ${target ?? ""}`
    };
  }
  const next = framework !== "playwright" && first.endsWith(":") ? lines.slice(1).find((line2) => line2 !== "") ?? "" : "";
  const line = `${first}${next ? ` ${next}` : ""}`.replace(/^Error:\s*/, "") || "The test failed";
  return {
    short: truncate(line, 80),
    quote: truncate(line, 300),
    cause: line.replace(/\d+/g, "#").replace(/(["'`]).*?\1/g, "\u2026")
  };
}
var count = (value) => Number(value).toLocaleString("en-US");
var percentOf = (value) => `${Number(value.toFixed(2))}%`;
function suiteSnapshotsOf(lines) {
  const heading = lines.findIndex(
    (line) => /Missing or mismatched snapshots:$/.test(line)
  );
  if (heading < 0) return [];
  const found = [];
  for (const line of lines.slice(heading + 1)) {
    const mismatch = /^Snapshot mismatch for (.+?)(?:\. Wrong size: expected=\((\d+), (\d+)\), actual=\((\d+), (\d+)\))? \((\d+) pixels difference; ([\d.]+)%\)/.exec(
      line
    );
    if (mismatch) {
      const [, name2, ew, eh, aw, ah, pixels, percent] = mismatch;
      found.push({
        name: name2,
        what: ew ? `changed size from ${ew}x${eh} to ${aw}x${ah}` : `differs by ${count(pixels)} px (${percentOf(Number(percent))})`
      });
      continue;
    }
    const missing = /^Missing snapshot for (.+?)"?$/.exec(line);
    if (missing)
      found.push({ name: missing[1], what: "has no saved snapshot" });
  }
  return found;
}
function playwrightSnapshotsOf(lines, matcher) {
  const first = lines[0] ?? "";
  const missing = /^(?:Error: )?A snapshot doesn't exist at (.+?\.(?:png|jpe?g))(?:, |\.?$)/i.exec(
    first
  );
  const compared = matcher === "toHaveScreenshot" || matcher === "toMatchSnapshot" || /^(?:Error: )?Screenshot comparison failed:?$/.test(first);
  if (!missing && !compared) return [];
  const last = (pattern) => lines.map((each) => pattern.exec(each)).filter((found) => found !== null).at(-1) ?? null;
  const snapshot = last(/^Snapshot:\s*(.+)$/)?.[1] ?? null;
  const expected = last(/^Expected:\s*(.+)$/)?.[1].split("/").pop() ?? null;
  const image = (name3) => name3 === null || /\.(png|jpe?g)$/i.test(name3);
  const name2 = missing?.[1].split("/").pop() ?? snapshot ?? expected;
  if (!name2 || !image(snapshot) || !image(expected) || !image(name2)) return [];
  if (missing) return [{ name: name2, what: "has no saved snapshot" }];
  const size = last(
    /^Expected an image (\d+)px by (\d+)px, received (\d+)px by (\d+)px\./
  );
  const pixels = last(
    /^(?:Expected an image .+?\. )?(\d+) pixels \(ratio ([\d.]+) of all image pixels\) are different\.?$/
  );
  if (size)
    return [
      {
        name: name2,
        what: `changed size from ${size[1]}x${size[2]} to ${size[3]}x${size[4]}`
      }
    ];
  if (pixels)
    return [
      {
        name: name2,
        what: `differs by ${count(pixels[1])} px (${percentOf(Number(pixels[2]) * 100)})`
      }
    ];
  return [];
}
function unquote(text) {
  if (text === null) return null;
  const quoted = /^"(.*)"$/.exec(text);
  return quoted ? quoted[1] : text;
}
function name(locator) {
  if (!locator) return "the element";
  const named = /name:\s*['"]([^'"]+)['"]/.exec(locator);
  if (named) return named[1];
  const argument = /getBy\w+\(\s*['"]([^'"]+)['"]/.exec(locator);
  return argument ? argument[1] : locator;
}
function startWith(outcome, changedFiles) {
  const words = (text) => new Set(
    text.toLowerCase().split(/[^a-z0-9]+/).map((word) => word.replace(/s$/, "")).filter((word) => word.length >= 4 && !STOP_WORDS.has(word))
  );
  const testWords = words(
    `${outcome.file.split("/").pop() ?? ""} ${outcome.titlePath.join(" ")} ${clean(outcome.error?.message).slice(0, 600)}`
  );
  let best = null;
  for (const file of changedFiles) {
    if (/\.(spec|test)\.[jt]sx?$/.test(file) || /(^|\/)e2e\//.test(file))
      continue;
    const score = [...words(file)].filter((word) => testWords.has(word)).length;
    if (score > 0 && (!best || score > best.score)) best = { file, score };
  }
  return best?.file ?? null;
}
var STOP_WORDS = /* @__PURE__ */ new Set([
  "spec",
  "test",
  "should",
  "with",
  "from",
  "that",
  "when",
  "only",
  "them",
  "server",
  "app",
  "component",
  "package",
  "index",
  "page",
  "error",
  "expect",
  "locator",
  "failed",
  "timeout",
  "expected",
  "received",
  "string",
  "waiting"
]);
function bobaOnly(outcome) {
  return outcome.failedAttempts > 0 && outcome.infraAttempts === outcome.failedAttempts;
}
function buildReport(input2) {
  const cause = reportCause(input2);
  const body = cause ? browsersReport(input2) : reportBody(input2);
  if (input2.stoppedEarly && !cause) {
    const [heading, ...rest] = body.markdown.split("\n");
    body.markdown = [
      heading.replace(/^### ✅/, "### \u23F9"),
      "",
      stoppedEarlyLine(input2.stoppedEarly),
      ...rest
    ].join("\n");
    body.title = `${body.title} \xB7 stopped after the first failure`;
    body.conclusion = "failure";
  }
  if (input2.firstRun) body.markdown += `

${FIRST_RUN}`;
  const reran = rerunLine(input2.outcomes);
  if (reran) body.markdown += `

${reran}`;
  const picked = input2.stopped === null && input2.configPick ? configPickedLine(input2.configPick) : null;
  if (picked) body.markdown += `

> [!NOTE]
> ${picked.markdown}`;
  const named = (title2) => input2.suite ? `${input2.suite}: ${title2}` : title2;
  return {
    comment: truncate(`${COMMENT_MARKER}
${body.markdown}`, COMMENT_LIMIT),
    check: {
      title: body.title,
      summary: truncate(body.markdown, SUMMARY_LIMIT),
      conclusion: input2.generationMismatch ? "failure" : body.conclusion
    },
    cause,
    bobaErrors: input2.outcomes.filter(
      (outcome) => outcome.status === "unexpected" && bobaOnly(outcome)
    ).length,
    logLines: [
      ...input2.stopped === null ? [] : [
        workflowCommand(
          "error",
          named(body.title),
          `${input2.stopped}${input2.code !== null && STEP_SETTINGS_CODES.has(input2.code) ? `
${STEP_SETTINGS_FIX}` : ""}`
        )
      ],
      ...picked ? [workflowCommand("warning", named(CONFIG_PICKED_TITLE), picked.text)] : []
    ]
  };
}
var STEP_SETTINGS_FIX = "Fix the working-directory, config or project input of the coldteadotai/boba step in .github/workflows/";
var CONFIG_PICKED_TITLE = "Boba picked a Playwright config";
function configPickedLine(pick) {
  const rest = `, the shallowest of the ${pick.seen} Playwright configs in the repository. Set working-directory or config on the Boba step to run another`;
  return {
    text: `Ran ./${pick.config}${rest}`,
    markdown: `Ran ${code(`./${pick.config}`)}${rest}`
  };
}
function workflowCommand(kind, title2, message) {
  const escape = (text) => text.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
  return `::${kind} title=${escape(title2).replace(/:/g, "%3A").replace(/,/g, "%2C")}::${escape(message)}`;
}
function browsersReport(input2) {
  const failed = input2.outcomes.filter(
    (outcome) => outcome.status === "unexpected"
  );
  const error = clean(failed[0]?.error?.message).split("\n")[0];
  const prompt = [
    `The Playwright tests of ${input2.links.repository}${input2.links.pullRequest ? ` pull request #${input2.links.pullRequest}` : ""} at commit ${short(input2.sha)} never ran: Playwright's browsers aren't installed on the CI runner. The error:`,
    "",
    truncate(error, 1e3),
    "",
    `In the GitHub Actions workflow that runs Boba (under .github/workflows/), add this step before the Boba step:`,
    "",
    INSTALL_BROWSERS_STEP,
    "",
    "Keep it after the step that installs the project's dependencies, so it installs the browsers of the Playwright version the project uses."
  ].join("\n");
  const report = input2.links.reportUrl ? `[Full report](${input2.links.reportUrl})` : null;
  return {
    title: BROWSERS_MISSING_HEADLINE,
    markdown: [
      `### \u26A0\uFE0F ${BROWSERS_MISSING_HEADLINE}`,
      "",
      `${failed.length === 1 ? "1 test" : `All ${failed.length} tests that failed`} on ${short(input2.sha)} couldn't start a browser, so ${failed.length === 1 ? "it" : "they"} never ran. Add this step before the Boba step in your workflow, then re-run:`,
      "",
      fence(INSTALL_BROWSERS_STEP, "yaml"),
      "",
      fence(truncate(error, 1e3), ""),
      "",
      fold("\u{1F916} Prompt for AI agents", fence(prompt, "text")),
      "",
      [report, `[Full log](${input2.links.runUrl})`].filter(Boolean).join(" \xB7 "),
      ...input2.generationMismatch ? [
        "",
        "> [!WARNING]",
        "> These results come from an earlier commit's build, so the check fails until this commit's own run passes"
      ] : []
    ].join("\n"),
    conclusion: "failure"
  };
}
function reportBody(input2) {
  const v = classify(input2.outcomes, input2.history, input2.quarantined);
  const held = quarantinedLines(v, input2);
  const ranTests = v.counts.passed + v.counts.failed + v.counts.flaky > 0;
  const notes = [
    ...input2.generationMismatch ? [
      "",
      "> [!WARNING]",
      "> These results come from an earlier commit's build, so the check fails until this commit's own run passes"
    ] : [],
    ...input2.maskedValues ? ["", maskedLine(input2.maskedValues)] : [],
    ...input2.namesWithheld ? ["", NAMES_WITHHELD_LINE] : [],
    // Tests ran, but Boba already counts the run as its failure.
    ...input2.bobaFault && input2.stopped === null && ranTests ? ["", BOBA_BROKE_RUN] : []
  ];
  if (input2.stopped !== null || !ranTests) {
    const text = input2.timeLimitMinutes !== null ? stoppedAtLimit(input2, input2.timeLimitMinutes) : input2.bobaFault || couldNotStart(input2) ? bobaFailed(input2) : couldntRun(input2);
    return {
      title: text.title,
      markdown: [...text.lines, ...notes].join("\n"),
      conclusion: "failure"
    };
  }
  const clean2 = input2.globalErrors.length === 0 && input2.suitePassed;
  const outsideTests = input2.globalErrors.length ? [
    "",
    "**Errors outside tests**",
    "",
    ...input2.globalErrors.map(
      (message) => `- ${escapeMarkdown(truncate(message.split("\n")[0], 300))}`
    )
  ] : [];
  const passedTotal = v.counts.passed + v.counts.flaky;
  const duration = formatDuration(input2.wallMs);
  const report = input2.links.reportUrl ? `[Full report](${input2.links.reportUrl})` : null;
  const skipped = v.counts.skipped ? `${v.counts.skipped} skipped` : null;
  if (v.counts.failed === 0) {
    const fixed = v.fixed.length ? [
      "",
      `\u2705 Fixed since your last push: ${v.fixed.map((outcome) => code(title(outcome))).join(", ")}`
    ] : [];
    const flakyFailed = !input2.suitePassed && v.flaky.length > 0 && !input2.globalErrors.length;
    const flaky = v.flaky.length ? ["", flakyFold(v, input2, null, flakyFailed)] : [];
    return {
      title: [
        `${passedTotal} passed`,
        v.counts.flaky ? `${v.counts.flaky} flaky` : null
      ].filter(Boolean).join(", "),
      markdown: [
        `### \u2705 All ${tests(passedTotal)} passed${duration ? ` in ${duration}` : ""}`,
        "",
        [
          `On ${short(input2.sha)}`,
          input2.jobMs === null ? null : `${formatDuration(input2.jobMs)} into the job`,
          skipped,
          report
        ].filter(Boolean).join(" \xB7 "),
        ...fixed,
        ...flaky,
        ...outsideTests,
        ...input2.suitePassed ? [] : [
          "",
          flakyFailed ? `\u26A0\uFE0F ${frameworkName(input2.adapter)} failed the run although every test passed on retry; a config with \`failOnFlakyTests\` does this, so the check fails` : `\u26A0\uFE0F ${frameworkName(input2.adapter)} exited with an error after the tests, so the check fails`
        ],
        ...notes
      ].join("\n"),
      conclusion: clean2 ? "success" : "failure"
    };
  }
  const lost = bobaErrorLines(v, frameworkOf(input2));
  if (v.broken.length === 0 && v.bobaErrors.length) {
    const headline = `Boba could not run ${tests(v.bobaErrors.length)}`;
    return {
      title: headline,
      markdown: [
        `### \u274C ${headline}`,
        ...lost,
        ...v.failingOnMain.map(
          (outcome) => `\u274C ${code(title(outcome))} fails on main too${since(input2.history, outcome)}`
        ),
        ...held,
        "",
        [report, duration].filter(Boolean).join(" \xB7 "),
        ...outsideTests,
        ...notes
      ].join("\n"),
      conclusion: "failure"
    };
  }
  const cutShort = v.quarantined.length ? input2.outcomes.filter((outcome) => outcome.cutShort).length : 0;
  if (v.broken.length === 0 && cutShort) {
    const headline = `${capitalise(tests(cutShort))} didn't run`;
    return {
      title: headline,
      markdown: [
        `### \u274C ${headline}`,
        "",
        `The quarantined ${v.quarantined.length === 1 ? "failure" : "failures"} stopped ${tests(cutShort)} from running, so this check can't pass. Quarantine doesn't cover a test that others need, or a run set to stop after a failure.`,
        "",
        ...held,
        ...v.failingOnMain.map(
          (outcome) => `\u274C ${code(title(outcome))} fails on main too${since(input2.history, outcome)}`
        ),
        "",
        [`${v.counts.passed} passed`, skipped, report].filter(Boolean).join(" \xB7 "),
        ...outsideTests,
        ...notes
      ].join("\n"),
      conclusion: "failure"
    };
  }
  if (v.broken.length === 0) {
    const nonePassed = passedTotal === 0 && v.failingOnMain.length > 0;
    const flakyFailed = v.flaky.length > 0 && input2.failOnFlaky === true;
    const blocked = nonePassed || flakyFailed || !input2.exitsExplained || input2.globalErrors.length > 0 || input2.bobaFault;
    const headline = nonePassed ? "No test passed" : input2.bobaFault ? "Boba failed during this run" : blocked ? `${frameworkName(input2.adapter)} failed the run` : `Nothing broken by this ${change(input2)}`;
    return {
      title: headline,
      markdown: [
        `### ${blocked ? "\u274C" : "\u2705"} ${headline}`,
        "",
        [`${v.counts.passed} passed`, skipped, report].filter(Boolean).join(" \xB7 "),
        "",
        ...held,
        ...v.failingOnMain.map(
          (outcome) => `\u274C ${code(title(outcome))} fails on main too${since(input2.history, outcome)}${nonePassed ? "" : ", so it isn't blocking"}${traceLink(input2, outcome, " \xB7 ", "Open its trace")}`
        ),
        ...v.flaky.length ? ["", flakyFold(v, input2, null, flakyFailed)] : [],
        ...flakyFailed ? [
          "",
          `\u26A0\uFE0F Your config fails the run on a flaky test (\`failOnFlakyTests\`), so the check fails`
        ] : [],
        // Said once, where nothing else above already says why.
        ...!input2.exitsExplained && !flakyFailed && !input2.globalErrors.length && !input2.bobaFault ? [
          "",
          `\u26A0\uFE0F ${frameworkName(input2.adapter)} exited with an error that no failed test explains, so the check fails`
        ] : [],
        ...outsideTests,
        ...notes
      ].join("\n"),
      // Quarantined failures alone pass: the team chose not to block on them.
      conclusion: blocked ? "failure" : v.failingOnMain.length ? "neutral" : "success"
    };
  }
  const footer = [
    [
      v.flaky.length ? null : [`${v.counts.passed} passed`, skipped, duration].filter(Boolean).join(" \xB7 ")
    ]
  ].flat().filter(Boolean);
  const brokeRun = input2.bobaFault || v.bobaErrors.length > 0;
  const tail = [
    ...lost,
    ...brokeRun ? [] : ["", promptFold(v, input2)],
    "",
    [
      v.broken.length > 1 ? traceLinks(input2, v.broken) : traceLink(input2, v.broken[0], "", "Open the trace"),
      report
    ].filter(Boolean).join(" \xB7 "),
    "",
    v.flaky.length ? flakyFold(v, input2, [`${v.counts.passed} passed`, skipped, duration]) : footer.join(""),
    ...outsideTests,
    ...notes
  ];
  const notFromPr = [
    ...v.failingOnMain.slice(0, OPEN_FAILURE_LIMIT).map(
      (outcome) => `\u274C **Not from this ${change(input2)}:** ${code(title(outcome))} fails on main too${since(input2.history, outcome)}`
    ),
    ...v.failingOnMain.length > OPEN_FAILURE_LIMIT ? [
      `\u274C ${v.failingOnMain.length - OPEN_FAILURE_LIMIT === 1 ? "1 more test fails on main too, so it isn't" : `${v.failingOnMain.length - OPEN_FAILURE_LIMIT} more tests fail on main too, so they aren't`} from this ${change(input2)}`
    ] : []
  ];
  if (v.broken.length <= OPEN_FAILURE_LIMIT) {
    const one = v.broken.length === 1;
    const lead2 = one ? `${code(title(v.broken[0]))} ${brokenWhy(input2.history, v.broken)}` : capitalise(
      `${v.broken.length === 2 ? "both tests" : `all ${v.broken.length} tests`} ${brokenWhy(input2.history, v.broken)}`
    );
    const headline = failedHeadline(input2, v.broken);
    return {
      title: headline,
      markdown: [
        `### \u274C ${headline}`,
        "",
        `${lead2}.`,
        ...v.broken.flatMap((outcome, index) => {
          if (one) return ["", ...failureCard(outcome, input2)];
          const heading = `${index + 1}. ${code(title(outcome))}`;
          if (index === 0)
            return ["", `#### ${heading}`, "", ...failureCard(outcome, input2)];
          return [
            "",
            "<details>",
            foldSummary(
              `${index + 1}. `,
              title(outcome),
              outcome,
              frameworkOf(input2)
            ),
            "",
            ...failureCard(outcome, input2),
            "",
            "</details>"
          ];
        }),
        ...notFromPr.length ? ["", ...notFromPr] : [],
        ...held.length ? ["", ...held] : [],
        ...tail
      ].join("\n"),
      conclusion: "failure"
    };
  }
  const failed = [...v.broken, ...v.failingOnMain];
  const groups = groupByCause(v.broken, frameworkOf(input2));
  const [largest] = groups;
  const lead = [
    largest.length > 1 ? `${largest.length} fail the same way, so it's probably one cause` : null,
    mainSummary(input2.history, v)
  ].filter(Boolean);
  return {
    title: `${tests(failed.length)} failed`,
    markdown: [
      `### \u274C ${tests(failed.length)} failed`,
      "",
      lead.join(". ") || "None of them fail on main",
      ...groups.slice(0, OPEN_FAILURE_LIMIT).flatMap((group, index) => {
        const [first] = group;
        const heading = group.length > 1 ? `${index + 1}. ${tests(group.length)} fail the same way` : `${index + 1}. ${code(title(first))}`;
        const all = group.length > 1 ? [
          "",
          "<details>",
          `<summary><b>All ${tests(group.length)}</b></summary>`,
          "",
          ...group.slice(0, GROUP_LIST_LIMIT).map(
            (outcome) => `- ${code(title(outcome))} in ${code(outcome.file)}`
          ),
          ...group.length > GROUP_LIST_LIMIT ? [
            `- ${group.length - GROUP_LIST_LIMIT} more in the full report`
          ] : [],
          "",
          "</details>"
        ] : [];
        if (index === 0)
          return [
            "",
            `#### ${heading}`,
            "",
            ...failureCard(first, input2),
            ...all
          ];
        return [
          "",
          "<details>",
          group.length > 1 ? foldSummary(
            `${index + 1}. ${tests(group.length)} fail the same way`,
            null,
            first,
            frameworkOf(input2)
          ) : foldSummary(
            `${index + 1}. `,
            title(first),
            first,
            frameworkOf(input2)
          ),
          "",
          ...failureCard(first, input2),
          ...all,
          "",
          "</details>"
        ];
      }),
      ...groups.length > OPEN_FAILURE_LIMIT ? [
        "",
        `${tests(groups.slice(OPEN_FAILURE_LIMIT).flat().length)} more, with ${groups.length - OPEN_FAILURE_LIMIT} other causes, are in the full report`
      ] : [],
      ...notFromPr.length ? ["", ...notFromPr] : [],
      ...held.length ? ["", ...held] : [],
      ...tail
    ].join("\n"),
    conclusion: "failure"
  };
}
function failureCard(outcome, input2) {
  const card = input2.cards.find((candidate) => candidate.key === outcome.key);
  const failure = describeFailure(outcome.error, frameworkOf(input2));
  const base = reportBase(input2.links.reportUrl);
  const file = startWith(outcome, input2.history.changedFiles);
  return [
    ...card && base ? [
      `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${base}${card.still}"><img src="${base}${card.image}" width="${card.width}" alt="${escapeHtml(failure.quote)}"></picture>`,
      ""
    ] : base ? (
      // Boba draws the card after the verdict and puts it here.
      [`<!-- boba-card:${outcome.key} -->`, ""]
    ) : [],
    `> ${escapeMarkdown(failure.quote)}`,
    ...file ? ["", `Start with ${fileLink(input2.links, file)}, which this PR changed`] : []
  ];
}
function change(input2) {
  return input2.links.pullRequest === null ? "push" : "PR";
}
function couldNotStart(input2) {
  return input2.stopped === null && input2.outcomes.length === 0 && input2.globalErrors.length > 0;
}
var BOBA_UNANSWERED = "Boba didn't answer this step, so nothing ran. That is Boba's failure, not your code's: re-run the job. Boba doesn't bill a run it broke; if this one shows on your bill, tell us and it is refunded.";
var BOBA_BROKE_RUN = "Boba failed during this run, so its result may be incomplete. That is Boba's failure, not your code's. This run is free: Boba doesn't bill a run it broke. Re-run the job for a complete result.";
var BOBA_FAULT_FREE = "This run is free: Boba doesn't bill a run it broke.";
var BOBA_FAULT_NEXT = {
  OUTSIDE_PULL_REQUEST: "Boba doesn't run pull requests from forks on this repository yet, so re-running won't change this. Its pushes and same-repository pull requests run as usual.",
  RUNNER_OTHER_REPO: null,
  RUNNER_OTHER_LANE: null,
  RUNNER_OTHER_SCOPE: null,
  AGENT_OUTDATED: null
};
function bobaFailed(input2) {
  const error = [input2.globalErrors.join("\n\n"), input2.output].filter(Boolean).join("\n\n");
  if (couldNotStart(input2)) {
    const fix = missingVariableFix(error);
    const title3 = "The app didn't start on Boba's machine";
    return {
      title: title3,
      lines: [
        `### \u26A0\uFE0F ${title3}`,
        "",
        "Nothing ran. Boba counts this as its own failure, since the saved runner it started from may be why, and drops that runner so the next run starts fresh.",
        "",
        BOBA_FAULT_FREE,
        "",
        "Re-run the job to run your tests.",
        ...fix ? ["", `If it still doesn't start: ${fix}.`] : [],
        "",
        fold("The app's error", fence(truncate(error, 3e3), "")),
        "",
        `[Full log](${input2.links.runUrl})`
      ]
    };
  }
  const title2 = "Boba failed, not your code";
  const next = input2.code !== null && input2.code in BOBA_FAULT_NEXT ? BOBA_FAULT_NEXT[input2.code] : "Re-run the job to run your tests.";
  return {
    title: title2,
    lines: [
      `### \u26A0\uFE0F ${title2}`,
      "",
      `${(input2.stopped ?? "Boba failed").replace(/\.$/, "")}. This was Boba's failure, not your code's.`,
      "",
      BOBA_FAULT_FREE,
      ...next ? ["", next] : [],
      "",
      `[Full log](${input2.links.runUrl})`
    ]
  };
}
function stoppedAtLimit(input2, minutes) {
  const title2 = `Boba stopped this job at ${minutes} minutes`;
  return {
    title: title2,
    lines: [
      `### \u26A0\uFE0F ${title2}`,
      "",
      timedOutMessage(input2.tier, minutes, {
        stepLimitMinutes: input2.stepLimitMinutes,
        inRunner: input2.inRunner
      }),
      ...input2.bobaFault ? ["", BOBA_FAULT_FREE] : [],
      "",
      `[Full log](${input2.links.runUrl})`
    ]
  };
}
function missingVariableFix(error) {
  const variable = /Missing (?:required )?environment variable:?\s+["'`]?([A-Z][A-Z0-9_]+)/i.exec(
    error
  )?.[1] ?? /\b([A-Z][A-Z0-9_]{2,}) (?:is not set|is required|is missing)/.exec(
    error
  )?.[1] ?? null;
  return variable ? `Your app needs the environment variable ${code(variable)}. Add it to your repo's Actions secrets, then re-run` : null;
}
var STEP_SETTINGS_CODES = /* @__PURE__ */ new Set(["SETUP_NEEDED", "NO_TESTS"]);
var STEP_SETTINGS_TITLE = "Nothing ran: check the Boba step's settings";
function couldntRun(input2) {
  const error = [input2.globalErrors.join("\n\n") || input2.stopped, input2.output].filter(Boolean).join("\n\n");
  if (input2.code !== null && STEP_SETTINGS_CODES.has(input2.code))
    return stepSettingsWrong(input2, error);
  const appDidNotStart = /config\.webServer|webServer/.test(error);
  const what = appDidNotStart ? "The app didn't start, so nothing ran" : "Boba couldn't run your tests, so nothing ran";
  const fix = missingVariableFix(error);
  const prompt = [
    `Boba couldn't run the ${frameworkName(input2.adapter)} tests of ${input2.links.repository}${input2.links.pullRequest ? ` pull request #${input2.links.pullRequest}` : ""} at commit ${short(input2.sha)}. ${what}. The error:`,
    "",
    truncate(error, 3e3),
    ...fix ? ["", fix] : [],
    "",
    input2.code === "COMMAND_LIST_FAILED" ? "Run the command from the Boba step with the same environment and working directory. Check that the wrapper passes extra arguments to the test runner." : input2.code === "COMMAND_UNSUPPORTED" ? "Remove command: from the Boba step and set config and args for Vitest." : "Find the cause and fix it, then check that `npx playwright test` starts"
  ].join("\n");
  return {
    title: appDidNotStart ? "The app didn't start" : "Couldn't run your tests",
    lines: [
      "### \u26A0\uFE0F Couldn't run your tests",
      "",
      `${what} on ${short(input2.sha)}`,
      "",
      fence(truncate(error || "No error was reported", 3e3), ""),
      ...fix ? ["", fix] : [],
      "",
      fold("\u{1F916} Prompt for AI agents", fence(prompt, "text")),
      "",
      `[Full log](${input2.links.runUrl})`
    ]
  };
}
function stepSettingsWrong(input2, error) {
  const prompt = [
    `The ${frameworkName(input2.adapter)} tests of ${input2.links.repository}${input2.links.pullRequest ? ` pull request #${input2.links.pullRequest}` : ""} at commit ${short(input2.sha)} didn't run: the settings of its Boba step don't pick a suite with tests. The error:`,
    "",
    truncate(error, 3e3),
    "",
    "Fix the `coldteadotai/boba` step in the workflow under .github/workflows/ (its `working-directory`, `config` and `project` inputs), not the test code. Then check that `npx playwright test --list`, run with the same settings, lists the tests"
  ].join("\n");
  return {
    title: STEP_SETTINGS_TITLE,
    lines: [
      `### \u26A0\uFE0F ${STEP_SETTINGS_TITLE}`,
      "",
      `The Boba step's settings don't pick a suite with tests on ${short(input2.sha)}, so nothing ran.`,
      "",
      fence(truncate(error || "No error was reported", 3e3), ""),
      "",
      fold("\u{1F916} Prompt for AI agents", fence(prompt, "text")),
      "",
      `[Full log](${input2.links.runUrl})`
    ]
  };
}
function quarantinedLines(v, input2) {
  const shown = v.quarantined.slice(0, OPEN_FAILURE_LIMIT);
  const more = v.quarantined.length - shown.length;
  return [
    ...shown.map((outcome) => {
      const rule = input2.quarantined?.get(outcome.key);
      const ticket = rule?.ticketUrl ? ` \xB7 [${escapeMarkdown(ticketLabel(rule.ticketUrl))}](${markdownHref(rule.ticketUrl)})` : "";
      return `\u23F8 ${code(title(outcome))} failed, quarantined${rule ? ` until ${dayOf(rule.until)}` : ""}, so it isn't blocking${ticket}${traceLink(input2, outcome, " \xB7 ", "Open its trace")}`;
    }),
    ...more ? [
      `\u23F8 ${more === 1 ? "1 more quarantined test failed, so it isn't" : `${more} more quarantined tests failed, so they aren't`} blocking`
    ] : []
  ];
}
var MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function dayOf(at) {
  const date = new Date(at);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
}
function markdownHref(url) {
  return url.replace(
    /[\s()<>[\]\\`"']/g,
    (char) => char.charCodeAt(0) < 128 ? `%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}` : encodeURIComponent(char)
  );
}
function ticketLabel(url) {
  let path;
  try {
    path = new URL(url).pathname;
  } catch {
    return "Ticket";
  }
  const key = /\/([A-Z][A-Z0-9]+-\d+)(?:\/|$)/.exec(path)?.[1];
  if (key) return key;
  const issue = /\/(?:issues|pull)\/(\d+)(?:\/|$)/.exec(path)?.[1];
  return issue ? `#${issue}` : "Ticket";
}
function promptFold(v, input2) {
  const head = input2.links.pullRequest ? `${input2.links.repository} pull request #${input2.links.pullRequest}` : input2.links.repository;
  const mainSha = input2.history.main?.sha ? short(input2.history.main.sha) : null;
  const why = input2.history.main === null ? `${v.broken.length === 1 ? "It fails" : "They fail"} on this ${change(input2)}, and Boba has no run of main to compare with.` : `${capitalise(`${v.broken.length === 1 ? "it" : v.broken.length === 2 ? "both" : "they"} ${brokenWhy(input2.history, v.broken)}`)}${mainSha ? `. Main is at ${mainSha}` : ""}.`;
  const groups = groupByCause(v.broken, frameworkOf(input2));
  const grouped = v.broken.length > OPEN_FAILURE_LIMIT;
  const listed2 = grouped ? groups.map((group) => group[0]).slice(0, 10) : v.broken;
  const base = reportBase(input2.links.reportUrl);
  const lines = [
    `Fix the ${v.broken.length === 1 ? `${frameworkName(input2.adapter)} test` : `${v.broken.length} ${frameworkName(input2.adapter)} tests`} ${blamed(input2.history, v.broken) ? `that ${head} broke` : `failing on ${head}`}, at commit ${short(input2.sha)}. ${why}`,
    "",
    ...listed2.flatMap((outcome, index) => {
      const failure = describeFailure(outcome.error, frameworkOf(input2));
      const file = startWith(outcome, input2.history.changedFiles);
      const card = input2.cards.find(
        (candidate) => candidate.key === outcome.key
      );
      const same = grouped ? (groups.find((group) => group[0] === outcome)?.length ?? 1) - 1 : 0;
      return [
        `${index + 1}. ${outcome.file} \u203A ${outcome.titlePath.join(" \u203A ")}`,
        ...same ? [
          `   ${same} more ${same === 1 ? "test fails" : "tests fail"} the same way.`
        ] : [],
        `   ${failure.quote}`,
        ...file ? [`   Start with ${file}.`] : [],
        ...card?.trace && base ? [`   Trace: ${base}${card.trace}`] : [],
        ""
      ];
    }),
    `Check your fixes: ${checkCommand(input2.adapter, v.broken)}`
  ];
  return fold("\u{1F916} Prompt for AI agents", fence(lines.join("\n"), "text"));
}
function flakyFold(v, input2, extra, failedRun = false) {
  const summary = [
    `${v.flaky.length === 1 ? "1 flaky test" : `${v.flaky.length} flaky tests`}${failedRun ? `, and ${frameworkName(input2.adapter)} failed the run` : ", not blocking"}`,
    ...extra ?? []
  ].filter(Boolean).join(" \xB7 ");
  return [
    "<details>",
    `<summary>${summary}</summary>`,
    "",
    ...v.flaky.map((outcome) => {
      const main2 = input2.history.main?.tests[outcome.key];
      return `${code(title(outcome))} failed ${times(outcome.failedAttempts)} here, then passed on retry${input2.history.main && main2 !== "failed" ? ", and passes on main" : ""}`;
    }),
    "",
    "</details>"
  ].join("\n");
}
function foldSummary(label, name2, outcome, framework) {
  const named = name2 === null ? "" : `<code>${escapeHtml(oneLine(name2))}</code>`;
  return `<summary><b>${escapeHtml(label)}${named}</b> \xB7 ${escapeHtml(oneLine(describeFailure(outcome.error, framework).short))}</summary>`;
}
function oneLine(text) {
  return text.replace(/\s+/g, " ").trim();
}
function blamed(history, broken) {
  return blamesChange(history) && broken.length > 0;
}
function failedHeadline(input2, broken) {
  const lost = broken.reduce(
    (total, outcome) => total + outcome.infraAttempts,
    0
  );
  const note = lost ? ` (${lost} ${lost === 1 ? "attempt" : "attempts"} hit a Boba error)` : "";
  if (blamed(input2.history, broken))
    return `This ${change(input2)} broke ${tests(broken.length)}${note}`;
  return broken.length === 1 ? `Failed on this commit${note}` : `${tests(broken.length)} failed on this commit${note}`;
}
function bobaErrorLines(v, framework) {
  if (!v.bobaErrors.length) return [];
  const shown = v.bobaErrors.slice(0, OPEN_FAILURE_LIMIT);
  const more = v.bobaErrors.length - shown.length;
  return [
    "",
    `\u26A0\uFE0F ${v.bobaErrors.length === 1 ? "1 test" : `${v.bobaErrors.length} tests`} could not run, because of an error in Boba's machine, not in your code: ${shown.map((outcome) => code(title(outcome))).join(", ")}${more ? ` and ${more} more` : ""}`,
    `> ${escapeMarkdown(truncate(describeFailure(v.bobaErrors[0].error, framework).short, 300))}`,
    "",
    `${BOBA_FAULT_FREE} Re-run the job to run ${v.bobaErrors.length === 1 ? "that test" : "those tests"}.`
  ];
}
function brokenWhy(history, broken) {
  const plural = broken.length > 1;
  const repeated = broken.every(
    (outcome) => outcome.attempts - outcome.infraAttempts > 1
  );
  const fail = plural ? "fail" : "fails";
  const failedThisRun = "failed on every attempt in this run";
  const lost = broken.some((outcome) => outcome.infraAttempts > 0) ? ` (attempts that hit an error in Boba's machine aside)` : "";
  const flakyOnMain = broken.some(
    (outcome) => history.main?.tests[outcome.key] === "flaky"
  ) ? `, and ${plural ? "some are" : "it is"} flaky on main` : "";
  if (!blamed(history, broken))
    return `${repeated ? failedThisRun : `${fail} on this commit`}${lost}${flakyOnMain}`;
  return `pass${plural ? "" : "es"} on main but ${repeated ? failedThisRun : `${fail} here`}${lost}`;
}
function mainSummary(history, v) {
  if (!history.main) return null;
  if (v.failingOnMain.length === 0) return "None of them fail on main";
  return `${v.failingOnMain.length} of them fail on main too`;
}
function since(history, outcome) {
  const from = history.main?.failingSince[outcome.key];
  if (!from) return "";
  return `, since ${short(from.sha)} ${ago(from.at)}`;
}
function groupByCause(outcomes, framework) {
  const groups = /* @__PURE__ */ new Map();
  for (const outcome of outcomes) {
    const cause = describeFailure(outcome.error, framework).cause;
    groups.set(cause, [...groups.get(cause) ?? [], outcome]);
  }
  return [...groups.values()].sort((a, b) => b.length - a.length);
}
function traceLink(input2, outcome, prefix, label) {
  const url = traceUrl(input2, outcome);
  return url ? `${prefix}[${label}](${url})` : "";
}
function traceLinks(input2, outcomes) {
  return traceUrl(input2, outcomes[0]) && input2.links.reportUrl ? `[Open the traces](${input2.links.reportUrl}#?q=s:failed)` : null;
}
function traceUrl(input2, outcome) {
  const base = reportBase(input2.links.reportUrl);
  if (!base) return null;
  const card = input2.cards.find((candidate) => candidate.key === outcome.key);
  if (card?.trace)
    return `${base}trace/index.html?trace=${encodeURIComponent(`${base}${card.trace}`)}`;
  return outcome.specId ? `${input2.links.reportUrl}#?testId=${outcome.specId}` : input2.links.reportUrl;
}
function fileLink(links, file) {
  if (!links.pullRequest) return code(file);
  const anchor = createHash("sha256").update(file).digest("hex");
  return `[${code(file)}](https://github.com/${links.repository}/pull/${links.pullRequest}/files#diff-${anchor})`;
}
function reportBase(reportUrl) {
  return reportUrl ? reportUrl.replace(/[^/]*$/, "") : null;
}
function fold(summary, body) {
  return `<details>
<summary><h4>${summary}</h4></summary>

${body}

</details>`;
}
function fence(text, language) {
  const longest = Math.max(
    2,
    ...[...text.matchAll(/`+/g)].map((match) => match[0].length)
  );
  const ticks = "`".repeat(longest + 1);
  return `${ticks}${language}
${text}
${ticks}`;
}
function title(outcome) {
  return outcome.titlePath[outcome.titlePath.length - 1] ?? "";
}
function rerunLine(outcomes) {
  const reran = outcomes.filter((outcome) => outcome.rerun);
  if (!reran.length) return null;
  const passed = reran.filter((outcome) => outcome.rerun === "passed").length;
  const one = reran.length === 1;
  const said = passed === 0 ? `${one ? "it" : "they"} failed again` : passed === reran.length ? `${one ? "it" : `all ${passed}`} passed, so ${one ? "it is" : "they are"} marked flaky` : `${passed} passed, so ${passed === 1 ? "it is" : "they are"} marked flaky`;
  return `Re-ran ${reran.length} failed ${one ? "test" : "tests"}: ${said}`;
}
function tests(count2) {
  return `${count2} ${count2 === 1 ? "test" : "tests"}`;
}
function times(count2) {
  return count2 <= 1 ? "once" : count2 === 2 ? "twice" : `${count2} times`;
}
function short(sha) {
  return sha.slice(0, 7);
}
function ago(at) {
  const minutes = Math.round((Date.now() - at) / 6e4);
  if (minutes < 60) return `${Math.max(1, minutes)} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}
function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function code(text) {
  const line = oneLine(text);
  const longest = Math.max(
    0,
    ...[...line.matchAll(/`+/g)].map((run) => run[0].length)
  );
  const ticks = "`".repeat(longest + 1);
  return longest ? `${ticks} ${line} ${ticks}` : `${ticks}${line}${ticks}`;
}
function clean(text) {
  return (text ?? "").replace(ANSI, "").trim();
}
function withoutCodeFrame(message) {
  return message.split("\n").filter(
    (line) => !/^\s*(>\s*)?\d+ \|/.test(line) && !/^\s+\|/.test(line) && !/^\s+at /.test(line)
  ).join("\n").trim();
}
function truncate(text, limit) {
  return text.length <= limit ? text : `${text.slice(0, limit - 1)}\u2026`;
}
function escapeMarkdown(text) {
  return text.replace(/([\\`*_[\]<>|])/g, "\\$1");
}
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function assertNever2(value) {
  throw new Error(`Unhandled value: ${String(value)}`);
}

// src/suiteReport.ts
var TITLE_LIMIT = 1e3;
var FAILURE_PREVIEW_LIMIT = 1e3;
var GAP = "\n\n";
function combineSuites(results, runUrl, notStarted = 0) {
  const failed = results.filter(({ check }) => check.conclusion === "failure");
  const neutral = results.filter(({ check }) => check.conclusion === "neutral");
  const passed = results.filter(({ check }) => check.conclusion === "success");
  const held = passed.filter((suite) => (suite.quarantinedFailures ?? 0) > 0);
  const first = failed[0] ?? neutral[0];
  const failedCount = failed.length + notStarted;
  const total = results.length + notStarted;
  const title2 = notStarted ? `${failedCount} of ${total} suites failed or did not start` : first ? `${failed.length ? `${failed.length} of ${total} suites failed` : `${passed.length} of ${total} suites passed`} \xB7 ${first.name}: ${first.check.title}` : `${total} ${total === 1 ? "suite" : "suites"} passed`;
  const conclusion = failedCount ? "failure" : neutral.length ? "neutral" : "success";
  const timeout = notStarted ? `**${notStarted} ${notStarted === 1 ? "suite" : "suites"} did not start before the step timed out.**${GAP}` : "";
  const render = (limit, body) => timeout + renderSections(
    [failed, neutral, held].map(
      (group) => group.map((suite) => section(suite, body(suite)))
    ),
    passed.filter((suite) => !held.includes(suite)).map(compactLine),
    limit - timeout.length,
    runUrl
  );
  const prefix = `${COMMENT_MARKER}
`;
  return {
    check: {
      title: title2.replace(/\s+/g, " ").slice(0, TITLE_LIMIT),
      summary: render(SUMMARY_LIMIT, (suite) => suite.check.summary),
      conclusion
    },
    comment: prefix + render(
      COMMENT_LIMIT - prefix.length,
      (suite) => suite.comment.replace(prefix, "")
    )
  };
}
var suiteName = (suite) => escapeMarkdown(suite.name.replace(/\s+/g, " "));
function compactLine(suite) {
  const status = suite.check.conclusion === "failure" ? "Suite failed" : suite.check.conclusion === "neutral" ? "Neutral" : "";
  const time = formatDuration(suite.wallMs);
  const counts = Object.entries(suite.counts).filter(([status2, count2]) => status2 === "passed" || count2 > 0).map(([status2, count2]) => `${count2} ${status2}`);
  return `- **${suiteName(suite)}** \u2014 ${[status, ...counts, time].filter(Boolean).join(" \xB7 ")}`;
}
function section(suite, body) {
  const compact = compactLine(suite);
  const header = `## ${suiteName(suite)}${GAP}`;
  const full = header + body;
  const excerpt = (limit) => {
    const plain = body.split(/(?:^|\n)(?:\s*<details\b|\s*```|\s*~~~)/i, 1)[0];
    const budget = limit - header.length;
    const end = plain.length <= budget ? plain.length : plain.lastIndexOf("\n", budget);
    return end > 0 && budget > 0 ? header + plain.slice(0, end).trimEnd() : compact;
  };
  return {
    minimum: full.length <= FAILURE_PREVIEW_LIMIT ? full : excerpt(FAILURE_PREVIEW_LIMIT),
    full,
    excerpt
  };
}
function renderSections(detailed, passing, limit, runUrl) {
  const footer = (omitted) => omitted ? `${omitted} ${omitted === 1 ? "suite was" : "suites were"} left out. [View the full run](${runUrl}).` : `Some details were shortened. [View the full run](${runUrl}).`;
  const full = [...detailed.flat().map(({ full: full2 }) => full2), ...passing];
  const rendered = full.join(GAP);
  if (rendered.length <= limit) return rendered;
  let room = limit - Math.max(footer(0).length, footer(full.length).length);
  const keptGroups = [];
  for (const group of detailed) {
    const kept = [];
    keptGroups.push(kept);
    for (const section2 of group) {
      const size = section2.minimum.length + GAP.length;
      if (size > room) break;
      room -= size;
      kept.push(section2);
    }
    if (kept.length < group.length) break;
  }
  const keptCount = keptGroups.reduce(
    (total, group) => total + group.length,
    0
  );
  const keptPassing = [];
  if (keptCount === detailed.reduce((total, group) => total + group.length, 0)) {
    for (const line of passing) {
      if (line.length + GAP.length > room) break;
      room -= line.length + GAP.length;
      keptPassing.push(line);
    }
  }
  const shown = keptGroups.flatMap(
    (group) => group.map((section2, index) => {
      const budget = section2.minimum.length + Math.floor(room / (group.length - index));
      const text = section2.full.length <= budget ? section2.full : section2.excerpt(budget);
      room -= text.length - section2.minimum.length;
      return text;
    })
  );
  return [
    ...shown,
    ...keptPassing,
    footer(full.length - shown.length - keptPassing.length)
  ].join(GAP);
}

// src/reportPayload.ts
var POST_BYTES = 1e6;
var CHECK_REQUESTS = 200;
var bytes = (value) => Buffer.byteLength(JSON.stringify(value));
function fitBobaReport(report) {
  const [create, ...patches] = report.checkRun;
  const compact = {
    ...report,
    checkRun: [
      create,
      ...patches.map(({ body }) => ({
        method: "PATCH",
        body: { output: { annotations: body.output.annotations } }
      }))
    ]
  };
  if (compact.checkRun.length <= CHECK_REQUESTS && bytes(compact) <= POST_BYTES)
    return { payload: compact, limited: false };
  const checkRun = [];
  let payload = { ...compact, checkRun };
  const withoutAnnotations = (request) => ({
    ...request,
    body: {
      ...request.body,
      output: { ...request.body.output, annotations: [] }
    }
  });
  const createBase = withoutAnnotations(create);
  if (bytes({ ...payload, checkRun: [createBase] }) > POST_BYTES) {
    const overflow = { failed: [], flaky: [], overflow: true };
    payload = {
      ...payload,
      history: payload.history ? overflow : null,
      verdicts: null,
      suites: report.suites?.map((suite) => ({
        ...suite,
        history: suite.history ? overflow : null,
        verdicts: null
      }))
    };
  }
  let remaining = POST_BYTES - bytes(payload);
  for (const request of compact.checkRun.slice(0, CHECK_REQUESTS)) {
    const next = withoutAnnotations(request);
    remaining -= bytes(next) + (checkRun.length ? 1 : 0);
    if (remaining < 0 && checkRun.length) break;
    checkRun.push(next);
    for (const annotation of request.body.output.annotations) {
      const kept = next.body.output.annotations;
      remaining -= bytes(annotation) + (kept.length ? 1 : 0);
      if (remaining < 0) break;
      kept.push(annotation);
    }
    if (remaining < 0) break;
  }
  return { payload, limited: true };
}

// src/inventory.ts
import { readFileSync as readFileSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { spawnSync as spawnSync2 } from "node:child_process";
var SECRET_INVENTORY_PATH = "/run/boba-secrets";
var CONTAINER_SECRET_INVENTORY_PATH = "/__w/_temp/.boba-secrets";
var RUNNER_SECRET_LIST_PATHS = {
  vm: "/run/boba/secret-list",
  container: "/__e/boba/secret-list"
};
var ARMOR = /^-{3,}/;
function readRunnerSecrets(path = RUNNER_SECRET_LIST_PATHS.vm) {
  try {
    return readFileSync2(path, "utf8").split("\n");
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && (error.code === "ENOENT" || error.code === "EACCES"))
      return null;
    throw error;
  }
}
function parseSecrets(json) {
  if (!json.trim()) return null;
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    throw new Error("secrets must be ${{ toJSON(secrets) }}");
  return Object.values(parsed).filter(
    (value) => typeof value === "string"
  );
}
function secretInventory(values) {
  const lines = values.flatMap((value) => value.split("\n").map((line) => line.trim())).filter((line) => line && !ARMOR.test(line));
  return [
    .../* @__PURE__ */ new Set([
      ...lines,
      ...lines.map(
        (line) => Buffer.from(`x-access-token:${line}`).toString("base64")
      )
    ])
  ];
}
function writeInventory(lines, place = "vm") {
  const content = lines.map((line) => `${line}
`).join("");
  if (place === "container") {
    try {
      writeFileSync2(CONTAINER_SECRET_INVENTORY_PATH, content, { mode: 384 });
      return true;
    } catch {
      return false;
    }
  }
  const path = SECRET_INVENTORY_PATH;
  const result = spawnSync2(
    "sudo",
    [
      "-n",
      "sh",
      "-c",
      `umask 077 && cat > ${path}.new && mv -f ${path}.new ${path}`
    ],
    {
      input: content,
      stdio: ["pipe", "ignore", "inherit"],
      timeout: 5e3
    }
  );
  return result.status === 0;
}
function maskText(text, secrets) {
  return [
    ...new Set(
      secrets.flatMap((value) => [
        value,
        ...value.split("\n").map((line) => line.trim())
      ])
    )
  ].filter(Boolean).sort((a, b) => b.length - a.length).reduce((out, secret) => out.split(secret).join("***"), text);
}

// src/github.ts
import { readFileSync as readFileSync3 } from "node:fs";
function buildCheckRunRequests(sha, output) {
  const summary = output.summary.slice(0, SUMMARY_LIMIT);
  const [first = [], ...rest] = chunk(output.annotations);
  return [
    {
      method: "POST",
      body: {
        name: output.name,
        head_sha: sha,
        status: "completed",
        conclusion: output.conclusion,
        ...output.detailsUrl ? { details_url: output.detailsUrl } : {},
        output: { title: output.title, summary, annotations: first }
      }
    },
    ...rest.map(
      (annotations) => ({
        method: "PATCH",
        body: { output: { title: output.title, summary, annotations } }
      })
    )
  ];
}
async function postCheckRun(context, requests) {
  let checkRun = null;
  for (const request of requests) {
    switch (request.method) {
      case "POST": {
        const created = record(
          await call(
            context,
            "POST",
            `/repos/${context.repository}/check-runs`,
            request.body
          )
        );
        checkRun = { id: Number(created.id), url: String(created.html_url) };
        break;
      }
      case "PATCH":
        if (!checkRun)
          throw new Error("A check run update came before its create");
        await call(
          context,
          "PATCH",
          `/repos/${context.repository}/check-runs/${checkRun.id}`,
          request.body
        );
        break;
      default:
        return assertNever3(request.method);
    }
  }
  return checkRun?.url ?? "";
}
function pushBefore(eventPath) {
  if (!eventPath) return null;
  try {
    const event = JSON.parse(readFileSync3(eventPath, "utf8"));
    const before = typeof event === "object" && event !== null && "before" in event && "after" in event && typeof event.before === "string" ? event.before : null;
    return before && /^[0-9a-f]{40}$/.test(before) && !/^0+$/.test(before) ? before : null;
  } catch {
    return null;
  }
}
function pullRequestNumber(eventPath) {
  if (!eventPath) return null;
  try {
    const event = JSON.parse(readFileSync3(eventPath, "utf8"));
    if (typeof event === "object" && event !== null && "pull_request" in event && typeof event.pull_request === "object" && event.pull_request !== null && "number" in event.pull_request && typeof event.pull_request.number === "number") {
      return event.pull_request.number;
    }
  } catch {
    return null;
  }
  return null;
}
function pullRequestHead(eventPath) {
  if (!eventPath) return null;
  try {
    const event = JSON.parse(readFileSync3(eventPath, "utf8"));
    if (typeof event === "object" && event !== null && "pull_request" in event && typeof event.pull_request === "object" && event.pull_request !== null && "head" in event.pull_request && typeof event.pull_request.head === "object" && event.pull_request.head !== null && "sha" in event.pull_request.head && typeof event.pull_request.head.sha === "string") {
      return event.pull_request.head.sha;
    }
  } catch {
    return null;
  }
  return null;
}
function findMarkedComment(comments) {
  return comments.find((comment) => comment.body?.includes(COMMENT_MARKER))?.id ?? null;
}
async function upsertComment(context, pullRequest, body) {
  for (let page = 1; ; page += 1) {
    const comments = list(
      await call(
        context,
        "GET",
        `/repos/${context.repository}/issues/${pullRequest}/comments?per_page=100&page=${page}`
      )
    ).map((item) => {
      const comment = record(item);
      return {
        id: Number(comment.id),
        body: typeof comment.body === "string" ? comment.body : null
      };
    });
    const existing = findMarkedComment(comments);
    if (existing !== null) {
      await call(
        context,
        "PATCH",
        `/repos/${context.repository}/issues/comments/${existing}`,
        { body }
      );
      return;
    }
    if (comments.length < 100) break;
  }
  await call(
    context,
    "POST",
    `/repos/${context.repository}/issues/${pullRequest}/comments`,
    { body }
  );
}
async function findJobId(context) {
  if (!context.runnerName || !context.token) return null;
  try {
    const response = record(
      await call(
        context,
        "GET",
        `/repos/${context.repository}/actions/runs/${context.runId}/attempts/${context.runAttempt}/jobs?per_page=100`
      )
    );
    const job = list(response.jobs).map(record).find(
      (candidate) => candidate.runner_name === context.runnerName && candidate.status === "in_progress"
    );
    return typeof job?.id === "number" ? job.id : null;
  } catch {
    return null;
  }
}
async function call(context, method, path, body) {
  const response = await fetch(`${context.apiUrl}${path}`, {
    method,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${context.token}`,
      "x-github-api-version": "2022-11-28",
      ...body === void 0 ? {} : { "content-type": "application/json" }
    },
    body: body === void 0 ? void 0 : JSON.stringify(body)
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `GitHub ${method} ${path.split("?")[0]} answered ${response.status}: ${text.slice(0, 500)}`
    );
  }
  const parsed = await response.json();
  return parsed;
}
function record(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? Object.fromEntries(Object.entries(value)) : {};
}
function list(value) {
  return Array.isArray(value) ? value : [];
}
function assertNever3(value) {
  throw new Error(`Unhandled value: ${String(value)}`);
}
function ranElsewhere(jobId, job, github) {
  const here = `${github.repository}@${github.sha}`;
  if (job.repo?.toLowerCase() !== github.repository.toLowerCase())
    return `Boba job ${jobId} ran ${job.repo ? "another repository" : "an unknown repository"}, not ${here}`;
  if (job.sha !== github.sha)
    return `Boba job ${jobId} ran ${github.repository}@${job.sha ?? "an unknown commit"}, not ${here}`;
  return null;
}

// src/api.ts
var RETRY_MS = 2e3;
var RETRY_LIMIT_MS = 5 * 6e4;
var RETRY_AFTER_CAP_MS = 1e4;
var ONCE_TIMEOUT_MS = 5e3;
var READ_TIMEOUT_MS = 3e4;
var ODD_ANSWER_LIMIT_MS = 6e4;
var RETRIED_STATUSES = /* @__PURE__ */ new Set([429, 502, 503, 504]);
var RETRIED_READ_STATUSES = /* @__PURE__ */ new Set([520, 521, 522, 523, 524]);
function brokeByBoba(job) {
  return job.fault === "boba" && job.faultReason !== "NO_VERDICT";
}
var BobaUnanswered = class extends Error {
};
var NoAnswer = class extends Error {
};
var TooManyRequests = class extends Error {
};
var BobaCheckNotPosted = class extends Error {
};
var BobaApi = class {
  /** `token` is null off Boba's runners; Boba then refuses the step and says why. */
  constructor(baseUrl, token) {
    this.baseUrl = baseUrl;
    this.token = token;
  }
  async createJob(request) {
    const body = record(
      await this.call("POST", "/api/boba/jobs", JSON.stringify(request)).catch(
        (error) => {
          throw error instanceof NoAnswer ? new BobaUnanswered(error.message) : error;
        }
      )
    );
    if (typeof body.jobId !== "string") {
      throw new Error("Boba accepted the job but returned no job id");
    }
    return { jobId: body.jobId, startsTogether: body.startsTogether === true };
  }
  async getJob(jobId) {
    const body = record(
      await this.call("GET", `/api/boba/jobs/${encodeURIComponent(jobId)}`)
    );
    return {
      jobId,
      repo: typeof body.repo === "string" ? body.repo : null,
      sha: typeof body.sha === "string" ? body.sha : null,
      tier: body.tier === "standard" || body.tier === "turbo" ? body.tier : null,
      status: isStatus(body.status) ? body.status : "failed",
      phase: typeof body.phase === "string" ? body.phase : null,
      message: typeof body.message === "string" ? body.message : null,
      wallMs: typeof body.wallMs === "number" ? body.wallMs : null,
      githubJobStartedAt: typeof body.githubJobStartedAt === "number" ? body.githubJobStartedAt : null,
      reportDeferred: body.reportDeferred === true,
      reportUrl: body.reportDeferred !== true && typeof body.reportUrl === "string" ? body.reportUrl : null,
      runUrl: typeof body.runUrl === "string" ? body.runUrl : null,
      reportArchiveUrl: typeof body.reportArchiveUrl === "string" ? body.reportArchiveUrl : null,
      generation: typeof body.generation === "string" ? body.generation : null,
      generationMismatch: body.generationMismatch === true,
      code: typeof body.code === "string" ? body.code : null,
      firstRun: body.firstRun === true,
      inRunner: body.inRunner === true,
      configPick: configPickOf(body.build),
      suitePassed: body.suitePassed === true,
      exitsExplained: body.exitsExplained === true,
      stoppedEarly: body.stoppedEarly === true ? stoppedEarlyOf(body) : null,
      maskedValues: typeof body.maskedValues === "number" ? body.maskedValues : 0,
      namesWithheld: body.namesWithheld === true,
      reporterWarnings: Array.isArray(body.reporterWarnings) ? body.reporterWarnings.filter(
        (line) => typeof line === "string"
      ) : [],
      fault: body.fault === "boba" || body.fault === "customer" ? body.fault : null,
      faultReason: typeof body.faultReason === "string" ? body.faultReason : null,
      quarantine: quarantineOf(body.quarantine)
    };
  }
  async reportToGitHub(jobId, report) {
    const body = record(
      await this.call(
        "POST",
        `/api/boba/jobs/${encodeURIComponent(jobId)}/github`,
        JSON.stringify(report)
      ).catch((error) => {
        throw error instanceof NoAnswer || error instanceof TooManyRequests ? new BobaCheckNotPosted(error.message) : error;
      })
    );
    return {
      checkRunUrl: typeof body.checkRunUrl === "string" ? body.checkRunUrl : "",
      commentUrl: typeof body.commentUrl === "string" ? body.commentUrl : null,
      commentSkipped: typeof body.commentSkipped === "string" ? body.commentSkipped : null
    };
  }
  /**
   * Polls until the job ends. At the step's deadline it cancels the job, so
   * its forks are freed at once, and returns the last view it read.
   */
  async waitForJob(jobId, deadline, onPhase, pollMs = 1e3) {
    let lastPhase = null;
    for (; ; ) {
      const job = await this.getJob(jobId);
      if (job.phase !== lastPhase) {
        console.log(
          `Boba job ${jobId}: ${job.status}${job.phase ? `, ${job.phase}` : ""}`
        );
        lastPhase = job.phase;
        onPhase(job.phase);
      }
      if (job.status === "done" || job.status === "failed")
        return { job, timedOut: false };
      if (Date.now() > deadline) {
        await this.cancelJob(jobId, "deadline").catch(
          (error) => console.log(
            `::warning::Boba job ${jobId} was not cancelled: ${error instanceof Error ? error.message : String(error)}`
          )
        );
        return { job, timedOut: true };
      }
      const delay = Math.min(pollMs, Math.max(1, deadline - Date.now()));
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  /** `deadline`: the step's own time ran out, the customer's timeout; `error`: the step itself failed. */
  async cancelJob(jobId, reason) {
    await this.call(
      "POST",
      `/api/boba/jobs/${encodeURIComponent(jobId)}/cancel`,
      JSON.stringify({ reason })
    );
  }
  /** The in-progress PR comment; it can never cover a later result, so nothing waits on it. */
  async postProgress(jobId, settingUp, signal) {
    await this.call(
      "POST",
      `/api/boba/jobs/${encodeURIComponent(jobId)}/progress`,
      JSON.stringify({ settingUp }),
      signal
    );
  }
  async getHistory(jobId, pullRequest, signal, before = null) {
    const query = new URLSearchParams();
    if (pullRequest !== null) query.set("pullRequest", String(pullRequest));
    if (before !== null) query.set("before", before);
    const body = record(
      await this.call(
        "GET",
        `/api/boba/jobs/${encodeURIComponent(jobId)}/history${query.size ? `?${query.toString()}` : ""}`,
        void 0,
        signal
      )
    );
    const main2 = body.main === null ? null : record(body.main);
    const statuses = (value) => Object.fromEntries(
      Object.entries(record(value)).filter(
        (entry) => entry[1] === "failed" || entry[1] === "flaky"
      )
    );
    return {
      main: main2 && {
        sha: typeof main2.sha === "string" ? main2.sha : null,
        tests: statuses(main2.tests),
        failingSince: Object.fromEntries(
          Object.entries(record(main2.failingSince)).flatMap(([key, value]) => {
            const since2 = record(value);
            return typeof since2.sha === "string" && typeof since2.at === "number" ? [[key, { sha: since2.sha, at: since2.at }]] : [];
          })
        )
      },
      previouslyFailing: body.previouslyFailing === null ? null : list(body.previouslyFailing).filter(
        (key) => typeof key === "string"
      ),
      changedFiles: list(body.changedFiles).filter(
        (file) => typeof file === "string"
      ),
      changedFilesKnown: body.changedFilesKnown === true
    };
  }
  async downloadReport(url, destination) {
    const response = await fetch(url);
    if (!response.ok || !response.body) {
      await response.body?.cancel().catch(() => void 0);
      throw new Error(`Boba's report download answered ${response.status}`);
    }
    await writeArchive(response.body, destination);
  }
  async call(method, path, body, once) {
    const giveUpAt = once ? 0 : Date.now() + RETRY_LIMIT_MS;
    let oddSince = null;
    for (; ; ) {
      const response = await this.fetch(method, path, body, once, giveUpAt);
      const text = await response.text().catch(() => null);
      const parsed = text === null ? void 0 : parseJson(text);
      const fromBoba = isRecord(parsed) && (response.ok || typeof parsed.type === "string");
      if (method === "GET" && !once && !fromBoba && response.status !== 401 && response.status !== 403 && Date.now() - (oddSince ??= Date.now()) <= ODD_ANSWER_LIMIT_MS) {
        console.log(
          `Boba GET ${path} answered ${response.status} with no answer of Boba's; trying again`
        );
        await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
        continue;
      }
      if (!response.ok) {
        const message = readMessage(parsed);
        if (response.status >= 500)
          throw new NoAnswer(
            `Boba ${method} ${path} answered ${response.status}: ${(message ?? text ?? "").slice(0, 500)}`
          );
        const said = message && (response.status === 401 || response.status === 403) ? `Boba refused this step: ${message}` : `Boba ${method} ${path} answered ${response.status}: ${(message ?? text ?? "").slice(0, 500)}`;
        throw response.status === 429 ? new TooManyRequests(said) : new Error(said);
      }
      if (parsed === void 0)
        throw new Error(
          `Boba ${method} ${path} answered ${response.status} with no JSON: ${(text ?? "").slice(0, 200)}`
        );
      return parsed;
    }
  }
  /**
   * Rides out a deploy or restart of Boba: a gateway answer (502, 503, 504)
   * means the request never reached it, so any call is sent again, and a
   * read is also sent again after a dropped connection, a read that took
   * too long, or Cloudflare's 520 to 524. A rate limit (429) is waited out
   * the same way: the runners on one machine share an address.
   */
  async fetch(method, path, body, once, giveUpAt) {
    let response;
    for (; ; ) {
      try {
        const timeout = once ? AbortSignal.any([once, AbortSignal.timeout(ONCE_TIMEOUT_MS)]) : method === "GET" ? AbortSignal.timeout(READ_TIMEOUT_MS) : void 0;
        response = await fetch(`${this.baseUrl}${path}`, {
          method,
          headers: {
            ...this.token ? { authorization: `Bearer ${this.token}` } : {},
            ...body ? { "content-type": "application/json" } : {}
          },
          body,
          ...timeout ? { signal: timeout } : {}
        });
      } catch (error) {
        if (method !== "GET" || Date.now() > giveUpAt)
          throw new NoAnswer(
            `Boba ${method} ${path} got no answer: ${error instanceof Error ? error.message : String(error)}`
          );
        console.log(
          `Boba GET ${path} failed (${error instanceof Error ? error.message : String(error)}); trying again`
        );
        await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
        continue;
      }
      const retried = RETRIED_STATUSES.has(response.status) || method === "GET" && RETRIED_READ_STATUSES.has(response.status);
      if (!retried || Date.now() > giveUpAt) return response;
      const waitMs = retryAfterMs(response.headers.get("retry-after"));
      await response.body?.cancel();
      console.log(`Boba answered ${response.status}; trying again`);
      await new Promise(
        (resolve) => setTimeout(
          resolve,
          Math.min(Math.max(waitMs, RETRY_MS), RETRY_AFTER_CAP_MS)
        )
      );
    }
  }
};
function retryAfterMs(header) {
  if (!header) return 0;
  const seconds = Number(header);
  const ms = Number.isFinite(seconds) ? seconds * 1e3 : Date.parse(header) - Date.now();
  return Number.isFinite(ms) ? ms : 0;
}
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return void 0;
  }
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readMessage(body) {
  return isRecord(body) && typeof body.message === "string" ? body.message : null;
}
function isStatus(value) {
  return value === "queued" || value === "running" || value === "done" || value === "failed";
}
function stoppedEarlyOf(body) {
  if (typeof body.testsNotRun === "number" && typeof body.testCount === "number")
    return { of: "tests", notRun: body.testsNotRun, total: body.testCount };
  const files = body.filesNotRun;
  if (isRecord(files) && typeof files.notRun === "number" && typeof files.total === "number")
    return { of: "files", notRun: files.notRun, total: files.total };
  return { of: null };
}
function quarantineOf(value) {
  const body = record(value);
  return {
    suite: typeof body.suite === "string" ? body.suite : null,
    tests: list(body.tests).flatMap((test) => {
      const rule = record(test);
      return typeof rule.testId === "string" && typeof rule.until === "number" ? [
        {
          testId: rule.testId,
          until: rule.until,
          ticketUrl: typeof rule.ticketUrl === "string" ? rule.ticketUrl : null
        }
      ] : [];
    })
  };
}
function configPickOf(build) {
  const pick = isRecord(build) ? build.configPick : null;
  return isRecord(pick) && typeof pick.config === "string" && typeof pick.seen === "number" ? { config: pick.config, seen: pick.seen } : null;
}

// src/main.ts
var DEFAULT_API_URL = "https://www.coldtea.ai";
var STEP_FILES = {
  vm: "/run/boba/step.json",
  container: "/__e/boba/step.json"
};
function input(name2, fallback = "") {
  const value = process.env[`INPUT_${name2.replace(/ /g, "_").toUpperCase()}`];
  return value?.trim() || fallback;
}
function required(name2) {
  const value = process.env[name2];
  if (!value)
    throw new Error(`${name2} is not set; this step runs inside GitHub Actions`);
  return value;
}
function frameworkInput(suites) {
  const value = input("framework", "auto");
  switch (value) {
    case "auto":
    case "playwright":
      return value;
    case "vitest":
    case "pytest":
      if (input("project") || input("playwright-args") || suites)
        throw new Error(
          `project, playwright-args and suites are Playwright's; with framework ${value}, pass ${value}'s own flags in args`
        );
      return value;
    default:
      throw new Error(
        `framework is auto, playwright, vitest or pytest, not ${value}`
      );
  }
}
function trueOrFalseInput(name2, fallback) {
  const value = input(name2, fallback);
  switch (value.toLowerCase()) {
    case "true":
      return true;
    case "false":
      return false;
    default:
      throw new Error(`${name2} is true or false, not ${value}`);
  }
}
function stepLimitMinutes(waitMinutes) {
  return Number.isFinite(waitMinutes) && waitMinutes > 0 ? waitMinutes : null;
}
function tierInput() {
  const turbo = input("turbo", "false");
  switch (turbo.toLowerCase()) {
    case "true":
      return "turbo";
    case "false":
      return "standard";
    default:
      throw new Error(`turbo is true or false, not ${turbo}`);
  }
}
async function readReport(api, job, name2 = "boba-report") {
  if (!job.reportArchiveUrl)
    throw new Error(`Boba job ${job.jobId} finished without a report`);
  const root = process.env.RUNNER_TEMP || tmpdir();
  const archive = join2(root, `${name2}.tar.gz`);
  const directory = join2(root, name2);
  rmSync3(directory, { recursive: true, force: true });
  mkdirSync2(directory, { recursive: true });
  await api.downloadReport(job.reportArchiveUrl, archive);
  const extracted = spawnSync3("tar", ["-xzf", archive, "-C", directory], {
    stdio: "inherit"
  });
  if (extracted.status !== 0)
    throw new Error("The report archive did not unpack");
  if (!job.reportDeferred)
    console.log(`Merged report unpacked into ${directory}`);
  const suiteFile = join2(directory, "suite.json");
  const cardsFile = join2(directory, "html", "boba", "cards.json");
  const outputFile = join2(directory, "html", "boba", "output.txt");
  return {
    output: existsSync(outputFile) ? readFileSync4(outputFile, "utf8") : null,
    report: parseReport(readFileSync4(join2(directory, "results.json"), "utf8")),
    cards: existsSync(cardsFile) ? JSON.parse(readFileSync4(cardsFile, "utf8")) : [],
    adapter: existsSync(suiteFile) ? withPythons(
      suiteAdapter(JSON.parse(readFileSync4(suiteFile, "utf8"))),
      process.env.GITHUB_WORKSPACE ?? null
    ) : null
  };
}
function withPythons(adapter, workspace) {
  if (adapter?.framework !== "pytest" || !workspace) return adapter;
  const has = (path) => existsSync(join2(workspace, path));
  return {
    ...adapter,
    pythons: Object.fromEntries(
      pytestFolders(adapter).map((folder) => [folder, pythonOf(folder, has)])
    )
  };
}
function suiteAdapter(suite) {
  if (typeof suite !== "object" || suite === null) return null;
  const framework = Reflect.get(suite, "framework");
  if (framework !== "vitest" && framework !== "pytest") return null;
  const strings = (value) => Array.isArray(value) ? value.filter((each) => typeof each === "string") : [];
  const record2 = (value, of) => Object.fromEntries(
    typeof value === "object" && value !== null ? Object.entries(value).flatMap(([key, each]) => {
      const parsed = of(each);
      return parsed === null ? [] : [[key, parsed]];
    }) : []
  );
  return {
    framework,
    configs: record2(Reflect.get(suite, "configs"), strings),
    directories: record2(
      Reflect.get(suite, "directories"),
      (each) => typeof each === "string" ? each : null
    )
  };
}
var HISTORY_LIMIT = 200;
function historyRecord(outcomes) {
  if (!outcomes.length) return null;
  const failed = outcomes.filter((outcome) => outcome.status === "unexpected");
  const flaky = outcomes.filter((outcome) => outcome.status === "flaky");
  if (failed.length + flaky.length > HISTORY_LIMIT)
    return { failed: [], flaky: [], overflow: true };
  return {
    failed: failed.map((outcome) => outcome.key),
    flaky: flaky.map((outcome) => outcome.key),
    overflow: false
  };
}
function readStepFile() {
  const places = ["vm", "container"];
  for (const place of places) {
    let text;
    try {
      text = readFileSync4(STEP_FILES[place], "utf8");
    } catch {
      continue;
    }
    return parseStepFile(text, place);
  }
  return null;
}
function parseStepFile(text, place) {
  const parsed = JSON.parse(text);
  if (typeof parsed === "object" && parsed !== null && "apiUrl" in parsed && "token" in parsed && typeof parsed.apiUrl === "string" && typeof parsed.token === "string")
    return { apiUrl: parsed.apiUrl, token: parsed.token, place };
  throw new Error(`${STEP_FILES[place]} is not what Boba writes there`);
}
function leaveSecretInventory(tokens, place) {
  const fromRunner = readRunnerSecrets(RUNNER_SECRET_LIST_PATHS[place]);
  const fromInput = parseSecrets(input("secrets"));
  if (fromRunner === null && fromInput === null) {
    console.log(
      "::warning::This runner does not list the job's secrets and the step has no `secrets: ${{ toJSON(secrets) }}`, so Boba cannot check a saved copy of this machine for them and will not save one."
    );
    return;
  }
  const values = [
    ...fromRunner ?? [],
    ...fromInput ?? [],
    ...tokens,
    process.env.ACTIONS_RUNTIME_TOKEN ?? "",
    process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN ?? ""
  ];
  if (!writeInventory(secretInventory(values), place))
    console.log(
      "::warning::Could not leave the list of secrets for Boba's check, so this machine will not be saved."
    );
}
function maskedPartsOf(environment, masked) {
  return Object.entries(environment).flatMap(
    ([name2, value]) => [...masked].flatMap((secret) => {
      const parts = [];
      for (let start = value.indexOf(secret); start >= 0; start = value.indexOf(secret, start + secret.length))
        parts.push({ name: name2, start, end: start + secret.length });
      return parts;
    })
  );
}
var STEP_STARTED_MS = Date.now();
async function main() {
  const step = readStepFile();
  const apiToken = step?.token ?? input("api-token");
  const githubToken = input("github-token");
  for (const secret of [apiToken, githubToken]) {
    if (secret) console.log(`::add-mask::${secret}`);
  }
  const post = input("post", "true") !== "false";
  const tier = tierInput();
  const suites = parseSuites(input("suites"));
  const framework = frameworkInput(suites !== null);
  const args = shellWords(input("args"));
  const playwrightArgs = shellWords(
    input("playwright-args"),
    "playwright-args"
  );
  const command = input("command");
  if (command && (!step || input("job-id")))
    throw new Error(
      "command: requires a Boba runner and cannot be used with job-id"
    );
  if (suites && args.length)
    throw new Error("args is for one suite: give each of suites its own args");
  const github = {
    apiUrl: process.env.GITHUB_API_URL || "https://api.github.com",
    token: githubToken,
    repository: required("GITHUB_REPOSITORY"),
    sha: required("GITHUB_SHA"),
    headSha: pullRequestHead(process.env.GITHUB_EVENT_PATH) ?? required("GITHUB_SHA"),
    runId: required("GITHUB_RUN_ID"),
    runAttempt: process.env.GITHUB_RUN_ATTEMPT || "1",
    runnerName: process.env.RUNNER_NAME || null
  };
  if (!step && !apiToken && github.runnerName?.startsWith("boba-"))
    throw new Error(
      "Boba could not read the file it leaves for this step. In a job with a container image, the container must run as root (no --user in its options)."
    );
  if (!step && apiToken && post && !githubToken)
    throw new Error("github-token is required to post the check");
  if (suites && (!step || input("job-id")))
    throw new Error(
      "suites runs on runs-on: coldtea-boba, in a step without job-id"
    );
  const api = new BobaApi(
    (step?.apiUrl ?? input("api-url", DEFAULT_API_URL)).replace(/\/$/, ""),
    apiToken || null
  );
  const waitMinutes = Number(input("timeout-minutes", "60"));
  const deadline = Date.now() + waitMinutes * 6e4;
  if (!input("job-id") && github.runnerName?.startsWith("boba-"))
    leaveSecretInventory([githubToken, apiToken], step?.place ?? "vm");
  const { configReporters, oidc } = reporterInputs(process.env);
  const environment = jobEnvironment(
    process.env,
    [apiToken, githubToken],
    oidc
  );
  const masked = /* @__PURE__ */ new Set([
    ...readRunnerSecrets(RUNNER_SECRET_LIST_PATHS[step?.place ?? "vm"]) ?? [],
    ...parseSecrets(input("secrets")) ?? [],
    // Sent with the environment: a secret wherever Boba finds it, as the runner masks it.
    ...oidc ? [process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN ?? ""] : []
  ]);
  masked.delete("");
  const timingId = input("timing-suite-id");
  const timingRoot = input("timing-generated-root");
  const workflowJob = process.env.GITHUB_JOB;
  const action = process.env.GITHUB_ACTION;
  const generatedTiming = step && timingId && timingRoot && workflowJob && action ? { id: timingId, root: timingRoot, workflowJob, action } : void 0;
  if (suites && step) {
    await runSuites({
      api,
      github,
      tier,
      post,
      deadline,
      waitMinutes,
      environment,
      stepCommand: command,
      generatedTiming,
      masked,
      secrets: [...masked, apiToken, githubToken],
      configReporters,
      suites: nameSuites([
        {
          name: null,
          config: input("config"),
          args: playwrightArgs,
          env: {}
        },
        ...suites
      ])
    });
    return;
  }
  const testEnvironment = suiteEnvironment(environment, command);
  const outputs = outputsInput(input("outputs"));
  const rerunFailed = trueOrFalseInput("rerun-failed", "false");
  const jobId = input("job-id") || (await api.createJob({
    repo: github.repository,
    sha: github.sha,
    runId: github.runId,
    runAttempt: github.runAttempt,
    // With a step token Boba finds the job itself.
    jobId: step ? null : await findJobId(github),
    runnerName: github.runnerName,
    tier,
    project: input("project"),
    playwrightArgs,
    framework,
    args,
    outputs,
    ...step && post && !rerunFailed && !outputs.length && (framework === "playwright" || framework === "auto") ? { deferReport: true } : {},
    failFast: trueOrFalseInput("fail-fast", "true"),
    rerunFailed,
    configReporters,
    timeoutMinutes: stepLimitMinutes(waitMinutes),
    workingDirectory: input("working-directory"),
    config: input("config"),
    ...generatedTiming ? { generatedTiming } : {},
    environment: testEnvironment,
    maskedParts: maskedPartsOf(testEnvironment, masked)
  })).jobId;
  console.log(`Waiting for Boba job ${jobId}`);
  const pullRequest = pullRequestNumber(process.env.GITHUB_EVENT_PATH);
  const historyStarted = performance.now();
  const stopHistory = new AbortController();
  let history = null;
  void api.getHistory(
    jobId,
    pullRequest,
    stopHistory.signal,
    pullRequest === null ? pushBefore(process.env.GITHUB_EVENT_PATH) : null
  ).then((read) => {
    history = read;
    console.log(
      `Boba history read in ${Math.round(performance.now() - historyStarted)} ms`
    );
  }).catch(
    (error) => console.log(
      `::warning::${historyUnreadLine(error instanceof Error ? error.message : String(error))}`
    )
  );
  const checkName = input("check-name", "Boba");
  const stopProgress = new AbortController();
  let shown = null;
  const showProgress = (phase) => {
    const stage = phase === "building" ? "settingUp" : phase === "listing" || phase === "running" ? "running" : null;
    if (!step || !post || !stage || stage === shown || shown === "running")
      return;
    shown = stage;
    void api.postProgress(jobId, stage === "settingUp", stopProgress.signal).catch(() => {
    });
  };
  const { job, timedOut } = await api.waitForJob(jobId, deadline, showProgress);
  stopProgress.abort();
  const elsewhere = ranElsewhere(jobId, job, github);
  if (elsewhere) throw new Error(elsewhere);
  const { built, outcomes, ran, verdicts, quarantined } = await resultOf({
    api,
    job,
    timedOut,
    secrets: [...masked, apiToken, githubToken],
    github,
    pullRequest,
    waitMinutes,
    tier,
    history: () => {
      if (!history) {
        stopHistory.abort();
        console.log(`::warning::${HISTORY_LATE_LINE}`);
      }
      return history;
    }
  });
  const requests = buildCheckRunRequests(github.sha, {
    name: checkName,
    title: built.check.title,
    summary: built.check.summary,
    conclusion: built.check.conclusion,
    detailsUrl: job.reportUrl,
    annotations: toAnnotations(outcomes, quarantined)
  });
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${built.check.summary}
`);
  }
  if (!post) {
    const [create] = requests;
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          requests: requests.length,
          annotations: requests.reduce(
            (total, request) => total + request.body.output.annotations.length,
            0
          ),
          create: {
            ...create.body,
            output: {
              ...create.body.output,
              annotations: create.body.output.annotations.slice(0, 5)
            }
          },
          comment: built.comment
        },
        null,
        2
      )
    );
  } else if (step) {
    await postThroughBoba(api, github, jobId, {
      checkRun: requests,
      pullRequest,
      comment: pullRequest === null ? null : built.comment,
      cause: built.cause,
      bobaErrors: built.bobaErrors,
      // A run on another commit's build says nothing about this commit.
      history: ran && !job.generationMismatch ? historyRecord(outcomes) : null,
      verdicts
    });
  } else {
    console.log(`Check run: ${await postCheckRun(github, requests)}`);
    if (pullRequest !== null)
      await upsertComment(github, pullRequest, built.comment);
  }
  if (built.check.conclusion === "failure") process.exitCode = 1;
}
async function postThroughBoba(api, github, jobId, report) {
  const { limited, payload } = fitBobaReport(report);
  if (limited)
    console.log(
      "::notice::Some test annotations or history did not fit. See the run's full report."
    );
  let posted;
  try {
    posted = await api.reportToGitHub(jobId, payload);
  } catch (error) {
    if (!(error instanceof BobaCheckNotPosted)) throw error;
    console.log(
      `::warning title=Boba could not post its check::${error.message.replace(/\s+/g, " ")}. This step passes or fails on its tests.`
    );
    console.log(
      `Checks: ${process.env.GITHUB_SERVER_URL || "https://github.com"}/${github.repository}/commit/${github.sha}/checks`
    );
    return;
  }
  console.log(`Check run: ${posted.checkRunUrl}`);
  if (posted.commentUrl) console.log(`Comment: ${posted.commentUrl}`);
  if (posted.commentSkipped) console.log(`::warning::${posted.commentSkipped}`);
}
async function resultOf(input2) {
  const { job, timedOut, github } = input2;
  const ran = job.status === "done";
  const handing = ran && job.reportArchiveUrl && process.env.GITHUB_WORKSPACE ? receiveOutputs(
    `${job.reportArchiveUrl}/outputs`,
    process.env.GITHUB_WORKSPACE,
    join2(
      process.env.RUNNER_TEMP || tmpdir(),
      `${input2.reportName ?? "boba-report"}-outputs.tar.gz`
    ),
    STEP_STARTED_MS
  ) : null;
  const { report, cards, output, adapter } = ran ? await readReport(input2.api, job, input2.reportName) : { report: { suites: [] }, cards: [], output: null, adapter: null };
  await handing;
  const mask = (text) => maskText(text, input2.secrets);
  const outcomes = collectOutcomes(report).map(
    (outcome) => maskOutcome(outcome, mask)
  );
  const history = input2.history();
  const quarantined = quarantinedOf(outcomes, job.quarantine);
  const built = buildReport({
    sha: github.headSha,
    outcomes,
    wallMs: job.wallMs,
    jobMs: job.githubJobStartedAt === null ? null : Math.max(0, Date.now() - job.githubJobStartedAt),
    history: history ?? NO_HISTORY,
    cards,
    links: {
      reportUrl: job.reportUrl,
      runUrl: `${process.env.GITHUB_SERVER_URL || "https://github.com"}/${github.repository}/actions/runs/${github.runId}`,
      repository: github.repository,
      pullRequest: input2.pullRequest
    },
    globalErrors: globalErrorMessages(report).map(mask),
    output: output && mask(output),
    stopped: ran ? null : mask(
      job.message ?? (timedOut ? "The suite did not finish in time" : "The job failed")
    ),
    generationMismatch: ran && job.generationMismatch,
    firstRun: ran && job.firstRun,
    // Boba's own limit, or the step's timeout-minutes when it stopped first.
    timeLimitMinutes: timedOut ? input2.waitMinutes : !ran && job.code === "TIMED_OUT" ? BOBA_LIMIT_MINUTES : null,
    stepLimitMinutes: stepLimitMinutes(input2.waitMinutes),
    inRunner: job.inRunner,
    tier: input2.tier,
    suitePassed: job.suitePassed,
    exitsExplained: job.exitsExplained,
    failOnFlaky: failOnFlakyOf(report, adapter),
    adapter,
    stoppedEarly: ran ? job.stoppedEarly : null,
    maskedValues: ran ? job.maskedValues : 0,
    namesWithheld: ran && job.namesWithheld,
    bobaFault: brokeByBoba(job),
    code: job.code,
    configPick: ran ? job.configPick : null,
    suite: input2.suite,
    quarantined
  });
  for (const line of built.logLines) console.log(line);
  for (const line of reporterWarningCommands(job.reporterWarnings, mask))
    console.log(line);
  return {
    built,
    outcomes,
    ran,
    verdicts: ran ? verdictKeys(outcomes, history ?? NO_HISTORY, quarantined) : null,
    quarantined
  };
}
var PLANNED_PHASES = /* @__PURE__ */ new Set(["running", "merging", "storing"]);
async function plannedPast(api, jobId, deadline) {
  for (; ; ) {
    const job = await api.getJob(jobId);
    if (job.status === "done" || job.status === "failed" || PLANNED_PHASES.has(job.phase ?? "") || Date.now() > deadline)
      return;
    await sleep(1e3);
  }
}
async function runSuites(run) {
  const { api, github, suites } = run;
  const others = suites.slice(1);
  const pollMs = Math.max(1e3, suites.length * 40);
  const pullRequest = pullRequestNumber(process.env.GITHUB_EVENT_PATH);
  const before = pullRequest === null ? pushBefore(process.env.GITHUB_EVENT_PATH) : null;
  const stopHistory = new AbortController();
  const jobs = [];
  try {
    await startStepSuites({
      count: suites.length,
      deadline: run.deadline,
      create: startSuite,
      waitForPlan: (jobId) => plannedPast(api, jobId, run.deadline)
    });
    if (!jobs.length)
      throw new Error("The Boba step timed out before it could start a suite");
    await finishSuites();
  } catch (error) {
    stopHistory.abort();
    await Promise.all(
      jobs.map((entry) => api.cancelJob(entry.jobId, "error").catch(() => {
      }))
    );
    throw error;
  }
  async function startSuite(index, leadJobId) {
    const suite = suites[index];
    const environment = suiteEnvironment(
      { ...run.environment, ...suite.env },
      suite.command,
      run.stepCommand
    );
    const created = await api.createJob({
      repo: github.repository,
      sha: github.sha,
      runId: github.runId,
      runAttempt: github.runAttempt,
      jobId: null,
      runnerName: github.runnerName,
      tier: run.tier,
      // The step's project input is its own command's.
      project: index === 0 ? input("project") : "",
      playwrightArgs: suite.args,
      failFast: trueOrFalseInput("fail-fast", "true"),
      rerunFailed: trueOrFalseInput("rerun-failed", "false"),
      configReporters: run.configReporters,
      timeoutMinutes: stepLimitMinutes(run.waitMinutes),
      workingDirectory: input("working-directory"),
      config: suite.config,
      ...index === 0 && run.generatedTiming ? { generatedTiming: run.generatedTiming } : {},
      environment,
      maskedParts: maskedPartsOf(environment, run.masked),
      outputs: outputsInput(input("outputs")),
      suite: {
        name: suite.name,
        leadJobId,
        others: leadJobId ? [] : others.map((other) => ({
          name: other.name,
          config: other.config,
          playwrightArgs: other.args
        }))
      }
    });
    const { jobId } = created;
    console.log(`Boba job ${jobId} runs suite ${suite.name}`);
    const waited = api.waitForJob(jobId, run.deadline, () => {
    }, pollMs);
    waited.catch(() => {
    });
    const entry = { jobId, history: null, waited };
    void api.getHistory(jobId, pullRequest, stopHistory.signal, before).then((read) => {
      entry.history = read;
    }).catch(
      (error) => console.log(
        `::warning::Boba could not read earlier results of suite ${suite.name}, so its failures count as this PR's: ${error instanceof Error ? error.message : String(error)}`
      )
    );
    jobs[index] = entry;
    return {
      ...created,
      startsTogether: created.startsTogether && !suites.some(
        ({ env }) => env.GITHUB_WORKSPACE !== void 0 && env.GITHUB_WORKSPACE !== run.environment.GITHUB_WORKSPACE
      )
    };
  }
  async function finishSuites() {
    const results = [];
    for (const [index, entry] of jobs.entries()) {
      const { job, timedOut } = await entry.waited;
      const elsewhere = ranElsewhere(entry.jobId, job, github);
      if (elsewhere) throw new Error(elsewhere);
      const result = await resultOf({
        api,
        job,
        timedOut,
        secrets: run.secrets,
        github,
        pullRequest,
        waitMinutes: run.waitMinutes,
        tier: run.tier,
        history: () => entry.history,
        reportName: `boba-report-${index}`,
        suite: suites[index].name
      });
      results.push({ ...result, job, entry, suite: suites[index] });
    }
    stopHistory.abort();
    const [first, ...rest] = results;
    const runUrl = first.job.runUrl ?? `${process.env.GITHUB_SERVER_URL || "https://github.com"}/${github.repository}/actions/runs/${github.runId}`;
    const combined = combineSuites(
      results.map(({ built, job, suite, outcomes, quarantined }) => ({
        name: suite.name,
        check: built.check,
        comment: built.comment,
        counts: countOutcomes(outcomes),
        wallMs: job.wallMs,
        quarantinedFailures: outcomes.filter(
          (outcome) => heldBack(outcome, quarantined)
        ).length
      })),
      runUrl,
      suites.length - results.length
    );
    const requests = buildCheckRunRequests(github.sha, {
      name: input("check-name") || "Boba",
      title: combined.check.title,
      summary: combined.check.summary,
      conclusion: combined.check.conclusion,
      detailsUrl: runUrl,
      annotations: results.flatMap(
        (result) => toAnnotations(result.outcomes, result.quarantined)
      )
    });
    if (process.env.GITHUB_STEP_SUMMARY)
      appendFileSync(
        process.env.GITHUB_STEP_SUMMARY,
        `${combined.check.summary}
`
      );
    const historyOf = (result) => result.ran && !result.job.generationMismatch ? historyRecord(result.outcomes) : null;
    if (!run.post) {
      console.log(
        JSON.stringify(
          {
            dryRun: true,
            suites: results.map((result) => ({
              name: result.suite.name,
              jobId: result.entry.jobId,
              conclusion: result.built.check.conclusion,
              title: result.built.check.title
            })),
            check: combined.check.title,
            conclusion: combined.check.conclusion
          },
          null,
          2
        )
      );
    } else {
      await postThroughBoba(api, github, first.entry.jobId, {
        checkRun: requests,
        pullRequest,
        comment: pullRequest === null ? null : combined.comment,
        cause: first.built.cause,
        bobaErrors: first.built.bobaErrors,
        history: historyOf(first),
        verdicts: first.verdicts,
        suites: rest.map((result) => ({
          jobId: result.entry.jobId,
          history: historyOf(result),
          cause: result.built.cause,
          bobaErrors: result.built.bobaErrors,
          verdicts: result.verdicts
        }))
      });
    }
    if (combined.check.conclusion === "failure") process.exitCode = 1;
  }
}
main().catch((error) => {
  console.log(
    `::error::${error instanceof Error ? error.message : String(error)}`
  );
  if (error instanceof BobaUnanswered)
    console.log(`::error::${BOBA_UNANSWERED}`);
  process.exitCode = 1;
});
