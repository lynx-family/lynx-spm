/** build time: Fri, 13 Nov 2026 17:26:30 GMT, commit: 72403dd067af72ac121c198bc7d351f18df50dd3 */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true,
  configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports,
    mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(
          from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(
  mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod,
    enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/global.js
  var require_global = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/globa\
l.js"(exports, module2) {
      var check = function(it) {
        return it && it.Math == Math && it;
      };
      module2.exports = // eslint-disable-next-line no-undef
      check(typeof globalThis == "object" && globalThis) || check(typeof window ==
      "object" && window) || check(typeof self == "object" && self) || check(typeof global ==
      "object" && global) || // eslint-disable-next-line no-new-func
      Function("return this")();
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/fails.js
  var require_fails = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/fails\
.js"(exports, module2) {
      module2.exports = function(exec) {
        try {
          return !!exec();
        } catch (error) {
          return true;
        }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/descriptors.js
  var require_descriptors = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/descr\
iptors.js"(exports, module2) {
      var fails = require_fails();
      module2.exports = !fails(function() {
        return Object.defineProperty({}, 1, { get: function() {
          return 7;
        } })[1] != 7;
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-property-is-enumerable.js
  var require_object_property_is_enumerable = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-property-is-enumerable.js"(exports) {
      "use strict";
      var nativePropertyIsEnumerable = {}.propertyIsEnumerable;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var NASHORN_BUG = getOwnPropertyDescriptor && !nativePropertyIsEnumerable.
      call({ 1: 2 }, 1);
      exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      } : nativePropertyIsEnumerable;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/create-property-descriptor.js
  var require_create_property_descriptor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/creat\
e-property-descriptor.js"(exports, module2) {
      module2.exports = function(bitmap, value) {
        return {
          enumerable: !(bitmap & 1),
          configurable: !(bitmap & 2),
          writable: !(bitmap & 4),
          value
        };
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/classof-raw.js
  var require_classof_raw = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/class\
of-raw.js"(exports, module2) {
      var toString = {}.toString;
      module2.exports = function(it) {
        return toString.call(it).slice(8, -1);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/indexed-object.js
  var require_indexed_object = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/index\
ed-object.js"(exports, module2) {
      var fails = require_fails();
      var classof = require_classof_raw();
      var split = "".split;
      module2.exports = fails(function() {
        return !Object("z").propertyIsEnumerable(0);
      }) ? function(it) {
        return classof(it) == "String" ? split.call(it, "") : Object(it);
      } : Object;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/require-object-coercible.js
  var require_require_object_coercible = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/requi\
re-object-coercible.js"(exports, module2) {
      module2.exports = function(it) {
        if (it == void 0)
          throw TypeError("Can't call method on " + it);
        return it;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-indexed-object.js
  var require_to_indexed_object = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-in\
dexed-object.js"(exports, module2) {
      var IndexedObject = require_indexed_object();
      var requireObjectCoercible = require_require_object_coercible();
      module2.exports = function(it) {
        return IndexedObject(requireObjectCoercible(it));
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-object.js
  var require_is_object = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-ob\
ject.js"(exports, module2) {
      module2.exports = function(it) {
        return typeof it === "object" ? it !== null : typeof it === "function";
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-primitive.js
  var require_to_primitive = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-pr\
imitive.js"(exports, module2) {
      var isObject2 = require_is_object();
      module2.exports = function(input, PREFERRED_STRING) {
        if (!isObject2(input))
          return input;
        var fn, val;
        if (PREFERRED_STRING && typeof (fn = input.toString) == "function" && !isObject2(
        val = fn.call(input)))
          return val;
        if (typeof (fn = input.valueOf) == "function" && !isObject2(val = fn.call(
        input)))
          return val;
        if (!PREFERRED_STRING && typeof (fn = input.toString) == "function" && !isObject2(
        val = fn.call(input)))
          return val;
        throw TypeError("Can't convert object to primitive value");
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/has.js
  var require_has = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/has.j\
s"(exports, module2) {
      var hasOwnProperty = {}.hasOwnProperty;
      module2.exports = function(it, key) {
        return hasOwnProperty.call(it, key);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/document-create-element.js
  var require_document_create_element = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/docum\
ent-create-element.js"(exports, module2) {
      var global2 = require_global();
      var isObject2 = require_is_object();
      var document2 = global2.document;
      var EXISTS = isObject2(document2) && isObject2(document2.createElement);
      module2.exports = function(it) {
        return EXISTS ? document2.createElement(it) : {};
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/ie8-dom-define.js
  var require_ie8_dom_define = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/ie8-d\
om-define.js"(exports, module2) {
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var createElement = require_document_create_element();
      module2.exports = !DESCRIPTORS && !fails(function() {
        return Object.defineProperty(createElement("div"), "a", {
          get: function() {
            return 7;
          }
        }).a != 7;
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-get-own-property-descriptor.js
  var require_object_get_own_property_descriptor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-get-own-property-descriptor.js"(exports) {
      var DESCRIPTORS = require_descriptors();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var createPropertyDescriptor = require_create_property_descriptor();
      var toIndexedObject = require_to_indexed_object();
      var toPrimitive = require_to_primitive();
      var has = require_has();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var nativeGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      exports.f = DESCRIPTORS ? nativeGetOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
        O = toIndexedObject(O);
        P = toPrimitive(P, true);
        if (IE8_DOM_DEFINE)
          try {
            return nativeGetOwnPropertyDescriptor(O, P);
          } catch (error) {
          }
        if (has(O, P))
          return createPropertyDescriptor(!propertyIsEnumerableModule.f.call(O, P),
          O[P]);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/an-object.js
  var require_an_object = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/an-ob\
ject.js"(exports, module2) {
      var isObject2 = require_is_object();
      module2.exports = function(it) {
        if (!isObject2(it)) {
          throw TypeError(String(it) + " is not an object");
        }
        return it;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-define-property.js
  var require_object_define_property = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-define-property.js"(exports) {
      var DESCRIPTORS = require_descriptors();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var anObject = require_an_object();
      var toPrimitive = require_to_primitive();
      var nativeDefineProperty = Object.defineProperty;
      exports.f = DESCRIPTORS ? nativeDefineProperty : function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPrimitive(P, true);
        anObject(Attributes);
        if (IE8_DOM_DEFINE)
          try {
            return nativeDefineProperty(O, P, Attributes);
          } catch (error) {
          }
        if ("get" in Attributes || "set" in Attributes)
          throw TypeError("Accessors not supported");
        if ("value" in Attributes)
          O[P] = Attributes.value;
        return O;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/create-non-enumerable-property.js
  var require_create_non_enumerable_property = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/creat\
e-non-enumerable-property.js"(exports, module2) {
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module2.exports = DESCRIPTORS ? function(object, key, value) {
        return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
      } : function(object, key, value) {
        object[key] = value;
        return object;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-global.js
  var require_set_global = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-g\
lobal.js"(exports, module2) {
      var global2 = require_global();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      module2.exports = function(key, value) {
        try {
          createNonEnumerableProperty(global2, key, value);
        } catch (error) {
          global2[key] = value;
        }
        return value;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/shared-store.js
  var require_shared_store = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/share\
d-store.js"(exports, module2) {
      var global2 = require_global();
      var setGlobal = require_set_global();
      var SHARED = "__core-js_shared__";
      var store = global2[SHARED] || setGlobal(SHARED, {});
      module2.exports = store;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/inspect-source.js
  var require_inspect_source = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/inspe\
ct-source.js"(exports, module2) {
      var store = require_shared_store();
      var functionToString = Function.toString;
      if (typeof store.inspectSource != "function") {
        store.inspectSource = function(it) {
          return functionToString.call(it);
        };
      }
      module2.exports = store.inspectSource;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/native-weak-map.js
  var require_native_weak_map = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/nativ\
e-weak-map.js"(exports, module2) {
      var global2 = require_global();
      var inspectSource = require_inspect_source();
      var WeakMap = global2.WeakMap;
      module2.exports = typeof WeakMap === "function" && /native code/.test(inspectSource(
      WeakMap));
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-pure.js
  var require_is_pure = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-pu\
re.js"(exports, module2) {
      module2.exports = false;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/shared.js
  var require_shared = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/share\
d.js"(exports, module2) {
      var IS_PURE = require_is_pure();
      var store = require_shared_store();
      (module2.exports = function(key, value) {
        return store[key] || (store[key] = value !== void 0 ? value : {});
      })("versions", []).push({
        version: "3.6.4",
        mode: IS_PURE ? "pure" : "global",
        copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/uid.js
  var require_uid = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/uid.j\
s"(exports, module2) {
      var id = 0;
      var postfix = Math.random();
      module2.exports = function(key) {
        return "Symbol(" + String(key === void 0 ? "" : key) + ")_" + (++id + postfix).
        toString(36);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/shared-key.js
  var require_shared_key = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/share\
d-key.js"(exports, module2) {
      var shared = require_shared();
      var uid = require_uid();
      var keys = shared("keys");
      module2.exports = function(key) {
        return keys[key] || (keys[key] = uid(key));
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/hidden-keys.js
  var require_hidden_keys = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/hidde\
n-keys.js"(exports, module2) {
      module2.exports = {};
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/internal-state.js
  var require_internal_state = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/inter\
nal-state.js"(exports, module2) {
      var NATIVE_WEAK_MAP = require_native_weak_map();
      var global2 = require_global();
      var isObject2 = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var objectHas = require_has();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var WeakMap = global2.WeakMap;
      var set;
      var get;
      var has;
      var enforce = function(it) {
        return has(it) ? get(it) : set(it, {});
      };
      var getterFor = function(TYPE) {
        return function(it) {
          var state;
          if (!isObject2(it) || (state = get(it)).type !== TYPE) {
            throw TypeError("Incompatible receiver, " + TYPE + " required");
          }
          return state;
        };
      };
      if (NATIVE_WEAK_MAP) {
        store = new WeakMap();
        wmget = store.get;
        wmhas = store.has;
        wmset = store.set;
        set = function(it, metadata) {
          wmset.call(store, it, metadata);
          return metadata;
        };
        get = function(it) {
          return wmget.call(store, it) || {};
        };
        has = function(it) {
          return wmhas.call(store, it);
        };
      } else {
        STATE = sharedKey("state");
        hiddenKeys[STATE] = true;
        set = function(it, metadata) {
          createNonEnumerableProperty(it, STATE, metadata);
          return metadata;
        };
        get = function(it) {
          return objectHas(it, STATE) ? it[STATE] : {};
        };
        has = function(it) {
          return objectHas(it, STATE);
        };
      }
      var store;
      var wmget;
      var wmhas;
      var wmset;
      var STATE;
      module2.exports = {
        set,
        get,
        has,
        enforce,
        getterFor
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/redefine.js
  var require_redefine = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/redef\
ine.js"(exports, module2) {
      var global2 = require_global();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var has = require_has();
      var setGlobal = require_set_global();
      var inspectSource = require_inspect_source();
      var InternalStateModule = require_internal_state();
      var getInternalState = InternalStateModule.get;
      var enforceInternalState = InternalStateModule.enforce;
      var TEMPLATE = String(String).split("String");
      (module2.exports = function(O, key, value, options) {
        var unsafe = options ? !!options.unsafe : false;
        var simple = options ? !!options.enumerable : false;
        var noTargetGet = options ? !!options.noTargetGet : false;
        if (typeof value == "function") {
          if (typeof key == "string" && !has(value, "name"))
            createNonEnumerableProperty(value, "name", key);
          enforceInternalState(value).source = TEMPLATE.join(typeof key == "stri\
ng" ? key : "");
        }
        if (O === global2) {
          if (simple)
            O[key] = value;
          else
            setGlobal(key, value);
          return;
        } else if (!unsafe) {
          delete O[key];
        } else if (!noTargetGet && O[key]) {
          simple = true;
        }
        if (simple)
          O[key] = value;
        else
          createNonEnumerableProperty(O, key, value);
      })(Function.prototype, "toString", function toString() {
        return typeof this == "function" && getInternalState(this).source || inspectSource(
        this);
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/path.js
  var require_path = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/path.\
js"(exports, module2) {
      var global2 = require_global();
      module2.exports = global2;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/get-built-in.js
  var require_get_built_in = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/get-b\
uilt-in.js"(exports, module2) {
      var path2 = require_path();
      var global2 = require_global();
      var aFunction = function(variable) {
        return typeof variable == "function" ? variable : void 0;
      };
      module2.exports = function(namespace, method) {
        return arguments.length < 2 ? aFunction(path2[namespace]) || aFunction(global2[namespace]) :
        path2[namespace] && path2[namespace][method] || global2[namespace] && global2[namespace][method];
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-integer.js
  var require_to_integer = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-in\
teger.js"(exports, module2) {
      var ceil = Math.ceil;
      var floor = Math.floor;
      module2.exports = function(argument) {
        return isNaN(argument = +argument) ? 0 : (argument > 0 ? floor : ceil)(argument);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-length.js
  var require_to_length = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-le\
ngth.js"(exports, module2) {
      var toInteger = require_to_integer();
      var min = Math.min;
      module2.exports = function(argument) {
        return argument > 0 ? min(toInteger(argument), 9007199254740991) : 0;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-absolute-index.js
  var require_to_absolute_index = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-ab\
solute-index.js"(exports, module2) {
      var toInteger = require_to_integer();
      var max = Math.max;
      var min = Math.min;
      module2.exports = function(index, length) {
        var integer = toInteger(index);
        return integer < 0 ? max(integer + length, 0) : min(integer, length);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-includes.js
  var require_array_includes = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-includes.js"(exports, module2) {
      var toIndexedObject = require_to_indexed_object();
      var toLength = require_to_length();
      var toAbsoluteIndex = require_to_absolute_index();
      var createMethod = function(IS_INCLUDES) {
        return function($this, el, fromIndex) {
          var O = toIndexedObject($this);
          var length = toLength(O.length);
          var index = toAbsoluteIndex(fromIndex, length);
          var value;
          if (IS_INCLUDES && el != el)
            while (length > index) {
              value = O[index++];
              if (value != value)
                return true;
            }
          else
            for (; length > index; index++) {
              if ((IS_INCLUDES || index in O) && O[index] === el)
                return IS_INCLUDES || index || 0;
            }
          return !IS_INCLUDES && -1;
        };
      };
      module2.exports = {
        // `Array.prototype.includes` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.includes
        includes: createMethod(true),
        // `Array.prototype.indexOf` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.indexof
        indexOf: createMethod(false)
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-keys-internal.js
  var require_object_keys_internal = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-keys-internal.js"(exports, module2) {
      var has = require_has();
      var toIndexedObject = require_to_indexed_object();
      var indexOf = require_array_includes().indexOf;
      var hiddenKeys = require_hidden_keys();
      module2.exports = function(object, names) {
        var O = toIndexedObject(object);
        var i = 0;
        var result = [];
        var key;
        for (key in O)
          !has(hiddenKeys, key) && has(O, key) && result.push(key);
        while (names.length > i)
          if (has(O, key = names[i++])) {
            ~indexOf(result, key) || result.push(key);
          }
        return result;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/enum-bug-keys.js
  var require_enum_bug_keys = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/enum-\
bug-keys.js"(exports, module2) {
      module2.exports = [
        "constructor",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "toLocaleString",
        "toString",
        "valueOf"
      ];
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-get-own-property-names.js
  var require_object_get_own_property_names = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-get-own-property-names.js"(exports) {
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = enumBugKeys.concat("length", "prototype");
      exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
        return internalObjectKeys(O, hiddenKeys);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-get-own-property-symbols.js
  var require_object_get_own_property_symbols = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-get-own-property-symbols.js"(exports) {
      exports.f = Object.getOwnPropertySymbols;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/own-keys.js
  var require_own_keys = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/own-k\
eys.js"(exports, module2) {
      var getBuiltIn = require_get_built_in();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var anObject = require_an_object();
      module2.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
        var keys = getOwnPropertyNamesModule.f(anObject(it));
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        return getOwnPropertySymbols ? keys.concat(getOwnPropertySymbols(it)) : keys;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/copy-constructor-properties.js
  var require_copy_constructor_properties = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/copy-\
constructor-properties.js"(exports, module2) {
      var has = require_has();
      var ownKeys = require_own_keys();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      module2.exports = function(target, source) {
        var keys = ownKeys(source);
        var defineProperty = definePropertyModule.f;
        var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (!has(target, key))
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
        }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-forced.js
  var require_is_forced = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-fo\
rced.js"(exports, module2) {
      var fails = require_fails();
      var replacement = /#|\.prototype\./;
      var isForced = function(feature, detection) {
        var value = data[normalize(feature)];
        return value == POLYFILL ? true : value == NATIVE ? false : typeof detection ==
        "function" ? fails(detection) : !!detection;
      };
      var normalize = isForced.normalize = function(string) {
        return String(string).replace(replacement, ".").toLowerCase();
      };
      var data = isForced.data = {};
      var NATIVE = isForced.NATIVE = "N";
      var POLYFILL = isForced.POLYFILL = "P";
      module2.exports = isForced;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/export.js
  var require_export = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/expor\
t.js"(exports, module2) {
      var global2 = require_global();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().
      f;
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var redefine = require_redefine();
      var setGlobal = require_set_global();
      var copyConstructorProperties = require_copy_constructor_properties();
      var isForced = require_is_forced();
      module2.exports = function(options, source) {
        var TARGET = options.target;
        var GLOBAL = options.global;
        var STATIC = options.stat;
        var FORCED, target, key, targetProperty, sourceProperty, descriptor;
        if (GLOBAL) {
          target = global2;
        } else if (STATIC) {
          target = global2[TARGET] || setGlobal(TARGET, {});
        } else {
          target = (global2[TARGET] || {}).prototype;
        }
        if (target)
          for (key in source) {
            sourceProperty = source[key];
            if (options.noTargetGet) {
              descriptor = getOwnPropertyDescriptor(target, key);
              targetProperty = descriptor && descriptor.value;
            } else
              targetProperty = target[key];
            FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key,
            options.forced);
            if (!FORCED && targetProperty !== void 0) {
              if (typeof sourceProperty === typeof targetProperty)
                continue;
              copyConstructorProperties(sourceProperty, targetProperty);
            }
            if (options.sham || targetProperty && targetProperty.sham) {
              createNonEnumerableProperty(sourceProperty, "sham", true);
            }
            redefine(target, key, sourceProperty, options);
          }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symbol.description.js
  var require_es_symbol_description = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symb\
ol.description.js"() {
      "use strict";
      var $ = require_export();
      var DESCRIPTORS = require_descriptors();
      var global2 = require_global();
      var has = require_has();
      var isObject2 = require_is_object();
      var defineProperty = require_object_define_property().f;
      var copyConstructorProperties = require_copy_constructor_properties();
      var NativeSymbol = global2.Symbol;
      if (DESCRIPTORS && typeof NativeSymbol == "function" && (!("description" in
      NativeSymbol.prototype) || // Safari 12 bug
      NativeSymbol().description !== void 0)) {
        EmptyStringDescriptionStore = {};
        SymbolWrapper = function Symbol2() {
          var description = arguments.length < 1 || arguments[0] === void 0 ? void 0 :
          String(arguments[0]);
          var result = this instanceof SymbolWrapper ? new NativeSymbol(description) :
          description === void 0 ? NativeSymbol() : NativeSymbol(description);
          if (description === "")
            EmptyStringDescriptionStore[result] = true;
          return result;
        };
        copyConstructorProperties(SymbolWrapper, NativeSymbol);
        symbolPrototype = SymbolWrapper.prototype = NativeSymbol.prototype;
        symbolPrototype.constructor = SymbolWrapper;
        symbolToString = symbolPrototype.toString;
        native = String(NativeSymbol("test")) == "Symbol(test)";
        regexp = /^Symbol\((.*)\)[^)]+$/;
        defineProperty(symbolPrototype, "description", {
          configurable: true,
          get: function description() {
            var symbol = isObject2(this) ? this.valueOf() : this;
            var string = symbolToString.call(symbol);
            if (has(EmptyStringDescriptionStore, symbol))
              return "";
            var desc = native ? string.slice(7, -1) : string.replace(regexp, "$1");
            return desc === "" ? void 0 : desc;
          }
        });
        $({ global: true, forced: true }, {
          Symbol: SymbolWrapper
        });
      }
      var EmptyStringDescriptionStore;
      var SymbolWrapper;
      var symbolPrototype;
      var symbolToString;
      var native;
      var regexp;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/native-symbol.js
  var require_native_symbol = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/nativ\
e-symbol.js"(exports, module2) {
      var fails = require_fails();
      module2.exports = !!Object.getOwnPropertySymbols && !fails(function() {
        return !String(Symbol());
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/use-symbol-as-uid.js
  var require_use_symbol_as_uid = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/use-s\
ymbol-as-uid.js"(exports, module2) {
      var NATIVE_SYMBOL = require_native_symbol();
      module2.exports = NATIVE_SYMBOL && !Symbol.sham && typeof Symbol.iterator ==
      "symbol";
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/well-known-symbol.js
  var require_well_known_symbol = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/well-\
known-symbol.js"(exports, module2) {
      var global2 = require_global();
      var shared = require_shared();
      var has = require_has();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_native_symbol();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var WellKnownSymbolsStore = shared("wks");
      var Symbol2 = global2.Symbol;
      var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2 : Symbol2 && Symbol2.
      withoutSetter || uid;
      module2.exports = function(name) {
        if (!has(WellKnownSymbolsStore, name)) {
          if (NATIVE_SYMBOL && has(Symbol2, name))
            WellKnownSymbolsStore[name] = Symbol2[name];
          else
            WellKnownSymbolsStore[name] = createWellKnownSymbol("Symbol." + name);
        }
        return WellKnownSymbolsStore[name];
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/well-known-symbol-wrapped.js
  var require_well_known_symbol_wrapped = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/well-\
known-symbol-wrapped.js"(exports) {
      var wellKnownSymbol = require_well_known_symbol();
      exports.f = wellKnownSymbol;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/define-well-known-symbol.js
  var require_define_well_known_symbol = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/defin\
e-well-known-symbol.js"(exports, module2) {
      var path2 = require_path();
      var has = require_has();
      var wrappedWellKnownSymbolModule = require_well_known_symbol_wrapped();
      var defineProperty = require_object_define_property().f;
      module2.exports = function(NAME) {
        var Symbol2 = path2.Symbol || (path2.Symbol = {});
        if (!has(Symbol2, NAME))
          defineProperty(Symbol2, NAME, {
            value: wrappedWellKnownSymbolModule.f(NAME)
          });
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symbol.async-iterator.js
  var require_es_symbol_async_iterator = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symb\
ol.async-iterator.js"() {
      var defineWellKnownSymbol = require_define_well_known_symbol();
      defineWellKnownSymbol("asyncIterator");
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symbol.match-all.js
  var require_es_symbol_match_all = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.symb\
ol.match-all.js"() {
      var defineWellKnownSymbol = require_define_well_known_symbol();
      defineWellKnownSymbol("matchAll");
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-array.js
  var require_is_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-ar\
ray.js"(exports, module2) {
      var classof = require_classof_raw();
      module2.exports = Array.isArray || function isArray(arg) {
        return classof(arg) == "Array";
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/a-function.js
  var require_a_function = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/a-fun\
ction.js"(exports, module2) {
      module2.exports = function(it) {
        if (typeof it != "function") {
          throw TypeError(String(it) + " is not a function");
        }
        return it;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/function-bind-context.js
  var require_function_bind_context = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/funct\
ion-bind-context.js"(exports, module2) {
      var aFunction = require_a_function();
      module2.exports = function(fn, that2, length) {
        aFunction(fn);
        if (that2 === void 0)
          return fn;
        switch (length) {
          case 0:
            return function() {
              return fn.call(that2);
            };
          case 1:
            return function(a) {
              return fn.call(that2, a);
            };
          case 2:
            return function(a, b) {
              return fn.call(that2, a, b);
            };
          case 3:
            return function(a, b, c) {
              return fn.call(that2, a, b, c);
            };
        }
        return function() {
          return fn.apply(that2, arguments);
        };
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/flatten-into-array.js
  var require_flatten_into_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/flatt\
en-into-array.js"(exports, module2) {
      "use strict";
      var isArray = require_is_array();
      var toLength = require_to_length();
      var bind = require_function_bind_context();
      var flattenIntoArray = function(target, original, source, sourceLen, start, depth, mapper, thisArg) {
        var targetIndex = start;
        var sourceIndex = 0;
        var mapFn = mapper ? bind(mapper, thisArg, 3) : false;
        var element;
        while (sourceIndex < sourceLen) {
          if (sourceIndex in source) {
            element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) :
            source[sourceIndex];
            if (depth > 0 && isArray(element)) {
              targetIndex = flattenIntoArray(target, original, element, toLength(
              element.length), targetIndex, depth - 1) - 1;
            } else {
              if (targetIndex >= 9007199254740991)
                throw TypeError("Exceed the acceptable array length");
              target[targetIndex] = element;
            }
            targetIndex++;
          }
          sourceIndex++;
        }
        return targetIndex;
      };
      module2.exports = flattenIntoArray;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-object.js
  var require_to_object = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-ob\
ject.js"(exports, module2) {
      var requireObjectCoercible = require_require_object_coercible();
      module2.exports = function(argument) {
        return Object(requireObjectCoercible(argument));
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-species-create.js
  var require_array_species_create = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-species-create.js"(exports, module2) {
      var isObject2 = require_is_object();
      var isArray = require_is_array();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      module2.exports = function(originalArray, length) {
        var C;
        if (isArray(originalArray)) {
          C = originalArray.constructor;
          if (typeof C == "function" && (C === Array || isArray(C.prototype)))
            C = void 0;
          else if (isObject2(C)) {
            C = C[SPECIES];
            if (C === null)
              C = void 0;
          }
        }
        return new (C === void 0 ? Array : C)(length === 0 ? 0 : length);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.flat.js
  var require_es_array_flat = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.flat.js"() {
      "use strict";
      var $ = require_export();
      var flattenIntoArray = require_flatten_into_array();
      var toObject = require_to_object();
      var toLength = require_to_length();
      var toInteger = require_to_integer();
      var arraySpeciesCreate = require_array_species_create();
      $({ target: "Array", proto: true }, {
        flat: function flat() {
          var depthArg = arguments.length ? arguments[0] : void 0;
          var O = toObject(this);
          var sourceLen = toLength(O.length);
          var A = arraySpeciesCreate(O, 0);
          A.length = flattenIntoArray(A, O, O, sourceLen, 0, depthArg === void 0 ?
          1 : toInteger(depthArg));
          return A;
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.flat-map.js
  var require_es_array_flat_map = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.flat-map.js"() {
      "use strict";
      var $ = require_export();
      var flattenIntoArray = require_flatten_into_array();
      var toObject = require_to_object();
      var toLength = require_to_length();
      var aFunction = require_a_function();
      var arraySpeciesCreate = require_array_species_create();
      $({ target: "Array", proto: true }, {
        flatMap: function flatMap(callbackfn) {
          var O = toObject(this);
          var sourceLen = toLength(O.length);
          var A;
          aFunction(callbackfn);
          A = arraySpeciesCreate(O, 0);
          A.length = flattenIntoArray(A, O, O, sourceLen, 0, 1, callbackfn, arguments.
          length > 1 ? arguments[1] : void 0);
          return A;
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.reverse.js
  var require_es_array_reverse = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.reverse.js"() {
      "use strict";
      var $ = require_export();
      var isArray = require_is_array();
      var nativeReverse = [].reverse;
      var test = [1, 2];
      $({ target: "Array", proto: true, forced: String(test) === String(test.reverse()) },
      {
        reverse: function reverse() {
          if (isArray(this))
            this.length = this.length;
          return nativeReverse.call(this);
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-method-is-strict.js
  var require_array_method_is_strict = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-method-is-strict.js"(exports, module2) {
      "use strict";
      var fails = require_fails();
      module2.exports = function(METHOD_NAME, argument) {
        var method = [][METHOD_NAME];
        return !!method && fails(function() {
          method.call(null, argument || function() {
            throw 1;
          }, 1);
        });
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.sort.js
  var require_es_array_sort = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.sort.js"() {
      "use strict";
      var $ = require_export();
      var aFunction = require_a_function();
      var toObject = require_to_object();
      var fails = require_fails();
      var arrayMethodIsStrict = require_array_method_is_strict();
      var test = [];
      var nativeSort = test.sort;
      var FAILS_ON_UNDEFINED = fails(function() {
        test.sort(void 0);
      });
      var FAILS_ON_NULL = fails(function() {
        test.sort(null);
      });
      var STRICT_METHOD = arrayMethodIsStrict("sort");
      var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD;
      $({ target: "Array", proto: true, forced: FORCED }, {
        sort: function sort(comparefn) {
          return comparefn === void 0 ? nativeSort.call(toObject(this)) : nativeSort.
          call(toObject(this), aFunction(comparefn));
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-keys.js
  var require_object_keys = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-keys.js"(exports, module2) {
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      module2.exports = Object.keys || function keys(O) {
        return internalObjectKeys(O, enumBugKeys);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-define-properties.js
  var require_object_define_properties = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-define-properties.js"(exports, module2) {
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var anObject = require_an_object();
      var objectKeys = require_object_keys();
      module2.exports = DESCRIPTORS ? Object.defineProperties : function defineProperties(O, Properties) {
        anObject(O);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index)
          definePropertyModule.f(O, key = keys[index++], Properties[key]);
        return O;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/html.js
  var require_html = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/html.\
js"(exports, module2) {
      var getBuiltIn = require_get_built_in();
      module2.exports = getBuiltIn("document", "documentElement");
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-create.js
  var require_object_create = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-create.js"(exports, module2) {
      var anObject = require_an_object();
      var defineProperties = require_object_define_properties();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = require_hidden_keys();
      var html = require_html();
      var documentCreateElement = require_document_create_element();
      var sharedKey = require_shared_key();
      var GT = ">";
      var LT = "<";
      var PROTOTYPE = "prototype";
      var SCRIPT = "script";
      var IE_PROTO = sharedKey("IE_PROTO");
      var EmptyConstructor = function() {
      };
      var scriptTag = function(content) {
        return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
      };
      var NullProtoObjectViaActiveX = function(activeXDocument2) {
        activeXDocument2.write(scriptTag(""));
        activeXDocument2.close();
        var temp = activeXDocument2.parentWindow.Object;
        activeXDocument2 = null;
        return temp;
      };
      var NullProtoObjectViaIFrame = function() {
        var iframe = documentCreateElement("iframe");
        var JS = "java" + SCRIPT + ":";
        var iframeDocument;
        iframe.style.display = "none";
        html.appendChild(iframe);
        iframe.src = String(JS);
        iframeDocument = iframe.contentWindow.document;
        iframeDocument.open();
        iframeDocument.write(scriptTag("document.F=Object"));
        iframeDocument.close();
        return iframeDocument.F;
      };
      var activeXDocument;
      var NullProtoObject = function() {
        try {
          activeXDocument = document.domain && new ActiveXObject("htmlfile");
        } catch (error) {
        }
        NullProtoObject = activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) :
        NullProtoObjectViaIFrame();
        var length = enumBugKeys.length;
        while (length--)
          delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
        return NullProtoObject();
      };
      hiddenKeys[IE_PROTO] = true;
      module2.exports = Object.create || function create(O, Properties) {
        var result;
        if (O !== null) {
          EmptyConstructor[PROTOTYPE] = anObject(O);
          result = new EmptyConstructor();
          EmptyConstructor[PROTOTYPE] = null;
          result[IE_PROTO] = O;
        } else
          result = NullProtoObject();
        return Properties === void 0 ? result : defineProperties(result, Properties);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/add-to-unscopables.js
  var require_add_to_unscopables = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/add-t\
o-unscopables.js"(exports, module2) {
      var wellKnownSymbol = require_well_known_symbol();
      var create = require_object_create();
      var definePropertyModule = require_object_define_property();
      var UNSCOPABLES = wellKnownSymbol("unscopables");
      var ArrayPrototype = Array.prototype;
      if (ArrayPrototype[UNSCOPABLES] == void 0) {
        definePropertyModule.f(ArrayPrototype, UNSCOPABLES, {
          configurable: true,
          value: create(null)
        });
      }
      module2.exports = function(key) {
        ArrayPrototype[UNSCOPABLES][key] = true;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.unscopables.flat.js
  var require_es_array_unscopables_flat = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.unscopables.flat.js"() {
      var addToUnscopables = require_add_to_unscopables();
      addToUnscopables("flat");
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array.unscopables.flat-map.js
  var require_es_array_unscopables_flat_map = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y.unscopables.flat-map.js"() {
      var addToUnscopables = require_add_to_unscopables();
      addToUnscopables("flatMap");
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-buffer-native.js
  var require_array_buffer_native = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-buffer-native.js"(exports, module2) {
      module2.exports = typeof ArrayBuffer !== "undefined" && typeof DataView !==
      "undefined";
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/redefine-all.js
  var require_redefine_all = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/redef\
ine-all.js"(exports, module2) {
      var redefine = require_redefine();
      module2.exports = function(target, src, options) {
        for (var key in src)
          redefine(target, key, src[key], options);
        return target;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/an-instance.js
  var require_an_instance = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/an-in\
stance.js"(exports, module2) {
      module2.exports = function(it, Constructor, name) {
        if (!(it instanceof Constructor)) {
          throw TypeError("Incorrect " + (name ? name + " " : "") + "invocation");
        }
        return it;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-index.js
  var require_to_index = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-in\
dex.js"(exports, module2) {
      var toInteger = require_to_integer();
      var toLength = require_to_length();
      module2.exports = function(it) {
        if (it === void 0)
          return 0;
        var number = toInteger(it);
        var length = toLength(number);
        if (number !== length)
          throw RangeError("Wrong length or index");
        return length;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/ieee754.js
  var require_ieee754 = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/ieee7\
54.js"(exports, module2) {
      var Infinity = 1 / 0;
      var abs = Math.abs;
      var pow = Math.pow;
      var floor = Math.floor;
      var log = Math.log;
      var LN2 = Math.LN2;
      var pack = function(number, mantissaLength, bytes) {
        var buffer = new Array(bytes);
        var exponentLength = bytes * 8 - mantissaLength - 1;
        var eMax = (1 << exponentLength) - 1;
        var eBias = eMax >> 1;
        var rt = mantissaLength === 23 ? pow(2, -24) - pow(2, -77) : 0;
        var sign = number < 0 || number === 0 && 1 / number < 0 ? 1 : 0;
        var index = 0;
        var exponent, mantissa, c;
        number = abs(number);
        if (number != number || number === Infinity) {
          mantissa = number != number ? 1 : 0;
          exponent = eMax;
        } else {
          exponent = floor(log(number) / LN2);
          if (number * (c = pow(2, -exponent)) < 1) {
            exponent--;
            c *= 2;
          }
          if (exponent + eBias >= 1) {
            number += rt / c;
          } else {
            number += rt * pow(2, 1 - eBias);
          }
          if (number * c >= 2) {
            exponent++;
            c /= 2;
          }
          if (exponent + eBias >= eMax) {
            mantissa = 0;
            exponent = eMax;
          } else if (exponent + eBias >= 1) {
            mantissa = (number * c - 1) * pow(2, mantissaLength);
            exponent = exponent + eBias;
          } else {
            mantissa = number * pow(2, eBias - 1) * pow(2, mantissaLength);
            exponent = 0;
          }
        }
        for (; mantissaLength >= 8; buffer[index++] = mantissa & 255, mantissa /=
        256, mantissaLength -= 8)
          ;
        exponent = exponent << mantissaLength | mantissa;
        exponentLength += mantissaLength;
        for (; exponentLength > 0; buffer[index++] = exponent & 255, exponent /=
        256, exponentLength -= 8)
          ;
        buffer[--index] |= sign * 128;
        return buffer;
      };
      var unpack = function(buffer, mantissaLength) {
        var bytes = buffer.length;
        var exponentLength = bytes * 8 - mantissaLength - 1;
        var eMax = (1 << exponentLength) - 1;
        var eBias = eMax >> 1;
        var nBits = exponentLength - 7;
        var index = bytes - 1;
        var sign = buffer[index--];
        var exponent = sign & 127;
        var mantissa;
        sign >>= 7;
        for (; nBits > 0; exponent = exponent * 256 + buffer[index], index--, nBits -=
        8)
          ;
        mantissa = exponent & (1 << -nBits) - 1;
        exponent >>= -nBits;
        nBits += mantissaLength;
        for (; nBits > 0; mantissa = mantissa * 256 + buffer[index], index--, nBits -=
        8)
          ;
        if (exponent === 0) {
          exponent = 1 - eBias;
        } else if (exponent === eMax) {
          return mantissa ? NaN : sign ? -Infinity : Infinity;
        } else {
          mantissa = mantissa + pow(2, mantissaLength);
          exponent = exponent - eBias;
        }
        return (sign ? -1 : 1) * mantissa * pow(2, exponent - mantissaLength);
      };
      module2.exports = {
        pack,
        unpack
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/correct-prototype-getter.js
  var require_correct_prototype_getter = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/corre\
ct-prototype-getter.js"(exports, module2) {
      var fails = require_fails();
      module2.exports = !fails(function() {
        function F() {
        }
        F.prototype.constructor = null;
        return Object.getPrototypeOf(new F()) !== F.prototype;
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-get-prototype-of.js
  var require_object_get_prototype_of = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-get-prototype-of.js"(exports, module2) {
      var has = require_has();
      var toObject = require_to_object();
      var sharedKey = require_shared_key();
      var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
      var IE_PROTO = sharedKey("IE_PROTO");
      var ObjectPrototype = Object.prototype;
      module2.exports = CORRECT_PROTOTYPE_GETTER ? Object.getPrototypeOf : function(O) {
        O = toObject(O);
        if (has(O, IE_PROTO))
          return O[IE_PROTO];
        if (typeof O.constructor == "function" && O instanceof O.constructor) {
          return O.constructor.prototype;
        }
        return O instanceof Object ? ObjectPrototype : null;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/a-possible-prototype.js
  var require_a_possible_prototype = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/a-pos\
sible-prototype.js"(exports, module2) {
      var isObject2 = require_is_object();
      module2.exports = function(it) {
        if (!isObject2(it) && it !== null) {
          throw TypeError("Can't set " + String(it) + " as a prototype");
        }
        return it;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/object-set-prototype-of.js
  var require_object_set_prototype_of = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/objec\
t-set-prototype-of.js"(exports, module2) {
      var anObject = require_an_object();
      var aPossiblePrototype = require_a_possible_prototype();
      module2.exports = Object.setPrototypeOf || ("__proto__" in {} ? function() {
        var CORRECT_SETTER = false;
        var test = {};
        var setter;
        try {
          setter = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").
          set;
          setter.call(test, []);
          CORRECT_SETTER = test instanceof Array;
        } catch (error) {
        }
        return function setPrototypeOf(O, proto) {
          anObject(O);
          aPossiblePrototype(proto);
          if (CORRECT_SETTER)
            setter.call(O, proto);
          else
            O.__proto__ = proto;
          return O;
        };
      }() : void 0);
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-fill.js
  var require_array_fill = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-fill.js"(exports, module2) {
      "use strict";
      var toObject = require_to_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var toLength = require_to_length();
      module2.exports = function fill(value) {
        var O = toObject(this);
        var length = toLength(O.length);
        var argumentsLength = arguments.length;
        var index = toAbsoluteIndex(argumentsLength > 1 ? arguments[1] : void 0,
        length);
        var end = argumentsLength > 2 ? arguments[2] : void 0;
        var endPos = end === void 0 ? length : toAbsoluteIndex(end, length);
        while (endPos > index)
          O[index++] = value;
        return O;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-to-string-tag.js
  var require_set_to_string_tag = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-t\
o-string-tag.js"(exports, module2) {
      var defineProperty = require_object_define_property().f;
      var has = require_has();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      module2.exports = function(it, TAG, STATIC) {
        if (it && !has(it = STATIC ? it : it.prototype, TO_STRING_TAG)) {
          defineProperty(it, TO_STRING_TAG, { configurable: true, value: TAG });
        }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-buffer.js
  var require_array_buffer = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-buffer.js"(exports, module2) {
      "use strict";
      var global2 = require_global();
      var DESCRIPTORS = require_descriptors();
      var NATIVE_ARRAY_BUFFER = require_array_buffer_native();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var redefineAll = require_redefine_all();
      var fails = require_fails();
      var anInstance = require_an_instance();
      var toInteger = require_to_integer();
      var toLength = require_to_length();
      var toIndex = require_to_index();
      var IEEE754 = require_ieee754();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var getOwnPropertyNames = require_object_get_own_property_names().f;
      var defineProperty = require_object_define_property().f;
      var arrayFill = require_array_fill();
      var setToStringTag = require_set_to_string_tag();
      var InternalStateModule = require_internal_state();
      var getInternalState = InternalStateModule.get;
      var setInternalState = InternalStateModule.set;
      var ARRAY_BUFFER = "ArrayBuffer";
      var DATA_VIEW = "DataView";
      var PROTOTYPE = "prototype";
      var WRONG_LENGTH = "Wrong length";
      var WRONG_INDEX = "Wrong index";
      var NativeArrayBuffer = global2[ARRAY_BUFFER];
      var $ArrayBuffer = NativeArrayBuffer;
      var $DataView = global2[DATA_VIEW];
      var $DataViewPrototype = $DataView && $DataView[PROTOTYPE];
      var ObjectPrototype = Object.prototype;
      var RangeError2 = global2.RangeError;
      var packIEEE754 = IEEE754.pack;
      var unpackIEEE754 = IEEE754.unpack;
      var packInt8 = function(number) {
        return [number & 255];
      };
      var packInt16 = function(number) {
        return [number & 255, number >> 8 & 255];
      };
      var packInt32 = function(number) {
        return [number & 255, number >> 8 & 255, number >> 16 & 255, number >> 24 &
        255];
      };
      var unpackInt32 = function(buffer) {
        return buffer[3] << 24 | buffer[2] << 16 | buffer[1] << 8 | buffer[0];
      };
      var packFloat32 = function(number) {
        return packIEEE754(number, 23, 4);
      };
      var packFloat64 = function(number) {
        return packIEEE754(number, 52, 8);
      };
      var addGetter = function(Constructor, key2) {
        defineProperty(Constructor[PROTOTYPE], key2, { get: function() {
          return getInternalState(this)[key2];
        } });
      };
      var get = function(view, count, index, isLittleEndian) {
        var intIndex = toIndex(index);
        var store = getInternalState(view);
        if (intIndex + count > store.byteLength)
          throw RangeError2(WRONG_INDEX);
        var bytes = getInternalState(store.buffer).bytes;
        var start = intIndex + store.byteOffset;
        var pack = bytes.slice(start, start + count);
        return isLittleEndian ? pack : pack.reverse();
      };
      var set = function(view, count, index, conversion, value, isLittleEndian) {
        var intIndex = toIndex(index);
        var store = getInternalState(view);
        if (intIndex + count > store.byteLength)
          throw RangeError2(WRONG_INDEX);
        var bytes = getInternalState(store.buffer).bytes;
        var start = intIndex + store.byteOffset;
        var pack = conversion(+value);
        for (var i = 0; i < count; i++)
          bytes[start + i] = pack[isLittleEndian ? i : count - i - 1];
      };
      if (!NATIVE_ARRAY_BUFFER) {
        $ArrayBuffer = function ArrayBuffer2(length) {
          anInstance(this, $ArrayBuffer, ARRAY_BUFFER);
          var byteLength = toIndex(length);
          setInternalState(this, {
            bytes: arrayFill.call(new Array(byteLength), 0),
            byteLength
          });
          if (!DESCRIPTORS)
            this.byteLength = byteLength;
        };
        $DataView = function DataView2(buffer, byteOffset, byteLength) {
          anInstance(this, $DataView, DATA_VIEW);
          anInstance(buffer, $ArrayBuffer, DATA_VIEW);
          var bufferLength = getInternalState(buffer).byteLength;
          var offset = toInteger(byteOffset);
          if (offset < 0 || offset > bufferLength)
            throw RangeError2("Wrong offset");
          byteLength = byteLength === void 0 ? bufferLength - offset : toLength(
          byteLength);
          if (offset + byteLength > bufferLength)
            throw RangeError2(WRONG_LENGTH);
          setInternalState(this, {
            buffer,
            byteLength,
            byteOffset: offset
          });
          if (!DESCRIPTORS) {
            this.buffer = buffer;
            this.byteLength = byteLength;
            this.byteOffset = offset;
          }
        };
        if (DESCRIPTORS) {
          addGetter($ArrayBuffer, "byteLength");
          addGetter($DataView, "buffer");
          addGetter($DataView, "byteLength");
          addGetter($DataView, "byteOffset");
        }
        redefineAll($DataView[PROTOTYPE], {
          getInt8: function getInt8(byteOffset) {
            return get(this, 1, byteOffset)[0] << 24 >> 24;
          },
          getUint8: function getUint8(byteOffset) {
            return get(this, 1, byteOffset)[0];
          },
          getInt16: function getInt16(byteOffset) {
            var bytes = get(this, 2, byteOffset, arguments.length > 1 ? arguments[1] :
            void 0);
            return (bytes[1] << 8 | bytes[0]) << 16 >> 16;
          },
          getUint16: function getUint16(byteOffset) {
            var bytes = get(this, 2, byteOffset, arguments.length > 1 ? arguments[1] :
            void 0);
            return bytes[1] << 8 | bytes[0];
          },
          getInt32: function getInt32(byteOffset) {
            return unpackInt32(get(this, 4, byteOffset, arguments.length > 1 ? arguments[1] :
            void 0));
          },
          getUint32: function getUint32(byteOffset) {
            return unpackInt32(get(this, 4, byteOffset, arguments.length > 1 ? arguments[1] :
            void 0)) >>> 0;
          },
          getFloat32: function getFloat32(byteOffset) {
            return unpackIEEE754(get(this, 4, byteOffset, arguments.length > 1 ?
            arguments[1] : void 0), 23);
          },
          getFloat64: function getFloat64(byteOffset) {
            return unpackIEEE754(get(this, 8, byteOffset, arguments.length > 1 ?
            arguments[1] : void 0), 52);
          },
          setInt8: function setInt8(byteOffset, value) {
            set(this, 1, byteOffset, packInt8, value);
          },
          setUint8: function setUint8(byteOffset, value) {
            set(this, 1, byteOffset, packInt8, value);
          },
          setInt16: function setInt16(byteOffset, value) {
            set(this, 2, byteOffset, packInt16, value, arguments.length > 2 ? arguments[2] :
            void 0);
          },
          setUint16: function setUint16(byteOffset, value) {
            set(this, 2, byteOffset, packInt16, value, arguments.length > 2 ? arguments[2] :
            void 0);
          },
          setInt32: function setInt32(byteOffset, value) {
            set(this, 4, byteOffset, packInt32, value, arguments.length > 2 ? arguments[2] :
            void 0);
          },
          setUint32: function setUint32(byteOffset, value) {
            set(this, 4, byteOffset, packInt32, value, arguments.length > 2 ? arguments[2] :
            void 0);
          },
          setFloat32: function setFloat32(byteOffset, value) {
            set(this, 4, byteOffset, packFloat32, value, arguments.length > 2 ? arguments[2] :
            void 0);
          },
          setFloat64: function setFloat64(byteOffset, value) {
            set(this, 8, byteOffset, packFloat64, value, arguments.length > 2 ? arguments[2] :
            void 0);
          }
        });
      } else {
        if (!fails(function() {
          NativeArrayBuffer(1);
        }) || !fails(function() {
          new NativeArrayBuffer(-1);
        }) || fails(function() {
          new NativeArrayBuffer();
          new NativeArrayBuffer(1.5);
          new NativeArrayBuffer(NaN);
          return NativeArrayBuffer.name != ARRAY_BUFFER;
        })) {
          $ArrayBuffer = function ArrayBuffer2(length) {
            anInstance(this, $ArrayBuffer);
            return new NativeArrayBuffer(toIndex(length));
          };
          ArrayBufferPrototype = $ArrayBuffer[PROTOTYPE] = NativeArrayBuffer[PROTOTYPE];
          for (keys = getOwnPropertyNames(NativeArrayBuffer), j = 0; keys.length >
          j; ) {
            if (!((key = keys[j++]) in $ArrayBuffer)) {
              createNonEnumerableProperty($ArrayBuffer, key, NativeArrayBuffer[key]);
            }
          }
          ArrayBufferPrototype.constructor = $ArrayBuffer;
        }
        if (setPrototypeOf && getPrototypeOf($DataViewPrototype) !== ObjectPrototype) {
          setPrototypeOf($DataViewPrototype, ObjectPrototype);
        }
        testView = new $DataView(new $ArrayBuffer(2));
        nativeSetInt8 = $DataViewPrototype.setInt8;
        testView.setInt8(0, 2147483648);
        testView.setInt8(1, 2147483649);
        if (testView.getInt8(0) || !testView.getInt8(1))
          redefineAll($DataViewPrototype, {
            setInt8: function setInt8(byteOffset, value) {
              nativeSetInt8.call(this, byteOffset, value << 24 >> 24);
            },
            setUint8: function setUint8(byteOffset, value) {
              nativeSetInt8.call(this, byteOffset, value << 24 >> 24);
            }
          }, { unsafe: true });
      }
      var ArrayBufferPrototype;
      var keys;
      var j;
      var key;
      var testView;
      var nativeSetInt8;
      setToStringTag($ArrayBuffer, ARRAY_BUFFER);
      setToStringTag($DataView, DATA_VIEW);
      module2.exports = {
        ArrayBuffer: $ArrayBuffer,
        DataView: $DataView
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-species.js
  var require_set_species = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/set-s\
pecies.js"(exports, module2) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var definePropertyModule = require_object_define_property();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var SPECIES = wellKnownSymbol("species");
      module2.exports = function(CONSTRUCTOR_NAME) {
        var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
        var defineProperty = definePropertyModule.f;
        if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
          defineProperty(Constructor, SPECIES, {
            configurable: true,
            get: function() {
              return this;
            }
          });
        }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array-buffer.constructor.js
  var require_es_array_buffer_constructor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y-buffer.constructor.js"() {
      "use strict";
      var $ = require_export();
      var global2 = require_global();
      var arrayBufferModule = require_array_buffer();
      var setSpecies = require_set_species();
      var ARRAY_BUFFER = "ArrayBuffer";
      var ArrayBuffer2 = arrayBufferModule[ARRAY_BUFFER];
      var NativeArrayBuffer = global2[ARRAY_BUFFER];
      $({ global: true, forced: NativeArrayBuffer !== ArrayBuffer2 }, {
        ArrayBuffer: ArrayBuffer2
      });
      setSpecies(ARRAY_BUFFER);
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/species-constructor.js
  var require_species_constructor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/speci\
es-constructor.js"(exports, module2) {
      var anObject = require_an_object();
      var aFunction = require_a_function();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      module2.exports = function(O, defaultConstructor) {
        var C = anObject(O).constructor;
        var S;
        return C === void 0 || (S = anObject(C)[SPECIES]) == void 0 ? defaultConstructor :
        aFunction(S);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.array-buffer.slice.js
  var require_es_array_buffer_slice = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.arra\
y-buffer.slice.js"() {
      "use strict";
      var $ = require_export();
      var fails = require_fails();
      var ArrayBufferModule = require_array_buffer();
      var anObject = require_an_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var toLength = require_to_length();
      var speciesConstructor = require_species_constructor();
      var ArrayBuffer2 = ArrayBufferModule.ArrayBuffer;
      var DataView2 = ArrayBufferModule.DataView;
      var nativeArrayBufferSlice = ArrayBuffer2.prototype.slice;
      var INCORRECT_SLICE = fails(function() {
        return !new ArrayBuffer2(2).slice(1, void 0).byteLength;
      });
      $({ target: "ArrayBuffer", proto: true, unsafe: true, forced: INCORRECT_SLICE },
      {
        slice: function slice(start, end) {
          if (nativeArrayBufferSlice !== void 0 && end === void 0) {
            return nativeArrayBufferSlice.call(anObject(this), start);
          }
          var length = anObject(this).byteLength;
          var first = toAbsoluteIndex(start, length);
          var fin = toAbsoluteIndex(end === void 0 ? length : end, length);
          var result = new (speciesConstructor(this, ArrayBuffer2))(toLength(fin -
          first));
          var viewSource = new DataView2(this);
          var viewTarget = new DataView2(result);
          var index = 0;
          while (first < fin) {
            viewTarget.setUint8(index++, viewSource.getUint8(first++));
          }
          return result;
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.global-this.js
  var require_es_global_this = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.glob\
al-this.js"() {
      var $ = require_export();
      var global2 = require_global();
      $({ global: true }, {
        globalThis: global2
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.json.stringify.js
  var require_es_json_stringify = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.json\
.stringify.js"() {
      var $ = require_export();
      var getBuiltIn = require_get_built_in();
      var fails = require_fails();
      var $stringify = getBuiltIn("JSON", "stringify");
      var re = /[\uD800-\uDFFF]/g;
      var low = /^[\uD800-\uDBFF]$/;
      var hi = /^[\uDC00-\uDFFF]$/;
      var fix = function(match, offset, string) {
        var prev = string.charAt(offset - 1);
        var next = string.charAt(offset + 1);
        if (low.test(match) && !hi.test(next) || hi.test(match) && !low.test(prev)) {
          return "\\u" + match.charCodeAt(0).toString(16);
        }
        return match;
      };
      var FORCED = fails(function() {
        return $stringify("\uDF06\uD834") !== '"\\udf06\\ud834"' || $stringify("\
\uDEAD") !== '"\\udead"';
      });
      if ($stringify) {
        $({ target: "JSON", stat: true, forced: FORCED }, {
          // eslint-disable-next-line no-unused-vars
          stringify: function stringify(it, replacer, space) {
            var result = $stringify.apply(null, arguments);
            return typeof result == "string" ? result.replace(re, fix) : result;
          }
        });
      }
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/iterators.js
  var require_iterators = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/itera\
tors.js"(exports, module2) {
      module2.exports = {};
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-array-iterator-method.js
  var require_is_array_iterator_method = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-ar\
ray-iterator-method.js"(exports, module2) {
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module2.exports = function(it) {
        return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] ===
        it);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-string-tag-support.js
  var require_to_string_tag_support = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-st\
ring-tag-support.js"(exports, module2) {
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var test = {};
      test[TO_STRING_TAG] = "z";
      module2.exports = String(test) === "[object z]";
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/classof.js
  var require_classof = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/class\
of.js"(exports, module2) {
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var classofRaw = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */ function() {
        return arguments;
      }()) == "Arguments";
      var tryGet = function(it, key) {
        try {
          return it[key];
        } catch (error) {
        }
      };
      module2.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
        var O, tag, result;
        return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag =
        tryGet(O = Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ?
        classofRaw(O) : (result = classofRaw(O)) == "Object" && typeof O.callee ==
        "function" ? "Arguments" : result;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/get-iterator-method.js
  var require_get_iterator_method = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/get-i\
terator-method.js"(exports, module2) {
      var classof = require_classof();
      var Iterators = require_iterators();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      module2.exports = function(it) {
        if (it != void 0)
          return it[ITERATOR] || it["@@iterator"] || Iterators[classof(it)];
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/call-with-safe-iteration-closing.js
  var require_call_with_safe_iteration_closing = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/call-\
with-safe-iteration-closing.js"(exports, module2) {
      var anObject = require_an_object();
      module2.exports = function(iterator, fn, value, ENTRIES) {
        try {
          return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
        } catch (error) {
          var returnMethod = iterator["return"];
          if (returnMethod !== void 0)
            anObject(returnMethod.call(iterator));
          throw error;
        }
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/iterate.js
  var require_iterate = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/itera\
te.js"(exports, module2) {
      var anObject = require_an_object();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var toLength = require_to_length();
      var bind = require_function_bind_context();
      var getIteratorMethod = require_get_iterator_method();
      var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
      var Result = function(stopped, result) {
        this.stopped = stopped;
        this.result = result;
      };
      var iterate = module2.exports = function(iterable, fn, that2, AS_ENTRIES, IS_ITERATOR) {
        var boundFunction = bind(fn, that2, AS_ENTRIES ? 2 : 1);
        var iterator, iterFn, index, length, result, next, step;
        if (IS_ITERATOR) {
          iterator = iterable;
        } else {
          iterFn = getIteratorMethod(iterable);
          if (typeof iterFn != "function")
            throw TypeError("Target is not iterable");
          if (isArrayIteratorMethod(iterFn)) {
            for (index = 0, length = toLength(iterable.length); length > index; index++) {
              result = AS_ENTRIES ? boundFunction(anObject(step = iterable[index])[0],
              step[1]) : boundFunction(iterable[index]);
              if (result && result instanceof Result)
                return result;
            }
            return new Result(false);
          }
          iterator = iterFn.call(iterable);
        }
        next = iterator.next;
        while (!(step = next.call(iterator)).done) {
          result = callWithSafeIterationClosing(iterator, boundFunction, step.value,
          AS_ENTRIES);
          if (typeof result == "object" && result && result instanceof Result)
            return result;
        }
        return new Result(false);
      };
      iterate.stop = function(result) {
        return new Result(true, result);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/create-property.js
  var require_create_property = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/creat\
e-property.js"(exports, module2) {
      "use strict";
      var toPrimitive = require_to_primitive();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module2.exports = function(object, key, value) {
        var propertyKey = toPrimitive(key);
        if (propertyKey in object)
          definePropertyModule.f(object, propertyKey, createPropertyDescriptor(0,
          value));
        else
          object[propertyKey] = value;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.object.from-entries.js
  var require_es_object_from_entries = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.obje\
ct.from-entries.js"() {
      var $ = require_export();
      var iterate = require_iterate();
      var createProperty = require_create_property();
      $({ target: "Object", stat: true }, {
        fromEntries: function fromEntries(iterable) {
          var obj = {};
          iterate(iterable, function(k, v) {
            createProperty(obj, k, v);
          }, void 0, true);
          return obj;
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/iterators-core.js
  var require_iterators_core = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/itera\
tors-core.js"(exports, module2) {
      "use strict";
      var getPrototypeOf = require_object_get_prototype_of();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var has = require_has();
      var wellKnownSymbol = require_well_known_symbol();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      var BUGGY_SAFARI_ITERATORS = false;
      var returnThis = function() {
        return this;
      };
      var IteratorPrototype;
      var PrototypeOfArrayIteratorPrototype;
      var arrayIterator;
      if ([].keys) {
        arrayIterator = [].keys();
        if (!("next" in arrayIterator))
          BUGGY_SAFARI_ITERATORS = true;
        else {
          PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
          if (PrototypeOfArrayIteratorPrototype !== Object.prototype)
            IteratorPrototype = PrototypeOfArrayIteratorPrototype;
        }
      }
      if (IteratorPrototype == void 0)
        IteratorPrototype = {};
      if (!IS_PURE && !has(IteratorPrototype, ITERATOR)) {
        createNonEnumerableProperty(IteratorPrototype, ITERATOR, returnThis);
      }
      module2.exports = {
        IteratorPrototype,
        BUGGY_SAFARI_ITERATORS
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/create-iterator-constructor.js
  var require_create_iterator_constructor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/creat\
e-iterator-constructor.js"(exports, module2) {
      "use strict";
      var IteratorPrototype = require_iterators_core().IteratorPrototype;
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var setToStringTag = require_set_to_string_tag();
      var Iterators = require_iterators();
      var returnThis = function() {
        return this;
      };
      module2.exports = function(IteratorConstructor, NAME, next) {
        var TO_STRING_TAG = NAME + " Iterator";
        IteratorConstructor.prototype = create(IteratorPrototype, { next: createPropertyDescriptor(
        1, next) });
        setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
        Iterators[TO_STRING_TAG] = returnThis;
        return IteratorConstructor;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-regexp.js
  var require_is_regexp = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/is-re\
gexp.js"(exports, module2) {
      var isObject2 = require_is_object();
      var classof = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var MATCH = wellKnownSymbol("match");
      module2.exports = function(it) {
        var isRegExp;
        return isObject2(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp :
        classof(it) == "RegExp");
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regexp-flags.js
  var require_regexp_flags = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regex\
p-flags.js"(exports, module2) {
      "use strict";
      var anObject = require_an_object();
      module2.exports = function() {
        var that2 = anObject(this);
        var result = "";
        if (that2.global)
          result += "g";
        if (that2.ignoreCase)
          result += "i";
        if (that2.multiline)
          result += "m";
        if (that2.dotAll)
          result += "s";
        if (that2.unicode)
          result += "u";
        if (that2.sticky)
          result += "y";
        return result;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/string-multibyte.js
  var require_string_multibyte = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/strin\
g-multibyte.js"(exports, module2) {
      var toInteger = require_to_integer();
      var requireObjectCoercible = require_require_object_coercible();
      var createMethod = function(CONVERT_TO_STRING) {
        return function($this, pos) {
          var S = String(requireObjectCoercible($this));
          var position = toInteger(pos);
          var size = S.length;
          var first, second;
          if (position < 0 || position >= size)
            return CONVERT_TO_STRING ? "" : void 0;
          first = S.charCodeAt(position);
          return first < 55296 || first > 56319 || position + 1 === size || (second =
          S.charCodeAt(position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ?
          S.charAt(position) : first : CONVERT_TO_STRING ? S.slice(position, position +
          2) : (first - 55296 << 10) + (second - 56320) + 65536;
        };
      };
      module2.exports = {
        // `String.prototype.codePointAt` method
        // https://tc39.github.io/ecma262/#sec-string.prototype.codepointat
        codeAt: createMethod(false),
        // `String.prototype.at` method
        // https://github.com/mathiasbynens/String.prototype.at
        charAt: createMethod(true)
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/advance-string-index.js
  var require_advance_string_index = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/advan\
ce-string-index.js"(exports, module2) {
      "use strict";
      var charAt = require_string_multibyte().charAt;
      module2.exports = function(S, index, unicode) {
        return index + (unicode ? charAt(S, index).length : 1);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.string.match-all.js
  var require_es_string_match_all = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.stri\
ng.match-all.js"() {
      "use strict";
      var $ = require_export();
      var createIteratorConstructor = require_create_iterator_constructor();
      var requireObjectCoercible = require_require_object_coercible();
      var toLength = require_to_length();
      var aFunction = require_a_function();
      var anObject = require_an_object();
      var classof = require_classof_raw();
      var isRegExp = require_is_regexp();
      var getRegExpFlags = require_regexp_flags();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var speciesConstructor = require_species_constructor();
      var advanceStringIndex = require_advance_string_index();
      var InternalStateModule = require_internal_state();
      var IS_PURE = require_is_pure();
      var MATCH_ALL = wellKnownSymbol("matchAll");
      var REGEXP_STRING = "RegExp String";
      var REGEXP_STRING_ITERATOR = REGEXP_STRING + " Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(REGEXP_STRING_ITERATOR);
      var RegExpPrototype = RegExp.prototype;
      var regExpBuiltinExec = RegExpPrototype.exec;
      var nativeMatchAll = "".matchAll;
      var WORKS_WITH_NON_GLOBAL_REGEX = !!nativeMatchAll && !fails(function() {
        "a".matchAll(/./);
      });
      var regExpExec = function(R, S) {
        var exec = R.exec;
        var result;
        if (typeof exec == "function") {
          result = exec.call(R, S);
          if (typeof result != "object")
            throw TypeError("Incorrect exec result");
          return result;
        }
        return regExpBuiltinExec.call(R, S);
      };
      var $RegExpStringIterator = createIteratorConstructor(function RegExpStringIterator(regexp, string, global2, fullUnicode) {
        setInternalState(this, {
          type: REGEXP_STRING_ITERATOR,
          regexp,
          string,
          global: global2,
          unicode: fullUnicode,
          done: false
        });
      }, REGEXP_STRING, function next() {
        var state = getInternalState(this);
        if (state.done)
          return { value: void 0, done: true };
        var R = state.regexp;
        var S = state.string;
        var match = regExpExec(R, S);
        if (match === null)
          return { value: void 0, done: state.done = true };
        if (state.global) {
          if (String(match[0]) == "")
            R.lastIndex = advanceStringIndex(S, toLength(R.lastIndex), state.unicode);
          return { value: match, done: false };
        }
        state.done = true;
        return { value: match, done: false };
      });
      var $matchAll = function(string) {
        var R = anObject(this);
        var S = String(string);
        var C, flagsValue, flags, matcher, global2, fullUnicode;
        C = speciesConstructor(R, RegExp);
        flagsValue = R.flags;
        if (flagsValue === void 0 && R instanceof RegExp && !("flags" in RegExpPrototype)) {
          flagsValue = getRegExpFlags.call(R);
        }
        flags = flagsValue === void 0 ? "" : String(flagsValue);
        matcher = new C(C === RegExp ? R.source : R, flags);
        global2 = !!~flags.indexOf("g");
        fullUnicode = !!~flags.indexOf("u");
        matcher.lastIndex = toLength(R.lastIndex);
        return new $RegExpStringIterator(matcher, S, global2, fullUnicode);
      };
      $({ target: "String", proto: true, forced: WORKS_WITH_NON_GLOBAL_REGEX }, {
        matchAll: function matchAll(regexp) {
          var O = requireObjectCoercible(this);
          var flags, S, matcher, rx;
          if (regexp != null) {
            if (isRegExp(regexp)) {
              flags = String(requireObjectCoercible(
                "flags" in RegExpPrototype ? regexp.flags : getRegExpFlags.call(
                regexp)
              ));
              if (!~flags.indexOf("g"))
                throw TypeError("`.matchAll` does not allow non-global regexes");
            }
            if (WORKS_WITH_NON_GLOBAL_REGEX)
              return nativeMatchAll.apply(O, arguments);
            matcher = regexp[MATCH_ALL];
            if (matcher === void 0 && IS_PURE && classof(regexp) == "RegExp")
              matcher = $matchAll;
            if (matcher != null)
              return aFunction(matcher).call(regexp, O);
          } else if (WORKS_WITH_NON_GLOBAL_REGEX)
            return nativeMatchAll.apply(O, arguments);
          S = String(O);
          rx = new RegExp(regexp, "g");
          return IS_PURE ? $matchAll.call(rx, S) : rx[MATCH_ALL](S);
        }
      });
      IS_PURE || MATCH_ALL in RegExpPrototype || createNonEnumerableProperty(RegExpPrototype,
      MATCH_ALL, $matchAll);
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regexp-sticky-helpers.js
  var require_regexp_sticky_helpers = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regex\
p-sticky-helpers.js"(exports) {
      "use strict";
      var fails = require_fails();
      function RE(s, f) {
        return RegExp(s, f);
      }
      exports.UNSUPPORTED_Y = fails(function() {
        var re = RE("a", "y");
        re.lastIndex = 2;
        return re.exec("abcd") != null;
      });
      exports.BROKEN_CARET = fails(function() {
        var re = RE("^r", "gy");
        re.lastIndex = 2;
        return re.exec("str") != null;
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regexp-exec.js
  var require_regexp_exec = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regex\
p-exec.js"(exports, module2) {
      "use strict";
      var regexpFlags = require_regexp_flags();
      var stickyHelpers = require_regexp_sticky_helpers();
      var nativeExec = RegExp.prototype.exec;
      var nativeReplace = String.prototype.replace;
      var patchedExec = nativeExec;
      var UPDATES_LAST_INDEX_WRONG = function() {
        var re1 = /a/;
        var re2 = /b*/g;
        nativeExec.call(re1, "a");
        nativeExec.call(re2, "a");
        return re1.lastIndex !== 0 || re2.lastIndex !== 0;
      }();
      var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y || stickyHelpers.BROKEN_CARET;
      var NPCG_INCLUDED = /()??/.exec("")[1] !== void 0;
      var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y;
      if (PATCH) {
        patchedExec = function exec(str) {
          var re = this;
          var lastIndex, reCopy, match, i;
          var sticky = UNSUPPORTED_Y && re.sticky;
          var flags = regexpFlags.call(re);
          var source = re.source;
          var charsAdded = 0;
          var strCopy = str;
          if (sticky) {
            flags = flags.replace("y", "");
            if (flags.indexOf("g") === -1) {
              flags += "g";
            }
            strCopy = String(str).slice(re.lastIndex);
            if (re.lastIndex > 0 && (!re.multiline || re.multiline && str[re.lastIndex -
            1] !== "\n")) {
              source = "(?: " + source + ")";
              strCopy = " " + strCopy;
              charsAdded++;
            }
            reCopy = new RegExp("^(?:" + source + ")", flags);
          }
          if (NPCG_INCLUDED) {
            reCopy = new RegExp("^" + source + "$(?!\\s)", flags);
          }
          if (UPDATES_LAST_INDEX_WRONG)
            lastIndex = re.lastIndex;
          match = nativeExec.call(sticky ? reCopy : re, strCopy);
          if (sticky) {
            if (match) {
              match.input = match.input.slice(charsAdded);
              match[0] = match[0].slice(charsAdded);
              match.index = re.lastIndex;
              re.lastIndex += match[0].length;
            } else
              re.lastIndex = 0;
          } else if (UPDATES_LAST_INDEX_WRONG && match) {
            re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
          }
          if (NPCG_INCLUDED && match && match.length > 1) {
            nativeReplace.call(match[0], reCopy, function() {
              for (i = 1; i < arguments.length - 2; i++) {
                if (arguments[i] === void 0)
                  match[i] = void 0;
              }
            });
          }
          return match;
        };
      }
      module2.exports = patchedExec;
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.regexp.exec.js
  var require_es_regexp_exec = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.rege\
xp.exec.js"() {
      "use strict";
      var $ = require_export();
      var exec = require_regexp_exec();
      $({ target: "RegExp", proto: true, forced: /./.exec !== exec }, {
        exec
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js
  var require_fix_regexp_well_known_symbol_logic = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/fix-r\
egexp-well-known-symbol-logic.js"(exports, module2) {
      "use strict";
      require_es_regexp_exec();
      var redefine = require_redefine();
      var fails = require_fails();
      var wellKnownSymbol = require_well_known_symbol();
      var regexpExec = require_regexp_exec();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var SPECIES = wellKnownSymbol("species");
      var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function() {
        var re = /./;
        re.exec = function() {
          var result = [];
          result.groups = { a: "7" };
          return result;
        };
        return "".replace(re, "$<a>") !== "7";
      });
      var REPLACE_KEEPS_$0 = function() {
        return "a".replace(/./, "$0") === "$0";
      }();
      var REPLACE = wellKnownSymbol("replace");
      var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = function() {
        if (/./[REPLACE]) {
          return /./[REPLACE]("a", "$0") === "";
        }
        return false;
      }();
      var SPLIT_WORKS_WITH_OVERWRITTEN_EXEC = !fails(function() {
        var re = /(?:)/;
        var originalExec = re.exec;
        re.exec = function() {
          return originalExec.apply(this, arguments);
        };
        var result = "ab".split(re);
        return result.length !== 2 || result[0] !== "a" || result[1] !== "b";
      });
      module2.exports = function(KEY, length, exec, sham) {
        var SYMBOL = wellKnownSymbol(KEY);
        var DELEGATES_TO_SYMBOL = !fails(function() {
          var O = {};
          O[SYMBOL] = function() {
            return 7;
          };
          return ""[KEY](O) != 7;
        });
        var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function() {
          var execCalled = false;
          var re = /a/;
          if (KEY === "split") {
            re = {};
            re.constructor = {};
            re.constructor[SPECIES] = function() {
              return re;
            };
            re.flags = "";
            re[SYMBOL] = /./[SYMBOL];
          }
          re.exec = function() {
            execCalled = true;
            return null;
          };
          re[SYMBOL]("");
          return !execCalled;
        });
        if (!DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || KEY === "replace" && !(REPLACE_SUPPORTS_NAMED_GROUPS &&
        REPLACE_KEEPS_$0 && !REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE) || KEY ===
        "split" && !SPLIT_WORKS_WITH_OVERWRITTEN_EXEC) {
          var nativeRegExpMethod = /./[SYMBOL];
          var methods = exec(SYMBOL, ""[KEY], function(nativeMethod, regexp, str, arg2, forceStringMethod) {
            if (regexp.exec === regexpExec) {
              if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
                return { done: true, value: nativeRegExpMethod.call(regexp, str,
                arg2) };
              }
              return { done: true, value: nativeMethod.call(str, regexp, arg2) };
            }
            return { done: false };
          }, {
            REPLACE_KEEPS_$0,
            REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE
          });
          var stringMethod = methods[0];
          var regexMethod = methods[1];
          redefine(String.prototype, KEY, stringMethod);
          redefine(
            RegExp.prototype,
            SYMBOL,
            length == 2 ? function(string, arg) {
              return regexMethod.call(string, this, arg);
            } : function(string) {
              return regexMethod.call(string, this);
            }
          );
        }
        if (sham)
          createNonEnumerableProperty(RegExp.prototype[SYMBOL], "sham", true);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regexp-exec-abstract.js
  var require_regexp_exec_abstract = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/regex\
p-exec-abstract.js"(exports, module2) {
      var classof = require_classof_raw();
      var regexpExec = require_regexp_exec();
      module2.exports = function(R, S) {
        var exec = R.exec;
        if (typeof exec === "function") {
          var result = exec.call(R, S);
          if (typeof result !== "object") {
            throw TypeError("RegExp exec method returned something other than an\
 Object or null");
          }
          return result;
        }
        if (classof(R) !== "RegExp") {
          throw TypeError("RegExp#exec called on incompatible receiver");
        }
        return regexpExec.call(R, S);
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.string.replace.js
  var require_es_string_replace = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.stri\
ng.replace.js"() {
      "use strict";
      var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
      var anObject = require_an_object();
      var toObject = require_to_object();
      var toLength = require_to_length();
      var toInteger = require_to_integer();
      var requireObjectCoercible = require_require_object_coercible();
      var advanceStringIndex = require_advance_string_index();
      var regExpExec = require_regexp_exec_abstract();
      var max = Math.max;
      var min = Math.min;
      var floor = Math.floor;
      var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d\d?|<[^>]*>)/g;
      var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d\d?)/g;
      var maybeToString = function(it) {
        return it === void 0 ? it : String(it);
      };
      fixRegExpWellKnownSymbolLogic("replace", 2, function(REPLACE, nativeReplace, maybeCallNative, reason) {
        var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = reason.REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE;
        var REPLACE_KEEPS_$0 = reason.REPLACE_KEEPS_$0;
        var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? "\
$" : "$0";
        return [
          // `String.prototype.replace` method
          // https://tc39.github.io/ecma262/#sec-string.prototype.replace
          function replace(searchValue, replaceValue) {
            var O = requireObjectCoercible(this);
            var replacer = searchValue == void 0 ? void 0 : searchValue[REPLACE];
            return replacer !== void 0 ? replacer.call(searchValue, O, replaceValue) :
            nativeReplace.call(String(O), searchValue, replaceValue);
          },
          // `RegExp.prototype[@@replace]` method
          // https://tc39.github.io/ecma262/#sec-regexp.prototype-@@replace
          function(regexp, replaceValue) {
            if (!REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE && REPLACE_KEEPS_$0 ||
            typeof replaceValue === "string" && replaceValue.indexOf(UNSAFE_SUBSTITUTE) ===
            -1) {
              var res = maybeCallNative(nativeReplace, regexp, this, replaceValue);
              if (res.done)
                return res.value;
            }
            var rx = anObject(regexp);
            var S = String(this);
            var functionalReplace = typeof replaceValue === "function";
            if (!functionalReplace)
              replaceValue = String(replaceValue);
            var global2 = rx.global;
            if (global2) {
              var fullUnicode = rx.unicode;
              rx.lastIndex = 0;
            }
            var results = [];
            while (true) {
              var result = regExpExec(rx, S);
              if (result === null)
                break;
              results.push(result);
              if (!global2)
                break;
              var matchStr = String(result[0]);
              if (matchStr === "")
                rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
            }
            var accumulatedResult = "";
            var nextSourcePosition = 0;
            for (var i = 0; i < results.length; i++) {
              result = results[i];
              var matched = String(result[0]);
              var position = max(min(toInteger(result.index), S.length), 0);
              var captures = [];
              for (var j = 1; j < result.length; j++)
                captures.push(maybeToString(result[j]));
              var namedCaptures = result.groups;
              if (functionalReplace) {
                var replacerArgs = [matched].concat(captures, position, S);
                if (namedCaptures !== void 0)
                  replacerArgs.push(namedCaptures);
                var replacement = String(replaceValue.apply(void 0, replacerArgs));
              } else {
                replacement = getSubstitution(matched, S, position, captures, namedCaptures,
                replaceValue);
              }
              if (position >= nextSourcePosition) {
                accumulatedResult += S.slice(nextSourcePosition, position) + replacement;
                nextSourcePosition = position + matched.length;
              }
            }
            return accumulatedResult + S.slice(nextSourcePosition);
          }
        ];
        function getSubstitution(matched, str, position, captures, namedCaptures, replacement) {
          var tailPos = position + matched.length;
          var m = captures.length;
          var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
          if (namedCaptures !== void 0) {
            namedCaptures = toObject(namedCaptures);
            symbols = SUBSTITUTION_SYMBOLS;
          }
          return nativeReplace.call(replacement, symbols, function(match, ch) {
            var capture;
            switch (ch.charAt(0)) {
              case "$":
                return "$";
              case "&":
                return matched;
              case "`":
                return str.slice(0, position);
              case "'":
                return str.slice(tailPos);
              case "<":
                capture = namedCaptures[ch.slice(1, -1)];
                break;
              default:
                var n = +ch;
                if (n === 0)
                  return match;
                if (n > m) {
                  var f = floor(n / 10);
                  if (f === 0)
                    return match;
                  if (f <= m)
                    return captures[f - 1] === void 0 ? ch.charAt(1) : captures[f -
                    1] + ch.charAt(1);
                  return match;
                }
                capture = captures[n - 1];
            }
            return capture === void 0 ? "" : capture;
          });
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/whitespaces.js
  var require_whitespaces = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/white\
spaces.js"(exports, module2) {
      module2.exports = "	\n\v\f\r                　\u2028\u2029\uFEFF";
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/string-trim.js
  var require_string_trim = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/strin\
g-trim.js"(exports, module2) {
      var requireObjectCoercible = require_require_object_coercible();
      var whitespaces = require_whitespaces();
      var whitespace = "[" + whitespaces + "]";
      var ltrim = RegExp("^" + whitespace + whitespace + "*");
      var rtrim = RegExp(whitespace + whitespace + "*$");
      var createMethod = function(TYPE) {
        return function($this) {
          var string = String(requireObjectCoercible($this));
          if (TYPE & 1)
            string = string.replace(ltrim, "");
          if (TYPE & 2)
            string = string.replace(rtrim, "");
          return string;
        };
      };
      module2.exports = {
        // `String.prototype.{ trimLeft, trimStart }` methods
        // https://tc39.github.io/ecma262/#sec-string.prototype.trimstart
        start: createMethod(1),
        // `String.prototype.{ trimRight, trimEnd }` methods
        // https://tc39.github.io/ecma262/#sec-string.prototype.trimend
        end: createMethod(2),
        // `String.prototype.trim` method
        // https://tc39.github.io/ecma262/#sec-string.prototype.trim
        trim: createMethod(3)
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/string-trim-forced.js
  var require_string_trim_forced = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/strin\
g-trim-forced.js"(exports, module2) {
      var fails = require_fails();
      var whitespaces = require_whitespaces();
      var non = "​᠎";
      module2.exports = function(METHOD_NAME) {
        return fails(function() {
          return !!whitespaces[METHOD_NAME]() || non[METHOD_NAME]() != non || whitespaces[METHOD_NAME].
          name !== METHOD_NAME;
        });
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.string.trim.js
  var require_es_string_trim = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.stri\
ng.trim.js"() {
      "use strict";
      var $ = require_export();
      var $trim = require_string_trim().trim;
      var forcedStringTrimMethod = require_string_trim_forced();
      $({ target: "String", proto: true, forced: forcedStringTrimMethod("trim") },
      {
        trim: function trim() {
          return $trim(this);
        }
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.string.trim-end.js
  var require_es_string_trim_end = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.stri\
ng.trim-end.js"() {
      "use strict";
      var $ = require_export();
      var $trimEnd = require_string_trim().end;
      var forcedStringTrimMethod = require_string_trim_forced();
      var FORCED = forcedStringTrimMethod("trimEnd");
      var trimEnd = FORCED ? function trimEnd2() {
        return $trimEnd(this);
      } : "".trimEnd;
      $({ target: "String", proto: true, forced: FORCED }, {
        trimEnd,
        trimRight: trimEnd
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.string.trim-start.js
  var require_es_string_trim_start = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.stri\
ng.trim-start.js"() {
      "use strict";
      var $ = require_export();
      var $trimStart = require_string_trim().start;
      var forcedStringTrimMethod = require_string_trim_forced();
      var FORCED = forcedStringTrimMethod("trimStart");
      var trimStart = FORCED ? function trimStart2() {
        return $trimStart(this);
      } : "".trimStart;
      $({ target: "String", proto: true, forced: FORCED }, {
        trimStart,
        trimLeft: trimStart
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/check-correctness-of-iteration.js
  var require_check_correctness_of_iteration = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/check\
-correctness-of-iteration.js"(exports, module2) {
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var SAFE_CLOSING = false;
      try {
        called = 0;
        iteratorWithReturn = {
          next: function() {
            return { done: !!called++ };
          },
          "return": function() {
            SAFE_CLOSING = true;
          }
        };
        iteratorWithReturn[ITERATOR] = function() {
          return this;
        };
        Array.from(iteratorWithReturn, function() {
          throw 2;
        });
      } catch (error) {
      }
      var called;
      var iteratorWithReturn;
      module2.exports = function(exec, SKIP_CLOSING) {
        if (!SKIP_CLOSING && !SAFE_CLOSING)
          return false;
        var ITERATION_SUPPORT = false;
        try {
          var object = {};
          object[ITERATOR] = function() {
            return {
              next: function() {
                return { done: ITERATION_SUPPORT = true };
              }
            };
          };
          exec(object);
        } catch (error) {
        }
        return ITERATION_SUPPORT;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-buffer-view-core.js
  var require_array_buffer_view_core = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-buffer-view-core.js"(exports, module2) {
      "use strict";
      var NATIVE_ARRAY_BUFFER = require_array_buffer_native();
      var DESCRIPTORS = require_descriptors();
      var global2 = require_global();
      var isObject2 = require_is_object();
      var has = require_has();
      var classof = require_classof();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var redefine = require_redefine();
      var defineProperty = require_object_define_property().f;
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var wellKnownSymbol = require_well_known_symbol();
      var uid = require_uid();
      var Int8Array = global2.Int8Array;
      var Int8ArrayPrototype = Int8Array && Int8Array.prototype;
      var Uint8ClampedArray = global2.Uint8ClampedArray;
      var Uint8ClampedArrayPrototype = Uint8ClampedArray && Uint8ClampedArray.prototype;
      var TypedArray = Int8Array && getPrototypeOf(Int8Array);
      var TypedArrayPrototype = Int8ArrayPrototype && getPrototypeOf(Int8ArrayPrototype);
      var ObjectPrototype = Object.prototype;
      var isPrototypeOf = ObjectPrototype.isPrototypeOf;
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var TYPED_ARRAY_TAG = uid("TYPED_ARRAY_TAG");
      var NATIVE_ARRAY_BUFFER_VIEWS = NATIVE_ARRAY_BUFFER && !!setPrototypeOf &&
      classof(global2.opera) !== "Opera";
      var TYPED_ARRAY_TAG_REQIRED = false;
      var NAME;
      var TypedArrayConstructorsList = {
        Int8Array: 1,
        Uint8Array: 1,
        Uint8ClampedArray: 1,
        Int16Array: 2,
        Uint16Array: 2,
        Int32Array: 4,
        Uint32Array: 4,
        Float32Array: 4,
        Float64Array: 8
      };
      var isView = function isView2(it) {
        var klass = classof(it);
        return klass === "DataView" || has(TypedArrayConstructorsList, klass);
      };
      var isTypedArray = function(it) {
        return isObject2(it) && has(TypedArrayConstructorsList, classof(it));
      };
      var aTypedArray = function(it) {
        if (isTypedArray(it))
          return it;
        throw TypeError("Target is not a typed array");
      };
      var aTypedArrayConstructor = function(C) {
        if (setPrototypeOf) {
          if (isPrototypeOf.call(TypedArray, C))
            return C;
        } else
          for (var ARRAY in TypedArrayConstructorsList)
            if (has(TypedArrayConstructorsList, NAME)) {
              var TypedArrayConstructor = global2[ARRAY];
              if (TypedArrayConstructor && (C === TypedArrayConstructor || isPrototypeOf.
              call(TypedArrayConstructor, C))) {
                return C;
              }
            }
        throw TypeError("Target is not a typed array constructor");
      };
      var exportTypedArrayMethod = function(KEY, property, forced) {
        if (!DESCRIPTORS)
          return;
        if (forced)
          for (var ARRAY in TypedArrayConstructorsList) {
            var TypedArrayConstructor = global2[ARRAY];
            if (TypedArrayConstructor && has(TypedArrayConstructor.prototype, KEY)) {
              delete TypedArrayConstructor.prototype[KEY];
            }
          }
        if (!TypedArrayPrototype[KEY] || forced) {
          redefine(TypedArrayPrototype, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS &&
          Int8ArrayPrototype[KEY] || property);
        }
      };
      var exportTypedArrayStaticMethod = function(KEY, property, forced) {
        var ARRAY, TypedArrayConstructor;
        if (!DESCRIPTORS)
          return;
        if (setPrototypeOf) {
          if (forced)
            for (ARRAY in TypedArrayConstructorsList) {
              TypedArrayConstructor = global2[ARRAY];
              if (TypedArrayConstructor && has(TypedArrayConstructor, KEY)) {
                delete TypedArrayConstructor[KEY];
              }
            }
          if (!TypedArray[KEY] || forced) {
            try {
              return redefine(TypedArray, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS &&
              Int8Array[KEY] || property);
            } catch (error) {
            }
          } else
            return;
        }
        for (ARRAY in TypedArrayConstructorsList) {
          TypedArrayConstructor = global2[ARRAY];
          if (TypedArrayConstructor && (!TypedArrayConstructor[KEY] || forced)) {
            redefine(TypedArrayConstructor, KEY, property);
          }
        }
      };
      for (NAME in TypedArrayConstructorsList) {
        if (!global2[NAME])
          NATIVE_ARRAY_BUFFER_VIEWS = false;
      }
      if (!NATIVE_ARRAY_BUFFER_VIEWS || typeof TypedArray != "function" || TypedArray ===
      Function.prototype) {
        TypedArray = function TypedArray2() {
          throw TypeError("Incorrect invocation");
        };
        if (NATIVE_ARRAY_BUFFER_VIEWS)
          for (NAME in TypedArrayConstructorsList) {
            if (global2[NAME])
              setPrototypeOf(global2[NAME], TypedArray);
          }
      }
      if (!NATIVE_ARRAY_BUFFER_VIEWS || !TypedArrayPrototype || TypedArrayPrototype ===
      ObjectPrototype) {
        TypedArrayPrototype = TypedArray.prototype;
        if (NATIVE_ARRAY_BUFFER_VIEWS)
          for (NAME in TypedArrayConstructorsList) {
            if (global2[NAME])
              setPrototypeOf(global2[NAME].prototype, TypedArrayPrototype);
          }
      }
      if (NATIVE_ARRAY_BUFFER_VIEWS && getPrototypeOf(Uint8ClampedArrayPrototype) !==
      TypedArrayPrototype) {
        setPrototypeOf(Uint8ClampedArrayPrototype, TypedArrayPrototype);
      }
      if (DESCRIPTORS && !has(TypedArrayPrototype, TO_STRING_TAG)) {
        TYPED_ARRAY_TAG_REQIRED = true;
        defineProperty(TypedArrayPrototype, TO_STRING_TAG, { get: function() {
          return isObject2(this) ? this[TYPED_ARRAY_TAG] : void 0;
        } });
        for (NAME in TypedArrayConstructorsList)
          if (global2[NAME]) {
            createNonEnumerableProperty(global2[NAME], TYPED_ARRAY_TAG, NAME);
          }
      }
      module2.exports = {
        NATIVE_ARRAY_BUFFER_VIEWS,
        TYPED_ARRAY_TAG: TYPED_ARRAY_TAG_REQIRED && TYPED_ARRAY_TAG,
        aTypedArray,
        aTypedArrayConstructor,
        exportTypedArrayMethod,
        exportTypedArrayStaticMethod,
        isView,
        isTypedArray,
        TypedArray,
        TypedArrayPrototype
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed-array-constructors-require-wrappers.js
  var require_typed_array_constructors_require_wrappers = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed\
-array-constructors-require-wrappers.js"(exports, module2) {
      var global2 = require_global();
      var fails = require_fails();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var NATIVE_ARRAY_BUFFER_VIEWS = require_array_buffer_view_core().NATIVE_ARRAY_BUFFER_VIEWS;
      var ArrayBuffer2 = global2.ArrayBuffer;
      var Int8Array = global2.Int8Array;
      module2.exports = !NATIVE_ARRAY_BUFFER_VIEWS || !fails(function() {
        Int8Array(1);
      }) || !fails(function() {
        new Int8Array(-1);
      }) || !checkCorrectnessOfIteration(function(iterable) {
        new Int8Array();
        new Int8Array(null);
        new Int8Array(1.5);
        new Int8Array(iterable);
      }, true) || fails(function() {
        return new Int8Array(new ArrayBuffer2(2), 1, void 0).length !== 1;
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-positive-integer.js
  var require_to_positive_integer = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-po\
sitive-integer.js"(exports, module2) {
      var toInteger = require_to_integer();
      module2.exports = function(it) {
        var result = toInteger(it);
        if (result < 0)
          throw RangeError("The argument can't be less than 0");
        return result;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-offset.js
  var require_to_offset = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/to-of\
fset.js"(exports, module2) {
      var toPositiveInteger = require_to_positive_integer();
      module2.exports = function(it, BYTES) {
        var offset = toPositiveInteger(it);
        if (offset % BYTES)
          throw RangeError("Wrong offset");
        return offset;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed-array-from.js
  var require_typed_array_from = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed\
-array-from.js"(exports, module2) {
      var toObject = require_to_object();
      var toLength = require_to_length();
      var getIteratorMethod = require_get_iterator_method();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var bind = require_function_bind_context();
      var aTypedArrayConstructor = require_array_buffer_view_core().aTypedArrayConstructor;
      module2.exports = function from(source) {
        var O = toObject(source);
        var argumentsLength = arguments.length;
        var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
        var mapping = mapfn !== void 0;
        var iteratorMethod = getIteratorMethod(O);
        var i, length, result, step, iterator, next;
        if (iteratorMethod != void 0 && !isArrayIteratorMethod(iteratorMethod)) {
          iterator = iteratorMethod.call(O);
          next = iterator.next;
          O = [];
          while (!(step = next.call(iterator)).done) {
            O.push(step.value);
          }
        }
        if (mapping && argumentsLength > 2) {
          mapfn = bind(mapfn, arguments[2], 2);
        }
        length = toLength(O.length);
        result = new (aTypedArrayConstructor(this))(length);
        for (i = 0; length > i; i++) {
          result[i] = mapping ? mapfn(O[i], i) : O[i];
        }
        return result;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array-iteration.js
  var require_array_iteration = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/array\
-iteration.js"(exports, module2) {
      var bind = require_function_bind_context();
      var IndexedObject = require_indexed_object();
      var toObject = require_to_object();
      var toLength = require_to_length();
      var arraySpeciesCreate = require_array_species_create();
      var push = [].push;
      var createMethod = function(TYPE) {
        var IS_MAP = TYPE == 1;
        var IS_FILTER = TYPE == 2;
        var IS_SOME = TYPE == 3;
        var IS_EVERY = TYPE == 4;
        var IS_FIND_INDEX = TYPE == 6;
        var NO_HOLES = TYPE == 5 || IS_FIND_INDEX;
        return function($this, callbackfn, that2, specificCreate) {
          var O = toObject($this);
          var self2 = IndexedObject(O);
          var boundFunction = bind(callbackfn, that2, 3);
          var length = toLength(self2.length);
          var index = 0;
          var create = specificCreate || arraySpeciesCreate;
          var target = IS_MAP ? create($this, length) : IS_FILTER ? create($this,
          0) : void 0;
          var value, result;
          for (; length > index; index++)
            if (NO_HOLES || index in self2) {
              value = self2[index];
              result = boundFunction(value, index, O);
              if (TYPE) {
                if (IS_MAP)
                  target[index] = result;
                else if (result)
                  switch (TYPE) {
                    case 3:
                      return true;
                    case 5:
                      return value;
                    case 6:
                      return index;
                    case 2:
                      push.call(target, value);
                  }
                else if (IS_EVERY)
                  return false;
              }
            }
          return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
        };
      };
      module2.exports = {
        // `Array.prototype.forEach` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.foreach
        forEach: createMethod(0),
        // `Array.prototype.map` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.map
        map: createMethod(1),
        // `Array.prototype.filter` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.filter
        filter: createMethod(2),
        // `Array.prototype.some` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.some
        some: createMethod(3),
        // `Array.prototype.every` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.every
        every: createMethod(4),
        // `Array.prototype.find` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.find
        find: createMethod(5),
        // `Array.prototype.findIndex` method
        // https://tc39.github.io/ecma262/#sec-array.prototype.findIndex
        findIndex: createMethod(6)
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/inherit-if-required.js
  var require_inherit_if_required = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/inher\
it-if-required.js"(exports, module2) {
      var isObject2 = require_is_object();
      var setPrototypeOf = require_object_set_prototype_of();
      module2.exports = function($this, dummy, Wrapper) {
        var NewTarget, NewTargetPrototype;
        if (
          // it can work only with native `setPrototypeOf`
          setPrototypeOf && // we haven't completely correct pre-ES6 way for getting `new.target`, so use this
          typeof (NewTarget = dummy.constructor) == "function" && NewTarget !== Wrapper &&
          isObject2(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !==
          Wrapper.prototype
        )
          setPrototypeOf($this, NewTargetPrototype);
        return $this;
      };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed-array-constructor.js
  var require_typed_array_constructor = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/internals/typed\
-array-constructor.js"(exports, module2) {
      "use strict";
      var $ = require_export();
      var global2 = require_global();
      var DESCRIPTORS = require_descriptors();
      var TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS = require_typed_array_constructors_require_wrappers();
      var ArrayBufferViewCore = require_array_buffer_view_core();
      var ArrayBufferModule = require_array_buffer();
      var anInstance = require_an_instance();
      var createPropertyDescriptor = require_create_property_descriptor();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var toLength = require_to_length();
      var toIndex = require_to_index();
      var toOffset = require_to_offset();
      var toPrimitive = require_to_primitive();
      var has = require_has();
      var classof = require_classof();
      var isObject2 = require_is_object();
      var create = require_object_create();
      var setPrototypeOf = require_object_set_prototype_of();
      var getOwnPropertyNames = require_object_get_own_property_names().f;
      var typedArrayFrom = require_typed_array_from();
      var forEach = require_array_iteration().forEach;
      var setSpecies = require_set_species();
      var definePropertyModule = require_object_define_property();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var InternalStateModule = require_internal_state();
      var inheritIfRequired = require_inherit_if_required();
      var getInternalState = InternalStateModule.get;
      var setInternalState = InternalStateModule.set;
      var nativeDefineProperty = definePropertyModule.f;
      var nativeGetOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
      var round = Math.round;
      var RangeError2 = global2.RangeError;
      var ArrayBuffer2 = ArrayBufferModule.ArrayBuffer;
      var DataView2 = ArrayBufferModule.DataView;
      var NATIVE_ARRAY_BUFFER_VIEWS = ArrayBufferViewCore.NATIVE_ARRAY_BUFFER_VIEWS;
      var TYPED_ARRAY_TAG = ArrayBufferViewCore.TYPED_ARRAY_TAG;
      var TypedArray = ArrayBufferViewCore.TypedArray;
      var TypedArrayPrototype = ArrayBufferViewCore.TypedArrayPrototype;
      var aTypedArrayConstructor = ArrayBufferViewCore.aTypedArrayConstructor;
      var isTypedArray = ArrayBufferViewCore.isTypedArray;
      var BYTES_PER_ELEMENT = "BYTES_PER_ELEMENT";
      var WRONG_LENGTH = "Wrong length";
      var fromList = function(C, list) {
        var index = 0;
        var length = list.length;
        var result = new (aTypedArrayConstructor(C))(length);
        while (length > index)
          result[index] = list[index++];
        return result;
      };
      var addGetter = function(it, key) {
        nativeDefineProperty(it, key, { get: function() {
          return getInternalState(this)[key];
        } });
      };
      var isArrayBuffer = function(it) {
        var klass;
        return it instanceof ArrayBuffer2 || (klass = classof(it)) == "ArrayBuff\
er" || klass == "SharedArrayBuffer";
      };
      var isTypedArrayIndex = function(target, key) {
        return isTypedArray(target) && typeof key != "symbol" && key in target &&
        String(+key) == String(key);
      };
      var wrappedGetOwnPropertyDescriptor = function getOwnPropertyDescriptor(target, key) {
        return isTypedArrayIndex(target, key = toPrimitive(key, true)) ? createPropertyDescriptor(
        2, target[key]) : nativeGetOwnPropertyDescriptor(target, key);
      };
      var wrappedDefineProperty = function defineProperty(target, key, descriptor) {
        if (isTypedArrayIndex(target, key = toPrimitive(key, true)) && isObject2(
        descriptor) && has(descriptor, "value") && !has(descriptor, "get") && !has(
        descriptor, "set") && !descriptor.configurable && (!has(descriptor, "wri\
table") || descriptor.writable) && (!has(descriptor, "enumerable") || descriptor.
        enumerable)) {
          target[key] = descriptor.value;
          return target;
        }
        return nativeDefineProperty(target, key, descriptor);
      };
      if (DESCRIPTORS) {
        if (!NATIVE_ARRAY_BUFFER_VIEWS) {
          getOwnPropertyDescriptorModule.f = wrappedGetOwnPropertyDescriptor;
          definePropertyModule.f = wrappedDefineProperty;
          addGetter(TypedArrayPrototype, "buffer");
          addGetter(TypedArrayPrototype, "byteOffset");
          addGetter(TypedArrayPrototype, "byteLength");
          addGetter(TypedArrayPrototype, "length");
        }
        $({ target: "Object", stat: true, forced: !NATIVE_ARRAY_BUFFER_VIEWS }, {
          getOwnPropertyDescriptor: wrappedGetOwnPropertyDescriptor,
          defineProperty: wrappedDefineProperty
        });
        module2.exports = function(TYPE, wrapper, CLAMPED) {
          var BYTES = TYPE.match(/\d+$/)[0] / 8;
          var CONSTRUCTOR_NAME = TYPE + (CLAMPED ? "Clamped" : "") + "Array";
          var GETTER = "get" + TYPE;
          var SETTER = "set" + TYPE;
          var NativeTypedArrayConstructor = global2[CONSTRUCTOR_NAME];
          var TypedArrayConstructor = NativeTypedArrayConstructor;
          var TypedArrayConstructorPrototype = TypedArrayConstructor && TypedArrayConstructor.
          prototype;
          var exported = {};
          var getter = function(that2, index) {
            var data = getInternalState(that2);
            return data.view[GETTER](index * BYTES + data.byteOffset, true);
          };
          var setter = function(that2, index, value) {
            var data = getInternalState(that2);
            if (CLAMPED)
              value = (value = round(value)) < 0 ? 0 : value > 255 ? 255 : value &
              255;
            data.view[SETTER](index * BYTES + data.byteOffset, value, true);
          };
          var addElement = function(that2, index) {
            nativeDefineProperty(that2, index, {
              get: function() {
                return getter(this, index);
              },
              set: function(value) {
                return setter(this, index, value);
              },
              enumerable: true
            });
          };
          if (!NATIVE_ARRAY_BUFFER_VIEWS) {
            TypedArrayConstructor = wrapper(function(that2, data, offset, $length) {
              anInstance(that2, TypedArrayConstructor, CONSTRUCTOR_NAME);
              var index = 0;
              var byteOffset = 0;
              var buffer, byteLength, length;
              if (!isObject2(data)) {
                length = toIndex(data);
                byteLength = length * BYTES;
                buffer = new ArrayBuffer2(byteLength);
              } else if (isArrayBuffer(data)) {
                buffer = data;
                byteOffset = toOffset(offset, BYTES);
                var $len = data.byteLength;
                if ($length === void 0) {
                  if ($len % BYTES)
                    throw RangeError2(WRONG_LENGTH);
                  byteLength = $len - byteOffset;
                  if (byteLength < 0)
                    throw RangeError2(WRONG_LENGTH);
                } else {
                  byteLength = toLength($length) * BYTES;
                  if (byteLength + byteOffset > $len)
                    throw RangeError2(WRONG_LENGTH);
                }
                length = byteLength / BYTES;
              } else if (isTypedArray(data)) {
                return fromList(TypedArrayConstructor, data);
              } else {
                return typedArrayFrom.call(TypedArrayConstructor, data);
              }
              setInternalState(that2, {
                buffer,
                byteOffset,
                byteLength,
                length,
                view: new DataView2(buffer)
              });
              while (index < length)
                addElement(that2, index++);
            });
            if (setPrototypeOf)
              setPrototypeOf(TypedArrayConstructor, TypedArray);
            TypedArrayConstructorPrototype = TypedArrayConstructor.prototype = create(
            TypedArrayPrototype);
          } else if (TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS) {
            TypedArrayConstructor = wrapper(function(dummy, data, typedArrayOffset, $length) {
              anInstance(dummy, TypedArrayConstructor, CONSTRUCTOR_NAME);
              return inheritIfRequired(function() {
                if (!isObject2(data))
                  return new NativeTypedArrayConstructor(toIndex(data));
                if (isArrayBuffer(data))
                  return $length !== void 0 ? new NativeTypedArrayConstructor(data,
                  toOffset(typedArrayOffset, BYTES), $length) : typedArrayOffset !==
                  void 0 ? new NativeTypedArrayConstructor(data, toOffset(typedArrayOffset,
                  BYTES)) : new NativeTypedArrayConstructor(data);
                if (isTypedArray(data))
                  return fromList(TypedArrayConstructor, data);
                return typedArrayFrom.call(TypedArrayConstructor, data);
              }(), dummy, TypedArrayConstructor);
            });
            if (setPrototypeOf)
              setPrototypeOf(TypedArrayConstructor, TypedArray);
            forEach(getOwnPropertyNames(NativeTypedArrayConstructor), function(key) {
              if (!(key in TypedArrayConstructor)) {
                createNonEnumerableProperty(TypedArrayConstructor, key, NativeTypedArrayConstructor[key]);
              }
            });
            TypedArrayConstructor.prototype = TypedArrayConstructorPrototype;
          }
          if (TypedArrayConstructorPrototype.constructor !== TypedArrayConstructor) {
            createNonEnumerableProperty(TypedArrayConstructorPrototype, "constru\
ctor", TypedArrayConstructor);
          }
          if (TYPED_ARRAY_TAG) {
            createNonEnumerableProperty(TypedArrayConstructorPrototype, TYPED_ARRAY_TAG,
            CONSTRUCTOR_NAME);
          }
          exported[CONSTRUCTOR_NAME] = TypedArrayConstructor;
          $({
            global: true,
            forced: TypedArrayConstructor != NativeTypedArrayConstructor,
            sham: !NATIVE_ARRAY_BUFFER_VIEWS
          }, exported);
          if (!(BYTES_PER_ELEMENT in TypedArrayConstructor)) {
            createNonEnumerableProperty(TypedArrayConstructor, BYTES_PER_ELEMENT,
            BYTES);
          }
          if (!(BYTES_PER_ELEMENT in TypedArrayConstructorPrototype)) {
            createNonEnumerableProperty(TypedArrayConstructorPrototype, BYTES_PER_ELEMENT,
            BYTES);
          }
          setSpecies(CONSTRUCTOR_NAME);
        };
      } else
        module2.exports = function() {
        };
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.float32-array.js
  var require_es_typed_array_float32_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.float32-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Float32", function(init) {
        return function Float32Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.float64-array.js
  var require_es_typed_array_float64_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.float64-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Float64", function(init) {
        return function Float64Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.int8-array.js
  var require_es_typed_array_int8_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.int8-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Int8", function(init) {
        return function Int8Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.int16-array.js
  var require_es_typed_array_int16_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.int16-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Int16", function(init) {
        return function Int16Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.int32-array.js
  var require_es_typed_array_int32_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.int32-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Int32", function(init) {
        return function Int32Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.uint8-array.js
  var require_es_typed_array_uint8_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.uint8-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Uint8", function(init) {
        return function Uint8Array2(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.uint8-clamped-array.js
  var require_es_typed_array_uint8_clamped_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.uint8-clamped-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Uint8", function(init) {
        return function Uint8ClampedArray(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      }, true);
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.uint16-array.js
  var require_es_typed_array_uint16_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.uint16-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Uint16", function(init) {
        return function Uint16Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.uint32-array.js
  var require_es_typed_array_uint32_array = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.uint32-array.js"() {
      var createTypedArrayConstructor = require_typed_array_constructor();
      createTypedArrayConstructor("Uint32", function(init) {
        return function Uint32Array(data, byteOffset, length) {
          return init(this, data, byteOffset, length);
        };
      });
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.from.js
  var require_es_typed_array_from = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.from.js"() {
      "use strict";
      var TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS = require_typed_array_constructors_require_wrappers();
      var exportTypedArrayStaticMethod = require_array_buffer_view_core().exportTypedArrayStaticMethod;
      var typedArrayFrom = require_typed_array_from();
      exportTypedArrayStaticMethod("from", typedArrayFrom, TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS);
    }
  });

  // ../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.typed-array.of.js
  var require_es_typed_array_of = __commonJS({
    "../../node_modules/.pnpm/core-js@3.6.4/node_modules/core-js/modules/es.type\
d-array.of.js"() {
      "use strict";
      var ArrayBufferViewCore = require_array_buffer_view_core();
      var TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS = require_typed_array_constructors_require_wrappers();
      var aTypedArrayConstructor = ArrayBufferViewCore.aTypedArrayConstructor;
      var exportTypedArrayStaticMethod = ArrayBufferViewCore.exportTypedArrayStaticMethod;
      exportTypedArrayStaticMethod("of", function of() {
        var index = 0;
        var length = arguments.length;
        var result = new (aTypedArrayConstructor(this))(length);
        while (length > index)
          result[index] = arguments[index++];
        return result;
      }, TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS);
    }
  });

  // ../lynx-promise/src/core.js
  var require_core = __commonJS({
    "../lynx-promise/src/core.js"(exports, module2) {
      "use strict";
      function noop2() {
      }
      var LAST_ERROR = null;
      var IS_ERROR = {};
      function getThen(obj) {
        try {
          return obj.then;
        } catch (ex) {
          LAST_ERROR = ex;
          return IS_ERROR;
        }
      }
      function tryCallOne(fn, a) {
        try {
          return fn(a);
        } catch (ex) {
          LAST_ERROR = ex;
          return IS_ERROR;
        }
      }
      function tryCallTwo(fn, a, b) {
        try {
          fn(a, b);
        } catch (ex) {
          LAST_ERROR = ex;
          return IS_ERROR;
        }
      }
      function trimStack(stack) {
        if (!stack) {
          return "";
        }
        const index = stack.indexOf("\n");
        if (index === -1) {
          return stack;
        }
        return stack.substring(index + 1);
      }
      module2.exports = (opt) => {
        var nextTick = opt.nextTick;
        function Promise2(fn) {
          Object.defineProperty(this, "__createStack", {
            value: trimStack(new Error("Promise creation stack").stack),
            enumerable: false,
            writable: true,
            configurable: true
          });
          if (typeof this !== "object") {
            throw new TypeError("Promises must be constructed via new");
          }
          if (typeof fn !== "function") {
            throw new TypeError("Promise constructor's argument is not a functio\
n");
          }
          this._deferredState = 0;
          this._state = 0;
          this._value = null;
          this._deferreds = null;
          if (fn === noop2)
            return;
          doResolve(fn, this);
        }
        Promise2._onHandle = null;
        Promise2._onReject = null;
        Promise2._noop = noop2;
        Promise2.prototype.then = function(onFulfilled, onRejected) {
          if (this.constructor !== Promise2) {
            return safeThen(this, onFulfilled, onRejected);
          }
          var res = new Promise2(noop2);
          handle(this, new Handler(onFulfilled, onRejected, res));
          return res;
        };
        function safeThen(self2, onFulfilled, onRejected) {
          return new self2.constructor(function(resolve2, reject2) {
            var res = new Promise2(noop2);
            res.then(resolve2, reject2);
            handle(self2, new Handler(onFulfilled, onRejected, res));
          });
        }
        function handle(self2, deferred) {
          while (self2._state === 3) {
            self2 = self2._value;
          }
          if (Promise2._onHandle) {
            Promise2._onHandle(self2);
          }
          if (self2._state === 0) {
            if (self2._deferredState === 0) {
              self2._deferredState = 1;
              self2._deferreds = deferred;
              return;
            }
            if (self2._deferredState === 1) {
              self2._deferredState = 2;
              self2._deferreds = [self2._deferreds, deferred];
              return;
            }
            self2._deferreds.push(deferred);
            return;
          }
          handleResolved(self2, deferred);
        }
        function handleResolved(self2, deferred) {
          nextTick(function() {
            var cb = self2._state === 1 ? deferred.onFulfilled : deferred.onRejected;
            if (cb === null) {
              if (self2._state === 1) {
                resolve(deferred.promise, self2._value);
              } else {
                reject(deferred.promise, self2._value);
              }
              return;
            }
            var ret = tryCallOne(cb, self2._value);
            if (ret === IS_ERROR) {
              reject(deferred.promise, LAST_ERROR);
            } else {
              resolve(deferred.promise, ret);
            }
          });
        }
        function resolve(self2, newValue) {
          if (newValue === self2) {
            return reject(self2, new TypeError("A promise cannot be resolved wit\
h itself."));
          }
          if (newValue && (typeof newValue === "object" || typeof newValue === "\
function")) {
            var then = getThen(newValue);
            if (then === IS_ERROR) {
              return reject(self2, LAST_ERROR);
            }
            if (then === self2.then && newValue instanceof Promise2) {
              self2._state = 3;
              self2._value = newValue;
              finale(self2);
              return;
            } else if (typeof then === "function") {
              doResolve(then.bind(newValue), self2);
              return;
            }
          }
          self2._state = 1;
          self2._value = newValue;
          finale(self2);
        }
        function reject(self2, newValue) {
          self2._state = 2;
          self2._value = newValue;
          if (Promise2._onReject) {
            Promise2._onReject(self2, newValue);
          }
          finale(self2);
        }
        function finale(self2) {
          if (self2._deferredState === 1) {
            handle(self2, self2._deferreds);
            self2._deferreds = null;
          }
          if (self2._deferredState === 2) {
            for (var i = 0; i < self2._deferreds.length; i++) {
              handle(self2, self2._deferreds[i]);
            }
            self2._deferreds = null;
          }
        }
        function Handler(onFulfilled, onRejected, promise) {
          this.onFulfilled = typeof onFulfilled === "function" ? onFulfilled : null;
          this.onRejected = typeof onRejected === "function" ? onRejected : null;
          this.promise = promise;
        }
        function doResolve(fn, promise) {
          var done = false;
          var res = tryCallTwo(
            fn,
            function(value) {
              if (done)
                return;
              done = true;
              resolve(promise, value);
            },
            function(reason) {
              if (done)
                return;
              done = true;
              reject(promise, reason);
            }
          );
          if (!done && res === IS_ERROR) {
            done = true;
            reject(promise, LAST_ERROR);
          }
        }
        return Promise2;
      };
    }
  });

  // ../lynx-promise/src/es6-extensions.js
  var require_es6_extensions = __commonJS({
    "../lynx-promise/src/es6-extensions.js"(exports, module2) {
      "use strict";
      module2.exports = (Promise2) => {
        var TRUE = valuePromise(true);
        var FALSE = valuePromise(false);
        var NULL = valuePromise(null);
        var UNDEFINED = valuePromise(void 0);
        var ZERO = valuePromise(0);
        var EMPTYSTRING = valuePromise("");
        function valuePromise(value) {
          var p = new Promise2(Promise2._noop);
          p._state = 1;
          p._value = value;
          return p;
        }
        Promise2.resolve = function(value) {
          if (value instanceof Promise2)
            return value;
          if (value === null)
            return NULL;
          if (value === void 0)
            return UNDEFINED;
          if (value === true)
            return TRUE;
          if (value === false)
            return FALSE;
          if (value === 0)
            return ZERO;
          if (value === "")
            return EMPTYSTRING;
          if (typeof value === "object" || typeof value === "function") {
            try {
              var then = value.then;
              if (typeof then === "function") {
                return new Promise2(then.bind(value));
              }
            } catch (ex) {
              return new Promise2(function(resolve, reject) {
                reject(ex);
              });
            }
          }
          return valuePromise(value);
        };
        var iterableToArray = function(iterable) {
          if (typeof Array.from === "function") {
            iterableToArray = Array.from;
            return Array.from(iterable);
          }
          iterableToArray = function(x) {
            return Array.prototype.slice.call(x);
          };
          return Array.prototype.slice.call(iterable);
        };
        Promise2.all = function(arr) {
          var args = iterableToArray(arr);
          return new Promise2(function(resolve, reject) {
            if (args.length === 0)
              return resolve([]);
            var remaining = args.length;
            function res(i2, val) {
              if (val && (typeof val === "object" || typeof val === "function")) {
                if (val instanceof Promise2 && val.then === Promise2.prototype.then) {
                  while (val._state === 3) {
                    val = val._value;
                  }
                  if (val._state === 1)
                    return res(i2, val._value);
                  if (val._state === 2)
                    reject(val._value);
                  val.then(function(val2) {
                    res(i2, val2);
                  }, reject);
                  return;
                } else {
                  var then = val.then;
                  if (typeof then === "function") {
                    var p = new Promise2(then.bind(val));
                    p.then(function(val2) {
                      res(i2, val2);
                    }, reject);
                    return;
                  }
                }
              }
              args[i2] = val;
              if (--remaining === 0) {
                resolve(args);
              }
            }
            for (var i = 0; i < args.length; i++) {
              res(i, args[i]);
            }
          });
        };
        Promise2.allSettled = function(arr) {
          return new Promise2(function(resolve) {
            var args = iterableToArray(arr);
            if (args.length === 0)
              return resolve([]);
            var remaining = args.length;
            function settle(i2, status, valueOrReason) {
              args[i2] = status === "fulfilled" ? { status, value: valueOrReason } :
              { status, reason: valueOrReason };
              if (--remaining === 0) {
                resolve(args);
              }
            }
            function res(i2, value) {
              Promise2.resolve(value).then(
                function(val) {
                  settle(i2, "fulfilled", val);
                },
                function(reason) {
                  settle(i2, "rejected", reason);
                }
              );
            }
            for (var i = 0; i < args.length; i++) {
              res(i, args[i]);
            }
          });
        };
        Promise2.reject = function(value) {
          return new Promise2(function(resolve, reject) {
            reject(value);
          });
        };
        Promise2.race = function(values) {
          return new Promise2(function(resolve, reject) {
            iterableToArray(values).forEach(function(value) {
              Promise2.resolve(value).then(resolve, reject);
            });
          });
        };
        Promise2.prototype["catch"] = function(onRejected) {
          return this.then(null, onRejected);
        };
        Promise2.prototype.done = function(onFulfilled, onRejected) {
          var self2 = arguments.length ? this.then.apply(this, arguments) : this;
          self2.then(null, function(err) {
            setTimeout(function() {
              throw err;
            }, 0);
          });
        };
        Promise2.prototype.finally = function(f) {
          return this.then(
            function(value) {
              return Promise2.resolve(f()).then(function() {
                return value;
              });
            },
            function(err) {
              return Promise2.resolve(f()).then(function() {
                throw err;
              });
            }
          );
        };
        return Promise2;
      };
    }
  });

  // ../lynx-promise/src/rejection-tracking.js
  var require_rejection_tracking = __commonJS({
    "../lynx-promise/src/rejection-tracking.js"(exports, module2) {
      "use strict";
      module2.exports = (Promise2, setTimeout2, clearTimeout) => {
        var DEFAULT_WHITELIST = [ReferenceError, TypeError, RangeError];
        var enabled = false;
        function disable() {
          enabled = false;
          Promise2._onHandle = null;
          Promise2._onReject = null;
        }
        function enable(options) {
          options = options || {};
          if (enabled)
            disable();
          enabled = true;
          var id = 0;
          var displayId = 0;
          var rejections = {};
          Promise2._onHandle = function(promise) {
            if (promise._state === 2 && // IS REJECTED
            rejections[promise._rejectionId]) {
              if (rejections[promise._rejectionId].logged) {
                onHandled(promise._rejectionId);
              } else {
                clearTimeout && clearTimeout(rejections[promise._rejectionId].timeout);
              }
              delete rejections[promise._rejectionId];
            }
          };
          Promise2._onReject = function(promise, err) {
            if (promise._deferredState === 0) {
              promise._rejectionId = id++;
              rejections[promise._rejectionId] = {
                displayId: null,
                error: err,
                timeout: setTimeout2(
                  onUnhandled.bind(null, promise),
                  0
                ),
                logged: false
              };
            }
          };
          function onUnhandled(promise) {
            const id2 = promise._rejectionId;
            if (options.allRejections || matchWhitelist(rejections[id2].error, options.
            whitelist || DEFAULT_WHITELIST)) {
              rejections[id2].displayId = displayId++;
              if (options.onUnhandled) {
                rejections[id2].logged = true;
                if (rejections[id2].error && !(rejections[id2].error instanceof Error)) {
                  const error = new Error(JSON.stringify(rejections[id2].error));
                  error.stack = promise.__createStack;
                  rejections[id2].error = error;
                }
                options.onUnhandled(rejections[id2].displayId, rejections[id2].error);
              } else {
                rejections[id2].logged = true;
                logError(rejections[id2].displayId, rejections[id2].error);
              }
            }
          }
          function onHandled(id2) {
            if (rejections[id2].logged) {
              if (options.onHandled) {
                options.onHandled(rejections[id2].displayId, rejections[id2].error);
              } else if (!rejections[id2].onUnhandled) {
                console.warn("Promise Rejection Handled (id: " + rejections[id2].
                displayId + "):");
                console.warn(
                  '  This means you can ignore any previous messages of the form\
 "Possible Unhandled Promise Rejection" with id ' + rejections[id2].displayId + "\
."
                );
              }
            }
          }
          return Promise2;
        }
        function logError(id, error) {
          console.warn("Possible Unhandled Promise Rejection (id: " + id + "):");
          var errStr = (error && (error.stack || error)) + "";
          errStr.split("\n").forEach(function(line) {
            console.warn("  " + line);
          });
        }
        function matchWhitelist(error, list) {
          return list.some(function(cls) {
            return error instanceof cls;
          });
        }
        return {
          enable,
          disable
        };
      };
    }
  });

  // ../lynx-promise/src/index.js
  var require_src = __commonJS({
    "../lynx-promise/src/index.js"(exports, module2) {
      "use strict";
      var promiseFactor = require_core();
      var es6 = require_es6_extensions();
      var rejectionHandle = require_rejection_tracking();
      var gg = new Function("return this")();
      gg.getPromise = module2.exports.getPromise = (opt) => {
        var setTimeout2 = opt.setTimeout;
        var onUnhandled = opt.onUnhandled;
        var clearTimeout = opt.clearTimeout;
        var nextTick = opt.nextTick || ((fn) => {
          setTimeout2(fn, 0);
        });
        var Promise2 = promiseFactor({ nextTick });
        Promise2 = es6(Promise2);
        Promise2 = rejectionHandle(Promise2, setTimeout2, clearTimeout).enable({
          allRejections: true,
          onUnhandled
        });
        return Promise2;
      };
    }
  });

  // ../../node_modules/.pnpm/regenerator-runtime@0.13.7/node_modules/regenerator-runtime/runtime.js
  var require_runtime = __commonJS({
    "../../node_modules/.pnpm/regenerator-runtime@0.13.7/node_modules/regenerato\
r-runtime/runtime.js"(exports, module2) {
      var runtime = function(exports2) {
        "use strict";
        var Op = Object.prototype;
        var hasOwn = Op.hasOwnProperty;
        var undefined2;
        var $Symbol = typeof Symbol === "function" ? Symbol : {};
        var iteratorSymbol = $Symbol.iterator || "@@iterator";
        var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
        var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";
        function define(obj, key, value) {
          Object.defineProperty(obj, key, {
            value,
            enumerable: true,
            configurable: true,
            writable: true
          });
          return obj[key];
        }
        try {
          define({}, "");
        } catch (err) {
          define = function(obj, key, value) {
            return obj[key] = value;
          };
        }
        function wrap(innerFn, outerFn, self2, tryLocsList) {
          var protoGenerator = outerFn && outerFn.prototype instanceof Generator ?
          outerFn : Generator;
          var generator = Object.create(protoGenerator.prototype);
          var context = new Context(tryLocsList || []);
          generator._invoke = makeInvokeMethod(innerFn, self2, context);
          return generator;
        }
        exports2.wrap = wrap;
        function tryCatch(fn, obj, arg) {
          try {
            return { type: "normal", arg: fn.call(obj, arg) };
          } catch (err) {
            return { type: "throw", arg: err };
          }
        }
        var GenStateSuspendedStart = "suspendedStart";
        var GenStateSuspendedYield = "suspendedYield";
        var GenStateExecuting = "executing";
        var GenStateCompleted = "completed";
        var ContinueSentinel = {};
        function Generator() {
        }
        function GeneratorFunction() {
        }
        function GeneratorFunctionPrototype() {
        }
        var IteratorPrototype = {};
        IteratorPrototype[iteratorSymbol] = function() {
          return this;
        };
        var getProto = Object.getPrototypeOf;
        var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
        if (NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.
        call(NativeIteratorPrototype, iteratorSymbol)) {
          IteratorPrototype = NativeIteratorPrototype;
        }
        var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.
        create(IteratorPrototype);
        GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
        GeneratorFunctionPrototype.constructor = GeneratorFunction;
        GeneratorFunction.displayName = define(
          GeneratorFunctionPrototype,
          toStringTagSymbol,
          "GeneratorFunction"
        );
        function defineIteratorMethods(prototype) {
          ["next", "throw", "return"].forEach(function(method) {
            define(prototype, method, function(arg) {
              return this._invoke(method, arg);
            });
          });
        }
        exports2.isGeneratorFunction = function(genFun) {
          var ctor = typeof genFun === "function" && genFun.constructor;
          return ctor ? ctor === GeneratorFunction || // For the native GeneratorFunction constructor, the best we can
          // do is to check its .name property.
          (ctor.displayName || ctor.name) === "GeneratorFunction" : false;
        };
        exports2.mark = function(genFun) {
          if (Object.setPrototypeOf) {
            Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
          } else {
            genFun.__proto__ = GeneratorFunctionPrototype;
            define(genFun, toStringTagSymbol, "GeneratorFunction");
          }
          genFun.prototype = Object.create(Gp);
          return genFun;
        };
        exports2.awrap = function(arg) {
          return { __await: arg };
        };
        function AsyncIterator(generator, PromiseImpl) {
          function invoke(method, arg, resolve, reject) {
            var record = tryCatch(generator[method], generator, arg);
            if (record.type === "throw") {
              reject(record.arg);
            } else {
              var result = record.arg;
              var value = result.value;
              if (value && typeof value === "object" && hasOwn.call(value, "__aw\
ait")) {
                return PromiseImpl.resolve(value.__await).then(function(value2) {
                  invoke("next", value2, resolve, reject);
                }, function(err) {
                  invoke("throw", err, resolve, reject);
                });
              }
              return PromiseImpl.resolve(value).then(function(unwrapped) {
                result.value = unwrapped;
                resolve(result);
              }, function(error) {
                return invoke("throw", error, resolve, reject);
              });
            }
          }
          var previousPromise;
          function enqueue(method, arg) {
            function callInvokeWithMethodAndArg() {
              return new PromiseImpl(function(resolve, reject) {
                invoke(method, arg, resolve, reject);
              });
            }
            return previousPromise = // If enqueue has been called before, then we want to wait until
            // all previous Promises have been resolved before calling invoke,
            // so that results are always delivered in the correct order. If
            // enqueue has not been called before, then it is important to
            // call invoke immediately, without waiting on a callback to fire,
            // so that the async generator function has the opportunity to do
            // any necessary setup in a predictable way. This predictability
            // is why the Promise constructor synchronously invokes its
            // executor callback, and why async functions synchronously
            // execute code before the first await. Since we implement simple
            // async functions in terms of async generators, it is especially
            // important to get this right, even though it requires care.
            previousPromise ? previousPromise.then(
              callInvokeWithMethodAndArg,
              // Avoid propagating failures to Promises returned by later
              // invocations of the iterator.
              callInvokeWithMethodAndArg
            ) : callInvokeWithMethodAndArg();
          }
          this._invoke = enqueue;
        }
        defineIteratorMethods(AsyncIterator.prototype);
        AsyncIterator.prototype[asyncIteratorSymbol] = function() {
          return this;
        };
        exports2.AsyncIterator = AsyncIterator;
        exports2.async = function(innerFn, outerFn, self2, tryLocsList, PromiseImpl) {
          if (PromiseImpl === void 0)
            PromiseImpl = Promise;
          var iter = new AsyncIterator(
            wrap(innerFn, outerFn, self2, tryLocsList),
            PromiseImpl
          );
          return exports2.isGeneratorFunction(outerFn) ? iter : iter.next().then(
          function(result) {
            return result.done ? result.value : iter.next();
          });
        };
        function makeInvokeMethod(innerFn, self2, context) {
          var state = GenStateSuspendedStart;
          return function invoke(method, arg) {
            if (state === GenStateExecuting) {
              throw new Error("Generator is already running");
            }
            if (state === GenStateCompleted) {
              if (method === "throw") {
                throw arg;
              }
              return doneResult();
            }
            context.method = method;
            context.arg = arg;
            while (true) {
              var delegate = context.delegate;
              if (delegate) {
                var delegateResult = maybeInvokeDelegate(delegate, context);
                if (delegateResult) {
                  if (delegateResult === ContinueSentinel)
                    continue;
                  return delegateResult;
                }
              }
              if (context.method === "next") {
                context.sent = context._sent = context.arg;
              } else if (context.method === "throw") {
                if (state === GenStateSuspendedStart) {
                  state = GenStateCompleted;
                  throw context.arg;
                }
                context.dispatchException(context.arg);
              } else if (context.method === "return") {
                context.abrupt("return", context.arg);
              }
              state = GenStateExecuting;
              var record = tryCatch(innerFn, self2, context);
              if (record.type === "normal") {
                state = context.done ? GenStateCompleted : GenStateSuspendedYield;
                if (record.arg === ContinueSentinel) {
                  continue;
                }
                return {
                  value: record.arg,
                  done: context.done
                };
              } else if (record.type === "throw") {
                state = GenStateCompleted;
                context.method = "throw";
                context.arg = record.arg;
              }
            }
          };
        }
        function maybeInvokeDelegate(delegate, context) {
          var method = delegate.iterator[context.method];
          if (method === undefined2) {
            context.delegate = null;
            if (context.method === "throw") {
              if (delegate.iterator["return"]) {
                context.method = "return";
                context.arg = undefined2;
                maybeInvokeDelegate(delegate, context);
                if (context.method === "throw") {
                  return ContinueSentinel;
                }
              }
              context.method = "throw";
              context.arg = new TypeError(
                "The iterator does not provide a 'throw' method"
              );
            }
            return ContinueSentinel;
          }
          var record = tryCatch(method, delegate.iterator, context.arg);
          if (record.type === "throw") {
            context.method = "throw";
            context.arg = record.arg;
            context.delegate = null;
            return ContinueSentinel;
          }
          var info = record.arg;
          if (!info) {
            context.method = "throw";
            context.arg = new TypeError("iterator result is not an object");
            context.delegate = null;
            return ContinueSentinel;
          }
          if (info.done) {
            context[delegate.resultName] = info.value;
            context.next = delegate.nextLoc;
            if (context.method !== "return") {
              context.method = "next";
              context.arg = undefined2;
            }
          } else {
            return info;
          }
          context.delegate = null;
          return ContinueSentinel;
        }
        defineIteratorMethods(Gp);
        define(Gp, toStringTagSymbol, "Generator");
        Gp[iteratorSymbol] = function() {
          return this;
        };
        Gp.toString = function() {
          return "[object Generator]";
        };
        function pushTryEntry(locs) {
          var entry = { tryLoc: locs[0] };
          if (1 in locs) {
            entry.catchLoc = locs[1];
          }
          if (2 in locs) {
            entry.finallyLoc = locs[2];
            entry.afterLoc = locs[3];
          }
          this.tryEntries.push(entry);
        }
        function resetTryEntry(entry) {
          var record = entry.completion || {};
          record.type = "normal";
          delete record.arg;
          entry.completion = record;
        }
        function Context(tryLocsList) {
          this.tryEntries = [{ tryLoc: "root" }];
          tryLocsList.forEach(pushTryEntry, this);
          this.reset(true);
        }
        exports2.keys = function(object) {
          var keys = [];
          for (var key in object) {
            keys.push(key);
          }
          keys.reverse();
          return function next() {
            while (keys.length) {
              var key2 = keys.pop();
              if (key2 in object) {
                next.value = key2;
                next.done = false;
                return next;
              }
            }
            next.done = true;
            return next;
          };
        };
        function values(iterable) {
          if (iterable) {
            var iteratorMethod = iterable[iteratorSymbol];
            if (iteratorMethod) {
              return iteratorMethod.call(iterable);
            }
            if (typeof iterable.next === "function") {
              return iterable;
            }
            if (!isNaN(iterable.length)) {
              var i = -1, next = function next2() {
                while (++i < iterable.length) {
                  if (hasOwn.call(iterable, i)) {
                    next2.value = iterable[i];
                    next2.done = false;
                    return next2;
                  }
                }
                next2.value = undefined2;
                next2.done = true;
                return next2;
              };
              return next.next = next;
            }
          }
          return { next: doneResult };
        }
        exports2.values = values;
        function doneResult() {
          return { value: undefined2, done: true };
        }
        Context.prototype = {
          constructor: Context,
          reset: function(skipTempReset) {
            this.prev = 0;
            this.next = 0;
            this.sent = this._sent = undefined2;
            this.done = false;
            this.delegate = null;
            this.method = "next";
            this.arg = undefined2;
            this.tryEntries.forEach(resetTryEntry);
            if (!skipTempReset) {
              for (var name in this) {
                if (name.charAt(0) === "t" && hasOwn.call(this, name) && !isNaN(
                +name.slice(1))) {
                  this[name] = undefined2;
                }
              }
            }
          },
          stop: function() {
            this.done = true;
            var rootEntry = this.tryEntries[0];
            var rootRecord = rootEntry.completion;
            if (rootRecord.type === "throw") {
              throw rootRecord.arg;
            }
            return this.rval;
          },
          dispatchException: function(exception) {
            if (this.done) {
              throw exception;
            }
            var context = this;
            function handle(loc, caught) {
              record.type = "throw";
              record.arg = exception;
              context.next = loc;
              if (caught) {
                context.method = "next";
                context.arg = undefined2;
              }
              return !!caught;
            }
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              var record = entry.completion;
              if (entry.tryLoc === "root") {
                return handle("end");
              }
              if (entry.tryLoc <= this.prev) {
                var hasCatch = hasOwn.call(entry, "catchLoc");
                var hasFinally = hasOwn.call(entry, "finallyLoc");
                if (hasCatch && hasFinally) {
                  if (this.prev < entry.catchLoc) {
                    return handle(entry.catchLoc, true);
                  } else if (this.prev < entry.finallyLoc) {
                    return handle(entry.finallyLoc);
                  }
                } else if (hasCatch) {
                  if (this.prev < entry.catchLoc) {
                    return handle(entry.catchLoc, true);
                  }
                } else if (hasFinally) {
                  if (this.prev < entry.finallyLoc) {
                    return handle(entry.finallyLoc);
                  }
                } else {
                  throw new Error("try statement without catch or finally");
                }
              }
            }
          },
          abrupt: function(type, arg) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") &&
              this.prev < entry.finallyLoc) {
                var finallyEntry = entry;
                break;
              }
            }
            if (finallyEntry && (type === "break" || type === "continue") && finallyEntry.
            tryLoc <= arg && arg <= finallyEntry.finallyLoc) {
              finallyEntry = null;
            }
            var record = finallyEntry ? finallyEntry.completion : {};
            record.type = type;
            record.arg = arg;
            if (finallyEntry) {
              this.method = "next";
              this.next = finallyEntry.finallyLoc;
              return ContinueSentinel;
            }
            return this.complete(record);
          },
          complete: function(record, afterLoc) {
            if (record.type === "throw") {
              throw record.arg;
            }
            if (record.type === "break" || record.type === "continue") {
              this.next = record.arg;
            } else if (record.type === "return") {
              this.rval = this.arg = record.arg;
              this.method = "return";
              this.next = "end";
            } else if (record.type === "normal" && afterLoc) {
              this.next = afterLoc;
            }
            return ContinueSentinel;
          },
          finish: function(finallyLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.finallyLoc === finallyLoc) {
                this.complete(entry.completion, entry.afterLoc);
                resetTryEntry(entry);
                return ContinueSentinel;
              }
            }
          },
          "catch": function(tryLoc) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var entry = this.tryEntries[i];
              if (entry.tryLoc === tryLoc) {
                var record = entry.completion;
                if (record.type === "throw") {
                  var thrown = record.arg;
                  resetTryEntry(entry);
                }
                return thrown;
              }
            }
            throw new Error("illegal catch attempt");
          },
          delegateYield: function(iterable, resultName, nextLoc) {
            this.delegate = {
              iterator: values(iterable),
              resultName,
              nextLoc
            };
            if (this.method === "next") {
              this.arg = undefined2;
            }
            return ContinueSentinel;
          }
        };
        return exports2;
      }(
        // If this script is executing as a CommonJS module, use module.exports
        // as the regeneratorRuntime namespace. Otherwise create a new empty
        // object. Either way, the resulting object will be used to initialize
        // the regeneratorRuntime variable at the top of this file.
        typeof module2 === "object" ? module2.exports : {}
      );
      try {
        regeneratorRuntime = runtime;
      } catch (accidentalStrictMode) {
        Function("r", "regeneratorRuntime = r")(runtime);
      }
    }
  });

  // ../lynx-polyfill/src/index.js
  require_es_symbol_description();
  require_es_symbol_async_iterator();
  require_es_symbol_match_all();
  require_es_array_flat();
  require_es_array_flat_map();
  require_es_array_reverse();
  require_es_array_sort();
  require_es_array_unscopables_flat();
  require_es_array_unscopables_flat_map();
  require_es_array_buffer_constructor();
  require_es_array_buffer_slice();
  require_es_global_this();
  require_es_json_stringify();
  require_es_object_from_entries();
  require_es_string_match_all();
  require_es_string_replace();
  require_es_string_trim();
  require_es_string_trim_end();
  require_es_string_trim_start();
  require_es_typed_array_float32_array();
  require_es_typed_array_float64_array();
  require_es_typed_array_int8_array();
  require_es_typed_array_int16_array();
  require_es_typed_array_int32_array();
  require_es_typed_array_uint8_array();
  require_es_typed_array_uint8_clamped_array();
  require_es_typed_array_uint16_array();
  require_es_typed_array_uint32_array();
  require_es_typed_array_from();
  require_es_typed_array_of();

  // src/index.build.ts
  var import_ios_polyfill_promise = __toESM(require_src(), 1);
  var import_runtime8 = __toESM(require_runtime(), 1);

  // ../lynx-runtime-shared/dist/nativeGlobal.js
  var _global = function() {
    return this || (0, eval)("this");
  }();
  var nativeGlobal_default = _global;

  // ../lynx-runtime-shared/dist/utils.js
  function getDataType(data) {
    const type = typeof data;
    if (type !== "object")
      return type;
    if (Array.isArray(data))
      return "array";
    if (data == null)
      return "null";
    if (data instanceof Date)
      return "date";
    if (data instanceof RegExp)
      return "regExp";
    return "object";
  }
  function isString(val) {
    return typeof val === "string";
  }
  function isObject(val) {
    return getDataType(val) === "object";
  }
  function isFunction(obj) {
    const dataType = getDataType(obj);
    return dataType === "function";
  }
  function isError(o) {
    switch (Object.prototype.toString.call(o)) {
      case "[object Error]":
        return true;
      case "[object Exception]":
        return true;
      case "[object DOMException]":
        return true;
      default:
        return isInstanceOf(o, Error);
    }
  }
  function isInstanceOf(o, base) {
    try {
      return o instanceof base;
    } catch (_e) {
      return false;
    }
  }
  function noop() {
  }

  // src/modules/report/errors.ts
  var BaseError = class extends Error {
    constructor(message, stack) {
      super(message);
      if (stack) {
        this.stack = stack;
      }
    }
  };
  var InternalError = class extends BaseError {
    constructor() {
      super(...arguments);
      this.kind = "INTERNAL_ERROR";
    }
  };
  var UserError = class extends BaseError {
    constructor() {
      super(...arguments);
      this.kind = "USER_ERROR";
    }
  };
  var UserRuntimeError = class extends UserError {
    constructor() {
      super(...arguments);
      this.name = "USER_RUNTIME_ERROR";
    }
  };
  var InternalRuntimeError = class extends InternalError {
    constructor() {
      super(...arguments);
      this.name = "INTERNAL_RUNTIME_ERROR";
    }
  };
  var InvokeError = class extends InternalError {
    constructor() {
      super(...arguments);
      this.name = "INVOKE_ERROR";
    }
  };

  // src/common/constants.ts
  var DEFAULT_ENTRY = "__Card__";
  var APP_SERVICE_NAME = "app-service.js";
  var SOURCE_MAP_RELEASE_ERROR_NAME = "LynxGetSourceMapReleaseError";
  var LYNX_CORE = {
    filename: "lynx_core",
    slot: "72403dd067af72ac121c198bc7d351f18df50dd3",
    release: "unknown_version"
  };

  // src/modules/sharedData/ShareDataSubject.ts
  var ShareDataSubject = class {
    constructor() {
      /**
       * @type {Observer[]} List of subscribers.
       *
       */
      this.observersFunc = [];
    }
    /**
     * The subscription management methods.
     */
    registerObserver(observer) {
      const isExist = this.observersFunc.includes(observer);
      if (isExist) {
        return nativeConsole.log("Subject: Observer has been attached already.");
      }
      this.observersFunc.push(observer);
    }
    removeObserver(observer) {
      const observerIndex = this.observersFunc.indexOf(observer);
      if (observerIndex === -1) {
        return nativeConsole.log("Subject: Nonexistent observer.");
      }
      this.observersFunc.splice(observerIndex, 1);
    }
    notifyDataChange(value) {
      this.observersFunc.forEach((toObserver) => {
        if (typeof toObserver === "function") {
          try {
            toObserver(value);
          } catch (error) {
            nativeConsole.log(
              "SharedData change and notifyDataChange error info:" + error
            );
          }
        }
      });
    }
  };

  // src/common/nativeGlobal.ts
  nativeGlobal_default.multiApps = {};
  nativeGlobal_default.currentAppId = "";
  nativeGlobal_default.globComponentRegistPath = "";
  nativeGlobal_default.sharedData = {};
  nativeGlobal_default.globDynamicComponentEntry = DEFAULT_ENTRY;
  nativeGlobal_default.shareDataSubject = new ShareDataSubject();
  nativeGlobal_default.TaroLynx = {};
  nativeGlobal_default.bundleSupportLoadScript = true;
  nativeGlobal_default.getNapiLoader = () => {
    return nativeGlobal_default.__lynxNapiLoader;
  };
  var { loadScript } = nativeGlobal_default;
  var nativeGlobal_default2 = nativeGlobal_default;

  // src/common/log.ts
  var isNativeConsoleHasALog;
  function alog(str) {
    if (true) {
      return;
    }
    if (isNativeConsoleHasALog === void 0) {
      isNativeConsoleHasALog = typeof nativeConsole.alog === "function";
    }
    if (isNativeConsoleHasALog) {
      nativeConsole.alog("[LynxJSSDK]" + str);
    }
  }

  // src/common/version.ts
  var numberRegExp = /\d+/;
  var Version = class _Version {
    // version: major.minor.revision.build
    constructor(version) {
      this.major = 0;
      this.minor = 0;
      this.revision = 0;
      this.build = 0;
      version = String(version);
      [
        this.major = 0,
        this.minor = 0,
        this.revision = 0,
        this.build = 0
      ] = version.split(".").map((v) => {
        const result = numberRegExp.exec(v);
        if (result && result.length > 0) {
          return +result[0];
        }
        return 0;
      });
    }
    /**
     * Greater Than
     * @param version the version to be compared
     * @returns this > version
     */
    gt(version) {
      if (typeof version === "string") {
        version = new _Version(version);
      }
      if (this.major > version.major) {
        return true;
      } else if (this.major < version.major) {
        return false;
      }
      if (this.minor > version.minor) {
        return true;
      } else if (this.minor < version.minor) {
        return false;
      }
      if (this.revision > version.revision) {
        return true;
      } else if (this.revision < version.revision) {
        return false;
      }
      if (this.build > version.build) {
        return true;
      } else if (this.build < version.build) {
        return false;
      }
      return false;
    }
    /**
     * EQual
     * @param version the version to be compared
     * @returns this == version
     */
    eq(version) {
      if (typeof version === "string") {
        version = new _Version(version);
      }
      return this.major === version.major && this.minor === version.minor && this.
      revision === version.revision && this.build === version.build;
    }
    /**
     * Less Than
     * @param version the version to be compared
     * @returns this < version
     */
    lt(version) {
      if (this.eq(version)) {
        return false;
      }
      return !this.gt(version);
    }
    /**
     * Greater Than or Equal
     * @param version the version to be compared
     * @returns this >= version
     */
    gte(version) {
      return this.eq(version) || this.gt(version);
    }
    /**
     * Less Than or Equal
     * @param version the version to be compared
     * @returns this <= version
     */
    lte(version) {
      return this.eq(version) || this.lt(version);
    }
  };
  var version2_4 = new Version("2.4");
  var version2_7 = new Version("2.7");
  var version2_9 = new Version("2.9");
  var version2_12 = new Version("2.12");
  var version2_14 = new Version("2.14");

  // src/modules/report/report-error.ts
  function reportError(error, nativeApp, options) {
    const { originError, errorCode, errorLevel, runType = LYNX_CORE } = options !=
    null ? options : {};
    nativeConsole.error("The following error occurred in the JSRuntime:");
    nativeConsole.error("".concat(error == null ? void 0 : error.message, "\n").
    concat(error == null ? void 0 : error.stack));
    error.cause = isObject(error.cause) ? JSON.stringify(error.cause) : error.cause;
    try {
      nativeApp.reportException(error, __spreadProps(__spreadValues({}, runType),
      {
        buildVersion: "unknown_version",
        versionCode: "unknown_version",
        errorCode,
        errorLevel
      }));
    } catch (error2) {
      nativeConsole.error("reportError err:\n", error2);
    }
  }
  function legacyReportError(error, nativeApp, runType = LYNX_CORE, originError, proxy) {
    return reportError(error, nativeApp, {
      runType,
      originError,
      __sourcemap__release__: proxy.__sourcemap__release__
    });
  }

  // src/modules/report/wrapper.ts
  function wrapUserFunction(desc, instance, callback, runType = LYNX_CORE) {
    if (!isFunction(callback))
      return noop;
    return wrapFunction("USER_ERROR", desc, callback, instance, runType);
  }
  function wrapFunction(errorKind = "INTERNAL_ERROR", desc, callback, instance, runType) {
    return function wrapFunctionInner(...args) {
      try {
        return callback.apply(this, args);
      } catch (error) {
        const message = "".concat(desc, " \n").concat(error.message);
        if (callback.name !== "onError" && typeof instance.onError === "function") {
          instance.onError(
            "Card ".concat(callback.name, " exec error:").concat(message, "\n").
            concat(error.stack),
            error
          );
        }
        const err = errorKind === "INTERNAL_ERROR" ? new InternalRuntimeError(message,
        error.stack) : new UserRuntimeError(message, error.stack);
        nativeConsole.log("wrapError-".concat(desc), err);
        reportError(err, instance._nativeApp, {
          runType,
          __sourcemap__release__: instance.__sourcemap__release__,
          getSourceMapRelease: instance.getSourceMapRelease
        });
      }
    };
  }
  function wrapInnerFunction(desc, instance, callback, runType = LYNX_CORE) {
    if (!isFunction(callback))
      return noop;
    return wrapFunction("INTERNAL_ERROR", desc, callback, instance, runType);
  }

  // src/modules/report/reporter.ts
  var Reporter = class {
    constructor(getApp, getNativeApp) {
      this.getApp = getApp;
      this.getNativeApp = getNativeApp;
      // /**
      //  * key url -> value sourcemap
      //  * support different sourcemap for external js
      //  */
      // sourcemaps: Record<string, string> = {};
      /**
       * Set sourcemap release with a newly thrown error
       * @param {Error} error
       * The error thrown from the file that wants to set sourcemap release.
       * The top frame of `error.stack` **must be** the filename.
       * The `error.name` **must be** `'LynxGetSourceMapReleaseError'`.
       * The `error.message` **must be** the sourcemap release.
       *
       * @example
       * (function () {
       *   try {
       *     throw new Error(sourcemapRelease);
       *   } catch (e) {
       *     e.name = 'LynxGetSourceMapReleaseError';
       *     tt.setSourceMapRelease(e);
       *   }
       * })()
       */
      this.setSourceMapRelease = (error) => {
        if (isError(error) && error.name === BaseApp.kGetSourceMapReleaseErrorName &&
        isString(error.message) && isString(error.stack)) {
          this.getNativeApp().__SetSourceMapRelease({
            name: error.name,
            message: error.message,
            stack: error.stack
          });
          return;
        }
        alog("setSourceMapRelease failed with error: ".concat(JSON.stringify(error)));
      };
      this.getSourceMapRelease = (url) => {
        let ret = this.getNativeApp().__GetSourceMapRelease(url);
        if (!ret) {
          ret = this.getNativeApp().__GetSourceMapRelease(
            BaseApp.kDefaultSourceMapURL
          );
        }
        return ret;
      };
      this.getApp = getApp;
      this.getNativeApp = getNativeApp;
    }
    rebind(getApp) {
      this.getApp = getApp;
    }
  };

  // src/modules/animation/animation.ts
  var _Animation = class _Animation {
    constructor(effect) {
      this.effect = effect;
      this.id = "__lynx-inner-js-animation-" + _Animation.count++;
    }
    cancel() {
      this.effect.target.cancelAnimate(this);
    }
    pause() {
      this.effect.target.pauseAnimate(this);
    }
    play() {
      this.effect.target.playAnimate(this);
    }
  };
  _Animation.count = 0;
  var Animation = _Animation;

  // src/modules/animation/effect.ts
  var KeyframeEffect = class {
    constructor(target, keyframes, options) {
      this.target = target;
      this.keyframes = keyframes;
      this.options = options;
    }
  };
  var KeyframeEffectV2 = class {
    constructor(keyframes, options) {
      this.keyframes = keyframes;
      this.options = options;
    }
  };

  // src/modules/animation/animationV2.ts
  var AnimationV2 = class {
    constructor(id, keyframes, options) {
      this.id = id;
      this.effect = new KeyframeEffectV2(keyframes, options);
    }
  };

  // src/modules/element/element.ts
  var Element = class {
    constructor(root, id, lynxProxy) {
      this._root = root;
      this._idSelector = "#" + id;
      this._lynx = lynxProxy;
      this._element = void 0;
    }
    ensureElement() {
      if (!this._element) {
        this._element = this._lynx.createElement(this._root, this._idSelector);
      }
    }
    // keyframes: see https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Keyframe_Formats
    //  Either an array of keyframe objects, or a keyframe object whose property are arrays of values to iterate over. See Keyframe Formats for more details.
    //
    // timingOptions: see https://developer.mozilla.org/en-US/docs/Web/API/Element/animate
    //  id Optional: A property unique to animate(): a DOMString with which to reference the animation.
    //  delay Optional: The number of milliseconds to delay the start of the animation. Defaults to 0.
    //  direction Optional: Whether the animation runs forwards (normal), backwards (reverse), switches direction after each iteration (alternate), or runs backwards and switches direction after each iteration (alternate-reverse). Defaults to "normal".
    //  duration Optional: The number of milliseconds each iteration of the animation takes to complete. Defaults to 0. Although this is technically optional, keep in mind that your animation will not run if this value is 0.
    //  easing Optional: The rate of the animation's change over time. Accepts the pre-defined values "linear", "ease", "ease-in", "ease-out", and "ease-in-out", or a custom "cubic-bezier" value like "cubic-bezier(0.42, 0, 0.58, 1)". Defaults to "linear".
    //  endDelay Optional: The number of milliseconds to delay after the end of an animation. This is primarily of use when sequencing animations based on the end time of another animation. Defaults to 0.
    //  fill Optional: Dictates whether the animation's effects should be reflected by the element(s) prior to playing ("backwards"), retained after the animation has completed playing ("forwards"), or both. Defaults to "none".
    //  iterationStart Optional: Describes at what point in the iteration the animation should start. 0.5 would indicate starting halfway through the first iteration for example, and with this value set, an animation with 2 iterations would end halfway through a third iteration. Defaults to 0.0.
    // iterations Optional: The number of times the animation should repeat. Defaults to 1, and can also take a value of Infinity to make it repeat for as long as the element exists.
    animate(keyframes, timingOptions) {
      this.ensureElement();
      let ani = new Animation(new KeyframeEffect(this, keyframes, timingOptions));
      this._element.animate(0, ani.id, keyframes, timingOptions);
      return ani;
    }
    playAnimate(ani) {
      this._element.animate(1, ani.id, void 0, void 0);
    }
    pauseAnimate(ani) {
      this._element.animate(2, ani.id, void 0, void 0);
    }
    cancelAnimate(ani) {
      this._element.animate(3, ani.id, void 0, void 0);
    }
    finishAnimate(ani) {
      this._element.animate(4, ani.id, void 0, void 0);
    }
    setProperty(propsObj, propsVal) {
      this.ensureElement();
      if (typeof propsObj === "string" && typeof propsVal === "string") {
        this._element.setProperty({
          [propsObj]: propsVal
        });
      } else if (typeof propsObj === "object") {
        this._element.setProperty(propsObj);
      } else {
        throw new Error(
          "setProperty's param must be string or object. While current type is ".
          concat(typeof propsObj, " and ").concat(typeof propsVal, ".")
        );
      }
    }
  };

  // src/modules/element/index.ts
  var element_default = Element;

  // src/modules/fetch/TextDecoder.ts
  var TextDecoder = class {
    constructor() {
    }
    decode(buffer) {
      if (buffer.byteLength === 0) {
        return "";
      }
      if (buffer instanceof DataView) {
        buffer = buffer.buffer.slice(
          buffer.byteOffset,
          buffer.byteOffset + buffer.byteLength
        );
      } else if (ArrayBuffer.isView(buffer)) {
        buffer = buffer.buffer;
      }
      return globalThis.TextCodecHelper.decode(buffer);
    }
    encodeInto() {
      throw TypeError("TextEncoder().encodeInto not supported");
    }
    get encoding() {
      return "utf-8";
    }
    get fatal() {
      return false;
    }
    get ignoreBOM() {
      return true;
    }
  };

  // src/modules/fetch/TextEncoder.ts
  var TextEncoder = class {
    constructor() {
    }
    encode(str) {
      return new Uint8Array(globalThis.TextCodecHelper.encode(str));
    }
    encodeInto() {
      throw TypeError("TextEncoder().encodeInto not supported");
    }
    get encoding() {
      return "utf-8";
    }
  };

  // src/modules/event/eventEmitter.ts
  var EventEmitter = class {
    constructor(callLynxSetModule) {
      this._internal_callLynxSetModule = callLynxSetModule;
      this._events = /* @__PURE__ */ new Map();
    }
    getEventsSize(eventType) {
      var _a3;
      return (_a3 = this._events.get(eventType)) == null ? void 0 : _a3.length;
    }
    setCallLynxSetModule(callLynxSetModule) {
      this._internal_callLynxSetModule = callLynxSetModule;
    }
    addListener(eventName, listener, context) {
      const event = this._events.get(eventName);
      if (eventName == "keyboardstatuschanged") {
        if (this._internal_callLynxSetModule) {
          this._internal_callLynxSetModule("switchKeyBoardDetect", [true]);
        }
      }
      if (event) {
        event.push({
          listener,
          context
        });
      } else {
        this._events.set(eventName, [
          {
            listener,
            context
          }
        ]);
      }
    }
    removeListener(eventName, listener) {
      if (typeof listener !== "function") {
        throw new Error("removeListener only takes instances of Function");
      }
      const events = this._events.get(eventName);
      let index = 0;
      if (Array.isArray(events)) {
        const flag = events.some((item) => {
          if (listener === item.listener) {
            return true;
          }
          index++;
        });
        flag && events.splice(index, 1);
      }
      if (eventName == "keyboardstatuschanged") {
        if (this._internal_callLynxSetModule) {
          this._internal_callLynxSetModule("switchKeyBoardDetect", [false]);
        }
      }
    }
    emit(eventName, data) {
      const events = this._events.get(eventName);
      if (Array.isArray(events)) {
        events.forEach((item) => {
          const { listener, context } = item;
          if (typeof listener === "function") {
            listener.apply(context || this, data);
          }
        });
      }
    }
    removeAllListeners(eventName) {
      if (typeof eventName === "string") {
        this._events.delete(eventName);
        return;
      }
      this._events = /* @__PURE__ */ new Map();
    }
    trigger(eventName, params2) {
      const events = this._events.get(eventName);
      if (Array.isArray(events)) {
        if (typeof params2 === "string") {
          params2 = JSON.parse(params2);
        }
        events.forEach((item) => {
          const { listener, context } = item;
          if (typeof listener === "function") {
            listener.call(context || this, params2);
          }
        });
      }
    }
    toggle(eventName, ...data) {
      this.emit(eventName, data);
    }
  };
  function createEventEmitter() {
    return new EventEmitter();
  }

  // src/modules/event/aop.ts
  var AopManager = class {
    constructor() {
      this._beforePublishEvent = new BeforePublishEvent();
    }
  };
  var BeforePublishEvent = class extends EventEmitter {
    add(eventName, callback, context) {
      super.addListener(eventName, callback, context);
      return this;
    }
    remove(eventName, callback) {
      super.removeListener(eventName, callback);
      return this;
    }
  };

  // src/modules/event/index.ts
  var event_default = EventEmitter;

  // src/modules/fetch/ReadableStream.ts
  var LynxReadableStream = class {
  };
  function resolvePromiseCtor(provider) {
    if (typeof provider === "function") {
      return provider;
    }
    return provider.getPromise();
  }
  function createReadableStreamClass(provider) {
    return class ReadableStream extends LynxReadableStream {
      constructor() {
        super();
        this.__Promise = resolvePromiseCtor(provider);
        this.__dataReceived = [];
        this.__done = false;
        this.__cancelled = false;
        this.__locked = false;
        this.__eventCenter = new event_default();
      }
      onData(data) {
        if (this.__cancelled) {
          return;
        }
        this.__dataReceived.push(data);
        this.__eventCenter.emit("waitSignal", null);
      }
      onEnd() {
        this.__done = true;
        this.__eventCenter.emit("waitSignal", null);
      }
      onError(error) {
        this.__error = new Error(error);
        this.__eventCenter.emit("waitSignal", null);
      }
      processRead(resolve, reject) {
        if (this.__error) {
          return reject(this.__error);
        }
        if (this.__cancelled || this.__done && this.__dataReceived.length == 0) {
          return resolve({ done: true, value: void 0 });
        }
        if (this.__dataReceived.length > 0) {
          const currData = this.__dataReceived.shift();
          return resolve({ done: false, value: currData });
        }
        const waitSignal = () => {
          this.__eventCenter.removeListener("waitSignal", waitSignal);
          this.processRead(resolve, reject);
        };
        this.__eventCenter.addListener("waitSignal", waitSignal, this);
      }
      __read() {
        return new this.__Promise((resolve, reject) => {
          this.processRead(resolve, reject);
        });
      }
      get locked() {
        return this.__locked;
      }
      cancel(reason) {
        this.__cancelled = true;
        this.__dataReceived = null;
        this.__eventCenter.emit("waitSignal", null);
        return this.__Promise.resolve(reason);
      }
      getReader() {
        if (this.__locked) {
          return null;
        }
        this.__locked = true;
        return new ReadableStreamDefaultReader(this);
      }
    };
  }
  var ReadableStreamDefaultReader = class {
    constructor(stream) {
      this.__stream = stream;
    }
    cancel(reason) {
      return this.__stream.cancel(reason);
    }
    read() {
      return this.__stream.__read();
    }
  };

  // src/modules/fetch/BodyMixin.ts
  var BodyMixin = class _BodyMixin {
    constructor() {
      this._arrayBuffer = new ArrayBuffer(0);
      this._bodyStream = null;
      this._bodyUsed = false;
      this._enableFetchAPIStandardStreaming = false;
    }
    safeUseBody(use) {
      if (this._bodyUsed) {
        return void 0;
      }
      const ret = use(this._arrayBuffer);
      this._bodyUsed = true;
      this._arrayBuffer = null;
      return ret;
    }
    cloneArrayBuffer(src) {
      return src.slice(0);
    }
    setBody(body, enableFetchAPIStandardStreaming) {
      if (body instanceof _BodyMixin) {
        if (body._bodyUsed || body._bodyStream) {
          throw new Error("body used, or try to copy body stream");
        }
        this._arrayBuffer = this.cloneArrayBuffer(body._arrayBuffer);
      } else {
        if (body instanceof ArrayBuffer) {
          this._arrayBuffer = this.cloneArrayBuffer(body);
        } else if (body instanceof DataView) {
          this._arrayBuffer = this.cloneArrayBuffer(
            body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength)
          );
        } else if (ArrayBuffer.isView(body)) {
          this._arrayBuffer = this.cloneArrayBuffer(body.buffer);
        } else if (body) {
          this._arrayBuffer = new TextEncoder().encode(body.toString()).buffer;
        }
        if (body instanceof LynxReadableStream) {
          this._bodyStream = body;
          this._enableFetchAPIStandardStreaming = enableFetchAPIStandardStreaming;
        }
      }
    }
    async arrayBuffer() {
      if (this._enableFetchAPIStandardStreaming && this._bodyStream != null) {
        const buffer = await this.consumeStream();
        if (buffer === null) {
          return new ArrayBuffer(0);
        }
        return buffer;
      } else {
        return Promise.resolve(this.safeUseBody((body) => body));
      }
    }
    get body() {
      if (this._bodyUsed) {
        throw new Error("body used");
      }
      this._bodyUsed = true;
      return this._bodyStream;
    }
    async text() {
      if (this._enableFetchAPIStandardStreaming && this._bodyStream != null) {
        const buffer = await this.consumeStream();
        if (buffer === null) {
          return "";
        }
        return new TextDecoder().decode(buffer);
      } else {
        const result = await this.safeUseBody(
          (body) => new TextDecoder().decode(body)
        );
        return result;
      }
    }
    async json() {
      if (this._enableFetchAPIStandardStreaming && this._bodyStream != null) {
        const buffer = await this.consumeStream();
        if (buffer === null) {
          return null;
        }
        const text = new TextDecoder().decode(buffer);
        return JSON.parse(text);
      } else {
        const result = this.safeUseBody((body) => new TextDecoder().decode(body));
        return Promise.resolve(result).then((text) => JSON.parse(text));
      }
    }
    // TODO(huzhanbo.luc): these APIs rely on foundamental types
    // which require extra works to support, we will support these
    // later when we have implemented these types.
    // blob(): Blob;
    // formData(): FormData;
    // cloneStream(): ReadableStream;
    get bodyUsed() {
      return this._bodyUsed;
    }
    async getArrayBufferOfStreaming() {
      const chunks = [];
      let totalLength = 0;
      const reader = this._bodyStream.getReader();
      {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          chunks.push(new Uint8Array(value));
          totalLength += value.byteLength;
        }
        const finalBuffer = new Uint8Array(totalLength);
        let offset = 0;
        for (const chunk of chunks) {
          finalBuffer.set(chunk, offset);
          offset += chunk.byteLength;
        }
        return finalBuffer.buffer;
      }
    }
    async consumeStream() {
      if (this._bodyUsed) {
        return null;
      }
      this._bodyUsed = true;
      return await this.getArrayBufferOfStreaming();
    }
  };

  // src/modules/fetch/Headers.ts
  var _a;
  var Headers = class _Headers {
    constructor(init) {
      this._headers_map = /* @__PURE__ */ new Map();
      this[_a] = "Headers";
      if (init === null || typeof init === "number") {
        throw new TypeError("Headers init with null/number");
      }
      if (init instanceof _Headers) {
        for (const [key, value] of init) {
          this.append(key, value);
        }
      } else if (Array.isArray(init)) {
        init.forEach(([name, value]) => {
          this.append(name, Array.isArray(value) ? value.join(" ") : value);
        });
      } else if (init) {
        Object.getOwnPropertyNames(init).forEach((name) => {
          const value = init[name];
          this.append(name, Array.isArray(value) ? value.join(" ") : value);
        });
      }
    }
    normalizeName(name) {
      return String(name).replace(
        /[A-Z]/g,
        (character) => String.fromCharCode(character.charCodeAt(0) + 32)
      );
    }
    isHttpWhitespace(charCode) {
      return charCode === 9 || charCode === 10 || charCode === 13 || charCode ===
      32;
    }
    normalizeValue(value) {
      const normalized = String(value);
      let start = 0;
      let end = normalized.length;
      while (start < end && this.isHttpWhitespace(normalized.charCodeAt(start))) {
        start++;
      }
      while (end > start && this.isHttpWhitespace(normalized.charCodeAt(end - 1))) {
        end--;
      }
      return normalized.slice(start, end);
    }
    sortedEntries() {
      return Array.from(this._headers_map.entries()).sort(([left], [right]) => {
        if (left < right) {
          return -1;
        }
        if (left > right) {
          return 1;
        }
        return 0;
      });
    }
    [(_a = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    *keys() {
      for (const [key] of this.sortedEntries()) {
        yield key;
      }
    }
    *values() {
      for (const [, value] of this.sortedEntries()) {
        yield value;
      }
    }
    *entries() {
      for (const entry of this.sortedEntries()) {
        yield entry;
      }
    }
    /**
     * Returns a boolean stating whether a `Headers` object contains a certain header.
     */
    has(name) {
      return this._headers_map.has(this.normalizeName(name));
    }
    /**
     * Returns a `ByteString` sequence of all the values of a header with a given name.
     */
    get(name) {
      var _a3;
      return (_a3 = this._headers_map.get(this.normalizeName(name))) != null ? _a3 :
      null;
    }
    /**
     * Sets a new value for an existing header inside a `Headers` object, or adds the header if it does not already exist.
     */
    set(name, value) {
      this._headers_map.set(this.normalizeName(name), this.normalizeValue(value));
    }
    /**
     * Appends a new value onto an existing header inside a `Headers` object, or adds the header if it does not already exist.
     */
    append(name, value) {
      const normalizedValue = this.normalizeValue(value);
      let resolvedValue = this.has(name) ? "".concat(this.get(name), ", ").concat(
      normalizedValue) : normalizedValue;
      this.set(name, resolvedValue);
    }
    /**
     * Deletes a header from the `Headers` object.
     */
    delete(name) {
      this._headers_map.delete(this.normalizeName(name));
    }
    /**
     * Traverses the `Headers` object,
     * calling the given callback for each header.
     */
    forEach(callback, thisArg) {
      for (const [name, value] of this.entries()) {
        callback.call(thisArg, value, name, this);
      }
    }
  };

  // src/modules/fetch/AbortController.ts
  var AbortSignal = class _AbortSignal extends event_default {
    get aborted() {
      return this._aborted;
    }
    get reason() {
      return this._reason;
    }
    constructor() {
      super();
      this._aborted = false;
    }
    get [Symbol.toStringTag]() {
      return "[object AbortSignal]";
    }
    dispatchEvent(event) {
      if (event.type === "abort") {
        this._aborted = true;
        this._reason = event.reason;
        if (typeof this.onabort === "function") {
          this.onabort.call(this, event);
        }
      }
      super.emit(event.type, event);
    }
    addEventListener(type, listener) {
      super.addListener(type, listener);
    }
    removeEventListener(type, listener) {
      super.removeListener(type, listener);
    }
    static __create() {
      return new _AbortSignal();
    }
  };
  var AbortController = class {
    get signal() {
      return this._signal;
    }
    constructor() {
      this._signal = AbortSignal.__create();
    }
    abort(reason) {
      let signalReason = reason;
      if (signalReason === void 0) {
        signalReason = new Error("This operation was aborted");
        signalReason.name = "AbortError";
      }
      const event = {
        type: "abort",
        reason: signalReason
      };
      this.signal.dispatchEvent(event);
    }
    get [Symbol.toStringTag]() {
      return "[object AbortController]";
    }
  };

  // src/modules/fetch/Request.ts
  var Request = class _Request extends BodyMixin {
    get url() {
      return this._url;
    }
    get headers() {
      return this._headers;
    }
    get method() {
      return this._method;
    }
    get signal() {
      return this._signal;
    }
    get lynxExtension() {
      return this._lynxExtension;
    }
    constructor(input, options) {
      super();
      options = options || {};
      if (input instanceof _Request) {
        if (input.bodyUsed) {
          throw new TypeError("Already read");
        }
        this._url = input.url;
        if (!options.headers) {
          this._headers = new Headers(input.headers);
        }
        this._method = input.method;
        this._signal = input.signal;
        this.setBody(input._arrayBuffer);
      } else {
        this._url = String(input);
      }
      if (options.headers || !this.headers) {
        this._headers = new Headers(options.headers);
      }
      this._method = options.method || this.method || "GET";
      this._method = this._method.toUpperCase();
      if ((this.method === "GET" || this.method === "HEAD") && options.body) {
        throw new TypeError("Body not allowed for GET or HEAD requests");
      }
      if (typeof options.signal !== "undefined") {
        this._signal = options.signal;
      }
      this._signal = this._signal || AbortSignal.__create();
      this._lynxExtension = options.lynxExtension || {};
      if (!this._headers.get("Content-Type")) {
        if (typeof options.body === "string") {
          this._headers.set("Content-Type", "text/plain;charset=UTF-8");
        } else if (globalThis.URLSearchParams && options.body instanceof URLSearchParams) {
          this._headers.set(
            "Content-Type",
            "application/x-www-form-urlencoded;charset=UTF-8"
          );
        } else if (options.body instanceof ArrayBuffer) {
        } else {
          this._headers.set("Content-Type", "text/plain;charset=UTF-8");
        }
      }
      this.setBody(options.body);
    }
    clone() {
      const cloned = new _Request(this, {
        method: this.method
      });
      cloned.setBody(this);
      return cloned;
    }
  };

  // src/modules/fetch/Response.ts
  var Response = class _Response extends BodyMixin {
    get url() {
      return this._url;
    }
    get status() {
      return this._status;
    }
    get statusText() {
      return this._statusText;
    }
    get ok() {
      return this._ok;
    }
    get headers() {
      return this._headers;
    }
    get lynxExtension() {
      return this._lynxExtension;
    }
    constructor(bodyInit, options, enableFetchAPIStandardStreaming) {
      super();
      options = options || {};
      this._status = options.status === void 0 ? 200 : options.status;
      if (this._status < 200 || this._status > 599) {
        throw new RangeError(
          "Failed to construct 'Response': The status provided (0) is outside th\
e range [200, 599]."
        );
      }
      this._ok = this._status >= 200 && this._status < 300;
      this._statusText = options.statusText === void 0 ? "" : "" + options.statusText;
      this._headers = new Headers(options.headers);
      this._url = options.url || "";
      this._lynxExtension = options.lynxExtension || {};
      this.setBody(bodyInit, enableFetchAPIStandardStreaming);
    }
    clone() {
      const cloned = new _Response(null, {
        status: this._status,
        statusText: this._statusText,
        headers: new Headers(this._headers),
        url: this._url
      });
      cloned.setBody(this);
      return cloned;
    }
  };

  // src/modules/fetch/URL.js
  function validateBaseUrl(url) {
    return /^(?:(?:(?:https?|ftp):)?\/\/)(?:(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)*(?:[a-z\u00a1-\uffff]{2,}\.?))(?::\d{2,5})?(?:[/?#]\S*)?$/.
    test(
      url
    );
  }
  var URL = class {
    constructor(url, base) {
      __publicField(this, "_url");
      __publicField(this, "_searchParamsInstance", null);
      let baseUrl = null;
      if (!base || validateBaseUrl(url)) {
        this._url = url;
        if (!this._url.endsWith("/")) {
          this._url += "/";
        }
      } else {
        if (typeof base === "string") {
          baseUrl = base;
          if (!validateBaseUrl(baseUrl)) {
            throw new TypeError("Invalid base URL: ".concat(baseUrl));
          }
        } else {
          baseUrl = base.toString();
        }
        if (baseUrl.endsWith("/")) {
          baseUrl = baseUrl.slice(0, baseUrl.length - 1);
        }
        if (!url.startsWith("/")) {
          url = "/".concat(url);
        }
        if (baseUrl.endsWith(url)) {
          url = "";
        }
        this._url = "".concat(baseUrl).concat(url);
      }
    }
    get href() {
      return this.toString();
    }
    get searchParams() {
      if (this._searchParamsInstance == null) {
        this._searchParamsInstance = new URLSearchParams();
      }
      return this._searchParamsInstance;
    }
    toJSON() {
      return this.toString();
    }
    toString() {
      if (this._searchParamsInstance === null) {
        return this._url;
      }
      const instanceString = this._searchParamsInstance.toString();
      const separator = this._url.indexOf("?") > -1 ? "&" : "?";
      return this._url + separator + instanceString;
    }
  };

  // src/modules/fetch/UrlSearchParamsPolyfill.js
  function URLSearchParamsPolyfill(self2) {
    "use strict";
    var _a3;
    const __URLSearchParams__ = "__URLSearchParams__";
    function URLSearchParamsPolyfill2(search) {
      search = search || "";
      if (search instanceof URLSearchParams) {
        search = search.toString();
      }
      this[__URLSearchParams__] = parseToDict(search);
    }
    const prototype = URLSearchParamsPolyfill2.prototype;
    prototype.append = function(name, value) {
      appendTo(this[__URLSearchParams__], name, value);
    };
    prototype["delete"] = function(name) {
      delete this[__URLSearchParams__][name];
    };
    prototype.get = function(name) {
      var dict = this[__URLSearchParams__];
      return this.has(name) ? dict[name][0] : null;
    };
    prototype.getAll = function(name) {
      var dict = this[__URLSearchParams__];
      return this.has(name) ? dict[name].slice(0) : [];
    };
    prototype.has = function(name) {
      return hasOwnProperty(this[__URLSearchParams__], name);
    };
    prototype.set = function set(name, value) {
      this[__URLSearchParams__][name] = ["" + value];
    };
    prototype.toString = function() {
      var dict = this[__URLSearchParams__], query = [], i, key, name, value;
      for (key in dict) {
        name = encode(key);
        for (i = 0, value = dict[key]; i < value.length; i++) {
          query.push(name + "=" + encode(value[i]));
        }
      }
      return query.join("&");
    };
    prototype.polyfill = true;
    prototype[Symbol.toStringTag] = "URLSearchParams";
    prototype.forEach = function(callback, thisArg) {
      var dict = parseToDict(this.toString());
      Object.getOwnPropertyNames(dict).forEach(function(name) {
        dict[name].forEach(function(value) {
          callback.call(thisArg, value, name, this);
        }, this);
      }, this);
    };
    prototype.sort = function() {
      var dict = parseToDict(this.toString()), keys = [], k, i, j;
      for (k in dict) {
        keys.push(k);
      }
      keys.sort();
      for (i = 0; i < keys.length; i++) {
        this["delete"](keys[i]);
      }
      for (i = 0; i < keys.length; i++) {
        var key = keys[i], values = dict[key];
        for (j = 0; j < values.length; j++) {
          this.append(key, values[j]);
        }
      }
    };
    prototype.keys = function() {
      var items = [];
      this.forEach(function(item, name) {
        items.push(name);
      });
      return makeIterator(items);
    };
    prototype.values = function() {
      var items = [];
      this.forEach(function(item) {
        items.push(item);
      });
      return makeIterator(items);
    };
    prototype.entries = function() {
      var items = [];
      this.forEach(function(item, name) {
        items.push([name, item]);
      });
      return makeIterator(items);
    };
    prototype[Symbol.iterator] = prototype.entries;
    Object.defineProperty(prototype, "size", {
      get: function() {
        var dict = parseToDict(this.toString());
        if (prototype === this) {
          throw new TypeError("Illegal invocation at URLSearchParams.invokeGette\
r");
        }
        return Object.keys(dict).reduce(function(prev, cur) {
          return prev + dict[cur].length;
        }, 0);
      }
    });
    function encode(str) {
      var replace = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\0"
      };
      return encodeURIComponent(str).replace(/[!'\(\)~]|%20|%00/g, function(match) {
        return replace[match];
      });
    }
    function decode(str) {
      return str.replace(/[ +]/g, "%20").replace(/(%[a-f0-9]{2})+/ig, function(match) {
        return decodeURIComponent(match);
      });
    }
    function makeIterator(arr) {
      var iterator = {
        next: function() {
          var value = arr.shift();
          return { done: value === void 0, value };
        }
      };
      iterator[Symbol.iterator] = function() {
        return iterator;
      };
      return iterator;
    }
    function parseToDict(search) {
      var dict = {};
      if (typeof search === "object") {
        if (isArray(search)) {
          for (var i = 0; i < search.length; i++) {
            var item = search[i];
            if (isArray(item) && item.length === 2) {
              appendTo(dict, item[0], item[1]);
            } else {
              throw new TypeError("Failed to construct 'URLSearchParams': Sequen\
ce initializer must only contain pair elements");
            }
          }
        } else {
          for (var key in search) {
            if (search.hasOwnProperty(key)) {
              appendTo(dict, key, search[key]);
            }
          }
        }
      } else {
        if (search.indexOf("?") === 0) {
          search = search.slice(1);
        }
        var pairs = search.split("&");
        for (var j = 0; j < pairs.length; j++) {
          var value = pairs[j], index = value.indexOf("=");
          if (-1 < index) {
            appendTo(dict, decode(value.slice(0, index)), decode(value.slice(index +
            1)));
          } else {
            if (value) {
              appendTo(dict, decode(value), "");
            }
          }
        }
      }
      return dict;
    }
    function appendTo(dict, name, value) {
      var val = typeof value === "string" ? value : value !== null && value !== void 0 &&
      typeof value.toString === "function" ? value.toString() : JSON.stringify(value);
      if (hasOwnProperty(dict, name)) {
        dict[name].push(val);
      } else {
        dict[name] = [val];
      }
    }
    function isArray(val) {
      return !!val && "[object Array]" === Object.prototype.toString.call(val);
    }
    function hasOwnProperty(obj, prop) {
      return Object.prototype.hasOwnProperty.call(obj, prop);
    }
    self2.URLSearchParams = (_a3 = self2.URLSearchParams) != null ? _a3 : URLSearchParamsPolyfill2;
  }

  // src/modules/fetch/EventSource.ts
  function createEventSource(fetch) {
    return class EventSource {
      constructor(url, options = {}) {
        this.listeners = {};
        this.url = url;
        this.options = options;
        this._closed = false;
        this._connect();
      }
      close() {
        this._closed = true;
      }
      _dispatchEvent(type, event) {
        const eventToDispatch = {
          type,
          detail: event,
          timestamp: Date.now(),
          target: {},
          currentTarget: {},
          preventDefault: () => {
          },
          stopPropagation: () => {
          }
        };
        if (type === "message" && this.onmessage) {
          this.onmessage(event);
        } else if (type === "error" && this.onerror) {
          this.onerror(eventToDispatch);
        } else if (type === "open" && this.onopen) {
          this.onopen(eventToDispatch);
        }
        const listeners = this.listeners[type] || [];
        listeners.forEach((listener) => listener(event));
      }
      addEventListener(type, listener) {
        this.listeners[type] = this.listeners[type] || [];
        this.listeners[type].push(listener);
      }
      removeEventListener(type, listener) {
        this.listeners[type] = this.listeners[type] || [];
        this.listeners[type] = this.listeners[type].filter((l) => l !== listener);
      }
      async _connect() {
        try {
          const response = await fetch(this.url, __spreadProps(__spreadValues({},
          this.options), {
            lynxExtension: {
              useStreaming: true
            }
          }));
          this._dispatchEvent("open", { data: "" });
          const reader = response.body.getReader();
          while (true) {
            const { done, value } = await reader.read();
            if (done)
              break;
            const rawEvent = globalThis.TextCodecHelper.decode(value);
            const event = this._parseEvent(rawEvent);
            if (event) {
              this._dispatchEvent(event.event || "message", event);
            }
          }
        } catch (err) {
          this._dispatchEvent("error", { data: "", error: err });
        }
      }
      _parseEvent(raw) {
        const lines = raw.split("\n");
        let event = { data: "" };
        for (const line of lines) {
          if (line.startsWith("data:")) {
            event.data += line.slice(5).trim() + "\n";
          } else if (line.startsWith("event:")) {
            event.event = line.slice(6).trim();
          } else if (line.startsWith("id:")) {
            event.id = line.slice(3).trim();
          }
        }
        if (event.data)
          event.data = event.data.slice(0, -1);
        return event.data ? event : null;
      }
    };
  }

  // src/modules/selectorQuery/SelectorQuery.ts
  var SelectorQuery = class _SelectorQuery {
    constructor(component, taskQueue, proxy) {
      this._component = component;
      this._taskQueue = taskQueue;
      this._native_proxy = proxy;
      this._fire_immediately = false;
      this._root_unique_id = void 0;
    }
    static fromQuery(prevQuery, component) {
      return new _SelectorQuery(
        component != null ? component : prevQuery._component,
        prevQuery._taskQueue.slice(),
        prevQuery._native_proxy
      );
    }
    static newEmptyQuery(proxy, component) {
      return new _SelectorQuery(component != null ? component : "", [], proxy);
    }
    /**
     * According to `this._fire_immediately`,
     * either execute the query immediately or add it to the task queue of the SelectorQuery.
     * In the latter case, a new query is returned, and `this` is not modified.
     * @param task the task to commit
     */
    commitTask(task) {
      let new_query = _SelectorQuery.fromQuery(this, this._component);
      new_query._taskQueue.push(task);
      if (this._fire_immediately) {
        new_query.exec();
        return void 0;
      }
      return new_query;
    }
    in(component) {
      return component.createSelectorQuery(this);
    }
    /**
     * Selects a single node by CSS selector.
     * @param selector CSS selector
     */
    select(selector) {
      return new NodesRef(this, {
        type: 0 /* ID_SELECTOR */,
        identifier: selector,
        component_id: this._component,
        root_unique_id: this._root_unique_id,
        first_only: true
      });
    }
    /**
     * Selects all nodes satisfying CSS selector.
     * @param selector CSS selector
     */
    selectAll(selector) {
      return new NodesRef(this, {
        type: 0 /* ID_SELECTOR */,
        identifier: selector,
        component_id: this._component,
        root_unique_id: this._root_unique_id,
        first_only: false
      });
    }
    /**
     * Selects a single node as React ref.
     * When works as ReactRef, SelectorQuery should act like getNodeRef, which means:
     * 1. cascade query is disabled.
     * 2. tasks are executed immediately without calling exec().
     */
    selectReactRef(ref_string) {
      if (this._taskQueue.length) {
        const errorMessage = "selectReactRef() should be called before any other\
 selector query methods";
        nativeConsole.warn(errorMessage);
        const error = new Error(errorMessage);
        reportError(
          new InvokeError(errorMessage, error.stack),
          this._native_proxy.nativeApp
        );
        return;
      }
      this._fire_immediately = true;
      return new NodesRef(this, {
        type: 1 /* REF_ID */,
        identifier: ref_string,
        component_id: this._component,
        root_unique_id: this._root_unique_id,
        first_only: true
      });
    }
    /**
     * Select root node of the component.
     */
    selectRoot() {
      return this.select("");
    }
    /**
     * Selects a single node by element id.
     * When a touch event is triggered, the element id of the node is passed to the event handler as 'uid',
     * by which can a node be selected in its event handler.
     */
    selectUniqueID(uniqueId) {
      return new NodesRef(this, {
        type: 2 /* UNIQUE_ID */,
        identifier: uniqueId.toString(),
        component_id: this._component,
        root_unique_id: this._root_unique_id,
        first_only: true
      });
    }
    /**
     * Execute all tasks in the task queue.
     * When `this._fire_immediately` is set to true, this method is called automatically.
     */
    exec() {
      for (let i = 0; i < this._taskQueue.length; ++i) {
        this._taskQueue[i](this._native_proxy);
      }
    }
    setRoot(uniqueId) {
      this._root_unique_id = Number(uniqueId);
      return this;
    }
  };
  var NodesRef = class {
    constructor(selectorQuery, nodeSelectToken) {
      this._nodeSelectToken = nodeSelectToken;
      this._selectorQuery = selectorQuery;
    }
    invoke(options) {
      let errorStack;
      if (true) {
        errorStack = new Error("");
      }
      let task = (proxy) => {
        var _a3;
        let callback = (res) => {
          if (res.code === 0 /* SUCCESS */) {
            options.success && options.success(res.data);
          } else {
            if (options.fail) {
              options.fail(res);
            } else {
              if (true) {
                if (!proxy.lynx._switches.disableSelectorQueryWarningWhenFailed) {
                  const errorMessage = "Failed to exec createSelectorQuery().inv\
oke() on NodesRef ".concat(JSON.stringify(
                    this._nodeSelectToken
                  ), ". Add a fail callback to suppress this warning. Msg: ").concat(
                  JSON.stringify(
                    res
                  ));
                  nativeConsole.warn(errorMessage);
                  reportError(
                    new InvokeError(errorMessage, errorStack.stack),
                    proxy.nativeApp
                  );
                }
              }
            }
          }
        };
        if (!this._nodeSelectToken.first_only) {
          callback({
            code: 5 /* SELECTOR_NOT_SUPPORTED */,
            data: "selectAll not supported for invoke method"
          });
          return;
        }
        proxy.nativeApp.invokeUIMethod(
          this._nodeSelectToken.type,
          this._nodeSelectToken.identifier,
          this._nodeSelectToken.component_id,
          options.method,
          (_a3 = options.params) != null ? _a3 : {},
          callback,
          this._nodeSelectToken.root_unique_id
        );
      };
      return this._selectorQuery.commitTask(task);
    }
    path(cb) {
      let task = (proxy) => {
        let callback = (res) => {
          cb && cb(res.data, res.status);
        };
        proxy.nativeApp.getPathInfo(
          this._nodeSelectToken.type,
          this._nodeSelectToken.identifier,
          this._nodeSelectToken.component_id,
          this._nodeSelectToken.first_only,
          callback,
          this._nodeSelectToken.root_unique_id
        );
      };
      return this._selectorQuery.commitTask(task);
    }
    fields(fields, cb) {
      let task = (proxy) => {
        let callback = (res) => {
          if (fields.query) {
            const addQueryObject = (result) => {
              result.query = SelectorQuery.newEmptyQuery(proxy);
              result.query.setRoot(result.unique_id.toString());
              if (!fields.unique_id) {
                delete result.unique_id;
              }
            };
            if (this._nodeSelectToken.first_only) {
              let result = res.data;
              if (result) {
                addQueryObject(result);
              }
            } else {
              for (let result of res.data) {
                addQueryObject(result);
              }
            }
          }
          cb && cb(res.data, res.status);
        };
        let fields_array = [];
        for (let key in fields) {
          if (key == "query" && fields[key] == true && !fields.unique_id) {
            fields_array.push("unique_id");
            continue;
          }
          if (fields[key]) {
            fields_array.push(key);
          }
        }
        proxy.nativeApp.getFields(
          this._nodeSelectToken.type,
          this._nodeSelectToken.identifier,
          this._nodeSelectToken.component_id,
          this._nodeSelectToken.first_only,
          fields_array,
          callback,
          this._nodeSelectToken.root_unique_id
        );
      };
      return this._selectorQuery.commitTask(task);
    }
    animate(animations) {
      let animationsArray = [];
      if (Array.isArray(animations)) {
        animationsArray = animations;
      } else {
        animationsArray.push(animations);
      }
      let task = (proxy) => {
        animationsArray.forEach((animation) => {
          var _a3, _b2;
          proxy.nativeApp.animate(
            this._nodeSelectToken.type,
            this._nodeSelectToken.identifier,
            this._nodeSelectToken.component_id,
            0 /* START */,
            animation == null ? void 0 : animation.id,
            (_a3 = animation == null ? void 0 : animation.effect) == null ? void 0 :
            _a3.keyframes,
            (_b2 = animation == null ? void 0 : animation.effect) == null ? void 0 :
            _b2.options
          );
        });
      };
      return this._selectorQuery.commitTask(task);
    }
    animationOperate(operation, ids) {
      let idArray = [];
      if (Array.isArray(ids)) {
        idArray = ids;
      } else {
        idArray.push(ids);
      }
      let task = (proxy) => {
        idArray.forEach((id) => {
          proxy.nativeApp.animate(
            this._nodeSelectToken.type,
            this._nodeSelectToken.identifier,
            this._nodeSelectToken.component_id,
            operation,
            id,
            null,
            null
          );
        });
      };
      return this._selectorQuery.commitTask(task);
    }
    playAnimation(ids) {
      return this.animationOperate(1 /* PLAY */, ids);
    }
    pauseAnimation(ids) {
      return this.animationOperate(2 /* PAUSE */, ids);
    }
    cancelAnimation(ids) {
      return this.animationOperate(3 /* CANCEL */, ids);
    }
    finishAnimation(ids) {
      return this.animationOperate(4 /* FINISH */, ids);
    }
    setNativeProps(nativeProps) {
      let task = (proxy) => {
        proxy.nativeApp.setNativeProps(
          this._nodeSelectToken.type,
          this._nodeSelectToken.identifier,
          this._nodeSelectToken.component_id,
          this._nodeSelectToken.first_only,
          nativeProps,
          this._nodeSelectToken.root_unique_id
        );
      };
      return this._selectorQuery.commitTask(task);
    }
  };
  NodesRef.nodePool = {};

  // src/lynx/lynx.ts
  var _a2, _b;
  var _Lynx = class _Lynx {
    constructor(getNativeApp, getApp, Promise2, getNativeLynx) {
      this.getNativeApp = getNativeApp;
      this.getApp = getApp;
      this.Promise = Promise2;
      this.getNativeLynx = getNativeLynx;
      this.setTimeout = this.getApp().wrapReport(
        this.getNativeApp().setTimeout,
        "setTimeout Error"
      );
      this.setInterval = this.getApp().wrapReport(
        this.getNativeApp().setInterval,
        "setInterval Error"
      );
      this.clearInterval = this.getNativeApp().clearInterval;
      this.clearTimeout = this.getNativeApp().clearTimeout;
      this.resumeExposure = this.getApp()._apiList["resumeExposure"];
      this.requireModule = (path2, entryName2, options) => {
        if (this.requireModule.cache[path2]) {
          return this.requireModule.cache[path2];
        }
        const exports = this.getApp().requireModule(path2, entryName2, options);
        this.requireModule.cache[path2] = exports;
        return exports;
      };
      this.requireModuleAsync = (path2, callback) => {
        callback != null ? callback : callback = (error) => {
          if (!error) {
            return;
          }
          this.getApp().handleUserError(error);
        };
        if (this.requireModuleAsync.cache[path2]) {
          callback(null, this.requireModuleAsync.cache[path2]);
          return;
        }
        const ownerApp = this.getApp();
        ownerApp.requireModuleAsync(path2, (error, exports) => {
          if (!error && this.getApp() === ownerApp) {
            this.requireModuleAsync.cache[path2] = exports;
          }
          callback(error, exports);
        });
      };
      this.createElement = (rootId, id) => this.getNativeLynx().createElement(rootId,
      id);
      this.getElementById = (id) => {
        return new element_default("", id, this);
      };
      this.reportError = (error, options) => {
        let errorObj;
        if (isError(error)) {
          errorObj = error;
        } else {
          let message;
          if (typeof error !== "string") {
            message = JSON.stringify(error);
          } else {
            message = error;
          }
          errorObj = new Error(message);
        }
        const { level = "error" } = options || {};
        let errorLevel;
        switch (level) {
          case "error":
            errorLevel = 1 /* Error */;
            break;
          case "warning":
            errorLevel = 2 /* Warn */;
            break;
          case "fatal":
            errorLevel = 0 /* Fatal */;
            break;
          default:
            errorLevel = 1 /* Error */;
        }
        this.getApp().handleUserError(errorObj, errorObj.cause, errorLevel);
      };
      this.registerModule = (name, module2) => this.getApp().registerModule(name,
      module2);
      this.getJSModule = (name) => {
        return this.getApp().getJSModule(name);
      };
      this.getTextInfo = this.getApp()._apiList["getTextInfo"];
      this.addFont = (font, callback) => {
        if (!isObject(font)) {
          throw new Error("The first argument must be object type");
        }
        if (!isString(font["font-family"]) || !isString(font["src"])) {
          throw new Error("The font value must have font-family and src");
        }
        if (!isFunction(callback)) {
          throw new Error("The second argument must be function type");
        }
        this.getNativeLynx().addFont(font, callback);
      };
      this.stopExposure = this.getApp()._apiList["stopExposure"];
      this.setObserverFrameRate = this.getApp()._apiList["setObserverFrameRate"];
      this.performance = this.getApp().performance;
      this.beforePublishEvent = this.getApp()._aopManager._beforePublishEvent;
      // sessionStorage Api
      this.setSessionStorageItem = (key, value) => {
        this.dispatchSessionStorageEvent({
          type: "__SetSessionStorageItem" /* EVENT_SET_SESSION_STORAGE */,
          data: {
            key,
            value
          }
        });
      };
      this.getSessionStorageItem = (key, callback) => {
        this.getNativeApp().getSessionStorageItem(key, callback);
      };
      this.subscribeSessionStorage = (key, callback) => {
        let listenerId = _Lynx.__registerSharedDataCounter++;
        this.getNativeApp().subscribeSessionStorage(key, listenerId, callback);
        return listenerId;
      };
      this.unsubscribeSessionStorage = (key, listenerId) => {
        this.dispatchSessionStorageEvent({
          type: "__UnSubscribeSessionStorage" /* EVENT_UNSUBSCRIBE_SESSION_STORAGE */,
          data: {
            key,
            listenerId
          }
        });
      };
      this.getDevtool = this.getNativeLynx().getDevtool;
      this.getCoreContext = this.getNativeLynx().getCoreContext;
      this.getJSContext = this.getNativeLynx().getJSContext;
      this.getUIContext = this.getNativeLynx().getUIContext;
      this.getNative = this.getNativeLynx().getNative;
      this.getEngine = this.getNativeLynx().getEngine;
      this.getCustomSectionSync = this.getNativeLynx().getCustomSectionSync;
      this.accessibilityAnnounce = (_a2 = this.getNativeApp().nativeModuleProxy.
      LynxAccessibilityModule) == null ? void 0 : _a2.accessibilityAnnounce;
      this.requestResourcePrefetch = (data, callback, config) => {
        var _a3;
        if (!isObject(data) || !Array.isArray(data.data)) {
          const res = {
            code: 32101,
            msg: "Parameters error in Lynx resource prefetch module! Value of 'd\
ata' should be an array.",
            details: []
          };
          if (callback) {
            callback(res);
          }
          return;
        }
        if (config && (!Number.isInteger(config.awaitTimeout) || config.awaitTimeout <=
        0)) {
          config = __spreadProps(__spreadValues({}, config), { awaitTimeout: 6e4 });
        }
        const nativeMethod = (_a3 = this.getNativeApp().nativeModuleProxy.LynxResourceModule) ==
        null ? void 0 : _a3.requestResourcePrefetch;
        if (nativeMethod) {
          nativeMethod(data, callback, config != null ? config : {});
        }
      };
      this.cancelResourcePrefetch = (_b = this.getNativeApp().nativeModuleProxy.
      LynxResourceModule) == null ? void 0 : _b.cancelResourcePrefetch;
      this.setSharedData = (dataKey, dataVal) => {
        nativeGlobal_default2.sharedData[dataKey] = dataVal;
        let variable = {};
        variable[dataKey] = dataVal;
        nativeGlobal_default2.shareDataSubject.notifyDataChange(variable);
      };
      this.getSharedData = (dataKey) => {
        var _a3;
        let data = nativeGlobal_default2.sharedData[dataKey];
        if (true) {
          if (data === void 0) {
            data = (_a3 = this.getApp().NativeModules.LynxRecorderReplayDataModule) ==
            null ? void 0 : _a3.getSharedData(
              dataKey
            ).value;
          } else {
            this.getNativeApp().recordSharedData(dataKey, data);
          }
        }
        return data;
      };
      this.registerSharedDataObserver = (callback) => nativeGlobal_default2.shareDataSubject.
      registerObserver(callback);
      this.removeSharedDataObserver = (callback) => nativeGlobal_default2.shareDataSubject.
      removeObserver(callback);
      this.triggerLepusGlobalEvent = (event, params2) => this.getNativeApp().triggerLepusGlobalEvent(
      event, params2);
      // for reload
      this.reload = (value, callback) => {
        this.getNativeLynx().reload(value, callback);
      };
      this.startRecording = (value) => {
        this.getNativeLynx().startRecording(value);
      };
      this.stopRecording = (value) => {
        this.getNativeLynx().stopRecording(value);
      };
      this.fetchDynamicComponent = (url, options, callback, id) => this.getNativeLynx().
      fetchDynamicComponent(url, options, callback, id);
      // Wrapper QueryComponent to decide if component has loaded.
      this.QueryComponent = (source, callback) => {
        const innerInvokeCallback = () => {
          callback({
            code: 0,
            data: { url: source, sync: true, error_message: "", mode: "cache" },
            detail: { schema: source, cache: false, errMsg: "" }
          });
        };
        if (this.getApp().loadedDynamicComponentsSet.has(source)) {
          innerInvokeCallback();
          return;
        }
        const innerCallback = (result) => {
          if (result.__hasReady === true) {
            nativeGlobal_default2.loadDynamicComponent(this.getApp(), source);
            innerInvokeCallback();
          } else {
            callback(result);
          }
        };
        this.getNativeLynx().QueryComponent(source, innerCallback);
      };
      this.loadDynamicComponent = (idOrUrl, urlOrOptions, options = {}) => {
        return new this.Promise((resolve, reject) => {
          let ids = [];
          let url;
          if (Array.isArray(idOrUrl)) {
            ids = idOrUrl;
            url = urlOrOptions;
          } else if (typeof urlOrOptions === "string") {
            ids = [idOrUrl];
            url = urlOrOptions;
          } else {
            url = idOrUrl;
            options = urlOrOptions;
          }
          if (this.getApp().loadedDynamicComponentsSet.has(url)) {
            resolve({
              code: 0,
              data: { url, sync: false, error_message: "", mode: "normal" },
              detail: { schema: url, cache: false, errMsg: "" }
            });
            return;
          }
          this.getNativeLynx().fetchDynamicComponent(
            url,
            options,
            (res) => {
              if (res && res.code == 0) {
                resolve(res);
              } else {
                reject(res);
              }
            },
            ids
          );
        });
      };
      this.fetch = (input, init) => {
        return new this.Promise((resolve, reject) => {
          var _a3, _b2;
          const request = new nativeGlobal_default2.Request(input, init);
          const signal = request.signal;
          if (signal.aborted) {
            return reject(signal.reason);
          }
          signal.addEventListener("abort", (event) => {
            reject(signal.reason);
          });
          const enableFetchAPIStandardStreaming = (_b2 = (_a3 = this.getApp().params) ==
          null ? void 0 : _a3.pageConfigSubset) == null ? void 0 : _b2.enableFetchAPIStandardStreaming;
          request.lynxExtension["enableFetchAPIStandardStreaming"] = enableFetchAPIStandardStreaming;
          const fetchArg = {
            method: request.method,
            url: request.url,
            origin: this.getNativeApp().__pageUrl,
            headers: Object.fromEntries(request.headers.entries()),
            body: request._arrayBuffer,
            lynxExtension: request.lynxExtension
          };
          const useStreaming = request.lynxExtension["useStreaming"] || enableFetchAPIStandardStreaming;
          this.getApp().NativeModules.LynxFetchModule.fetch(
            fetchArg,
            (response) => {
              if (signal.aborted) {
                return;
              }
              try {
                const streamingBodyReceiver = new (this.getApp())._ReadableStreamClass();
                const resp = new nativeGlobal_default2.Response(
                  useStreaming ? streamingBodyReceiver : response.body,
                  response,
                  enableFetchAPIStandardStreaming
                );
                if (useStreaming) {
                  const id = resp.lynxExtension["streamingId"];
                  this.getApp().GlobalEventEmitter.addListener(
                    id,
                    (result) => {
                      const event = result.event;
                      if (event === "onData") {
                        streamingBodyReceiver.onData(result.data);
                      } else if (event === "onEnd") {
                        streamingBodyReceiver.onEnd();
                      } else if (event === "onError") {
                        streamingBodyReceiver.onError(result.error);
                      }
                    }
                  );
                }
                resolve(resp);
              } catch (_) {
                reject(new TypeError(response.statusText));
              }
            },
            (error) => {
              if (signal.aborted) {
                return;
              }
              reject(new TypeError(error.message));
            }
          );
        });
      };
      this.EventSource = createEventSource(this.fetch);
      this.createSelectorQuery = (component) => {
        return SelectorQuery.newEmptyQuery(
          {
            nativeApp: this.getNativeApp(),
            lynx: this
          },
          component
        );
      };
      this.requestAnimationFrame = (callback) => this.getNativeApp().requestAnimationFrame(
      callback);
      this.cancelAnimationFrame = (animationId) => this.getNativeApp().cancelAnimationFrame(
      animationId);
      this.loadScript = (url, options) => {
        const { bundleName = DEFAULT_ENTRY } = options;
        const cacheKey = bundleName + ":" + url;
        if (this.loadScript.cache[cacheKey]) {
          return this.loadScript.cache[cacheKey];
        }
        const exports = this.getApp().loadScript(url, options);
        this.loadScript.cache[cacheKey] = exports;
        return exports;
      };
      this.fetchBundle = this.getNativeLynx().fetchBundle;
      this.__addReporterCustomInfo = (info) => {
        this.getNativeApp().__addReporterCustomInfo(info);
      };
      this.getModuleLoader = () => {
        return nativeGlobal_default2["napiLoaderOnRT" + this.getApp().nativeAppId];
      };
      this.createAnimation = (id, keyframes, options) => {
        return new AnimationV2(id, keyframes, options);
      };
      this.init(void 0);
    }
    rebind(getApp) {
      this.init(getApp);
    }
    init(getApp) {
      if (getApp) {
        this.getApp = getApp;
        if (!getApp().params.isReload) {
          this.__globalProps = this.getNativeLynx().__globalProps || {};
        }
        this.__presetData = this.getNativeLynx().__presetData || {};
      } else {
        const cache = {};
        this.requireModule.cache = cache;
        this.requireModuleAsync.cache = cache;
        this.loadScript.cache = {};
        this.__globalProps = this.getNativeLynx().__globalProps || {};
        this.__presetData = this.getNativeLynx().__presetData || {};
        this._switches = {};
      }
    }
    dispatchSessionStorageEvent(event) {
      var eventResult = this.getCoreContext().dispatchEvent(event);
      if (eventResult == 0) {
        return;
      }
      this.getJSContext().dispatchEvent(event);
    }
    get ReadableStream() {
      return this.getApp()._ReadableStreamClass;
    }
    queueMicrotask(callback) {
      this.getNativeLynx().queueMicrotask(callback);
    }
  };
  _Lynx.__registerSharedDataCounter = 0;
  var Lynx = _Lynx;

  // src/modules/nativeModules/textInfo.ts
  var TextInfoManager = class {
    constructor(nativeModules) {
      this._textInfoModule = void 0;
      this.getTextInfo = (param, options) => {
        if (this._textInfoModule === void 0) {
          this._textInfoModule = this._nativeModules.LynxTextInfoModule;
        }
        if (this._textInfoModule && this._textInfoModule.getTextInfo) {
          return this._textInfoModule.getTextInfo(param, options);
        } else {
          return {
            width: param.length
          };
        }
      };
      this._nativeModules = nativeModules;
    }
  };

  // src/modules/nativeModules/exposure.ts
  var ExposureManager = class {
    constructor(nativeModules) {
      this.resumeExposure = () => {
        this._exposureModule.resumeExposure();
      };
      this.stopExposure = (options) => {
        this._exposureModule.stopExposure(options);
      };
      this.setObserverFrameRate = (options) => {
        this._exposureModule.setObserverFrameRate(options);
      };
      this._nativeModules = nativeModules;
      this._exposureModule = this._nativeModules.LynxExposureModule;
    }
  };

  // src/modules/nativeModules/intersectionObserver.ts
  var IntersectionObservationTarget = class {
    constructor(selector, callback) {
      this._selector = selector;
      this._callback = callback;
    }
    invokeCallback(data) {
      this._callback(data);
    }
  };
  var IntersectionObserver = class {
    constructor(id, intersectionObserverModule, manager) {
      this._id = id;
      this._intersectionObserverModule = intersectionObserverModule;
      this._manager = manager;
      this._observationTargets = [];
      this._defaultMargins = {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
      };
    }
    relativeTo(selector, margins) {
      this._intersectionObserverModule.relativeTo(
        this._id,
        selector,
        margins || this._defaultMargins
      );
      return this;
    }
    relativeToViewport(margins) {
      this._intersectionObserverModule.relativeToViewport(
        this._id,
        margins || this._defaultMargins
      );
      return this;
    }
    relativeToScreen(margins) {
      this._intersectionObserverModule.relativeToScreen(
        this._id,
        margins || this._defaultMargins
      );
      return this;
    }
    observe(selector, callback) {
      this._observationTargets.push(
        new IntersectionObservationTarget(selector, callback)
      );
      this._intersectionObserverModule.observe(
        this._id,
        selector,
        this._observationTargets.length - 1
      );
    }
    disconnect() {
      this._intersectionObserverModule.disconnect(this._id);
      this._manager.removeObserver(this._id);
    }
    invokeCallback(callbackId, data) {
      if (callbackId < this._observationTargets.length) {
        this._observationTargets[callbackId].invokeCallback(data);
      }
    }
  };
  var IntersectionObserverManager = class {
    constructor(nativeModules) {
      this._nativeModules = nativeModules;
      this._observerId = 0;
      this._observers = {};
      this._defaultOptions = {
        thresholds: [0],
        initialRatio: 0,
        observeAll: false
      };
    }
    createIntersectionObserver(componentId, options) {
      let intersectionObserverModule = this._nativeModules["IntersectionObserver\
Module"];
      const observer = new IntersectionObserver(
        this._observerId,
        intersectionObserverModule,
        this
      );
      this._observers[this._observerId] = observer;
      intersectionObserverModule.createIntersectionObserver(
        this._observerId,
        componentId,
        options || this._defaultOptions
      );
      this._observerId++;
      return observer;
    }
    getObserver(observerId) {
      return this._observers[observerId];
    }
    removeObserver(observerId) {
      this._observers[observerId] = null;
    }
  };

  // src/modules/performance/performanceObserver.ts
  var ListenerKeys = {
    onPerformance: "lynx.performance.onPerformanceEvent"
  };
  var PerformanceObserver = class {
    constructor(emitter, callback) {
      this._emitter = emitter;
      this._onPerformance = callback;
      this._observedNames = [];
    }
    observe(names) {
      if (this._observedNames.length > 0) {
        return;
      }
      this._observedNames = names;
      this._emitter.addListener(
        ListenerKeys.onPerformance,
        this.onPerformanceEvent.bind(this)
      );
    }
    disconnect() {
      this._observedNames = [];
      this._emitter.removeListener(
        ListenerKeys.onPerformance,
        this.onPerformanceEvent.bind(this)
      );
    }
    onPerformanceEvent(entry) {
      if (this._observedNames.length === 0) {
        return;
      }
      let entryName2 = entry.entryType + "." + entry.name;
      if (this._observedNames.includes(entryName2) || this._observedNames.includes(
      entry.entryType)) {
        this._onPerformance(entry);
      }
    }
  };

  // src/modules/performance/performance.ts
  var ListenerKeys2 = {
    onSetup: "lynx.performance.timing.onSetup",
    onUpdate: "lynx.performance.timing.onUpdate"
  };
  var Performance = class {
    constructor(emitter, nativeApp) {
      this._emitter = emitter;
      this._generatePipelineOptions = nativeApp.generatePipelineOptions;
      this._onPipelineStart = nativeApp.onPipelineStart;
      this._markTiming = nativeApp.markPipelineTiming;
      this._profileStart = nativeApp.profileStart;
      this._profileEnd = nativeApp.profileEnd;
      this._profileMark = nativeApp.profileMark;
      this._profileFlowId = nativeApp.profileFlowId;
      this._isProfileRecording = nativeApp.isProfileRecording;
      this._bindPipelineIdWithTimingFlag = nativeApp.bindPipelineIdWithTimingFlag;
    }
    profileStart(traceName, option) {
      this._profileStart(traceName, option);
    }
    profileEnd() {
      this._profileEnd();
    }
    profileMark(traceName, option) {
      this._profileMark(traceName, option);
    }
    profileFlowId() {
      return this._profileFlowId();
    }
    createObserver(callback) {
      return new PerformanceObserver(this._emitter, callback);
    }
    isProfileRecording() {
      return this._isProfileRecording();
    }
    addTimingListener(listener) {
      this._emitter.addListener(ListenerKeys2.onSetup, listener.onSetup, listener);
      this._emitter.addListener(
        ListenerKeys2.onUpdate,
        listener.onUpdate,
        listener
      );
    }
    removeTimingListener(listener) {
      this._emitter.removeListener(ListenerKeys2.onSetup, listener.onSetup);
      this._emitter.removeListener(ListenerKeys2.onUpdate, listener.onUpdate);
    }
    removeAllTimingListener() {
      this._emitter.removeAllListeners(ListenerKeys2.onSetup);
      this._emitter.removeAllListeners(ListenerKeys2.onUpdate);
    }
    _initializeAndStartPipeline() {
      const pipelineOptions = this._generatePipelineOptions();
      if (pipelineOptions) {
        this._onPipelineStart(pipelineOptions.pipelineID);
      }
      return pipelineOptions;
    }
    _checkAndBindTimingFlag(pipelineOptions, data) {
      if (!pipelineOptions) {
        return;
      }
      const PerformanceTimingFlag = "__lynx_timing_flag";
      if (data[PerformanceTimingFlag]) {
        this._bindPipelineIdWithTimingFlag(
          pipelineOptions.pipelineID,
          data[PerformanceTimingFlag]
        );
        this._markTiming(pipelineOptions.pipelineID, "update_set_state_trigger");
        pipelineOptions.needTimestamps = true;
      }
    }
  };

  // src/modules/performance/index.ts
  var performance_default = Performance;

  // src/common/jsbi.ts
  var jsbi_default = nativeGlobal_default2.LynxJSBI;

  // src/util/cachedFunctionProxy.ts
  var CachedFunctionProxy = class _CachedFunctionProxy {
    constructor(obj) {
      this._cachedFunctions = {};
      for (const key in obj) {
        Object.defineProperty(this, key, {
          get() {
            if (this._cachedFunctions[key]) {
              return this._cachedFunctions[key];
            }
            const value = obj[key];
            if (typeof value === "function") {
              this._cachedFunctions[key] = value;
            }
            return value;
          }
        });
      }
    }
    static create(obj) {
      return new _CachedFunctionProxy(obj);
    }
  };

  // src/util/setup-promise.ts
  function getPromiseMaybePolyfill(setTimeout2, onUnhandled, clearTimeout, queueMicrotask = void 0, enableMicrotaskPromisePolyfill = false) {
    const { getPromise } = nativeGlobal_default2;
    if (typeof getPromise === "function") {
      const nextTick = enableMicrotaskPromisePolyfill ? queueMicrotask : (fn) => setTimeout2(
      fn, 0);
      return getPromise({ nextTick, setTimeout: setTimeout2, onUnhandled, clearTimeout });
    } else {
      return nativeGlobal_default2.Promise;
    }
  }

  // src/util/TraceEventDef.ts
  var TraceEventDef = class {
  };
  TraceEventDef.EXECUTE_LOADED_SCRIPT = "executeLoadedScript";

  // src/app/app.ts
  var _BaseApp = class _BaseApp {
    constructor(options, otherApp) {
      this.dataTypeSet = /* @__PURE__ */ new Set([
        "string",
        "number",
        "array",
        "object",
        "boolean",
        "null",
        "function"
      ]);
      this.removeInternalEventListenersCallbacks = [];
      /**
       * Set sourcemap release with a newly thrown error
       * @param {Error} error
       * The error thrown from the file that wants to set sourcemap release.
       * The top frame of `error.stack` **must be** the filename.
       * The `error.name` **must be** `'LynxGetSourceMapReleaseError'`.
       * The `error.message` **must be** the sourcemap release.
       *
       * @example
       * (function () {
       *   try {
       *     throw new Error(sourcemapRelease);
       *   } catch (e) {
       *     e.name = 'LynxGetSourceMapReleaseError';
       *     tt.setSourceMapRelease(e);
       *   }
       * })()
       */
      this.setSourceMapRelease = (error) => {
        this.Reporter.setSourceMapRelease(error);
      };
      this.getSourceMapRelease = (url) => {
        return this.Reporter.getSourceMapRelease(url);
      };
      this.setupGetTextInfoApi = () => {
        this._apiList["getTextInfo"] = (text, options) => {
          return this._textInfoManager.getTextInfo(text, options);
        };
      };
      this.setupExposureApi = () => {
        this._apiList["resumeExposure"] = () => {
          this._exposureManager.resumeExposure();
        };
        this._apiList["stopExposure"] = (options) => {
          this._exposureManager.stopExposure(
            options ? options : { sendEvent: true }
          );
        };
        this._apiList["setObserverFrameRate"] = (options) => {
          this._exposureManager.setObserverFrameRate(
            options ? options : { forPageRect: 20, forExposureCheck: 20 }
          );
        };
      };
      this.requestAnimationFrame = (callback) => this._nativeApp.requestAnimationFrame(
      callback);
      this.cancelAnimationFrame = (animationId) => this._nativeApp.cancelAnimationFrame(
      animationId);
      this.__removeInternalEventListeners = () => {
        this.removeInternalEventListenersCallbacks.forEach((f) => {
          f();
        });
      };
      this.initBase(options);
      this.initWithReusedApp(options, otherApp);
      this.addInternalEventListeners();
      nativeGlobal_default2["notifyRuntimeReadyOnRT" + this.nativeAppId] && nativeGlobal_default2["\
notifyRuntimeReadyOnRT" + this.nativeAppId](this.lynx);
    }
    initWithReusedApp(options, otherApp) {
      if (otherApp) {
        this._nativeApp = otherApp.nativeApp;
        this.sharedConsole = otherApp.sharedConsole;
        this.dynamicComponentExports = otherApp.dynamicComponentExports;
        this.loadedDynamicComponentsSet = otherApp.loadedDynamicComponentsSet;
        this._apiList = otherApp._apiList;
        this._intersectionObserverManager = otherApp._intersectionObserverManager;
        this._exposureManager = otherApp._exposureManager;
        this._textInfoManager = otherApp._textInfoManager;
        otherApp.GlobalEventEmitter.setCallLynxSetModule(
          this.__internal__callLynxSetModule.bind(this)
        );
        this.GlobalEventEmitter = otherApp.GlobalEventEmitter;
        this._aopManager = otherApp._aopManager;
        this.performance = otherApp.performance;
        this.modules = otherApp.modules;
        this._lazyCallableModules = otherApp._lazyCallableModules;
        otherApp.lynx.rebind(() => this);
        this.lynx = otherApp.lynx;
        otherApp.Reporter.rebind(() => this);
        this.Reporter = otherApp.Reporter;
        this.setTimeout = otherApp.setTimeout;
        this.setInterval = otherApp.setInterval;
        this.clearInterval = otherApp.clearInterval;
        this.clearTimeout = otherApp.clearTimeout;
        this.resolvedPromise = otherApp.resolvedPromise;
        this._createReadableStreamClass = otherApp._createReadableStreamClass;
        this._ReadableStreamClass = otherApp._ReadableStreamClass;
      } else {
        const { lynx } = options;
        this.setTimeout = this.nativeApp.setTimeout;
        this.setInterval = this.nativeApp.setInterval;
        this.clearInterval = this.nativeApp.clearInterval;
        this.clearTimeout = this.nativeApp.clearTimeout;
        this.modules = {};
        this._apiList = {};
        this._textInfoManager = new TextInfoManager(this.NativeModules);
        this.setupGetTextInfoApi();
        this._lazyCallableModules = /* @__PURE__ */ new Map();
        this._nativeApp = CachedFunctionProxy.create(
          this._nativeApp
        );
        this.sharedConsole = nativeConsole;
        this.dynamicComponentExports = {};
        this.loadedDynamicComponentsSet = /* @__PURE__ */ new Set();
        this._lazyCallableModules = /* @__PURE__ */ new Map();
        this.Reporter = new Reporter(
          () => this,
          () => this.nativeApp
        );
        this.GlobalEventEmitter = new event_default(
          this.__internal__callLynxSetModule.bind(this)
        );
        this._intersectionObserverManager = new IntersectionObserverManager(
          this.NativeModules
        );
        this._exposureManager = new ExposureManager(this.NativeModules);
        this.setupExposureApi();
        this._aopManager = new AopManager();
        this.beforePublishEvent = this._aopManager._beforePublishEvent;
        this.performance = new performance_default(
          this.GlobalEventEmitter,
          this.nativeApp
        );
        const promiseCtor = this.setupPromise(
          this.nativeApp.setTimeout,
          this.nativeApp.clearTimeout,
          lynx
        );
        this.lynx = this.createLynx(lynx, promiseCtor);
        this.setupJSModule();
        this.setupIntersectionApi();
        this.setupFetchAPI(promiseCtor);
      }
    }
    initBase(options) {
      const { nativeApp, params: params2 } = options;
      this.nativeAppId = nativeApp.id;
      this._params = params2;
      this._nativeApp = nativeApp;
      this.NativeModules = nativeApp.nativeModuleProxy;
      this.LynxUIMethodModule = nativeApp.nativeModuleProxy.LynxUIMethodModule;
      this.LynxTestModule = nativeApp.nativeModuleProxy.LynxTestModule;
      this.LynxResourceModule = nativeApp.nativeModuleProxy.LynxResourceModule;
      this.LynxAccessibilityModule = nativeApp.nativeModuleProxy.LynxAccessibilityModule;
      this.LynxSetModule = nativeApp.nativeModuleProxy.LynxSetModule;
    }
    /**
     * legacy sourcemap release use url default
     * used for backward compatibility
     *
     * new template should use setSourceMapRelease
     */
    set __sourcemap__release__(release) {
      let error = new Error();
      error.name = "LynxGetSourceMapReleaseError";
      error.message = release;
      error.stack = "at <anonymous> (".concat(_BaseApp.kDefaultSourceMapURL, ":1\
:1)");
      this.setSourceMapRelease(error);
    }
    destroy() {
      this.__removeInternalEventListeners();
      this._nativeApp = null;
      this._params = null;
      this._lazyCallableModules = null;
      this.GlobalEventEmitter = null;
    }
    registerModule(name, module2) {
      this._lazyCallableModules[name] = module2;
    }
    getJSModule(name) {
      return this._lazyCallableModules[name];
    }
    setupJSModule() {
      this.registerModule("GlobalEventEmitter", this.GlobalEventEmitter);
      this.registerModule("Reporter", this.Reporter);
    }
    setupFetchAPI(Promise2) {
      var _a3, _b2, _c;
      this._createReadableStreamClass = createReadableStreamClass;
      this._ReadableStreamClass = createReadableStreamClass(Promise2);
      const enableReadableStreamMemoryFix = (_c = (_b2 = (_a3 = this.params) == null ?
      void 0 : _a3.pageConfigSubset) == null ? void 0 : _b2.enableReadableStreamMemoryFix) !=
      null ? _c : true;
      if (!nativeGlobal_default2.Request) {
        nativeGlobal_default2.Request = Request;
      }
      if (!nativeGlobal_default2.Response) {
        nativeGlobal_default2.Response = Response;
      }
      if (!nativeGlobal_default2.ReadableStream) {
        if (!enableReadableStreamMemoryFix) {
          nativeGlobal_default2.ReadableStream = this._ReadableStreamClass;
          return;
        }
        let fixedPromise;
        nativeGlobal_default2.ReadableStream = createReadableStreamClass({
          getPromise: () => {
            var _a4;
            if (fixedPromise) {
              return fixedPromise;
            }
            const app = Object.values(nativeGlobal_default2.multiApps)[0];
            if (!((_a4 = app == null ? void 0 : app.lynx) == null ? void 0 : _a4.
            Promise)) {
              throw new Error("ReadableStream Promise is unavailable");
            }
            fixedPromise = app.lynx.Promise;
            return fixedPromise;
          }
        });
      }
    }
    __internal__callLynxSetModule(functionName, payload) {
      const nativeFunction = this.LynxSetModule[functionName];
      if (nativeFunction) {
        Function.prototype.apply.call(nativeFunction, void 0, payload);
      }
    }
    get nativeApp() {
      return this._nativeApp;
    }
    set nativeApp(nativeApp) {
      this._nativeApp = nativeApp;
    }
    /**
     * Re-evaluate this card's entry using its existing native loading context.
     * The framework must retire its previous lifetime before calling this method.
     * Module result caches are cleared; compiled factories remain reusable.
     * @param updateData - Data passed to the new card's reload initialization.
     * @param options - Options received from the native reload callback.
     * @returns Whether the new card loaded successfully.
     */
    reloadCard(updateData, options) {
      this.__removeInternalEventListeners();
      const cache = this.lynx.requireModule.cache;
      for (const path2 of Object.keys(cache)) {
        delete cache[path2];
      }
      this.lynx.loadScript.cache = {};
      return nativeGlobal_default2.loadCard(
        this.nativeApp,
        __spreadProps(__spreadValues({}, this.params), {
          updateData,
          processorName: options == null ? void 0 : options.processorName,
          isReload: true
        }),
        this.lynx.getNativeLynx()
      );
    }
    get params() {
      return this._params;
    }
    set apiList(api) {
      this._apiList = __spreadValues(__spreadValues({}, this._apiList), api);
    }
    setupIntersectionApi() {
      let self2 = this;
      this._apiList["createIntersectionObserver"] = function(component, options) {
        const { componentId = "" } = component;
        return self2._intersectionObserverManager.createIntersectionObserver(
          componentId,
          options
        );
      };
      this.lynx["createIntersectionObserver"] = this._apiList["createIntersectio\
nObserver"];
    }
    onIntersectionObserverEvent(observerId, callbackId, data) {
      const observer = this._intersectionObserverManager.getObserver(observerId);
      if (observer) {
        observer.invokeCallback(callbackId, data);
      }
    }
    reportError(error) {
      return this.lynx.reportError(error);
    }
    handleError(error, originError, errorLevel) {
      reportError(error, this.nativeApp, {
        originError,
        getSourceMapRelease: this.getSourceMapRelease,
        errorLevel
      });
    }
    handleUserError(error, outerCause, errorLevel, prefix) {
      let { message, name, stack, cause } = error || {};
      if (!message) {
        ({ message, name, stack } = new Error(JSON.stringify(error)));
      }
      cause = cause != null ? cause : outerCause;
      const userError = new UserRuntimeError(
        prefix ? "".concat(prefix, " ").concat(name, ": ").concat(message) : "".
        concat(name, ": ").concat(message),
        stack
      );
      userError.cause = cause;
      this.handleError(userError, error, errorLevel);
    }
    /**
     * @internal
     */
    handleInternalError(error, cause) {
      let { message, name, stack } = error || {};
      if (!message) {
        ({ message, name, stack } = new Error(JSON.stringify(error)));
      }
      const internalError = new InternalRuntimeError(
        "".concat(name, ": ").concat(message),
        stack
      );
      internalError.cause = cause;
      this.handleError(internalError, error);
    }
    /**
     * Get a external env with boolean value.
     * The same as `base::LynxEnv::GetInstance().GetBoolEnv`
     *
     * @param {EnvKey} key The {@link EnvKey}, should be placed in `lynx_env.h`
     */
    getBoolEnv(key) {
      const env = this.nativeApp.getEnv(key);
      return (env == null ? void 0 : env.toLowerCase()) === "true";
    }
    /**
     * @internal
     * Execute the loaded JS module ,  Called by {@link requireModule} & {@link requireModuleAsync}
     * @throws {UserRuntimeError} when loading or evaluating failed
     * @throws {Error} when executing failed
     */
    _$executeInit(exports, {
      path: path2,
      entryName: entryName2,
      shouldCacheFactory = true,
      cacheKey
    }) {
      let factory;
      if (exports && exports.init) {
        factory = exports.init.bind(exports);
      } else if (nativeGlobal_default2.initBundle) {
        factory = nativeGlobal_default2.initBundle.bind(nativeGlobal_default2.initBundle);
        delete nativeGlobal_default2.initBundle;
      } else {
        throw new UserRuntimeError(
          "load failed. path:".concat(path2, ",entryName:").concat(entryName2)
        );
      }
      try {
        this.lynx.performance.profileStart(TraceEventDef.EXECUTE_LOADED_SCRIPT, {
          args: { path: path2 }
        });
        const ret = factory({ tt: this });
        if (shouldCacheFactory) {
          _BaseApp._$factoryCache[path2] = factory;
        }
        addLoadScriptCache(cacheKey, exports);
        return ret;
      } finally {
        this.lynx.performance.profileEnd();
      }
    }
    /**
     * @internal
     * Used to load the json module. Called by {@link requireModule} & {@link requireModuleAsync}
     * @param content
     * @param path
     * @private
     */
    _$executeJSON(content, { path: path2 }) {
      const ret = JSON.parse(content);
      const init = () => ret;
      _BaseApp._$factoryCache[path2] = init;
      return ret;
    }
    requireModule(path2, entryName2, options) {
      const init = _BaseApp._$factoryCache[path2];
      if (this.shouldUseModuleCache() && init) {
        return this._$executeInit({ init }, { path: path2, entryName: entryName2 });
      }
      if (path2.split("?")[0].endsWith(".json")) {
        const content = this.nativeApp.readScript(path2, __spreadValues({
          dynamicComponentEntry: entryName2 != null ? entryName2 : DEFAULT_ENTRY
        }, options));
        return this._$executeJSON(content, { path: path2, entryName: entryName2 });
      }
      const cacheKey = this.getLoadScriptCacheKey(
        path2,
        entryName2,
        this.params.srcName
      );
      const cache = tryGetLoadScriptCache(cacheKey);
      if (cache) {
        return this._$executeInit(cache, {
          path: path2,
          entryName: entryName2
        });
      } else {
        const exports = this.nativeApp.loadScript(path2, entryName2, options);
        return this._$executeInit(exports, { path: path2, entryName: entryName2,
        cacheKey });
      }
    }
    requireModuleAsync(path2, callback) {
      const init = _BaseApp._$factoryCache[path2];
      if (this.shouldUseModuleCache() && init) {
        callback(null, this._$executeInit({ init }, { path: path2 }));
        return;
      }
      if (path2.split("?")[0].endsWith(".json")) {
        try {
          const content = this.nativeApp.readScript(path2);
          const ret = this._$executeJSON(content, { path: path2 });
          callback(null, ret);
        } catch (e) {
          callback(e);
        }
        return;
      }
      const cacheKey = this.getLoadScriptCacheKey(
        path2,
        void 0,
        this.params.srcName
      );
      const cache = tryGetLoadScriptCache(cacheKey);
      if (cache) {
        try {
          return callback(
            null,
            this._$executeInit(cache, { path: path2 })
          );
        } catch (e) {
          callback(e);
        }
      }
      const error = new Error();
      this.nativeApp.loadScriptAsync(path2, (message, exports) => {
        if (message) {
          error.message = message;
          return callback(error);
        }
        try {
          return callback(null, this._$executeInit(exports, { path: path2, cacheKey }));
        } catch (e) {
          return callback(e);
        }
      });
    }
    require(path, params) {
      const that = this;
      if (typeof path !== "string") {
        throw new Error("require args must be a string");
      }
      const entryName = params && params.dynamicComponentEntry ? params.dynamicComponentEntry :
      DEFAULT_ENTRY;
      if (!that.modules[entryName]) {
        that.modules[entryName] = {};
      }
      let module = that.modules[entryName][path];
      if (!module) {
        try {
          const tt = that;
          const jsContent = that._nativeApp.readScript(path, {
            dynamicComponentEntry: entryName
          });
          eval(jsContent);
          module = that.modules[entryName][path];
        } catch (e) {
          this.handleError(
            new UserRuntimeError(
              "eval user: ".concat(that._nativeApp.id, " error: ").concat(e.message),
              e.stack
            ),
            e
          );
        }
        if (!that.modules[entryName][path]) {
          throw new Error(
            "module ".concat(path, " in ").concat(entryName, " is not defined in\
 card: ").concat(that._nativeApp.id)
          );
        }
      }
      if (!module.hasRun) {
        const { factory } = module;
        const _module = {
          exports: {}
        };
        let res;
        module.hasRun = true;
        module.exports = _module.exports;
        if (typeof factory === "function") {
          const inRequireCopy = inRequire.call(that, path);
          const tt2 = that;
          res = factory(
            inRequireCopy,
            _module,
            _module.exports,
            that.Card.bind(tt2),
            that.setTimeout,
            that.setInterval,
            that.clearInterval,
            that.clearTimeout,
            that.NativeModules,
            that._apiList,
            that.sharedConsole,
            that.Component.bind(tt2),
            params == null ? void 0 : params.ReactLynx,
            that.nativeAppId,
            that.Behavior.bind(tt2),
            jsbi_default,
            that.lynx,
            void 0,
            // window
            void 0,
            // document
            void 0,
            // frames
            void 0,
            // self
            void 0,
            // location
            void 0,
            // navigator
            void 0,
            // localStorage
            void 0,
            // history
            void 0,
            // Caches
            void 0,
            // screen
            void 0,
            // alert
            void 0,
            // confirm
            void 0,
            // prompt
            that.lynx.fetch,
            // fetch
            void 0,
            // XMLHttpRequest
            void 0,
            // WebSocket
            void 0,
            // webkit
            void 0,
            // Reporter
            void 0,
            // print
            void 0,
            // global
            that.requestAnimationFrame,
            that.cancelAnimationFrame
          );
          module.exports = _module.exports || res;
        }
      }
      return module.exports;
    }
    define(path2, factory, entryName2) {
      entryName2 = entryName2 ? entryName2 : DEFAULT_ENTRY;
      if (!this.modules[entryName2]) {
        this.modules[entryName2] = {};
      }
      this.modules[entryName2][path2] = {
        hasRun: false,
        factory: factory.bind(this)
      };
    }
    loadScript(url, options) {
      const { bundleName = DEFAULT_ENTRY, useModuleWrapper = false } = options ||
      {};
      const cacheKey = this.getLoadScriptCacheKey(
        url,
        bundleName,
        this.params.srcName,
        true
      );
      let exports = tryGetLoadScriptCache(cacheKey);
      if (!this.shouldUseModuleCache() || !exports) {
        let maybeExports = this.lynx.getNativeLynx().loadScript(url, options);
        if (maybeExports && typeof maybeExports.init === "function") {
          exports = maybeExports;
        } else if (useModuleWrapper && maybeExports && typeof maybeExports === "\
function") {
          exports = maybeExports;
        } else {
          return maybeExports;
        }
      }
      if (useModuleWrapper) {
        const module2 = { exports: {} };
        let that2 = this;
        const inRequireCopy = inRequire.call(that2, url);
        const args = [
          inRequireCopy,
          module2,
          module2.exports,
          that2.setTimeout,
          that2.setInterval,
          that2.clearInterval,
          that2.clearTimeout,
          that2.NativeModules,
          that2.sharedConsole,
          that2.nativeAppId,
          jsbi_default,
          that2.lynx,
          that2.requestAnimationFrame,
          that2.cancelAnimationFrame,
          that2.lynx.fetch
        ];
        exports.apply(module2.exports, args);
        addLoadScriptCache(cacheKey, exports);
        return module2.exports;
      } else {
        return this._$executeInit(exports, {
          path: url,
          entryName: options == null ? void 0 : options.bundleName,
          shouldCacheFactory: false,
          cacheKey
        });
      }
    }
    /**
     * Call By Native js_app
     * @internal
     * @param module
     * @param method
     * @param args
     */
    callFunction(module2, method, args) {
      try {
        const moduleMethods = this.getJSModule(module2);
        if (typeof moduleMethods[method] === "function") {
          moduleMethods[method].apply(moduleMethods, args);
        }
      } catch (e) {
        this.handleUserError(e, { by: "".concat(module2, ".").concat(method) });
      }
    }
    /**
     * Call By Native js_app
     * @internal
     * @param {never} _ Used for backward compatiblity, DO NOT USE.
     * @param {Error} error the Error object emit by native.
     */
    onAppError(_, error) {
      this.handleInternalError(error);
    }
    saveDynamicComponentExports(componentUrl, moduleExports) {
      this.dynamicComponentExports[componentUrl] = moduleExports;
    }
    getDynamicComponentExports(componentUrl) {
      return this.dynamicComponentExports[componentUrl];
    }
    Component(...args) {
    }
    Card(...args) {
    }
    Behavior(...args) {
    }
    /**
     * @param setTimeout
     */
    wrapReport(setTimeout2, desc) {
      const that2 = this;
      function wrapReport(fn) {
        return function wrapReportInner(...args) {
          try {
            return fn.apply(this, args);
          } catch (e) {
            that2.handleUserError(e, { by: desc });
          }
        };
      }
      return function WrapTimeout(fn, ...args) {
        return Function.prototype.apply.call(setTimeout2, void 0, [
          wrapReport(fn),
          ...args
        ]);
      };
    }
    setupPromise(setTimeout2, clearTimeout, lynx) {
      var _a3, _b2, _c, _d, _e;
      const enablePromiseMemoryFix = (_b2 = (_a3 = this.params.pageConfigSubset) ==
      null ? void 0 : _a3.enablePromiseMemoryFix) != null ? _b2 : true;
      const nativeAppId = this.nativeAppId;
      const onUnhandled = enablePromiseMemoryFix ? (id, reason) => {
        try {
          if (reason) {
            if (!reason.stack) {
              reason = new Error(JSON.stringify(reason));
            }
            reason.name = "unhandled rejection";
            const app = nativeGlobal_default2.multiApps[nativeAppId];
            if (app) {
              app.handleUserError(reason);
            }
          }
        } catch (err) {
        }
      } : (id, reason) => {
        try {
          if (reason) {
            if (!reason.stack) {
              reason = new Error(JSON.stringify(reason));
            }
            reason.name = "unhandled rejection";
            this.handleUserError(reason);
          }
        } catch (err) {
        }
      };
      const PromiseConstructor = getPromiseMaybePolyfill(
        setTimeout2,
        onUnhandled,
        clearTimeout,
        lynx.queueMicrotask,
        (_e = (_d = (_c = this._params) == null ? void 0 : _c.pageConfigSubset) ==
        null ? void 0 : _d.enableMicrotaskPromisePolyfill) != null ? _e : false
      );
      this.resolvedPromise = PromiseConstructor.resolve();
      return PromiseConstructor;
    }
    addInternalEventListener(contextProxyType, type, listener) {
      this.contextProxyTypeToMethod[contextProxyType]().addEventListener(
        type,
        listener
      );
      this.removeInternalEventListenersCallbacks.push(() => {
        this.contextProxyTypeToMethod[contextProxyType]().removeEventListener(
          type,
          listener
        );
      });
    }
    addInternalEventListeners() {
      if (!this.contextProxyTypeToMethod) {
        this.contextProxyTypeToMethod = {
          [0 /* CoreContext */]: () => this.lynx.getCoreContext(),
          [1 /* DevTool */]: () => this.lynx.getDevtool(),
          [2 /* JSContext */]: () => this.lynx.getJSContext(),
          [3 /* UIContext */]: () => this.lynx.getUIContext(),
          [4 /* Native */]: () => this.lynx.getNative(),
          [5 /* Engine */]: () => this.lynx.getEngine()
        };
      }
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnNativeAppReady" /* ON_NATIVE_APP_READY */,
        () => {
          this.onNativeAppReady();
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__NotifyGlobalPropsUpdated" /* NOTIFY_GLOBAL_PROPS_UPDATED */,
        (event) => {
          this.updateGlobalProps(event.data);
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnLifecycleEvent" /* ON_LIFECYCLE_EVENT */,
        (event) => {
          this.OnLifecycleEvent(event.data);
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnAppFirstScreen" /* ON_APP_FIRST_SCREEN */,
        () => {
          this.onAppFirstScreen();
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnDynamicJSSourcePrepared" /* ON_DYNAMIC_JS_SOURCE_PREPARED */,
        (event) => {
          nativeGlobal_default2.loadDynamicComponent(this, event.data);
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnAppEnterForeground" /* ON_APP_ENTER_FOREGROUND */,
        () => {
          this.onAppEnterForeground();
        }
      );
      this.addInternalEventListener(
        0 /* CoreContext */,
        "__OnAppEnterBackground" /* ON_APP_ENTER_BACKGROUND */,
        () => {
          this.onAppEnterBackground();
        }
      );
    }
    getLoadScriptCacheKey(path2, entryName2, templateUrl, ignoreConfig = false) {
      var _a3, _b2;
      if (!templateUrl || !this.shouldUseModuleCache() || !((_b2 = (_a3 = this.params) ==
      null ? void 0 : _a3.pageConfigSubset) == null ? void 0 : _b2.enableReuseLoadScriptExports) &&
      !ignoreConfig) {
        return void 0;
      }
      let cacheKey = (entryName2 ? entryName2 : DEFAULT_ENTRY) + path2;
      if (path2 === APP_SERVICE_NAME || path2.startsWith("/") || path2.startsWith(
      "lynx_assets")) {
        cacheKey = templateUrl + cacheKey;
      }
      return cacheKey;
    }
    shouldUseModuleCache() {
      return false;
    }
    isModuleCacheDisabled() {
      return typeof __lynxDisableModuleCache !== "undefined" && __lynxDisableModuleCache ===
      true;
    }
    /**
     *  override by subclass
     * @param newData
     */
    updateGlobalProps(newData) {
    }
    /**
     *  override by subclass
     * @param newData
     */
    OnLifecycleEvent(args) {
    }
    /**
     *  override by subclass
     * @param newData
     */
    onNativeAppReady() {
    }
    /**
     *  override by subclass
     * @param newData
     */
    onAppFirstScreen() {
    }
    /**
     *  override by subclass
     * @param newData
     */
    onAppEnterBackground() {
    }
    /**
     *  override by subclass
     * @param newData
     */
    onAppEnterForeground() {
    }
  };
  _BaseApp.kDefaultSourceMapURL = "default";
  _BaseApp.kGetSourceMapReleaseErrorName = SOURCE_MAP_RELEASE_ERROR_NAME;
  /**
   * @internal
   * @static
   * The LynxGroup level cache for requireModule , {@link registerModule}
   */
  _BaseApp._$factoryCache = {};
  /**
   * @internal
   * @static
   * The LynxGroup level cache for loadScript
   */
  _BaseApp._$loadScriptCache = {};
  var BaseApp = _BaseApp;
  function pathProcess(path2) {
    const match = path2.match(/(.*)\/([^/]+)?$/);
    return (match == null ? void 0 : match[1]) ? match[1] : "./";
  }
  function inRequire(path2) {
    const that2 = this;
    const pwd = pathProcess(path2);
    return function(path3) {
      const t = [];
      const r = "".concat(pwd, "/").concat(path3).split("/");
      const i = r.length;
      if (typeof path3 !== "string") {
        throw new Error("require args must be a string");
      }
      for (let o = 0; o < i; ++o) {
        const a = r[o];
        if (a !== "" && a !== ".") {
          if (a === "..") {
            if (t.length === 0) {
              throw new Error(
                "can't find module ".concat(path3, " in app: ").concat(that2._nativeApp.
                id)
              );
            }
            t.pop();
          } else {
            o + 1 < i && r[o + 1] === ".." ? o++ : t.push(a);
          }
        }
      }
      let c = t.join("/");
      return c.endsWith(".js") || (c += ".js"), that2.require(c);
    };
  }
  function tryGetLoadScriptCache(cacheKey) {
    if (!cacheKey) {
      return void 0;
    }
    return BaseApp._$loadScriptCache[cacheKey];
  }
  function addLoadScriptCache(cacheKey, exports) {
    if (!cacheKey || !exports) {
      return;
    }
    BaseApp._$loadScriptCache[cacheKey] = exports;
  }

  // src/react/reactApp.ts
  var ReactApp = class extends BaseApp {
    createLynx(nativeLynx, promiseCtor) {
      const lynx_proxy = CachedFunctionProxy.create(nativeLynx);
      return new Lynx(
        () => this.nativeApp,
        () => this,
        promiseCtor,
        () => lynx_proxy
      );
    }
    callBeforePublishEvent(eventData) {
      if (this._aopManager._beforePublishEvent.getEventsSize(eventData.type) !==
      0) {
        const copyData = __spreadValues({}, eventData);
        try {
          this._aopManager._beforePublishEvent.emit(copyData.type, [copyData]);
        } catch (e) {
          this.handleUserError(e, {
            by: "callBeforePublishEvent",
            type: copyData.type
          });
        }
      }
    }
  };

  // src/standalone/StandaloneApp.ts
  var StandaloneApp = class extends BaseApp {
    constructor(options, params2) {
      super(options, void 0);
      try {
        if (params2.srcName) {
          delete this.lynx.requireModule.cache[params2.srcName];
          delete BaseApp._$factoryCache[params2.srcName];
          this.lynx.requireModule(params2.srcName, DEFAULT_ENTRY);
          this.dataTypeSet.add("undefined");
        }
      } catch (e) {
        this.handleUserError(e);
      }
    }
    createLynx(nativeLynx, promise) {
      const lynx_proxy = CachedFunctionProxy.create(nativeLynx);
      return new Lynx(
        () => this.nativeApp,
        () => this,
        promise,
        () => lynx_proxy
      );
    }
  };

  // src/appManager.ts
  function loadCard(nativeApp, params2, lynx) {
    var _a3;
    const { id } = nativeApp;
    const { cardType } = params2;
    alog("load card native app id: ".concat(id));
    let loadSuccess = true;
    let tt2;
    try {
      if (cardType == "standalone") {
        tt2 = new StandaloneApp({ nativeApp, params: params2, lynx }, params2);
      } else {
        tt2 = new ReactApp(
          {
            nativeApp,
            params: params2,
            lynx
          },
          (_a3 = nativeGlobal_default2) == null ? void 0 : _a3.multiApps[id]
        );
      }
      nativeGlobal_default2.currentAppId = id;
      nativeGlobal_default2.multiApps[id] = tt2;
      if (cardType === "standalone") {
        nativeApp.setCard(tt2);
        return true;
      }
      alog(
        "load card native app load app-service.js params.bundleSupportLoadScript\
 ".concat(params2.bundleSupportLoadScript)
      );
      loadSuccess = true;
      try {
        delete tt2.lynx.requireModule.cache[APP_SERVICE_NAME];
        delete BaseApp._$factoryCache[APP_SERVICE_NAME];
        tt2.lynx.requireModule(APP_SERVICE_NAME, DEFAULT_ENTRY);
        if (tt2.lynx._switches["allowUndefinedInNativeDataTypeSet"]) {
          tt2.dataTypeSet.add("undefined");
        }
      } catch (e) {
        loadSuccess = false;
        tt2.handleUserError(e, void 0, void 0, "loadCard failed");
      }
      nativeApp.setCard(tt2);
    } catch (e) {
      handleLoadCardError(nativeApp, e);
      loadSuccess = false;
    }
    return loadSuccess;
  }
  function destroyCard(id) {
    alog("destroy ".concat(id));
    const appInstance = nativeGlobal_default2.multiApps[id];
    appInstance.destroy();
    delete nativeGlobal_default2.multiApps[id];
  }
  function callDestroyLifetimeFun(id) {
    alog("callDestroyLifetimeFun ".concat(id));
    const appInstance = nativeGlobal_default2.multiApps[id];
    appInstance.callDestroyLifetimeFun();
  }
  function loadDynamicComponent(tt2, componentUrl) {
    if (tt2.loadedDynamicComponentsSet.has(componentUrl)) {
      return tt2.getDynamicComponentExports(componentUrl);
    }
    const preEntry = nativeGlobal_default2.globDynamicComponentEntry;
    nativeGlobal_default2.globDynamicComponentEntry = componentUrl;
    try {
      delete tt2.lynx.requireModule.cache[APP_SERVICE_NAME];
      delete BaseApp._$factoryCache[APP_SERVICE_NAME];
      const ret = tt2.lynx.requireModule(APP_SERVICE_NAME, componentUrl);
      tt2.saveDynamicComponentExports(componentUrl, ret);
      tt2.loadedDynamicComponentsSet.add(componentUrl);
      return ret;
    } catch (error) {
      tt2.handleUserError(error);
    } finally {
      nativeGlobal_default2.globDynamicComponentEntry = preEntry;
    }
  }
  function handleLoadCardError(nativeApp, error, cause) {
    let { message, name, stack } = error || {};
    if (!message) {
      ({ message, name, stack } = new Error(JSON.stringify(error)));
    }
    const internalError = new InternalRuntimeError(
      "loadCard failed ".concat(name, ": ").concat(message),
      stack
    );
    internalError.cause = cause;
    reportError(internalError, nativeApp, {
      originError: error,
      getSourceMapRelease: (url) => {
        let ret = nativeApp.__GetSourceMapRelease(url);
        if (!ret) {
          return nativeApp.__GetSourceMapRelease(BaseApp.kDefaultSourceMapURL);
        }
      }
    });
  }

  // src/polyfill/arraybuffer.ts
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var lookup = new Uint8Array(256);
  for (let i = 0; i < chars.length; i++) {
    lookup[chars.charCodeAt(i)] = i;
  }
  function arrayBufferToBase64(buffer) {
    var bytes = new Uint8Array(buffer);
    var i;
    var len = bytes.length;
    var base64 = "";
    for (i = 0; i < len; i += 3) {
      base64 += chars[bytes[i] >> 2];
      base64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];
      base64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];
      base64 += chars[bytes[i + 2] & 63];
    }
    if (len % 3 === 2) {
      base64 = base64.substring(0, base64.length - 1) + "=";
    } else if (len % 3 === 1) {
      base64 = base64.substring(0, base64.length - 2) + "==";
    }
    return base64;
  }
  function base64ToArrayBuffer(base64) {
    let bufferLength = base64.length * 0.75;
    const len = base64.length;
    let i;
    let p = 0;
    let encoded1;
    let encoded2;
    let encoded3;
    let encoded4;
    if (base64[base64.length - 1] === "=") {
      bufferLength--;
      if (base64[base64.length - 2] === "=") {
        bufferLength--;
      }
    }
    let arraybuffer = new ArrayBuffer(bufferLength);
    let bytes = new Uint8Array(arraybuffer);
    for (i = 0; i < len; i += 4) {
      encoded1 = lookup[base64.charCodeAt(i)];
      encoded2 = lookup[base64.charCodeAt(i + 1)];
      encoded3 = lookup[base64.charCodeAt(i + 2)];
      encoded4 = lookup[base64.charCodeAt(i + 3)];
      bytes[p++] = encoded1 << 2 | encoded2 >> 4;
      bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
      bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
    }
    return arraybuffer;
  }

  // src/index.card.ts
  nativeGlobal_default2.loadCard = loadCard;
  nativeGlobal_default2.destroyCard = destroyCard;
  nativeGlobal_default2.callDestroyLifetimeFun = callDestroyLifetimeFun;
  nativeGlobal_default2.loadDynamicComponent = loadDynamicComponent;
  nativeGlobal_default2.__createEventEmitter = createEventEmitter;
  nativeGlobal_default2.__lynxArrayBufferToBase64 = arrayBufferToBase64;
  nativeGlobal_default2.__lynxBase64ToArrayBuffer = base64ToArrayBuffer;
  nativeGlobal_default2.LynxSDKCore = {
    report: legacyReportError,
    reportInner: wrapInnerFunction,
    reportUser: wrapUserFunction
  };
  nativeGlobal_default2.Headers = Headers;
  nativeGlobal_default2.AbortController = AbortController;
  nativeGlobal_default2.AbortSignal = AbortSignal;
  nativeGlobal_default2.URL = URL;
  URLSearchParamsPolyfill(nativeGlobal_default2);
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2dsb2JhbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZmFpbHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2Rlc2NyaXB0b3JzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtcHJvcGVydHktaXMtZW51bWVyYWJsZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5LWRlc2NyaXB0b3IuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NsYXNzb2YtcmF3LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pbmRleGVkLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaXMtb2JqZWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1wcmltaXRpdmUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2hhcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZG9jdW1lbnQtY3JlYXRlLWVsZW1lbnQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2llOC1kb20tZGVmaW5lLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LW93bi1wcm9wZXJ0eS1kZXNjcmlwdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hbi1vYmplY3QuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2V0LWdsb2JhbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2hhcmVkLXN0b3JlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pbnNwZWN0LXNvdXJjZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvbmF0aXZlLXdlYWstbWFwLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1wdXJlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zaGFyZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3VpZC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2hhcmVkLWtleS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaGlkZGVuLWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWRlZmluZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvcGF0aC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbnRlZ2VyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1sZW5ndGguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3RvLWFic29sdXRlLWluZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1pbmNsdWRlcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWtleXMtaW50ZXJuYWwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2VudW0tYnVnLWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LW5hbWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LW93bi1wcm9wZXJ0eS1zeW1ib2xzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vd24ta2V5cy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY29weS1jb25zdHJ1Y3Rvci1wcm9wZXJ0aWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1mb3JjZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2V4cG9ydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnN5bWJvbC5kZXNjcmlwdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdXNlLXN5bWJvbC1hcy11aWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbC13cmFwcGVkLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9kZWZpbmUtd2VsbC1rbm93bi1zeW1ib2wuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuYXN5bmMtaXRlcmF0b3IuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wubWF0Y2gtYWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYS1mdW5jdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZnVuY3Rpb24tYmluZC1jb250ZXh0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9mbGF0dGVuLWludG8tYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3RvLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYXJyYXktc3BlY2llcy1jcmVhdGUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS5mbGF0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuZmxhdC1tYXAuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS5yZXZlcnNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1tZXRob2QtaXMtc3RyaWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuc29ydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydGllcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaHRtbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWNyZWF0ZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYWRkLXRvLXVuc2NvcGFibGVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkudW5zY29wYWJsZXMuZmxhdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LnVuc2NvcGFibGVzLmZsYXQtbWFwLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1idWZmZXItbmF0aXZlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWRlZmluZS1hbGwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2FuLWluc3RhbmNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaWVlZTc1NC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY29ycmVjdC1wcm90b3R5cGUtZ2V0dGVyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LXByb3RvdHlwZS1vZi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYS1wb3NzaWJsZS1wcm90b3R5cGUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1zZXQtcHJvdG90eXBlLW9mLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1maWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zZXQtdG8tc3RyaW5nLXRhZy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zZXQtc3BlY2llcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LWJ1ZmZlci5jb25zdHJ1Y3Rvci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3BlY2llcy1jb25zdHJ1Y3Rvci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LWJ1ZmZlci5zbGljZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmdsb2JhbC10aGlzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuanNvbi5zdHJpbmdpZnkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2l0ZXJhdG9ycy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaXMtYXJyYXktaXRlcmF0b3ItbWV0aG9kLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1zdHJpbmctdGFnLXN1cHBvcnQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NsYXNzb2YuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2dldC1pdGVyYXRvci1tZXRob2QuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NhbGwtd2l0aC1zYWZlLWl0ZXJhdGlvbi1jbG9zaW5nLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pdGVyYXRlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5vYmplY3QuZnJvbS1lbnRyaWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pdGVyYXRvcnMtY29yZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY3JlYXRlLWl0ZXJhdG9yLWNvbnN0cnVjdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1yZWdleHAuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1mbGFncy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3RyaW5nLW11bHRpYnl0ZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYWR2YW5jZS1zdHJpbmctaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcubWF0Y2gtYWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWdleHAtc3RpY2t5LWhlbHBlcnMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1leGVjLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMucmVnZXhwLmV4ZWMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1leGVjLWFic3RyYWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnJlcGxhY2UuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3doaXRlc3BhY2VzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zdHJpbmctdHJpbS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3RyaW5nLXRyaW0tZm9yY2VkLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcudHJpbS1lbmQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcudHJpbS1zdGFydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY2hlY2stY29ycmVjdG5lc3Mtb2YtaXRlcmF0aW9uLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcnMtcmVxdWlyZS13cmFwcGVycy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdG8tcG9zaXRpdmUtaW50ZWdlci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdG8tb2Zmc2V0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1pdGVyYXRpb24uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2luaGVyaXQtaWYtcmVxdWlyZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZmxvYXQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmZsb2F0NjQtYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQ4LWFycmF5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuaW50MTYtYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQ4LWFycmF5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDgtY2xhbXBlZC1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQxNi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmZyb20uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5vZi5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL2NvcmUuanMiLCAiLi4vLi4vbHlueC1wcm9taXNlL3NyYy9lczYtZXh0ZW5zaW9ucy5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL3JlamVjdGlvbi10cmFja2luZy5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9yZWdlbmVyYXRvci1ydW50aW1lQDAuMTMuNy9ub2RlX21vZHVsZXMvcmVnZW5lcmF0b3ItcnVudGltZS9ydW50aW1lLmpzIiwgIi4uLy4uL2x5bngtcG9seWZpbGwvc3JjL2luZGV4LmpzIiwgIi4uL3NyYy9pbmRleC5idWlsZC50cyIsICIuLi8uLi9seW54LXJ1bnRpbWUtc2hhcmVkL3NyYy9uYXRpdmVHbG9iYWwudHMiLCAiLi4vLi4vbHlueC1ydW50aW1lLXNoYXJlZC9zcmMvdXRpbHMudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L2Vycm9ycy50cyIsICIuLi9zcmMvY29tbW9uL2NvbnN0YW50cy50cyIsICIuLi9zcmMvbW9kdWxlcy9zaGFyZWREYXRhL1NoYXJlRGF0YVN1YmplY3QudHMiLCAiLi4vc3JjL2NvbW1vbi9uYXRpdmVHbG9iYWwudHMiLCAiLi4vc3JjL2NvbW1vbi9sb2cudHMiLCAiLi4vc3JjL2NvbW1vbi92ZXJzaW9uLnRzIiwgIi4uL3NyYy9tb2R1bGVzL3JlcG9ydC9yZXBvcnQtZXJyb3IudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L3dyYXBwZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L3JlcG9ydGVyLnRzIiwgIi4uL3NyYy9tb2R1bGVzL2FuaW1hdGlvbi9hbmltYXRpb24udHMiLCAiLi4vc3JjL21vZHVsZXMvYW5pbWF0aW9uL2VmZmVjdC50cyIsICIuLi9zcmMvbW9kdWxlcy9hbmltYXRpb24vYW5pbWF0aW9uVjIudHMiLCAiLi4vc3JjL21vZHVsZXMvZWxlbWVudC9lbGVtZW50LnRzIiwgIi4uL3NyYy9tb2R1bGVzL2VsZW1lbnQvaW5kZXgudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVGV4dERlY29kZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVGV4dEVuY29kZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZXZlbnQvZXZlbnRFbWl0dGVyLnRzIiwgIi4uL3NyYy9tb2R1bGVzL2V2ZW50L2FvcC50cyIsICIuLi9zcmMvbW9kdWxlcy9ldmVudC9pbmRleC50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9SZWFkYWJsZVN0cmVhbS50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9Cb2R5TWl4aW4udHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvSGVhZGVycy50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9BYm9ydENvbnRyb2xsZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvUmVxdWVzdC50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9SZXNwb25zZS50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9VUkwuanMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVXJsU2VhcmNoUGFyYW1zUG9seWZpbGwuanMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvRXZlbnRTb3VyY2UudHMiLCAiLi4vc3JjL21vZHVsZXMvc2VsZWN0b3JRdWVyeS9TZWxlY3RvclF1ZXJ5LnRzIiwgIi4uL3NyYy9seW54L2x5bngudHMiLCAiLi4vc3JjL21vZHVsZXMvbmF0aXZlTW9kdWxlcy90ZXh0SW5mby50cyIsICIuLi9zcmMvbW9kdWxlcy9uYXRpdmVNb2R1bGVzL2V4cG9zdXJlLnRzIiwgIi4uL3NyYy9tb2R1bGVzL25hdGl2ZU1vZHVsZXMvaW50ZXJzZWN0aW9uT2JzZXJ2ZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvcGVyZm9ybWFuY2UvcGVyZm9ybWFuY2VPYnNlcnZlci50cyIsICIuLi9zcmMvbW9kdWxlcy9wZXJmb3JtYW5jZS9wZXJmb3JtYW5jZS50cyIsICIuLi9zcmMvbW9kdWxlcy9wZXJmb3JtYW5jZS9pbmRleC50cyIsICIuLi9zcmMvY29tbW9uL2pzYmkudHMiLCAiLi4vc3JjL3V0aWwvY2FjaGVkRnVuY3Rpb25Qcm94eS50cyIsICIuLi9zcmMvdXRpbC9zZXR1cC1wcm9taXNlLnRzIiwgIi4uL3NyYy91dGlsL1RyYWNlRXZlbnREZWYudHMiLCAiLi4vc3JjL2FwcC9hcHAudHMiLCAiLi4vc3JjL3JlYWN0L3JlYWN0QXBwLnRzIiwgIi4uL3NyYy9zdGFuZGFsb25lL1N0YW5kYWxvbmVBcHAudHMiLCAiLi4vc3JjL2FwcE1hbmFnZXIudHMiLCAiLi4vc3JjL3BvbHlmaWxsL2FycmF5YnVmZmVyLnRzIiwgIi4uL3NyYy9pbmRleC5jYXJkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ2YXIgY2hlY2sgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGl0ICYmIGl0Lk1hdGggPT0gTWF0aCAmJiBpdDtcbn07XG5cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS96bG9pcm9jay9jb3JlLWpzL2lzc3Vlcy84NiNpc3N1ZWNvbW1lbnQtMTE1NzU5MDI4XG5tb2R1bGUuZXhwb3J0cyA9XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bmRlZlxuICBjaGVjayh0eXBlb2YgZ2xvYmFsVGhpcyA9PSAnb2JqZWN0JyAmJiBnbG9iYWxUaGlzKSB8fFxuICBjaGVjayh0eXBlb2Ygd2luZG93ID09ICdvYmplY3QnICYmIHdpbmRvdykgfHxcbiAgY2hlY2sodHlwZW9mIHNlbGYgPT0gJ29iamVjdCcgJiYgc2VsZikgfHxcbiAgY2hlY2sodHlwZW9mIGdsb2JhbCA9PSAnb2JqZWN0JyAmJiBnbG9iYWwpIHx8XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1uZXctZnVuY1xuICBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuIiwgIm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGV4ZWMpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gISFleGVjKCk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbn07XG4iLCAidmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG5cbi8vIFRoYW5rJ3MgSUU4IGZvciBoaXMgZnVubnkgZGVmaW5lUHJvcGVydHlcbm1vZHVsZS5leHBvcnRzID0gIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgcmV0dXJuIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh7fSwgMSwgeyBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIDc7IH0gfSlbMV0gIT0gNztcbn0pO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZSA9IHt9LnByb3BlcnR5SXNFbnVtZXJhYmxlO1xudmFyIGdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG5cbi8vIE5hc2hvcm4gfiBKREs4IGJ1Z1xudmFyIE5BU0hPUk5fQlVHID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yICYmICFuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZS5jYWxsKHsgMTogMiB9LCAxKTtcblxuLy8gYE9iamVjdC5wcm90b3R5cGUucHJvcGVydHlJc0VudW1lcmFibGVgIG1ldGhvZCBpbXBsZW1lbnRhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eWlzZW51bWVyYWJsZVxuZXhwb3J0cy5mID0gTkFTSE9STl9CVUcgPyBmdW5jdGlvbiBwcm9wZXJ0eUlzRW51bWVyYWJsZShWKSB7XG4gIHZhciBkZXNjcmlwdG9yID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRoaXMsIFYpO1xuICByZXR1cm4gISFkZXNjcmlwdG9yICYmIGRlc2NyaXB0b3IuZW51bWVyYWJsZTtcbn0gOiBuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChiaXRtYXAsIHZhbHVlKSB7XG4gIHJldHVybiB7XG4gICAgZW51bWVyYWJsZTogIShiaXRtYXAgJiAxKSxcbiAgICBjb25maWd1cmFibGU6ICEoYml0bWFwICYgMiksXG4gICAgd3JpdGFibGU6ICEoYml0bWFwICYgNCksXG4gICAgdmFsdWU6IHZhbHVlXG4gIH07XG59O1xuIiwgInZhciB0b1N0cmluZyA9IHt9LnRvU3RyaW5nO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICByZXR1cm4gdG9TdHJpbmcuY2FsbChpdCkuc2xpY2UoOCwgLTEpO1xufTtcbiIsICJ2YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBjbGFzc29mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NsYXNzb2YtcmF3Jyk7XG5cbnZhciBzcGxpdCA9ICcnLnNwbGl0O1xuXG4vLyBmYWxsYmFjayBmb3Igbm9uLWFycmF5LWxpa2UgRVMzIGFuZCBub24tZW51bWVyYWJsZSBvbGQgVjggc3RyaW5nc1xubW9kdWxlLmV4cG9ydHMgPSBmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vIHRocm93cyBhbiBlcnJvciBpbiByaGlubywgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9tb3ppbGxhL3JoaW5vL2lzc3Vlcy8zNDZcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXByb3RvdHlwZS1idWlsdGluc1xuICByZXR1cm4gIU9iamVjdCgneicpLnByb3BlcnR5SXNFbnVtZXJhYmxlKDApO1xufSkgPyBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGNsYXNzb2YoaXQpID09ICdTdHJpbmcnID8gc3BsaXQuY2FsbChpdCwgJycpIDogT2JqZWN0KGl0KTtcbn0gOiBPYmplY3Q7XG4iLCAiLy8gYFJlcXVpcmVPYmplY3RDb2VyY2libGVgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVxdWlyZW9iamVjdGNvZXJjaWJsZVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgaWYgKGl0ID09IHVuZGVmaW5lZCkgdGhyb3cgVHlwZUVycm9yKFwiQ2FuJ3QgY2FsbCBtZXRob2Qgb24gXCIgKyBpdCk7XG4gIHJldHVybiBpdDtcbn07XG4iLCAiLy8gdG9PYmplY3Qgd2l0aCBmYWxsYmFjayBmb3Igbm9uLWFycmF5LWxpa2UgRVMzIHN0cmluZ3NcbnZhciBJbmRleGVkT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2luZGV4ZWQtb2JqZWN0Jyk7XG52YXIgcmVxdWlyZU9iamVjdENvZXJjaWJsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9yZXF1aXJlLW9iamVjdC1jb2VyY2libGUnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIEluZGV4ZWRPYmplY3QocmVxdWlyZU9iamVjdENvZXJjaWJsZShpdCkpO1xufTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICByZXR1cm4gdHlwZW9mIGl0ID09PSAnb2JqZWN0JyA/IGl0ICE9PSBudWxsIDogdHlwZW9mIGl0ID09PSAnZnVuY3Rpb24nO1xufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbi8vIGBUb1ByaW1pdGl2ZWAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b3ByaW1pdGl2ZVxuLy8gaW5zdGVhZCBvZiB0aGUgRVM2IHNwZWMgdmVyc2lvbiwgd2UgZGlkbid0IGltcGxlbWVudCBAQHRvUHJpbWl0aXZlIGNhc2Vcbi8vIGFuZCB0aGUgc2Vjb25kIGFyZ3VtZW50IC0gZmxhZyAtIHByZWZlcnJlZCB0eXBlIGlzIGEgc3RyaW5nXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpbnB1dCwgUFJFRkVSUkVEX1NUUklORykge1xuICBpZiAoIWlzT2JqZWN0KGlucHV0KSkgcmV0dXJuIGlucHV0O1xuICB2YXIgZm4sIHZhbDtcbiAgaWYgKFBSRUZFUlJFRF9TVFJJTkcgJiYgdHlwZW9mIChmbiA9IGlucHV0LnRvU3RyaW5nKSA9PSAnZnVuY3Rpb24nICYmICFpc09iamVjdCh2YWwgPSBmbi5jYWxsKGlucHV0KSkpIHJldHVybiB2YWw7XG4gIGlmICh0eXBlb2YgKGZuID0gaW5wdXQudmFsdWVPZikgPT0gJ2Z1bmN0aW9uJyAmJiAhaXNPYmplY3QodmFsID0gZm4uY2FsbChpbnB1dCkpKSByZXR1cm4gdmFsO1xuICBpZiAoIVBSRUZFUlJFRF9TVFJJTkcgJiYgdHlwZW9mIChmbiA9IGlucHV0LnRvU3RyaW5nKSA9PSAnZnVuY3Rpb24nICYmICFpc09iamVjdCh2YWwgPSBmbi5jYWxsKGlucHV0KSkpIHJldHVybiB2YWw7XG4gIHRocm93IFR5cGVFcnJvcihcIkNhbid0IGNvbnZlcnQgb2JqZWN0IHRvIHByaW1pdGl2ZSB2YWx1ZVwiKTtcbn07XG4iLCAidmFyIGhhc093blByb3BlcnR5ID0ge30uaGFzT3duUHJvcGVydHk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBrZXkpIHtcbiAgcmV0dXJuIGhhc093blByb3BlcnR5LmNhbGwoaXQsIGtleSk7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbnZhciBkb2N1bWVudCA9IGdsb2JhbC5kb2N1bWVudDtcbi8vIHR5cGVvZiBkb2N1bWVudC5jcmVhdGVFbGVtZW50IGlzICdvYmplY3QnIGluIG9sZCBJRVxudmFyIEVYSVNUUyA9IGlzT2JqZWN0KGRvY3VtZW50KSAmJiBpc09iamVjdChkb2N1bWVudC5jcmVhdGVFbGVtZW50KTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIEVYSVNUUyA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoaXQpIDoge307XG59O1xuIiwgInZhciBERVNDUklQVE9SUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZXNjcmlwdG9ycycpO1xudmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG52YXIgY3JlYXRlRWxlbWVudCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kb2N1bWVudC1jcmVhdGUtZWxlbWVudCcpO1xuXG4vLyBUaGFuaydzIElFOCBmb3IgaGlzIGZ1bm55IGRlZmluZVByb3BlcnR5XG5tb2R1bGUuZXhwb3J0cyA9ICFERVNDUklQVE9SUyAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gT2JqZWN0LmRlZmluZVByb3BlcnR5KGNyZWF0ZUVsZW1lbnQoJ2RpdicpLCAnYScsIHtcbiAgICBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIDc7IH1cbiAgfSkuYSAhPSA3O1xufSk7XG4iLCAidmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG52YXIgcHJvcGVydHlJc0VudW1lcmFibGVNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXByb3BlcnR5LWlzLWVudW1lcmFibGUnKTtcbnZhciBjcmVhdGVQcm9wZXJ0eURlc2NyaXB0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5LWRlc2NyaXB0b3InKTtcbnZhciB0b0luZGV4ZWRPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW5kZXhlZC1vYmplY3QnKTtcbnZhciB0b1ByaW1pdGl2ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wcmltaXRpdmUnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgSUU4X0RPTV9ERUZJTkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaWU4LWRvbS1kZWZpbmUnKTtcblxudmFyIG5hdGl2ZUdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG5cbi8vIGBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLW9iamVjdC5nZXRvd25wcm9wZXJ0eWRlc2NyaXB0b3JcbmV4cG9ydHMuZiA9IERFU0NSSVBUT1JTID8gbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIDogZnVuY3Rpb24gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKE8sIFApIHtcbiAgTyA9IHRvSW5kZXhlZE9iamVjdChPKTtcbiAgUCA9IHRvUHJpbWl0aXZlKFAsIHRydWUpO1xuICBpZiAoSUU4X0RPTV9ERUZJTkUpIHRyeSB7XG4gICAgcmV0dXJuIG5hdGl2ZUdldE93blByb3BlcnR5RGVzY3JpcHRvcihPLCBQKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHsgLyogZW1wdHkgKi8gfVxuICBpZiAoaGFzKE8sIFApKSByZXR1cm4gY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yKCFwcm9wZXJ0eUlzRW51bWVyYWJsZU1vZHVsZS5mLmNhbGwoTywgUCksIE9bUF0pO1xufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIGlmICghaXNPYmplY3QoaXQpKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKFN0cmluZyhpdCkgKyAnIGlzIG5vdCBhbiBvYmplY3QnKTtcbiAgfSByZXR1cm4gaXQ7XG59O1xuIiwgInZhciBERVNDUklQVE9SUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZXNjcmlwdG9ycycpO1xudmFyIElFOF9ET01fREVGSU5FID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2llOC1kb20tZGVmaW5lJyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgdG9QcmltaXRpdmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tcHJpbWl0aXZlJyk7XG5cbnZhciBuYXRpdmVEZWZpbmVQcm9wZXJ0eSA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcblxuLy8gYE9iamVjdC5kZWZpbmVQcm9wZXJ0eWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1vYmplY3QuZGVmaW5lcHJvcGVydHlcbmV4cG9ydHMuZiA9IERFU0NSSVBUT1JTID8gbmF0aXZlRGVmaW5lUHJvcGVydHkgOiBmdW5jdGlvbiBkZWZpbmVQcm9wZXJ0eShPLCBQLCBBdHRyaWJ1dGVzKSB7XG4gIGFuT2JqZWN0KE8pO1xuICBQID0gdG9QcmltaXRpdmUoUCwgdHJ1ZSk7XG4gIGFuT2JqZWN0KEF0dHJpYnV0ZXMpO1xuICBpZiAoSUU4X0RPTV9ERUZJTkUpIHRyeSB7XG4gICAgcmV0dXJuIG5hdGl2ZURlZmluZVByb3BlcnR5KE8sIFAsIEF0dHJpYnV0ZXMpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gIGlmICgnZ2V0JyBpbiBBdHRyaWJ1dGVzIHx8ICdzZXQnIGluIEF0dHJpYnV0ZXMpIHRocm93IFR5cGVFcnJvcignQWNjZXNzb3JzIG5vdCBzdXBwb3J0ZWQnKTtcbiAgaWYgKCd2YWx1ZScgaW4gQXR0cmlidXRlcykgT1tQXSA9IEF0dHJpYnV0ZXMudmFsdWU7XG4gIHJldHVybiBPO1xufTtcbiIsICJ2YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1wcm9wZXJ0eS1kZXNjcmlwdG9yJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gREVTQ1JJUFRPUlMgPyBmdW5jdGlvbiAob2JqZWN0LCBrZXksIHZhbHVlKSB7XG4gIHJldHVybiBkZWZpbmVQcm9wZXJ0eU1vZHVsZS5mKG9iamVjdCwga2V5LCBjcmVhdGVQcm9wZXJ0eURlc2NyaXB0b3IoMSwgdmFsdWUpKTtcbn0gOiBmdW5jdGlvbiAob2JqZWN0LCBrZXksIHZhbHVlKSB7XG4gIG9iamVjdFtrZXldID0gdmFsdWU7XG4gIHJldHVybiBvYmplY3Q7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eScpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XG4gIHRyeSB7XG4gICAgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KGdsb2JhbCwga2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgZ2xvYmFsW2tleV0gPSB2YWx1ZTtcbiAgfSByZXR1cm4gdmFsdWU7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcblxudmFyIFNIQVJFRCA9ICdfX2NvcmUtanNfc2hhcmVkX18nO1xudmFyIHN0b3JlID0gZ2xvYmFsW1NIQVJFRF0gfHwgc2V0R2xvYmFsKFNIQVJFRCwge30pO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHN0b3JlO1xuIiwgInZhciBzdG9yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQtc3RvcmUnKTtcblxudmFyIGZ1bmN0aW9uVG9TdHJpbmcgPSBGdW5jdGlvbi50b1N0cmluZztcblxuLy8gdGhpcyBoZWxwZXIgYnJva2VuIGluIGAzLjQuMS0zLjQuNGAsIHNvIHdlIGNhbid0IHVzZSBgc2hhcmVkYCBoZWxwZXJcbmlmICh0eXBlb2Ygc3RvcmUuaW5zcGVjdFNvdXJjZSAhPSAnZnVuY3Rpb24nKSB7XG4gIHN0b3JlLmluc3BlY3RTb3VyY2UgPSBmdW5jdGlvbiAoaXQpIHtcbiAgICByZXR1cm4gZnVuY3Rpb25Ub1N0cmluZy5jYWxsKGl0KTtcbiAgfTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBzdG9yZS5pbnNwZWN0U291cmNlO1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaW5zcGVjdFNvdXJjZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnNwZWN0LXNvdXJjZScpO1xuXG52YXIgV2Vha01hcCA9IGdsb2JhbC5XZWFrTWFwO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHR5cGVvZiBXZWFrTWFwID09PSAnZnVuY3Rpb24nICYmIC9uYXRpdmUgY29kZS8udGVzdChpbnNwZWN0U291cmNlKFdlYWtNYXApKTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZhbHNlO1xuIiwgInZhciBJU19QVVJFID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLXB1cmUnKTtcbnZhciBzdG9yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQtc3RvcmUnKTtcblxuKG1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcbiAgcmV0dXJuIHN0b3JlW2tleV0gfHwgKHN0b3JlW2tleV0gPSB2YWx1ZSAhPT0gdW5kZWZpbmVkID8gdmFsdWUgOiB7fSk7XG59KSgndmVyc2lvbnMnLCBbXSkucHVzaCh7XG4gIHZlcnNpb246ICczLjYuNCcsXG4gIG1vZGU6IElTX1BVUkUgPyAncHVyZScgOiAnZ2xvYmFsJyxcbiAgY29weXJpZ2h0OiAnwqkgMjAyMCBEZW5pcyBQdXNoa2FyZXYgKHpsb2lyb2NrLnJ1KSdcbn0pO1xuIiwgInZhciBpZCA9IDA7XG52YXIgcG9zdGZpeCA9IE1hdGgucmFuZG9tKCk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGtleSkge1xuICByZXR1cm4gJ1N5bWJvbCgnICsgU3RyaW5nKGtleSA9PT0gdW5kZWZpbmVkID8gJycgOiBrZXkpICsgJylfJyArICgrK2lkICsgcG9zdGZpeCkudG9TdHJpbmcoMzYpO1xufTtcbiIsICJ2YXIgc2hhcmVkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NoYXJlZCcpO1xudmFyIHVpZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy91aWQnKTtcblxudmFyIGtleXMgPSBzaGFyZWQoJ2tleXMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoa2V5KSB7XG4gIHJldHVybiBrZXlzW2tleV0gfHwgKGtleXNba2V5XSA9IHVpZChrZXkpKTtcbn07XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB7fTtcbiIsICJ2YXIgTkFUSVZFX1dFQUtfTUFQID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL25hdGl2ZS13ZWFrLW1hcCcpO1xudmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBpc09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1vYmplY3QnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgb2JqZWN0SGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHNoYXJlZEtleSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQta2V5Jyk7XG52YXIgaGlkZGVuS2V5cyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9oaWRkZW4ta2V5cycpO1xuXG52YXIgV2Vha01hcCA9IGdsb2JhbC5XZWFrTWFwO1xudmFyIHNldCwgZ2V0LCBoYXM7XG5cbnZhciBlbmZvcmNlID0gZnVuY3Rpb24gKGl0KSB7XG4gIHJldHVybiBoYXMoaXQpID8gZ2V0KGl0KSA6IHNldChpdCwge30pO1xufTtcblxudmFyIGdldHRlckZvciA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoaXQpIHtcbiAgICB2YXIgc3RhdGU7XG4gICAgaWYgKCFpc09iamVjdChpdCkgfHwgKHN0YXRlID0gZ2V0KGl0KSkudHlwZSAhPT0gVFlQRSkge1xuICAgICAgdGhyb3cgVHlwZUVycm9yKCdJbmNvbXBhdGlibGUgcmVjZWl2ZXIsICcgKyBUWVBFICsgJyByZXF1aXJlZCcpO1xuICAgIH0gcmV0dXJuIHN0YXRlO1xuICB9O1xufTtcblxuaWYgKE5BVElWRV9XRUFLX01BUCkge1xuICB2YXIgc3RvcmUgPSBuZXcgV2Vha01hcCgpO1xuICB2YXIgd21nZXQgPSBzdG9yZS5nZXQ7XG4gIHZhciB3bWhhcyA9IHN0b3JlLmhhcztcbiAgdmFyIHdtc2V0ID0gc3RvcmUuc2V0O1xuICBzZXQgPSBmdW5jdGlvbiAoaXQsIG1ldGFkYXRhKSB7XG4gICAgd21zZXQuY2FsbChzdG9yZSwgaXQsIG1ldGFkYXRhKTtcbiAgICByZXR1cm4gbWV0YWRhdGE7XG4gIH07XG4gIGdldCA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiB3bWdldC5jYWxsKHN0b3JlLCBpdCkgfHwge307XG4gIH07XG4gIGhhcyA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiB3bWhhcy5jYWxsKHN0b3JlLCBpdCk7XG4gIH07XG59IGVsc2Uge1xuICB2YXIgU1RBVEUgPSBzaGFyZWRLZXkoJ3N0YXRlJyk7XG4gIGhpZGRlbktleXNbU1RBVEVdID0gdHJ1ZTtcbiAgc2V0ID0gZnVuY3Rpb24gKGl0LCBtZXRhZGF0YSkge1xuICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShpdCwgU1RBVEUsIG1ldGFkYXRhKTtcbiAgICByZXR1cm4gbWV0YWRhdGE7XG4gIH07XG4gIGdldCA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiBvYmplY3RIYXMoaXQsIFNUQVRFKSA/IGl0W1NUQVRFXSA6IHt9O1xuICB9O1xuICBoYXMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgICByZXR1cm4gb2JqZWN0SGFzKGl0LCBTVEFURSk7XG4gIH07XG59XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICBzZXQ6IHNldCxcbiAgZ2V0OiBnZXQsXG4gIGhhczogaGFzLFxuICBlbmZvcmNlOiBlbmZvcmNlLFxuICBnZXR0ZXJGb3I6IGdldHRlckZvclxufTtcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcbnZhciBpbnNwZWN0U291cmNlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2luc3BlY3Qtc291cmNlJyk7XG52YXIgSW50ZXJuYWxTdGF0ZU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnRlcm5hbC1zdGF0ZScpO1xuXG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0O1xudmFyIGVuZm9yY2VJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5lbmZvcmNlO1xudmFyIFRFTVBMQVRFID0gU3RyaW5nKFN0cmluZykuc3BsaXQoJ1N0cmluZycpO1xuXG4obW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoTywga2V5LCB2YWx1ZSwgb3B0aW9ucykge1xuICB2YXIgdW5zYWZlID0gb3B0aW9ucyA/ICEhb3B0aW9ucy51bnNhZmUgOiBmYWxzZTtcbiAgdmFyIHNpbXBsZSA9IG9wdGlvbnMgPyAhIW9wdGlvbnMuZW51bWVyYWJsZSA6IGZhbHNlO1xuICB2YXIgbm9UYXJnZXRHZXQgPSBvcHRpb25zID8gISFvcHRpb25zLm5vVGFyZ2V0R2V0IDogZmFsc2U7XG4gIGlmICh0eXBlb2YgdmFsdWUgPT0gJ2Z1bmN0aW9uJykge1xuICAgIGlmICh0eXBlb2Yga2V5ID09ICdzdHJpbmcnICYmICFoYXModmFsdWUsICduYW1lJykpIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSh2YWx1ZSwgJ25hbWUnLCBrZXkpO1xuICAgIGVuZm9yY2VJbnRlcm5hbFN0YXRlKHZhbHVlKS5zb3VyY2UgPSBURU1QTEFURS5qb2luKHR5cGVvZiBrZXkgPT0gJ3N0cmluZycgPyBrZXkgOiAnJyk7XG4gIH1cbiAgaWYgKE8gPT09IGdsb2JhbCkge1xuICAgIGlmIChzaW1wbGUpIE9ba2V5XSA9IHZhbHVlO1xuICAgIGVsc2Ugc2V0R2xvYmFsKGtleSwgdmFsdWUpO1xuICAgIHJldHVybjtcbiAgfSBlbHNlIGlmICghdW5zYWZlKSB7XG4gICAgZGVsZXRlIE9ba2V5XTtcbiAgfSBlbHNlIGlmICghbm9UYXJnZXRHZXQgJiYgT1trZXldKSB7XG4gICAgc2ltcGxlID0gdHJ1ZTtcbiAgfVxuICBpZiAoc2ltcGxlKSBPW2tleV0gPSB2YWx1ZTtcbiAgZWxzZSBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoTywga2V5LCB2YWx1ZSk7XG4vLyBhZGQgZmFrZSBGdW5jdGlvbiN0b1N0cmluZyBmb3IgY29ycmVjdCB3b3JrIHdyYXBwZWQgbWV0aG9kcyAvIGNvbnN0cnVjdG9ycyB3aXRoIG1ldGhvZHMgbGlrZSBMb0Rhc2ggaXNOYXRpdmVcbn0pKEZ1bmN0aW9uLnByb3RvdHlwZSwgJ3RvU3RyaW5nJywgZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gIHJldHVybiB0eXBlb2YgdGhpcyA9PSAnZnVuY3Rpb24nICYmIGdldEludGVybmFsU3RhdGUodGhpcykuc291cmNlIHx8IGluc3BlY3RTb3VyY2UodGhpcyk7XG59KTtcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGdsb2JhbDtcbiIsICJ2YXIgcGF0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9wYXRoJyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG52YXIgYUZ1bmN0aW9uID0gZnVuY3Rpb24gKHZhcmlhYmxlKSB7XG4gIHJldHVybiB0eXBlb2YgdmFyaWFibGUgPT0gJ2Z1bmN0aW9uJyA/IHZhcmlhYmxlIDogdW5kZWZpbmVkO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAobmFtZXNwYWNlLCBtZXRob2QpIHtcbiAgcmV0dXJuIGFyZ3VtZW50cy5sZW5ndGggPCAyID8gYUZ1bmN0aW9uKHBhdGhbbmFtZXNwYWNlXSkgfHwgYUZ1bmN0aW9uKGdsb2JhbFtuYW1lc3BhY2VdKVxuICAgIDogcGF0aFtuYW1lc3BhY2VdICYmIHBhdGhbbmFtZXNwYWNlXVttZXRob2RdIHx8IGdsb2JhbFtuYW1lc3BhY2VdICYmIGdsb2JhbFtuYW1lc3BhY2VdW21ldGhvZF07XG59O1xuIiwgInZhciBjZWlsID0gTWF0aC5jZWlsO1xudmFyIGZsb29yID0gTWF0aC5mbG9vcjtcblxuLy8gYFRvSW50ZWdlcmAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b2ludGVnZXJcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGFyZ3VtZW50KSB7XG4gIHJldHVybiBpc05hTihhcmd1bWVudCA9ICthcmd1bWVudCkgPyAwIDogKGFyZ3VtZW50ID4gMCA/IGZsb29yIDogY2VpbCkoYXJndW1lbnQpO1xufTtcbiIsICJ2YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcblxudmFyIG1pbiA9IE1hdGgubWluO1xuXG4vLyBgVG9MZW5ndGhgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdG9sZW5ndGhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGFyZ3VtZW50KSB7XG4gIHJldHVybiBhcmd1bWVudCA+IDAgPyBtaW4odG9JbnRlZ2VyKGFyZ3VtZW50KSwgMHgxRkZGRkZGRkZGRkZGRikgOiAwOyAvLyAyICoqIDUzIC0gMSA9PSA5MDA3MTk5MjU0NzQwOTkxXG59O1xuIiwgInZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xuXG52YXIgbWF4ID0gTWF0aC5tYXg7XG52YXIgbWluID0gTWF0aC5taW47XG5cbi8vIEhlbHBlciBmb3IgYSBwb3B1bGFyIHJlcGVhdGluZyBjYXNlIG9mIHRoZSBzcGVjOlxuLy8gTGV0IGludGVnZXIgYmUgPyBUb0ludGVnZXIoaW5kZXgpLlxuLy8gSWYgaW50ZWdlciA8IDAsIGxldCByZXN1bHQgYmUgbWF4KChsZW5ndGggKyBpbnRlZ2VyKSwgMCk7IGVsc2UgbGV0IHJlc3VsdCBiZSBtaW4oaW50ZWdlciwgbGVuZ3RoKS5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGluZGV4LCBsZW5ndGgpIHtcbiAgdmFyIGludGVnZXIgPSB0b0ludGVnZXIoaW5kZXgpO1xuICByZXR1cm4gaW50ZWdlciA8IDAgPyBtYXgoaW50ZWdlciArIGxlbmd0aCwgMCkgOiBtaW4oaW50ZWdlciwgbGVuZ3RoKTtcbn07XG4iLCAidmFyIHRvSW5kZXhlZE9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHRvQWJzb2x1dGVJbmRleCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1hYnNvbHV0ZS1pbmRleCcpO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLnsgaW5kZXhPZiwgaW5jbHVkZXMgfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChJU19JTkNMVURFUykge1xuICByZXR1cm4gZnVuY3Rpb24gKCR0aGlzLCBlbCwgZnJvbUluZGV4KSB7XG4gICAgdmFyIE8gPSB0b0luZGV4ZWRPYmplY3QoJHRoaXMpO1xuICAgIHZhciBsZW5ndGggPSB0b0xlbmd0aChPLmxlbmd0aCk7XG4gICAgdmFyIGluZGV4ID0gdG9BYnNvbHV0ZUluZGV4KGZyb21JbmRleCwgbGVuZ3RoKTtcbiAgICB2YXIgdmFsdWU7XG4gICAgLy8gQXJyYXkjaW5jbHVkZXMgdXNlcyBTYW1lVmFsdWVaZXJvIGVxdWFsaXR5IGFsZ29yaXRobVxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1zZWxmLWNvbXBhcmVcbiAgICBpZiAoSVNfSU5DTFVERVMgJiYgZWwgIT0gZWwpIHdoaWxlIChsZW5ndGggPiBpbmRleCkge1xuICAgICAgdmFsdWUgPSBPW2luZGV4KytdO1xuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICAgICAgaWYgKHZhbHVlICE9IHZhbHVlKSByZXR1cm4gdHJ1ZTtcbiAgICAvLyBBcnJheSNpbmRleE9mIGlnbm9yZXMgaG9sZXMsIEFycmF5I2luY2x1ZGVzIC0gbm90XG4gICAgfSBlbHNlIGZvciAoO2xlbmd0aCA+IGluZGV4OyBpbmRleCsrKSB7XG4gICAgICBpZiAoKElTX0lOQ0xVREVTIHx8IGluZGV4IGluIE8pICYmIE9baW5kZXhdID09PSBlbCkgcmV0dXJuIElTX0lOQ0xVREVTIHx8IGluZGV4IHx8IDA7XG4gICAgfSByZXR1cm4gIUlTX0lOQ0xVREVTICYmIC0xO1xuICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIC8vIGBBcnJheS5wcm90b3R5cGUuaW5jbHVkZXNgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUuaW5jbHVkZXNcbiAgaW5jbHVkZXM6IGNyZWF0ZU1ldGhvZCh0cnVlKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5pbmRleE9mYCBtZXRob2RcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXkucHJvdG90eXBlLmluZGV4b2ZcbiAgaW5kZXhPZjogY3JlYXRlTWV0aG9kKGZhbHNlKVxufTtcbiIsICJ2YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHRvSW5kZXhlZE9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdCcpO1xudmFyIGluZGV4T2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktaW5jbHVkZXMnKS5pbmRleE9mO1xudmFyIGhpZGRlbktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGlkZGVuLWtleXMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAob2JqZWN0LCBuYW1lcykge1xuICB2YXIgTyA9IHRvSW5kZXhlZE9iamVjdChvYmplY3QpO1xuICB2YXIgaSA9IDA7XG4gIHZhciByZXN1bHQgPSBbXTtcbiAgdmFyIGtleTtcbiAgZm9yIChrZXkgaW4gTykgIWhhcyhoaWRkZW5LZXlzLCBrZXkpICYmIGhhcyhPLCBrZXkpICYmIHJlc3VsdC5wdXNoKGtleSk7XG4gIC8vIERvbid0IGVudW0gYnVnICYgaGlkZGVuIGtleXNcbiAgd2hpbGUgKG5hbWVzLmxlbmd0aCA+IGkpIGlmIChoYXMoTywga2V5ID0gbmFtZXNbaSsrXSkpIHtcbiAgICB+aW5kZXhPZihyZXN1bHQsIGtleSkgfHwgcmVzdWx0LnB1c2goa2V5KTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufTtcbiIsICIvLyBJRTgtIGRvbid0IGVudW0gYnVnIGtleXNcbm1vZHVsZS5leHBvcnRzID0gW1xuICAnY29uc3RydWN0b3InLFxuICAnaGFzT3duUHJvcGVydHknLFxuICAnaXNQcm90b3R5cGVPZicsXG4gICdwcm9wZXJ0eUlzRW51bWVyYWJsZScsXG4gICd0b0xvY2FsZVN0cmluZycsXG4gICd0b1N0cmluZycsXG4gICd2YWx1ZU9mJ1xuXTtcbiIsICJ2YXIgaW50ZXJuYWxPYmplY3RLZXlzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1rZXlzLWludGVybmFsJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xuXG52YXIgaGlkZGVuS2V5cyA9IGVudW1CdWdLZXlzLmNvbmNhdCgnbGVuZ3RoJywgJ3Byb3RvdHlwZScpO1xuXG4vLyBgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmdldG93bnByb3BlcnR5bmFtZXNcbmV4cG9ydHMuZiA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzIHx8IGZ1bmN0aW9uIGdldE93blByb3BlcnR5TmFtZXMoTykge1xuICByZXR1cm4gaW50ZXJuYWxPYmplY3RLZXlzKE8sIGhpZGRlbktleXMpO1xufTtcbiIsICJleHBvcnRzLmYgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzO1xuIiwgInZhciBnZXRCdWlsdEluID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dldC1idWlsdC1pbicpO1xudmFyIGdldE93blByb3BlcnR5TmFtZXNNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktbmFtZXMnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eVN5bWJvbHNNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktc3ltYm9scycpO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xuXG4vLyBhbGwgb2JqZWN0IGtleXMsIGluY2x1ZGVzIG5vbi1lbnVtZXJhYmxlIGFuZCBzeW1ib2xzXG5tb2R1bGUuZXhwb3J0cyA9IGdldEJ1aWx0SW4oJ1JlZmxlY3QnLCAnb3duS2V5cycpIHx8IGZ1bmN0aW9uIG93bktleXMoaXQpIHtcbiAgdmFyIGtleXMgPSBnZXRPd25Qcm9wZXJ0eU5hbWVzTW9kdWxlLmYoYW5PYmplY3QoaXQpKTtcbiAgdmFyIGdldE93blByb3BlcnR5U3ltYm9scyA9IGdldE93blByb3BlcnR5U3ltYm9sc01vZHVsZS5mO1xuICByZXR1cm4gZ2V0T3duUHJvcGVydHlTeW1ib2xzID8ga2V5cy5jb25jYXQoZ2V0T3duUHJvcGVydHlTeW1ib2xzKGl0KSkgOiBrZXlzO1xufTtcbiIsICJ2YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIG93bktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb3duLWtleXMnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIGRlZmluZVByb3BlcnR5TW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAodGFyZ2V0LCBzb3VyY2UpIHtcbiAgdmFyIGtleXMgPSBvd25LZXlzKHNvdXJjZSk7XG4gIHZhciBkZWZpbmVQcm9wZXJ0eSA9IGRlZmluZVByb3BlcnR5TW9kdWxlLmY7XG4gIHZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPSBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUuZjtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGtleSA9IGtleXNbaV07XG4gICAgaWYgKCFoYXModGFyZ2V0LCBrZXkpKSBkZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIGtleSwgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHNvdXJjZSwga2V5KSk7XG4gIH1cbn07XG4iLCAidmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG5cbnZhciByZXBsYWNlbWVudCA9IC8jfFxcLnByb3RvdHlwZVxcLi87XG5cbnZhciBpc0ZvcmNlZCA9IGZ1bmN0aW9uIChmZWF0dXJlLCBkZXRlY3Rpb24pIHtcbiAgdmFyIHZhbHVlID0gZGF0YVtub3JtYWxpemUoZmVhdHVyZSldO1xuICByZXR1cm4gdmFsdWUgPT0gUE9MWUZJTEwgPyB0cnVlXG4gICAgOiB2YWx1ZSA9PSBOQVRJVkUgPyBmYWxzZVxuICAgIDogdHlwZW9mIGRldGVjdGlvbiA9PSAnZnVuY3Rpb24nID8gZmFpbHMoZGV0ZWN0aW9uKVxuICAgIDogISFkZXRlY3Rpb247XG59O1xuXG52YXIgbm9ybWFsaXplID0gaXNGb3JjZWQubm9ybWFsaXplID0gZnVuY3Rpb24gKHN0cmluZykge1xuICByZXR1cm4gU3RyaW5nKHN0cmluZykucmVwbGFjZShyZXBsYWNlbWVudCwgJy4nKS50b0xvd2VyQ2FzZSgpO1xufTtcblxudmFyIGRhdGEgPSBpc0ZvcmNlZC5kYXRhID0ge307XG52YXIgTkFUSVZFID0gaXNGb3JjZWQuTkFUSVZFID0gJ04nO1xudmFyIFBPTFlGSUxMID0gaXNGb3JjZWQuUE9MWUZJTEwgPSAnUCc7XG5cbm1vZHVsZS5leHBvcnRzID0gaXNGb3JjZWQ7XG4iLCAidmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktZGVzY3JpcHRvcicpLmY7XG52YXIgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eScpO1xudmFyIHJlZGVmaW5lID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZGVmaW5lJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcbnZhciBjb3B5Q29uc3RydWN0b3JQcm9wZXJ0aWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NvcHktY29uc3RydWN0b3ItcHJvcGVydGllcycpO1xudmFyIGlzRm9yY2VkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLWZvcmNlZCcpO1xuXG4vKlxuICBvcHRpb25zLnRhcmdldCAgICAgIC0gbmFtZSBvZiB0aGUgdGFyZ2V0IG9iamVjdFxuICBvcHRpb25zLmdsb2JhbCAgICAgIC0gdGFyZ2V0IGlzIHRoZSBnbG9iYWwgb2JqZWN0XG4gIG9wdGlvbnMuc3RhdCAgICAgICAgLSBleHBvcnQgYXMgc3RhdGljIG1ldGhvZHMgb2YgdGFyZ2V0XG4gIG9wdGlvbnMucHJvdG8gICAgICAgLSBleHBvcnQgYXMgcHJvdG90eXBlIG1ldGhvZHMgb2YgdGFyZ2V0XG4gIG9wdGlvbnMucmVhbCAgICAgICAgLSByZWFsIHByb3RvdHlwZSBtZXRob2QgZm9yIHRoZSBgcHVyZWAgdmVyc2lvblxuICBvcHRpb25zLmZvcmNlZCAgICAgIC0gZXhwb3J0IGV2ZW4gaWYgdGhlIG5hdGl2ZSBmZWF0dXJlIGlzIGF2YWlsYWJsZVxuICBvcHRpb25zLmJpbmQgICAgICAgIC0gYmluZCBtZXRob2RzIHRvIHRoZSB0YXJnZXQsIHJlcXVpcmVkIGZvciB0aGUgYHB1cmVgIHZlcnNpb25cbiAgb3B0aW9ucy53cmFwICAgICAgICAtIHdyYXAgY29uc3RydWN0b3JzIHRvIHByZXZlbnRpbmcgZ2xvYmFsIHBvbGx1dGlvbiwgcmVxdWlyZWQgZm9yIHRoZSBgcHVyZWAgdmVyc2lvblxuICBvcHRpb25zLnVuc2FmZSAgICAgIC0gdXNlIHRoZSBzaW1wbGUgYXNzaWdubWVudCBvZiBwcm9wZXJ0eSBpbnN0ZWFkIG9mIGRlbGV0ZSArIGRlZmluZVByb3BlcnR5XG4gIG9wdGlvbnMuc2hhbSAgICAgICAgLSBhZGQgYSBmbGFnIHRvIG5vdCBjb21wbGV0ZWx5IGZ1bGwgcG9seWZpbGxzXG4gIG9wdGlvbnMuZW51bWVyYWJsZSAgLSBleHBvcnQgYXMgZW51bWVyYWJsZSBwcm9wZXJ0eVxuICBvcHRpb25zLm5vVGFyZ2V0R2V0IC0gcHJldmVudCBjYWxsaW5nIGEgZ2V0dGVyIG9uIHRhcmdldFxuKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9wdGlvbnMsIHNvdXJjZSkge1xuICB2YXIgVEFSR0VUID0gb3B0aW9ucy50YXJnZXQ7XG4gIHZhciBHTE9CQUwgPSBvcHRpb25zLmdsb2JhbDtcbiAgdmFyIFNUQVRJQyA9IG9wdGlvbnMuc3RhdDtcbiAgdmFyIEZPUkNFRCwgdGFyZ2V0LCBrZXksIHRhcmdldFByb3BlcnR5LCBzb3VyY2VQcm9wZXJ0eSwgZGVzY3JpcHRvcjtcbiAgaWYgKEdMT0JBTCkge1xuICAgIHRhcmdldCA9IGdsb2JhbDtcbiAgfSBlbHNlIGlmIChTVEFUSUMpIHtcbiAgICB0YXJnZXQgPSBnbG9iYWxbVEFSR0VUXSB8fCBzZXRHbG9iYWwoVEFSR0VULCB7fSk7XG4gIH0gZWxzZSB7XG4gICAgdGFyZ2V0ID0gKGdsb2JhbFtUQVJHRVRdIHx8IHt9KS5wcm90b3R5cGU7XG4gIH1cbiAgaWYgKHRhcmdldCkgZm9yIChrZXkgaW4gc291cmNlKSB7XG4gICAgc291cmNlUHJvcGVydHkgPSBzb3VyY2Vba2V5XTtcbiAgICBpZiAob3B0aW9ucy5ub1RhcmdldEdldCkge1xuICAgICAgZGVzY3JpcHRvciA9IGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIGtleSk7XG4gICAgICB0YXJnZXRQcm9wZXJ0eSA9IGRlc2NyaXB0b3IgJiYgZGVzY3JpcHRvci52YWx1ZTtcbiAgICB9IGVsc2UgdGFyZ2V0UHJvcGVydHkgPSB0YXJnZXRba2V5XTtcbiAgICBGT1JDRUQgPSBpc0ZvcmNlZChHTE9CQUwgPyBrZXkgOiBUQVJHRVQgKyAoU1RBVElDID8gJy4nIDogJyMnKSArIGtleSwgb3B0aW9ucy5mb3JjZWQpO1xuICAgIC8vIGNvbnRhaW5lZCBpbiB0YXJnZXRcbiAgICBpZiAoIUZPUkNFRCAmJiB0YXJnZXRQcm9wZXJ0eSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBpZiAodHlwZW9mIHNvdXJjZVByb3BlcnR5ID09PSB0eXBlb2YgdGFyZ2V0UHJvcGVydHkpIGNvbnRpbnVlO1xuICAgICAgY29weUNvbnN0cnVjdG9yUHJvcGVydGllcyhzb3VyY2VQcm9wZXJ0eSwgdGFyZ2V0UHJvcGVydHkpO1xuICAgIH1cbiAgICAvLyBhZGQgYSBmbGFnIHRvIG5vdCBjb21wbGV0ZWx5IGZ1bGwgcG9seWZpbGxzXG4gICAgaWYgKG9wdGlvbnMuc2hhbSB8fCAodGFyZ2V0UHJvcGVydHkgJiYgdGFyZ2V0UHJvcGVydHkuc2hhbSkpIHtcbiAgICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShzb3VyY2VQcm9wZXJ0eSwgJ3NoYW0nLCB0cnVlKTtcbiAgICB9XG4gICAgLy8gZXh0ZW5kIGdsb2JhbFxuICAgIHJlZGVmaW5lKHRhcmdldCwga2V5LCBzb3VyY2VQcm9wZXJ0eSwgb3B0aW9ucyk7XG4gIH1cbn07XG4iLCAiLy8gYFN5bWJvbC5wcm90b3R5cGUuZGVzY3JpcHRpb25gIGdldHRlclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3ltYm9sLnByb3RvdHlwZS5kZXNjcmlwdGlvblxuJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKS5mO1xudmFyIGNvcHlDb25zdHJ1Y3RvclByb3BlcnRpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY29weS1jb25zdHJ1Y3Rvci1wcm9wZXJ0aWVzJyk7XG5cbnZhciBOYXRpdmVTeW1ib2wgPSBnbG9iYWwuU3ltYm9sO1xuXG5pZiAoREVTQ1JJUFRPUlMgJiYgdHlwZW9mIE5hdGl2ZVN5bWJvbCA9PSAnZnVuY3Rpb24nICYmICghKCdkZXNjcmlwdGlvbicgaW4gTmF0aXZlU3ltYm9sLnByb3RvdHlwZSkgfHxcbiAgLy8gU2FmYXJpIDEyIGJ1Z1xuICBOYXRpdmVTeW1ib2woKS5kZXNjcmlwdGlvbiAhPT0gdW5kZWZpbmVkXG4pKSB7XG4gIHZhciBFbXB0eVN0cmluZ0Rlc2NyaXB0aW9uU3RvcmUgPSB7fTtcbiAgLy8gd3JhcCBTeW1ib2wgY29uc3RydWN0b3IgZm9yIGNvcnJlY3Qgd29yayB3aXRoIHVuZGVmaW5lZCBkZXNjcmlwdGlvblxuICB2YXIgU3ltYm9sV3JhcHBlciA9IGZ1bmN0aW9uIFN5bWJvbCgpIHtcbiAgICB2YXIgZGVzY3JpcHRpb24gPSBhcmd1bWVudHMubGVuZ3RoIDwgMSB8fCBhcmd1bWVudHNbMF0gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IFN0cmluZyhhcmd1bWVudHNbMF0pO1xuICAgIHZhciByZXN1bHQgPSB0aGlzIGluc3RhbmNlb2YgU3ltYm9sV3JhcHBlclxuICAgICAgPyBuZXcgTmF0aXZlU3ltYm9sKGRlc2NyaXB0aW9uKVxuICAgICAgLy8gaW4gRWRnZSAxMywgU3RyaW5nKFN5bWJvbCh1bmRlZmluZWQpKSA9PT0gJ1N5bWJvbCh1bmRlZmluZWQpJ1xuICAgICAgOiBkZXNjcmlwdGlvbiA9PT0gdW5kZWZpbmVkID8gTmF0aXZlU3ltYm9sKCkgOiBOYXRpdmVTeW1ib2woZGVzY3JpcHRpb24pO1xuICAgIGlmIChkZXNjcmlwdGlvbiA9PT0gJycpIEVtcHR5U3RyaW5nRGVzY3JpcHRpb25TdG9yZVtyZXN1bHRdID0gdHJ1ZTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9O1xuICBjb3B5Q29uc3RydWN0b3JQcm9wZXJ0aWVzKFN5bWJvbFdyYXBwZXIsIE5hdGl2ZVN5bWJvbCk7XG4gIHZhciBzeW1ib2xQcm90b3R5cGUgPSBTeW1ib2xXcmFwcGVyLnByb3RvdHlwZSA9IE5hdGl2ZVN5bWJvbC5wcm90b3R5cGU7XG4gIHN5bWJvbFByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IFN5bWJvbFdyYXBwZXI7XG5cbiAgdmFyIHN5bWJvbFRvU3RyaW5nID0gc3ltYm9sUHJvdG90eXBlLnRvU3RyaW5nO1xuICB2YXIgbmF0aXZlID0gU3RyaW5nKE5hdGl2ZVN5bWJvbCgndGVzdCcpKSA9PSAnU3ltYm9sKHRlc3QpJztcbiAgdmFyIHJlZ2V4cCA9IC9eU3ltYm9sXFwoKC4qKVxcKVteKV0rJC87XG4gIGRlZmluZVByb3BlcnR5KHN5bWJvbFByb3RvdHlwZSwgJ2Rlc2NyaXB0aW9uJywge1xuICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICBnZXQ6IGZ1bmN0aW9uIGRlc2NyaXB0aW9uKCkge1xuICAgICAgdmFyIHN5bWJvbCA9IGlzT2JqZWN0KHRoaXMpID8gdGhpcy52YWx1ZU9mKCkgOiB0aGlzO1xuICAgICAgdmFyIHN0cmluZyA9IHN5bWJvbFRvU3RyaW5nLmNhbGwoc3ltYm9sKTtcbiAgICAgIGlmIChoYXMoRW1wdHlTdHJpbmdEZXNjcmlwdGlvblN0b3JlLCBzeW1ib2wpKSByZXR1cm4gJyc7XG4gICAgICB2YXIgZGVzYyA9IG5hdGl2ZSA/IHN0cmluZy5zbGljZSg3LCAtMSkgOiBzdHJpbmcucmVwbGFjZShyZWdleHAsICckMScpO1xuICAgICAgcmV0dXJuIGRlc2MgPT09ICcnID8gdW5kZWZpbmVkIDogZGVzYztcbiAgICB9XG4gIH0pO1xuXG4gICQoeyBnbG9iYWw6IHRydWUsIGZvcmNlZDogdHJ1ZSB9LCB7XG4gICAgU3ltYm9sOiBTeW1ib2xXcmFwcGVyXG4gIH0pO1xufVxuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9ICEhT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICAvLyBDaHJvbWUgMzggU3ltYm9sIGhhcyBpbmNvcnJlY3QgdG9TdHJpbmcgY29udmVyc2lvblxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdW5kZWZcbiAgcmV0dXJuICFTdHJpbmcoU3ltYm9sKCkpO1xufSk7XG4iLCAidmFyIE5BVElWRV9TWU1CT0wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IE5BVElWRV9TWU1CT0xcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVuZGVmXG4gICYmICFTeW1ib2wuc2hhbVxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdW5kZWZcbiAgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PSAnc3ltYm9sJztcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIHNoYXJlZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgdWlkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VpZCcpO1xudmFyIE5BVElWRV9TWU1CT0wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbCcpO1xudmFyIFVTRV9TWU1CT0xfQVNfVUlEID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VzZS1zeW1ib2wtYXMtdWlkJyk7XG5cbnZhciBXZWxsS25vd25TeW1ib2xzU3RvcmUgPSBzaGFyZWQoJ3drcycpO1xudmFyIFN5bWJvbCA9IGdsb2JhbC5TeW1ib2w7XG52YXIgY3JlYXRlV2VsbEtub3duU3ltYm9sID0gVVNFX1NZTUJPTF9BU19VSUQgPyBTeW1ib2wgOiBTeW1ib2wgJiYgU3ltYm9sLndpdGhvdXRTZXR0ZXIgfHwgdWlkO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChuYW1lKSB7XG4gIGlmICghaGFzKFdlbGxLbm93blN5bWJvbHNTdG9yZSwgbmFtZSkpIHtcbiAgICBpZiAoTkFUSVZFX1NZTUJPTCAmJiBoYXMoU3ltYm9sLCBuYW1lKSkgV2VsbEtub3duU3ltYm9sc1N0b3JlW25hbWVdID0gU3ltYm9sW25hbWVdO1xuICAgIGVsc2UgV2VsbEtub3duU3ltYm9sc1N0b3JlW25hbWVdID0gY3JlYXRlV2VsbEtub3duU3ltYm9sKCdTeW1ib2wuJyArIG5hbWUpO1xuICB9IHJldHVybiBXZWxsS25vd25TeW1ib2xzU3RvcmVbbmFtZV07XG59O1xuIiwgInZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxuZXhwb3J0cy5mID0gd2VsbEtub3duU3ltYm9sO1xuIiwgInZhciBwYXRoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3BhdGgnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgd3JhcHBlZFdlbGxLbm93blN5bWJvbE1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbC13cmFwcGVkJyk7XG52YXIgZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpLmY7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKE5BTUUpIHtcbiAgdmFyIFN5bWJvbCA9IHBhdGguU3ltYm9sIHx8IChwYXRoLlN5bWJvbCA9IHt9KTtcbiAgaWYgKCFoYXMoU3ltYm9sLCBOQU1FKSkgZGVmaW5lUHJvcGVydHkoU3ltYm9sLCBOQU1FLCB7XG4gICAgdmFsdWU6IHdyYXBwZWRXZWxsS25vd25TeW1ib2xNb2R1bGUuZihOQU1FKVxuICB9KTtcbn07XG4iLCAidmFyIGRlZmluZVdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZWZpbmUtd2VsbC1rbm93bi1zeW1ib2wnKTtcblxuLy8gYFN5bWJvbC5hc3luY0l0ZXJhdG9yYCB3ZWxsLWtub3duIHN5bWJvbFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3ltYm9sLmFzeW5jaXRlcmF0b3JcbmRlZmluZVdlbGxLbm93blN5bWJvbCgnYXN5bmNJdGVyYXRvcicpO1xuIiwgInZhciBkZWZpbmVXZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVmaW5lLXdlbGwta25vd24tc3ltYm9sJyk7XG5cbi8vIGBTeW1ib2wubWF0Y2hBbGxgIHdlbGwta25vd24gc3ltYm9sXG5kZWZpbmVXZWxsS25vd25TeW1ib2woJ21hdGNoQWxsJyk7XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcblxuLy8gYElzQXJyYXlgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtaXNhcnJheVxubW9kdWxlLmV4cG9ydHMgPSBBcnJheS5pc0FycmF5IHx8IGZ1bmN0aW9uIGlzQXJyYXkoYXJnKSB7XG4gIHJldHVybiBjbGFzc29mKGFyZykgPT0gJ0FycmF5Jztcbn07XG4iLCAibW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgaWYgKHR5cGVvZiBpdCAhPSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKFN0cmluZyhpdCkgKyAnIGlzIG5vdCBhIGZ1bmN0aW9uJyk7XG4gIH0gcmV0dXJuIGl0O1xufTtcbiIsICJ2YXIgYUZ1bmN0aW9uID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2EtZnVuY3Rpb24nKTtcblxuLy8gb3B0aW9uYWwgLyBzaW1wbGUgY29udGV4dCBiaW5kaW5nXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChmbiwgdGhhdCwgbGVuZ3RoKSB7XG4gIGFGdW5jdGlvbihmbik7XG4gIGlmICh0aGF0ID09PSB1bmRlZmluZWQpIHJldHVybiBmbjtcbiAgc3dpdGNoIChsZW5ndGgpIHtcbiAgICBjYXNlIDA6IHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0KTtcbiAgICB9O1xuICAgIGNhc2UgMTogcmV0dXJuIGZ1bmN0aW9uIChhKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhKTtcbiAgICB9O1xuICAgIGNhc2UgMjogcmV0dXJuIGZ1bmN0aW9uIChhLCBiKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhLCBiKTtcbiAgICB9O1xuICAgIGNhc2UgMzogcmV0dXJuIGZ1bmN0aW9uIChhLCBiLCBjKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhLCBiLCBjKTtcbiAgICB9O1xuICB9XG4gIHJldHVybiBmdW5jdGlvbiAoLyogLi4uYXJncyAqLykge1xuICAgIHJldHVybiBmbi5hcHBseSh0aGF0LCBhcmd1bWVudHMpO1xuICB9O1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgaXNBcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheScpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIGJpbmQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZnVuY3Rpb24tYmluZC1jb250ZXh0Jyk7XG5cbi8vIGBGbGF0dGVuSW50b0FycmF5YCBhYnN0cmFjdCBvcGVyYXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vcHJvcG9zYWwtZmxhdE1hcC8jc2VjLUZsYXR0ZW5JbnRvQXJyYXlcbnZhciBmbGF0dGVuSW50b0FycmF5ID0gZnVuY3Rpb24gKHRhcmdldCwgb3JpZ2luYWwsIHNvdXJjZSwgc291cmNlTGVuLCBzdGFydCwgZGVwdGgsIG1hcHBlciwgdGhpc0FyZykge1xuICB2YXIgdGFyZ2V0SW5kZXggPSBzdGFydDtcbiAgdmFyIHNvdXJjZUluZGV4ID0gMDtcbiAgdmFyIG1hcEZuID0gbWFwcGVyID8gYmluZChtYXBwZXIsIHRoaXNBcmcsIDMpIDogZmFsc2U7XG4gIHZhciBlbGVtZW50O1xuXG4gIHdoaWxlIChzb3VyY2VJbmRleCA8IHNvdXJjZUxlbikge1xuICAgIGlmIChzb3VyY2VJbmRleCBpbiBzb3VyY2UpIHtcbiAgICAgIGVsZW1lbnQgPSBtYXBGbiA/IG1hcEZuKHNvdXJjZVtzb3VyY2VJbmRleF0sIHNvdXJjZUluZGV4LCBvcmlnaW5hbCkgOiBzb3VyY2Vbc291cmNlSW5kZXhdO1xuXG4gICAgICBpZiAoZGVwdGggPiAwICYmIGlzQXJyYXkoZWxlbWVudCkpIHtcbiAgICAgICAgdGFyZ2V0SW5kZXggPSBmbGF0dGVuSW50b0FycmF5KHRhcmdldCwgb3JpZ2luYWwsIGVsZW1lbnQsIHRvTGVuZ3RoKGVsZW1lbnQubGVuZ3RoKSwgdGFyZ2V0SW5kZXgsIGRlcHRoIC0gMSkgLSAxO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKHRhcmdldEluZGV4ID49IDB4MUZGRkZGRkZGRkZGRkYpIHRocm93IFR5cGVFcnJvcignRXhjZWVkIHRoZSBhY2NlcHRhYmxlIGFycmF5IGxlbmd0aCcpO1xuICAgICAgICB0YXJnZXRbdGFyZ2V0SW5kZXhdID0gZWxlbWVudDtcbiAgICAgIH1cblxuICAgICAgdGFyZ2V0SW5kZXgrKztcbiAgICB9XG4gICAgc291cmNlSW5kZXgrKztcbiAgfVxuICByZXR1cm4gdGFyZ2V0SW5kZXg7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZsYXR0ZW5JbnRvQXJyYXk7XG4iLCAidmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG5cbi8vIGBUb09iamVjdGAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b29iamVjdFxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoYXJndW1lbnQpIHtcbiAgcmV0dXJuIE9iamVjdChyZXF1aXJlT2JqZWN0Q29lcmNpYmxlKGFyZ3VtZW50KSk7XG59O1xuIiwgInZhciBpc09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1vYmplY3QnKTtcbnZhciBpc0FycmF5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLWFycmF5Jyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbi8vIGBBcnJheVNwZWNpZXNDcmVhdGVgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXlzcGVjaWVzY3JlYXRlXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChvcmlnaW5hbEFycmF5LCBsZW5ndGgpIHtcbiAgdmFyIEM7XG4gIGlmIChpc0FycmF5KG9yaWdpbmFsQXJyYXkpKSB7XG4gICAgQyA9IG9yaWdpbmFsQXJyYXkuY29uc3RydWN0b3I7XG4gICAgLy8gY3Jvc3MtcmVhbG0gZmFsbGJhY2tcbiAgICBpZiAodHlwZW9mIEMgPT0gJ2Z1bmN0aW9uJyAmJiAoQyA9PT0gQXJyYXkgfHwgaXNBcnJheShDLnByb3RvdHlwZSkpKSBDID0gdW5kZWZpbmVkO1xuICAgIGVsc2UgaWYgKGlzT2JqZWN0KEMpKSB7XG4gICAgICBDID0gQ1tTUEVDSUVTXTtcbiAgICAgIGlmIChDID09PSBudWxsKSBDID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgfSByZXR1cm4gbmV3IChDID09PSB1bmRlZmluZWQgPyBBcnJheSA6IEMpKGxlbmd0aCA9PT0gMCA/IDAgOiBsZW5ndGgpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBmbGF0dGVuSW50b0FycmF5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZsYXR0ZW4taW50by1hcnJheScpO1xudmFyIHRvT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLW9iamVjdCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHRvSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbnRlZ2VyJyk7XG52YXIgYXJyYXlTcGVjaWVzQ3JlYXRlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LXNwZWNpZXMtY3JlYXRlJyk7XG5cbi8vIGBBcnJheS5wcm90b3R5cGUuZmxhdGAgbWV0aG9kXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1mbGF0TWFwXG4kKHsgdGFyZ2V0OiAnQXJyYXknLCBwcm90bzogdHJ1ZSB9LCB7XG4gIGZsYXQ6IGZ1bmN0aW9uIGZsYXQoLyogZGVwdGhBcmcgPSAxICovKSB7XG4gICAgdmFyIGRlcHRoQXJnID0gYXJndW1lbnRzLmxlbmd0aCA/IGFyZ3VtZW50c1swXSA6IHVuZGVmaW5lZDtcbiAgICB2YXIgTyA9IHRvT2JqZWN0KHRoaXMpO1xuICAgIHZhciBzb3VyY2VMZW4gPSB0b0xlbmd0aChPLmxlbmd0aCk7XG4gICAgdmFyIEEgPSBhcnJheVNwZWNpZXNDcmVhdGUoTywgMCk7XG4gICAgQS5sZW5ndGggPSBmbGF0dGVuSW50b0FycmF5KEEsIE8sIE8sIHNvdXJjZUxlbiwgMCwgZGVwdGhBcmcgPT09IHVuZGVmaW5lZCA/IDEgOiB0b0ludGVnZXIoZGVwdGhBcmcpKTtcbiAgICByZXR1cm4gQTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgZmxhdHRlbkludG9BcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mbGF0dGVuLWludG8tYXJyYXknKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBhRnVuY3Rpb24gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYS1mdW5jdGlvbicpO1xudmFyIGFycmF5U3BlY2llc0NyZWF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1zcGVjaWVzLWNyZWF0ZScpO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLmZsYXRNYXBgIG1ldGhvZFxuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtZmxhdE1hcFxuJCh7IHRhcmdldDogJ0FycmF5JywgcHJvdG86IHRydWUgfSwge1xuICBmbGF0TWFwOiBmdW5jdGlvbiBmbGF0TWFwKGNhbGxiYWNrZm4gLyogLCB0aGlzQXJnICovKSB7XG4gICAgdmFyIE8gPSB0b09iamVjdCh0aGlzKTtcbiAgICB2YXIgc291cmNlTGVuID0gdG9MZW5ndGgoTy5sZW5ndGgpO1xuICAgIHZhciBBO1xuICAgIGFGdW5jdGlvbihjYWxsYmFja2ZuKTtcbiAgICBBID0gYXJyYXlTcGVjaWVzQ3JlYXRlKE8sIDApO1xuICAgIEEubGVuZ3RoID0gZmxhdHRlbkludG9BcnJheShBLCBPLCBPLCBzb3VyY2VMZW4sIDAsIDEsIGNhbGxiYWNrZm4sIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gQTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgaXNBcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheScpO1xuXG52YXIgbmF0aXZlUmV2ZXJzZSA9IFtdLnJldmVyc2U7XG52YXIgdGVzdCA9IFsxLCAyXTtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5yZXZlcnNlYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5yZXZlcnNlXG4vLyBmaXggZm9yIFNhZmFyaSAxMi4wIGJ1Z1xuLy8gaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE4ODc5NFxuJCh7IHRhcmdldDogJ0FycmF5JywgcHJvdG86IHRydWUsIGZvcmNlZDogU3RyaW5nKHRlc3QpID09PSBTdHJpbmcodGVzdC5yZXZlcnNlKCkpIH0sIHtcbiAgcmV2ZXJzZTogZnVuY3Rpb24gcmV2ZXJzZSgpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tc2VsZi1hc3NpZ25cbiAgICBpZiAoaXNBcnJheSh0aGlzKSkgdGhpcy5sZW5ndGggPSB0aGlzLmxlbmd0aDtcbiAgICByZXR1cm4gbmF0aXZlUmV2ZXJzZS5jYWxsKHRoaXMpO1xuICB9XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoTUVUSE9EX05BTUUsIGFyZ3VtZW50KSB7XG4gIHZhciBtZXRob2QgPSBbXVtNRVRIT0RfTkFNRV07XG4gIHJldHVybiAhIW1ldGhvZCAmJiBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVzZWxlc3MtY2FsbCxuby10aHJvdy1saXRlcmFsXG4gICAgbWV0aG9kLmNhbGwobnVsbCwgYXJndW1lbnQgfHwgZnVuY3Rpb24gKCkgeyB0aHJvdyAxOyB9LCAxKTtcbiAgfSk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBhcnJheU1ldGhvZElzU3RyaWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LW1ldGhvZC1pcy1zdHJpY3QnKTtcblxudmFyIHRlc3QgPSBbXTtcbnZhciBuYXRpdmVTb3J0ID0gdGVzdC5zb3J0O1xuXG4vLyBJRTgtXG52YXIgRkFJTFNfT05fVU5ERUZJTkVEID0gZmFpbHMoZnVuY3Rpb24gKCkge1xuICB0ZXN0LnNvcnQodW5kZWZpbmVkKTtcbn0pO1xuLy8gVjggYnVnXG52YXIgRkFJTFNfT05fTlVMTCA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgdGVzdC5zb3J0KG51bGwpO1xufSk7XG4vLyBPbGQgV2ViS2l0XG52YXIgU1RSSUNUX01FVEhPRCA9IGFycmF5TWV0aG9kSXNTdHJpY3QoJ3NvcnQnKTtcblxudmFyIEZPUkNFRCA9IEZBSUxTX09OX1VOREVGSU5FRCB8fCAhRkFJTFNfT05fTlVMTCB8fCAhU1RSSUNUX01FVEhPRDtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5zb3J0YCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5zb3J0XG4kKHsgdGFyZ2V0OiAnQXJyYXknLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICBzb3J0OiBmdW5jdGlvbiBzb3J0KGNvbXBhcmVmbikge1xuICAgIHJldHVybiBjb21wYXJlZm4gPT09IHVuZGVmaW5lZFxuICAgICAgPyBuYXRpdmVTb3J0LmNhbGwodG9PYmplY3QodGhpcykpXG4gICAgICA6IG5hdGl2ZVNvcnQuY2FsbCh0b09iamVjdCh0aGlzKSwgYUZ1bmN0aW9uKGNvbXBhcmVmbikpO1xuICB9XG59KTtcbiIsICJ2YXIgaW50ZXJuYWxPYmplY3RLZXlzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1rZXlzLWludGVybmFsJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xuXG4vLyBgT2JqZWN0LmtleXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmtleXNcbm1vZHVsZS5leHBvcnRzID0gT2JqZWN0LmtleXMgfHwgZnVuY3Rpb24ga2V5cyhPKSB7XG4gIHJldHVybiBpbnRlcm5hbE9iamVjdEtleXMoTywgZW51bUJ1Z0tleXMpO1xufTtcbiIsICJ2YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgb2JqZWN0S2V5cyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3Qta2V5cycpO1xuXG4vLyBgT2JqZWN0LmRlZmluZVByb3BlcnRpZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmRlZmluZXByb3BlcnRpZXNcbm1vZHVsZS5leHBvcnRzID0gREVTQ1JJUFRPUlMgPyBPYmplY3QuZGVmaW5lUHJvcGVydGllcyA6IGZ1bmN0aW9uIGRlZmluZVByb3BlcnRpZXMoTywgUHJvcGVydGllcykge1xuICBhbk9iamVjdChPKTtcbiAgdmFyIGtleXMgPSBvYmplY3RLZXlzKFByb3BlcnRpZXMpO1xuICB2YXIgbGVuZ3RoID0ga2V5cy5sZW5ndGg7XG4gIHZhciBpbmRleCA9IDA7XG4gIHZhciBrZXk7XG4gIHdoaWxlIChsZW5ndGggPiBpbmRleCkgZGVmaW5lUHJvcGVydHlNb2R1bGUuZihPLCBrZXkgPSBrZXlzW2luZGV4KytdLCBQcm9wZXJ0aWVzW2tleV0pO1xuICByZXR1cm4gTztcbn07XG4iLCAidmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZ2V0QnVpbHRJbignZG9jdW1lbnQnLCAnZG9jdW1lbnRFbGVtZW50Jyk7XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGRlZmluZVByb3BlcnRpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0aWVzJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xudmFyIGhpZGRlbktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGlkZGVuLWtleXMnKTtcbnZhciBodG1sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2h0bWwnKTtcbnZhciBkb2N1bWVudENyZWF0ZUVsZW1lbnQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZG9jdW1lbnQtY3JlYXRlLWVsZW1lbnQnKTtcbnZhciBzaGFyZWRLZXkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2hhcmVkLWtleScpO1xuXG52YXIgR1QgPSAnPic7XG52YXIgTFQgPSAnPCc7XG52YXIgUFJPVE9UWVBFID0gJ3Byb3RvdHlwZSc7XG52YXIgU0NSSVBUID0gJ3NjcmlwdCc7XG52YXIgSUVfUFJPVE8gPSBzaGFyZWRLZXkoJ0lFX1BST1RPJyk7XG5cbnZhciBFbXB0eUNvbnN0cnVjdG9yID0gZnVuY3Rpb24gKCkgeyAvKiBlbXB0eSAqLyB9O1xuXG52YXIgc2NyaXB0VGFnID0gZnVuY3Rpb24gKGNvbnRlbnQpIHtcbiAgcmV0dXJuIExUICsgU0NSSVBUICsgR1QgKyBjb250ZW50ICsgTFQgKyAnLycgKyBTQ1JJUFQgKyBHVDtcbn07XG5cbi8vIENyZWF0ZSBvYmplY3Qgd2l0aCBmYWtlIGBudWxsYCBwcm90b3R5cGU6IHVzZSBBY3RpdmVYIE9iamVjdCB3aXRoIGNsZWFyZWQgcHJvdG90eXBlXG52YXIgTnVsbFByb3RvT2JqZWN0VmlhQWN0aXZlWCA9IGZ1bmN0aW9uIChhY3RpdmVYRG9jdW1lbnQpIHtcbiAgYWN0aXZlWERvY3VtZW50LndyaXRlKHNjcmlwdFRhZygnJykpO1xuICBhY3RpdmVYRG9jdW1lbnQuY2xvc2UoKTtcbiAgdmFyIHRlbXAgPSBhY3RpdmVYRG9jdW1lbnQucGFyZW50V2luZG93Lk9iamVjdDtcbiAgYWN0aXZlWERvY3VtZW50ID0gbnVsbDsgLy8gYXZvaWQgbWVtb3J5IGxlYWtcbiAgcmV0dXJuIHRlbXA7XG59O1xuXG4vLyBDcmVhdGUgb2JqZWN0IHdpdGggZmFrZSBgbnVsbGAgcHJvdG90eXBlOiB1c2UgaWZyYW1lIE9iamVjdCB3aXRoIGNsZWFyZWQgcHJvdG90eXBlXG52YXIgTnVsbFByb3RvT2JqZWN0VmlhSUZyYW1lID0gZnVuY3Rpb24gKCkge1xuICAvLyBUaHJhc2gsIHdhc3RlIGFuZCBzb2RvbXk6IElFIEdDIGJ1Z1xuICB2YXIgaWZyYW1lID0gZG9jdW1lbnRDcmVhdGVFbGVtZW50KCdpZnJhbWUnKTtcbiAgdmFyIEpTID0gJ2phdmEnICsgU0NSSVBUICsgJzonO1xuICB2YXIgaWZyYW1lRG9jdW1lbnQ7XG4gIGlmcmFtZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICBodG1sLmFwcGVuZENoaWxkKGlmcmFtZSk7XG4gIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS96bG9pcm9jay9jb3JlLWpzL2lzc3Vlcy80NzVcbiAgaWZyYW1lLnNyYyA9IFN0cmluZyhKUyk7XG4gIGlmcmFtZURvY3VtZW50ID0gaWZyYW1lLmNvbnRlbnRXaW5kb3cuZG9jdW1lbnQ7XG4gIGlmcmFtZURvY3VtZW50Lm9wZW4oKTtcbiAgaWZyYW1lRG9jdW1lbnQud3JpdGUoc2NyaXB0VGFnKCdkb2N1bWVudC5GPU9iamVjdCcpKTtcbiAgaWZyYW1lRG9jdW1lbnQuY2xvc2UoKTtcbiAgcmV0dXJuIGlmcmFtZURvY3VtZW50LkY7XG59O1xuXG4vLyBDaGVjayBmb3IgZG9jdW1lbnQuZG9tYWluIGFuZCBhY3RpdmUgeCBzdXBwb3J0XG4vLyBObyBuZWVkIHRvIHVzZSBhY3RpdmUgeCBhcHByb2FjaCB3aGVuIGRvY3VtZW50LmRvbWFpbiBpcyBub3Qgc2V0XG4vLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2VzLXNoaW1zL2VzNS1zaGltL2lzc3Vlcy8xNTBcbi8vIHZhcmlhdGlvbiBvZiBodHRwczovL2dpdGh1Yi5jb20va2l0Y2FtYnJpZGdlL2VzNS1zaGltL2NvbW1pdC80ZjczOGFjMDY2MzQ2XG4vLyBhdm9pZCBJRSBHQyBidWdcbnZhciBhY3RpdmVYRG9jdW1lbnQ7XG52YXIgTnVsbFByb3RvT2JqZWN0ID0gZnVuY3Rpb24gKCkge1xuICB0cnkge1xuICAgIC8qIGdsb2JhbCBBY3RpdmVYT2JqZWN0ICovXG4gICAgYWN0aXZlWERvY3VtZW50ID0gZG9jdW1lbnQuZG9tYWluICYmIG5ldyBBY3RpdmVYT2JqZWN0KCdodG1sZmlsZScpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBpZ25vcmUgKi8gfVxuICBOdWxsUHJvdG9PYmplY3QgPSBhY3RpdmVYRG9jdW1lbnQgPyBOdWxsUHJvdG9PYmplY3RWaWFBY3RpdmVYKGFjdGl2ZVhEb2N1bWVudCkgOiBOdWxsUHJvdG9PYmplY3RWaWFJRnJhbWUoKTtcbiAgdmFyIGxlbmd0aCA9IGVudW1CdWdLZXlzLmxlbmd0aDtcbiAgd2hpbGUgKGxlbmd0aC0tKSBkZWxldGUgTnVsbFByb3RvT2JqZWN0W1BST1RPVFlQRV1bZW51bUJ1Z0tleXNbbGVuZ3RoXV07XG4gIHJldHVybiBOdWxsUHJvdG9PYmplY3QoKTtcbn07XG5cbmhpZGRlbktleXNbSUVfUFJPVE9dID0gdHJ1ZTtcblxuLy8gYE9iamVjdC5jcmVhdGVgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmNyZWF0ZVxubW9kdWxlLmV4cG9ydHMgPSBPYmplY3QuY3JlYXRlIHx8IGZ1bmN0aW9uIGNyZWF0ZShPLCBQcm9wZXJ0aWVzKSB7XG4gIHZhciByZXN1bHQ7XG4gIGlmIChPICE9PSBudWxsKSB7XG4gICAgRW1wdHlDb25zdHJ1Y3RvcltQUk9UT1RZUEVdID0gYW5PYmplY3QoTyk7XG4gICAgcmVzdWx0ID0gbmV3IEVtcHR5Q29uc3RydWN0b3IoKTtcbiAgICBFbXB0eUNvbnN0cnVjdG9yW1BST1RPVFlQRV0gPSBudWxsO1xuICAgIC8vIGFkZCBcIl9fcHJvdG9fX1wiIGZvciBPYmplY3QuZ2V0UHJvdG90eXBlT2YgcG9seWZpbGxcbiAgICByZXN1bHRbSUVfUFJPVE9dID0gTztcbiAgfSBlbHNlIHJlc3VsdCA9IE51bGxQcm90b09iamVjdCgpO1xuICByZXR1cm4gUHJvcGVydGllcyA9PT0gdW5kZWZpbmVkID8gcmVzdWx0IDogZGVmaW5lUHJvcGVydGllcyhyZXN1bHQsIFByb3BlcnRpZXMpO1xufTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgY3JlYXRlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1jcmVhdGUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciBVTlNDT1BBQkxFUyA9IHdlbGxLbm93blN5bWJvbCgndW5zY29wYWJsZXMnKTtcbnZhciBBcnJheVByb3RvdHlwZSA9IEFycmF5LnByb3RvdHlwZTtcblxuLy8gQXJyYXkucHJvdG90eXBlW0BAdW5zY29wYWJsZXNdXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUtQEB1bnNjb3BhYmxlc1xuaWYgKEFycmF5UHJvdG90eXBlW1VOU0NPUEFCTEVTXSA9PSB1bmRlZmluZWQpIHtcbiAgZGVmaW5lUHJvcGVydHlNb2R1bGUuZihBcnJheVByb3RvdHlwZSwgVU5TQ09QQUJMRVMsIHtcbiAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgdmFsdWU6IGNyZWF0ZShudWxsKVxuICB9KTtcbn1cblxuLy8gYWRkIGEga2V5IHRvIEFycmF5LnByb3RvdHlwZVtAQHVuc2NvcGFibGVzXVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoa2V5KSB7XG4gIEFycmF5UHJvdG90eXBlW1VOU0NPUEFCTEVTXVtrZXldID0gdHJ1ZTtcbn07XG4iLCAiLy8gdGhpcyBtZXRob2Qgd2FzIGFkZGVkIHRvIHVuc2NvcGFibGVzIGFmdGVyIGltcGxlbWVudGF0aW9uXG4vLyBpbiBwb3B1bGFyIGVuZ2luZXMsIHNvIGl0J3MgbW92ZWQgdG8gYSBzZXBhcmF0ZSBtb2R1bGVcbnZhciBhZGRUb1Vuc2NvcGFibGVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkZC10by11bnNjb3BhYmxlcycpO1xuXG5hZGRUb1Vuc2NvcGFibGVzKCdmbGF0Jyk7XG4iLCAiLy8gdGhpcyBtZXRob2Qgd2FzIGFkZGVkIHRvIHVuc2NvcGFibGVzIGFmdGVyIGltcGxlbWVudGF0aW9uXG4vLyBpbiBwb3B1bGFyIGVuZ2luZXMsIHNvIGl0J3MgbW92ZWQgdG8gYSBzZXBhcmF0ZSBtb2R1bGVcbnZhciBhZGRUb1Vuc2NvcGFibGVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkZC10by11bnNjb3BhYmxlcycpO1xuXG5hZGRUb1Vuc2NvcGFibGVzKCdmbGF0TWFwJyk7XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB0eXBlb2YgQXJyYXlCdWZmZXIgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiBEYXRhVmlldyAhPT0gJ3VuZGVmaW5lZCc7XG4iLCAidmFyIHJlZGVmaW5lID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZGVmaW5lJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKHRhcmdldCwgc3JjLCBvcHRpb25zKSB7XG4gIGZvciAodmFyIGtleSBpbiBzcmMpIHJlZGVmaW5lKHRhcmdldCwga2V5LCBzcmNba2V5XSwgb3B0aW9ucyk7XG4gIHJldHVybiB0YXJnZXQ7XG59O1xuIiwgIm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBDb25zdHJ1Y3RvciwgbmFtZSkge1xuICBpZiAoIShpdCBpbnN0YW5jZW9mIENvbnN0cnVjdG9yKSkge1xuICAgIHRocm93IFR5cGVFcnJvcignSW5jb3JyZWN0ICcgKyAobmFtZSA/IG5hbWUgKyAnICcgOiAnJykgKyAnaW52b2NhdGlvbicpO1xuICB9IHJldHVybiBpdDtcbn07XG4iLCAidmFyIHRvSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbnRlZ2VyJyk7XG52YXIgdG9MZW5ndGggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tbGVuZ3RoJyk7XG5cbi8vIGBUb0luZGV4YCBhYnN0cmFjdCBvcGVyYXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXRvaW5kZXhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIGlmIChpdCA9PT0gdW5kZWZpbmVkKSByZXR1cm4gMDtcbiAgdmFyIG51bWJlciA9IHRvSW50ZWdlcihpdCk7XG4gIHZhciBsZW5ndGggPSB0b0xlbmd0aChudW1iZXIpO1xuICBpZiAobnVtYmVyICE9PSBsZW5ndGgpIHRocm93IFJhbmdlRXJyb3IoJ1dyb25nIGxlbmd0aCBvciBpbmRleCcpO1xuICByZXR1cm4gbGVuZ3RoO1xufTtcbiIsICIvLyBJRUVFNzU0IGNvbnZlcnNpb25zIGJhc2VkIG9uIGh0dHBzOi8vZ2l0aHViLmNvbS9mZXJvc3MvaWVlZTc1NFxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNoYWRvdy1yZXN0cmljdGVkLW5hbWVzXG52YXIgSW5maW5pdHkgPSAxIC8gMDtcbnZhciBhYnMgPSBNYXRoLmFicztcbnZhciBwb3cgPSBNYXRoLnBvdztcbnZhciBmbG9vciA9IE1hdGguZmxvb3I7XG52YXIgbG9nID0gTWF0aC5sb2c7XG52YXIgTE4yID0gTWF0aC5MTjI7XG5cbnZhciBwYWNrID0gZnVuY3Rpb24gKG51bWJlciwgbWFudGlzc2FMZW5ndGgsIGJ5dGVzKSB7XG4gIHZhciBidWZmZXIgPSBuZXcgQXJyYXkoYnl0ZXMpO1xuICB2YXIgZXhwb25lbnRMZW5ndGggPSBieXRlcyAqIDggLSBtYW50aXNzYUxlbmd0aCAtIDE7XG4gIHZhciBlTWF4ID0gKDEgPDwgZXhwb25lbnRMZW5ndGgpIC0gMTtcbiAgdmFyIGVCaWFzID0gZU1heCA+PiAxO1xuICB2YXIgcnQgPSBtYW50aXNzYUxlbmd0aCA9PT0gMjMgPyBwb3coMiwgLTI0KSAtIHBvdygyLCAtNzcpIDogMDtcbiAgdmFyIHNpZ24gPSBudW1iZXIgPCAwIHx8IG51bWJlciA9PT0gMCAmJiAxIC8gbnVtYmVyIDwgMCA/IDEgOiAwO1xuICB2YXIgaW5kZXggPSAwO1xuICB2YXIgZXhwb25lbnQsIG1hbnRpc3NhLCBjO1xuICBudW1iZXIgPSBhYnMobnVtYmVyKTtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICBpZiAobnVtYmVyICE9IG51bWJlciB8fCBudW1iZXIgPT09IEluZmluaXR5KSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICAgIG1hbnRpc3NhID0gbnVtYmVyICE9IG51bWJlciA/IDEgOiAwO1xuICAgIGV4cG9uZW50ID0gZU1heDtcbiAgfSBlbHNlIHtcbiAgICBleHBvbmVudCA9IGZsb29yKGxvZyhudW1iZXIpIC8gTE4yKTtcbiAgICBpZiAobnVtYmVyICogKGMgPSBwb3coMiwgLWV4cG9uZW50KSkgPCAxKSB7XG4gICAgICBleHBvbmVudC0tO1xuICAgICAgYyAqPSAyO1xuICAgIH1cbiAgICBpZiAoZXhwb25lbnQgKyBlQmlhcyA+PSAxKSB7XG4gICAgICBudW1iZXIgKz0gcnQgLyBjO1xuICAgIH0gZWxzZSB7XG4gICAgICBudW1iZXIgKz0gcnQgKiBwb3coMiwgMSAtIGVCaWFzKTtcbiAgICB9XG4gICAgaWYgKG51bWJlciAqIGMgPj0gMikge1xuICAgICAgZXhwb25lbnQrKztcbiAgICAgIGMgLz0gMjtcbiAgICB9XG4gICAgaWYgKGV4cG9uZW50ICsgZUJpYXMgPj0gZU1heCkge1xuICAgICAgbWFudGlzc2EgPSAwO1xuICAgICAgZXhwb25lbnQgPSBlTWF4O1xuICAgIH0gZWxzZSBpZiAoZXhwb25lbnQgKyBlQmlhcyA+PSAxKSB7XG4gICAgICBtYW50aXNzYSA9IChudW1iZXIgKiBjIC0gMSkgKiBwb3coMiwgbWFudGlzc2FMZW5ndGgpO1xuICAgICAgZXhwb25lbnQgPSBleHBvbmVudCArIGVCaWFzO1xuICAgIH0gZWxzZSB7XG4gICAgICBtYW50aXNzYSA9IG51bWJlciAqIHBvdygyLCBlQmlhcyAtIDEpICogcG93KDIsIG1hbnRpc3NhTGVuZ3RoKTtcbiAgICAgIGV4cG9uZW50ID0gMDtcbiAgICB9XG4gIH1cbiAgZm9yICg7IG1hbnRpc3NhTGVuZ3RoID49IDg7IGJ1ZmZlcltpbmRleCsrXSA9IG1hbnRpc3NhICYgMjU1LCBtYW50aXNzYSAvPSAyNTYsIG1hbnRpc3NhTGVuZ3RoIC09IDgpO1xuICBleHBvbmVudCA9IGV4cG9uZW50IDw8IG1hbnRpc3NhTGVuZ3RoIHwgbWFudGlzc2E7XG4gIGV4cG9uZW50TGVuZ3RoICs9IG1hbnRpc3NhTGVuZ3RoO1xuICBmb3IgKDsgZXhwb25lbnRMZW5ndGggPiAwOyBidWZmZXJbaW5kZXgrK10gPSBleHBvbmVudCAmIDI1NSwgZXhwb25lbnQgLz0gMjU2LCBleHBvbmVudExlbmd0aCAtPSA4KTtcbiAgYnVmZmVyWy0taW5kZXhdIHw9IHNpZ24gKiAxMjg7XG4gIHJldHVybiBidWZmZXI7XG59O1xuXG52YXIgdW5wYWNrID0gZnVuY3Rpb24gKGJ1ZmZlciwgbWFudGlzc2FMZW5ndGgpIHtcbiAgdmFyIGJ5dGVzID0gYnVmZmVyLmxlbmd0aDtcbiAgdmFyIGV4cG9uZW50TGVuZ3RoID0gYnl0ZXMgKiA4IC0gbWFudGlzc2FMZW5ndGggLSAxO1xuICB2YXIgZU1heCA9ICgxIDw8IGV4cG9uZW50TGVuZ3RoKSAtIDE7XG4gIHZhciBlQmlhcyA9IGVNYXggPj4gMTtcbiAgdmFyIG5CaXRzID0gZXhwb25lbnRMZW5ndGggLSA3O1xuICB2YXIgaW5kZXggPSBieXRlcyAtIDE7XG4gIHZhciBzaWduID0gYnVmZmVyW2luZGV4LS1dO1xuICB2YXIgZXhwb25lbnQgPSBzaWduICYgMTI3O1xuICB2YXIgbWFudGlzc2E7XG4gIHNpZ24gPj49IDc7XG4gIGZvciAoOyBuQml0cyA+IDA7IGV4cG9uZW50ID0gZXhwb25lbnQgKiAyNTYgKyBidWZmZXJbaW5kZXhdLCBpbmRleC0tLCBuQml0cyAtPSA4KTtcbiAgbWFudGlzc2EgPSBleHBvbmVudCAmICgxIDw8IC1uQml0cykgLSAxO1xuICBleHBvbmVudCA+Pj0gLW5CaXRzO1xuICBuQml0cyArPSBtYW50aXNzYUxlbmd0aDtcbiAgZm9yICg7IG5CaXRzID4gMDsgbWFudGlzc2EgPSBtYW50aXNzYSAqIDI1NiArIGJ1ZmZlcltpbmRleF0sIGluZGV4LS0sIG5CaXRzIC09IDgpO1xuICBpZiAoZXhwb25lbnQgPT09IDApIHtcbiAgICBleHBvbmVudCA9IDEgLSBlQmlhcztcbiAgfSBlbHNlIGlmIChleHBvbmVudCA9PT0gZU1heCkge1xuICAgIHJldHVybiBtYW50aXNzYSA/IE5hTiA6IHNpZ24gPyAtSW5maW5pdHkgOiBJbmZpbml0eTtcbiAgfSBlbHNlIHtcbiAgICBtYW50aXNzYSA9IG1hbnRpc3NhICsgcG93KDIsIG1hbnRpc3NhTGVuZ3RoKTtcbiAgICBleHBvbmVudCA9IGV4cG9uZW50IC0gZUJpYXM7XG4gIH0gcmV0dXJuIChzaWduID8gLTEgOiAxKSAqIG1hbnRpc3NhICogcG93KDIsIGV4cG9uZW50IC0gbWFudGlzc2FMZW5ndGgpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIHBhY2s6IHBhY2ssXG4gIHVucGFjazogdW5wYWNrXG59O1xuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIGZ1bmN0aW9uIEYoKSB7IC8qIGVtcHR5ICovIH1cbiAgRi5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBudWxsO1xuICByZXR1cm4gT2JqZWN0LmdldFByb3RvdHlwZU9mKG5ldyBGKCkpICE9PSBGLnByb3RvdHlwZTtcbn0pO1xuIiwgInZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgc2hhcmVkS2V5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NoYXJlZC1rZXknKTtcbnZhciBDT1JSRUNUX1BST1RPVFlQRV9HRVRURVIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY29ycmVjdC1wcm90b3R5cGUtZ2V0dGVyJyk7XG5cbnZhciBJRV9QUk9UTyA9IHNoYXJlZEtleSgnSUVfUFJPVE8nKTtcbnZhciBPYmplY3RQcm90b3R5cGUgPSBPYmplY3QucHJvdG90eXBlO1xuXG4vLyBgT2JqZWN0LmdldFByb3RvdHlwZU9mYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLW9iamVjdC5nZXRwcm90b3R5cGVvZlxubW9kdWxlLmV4cG9ydHMgPSBDT1JSRUNUX1BST1RPVFlQRV9HRVRURVIgPyBPYmplY3QuZ2V0UHJvdG90eXBlT2YgOiBmdW5jdGlvbiAoTykge1xuICBPID0gdG9PYmplY3QoTyk7XG4gIGlmIChoYXMoTywgSUVfUFJPVE8pKSByZXR1cm4gT1tJRV9QUk9UT107XG4gIGlmICh0eXBlb2YgTy5jb25zdHJ1Y3RvciA9PSAnZnVuY3Rpb24nICYmIE8gaW5zdGFuY2VvZiBPLmNvbnN0cnVjdG9yKSB7XG4gICAgcmV0dXJuIE8uY29uc3RydWN0b3IucHJvdG90eXBlO1xuICB9IHJldHVybiBPIGluc3RhbmNlb2YgT2JqZWN0ID8gT2JqZWN0UHJvdG90eXBlIDogbnVsbDtcbn07XG4iLCAidmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoIWlzT2JqZWN0KGl0KSAmJiBpdCAhPT0gbnVsbCkge1xuICAgIHRocm93IFR5cGVFcnJvcihcIkNhbid0IHNldCBcIiArIFN0cmluZyhpdCkgKyAnIGFzIGEgcHJvdG90eXBlJyk7XG4gIH0gcmV0dXJuIGl0O1xufTtcbiIsICJ2YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgYVBvc3NpYmxlUHJvdG90eXBlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2EtcG9zc2libGUtcHJvdG90eXBlJyk7XG5cbi8vIGBPYmplY3Quc2V0UHJvdG90eXBlT2ZgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LnNldHByb3RvdHlwZW9mXG4vLyBXb3JrcyB3aXRoIF9fcHJvdG9fXyBvbmx5LiBPbGQgdjggY2FuJ3Qgd29yayB3aXRoIG51bGwgcHJvdG8gb2JqZWN0cy5cbi8qIGVzbGludC1kaXNhYmxlIG5vLXByb3RvICovXG5tb2R1bGUuZXhwb3J0cyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fCAoJ19fcHJvdG9fXycgaW4ge30gPyBmdW5jdGlvbiAoKSB7XG4gIHZhciBDT1JSRUNUX1NFVFRFUiA9IGZhbHNlO1xuICB2YXIgdGVzdCA9IHt9O1xuICB2YXIgc2V0dGVyO1xuICB0cnkge1xuICAgIHNldHRlciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoT2JqZWN0LnByb3RvdHlwZSwgJ19fcHJvdG9fXycpLnNldDtcbiAgICBzZXR0ZXIuY2FsbCh0ZXN0LCBbXSk7XG4gICAgQ09SUkVDVF9TRVRURVIgPSB0ZXN0IGluc3RhbmNlb2YgQXJyYXk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7IC8qIGVtcHR5ICovIH1cbiAgcmV0dXJuIGZ1bmN0aW9uIHNldFByb3RvdHlwZU9mKE8sIHByb3RvKSB7XG4gICAgYW5PYmplY3QoTyk7XG4gICAgYVBvc3NpYmxlUHJvdG90eXBlKHByb3RvKTtcbiAgICBpZiAoQ09SUkVDVF9TRVRURVIpIHNldHRlci5jYWxsKE8sIHByb3RvKTtcbiAgICBlbHNlIE8uX19wcm90b19fID0gcHJvdG87XG4gICAgcmV0dXJuIE87XG4gIH07XG59KCkgOiB1bmRlZmluZWQpO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0Fic29sdXRlSW5kZXggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tYWJzb2x1dGUtaW5kZXgnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5maWxsYCBtZXRob2QgaW1wbGVtZW50YXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5maWxsXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGZpbGwodmFsdWUgLyogLCBzdGFydCA9IDAsIGVuZCA9IEBsZW5ndGggKi8pIHtcbiAgdmFyIE8gPSB0b09iamVjdCh0aGlzKTtcbiAgdmFyIGxlbmd0aCA9IHRvTGVuZ3RoKE8ubGVuZ3RoKTtcbiAgdmFyIGFyZ3VtZW50c0xlbmd0aCA9IGFyZ3VtZW50cy5sZW5ndGg7XG4gIHZhciBpbmRleCA9IHRvQWJzb2x1dGVJbmRleChhcmd1bWVudHNMZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkLCBsZW5ndGgpO1xuICB2YXIgZW5kID0gYXJndW1lbnRzTGVuZ3RoID4gMiA/IGFyZ3VtZW50c1syXSA6IHVuZGVmaW5lZDtcbiAgdmFyIGVuZFBvcyA9IGVuZCA9PT0gdW5kZWZpbmVkID8gbGVuZ3RoIDogdG9BYnNvbHV0ZUluZGV4KGVuZCwgbGVuZ3RoKTtcbiAgd2hpbGUgKGVuZFBvcyA+IGluZGV4KSBPW2luZGV4KytdID0gdmFsdWU7XG4gIHJldHVybiBPO1xufTtcbiIsICJ2YXIgZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpLmY7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xuXG52YXIgVE9fU1RSSU5HX1RBRyA9IHdlbGxLbm93blN5bWJvbCgndG9TdHJpbmdUYWcnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQsIFRBRywgU1RBVElDKSB7XG4gIGlmIChpdCAmJiAhaGFzKGl0ID0gU1RBVElDID8gaXQgOiBpdC5wcm90b3R5cGUsIFRPX1NUUklOR19UQUcpKSB7XG4gICAgZGVmaW5lUHJvcGVydHkoaXQsIFRPX1NUUklOR19UQUcsIHsgY29uZmlndXJhYmxlOiB0cnVlLCB2YWx1ZTogVEFHIH0pO1xuICB9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBOQVRJVkVfQVJSQVlfQlVGRkVSID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LWJ1ZmZlci1uYXRpdmUnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgcmVkZWZpbmVBbGwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUtYWxsJyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBhbkluc3RhbmNlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLWluc3RhbmNlJyk7XG52YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWluZGV4Jyk7XG52YXIgSUVFRTc1NCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pZWVlNzU0Jyk7XG52YXIgZ2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1wcm90b3R5cGUtb2YnKTtcbnZhciBzZXRQcm90b3R5cGVPZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3Qtc2V0LXByb3RvdHlwZS1vZicpO1xudmFyIGdldE93blByb3BlcnR5TmFtZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktbmFtZXMnKS5mO1xudmFyIGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKS5mO1xudmFyIGFycmF5RmlsbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1maWxsJyk7XG52YXIgc2V0VG9TdHJpbmdUYWcgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2V0LXRvLXN0cmluZy10YWcnKTtcbnZhciBJbnRlcm5hbFN0YXRlTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlJyk7XG5cbnZhciBnZXRJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5nZXQ7XG52YXIgc2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuc2V0O1xudmFyIEFSUkFZX0JVRkZFUiA9ICdBcnJheUJ1ZmZlcic7XG52YXIgREFUQV9WSUVXID0gJ0RhdGFWaWV3JztcbnZhciBQUk9UT1RZUEUgPSAncHJvdG90eXBlJztcbnZhciBXUk9OR19MRU5HVEggPSAnV3JvbmcgbGVuZ3RoJztcbnZhciBXUk9OR19JTkRFWCA9ICdXcm9uZyBpbmRleCc7XG52YXIgTmF0aXZlQXJyYXlCdWZmZXIgPSBnbG9iYWxbQVJSQVlfQlVGRkVSXTtcbnZhciAkQXJyYXlCdWZmZXIgPSBOYXRpdmVBcnJheUJ1ZmZlcjtcbnZhciAkRGF0YVZpZXcgPSBnbG9iYWxbREFUQV9WSUVXXTtcbnZhciAkRGF0YVZpZXdQcm90b3R5cGUgPSAkRGF0YVZpZXcgJiYgJERhdGFWaWV3W1BST1RPVFlQRV07XG52YXIgT2JqZWN0UHJvdG90eXBlID0gT2JqZWN0LnByb3RvdHlwZTtcbnZhciBSYW5nZUVycm9yID0gZ2xvYmFsLlJhbmdlRXJyb3I7XG5cbnZhciBwYWNrSUVFRTc1NCA9IElFRUU3NTQucGFjaztcbnZhciB1bnBhY2tJRUVFNzU0ID0gSUVFRTc1NC51bnBhY2s7XG5cbnZhciBwYWNrSW50OCA9IGZ1bmN0aW9uIChudW1iZXIpIHtcbiAgcmV0dXJuIFtudW1iZXIgJiAweEZGXTtcbn07XG5cbnZhciBwYWNrSW50MTYgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBbbnVtYmVyICYgMHhGRiwgbnVtYmVyID4+IDggJiAweEZGXTtcbn07XG5cbnZhciBwYWNrSW50MzIgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBbbnVtYmVyICYgMHhGRiwgbnVtYmVyID4+IDggJiAweEZGLCBudW1iZXIgPj4gMTYgJiAweEZGLCBudW1iZXIgPj4gMjQgJiAweEZGXTtcbn07XG5cbnZhciB1bnBhY2tJbnQzMiA9IGZ1bmN0aW9uIChidWZmZXIpIHtcbiAgcmV0dXJuIGJ1ZmZlclszXSA8PCAyNCB8IGJ1ZmZlclsyXSA8PCAxNiB8IGJ1ZmZlclsxXSA8PCA4IHwgYnVmZmVyWzBdO1xufTtcblxudmFyIHBhY2tGbG9hdDMyID0gZnVuY3Rpb24gKG51bWJlcikge1xuICByZXR1cm4gcGFja0lFRUU3NTQobnVtYmVyLCAyMywgNCk7XG59O1xuXG52YXIgcGFja0Zsb2F0NjQgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBwYWNrSUVFRTc1NChudW1iZXIsIDUyLCA4KTtcbn07XG5cbnZhciBhZGRHZXR0ZXIgPSBmdW5jdGlvbiAoQ29uc3RydWN0b3IsIGtleSkge1xuICBkZWZpbmVQcm9wZXJ0eShDb25zdHJ1Y3RvcltQUk9UT1RZUEVdLCBrZXksIHsgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpW2tleV07IH0gfSk7XG59O1xuXG52YXIgZ2V0ID0gZnVuY3Rpb24gKHZpZXcsIGNvdW50LCBpbmRleCwgaXNMaXR0bGVFbmRpYW4pIHtcbiAgdmFyIGludEluZGV4ID0gdG9JbmRleChpbmRleCk7XG4gIHZhciBzdG9yZSA9IGdldEludGVybmFsU3RhdGUodmlldyk7XG4gIGlmIChpbnRJbmRleCArIGNvdW50ID4gc3RvcmUuYnl0ZUxlbmd0aCkgdGhyb3cgUmFuZ2VFcnJvcihXUk9OR19JTkRFWCk7XG4gIHZhciBieXRlcyA9IGdldEludGVybmFsU3RhdGUoc3RvcmUuYnVmZmVyKS5ieXRlcztcbiAgdmFyIHN0YXJ0ID0gaW50SW5kZXggKyBzdG9yZS5ieXRlT2Zmc2V0O1xuICB2YXIgcGFjayA9IGJ5dGVzLnNsaWNlKHN0YXJ0LCBzdGFydCArIGNvdW50KTtcbiAgcmV0dXJuIGlzTGl0dGxlRW5kaWFuID8gcGFjayA6IHBhY2sucmV2ZXJzZSgpO1xufTtcblxudmFyIHNldCA9IGZ1bmN0aW9uICh2aWV3LCBjb3VudCwgaW5kZXgsIGNvbnZlcnNpb24sIHZhbHVlLCBpc0xpdHRsZUVuZGlhbikge1xuICB2YXIgaW50SW5kZXggPSB0b0luZGV4KGluZGV4KTtcbiAgdmFyIHN0b3JlID0gZ2V0SW50ZXJuYWxTdGF0ZSh2aWV3KTtcbiAgaWYgKGludEluZGV4ICsgY291bnQgPiBzdG9yZS5ieXRlTGVuZ3RoKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0lOREVYKTtcbiAgdmFyIGJ5dGVzID0gZ2V0SW50ZXJuYWxTdGF0ZShzdG9yZS5idWZmZXIpLmJ5dGVzO1xuICB2YXIgc3RhcnQgPSBpbnRJbmRleCArIHN0b3JlLmJ5dGVPZmZzZXQ7XG4gIHZhciBwYWNrID0gY29udmVyc2lvbigrdmFsdWUpO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IGNvdW50OyBpKyspIGJ5dGVzW3N0YXJ0ICsgaV0gPSBwYWNrW2lzTGl0dGxlRW5kaWFuID8gaSA6IGNvdW50IC0gaSAtIDFdO1xufTtcblxuaWYgKCFOQVRJVkVfQVJSQVlfQlVGRkVSKSB7XG4gICRBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIEFycmF5QnVmZmVyKGxlbmd0aCkge1xuICAgIGFuSW5zdGFuY2UodGhpcywgJEFycmF5QnVmZmVyLCBBUlJBWV9CVUZGRVIpO1xuICAgIHZhciBieXRlTGVuZ3RoID0gdG9JbmRleChsZW5ndGgpO1xuICAgIHNldEludGVybmFsU3RhdGUodGhpcywge1xuICAgICAgYnl0ZXM6IGFycmF5RmlsbC5jYWxsKG5ldyBBcnJheShieXRlTGVuZ3RoKSwgMCksXG4gICAgICBieXRlTGVuZ3RoOiBieXRlTGVuZ3RoXG4gICAgfSk7XG4gICAgaWYgKCFERVNDUklQVE9SUykgdGhpcy5ieXRlTGVuZ3RoID0gYnl0ZUxlbmd0aDtcbiAgfTtcblxuICAkRGF0YVZpZXcgPSBmdW5jdGlvbiBEYXRhVmlldyhidWZmZXIsIGJ5dGVPZmZzZXQsIGJ5dGVMZW5ndGgpIHtcbiAgICBhbkluc3RhbmNlKHRoaXMsICREYXRhVmlldywgREFUQV9WSUVXKTtcbiAgICBhbkluc3RhbmNlKGJ1ZmZlciwgJEFycmF5QnVmZmVyLCBEQVRBX1ZJRVcpO1xuICAgIHZhciBidWZmZXJMZW5ndGggPSBnZXRJbnRlcm5hbFN0YXRlKGJ1ZmZlcikuYnl0ZUxlbmd0aDtcbiAgICB2YXIgb2Zmc2V0ID0gdG9JbnRlZ2VyKGJ5dGVPZmZzZXQpO1xuICAgIGlmIChvZmZzZXQgPCAwIHx8IG9mZnNldCA+IGJ1ZmZlckxlbmd0aCkgdGhyb3cgUmFuZ2VFcnJvcignV3Jvbmcgb2Zmc2V0Jyk7XG4gICAgYnl0ZUxlbmd0aCA9IGJ5dGVMZW5ndGggPT09IHVuZGVmaW5lZCA/IGJ1ZmZlckxlbmd0aCAtIG9mZnNldCA6IHRvTGVuZ3RoKGJ5dGVMZW5ndGgpO1xuICAgIGlmIChvZmZzZXQgKyBieXRlTGVuZ3RoID4gYnVmZmVyTGVuZ3RoKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgc2V0SW50ZXJuYWxTdGF0ZSh0aGlzLCB7XG4gICAgICBidWZmZXI6IGJ1ZmZlcixcbiAgICAgIGJ5dGVMZW5ndGg6IGJ5dGVMZW5ndGgsXG4gICAgICBieXRlT2Zmc2V0OiBvZmZzZXRcbiAgICB9KTtcbiAgICBpZiAoIURFU0NSSVBUT1JTKSB7XG4gICAgICB0aGlzLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHRoaXMuYnl0ZUxlbmd0aCA9IGJ5dGVMZW5ndGg7XG4gICAgICB0aGlzLmJ5dGVPZmZzZXQgPSBvZmZzZXQ7XG4gICAgfVxuICB9O1xuXG4gIGlmIChERVNDUklQVE9SUykge1xuICAgIGFkZEdldHRlcigkQXJyYXlCdWZmZXIsICdieXRlTGVuZ3RoJyk7XG4gICAgYWRkR2V0dGVyKCREYXRhVmlldywgJ2J1ZmZlcicpO1xuICAgIGFkZEdldHRlcigkRGF0YVZpZXcsICdieXRlTGVuZ3RoJyk7XG4gICAgYWRkR2V0dGVyKCREYXRhVmlldywgJ2J5dGVPZmZzZXQnKTtcbiAgfVxuXG4gIHJlZGVmaW5lQWxsKCREYXRhVmlld1tQUk9UT1RZUEVdLCB7XG4gICAgZ2V0SW50ODogZnVuY3Rpb24gZ2V0SW50OChieXRlT2Zmc2V0KSB7XG4gICAgICByZXR1cm4gZ2V0KHRoaXMsIDEsIGJ5dGVPZmZzZXQpWzBdIDw8IDI0ID4+IDI0O1xuICAgIH0sXG4gICAgZ2V0VWludDg6IGZ1bmN0aW9uIGdldFVpbnQ4KGJ5dGVPZmZzZXQpIHtcbiAgICAgIHJldHVybiBnZXQodGhpcywgMSwgYnl0ZU9mZnNldClbMF07XG4gICAgfSxcbiAgICBnZXRJbnQxNjogZnVuY3Rpb24gZ2V0SW50MTYoYnl0ZU9mZnNldCAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgdmFyIGJ5dGVzID0gZ2V0KHRoaXMsIDIsIGJ5dGVPZmZzZXQsIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKTtcbiAgICAgIHJldHVybiAoYnl0ZXNbMV0gPDwgOCB8IGJ5dGVzWzBdKSA8PCAxNiA+PiAxNjtcbiAgICB9LFxuICAgIGdldFVpbnQxNjogZnVuY3Rpb24gZ2V0VWludDE2KGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHZhciBieXRlcyA9IGdldCh0aGlzLCAyLCBieXRlT2Zmc2V0LCBhcmd1bWVudHMubGVuZ3RoID4gMSA/IGFyZ3VtZW50c1sxXSA6IHVuZGVmaW5lZCk7XG4gICAgICByZXR1cm4gYnl0ZXNbMV0gPDwgOCB8IGJ5dGVzWzBdO1xuICAgIH0sXG4gICAgZ2V0SW50MzI6IGZ1bmN0aW9uIGdldEludDMyKGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHJldHVybiB1bnBhY2tJbnQzMihnZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpKTtcbiAgICB9LFxuICAgIGdldFVpbnQzMjogZnVuY3Rpb24gZ2V0VWludDMyKGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHJldHVybiB1bnBhY2tJbnQzMihnZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpKSA+Pj4gMDtcbiAgICB9LFxuICAgIGdldEZsb2F0MzI6IGZ1bmN0aW9uIGdldEZsb2F0MzIoYnl0ZU9mZnNldCAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgcmV0dXJuIHVucGFja0lFRUU3NTQoZ2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKSwgMjMpO1xuICAgIH0sXG4gICAgZ2V0RmxvYXQ2NDogZnVuY3Rpb24gZ2V0RmxvYXQ2NChieXRlT2Zmc2V0IC8qICwgbGl0dGxlRW5kaWFuICovKSB7XG4gICAgICByZXR1cm4gdW5wYWNrSUVFRTc1NChnZXQodGhpcywgOCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpLCA1Mik7XG4gICAgfSxcbiAgICBzZXRJbnQ4OiBmdW5jdGlvbiBzZXRJbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBzZXQodGhpcywgMSwgYnl0ZU9mZnNldCwgcGFja0ludDgsIHZhbHVlKTtcbiAgICB9LFxuICAgIHNldFVpbnQ4OiBmdW5jdGlvbiBzZXRVaW50OChieXRlT2Zmc2V0LCB2YWx1ZSkge1xuICAgICAgc2V0KHRoaXMsIDEsIGJ5dGVPZmZzZXQsIHBhY2tJbnQ4LCB2YWx1ZSk7XG4gICAgfSxcbiAgICBzZXRJbnQxNjogZnVuY3Rpb24gc2V0SW50MTYoYnl0ZU9mZnNldCwgdmFsdWUgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHNldCh0aGlzLCAyLCBieXRlT2Zmc2V0LCBwYWNrSW50MTYsIHZhbHVlLCBhcmd1bWVudHMubGVuZ3RoID4gMiA/IGFyZ3VtZW50c1syXSA6IHVuZGVmaW5lZCk7XG4gICAgfSxcbiAgICBzZXRVaW50MTY6IGZ1bmN0aW9uIHNldFVpbnQxNihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDIsIGJ5dGVPZmZzZXQsIHBhY2tJbnQxNiwgdmFsdWUsIGFyZ3VtZW50cy5sZW5ndGggPiAyID8gYXJndW1lbnRzWzJdIDogdW5kZWZpbmVkKTtcbiAgICB9LFxuICAgIHNldEludDMyOiBmdW5jdGlvbiBzZXRJbnQzMihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIHBhY2tJbnQzMiwgdmFsdWUsIGFyZ3VtZW50cy5sZW5ndGggPiAyID8gYXJndW1lbnRzWzJdIDogdW5kZWZpbmVkKTtcbiAgICB9LFxuICAgIHNldFVpbnQzMjogZnVuY3Rpb24gc2V0VWludDMyKGJ5dGVPZmZzZXQsIHZhbHVlIC8qICwgbGl0dGxlRW5kaWFuICovKSB7XG4gICAgICBzZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgcGFja0ludDMyLCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH0sXG4gICAgc2V0RmxvYXQzMjogZnVuY3Rpb24gc2V0RmxvYXQzMihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIHBhY2tGbG9hdDMyLCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH0sXG4gICAgc2V0RmxvYXQ2NDogZnVuY3Rpb24gc2V0RmxvYXQ2NChieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDgsIGJ5dGVPZmZzZXQsIHBhY2tGbG9hdDY0LCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH1cbiAgfSk7XG59IGVsc2Uge1xuICBpZiAoIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICBOYXRpdmVBcnJheUJ1ZmZlcigxKTtcbiAgfSkgfHwgIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICBuZXcgTmF0aXZlQXJyYXlCdWZmZXIoLTEpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLW5ld1xuICB9KSB8fCBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKCk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKDEuNSk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKE5hTik7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgcmV0dXJuIE5hdGl2ZUFycmF5QnVmZmVyLm5hbWUgIT0gQVJSQVlfQlVGRkVSO1xuICB9KSkge1xuICAgICRBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIEFycmF5QnVmZmVyKGxlbmd0aCkge1xuICAgICAgYW5JbnN0YW5jZSh0aGlzLCAkQXJyYXlCdWZmZXIpO1xuICAgICAgcmV0dXJuIG5ldyBOYXRpdmVBcnJheUJ1ZmZlcih0b0luZGV4KGxlbmd0aCkpO1xuICAgIH07XG4gICAgdmFyIEFycmF5QnVmZmVyUHJvdG90eXBlID0gJEFycmF5QnVmZmVyW1BST1RPVFlQRV0gPSBOYXRpdmVBcnJheUJ1ZmZlcltQUk9UT1RZUEVdO1xuICAgIGZvciAodmFyIGtleXMgPSBnZXRPd25Qcm9wZXJ0eU5hbWVzKE5hdGl2ZUFycmF5QnVmZmVyKSwgaiA9IDAsIGtleTsga2V5cy5sZW5ndGggPiBqOykge1xuICAgICAgaWYgKCEoKGtleSA9IGtleXNbaisrXSkgaW4gJEFycmF5QnVmZmVyKSkge1xuICAgICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoJEFycmF5QnVmZmVyLCBrZXksIE5hdGl2ZUFycmF5QnVmZmVyW2tleV0pO1xuICAgICAgfVxuICAgIH1cbiAgICBBcnJheUJ1ZmZlclByb3RvdHlwZS5jb25zdHJ1Y3RvciA9ICRBcnJheUJ1ZmZlcjtcbiAgfVxuXG4gIC8vIFdlYktpdCBidWcgLSB0aGUgc2FtZSBwYXJlbnQgcHJvdG90eXBlIGZvciB0eXBlZCBhcnJheXMgYW5kIGRhdGEgdmlld1xuICBpZiAoc2V0UHJvdG90eXBlT2YgJiYgZ2V0UHJvdG90eXBlT2YoJERhdGFWaWV3UHJvdG90eXBlKSAhPT0gT2JqZWN0UHJvdG90eXBlKSB7XG4gICAgc2V0UHJvdG90eXBlT2YoJERhdGFWaWV3UHJvdG90eXBlLCBPYmplY3RQcm90b3R5cGUpO1xuICB9XG5cbiAgLy8gaU9TIFNhZmFyaSA3LnggYnVnXG4gIHZhciB0ZXN0VmlldyA9IG5ldyAkRGF0YVZpZXcobmV3ICRBcnJheUJ1ZmZlcigyKSk7XG4gIHZhciBuYXRpdmVTZXRJbnQ4ID0gJERhdGFWaWV3UHJvdG90eXBlLnNldEludDg7XG4gIHRlc3RWaWV3LnNldEludDgoMCwgMjE0NzQ4MzY0OCk7XG4gIHRlc3RWaWV3LnNldEludDgoMSwgMjE0NzQ4MzY0OSk7XG4gIGlmICh0ZXN0Vmlldy5nZXRJbnQ4KDApIHx8ICF0ZXN0Vmlldy5nZXRJbnQ4KDEpKSByZWRlZmluZUFsbCgkRGF0YVZpZXdQcm90b3R5cGUsIHtcbiAgICBzZXRJbnQ4OiBmdW5jdGlvbiBzZXRJbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBuYXRpdmVTZXRJbnQ4LmNhbGwodGhpcywgYnl0ZU9mZnNldCwgdmFsdWUgPDwgMjQgPj4gMjQpO1xuICAgIH0sXG4gICAgc2V0VWludDg6IGZ1bmN0aW9uIHNldFVpbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBuYXRpdmVTZXRJbnQ4LmNhbGwodGhpcywgYnl0ZU9mZnNldCwgdmFsdWUgPDwgMjQgPj4gMjQpO1xuICAgIH1cbiAgfSwgeyB1bnNhZmU6IHRydWUgfSk7XG59XG5cbnNldFRvU3RyaW5nVGFnKCRBcnJheUJ1ZmZlciwgQVJSQVlfQlVGRkVSKTtcbnNldFRvU3RyaW5nVGFnKCREYXRhVmlldywgREFUQV9WSUVXKTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIEFycmF5QnVmZmVyOiAkQXJyYXlCdWZmZXIsXG4gIERhdGFWaWV3OiAkRGF0YVZpZXdcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG52YXIgZGVmaW5lUHJvcGVydHlNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKENPTlNUUlVDVE9SX05BTUUpIHtcbiAgdmFyIENvbnN0cnVjdG9yID0gZ2V0QnVpbHRJbihDT05TVFJVQ1RPUl9OQU1FKTtcbiAgdmFyIGRlZmluZVByb3BlcnR5ID0gZGVmaW5lUHJvcGVydHlNb2R1bGUuZjtcblxuICBpZiAoREVTQ1JJUFRPUlMgJiYgQ29uc3RydWN0b3IgJiYgIUNvbnN0cnVjdG9yW1NQRUNJRVNdKSB7XG4gICAgZGVmaW5lUHJvcGVydHkoQ29uc3RydWN0b3IsIFNQRUNJRVMsIHtcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICAgIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdGhpczsgfVxuICAgIH0pO1xuICB9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBhcnJheUJ1ZmZlck1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXInKTtcbnZhciBzZXRTcGVjaWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1zcGVjaWVzJyk7XG5cbnZhciBBUlJBWV9CVUZGRVIgPSAnQXJyYXlCdWZmZXInO1xudmFyIEFycmF5QnVmZmVyID0gYXJyYXlCdWZmZXJNb2R1bGVbQVJSQVlfQlVGRkVSXTtcbnZhciBOYXRpdmVBcnJheUJ1ZmZlciA9IGdsb2JhbFtBUlJBWV9CVUZGRVJdO1xuXG4vLyBgQXJyYXlCdWZmZXJgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheWJ1ZmZlci1jb25zdHJ1Y3RvclxuJCh7IGdsb2JhbDogdHJ1ZSwgZm9yY2VkOiBOYXRpdmVBcnJheUJ1ZmZlciAhPT0gQXJyYXlCdWZmZXIgfSwge1xuICBBcnJheUJ1ZmZlcjogQXJyYXlCdWZmZXJcbn0pO1xuXG5zZXRTcGVjaWVzKEFSUkFZX0JVRkZFUik7XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbi8vIGBTcGVjaWVzQ29uc3RydWN0b3JgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3BlY2llc2NvbnN0cnVjdG9yXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChPLCBkZWZhdWx0Q29uc3RydWN0b3IpIHtcbiAgdmFyIEMgPSBhbk9iamVjdChPKS5jb25zdHJ1Y3RvcjtcbiAgdmFyIFM7XG4gIHJldHVybiBDID09PSB1bmRlZmluZWQgfHwgKFMgPSBhbk9iamVjdChDKVtTUEVDSUVTXSkgPT0gdW5kZWZpbmVkID8gZGVmYXVsdENvbnN0cnVjdG9yIDogYUZ1bmN0aW9uKFMpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIEFycmF5QnVmZmVyTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LWJ1ZmZlcicpO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIHRvQWJzb2x1dGVJbmRleCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1hYnNvbHV0ZS1pbmRleCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHNwZWNpZXNDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zcGVjaWVzLWNvbnN0cnVjdG9yJyk7XG5cbnZhciBBcnJheUJ1ZmZlciA9IEFycmF5QnVmZmVyTW9kdWxlLkFycmF5QnVmZmVyO1xudmFyIERhdGFWaWV3ID0gQXJyYXlCdWZmZXJNb2R1bGUuRGF0YVZpZXc7XG52YXIgbmF0aXZlQXJyYXlCdWZmZXJTbGljZSA9IEFycmF5QnVmZmVyLnByb3RvdHlwZS5zbGljZTtcblxudmFyIElOQ09SUkVDVF9TTElDRSA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgcmV0dXJuICFuZXcgQXJyYXlCdWZmZXIoMikuc2xpY2UoMSwgdW5kZWZpbmVkKS5ieXRlTGVuZ3RoO1xufSk7XG5cbi8vIGBBcnJheUJ1ZmZlci5wcm90b3R5cGUuc2xpY2VgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXlidWZmZXIucHJvdG90eXBlLnNsaWNlXG4kKHsgdGFyZ2V0OiAnQXJyYXlCdWZmZXInLCBwcm90bzogdHJ1ZSwgdW5zYWZlOiB0cnVlLCBmb3JjZWQ6IElOQ09SUkVDVF9TTElDRSB9LCB7XG4gIHNsaWNlOiBmdW5jdGlvbiBzbGljZShzdGFydCwgZW5kKSB7XG4gICAgaWYgKG5hdGl2ZUFycmF5QnVmZmVyU2xpY2UgIT09IHVuZGVmaW5lZCAmJiBlbmQgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIG5hdGl2ZUFycmF5QnVmZmVyU2xpY2UuY2FsbChhbk9iamVjdCh0aGlzKSwgc3RhcnQpOyAvLyBGRiBmaXhcbiAgICB9XG4gICAgdmFyIGxlbmd0aCA9IGFuT2JqZWN0KHRoaXMpLmJ5dGVMZW5ndGg7XG4gICAgdmFyIGZpcnN0ID0gdG9BYnNvbHV0ZUluZGV4KHN0YXJ0LCBsZW5ndGgpO1xuICAgIHZhciBmaW4gPSB0b0Fic29sdXRlSW5kZXgoZW5kID09PSB1bmRlZmluZWQgPyBsZW5ndGggOiBlbmQsIGxlbmd0aCk7XG4gICAgdmFyIHJlc3VsdCA9IG5ldyAoc3BlY2llc0NvbnN0cnVjdG9yKHRoaXMsIEFycmF5QnVmZmVyKSkodG9MZW5ndGgoZmluIC0gZmlyc3QpKTtcbiAgICB2YXIgdmlld1NvdXJjZSA9IG5ldyBEYXRhVmlldyh0aGlzKTtcbiAgICB2YXIgdmlld1RhcmdldCA9IG5ldyBEYXRhVmlldyhyZXN1bHQpO1xuICAgIHZhciBpbmRleCA9IDA7XG4gICAgd2hpbGUgKGZpcnN0IDwgZmluKSB7XG4gICAgICB2aWV3VGFyZ2V0LnNldFVpbnQ4KGluZGV4KyssIHZpZXdTb3VyY2UuZ2V0VWludDgoZmlyc3QrKykpO1xuICAgIH0gcmV0dXJuIHJlc3VsdDtcbiAgfVxufSk7XG4iLCAidmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG4vLyBgZ2xvYmFsVGhpc2Agb2JqZWN0XG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1nbG9iYWxcbiQoeyBnbG9iYWw6IHRydWUgfSwge1xuICBnbG9iYWxUaGlzOiBnbG9iYWxcbn0pO1xuIiwgInZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcblxudmFyICRzdHJpbmdpZnkgPSBnZXRCdWlsdEluKCdKU09OJywgJ3N0cmluZ2lmeScpO1xudmFyIHJlID0gL1tcXHVEODAwLVxcdURGRkZdL2c7XG52YXIgbG93ID0gL15bXFx1RDgwMC1cXHVEQkZGXSQvO1xudmFyIGhpID0gL15bXFx1REMwMC1cXHVERkZGXSQvO1xuXG52YXIgZml4ID0gZnVuY3Rpb24gKG1hdGNoLCBvZmZzZXQsIHN0cmluZykge1xuICB2YXIgcHJldiA9IHN0cmluZy5jaGFyQXQob2Zmc2V0IC0gMSk7XG4gIHZhciBuZXh0ID0gc3RyaW5nLmNoYXJBdChvZmZzZXQgKyAxKTtcbiAgaWYgKChsb3cudGVzdChtYXRjaCkgJiYgIWhpLnRlc3QobmV4dCkpIHx8IChoaS50ZXN0KG1hdGNoKSAmJiAhbG93LnRlc3QocHJldikpKSB7XG4gICAgcmV0dXJuICdcXFxcdScgKyBtYXRjaC5jaGFyQ29kZUF0KDApLnRvU3RyaW5nKDE2KTtcbiAgfSByZXR1cm4gbWF0Y2g7XG59O1xuXG52YXIgRk9SQ0VEID0gZmFpbHMoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gJHN0cmluZ2lmeSgnXFx1REYwNlxcdUQ4MzQnKSAhPT0gJ1wiXFxcXHVkZjA2XFxcXHVkODM0XCInXG4gICAgfHwgJHN0cmluZ2lmeSgnXFx1REVBRCcpICE9PSAnXCJcXFxcdWRlYWRcIic7XG59KTtcblxuaWYgKCRzdHJpbmdpZnkpIHtcbiAgLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtd2VsbC1mb3JtZWQtc3RyaW5naWZ5XG4gICQoeyB0YXJnZXQ6ICdKU09OJywgc3RhdDogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bnVzZWQtdmFyc1xuICAgIHN0cmluZ2lmeTogZnVuY3Rpb24gc3RyaW5naWZ5KGl0LCByZXBsYWNlciwgc3BhY2UpIHtcbiAgICAgIHZhciByZXN1bHQgPSAkc3RyaW5naWZ5LmFwcGx5KG51bGwsIGFyZ3VtZW50cyk7XG4gICAgICByZXR1cm4gdHlwZW9mIHJlc3VsdCA9PSAnc3RyaW5nJyA/IHJlc3VsdC5yZXBsYWNlKHJlLCBmaXgpIDogcmVzdWx0O1xuICAgIH1cbiAgfSk7XG59XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB7fTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgSXRlcmF0b3JzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2l0ZXJhdG9ycycpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgQXJyYXlQcm90b3R5cGUgPSBBcnJheS5wcm90b3R5cGU7XG5cbi8vIGNoZWNrIG9uIGRlZmF1bHQgQXJyYXkgaXRlcmF0b3Jcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIHJldHVybiBpdCAhPT0gdW5kZWZpbmVkICYmIChJdGVyYXRvcnMuQXJyYXkgPT09IGl0IHx8IEFycmF5UHJvdG90eXBlW0lURVJBVE9SXSA9PT0gaXQpO1xufTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBUT19TVFJJTkdfVEFHID0gd2VsbEtub3duU3ltYm9sKCd0b1N0cmluZ1RhZycpO1xudmFyIHRlc3QgPSB7fTtcblxudGVzdFtUT19TVFJJTkdfVEFHXSA9ICd6JztcblxubW9kdWxlLmV4cG9ydHMgPSBTdHJpbmcodGVzdCkgPT09ICdbb2JqZWN0IHpdJztcbiIsICJ2YXIgVE9fU1RSSU5HX1RBR19TVVBQT1JUID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLXN0cmluZy10YWctc3VwcG9ydCcpO1xudmFyIGNsYXNzb2ZSYXcgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIFRPX1NUUklOR19UQUcgPSB3ZWxsS25vd25TeW1ib2woJ3RvU3RyaW5nVGFnJyk7XG4vLyBFUzMgd3JvbmcgaGVyZVxudmFyIENPUlJFQ1RfQVJHVU1FTlRTID0gY2xhc3NvZlJhdyhmdW5jdGlvbiAoKSB7IHJldHVybiBhcmd1bWVudHM7IH0oKSkgPT0gJ0FyZ3VtZW50cyc7XG5cbi8vIGZhbGxiYWNrIGZvciBJRTExIFNjcmlwdCBBY2Nlc3MgRGVuaWVkIGVycm9yXG52YXIgdHJ5R2V0ID0gZnVuY3Rpb24gKGl0LCBrZXkpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gaXRba2V5XTtcbiAgfSBjYXRjaCAoZXJyb3IpIHsgLyogZW1wdHkgKi8gfVxufTtcblxuLy8gZ2V0dGluZyB0YWcgZnJvbSBFUzYrIGBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nYFxubW9kdWxlLmV4cG9ydHMgPSBUT19TVFJJTkdfVEFHX1NVUFBPUlQgPyBjbGFzc29mUmF3IDogZnVuY3Rpb24gKGl0KSB7XG4gIHZhciBPLCB0YWcsIHJlc3VsdDtcbiAgcmV0dXJuIGl0ID09PSB1bmRlZmluZWQgPyAnVW5kZWZpbmVkJyA6IGl0ID09PSBudWxsID8gJ051bGwnXG4gICAgLy8gQEB0b1N0cmluZ1RhZyBjYXNlXG4gICAgOiB0eXBlb2YgKHRhZyA9IHRyeUdldChPID0gT2JqZWN0KGl0KSwgVE9fU1RSSU5HX1RBRykpID09ICdzdHJpbmcnID8gdGFnXG4gICAgLy8gYnVpbHRpblRhZyBjYXNlXG4gICAgOiBDT1JSRUNUX0FSR1VNRU5UUyA/IGNsYXNzb2ZSYXcoTylcbiAgICAvLyBFUzMgYXJndW1lbnRzIGZhbGxiYWNrXG4gICAgOiAocmVzdWx0ID0gY2xhc3NvZlJhdyhPKSkgPT0gJ09iamVjdCcgJiYgdHlwZW9mIE8uY2FsbGVlID09ICdmdW5jdGlvbicgPyAnQXJndW1lbnRzJyA6IHJlc3VsdDtcbn07XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZicpO1xudmFyIEl0ZXJhdG9ycyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pdGVyYXRvcnMnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIElURVJBVE9SID0gd2VsbEtub3duU3ltYm9sKCdpdGVyYXRvcicpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoaXQgIT0gdW5kZWZpbmVkKSByZXR1cm4gaXRbSVRFUkFUT1JdXG4gICAgfHwgaXRbJ0BAaXRlcmF0b3InXVxuICAgIHx8IEl0ZXJhdG9yc1tjbGFzc29mKGl0KV07XG59O1xuIiwgInZhciBhbk9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1vYmplY3QnKTtcblxuLy8gY2FsbCBzb21ldGhpbmcgb24gaXRlcmF0b3Igc3RlcCB3aXRoIHNhZmUgY2xvc2luZyBvbiBlcnJvclxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlcmF0b3IsIGZuLCB2YWx1ZSwgRU5UUklFUykge1xuICB0cnkge1xuICAgIHJldHVybiBFTlRSSUVTID8gZm4oYW5PYmplY3QodmFsdWUpWzBdLCB2YWx1ZVsxXSkgOiBmbih2YWx1ZSk7XG4gIC8vIDcuNC42IEl0ZXJhdG9yQ2xvc2UoaXRlcmF0b3IsIGNvbXBsZXRpb24pXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgdmFyIHJldHVybk1ldGhvZCA9IGl0ZXJhdG9yWydyZXR1cm4nXTtcbiAgICBpZiAocmV0dXJuTWV0aG9kICE9PSB1bmRlZmluZWQpIGFuT2JqZWN0KHJldHVybk1ldGhvZC5jYWxsKGl0ZXJhdG9yKSk7XG4gICAgdGhyb3cgZXJyb3I7XG4gIH1cbn07XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGlzQXJyYXlJdGVyYXRvck1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheS1pdGVyYXRvci1tZXRob2QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIGdldEl0ZXJhdG9yTWV0aG9kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dldC1pdGVyYXRvci1tZXRob2QnKTtcbnZhciBjYWxsV2l0aFNhZmVJdGVyYXRpb25DbG9zaW5nID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NhbGwtd2l0aC1zYWZlLWl0ZXJhdGlvbi1jbG9zaW5nJyk7XG5cbnZhciBSZXN1bHQgPSBmdW5jdGlvbiAoc3RvcHBlZCwgcmVzdWx0KSB7XG4gIHRoaXMuc3RvcHBlZCA9IHN0b3BwZWQ7XG4gIHRoaXMucmVzdWx0ID0gcmVzdWx0O1xufTtcblxudmFyIGl0ZXJhdGUgPSBtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdGVyYWJsZSwgZm4sIHRoYXQsIEFTX0VOVFJJRVMsIElTX0lURVJBVE9SKSB7XG4gIHZhciBib3VuZEZ1bmN0aW9uID0gYmluZChmbiwgdGhhdCwgQVNfRU5UUklFUyA/IDIgOiAxKTtcbiAgdmFyIGl0ZXJhdG9yLCBpdGVyRm4sIGluZGV4LCBsZW5ndGgsIHJlc3VsdCwgbmV4dCwgc3RlcDtcblxuICBpZiAoSVNfSVRFUkFUT1IpIHtcbiAgICBpdGVyYXRvciA9IGl0ZXJhYmxlO1xuICB9IGVsc2Uge1xuICAgIGl0ZXJGbiA9IGdldEl0ZXJhdG9yTWV0aG9kKGl0ZXJhYmxlKTtcbiAgICBpZiAodHlwZW9mIGl0ZXJGbiAhPSAnZnVuY3Rpb24nKSB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgaXRlcmFibGUnKTtcbiAgICAvLyBvcHRpbWlzYXRpb24gZm9yIGFycmF5IGl0ZXJhdG9yc1xuICAgIGlmIChpc0FycmF5SXRlcmF0b3JNZXRob2QoaXRlckZuKSkge1xuICAgICAgZm9yIChpbmRleCA9IDAsIGxlbmd0aCA9IHRvTGVuZ3RoKGl0ZXJhYmxlLmxlbmd0aCk7IGxlbmd0aCA+IGluZGV4OyBpbmRleCsrKSB7XG4gICAgICAgIHJlc3VsdCA9IEFTX0VOVFJJRVNcbiAgICAgICAgICA/IGJvdW5kRnVuY3Rpb24oYW5PYmplY3Qoc3RlcCA9IGl0ZXJhYmxlW2luZGV4XSlbMF0sIHN0ZXBbMV0pXG4gICAgICAgICAgOiBib3VuZEZ1bmN0aW9uKGl0ZXJhYmxlW2luZGV4XSk7XG4gICAgICAgIGlmIChyZXN1bHQgJiYgcmVzdWx0IGluc3RhbmNlb2YgUmVzdWx0KSByZXR1cm4gcmVzdWx0O1xuICAgICAgfSByZXR1cm4gbmV3IFJlc3VsdChmYWxzZSk7XG4gICAgfVxuICAgIGl0ZXJhdG9yID0gaXRlckZuLmNhbGwoaXRlcmFibGUpO1xuICB9XG5cbiAgbmV4dCA9IGl0ZXJhdG9yLm5leHQ7XG4gIHdoaWxlICghKHN0ZXAgPSBuZXh0LmNhbGwoaXRlcmF0b3IpKS5kb25lKSB7XG4gICAgcmVzdWx0ID0gY2FsbFdpdGhTYWZlSXRlcmF0aW9uQ2xvc2luZyhpdGVyYXRvciwgYm91bmRGdW5jdGlvbiwgc3RlcC52YWx1ZSwgQVNfRU5UUklFUyk7XG4gICAgaWYgKHR5cGVvZiByZXN1bHQgPT0gJ29iamVjdCcgJiYgcmVzdWx0ICYmIHJlc3VsdCBpbnN0YW5jZW9mIFJlc3VsdCkgcmV0dXJuIHJlc3VsdDtcbiAgfSByZXR1cm4gbmV3IFJlc3VsdChmYWxzZSk7XG59O1xuXG5pdGVyYXRlLnN0b3AgPSBmdW5jdGlvbiAocmVzdWx0KSB7XG4gIHJldHVybiBuZXcgUmVzdWx0KHRydWUsIHJlc3VsdCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciB0b1ByaW1pdGl2ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wcmltaXRpdmUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1wcm9wZXJ0eS1kZXNjcmlwdG9yJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9iamVjdCwga2V5LCB2YWx1ZSkge1xuICB2YXIgcHJvcGVydHlLZXkgPSB0b1ByaW1pdGl2ZShrZXkpO1xuICBpZiAocHJvcGVydHlLZXkgaW4gb2JqZWN0KSBkZWZpbmVQcm9wZXJ0eU1vZHVsZS5mKG9iamVjdCwgcHJvcGVydHlLZXksIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvcigwLCB2YWx1ZSkpO1xuICBlbHNlIG9iamVjdFtwcm9wZXJ0eUtleV0gPSB2YWx1ZTtcbn07XG4iLCAidmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgaXRlcmF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pdGVyYXRlJyk7XG52YXIgY3JlYXRlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5Jyk7XG5cbi8vIGBPYmplY3QuZnJvbUVudHJpZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtb2JqZWN0LWZyb20tZW50cmllc1xuJCh7IHRhcmdldDogJ09iamVjdCcsIHN0YXQ6IHRydWUgfSwge1xuICBmcm9tRW50cmllczogZnVuY3Rpb24gZnJvbUVudHJpZXMoaXRlcmFibGUpIHtcbiAgICB2YXIgb2JqID0ge307XG4gICAgaXRlcmF0ZShpdGVyYWJsZSwgZnVuY3Rpb24gKGssIHYpIHtcbiAgICAgIGNyZWF0ZVByb3BlcnR5KG9iaiwgaywgdik7XG4gICAgfSwgdW5kZWZpbmVkLCB0cnVlKTtcbiAgICByZXR1cm4gb2JqO1xuICB9XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgZ2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1wcm90b3R5cGUtb2YnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIElTX1BVUkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtcHVyZScpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgQlVHR1lfU0FGQVJJX0lURVJBVE9SUyA9IGZhbHNlO1xuXG52YXIgcmV0dXJuVGhpcyA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHRoaXM7IH07XG5cbi8vIGAlSXRlcmF0b3JQcm90b3R5cGUlYCBvYmplY3Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLSVpdGVyYXRvcnByb3RvdHlwZSUtb2JqZWN0XG52YXIgSXRlcmF0b3JQcm90b3R5cGUsIFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZSwgYXJyYXlJdGVyYXRvcjtcblxuaWYgKFtdLmtleXMpIHtcbiAgYXJyYXlJdGVyYXRvciA9IFtdLmtleXMoKTtcbiAgLy8gU2FmYXJpIDggaGFzIGJ1Z2d5IGl0ZXJhdG9ycyB3L28gYG5leHRgXG4gIGlmICghKCduZXh0JyBpbiBhcnJheUl0ZXJhdG9yKSkgQlVHR1lfU0FGQVJJX0lURVJBVE9SUyA9IHRydWU7XG4gIGVsc2Uge1xuICAgIFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZSA9IGdldFByb3RvdHlwZU9mKGdldFByb3RvdHlwZU9mKGFycmF5SXRlcmF0b3IpKTtcbiAgICBpZiAoUHJvdG90eXBlT2ZBcnJheUl0ZXJhdG9yUHJvdG90eXBlICE9PSBPYmplY3QucHJvdG90eXBlKSBJdGVyYXRvclByb3RvdHlwZSA9IFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZTtcbiAgfVxufVxuXG5pZiAoSXRlcmF0b3JQcm90b3R5cGUgPT0gdW5kZWZpbmVkKSBJdGVyYXRvclByb3RvdHlwZSA9IHt9O1xuXG4vLyAyNS4xLjIuMS4xICVJdGVyYXRvclByb3RvdHlwZSVbQEBpdGVyYXRvcl0oKVxuaWYgKCFJU19QVVJFICYmICFoYXMoSXRlcmF0b3JQcm90b3R5cGUsIElURVJBVE9SKSkge1xuICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoSXRlcmF0b3JQcm90b3R5cGUsIElURVJBVE9SLCByZXR1cm5UaGlzKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIEl0ZXJhdG9yUHJvdG90eXBlOiBJdGVyYXRvclByb3RvdHlwZSxcbiAgQlVHR1lfU0FGQVJJX0lURVJBVE9SUzogQlVHR1lfU0FGQVJJX0lURVJBVE9SU1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgSXRlcmF0b3JQcm90b3R5cGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXRlcmF0b3JzLWNvcmUnKS5JdGVyYXRvclByb3RvdHlwZTtcbnZhciBjcmVhdGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWNyZWF0ZScpO1xudmFyIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIHNldFRvU3RyaW5nVGFnID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC10by1zdHJpbmctdGFnJyk7XG52YXIgSXRlcmF0b3JzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2l0ZXJhdG9ycycpO1xuXG52YXIgcmV0dXJuVGhpcyA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHRoaXM7IH07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKEl0ZXJhdG9yQ29uc3RydWN0b3IsIE5BTUUsIG5leHQpIHtcbiAgdmFyIFRPX1NUUklOR19UQUcgPSBOQU1FICsgJyBJdGVyYXRvcic7XG4gIEl0ZXJhdG9yQ29uc3RydWN0b3IucHJvdG90eXBlID0gY3JlYXRlKEl0ZXJhdG9yUHJvdG90eXBlLCB7IG5leHQ6IGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvcigxLCBuZXh0KSB9KTtcbiAgc2V0VG9TdHJpbmdUYWcoSXRlcmF0b3JDb25zdHJ1Y3RvciwgVE9fU1RSSU5HX1RBRywgZmFsc2UsIHRydWUpO1xuICBJdGVyYXRvcnNbVE9fU1RSSU5HX1RBR10gPSByZXR1cm5UaGlzO1xuICByZXR1cm4gSXRlcmF0b3JDb25zdHJ1Y3Rvcjtcbn07XG4iLCAidmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIE1BVENIID0gd2VsbEtub3duU3ltYm9sKCdtYXRjaCcpO1xuXG4vLyBgSXNSZWdFeHBgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtaXNyZWdleHBcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIHZhciBpc1JlZ0V4cDtcbiAgcmV0dXJuIGlzT2JqZWN0KGl0KSAmJiAoKGlzUmVnRXhwID0gaXRbTUFUQ0hdKSAhPT0gdW5kZWZpbmVkID8gISFpc1JlZ0V4cCA6IGNsYXNzb2YoaXQpID09ICdSZWdFeHAnKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xuXG4vLyBgUmVnRXhwLnByb3RvdHlwZS5mbGFnc2AgZ2V0dGVyIGltcGxlbWVudGF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1nZXQtcmVnZXhwLnByb3RvdHlwZS5mbGFnc1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciB0aGF0ID0gYW5PYmplY3QodGhpcyk7XG4gIHZhciByZXN1bHQgPSAnJztcbiAgaWYgKHRoYXQuZ2xvYmFsKSByZXN1bHQgKz0gJ2cnO1xuICBpZiAodGhhdC5pZ25vcmVDYXNlKSByZXN1bHQgKz0gJ2knO1xuICBpZiAodGhhdC5tdWx0aWxpbmUpIHJlc3VsdCArPSAnbSc7XG4gIGlmICh0aGF0LmRvdEFsbCkgcmVzdWx0ICs9ICdzJztcbiAgaWYgKHRoYXQudW5pY29kZSkgcmVzdWx0ICs9ICd1JztcbiAgaWYgKHRoYXQuc3RpY2t5KSByZXN1bHQgKz0gJ3knO1xuICByZXR1cm4gcmVzdWx0O1xufTtcbiIsICJ2YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcbnZhciByZXF1aXJlT2JqZWN0Q29lcmNpYmxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlcXVpcmUtb2JqZWN0LWNvZXJjaWJsZScpO1xuXG4vLyBgU3RyaW5nLnByb3RvdHlwZS57IGNvZGVQb2ludEF0LCBhdCB9YCBtZXRob2RzIGltcGxlbWVudGF0aW9uXG52YXIgY3JlYXRlTWV0aG9kID0gZnVuY3Rpb24gKENPTlZFUlRfVE9fU1RSSU5HKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoJHRoaXMsIHBvcykge1xuICAgIHZhciBTID0gU3RyaW5nKHJlcXVpcmVPYmplY3RDb2VyY2libGUoJHRoaXMpKTtcbiAgICB2YXIgcG9zaXRpb24gPSB0b0ludGVnZXIocG9zKTtcbiAgICB2YXIgc2l6ZSA9IFMubGVuZ3RoO1xuICAgIHZhciBmaXJzdCwgc2Vjb25kO1xuICAgIGlmIChwb3NpdGlvbiA8IDAgfHwgcG9zaXRpb24gPj0gc2l6ZSkgcmV0dXJuIENPTlZFUlRfVE9fU1RSSU5HID8gJycgOiB1bmRlZmluZWQ7XG4gICAgZmlyc3QgPSBTLmNoYXJDb2RlQXQocG9zaXRpb24pO1xuICAgIHJldHVybiBmaXJzdCA8IDB4RDgwMCB8fCBmaXJzdCA+IDB4REJGRiB8fCBwb3NpdGlvbiArIDEgPT09IHNpemVcbiAgICAgIHx8IChzZWNvbmQgPSBTLmNoYXJDb2RlQXQocG9zaXRpb24gKyAxKSkgPCAweERDMDAgfHwgc2Vjb25kID4gMHhERkZGXG4gICAgICAgID8gQ09OVkVSVF9UT19TVFJJTkcgPyBTLmNoYXJBdChwb3NpdGlvbikgOiBmaXJzdFxuICAgICAgICA6IENPTlZFUlRfVE9fU1RSSU5HID8gUy5zbGljZShwb3NpdGlvbiwgcG9zaXRpb24gKyAyKSA6IChmaXJzdCAtIDB4RDgwMCA8PCAxMCkgKyAoc2Vjb25kIC0gMHhEQzAwKSArIDB4MTAwMDA7XG4gIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUuY29kZVBvaW50QXRgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLmNvZGVwb2ludGF0XG4gIGNvZGVBdDogY3JlYXRlTWV0aG9kKGZhbHNlKSxcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUuYXRgIG1ldGhvZFxuICAvLyBodHRwczovL2dpdGh1Yi5jb20vbWF0aGlhc2J5bmVucy9TdHJpbmcucHJvdG90eXBlLmF0XG4gIGNoYXJBdDogY3JlYXRlTWV0aG9kKHRydWUpXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBjaGFyQXQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc3RyaW5nLW11bHRpYnl0ZScpLmNoYXJBdDtcblxuLy8gYEFkdmFuY2VTdHJpbmdJbmRleGAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hZHZhbmNlc3RyaW5naW5kZXhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKFMsIGluZGV4LCB1bmljb2RlKSB7XG4gIHJldHVybiBpbmRleCArICh1bmljb2RlID8gY2hhckF0KFMsIGluZGV4KS5sZW5ndGggOiAxKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgY3JlYXRlSXRlcmF0b3JDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtaXRlcmF0b3ItY29uc3RydWN0b3InKTtcbnZhciByZXF1aXJlT2JqZWN0Q29lcmNpYmxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlcXVpcmUtb2JqZWN0LWNvZXJjaWJsZScpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgY2xhc3NvZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jbGFzc29mLXJhdycpO1xudmFyIGlzUmVnRXhwID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLXJlZ2V4cCcpO1xudmFyIGdldFJlZ0V4cEZsYWdzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZ2V4cC1mbGFncycpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIHNwZWNpZXNDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zcGVjaWVzLWNvbnN0cnVjdG9yJyk7XG52YXIgYWR2YW5jZVN0cmluZ0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkdmFuY2Utc3RyaW5nLWluZGV4Jyk7XG52YXIgSW50ZXJuYWxTdGF0ZU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnRlcm5hbC1zdGF0ZScpO1xudmFyIElTX1BVUkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtcHVyZScpO1xuXG52YXIgTUFUQ0hfQUxMID0gd2VsbEtub3duU3ltYm9sKCdtYXRjaEFsbCcpO1xudmFyIFJFR0VYUF9TVFJJTkcgPSAnUmVnRXhwIFN0cmluZyc7XG52YXIgUkVHRVhQX1NUUklOR19JVEVSQVRPUiA9IFJFR0VYUF9TVFJJTkcgKyAnIEl0ZXJhdG9yJztcbnZhciBzZXRJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5zZXQ7XG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0dGVyRm9yKFJFR0VYUF9TVFJJTkdfSVRFUkFUT1IpO1xudmFyIFJlZ0V4cFByb3RvdHlwZSA9IFJlZ0V4cC5wcm90b3R5cGU7XG52YXIgcmVnRXhwQnVpbHRpbkV4ZWMgPSBSZWdFeHBQcm90b3R5cGUuZXhlYztcbnZhciBuYXRpdmVNYXRjaEFsbCA9ICcnLm1hdGNoQWxsO1xuXG52YXIgV09SS1NfV0lUSF9OT05fR0xPQkFMX1JFR0VYID0gISFuYXRpdmVNYXRjaEFsbCAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICAnYScubWF0Y2hBbGwoLy4vKTtcbn0pO1xuXG52YXIgcmVnRXhwRXhlYyA9IGZ1bmN0aW9uIChSLCBTKSB7XG4gIHZhciBleGVjID0gUi5leGVjO1xuICB2YXIgcmVzdWx0O1xuICBpZiAodHlwZW9mIGV4ZWMgPT0gJ2Z1bmN0aW9uJykge1xuICAgIHJlc3VsdCA9IGV4ZWMuY2FsbChSLCBTKTtcbiAgICBpZiAodHlwZW9mIHJlc3VsdCAhPSAnb2JqZWN0JykgdGhyb3cgVHlwZUVycm9yKCdJbmNvcnJlY3QgZXhlYyByZXN1bHQnKTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9IHJldHVybiByZWdFeHBCdWlsdGluRXhlYy5jYWxsKFIsIFMpO1xufTtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG1heC1sZW5cbnZhciAkUmVnRXhwU3RyaW5nSXRlcmF0b3IgPSBjcmVhdGVJdGVyYXRvckNvbnN0cnVjdG9yKGZ1bmN0aW9uIFJlZ0V4cFN0cmluZ0l0ZXJhdG9yKHJlZ2V4cCwgc3RyaW5nLCBnbG9iYWwsIGZ1bGxVbmljb2RlKSB7XG4gIHNldEludGVybmFsU3RhdGUodGhpcywge1xuICAgIHR5cGU6IFJFR0VYUF9TVFJJTkdfSVRFUkFUT1IsXG4gICAgcmVnZXhwOiByZWdleHAsXG4gICAgc3RyaW5nOiBzdHJpbmcsXG4gICAgZ2xvYmFsOiBnbG9iYWwsXG4gICAgdW5pY29kZTogZnVsbFVuaWNvZGUsXG4gICAgZG9uZTogZmFsc2VcbiAgfSk7XG59LCBSRUdFWFBfU1RSSU5HLCBmdW5jdGlvbiBuZXh0KCkge1xuICB2YXIgc3RhdGUgPSBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpO1xuICBpZiAoc3RhdGUuZG9uZSkgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogdHJ1ZSB9O1xuICB2YXIgUiA9IHN0YXRlLnJlZ2V4cDtcbiAgdmFyIFMgPSBzdGF0ZS5zdHJpbmc7XG4gIHZhciBtYXRjaCA9IHJlZ0V4cEV4ZWMoUiwgUyk7XG4gIGlmIChtYXRjaCA9PT0gbnVsbCkgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogc3RhdGUuZG9uZSA9IHRydWUgfTtcbiAgaWYgKHN0YXRlLmdsb2JhbCkge1xuICAgIGlmIChTdHJpbmcobWF0Y2hbMF0pID09ICcnKSBSLmxhc3RJbmRleCA9IGFkdmFuY2VTdHJpbmdJbmRleChTLCB0b0xlbmd0aChSLmxhc3RJbmRleCksIHN0YXRlLnVuaWNvZGUpO1xuICAgIHJldHVybiB7IHZhbHVlOiBtYXRjaCwgZG9uZTogZmFsc2UgfTtcbiAgfVxuICBzdGF0ZS5kb25lID0gdHJ1ZTtcbiAgcmV0dXJuIHsgdmFsdWU6IG1hdGNoLCBkb25lOiBmYWxzZSB9O1xufSk7XG5cbnZhciAkbWF0Y2hBbGwgPSBmdW5jdGlvbiAoc3RyaW5nKSB7XG4gIHZhciBSID0gYW5PYmplY3QodGhpcyk7XG4gIHZhciBTID0gU3RyaW5nKHN0cmluZyk7XG4gIHZhciBDLCBmbGFnc1ZhbHVlLCBmbGFncywgbWF0Y2hlciwgZ2xvYmFsLCBmdWxsVW5pY29kZTtcbiAgQyA9IHNwZWNpZXNDb25zdHJ1Y3RvcihSLCBSZWdFeHApO1xuICBmbGFnc1ZhbHVlID0gUi5mbGFncztcbiAgaWYgKGZsYWdzVmFsdWUgPT09IHVuZGVmaW5lZCAmJiBSIGluc3RhbmNlb2YgUmVnRXhwICYmICEoJ2ZsYWdzJyBpbiBSZWdFeHBQcm90b3R5cGUpKSB7XG4gICAgZmxhZ3NWYWx1ZSA9IGdldFJlZ0V4cEZsYWdzLmNhbGwoUik7XG4gIH1cbiAgZmxhZ3MgPSBmbGFnc1ZhbHVlID09PSB1bmRlZmluZWQgPyAnJyA6IFN0cmluZyhmbGFnc1ZhbHVlKTtcbiAgbWF0Y2hlciA9IG5ldyBDKEMgPT09IFJlZ0V4cCA/IFIuc291cmNlIDogUiwgZmxhZ3MpO1xuICBnbG9iYWwgPSAhIX5mbGFncy5pbmRleE9mKCdnJyk7XG4gIGZ1bGxVbmljb2RlID0gISF+ZmxhZ3MuaW5kZXhPZigndScpO1xuICBtYXRjaGVyLmxhc3RJbmRleCA9IHRvTGVuZ3RoKFIubGFzdEluZGV4KTtcbiAgcmV0dXJuIG5ldyAkUmVnRXhwU3RyaW5nSXRlcmF0b3IobWF0Y2hlciwgUywgZ2xvYmFsLCBmdWxsVW5pY29kZSk7XG59O1xuXG4vLyBgU3RyaW5nLnByb3RvdHlwZS5tYXRjaEFsbGAgbWV0aG9kXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1zdHJpbmctbWF0Y2hhbGxcbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBXT1JLU19XSVRIX05PTl9HTE9CQUxfUkVHRVggfSwge1xuICBtYXRjaEFsbDogZnVuY3Rpb24gbWF0Y2hBbGwocmVnZXhwKSB7XG4gICAgdmFyIE8gPSByZXF1aXJlT2JqZWN0Q29lcmNpYmxlKHRoaXMpO1xuICAgIHZhciBmbGFncywgUywgbWF0Y2hlciwgcng7XG4gICAgaWYgKHJlZ2V4cCAhPSBudWxsKSB7XG4gICAgICBpZiAoaXNSZWdFeHAocmVnZXhwKSkge1xuICAgICAgICBmbGFncyA9IFN0cmluZyhyZXF1aXJlT2JqZWN0Q29lcmNpYmxlKCdmbGFncycgaW4gUmVnRXhwUHJvdG90eXBlXG4gICAgICAgICAgPyByZWdleHAuZmxhZ3NcbiAgICAgICAgICA6IGdldFJlZ0V4cEZsYWdzLmNhbGwocmVnZXhwKVxuICAgICAgICApKTtcbiAgICAgICAgaWYgKCF+ZmxhZ3MuaW5kZXhPZignZycpKSB0aHJvdyBUeXBlRXJyb3IoJ2AubWF0Y2hBbGxgIGRvZXMgbm90IGFsbG93IG5vbi1nbG9iYWwgcmVnZXhlcycpO1xuICAgICAgfVxuICAgICAgaWYgKFdPUktTX1dJVEhfTk9OX0dMT0JBTF9SRUdFWCkgcmV0dXJuIG5hdGl2ZU1hdGNoQWxsLmFwcGx5KE8sIGFyZ3VtZW50cyk7XG4gICAgICBtYXRjaGVyID0gcmVnZXhwW01BVENIX0FMTF07XG4gICAgICBpZiAobWF0Y2hlciA9PT0gdW5kZWZpbmVkICYmIElTX1BVUkUgJiYgY2xhc3NvZihyZWdleHApID09ICdSZWdFeHAnKSBtYXRjaGVyID0gJG1hdGNoQWxsO1xuICAgICAgaWYgKG1hdGNoZXIgIT0gbnVsbCkgcmV0dXJuIGFGdW5jdGlvbihtYXRjaGVyKS5jYWxsKHJlZ2V4cCwgTyk7XG4gICAgfSBlbHNlIGlmIChXT1JLU19XSVRIX05PTl9HTE9CQUxfUkVHRVgpIHJldHVybiBuYXRpdmVNYXRjaEFsbC5hcHBseShPLCBhcmd1bWVudHMpO1xuICAgIFMgPSBTdHJpbmcoTyk7XG4gICAgcnggPSBuZXcgUmVnRXhwKHJlZ2V4cCwgJ2cnKTtcbiAgICByZXR1cm4gSVNfUFVSRSA/ICRtYXRjaEFsbC5jYWxsKHJ4LCBTKSA6IHJ4W01BVENIX0FMTF0oUyk7XG4gIH1cbn0pO1xuXG5JU19QVVJFIHx8IE1BVENIX0FMTCBpbiBSZWdFeHBQcm90b3R5cGUgfHwgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFJlZ0V4cFByb3RvdHlwZSwgTUFUQ0hfQUxMLCAkbWF0Y2hBbGwpO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGZhaWxzID0gcmVxdWlyZSgnLi9mYWlscycpO1xuXG4vLyBiYWJlbC1taW5pZnkgdHJhbnNwaWxlcyBSZWdFeHAoJ2EnLCAneScpIC0+IC9hL3kgYW5kIGl0IGNhdXNlcyBTeW50YXhFcnJvcixcbi8vIHNvIHdlIHVzZSBhbiBpbnRlcm1lZGlhdGUgZnVuY3Rpb24uXG5mdW5jdGlvbiBSRShzLCBmKSB7XG4gIHJldHVybiBSZWdFeHAocywgZik7XG59XG5cbmV4cG9ydHMuVU5TVVBQT1JURURfWSA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgLy8gYmFiZWwtbWluaWZ5IHRyYW5zcGlsZXMgUmVnRXhwKCdhJywgJ3knKSAtPiAvYS95IGFuZCBpdCBjYXVzZXMgU3ludGF4RXJyb3JcbiAgdmFyIHJlID0gUkUoJ2EnLCAneScpO1xuICByZS5sYXN0SW5kZXggPSAyO1xuICByZXR1cm4gcmUuZXhlYygnYWJjZCcpICE9IG51bGw7XG59KTtcblxuZXhwb3J0cy5CUk9LRU5fQ0FSRVQgPSBmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vIGh0dHBzOi8vYnVnemlsbGEubW96aWxsYS5vcmcvc2hvd19idWcuY2dpP2lkPTc3MzY4N1xuICB2YXIgcmUgPSBSRSgnXnInLCAnZ3knKTtcbiAgcmUubGFzdEluZGV4ID0gMjtcbiAgcmV0dXJuIHJlLmV4ZWMoJ3N0cicpICE9IG51bGw7XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgcmVnZXhwRmxhZ3MgPSByZXF1aXJlKCcuL3JlZ2V4cC1mbGFncycpO1xudmFyIHN0aWNreUhlbHBlcnMgPSByZXF1aXJlKCcuL3JlZ2V4cC1zdGlja3ktaGVscGVycycpO1xuXG52YXIgbmF0aXZlRXhlYyA9IFJlZ0V4cC5wcm90b3R5cGUuZXhlYztcbi8vIFRoaXMgYWx3YXlzIHJlZmVycyB0byB0aGUgbmF0aXZlIGltcGxlbWVudGF0aW9uLCBiZWNhdXNlIHRoZVxuLy8gU3RyaW5nI3JlcGxhY2UgcG9seWZpbGwgdXNlcyAuL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMuanMsXG4vLyB3aGljaCBsb2FkcyB0aGlzIGZpbGUgYmVmb3JlIHBhdGNoaW5nIHRoZSBtZXRob2QuXG52YXIgbmF0aXZlUmVwbGFjZSA9IFN0cmluZy5wcm90b3R5cGUucmVwbGFjZTtcblxudmFyIHBhdGNoZWRFeGVjID0gbmF0aXZlRXhlYztcblxudmFyIFVQREFURVNfTEFTVF9JTkRFWF9XUk9ORyA9IChmdW5jdGlvbiAoKSB7XG4gIHZhciByZTEgPSAvYS87XG4gIHZhciByZTIgPSAvYiovZztcbiAgbmF0aXZlRXhlYy5jYWxsKHJlMSwgJ2EnKTtcbiAgbmF0aXZlRXhlYy5jYWxsKHJlMiwgJ2EnKTtcbiAgcmV0dXJuIHJlMS5sYXN0SW5kZXggIT09IDAgfHwgcmUyLmxhc3RJbmRleCAhPT0gMDtcbn0pKCk7XG5cbnZhciBVTlNVUFBPUlRFRF9ZID0gc3RpY2t5SGVscGVycy5VTlNVUFBPUlRFRF9ZIHx8IHN0aWNreUhlbHBlcnMuQlJPS0VOX0NBUkVUO1xuXG4vLyBub25wYXJ0aWNpcGF0aW5nIGNhcHR1cmluZyBncm91cCwgY29waWVkIGZyb20gZXM1LXNoaW0ncyBTdHJpbmcjc3BsaXQgcGF0Y2guXG52YXIgTlBDR19JTkNMVURFRCA9IC8oKT8/Ly5leGVjKCcnKVsxXSAhPT0gdW5kZWZpbmVkO1xuXG52YXIgUEFUQ0ggPSBVUERBVEVTX0xBU1RfSU5ERVhfV1JPTkcgfHwgTlBDR19JTkNMVURFRCB8fCBVTlNVUFBPUlRFRF9ZO1xuXG5pZiAoUEFUQ0gpIHtcbiAgcGF0Y2hlZEV4ZWMgPSBmdW5jdGlvbiBleGVjKHN0cikge1xuICAgIHZhciByZSA9IHRoaXM7XG4gICAgdmFyIGxhc3RJbmRleCwgcmVDb3B5LCBtYXRjaCwgaTtcbiAgICB2YXIgc3RpY2t5ID0gVU5TVVBQT1JURURfWSAmJiByZS5zdGlja3k7XG4gICAgdmFyIGZsYWdzID0gcmVnZXhwRmxhZ3MuY2FsbChyZSk7XG4gICAgdmFyIHNvdXJjZSA9IHJlLnNvdXJjZTtcbiAgICB2YXIgY2hhcnNBZGRlZCA9IDA7XG4gICAgdmFyIHN0ckNvcHkgPSBzdHI7XG5cbiAgICBpZiAoc3RpY2t5KSB7XG4gICAgICBmbGFncyA9IGZsYWdzLnJlcGxhY2UoJ3knLCAnJyk7XG4gICAgICBpZiAoZmxhZ3MuaW5kZXhPZignZycpID09PSAtMSkge1xuICAgICAgICBmbGFncyArPSAnZyc7XG4gICAgICB9XG5cbiAgICAgIHN0ckNvcHkgPSBTdHJpbmcoc3RyKS5zbGljZShyZS5sYXN0SW5kZXgpO1xuICAgICAgLy8gU3VwcG9ydCBhbmNob3JlZCBzdGlja3kgYmVoYXZpb3IuXG4gICAgICBpZiAocmUubGFzdEluZGV4ID4gMCAmJiAoIXJlLm11bHRpbGluZSB8fCByZS5tdWx0aWxpbmUgJiYgc3RyW3JlLmxhc3RJbmRleCAtIDFdICE9PSAnXFxuJykpIHtcbiAgICAgICAgc291cmNlID0gJyg/OiAnICsgc291cmNlICsgJyknO1xuICAgICAgICBzdHJDb3B5ID0gJyAnICsgc3RyQ29weTtcbiAgICAgICAgY2hhcnNBZGRlZCsrO1xuICAgICAgfVxuICAgICAgLy8gXig/ICsgcnggKyApIGlzIG5lZWRlZCwgaW4gY29tYmluYXRpb24gd2l0aCBzb21lIHN0ciBzbGljaW5nLCB0b1xuICAgICAgLy8gc2ltdWxhdGUgdGhlICd5JyBmbGFnLlxuICAgICAgcmVDb3B5ID0gbmV3IFJlZ0V4cCgnXig/OicgKyBzb3VyY2UgKyAnKScsIGZsYWdzKTtcbiAgICB9XG5cbiAgICBpZiAoTlBDR19JTkNMVURFRCkge1xuICAgICAgcmVDb3B5ID0gbmV3IFJlZ0V4cCgnXicgKyBzb3VyY2UgKyAnJCg/IVxcXFxzKScsIGZsYWdzKTtcbiAgICB9XG4gICAgaWYgKFVQREFURVNfTEFTVF9JTkRFWF9XUk9ORykgbGFzdEluZGV4ID0gcmUubGFzdEluZGV4O1xuXG4gICAgbWF0Y2ggPSBuYXRpdmVFeGVjLmNhbGwoc3RpY2t5ID8gcmVDb3B5IDogcmUsIHN0ckNvcHkpO1xuXG4gICAgaWYgKHN0aWNreSkge1xuICAgICAgaWYgKG1hdGNoKSB7XG4gICAgICAgIG1hdGNoLmlucHV0ID0gbWF0Y2guaW5wdXQuc2xpY2UoY2hhcnNBZGRlZCk7XG4gICAgICAgIG1hdGNoWzBdID0gbWF0Y2hbMF0uc2xpY2UoY2hhcnNBZGRlZCk7XG4gICAgICAgIG1hdGNoLmluZGV4ID0gcmUubGFzdEluZGV4O1xuICAgICAgICByZS5sYXN0SW5kZXggKz0gbWF0Y2hbMF0ubGVuZ3RoO1xuICAgICAgfSBlbHNlIHJlLmxhc3RJbmRleCA9IDA7XG4gICAgfSBlbHNlIGlmIChVUERBVEVTX0xBU1RfSU5ERVhfV1JPTkcgJiYgbWF0Y2gpIHtcbiAgICAgIHJlLmxhc3RJbmRleCA9IHJlLmdsb2JhbCA/IG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoIDogbGFzdEluZGV4O1xuICAgIH1cbiAgICBpZiAoTlBDR19JTkNMVURFRCAmJiBtYXRjaCAmJiBtYXRjaC5sZW5ndGggPiAxKSB7XG4gICAgICAvLyBGaXggYnJvd3NlcnMgd2hvc2UgYGV4ZWNgIG1ldGhvZHMgZG9uJ3QgY29uc2lzdGVudGx5IHJldHVybiBgdW5kZWZpbmVkYFxuICAgICAgLy8gZm9yIE5QQ0csIGxpa2UgSUU4LiBOT1RFOiBUaGlzIGRvZXNuJyB3b3JrIGZvciAvKC4/KT8vXG4gICAgICBuYXRpdmVSZXBsYWNlLmNhbGwobWF0Y2hbMF0sIHJlQ29weSwgZnVuY3Rpb24gKCkge1xuICAgICAgICBmb3IgKGkgPSAxOyBpIDwgYXJndW1lbnRzLmxlbmd0aCAtIDI7IGkrKykge1xuICAgICAgICAgIGlmIChhcmd1bWVudHNbaV0gPT09IHVuZGVmaW5lZCkgbWF0Y2hbaV0gPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHJldHVybiBtYXRjaDtcbiAgfTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBwYXRjaGVkRXhlYztcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBleGVjID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZ2V4cC1leGVjJyk7XG5cbiQoeyB0YXJnZXQ6ICdSZWdFeHAnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiAvLi8uZXhlYyAhPT0gZXhlYyB9LCB7XG4gIGV4ZWM6IGV4ZWNcbn0pO1xuIiwgIid1c2Ugc3RyaWN0Jztcbi8vIFRPRE86IFJlbW92ZSBmcm9tIGBjb3JlLWpzQDRgIHNpbmNlIGl0J3MgbW92ZWQgdG8gZW50cnkgcG9pbnRzXG5yZXF1aXJlKCcuLi9tb2R1bGVzL2VzLnJlZ2V4cC5leGVjJyk7XG52YXIgcmVkZWZpbmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUnKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIHJlZ2V4cEV4ZWMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVnZXhwLWV4ZWMnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbnZhciBSRVBMQUNFX1NVUFBPUlRTX05BTUVEX0dST1VQUyA9ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vICNyZXBsYWNlIG5lZWRzIGJ1aWx0LWluIHN1cHBvcnQgZm9yIG5hbWVkIGdyb3Vwcy5cbiAgLy8gI21hdGNoIHdvcmtzIGZpbmUgYmVjYXVzZSBpdCBqdXN0IHJldHVybiB0aGUgZXhlYyByZXN1bHRzLCBldmVuIGlmIGl0IGhhc1xuICAvLyBhIFwiZ3JvcHNcIiBwcm9wZXJ0eS5cbiAgdmFyIHJlID0gLy4vO1xuICByZS5leGVjID0gZnVuY3Rpb24gKCkge1xuICAgIHZhciByZXN1bHQgPSBbXTtcbiAgICByZXN1bHQuZ3JvdXBzID0geyBhOiAnNycgfTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9O1xuICByZXR1cm4gJycucmVwbGFjZShyZSwgJyQ8YT4nKSAhPT0gJzcnO1xufSk7XG5cbi8vIElFIDw9IDExIHJlcGxhY2VzICQwIHdpdGggdGhlIHdob2xlIG1hdGNoLCBhcyBpZiBpdCB3YXMgJCZcbi8vIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzYwMjQ2NjYvZ2V0dGluZy1pZS10by1yZXBsYWNlLWEtcmVnZXgtd2l0aC10aGUtbGl0ZXJhbC1zdHJpbmctMFxudmFyIFJFUExBQ0VfS0VFUFNfJDAgPSAoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gJ2EnLnJlcGxhY2UoLy4vLCAnJDAnKSA9PT0gJyQwJztcbn0pKCk7XG5cbnZhciBSRVBMQUNFID0gd2VsbEtub3duU3ltYm9sKCdyZXBsYWNlJyk7XG4vLyBTYWZhcmkgPD0gMTMuMC4zKD8pIHN1YnN0aXR1dGVzIG50aCBjYXB0dXJlIHdoZXJlIG4+bSB3aXRoIGFuIGVtcHR5IHN0cmluZ1xudmFyIFJFR0VYUF9SRVBMQUNFX1NVQlNUSVRVVEVTX1VOREVGSU5FRF9DQVBUVVJFID0gKGZ1bmN0aW9uICgpIHtcbiAgaWYgKC8uL1tSRVBMQUNFXSkge1xuICAgIHJldHVybiAvLi9bUkVQTEFDRV0oJ2EnLCAnJDAnKSA9PT0gJyc7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufSkoKTtcblxuLy8gQ2hyb21lIDUxIGhhcyBhIGJ1Z2d5IFwic3BsaXRcIiBpbXBsZW1lbnRhdGlvbiB3aGVuIFJlZ0V4cCNleGVjICE9PSBuYXRpdmVFeGVjXG4vLyBXZWV4IEpTIGhhcyBmcm96ZW4gYnVpbHQtaW4gcHJvdG90eXBlcywgc28gdXNlIHRyeSAvIGNhdGNoIHdyYXBwZXJcbnZhciBTUExJVF9XT1JLU19XSVRIX09WRVJXUklUVEVOX0VYRUMgPSAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICB2YXIgcmUgPSAvKD86KS87XG4gIHZhciBvcmlnaW5hbEV4ZWMgPSByZS5leGVjO1xuICByZS5leGVjID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gb3JpZ2luYWxFeGVjLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7IH07XG4gIHZhciByZXN1bHQgPSAnYWInLnNwbGl0KHJlKTtcbiAgcmV0dXJuIHJlc3VsdC5sZW5ndGggIT09IDIgfHwgcmVzdWx0WzBdICE9PSAnYScgfHwgcmVzdWx0WzFdICE9PSAnYic7XG59KTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoS0VZLCBsZW5ndGgsIGV4ZWMsIHNoYW0pIHtcbiAgdmFyIFNZTUJPTCA9IHdlbGxLbm93blN5bWJvbChLRVkpO1xuXG4gIHZhciBERUxFR0FURVNfVE9fU1lNQk9MID0gIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICAvLyBTdHJpbmcgbWV0aG9kcyBjYWxsIHN5bWJvbC1uYW1lZCBSZWdFcCBtZXRob2RzXG4gICAgdmFyIE8gPSB7fTtcbiAgICBPW1NZTUJPTF0gPSBmdW5jdGlvbiAoKSB7IHJldHVybiA3OyB9O1xuICAgIHJldHVybiAnJ1tLRVldKE8pICE9IDc7XG4gIH0pO1xuXG4gIHZhciBERUxFR0FURVNfVE9fRVhFQyA9IERFTEVHQVRFU19UT19TWU1CT0wgJiYgIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICAvLyBTeW1ib2wtbmFtZWQgUmVnRXhwIG1ldGhvZHMgY2FsbCAuZXhlY1xuICAgIHZhciBleGVjQ2FsbGVkID0gZmFsc2U7XG4gICAgdmFyIHJlID0gL2EvO1xuXG4gICAgaWYgKEtFWSA9PT0gJ3NwbGl0Jykge1xuICAgICAgLy8gV2UgY2FuJ3QgdXNlIHJlYWwgcmVnZXggaGVyZSBzaW5jZSBpdCBjYXVzZXMgZGVvcHRpbWl6YXRpb25cbiAgICAgIC8vIGFuZCBzZXJpb3VzIHBlcmZvcm1hbmNlIGRlZ3JhZGF0aW9uIGluIFY4XG4gICAgICAvLyBodHRwczovL2dpdGh1Yi5jb20vemxvaXJvY2svY29yZS1qcy9pc3N1ZXMvMzA2XG4gICAgICByZSA9IHt9O1xuICAgICAgLy8gUmVnRXhwW0BAc3BsaXRdIGRvZXNuJ3QgY2FsbCB0aGUgcmVnZXgncyBleGVjIG1ldGhvZCwgYnV0IGZpcnN0IGNyZWF0ZXNcbiAgICAgIC8vIGEgbmV3IG9uZS4gV2UgbmVlZCB0byByZXR1cm4gdGhlIHBhdGNoZWQgcmVnZXggd2hlbiBjcmVhdGluZyB0aGUgbmV3IG9uZS5cbiAgICAgIHJlLmNvbnN0cnVjdG9yID0ge307XG4gICAgICByZS5jb25zdHJ1Y3RvcltTUEVDSUVTXSA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHJlOyB9O1xuICAgICAgcmUuZmxhZ3MgPSAnJztcbiAgICAgIHJlW1NZTUJPTF0gPSAvLi9bU1lNQk9MXTtcbiAgICB9XG5cbiAgICByZS5leGVjID0gZnVuY3Rpb24gKCkgeyBleGVjQ2FsbGVkID0gdHJ1ZTsgcmV0dXJuIG51bGw7IH07XG5cbiAgICByZVtTWU1CT0xdKCcnKTtcbiAgICByZXR1cm4gIWV4ZWNDYWxsZWQ7XG4gIH0pO1xuXG4gIGlmIChcbiAgICAhREVMRUdBVEVTX1RPX1NZTUJPTCB8fFxuICAgICFERUxFR0FURVNfVE9fRVhFQyB8fFxuICAgIChLRVkgPT09ICdyZXBsYWNlJyAmJiAhKFxuICAgICAgUkVQTEFDRV9TVVBQT1JUU19OQU1FRF9HUk9VUFMgJiZcbiAgICAgIFJFUExBQ0VfS0VFUFNfJDAgJiZcbiAgICAgICFSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRVxuICAgICkpIHx8XG4gICAgKEtFWSA9PT0gJ3NwbGl0JyAmJiAhU1BMSVRfV09SS1NfV0lUSF9PVkVSV1JJVFRFTl9FWEVDKVxuICApIHtcbiAgICB2YXIgbmF0aXZlUmVnRXhwTWV0aG9kID0gLy4vW1NZTUJPTF07XG4gICAgdmFyIG1ldGhvZHMgPSBleGVjKFNZTUJPTCwgJydbS0VZXSwgZnVuY3Rpb24gKG5hdGl2ZU1ldGhvZCwgcmVnZXhwLCBzdHIsIGFyZzIsIGZvcmNlU3RyaW5nTWV0aG9kKSB7XG4gICAgICBpZiAocmVnZXhwLmV4ZWMgPT09IHJlZ2V4cEV4ZWMpIHtcbiAgICAgICAgaWYgKERFTEVHQVRFU19UT19TWU1CT0wgJiYgIWZvcmNlU3RyaW5nTWV0aG9kKSB7XG4gICAgICAgICAgLy8gVGhlIG5hdGl2ZSBTdHJpbmcgbWV0aG9kIGFscmVhZHkgZGVsZWdhdGVzIHRvIEBAbWV0aG9kICh0aGlzXG4gICAgICAgICAgLy8gcG9seWZpbGxlZCBmdW5jdGlvbiksIGxlYXNpbmcgdG8gaW5maW5pdGUgcmVjdXJzaW9uLlxuICAgICAgICAgIC8vIFdlIGF2b2lkIGl0IGJ5IGRpcmVjdGx5IGNhbGxpbmcgdGhlIG5hdGl2ZSBAQG1ldGhvZCBtZXRob2QuXG4gICAgICAgICAgcmV0dXJuIHsgZG9uZTogdHJ1ZSwgdmFsdWU6IG5hdGl2ZVJlZ0V4cE1ldGhvZC5jYWxsKHJlZ2V4cCwgc3RyLCBhcmcyKSB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IGRvbmU6IHRydWUsIHZhbHVlOiBuYXRpdmVNZXRob2QuY2FsbChzdHIsIHJlZ2V4cCwgYXJnMikgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7IGRvbmU6IGZhbHNlIH07XG4gICAgfSwge1xuICAgICAgUkVQTEFDRV9LRUVQU18kMDogUkVQTEFDRV9LRUVQU18kMCxcbiAgICAgIFJFR0VYUF9SRVBMQUNFX1NVQlNUSVRVVEVTX1VOREVGSU5FRF9DQVBUVVJFOiBSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRVxuICAgIH0pO1xuICAgIHZhciBzdHJpbmdNZXRob2QgPSBtZXRob2RzWzBdO1xuICAgIHZhciByZWdleE1ldGhvZCA9IG1ldGhvZHNbMV07XG5cbiAgICByZWRlZmluZShTdHJpbmcucHJvdG90eXBlLCBLRVksIHN0cmluZ01ldGhvZCk7XG4gICAgcmVkZWZpbmUoUmVnRXhwLnByb3RvdHlwZSwgU1lNQk9MLCBsZW5ndGggPT0gMlxuICAgICAgLy8gMjEuMi41LjggUmVnRXhwLnByb3RvdHlwZVtAQHJlcGxhY2VdKHN0cmluZywgcmVwbGFjZVZhbHVlKVxuICAgICAgLy8gMjEuMi41LjExIFJlZ0V4cC5wcm90b3R5cGVbQEBzcGxpdF0oc3RyaW5nLCBsaW1pdClcbiAgICAgID8gZnVuY3Rpb24gKHN0cmluZywgYXJnKSB7IHJldHVybiByZWdleE1ldGhvZC5jYWxsKHN0cmluZywgdGhpcywgYXJnKTsgfVxuICAgICAgLy8gMjEuMi41LjYgUmVnRXhwLnByb3RvdHlwZVtAQG1hdGNoXShzdHJpbmcpXG4gICAgICAvLyAyMS4yLjUuOSBSZWdFeHAucHJvdG90eXBlW0BAc2VhcmNoXShzdHJpbmcpXG4gICAgICA6IGZ1bmN0aW9uIChzdHJpbmcpIHsgcmV0dXJuIHJlZ2V4TWV0aG9kLmNhbGwoc3RyaW5nLCB0aGlzKTsgfVxuICAgICk7XG4gIH1cblxuICBpZiAoc2hhbSkgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFJlZ0V4cC5wcm90b3R5cGVbU1lNQk9MXSwgJ3NoYW0nLCB0cnVlKTtcbn07XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuL2NsYXNzb2YtcmF3Jyk7XG52YXIgcmVnZXhwRXhlYyA9IHJlcXVpcmUoJy4vcmVnZXhwLWV4ZWMnKTtcblxuLy8gYFJlZ0V4cEV4ZWNgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVnZXhwZXhlY1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoUiwgUykge1xuICB2YXIgZXhlYyA9IFIuZXhlYztcbiAgaWYgKHR5cGVvZiBleGVjID09PSAnZnVuY3Rpb24nKSB7XG4gICAgdmFyIHJlc3VsdCA9IGV4ZWMuY2FsbChSLCBTKTtcbiAgICBpZiAodHlwZW9mIHJlc3VsdCAhPT0gJ29iamVjdCcpIHtcbiAgICAgIHRocm93IFR5cGVFcnJvcignUmVnRXhwIGV4ZWMgbWV0aG9kIHJldHVybmVkIHNvbWV0aGluZyBvdGhlciB0aGFuIGFuIE9iamVjdCBvciBudWxsJyk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG4gIH1cblxuICBpZiAoY2xhc3NvZihSKSAhPT0gJ1JlZ0V4cCcpIHtcbiAgICB0aHJvdyBUeXBlRXJyb3IoJ1JlZ0V4cCNleGVjIGNhbGxlZCBvbiBpbmNvbXBhdGlibGUgcmVjZWl2ZXInKTtcbiAgfVxuXG4gIHJldHVybiByZWdleHBFeGVjLmNhbGwoUiwgUyk7XG59O1xuXG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGZpeFJlZ0V4cFdlbGxLbm93blN5bWJvbExvZ2ljID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMnKTtcbnZhciBhbk9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1vYmplY3QnKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xudmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG52YXIgYWR2YW5jZVN0cmluZ0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkdmFuY2Utc3RyaW5nLWluZGV4Jyk7XG52YXIgcmVnRXhwRXhlYyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9yZWdleHAtZXhlYy1hYnN0cmFjdCcpO1xuXG52YXIgbWF4ID0gTWF0aC5tYXg7XG52YXIgbWluID0gTWF0aC5taW47XG52YXIgZmxvb3IgPSBNYXRoLmZsb29yO1xudmFyIFNVQlNUSVRVVElPTl9TWU1CT0xTID0gL1xcJChbJCYnYF18XFxkXFxkP3w8W14+XSo+KS9nO1xudmFyIFNVQlNUSVRVVElPTl9TWU1CT0xTX05PX05BTUVEID0gL1xcJChbJCYnYF18XFxkXFxkPykvZztcblxudmFyIG1heWJlVG9TdHJpbmcgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGl0ID09PSB1bmRlZmluZWQgPyBpdCA6IFN0cmluZyhpdCk7XG59O1xuXG4vLyBAQHJlcGxhY2UgbG9naWNcbmZpeFJlZ0V4cFdlbGxLbm93blN5bWJvbExvZ2ljKCdyZXBsYWNlJywgMiwgZnVuY3Rpb24gKFJFUExBQ0UsIG5hdGl2ZVJlcGxhY2UsIG1heWJlQ2FsbE5hdGl2ZSwgcmVhc29uKSB7XG4gIHZhciBSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRSA9IHJlYXNvbi5SRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRTtcbiAgdmFyIFJFUExBQ0VfS0VFUFNfJDAgPSByZWFzb24uUkVQTEFDRV9LRUVQU18kMDtcbiAgdmFyIFVOU0FGRV9TVUJTVElUVVRFID0gUkVHRVhQX1JFUExBQ0VfU1VCU1RJVFVURVNfVU5ERUZJTkVEX0NBUFRVUkUgPyAnJCcgOiAnJDAnO1xuXG4gIHJldHVybiBbXG4gICAgLy8gYFN0cmluZy5wcm90b3R5cGUucmVwbGFjZWAgbWV0aG9kXG4gICAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlXG4gICAgZnVuY3Rpb24gcmVwbGFjZShzZWFyY2hWYWx1ZSwgcmVwbGFjZVZhbHVlKSB7XG4gICAgICB2YXIgTyA9IHJlcXVpcmVPYmplY3RDb2VyY2libGUodGhpcyk7XG4gICAgICB2YXIgcmVwbGFjZXIgPSBzZWFyY2hWYWx1ZSA9PSB1bmRlZmluZWQgPyB1bmRlZmluZWQgOiBzZWFyY2hWYWx1ZVtSRVBMQUNFXTtcbiAgICAgIHJldHVybiByZXBsYWNlciAhPT0gdW5kZWZpbmVkXG4gICAgICAgID8gcmVwbGFjZXIuY2FsbChzZWFyY2hWYWx1ZSwgTywgcmVwbGFjZVZhbHVlKVxuICAgICAgICA6IG5hdGl2ZVJlcGxhY2UuY2FsbChTdHJpbmcoTyksIHNlYXJjaFZhbHVlLCByZXBsYWNlVmFsdWUpO1xuICAgIH0sXG4gICAgLy8gYFJlZ0V4cC5wcm90b3R5cGVbQEByZXBsYWNlXWAgbWV0aG9kXG4gICAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVnZXhwLnByb3RvdHlwZS1AQHJlcGxhY2VcbiAgICBmdW5jdGlvbiAocmVnZXhwLCByZXBsYWNlVmFsdWUpIHtcbiAgICAgIGlmIChcbiAgICAgICAgKCFSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRSAmJiBSRVBMQUNFX0tFRVBTXyQwKSB8fFxuICAgICAgICAodHlwZW9mIHJlcGxhY2VWYWx1ZSA9PT0gJ3N0cmluZycgJiYgcmVwbGFjZVZhbHVlLmluZGV4T2YoVU5TQUZFX1NVQlNUSVRVVEUpID09PSAtMSlcbiAgICAgICkge1xuICAgICAgICB2YXIgcmVzID0gbWF5YmVDYWxsTmF0aXZlKG5hdGl2ZVJlcGxhY2UsIHJlZ2V4cCwgdGhpcywgcmVwbGFjZVZhbHVlKTtcbiAgICAgICAgaWYgKHJlcy5kb25lKSByZXR1cm4gcmVzLnZhbHVlO1xuICAgICAgfVxuXG4gICAgICB2YXIgcnggPSBhbk9iamVjdChyZWdleHApO1xuICAgICAgdmFyIFMgPSBTdHJpbmcodGhpcyk7XG5cbiAgICAgIHZhciBmdW5jdGlvbmFsUmVwbGFjZSA9IHR5cGVvZiByZXBsYWNlVmFsdWUgPT09ICdmdW5jdGlvbic7XG4gICAgICBpZiAoIWZ1bmN0aW9uYWxSZXBsYWNlKSByZXBsYWNlVmFsdWUgPSBTdHJpbmcocmVwbGFjZVZhbHVlKTtcblxuICAgICAgdmFyIGdsb2JhbCA9IHJ4Lmdsb2JhbDtcbiAgICAgIGlmIChnbG9iYWwpIHtcbiAgICAgICAgdmFyIGZ1bGxVbmljb2RlID0gcngudW5pY29kZTtcbiAgICAgICAgcngubGFzdEluZGV4ID0gMDtcbiAgICAgIH1cbiAgICAgIHZhciByZXN1bHRzID0gW107XG4gICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICB2YXIgcmVzdWx0ID0gcmVnRXhwRXhlYyhyeCwgUyk7XG4gICAgICAgIGlmIChyZXN1bHQgPT09IG51bGwpIGJyZWFrO1xuXG4gICAgICAgIHJlc3VsdHMucHVzaChyZXN1bHQpO1xuICAgICAgICBpZiAoIWdsb2JhbCkgYnJlYWs7XG5cbiAgICAgICAgdmFyIG1hdGNoU3RyID0gU3RyaW5nKHJlc3VsdFswXSk7XG4gICAgICAgIGlmIChtYXRjaFN0ciA9PT0gJycpIHJ4Lmxhc3RJbmRleCA9IGFkdmFuY2VTdHJpbmdJbmRleChTLCB0b0xlbmd0aChyeC5sYXN0SW5kZXgpLCBmdWxsVW5pY29kZSk7XG4gICAgICB9XG5cbiAgICAgIHZhciBhY2N1bXVsYXRlZFJlc3VsdCA9ICcnO1xuICAgICAgdmFyIG5leHRTb3VyY2VQb3NpdGlvbiA9IDA7XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHJlc3VsdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzdWx0ID0gcmVzdWx0c1tpXTtcblxuICAgICAgICB2YXIgbWF0Y2hlZCA9IFN0cmluZyhyZXN1bHRbMF0pO1xuICAgICAgICB2YXIgcG9zaXRpb24gPSBtYXgobWluKHRvSW50ZWdlcihyZXN1bHQuaW5kZXgpLCBTLmxlbmd0aCksIDApO1xuICAgICAgICB2YXIgY2FwdHVyZXMgPSBbXTtcbiAgICAgICAgLy8gTk9URTogVGhpcyBpcyBlcXVpdmFsZW50IHRvXG4gICAgICAgIC8vICAgY2FwdHVyZXMgPSByZXN1bHQuc2xpY2UoMSkubWFwKG1heWJlVG9TdHJpbmcpXG4gICAgICAgIC8vIGJ1dCBmb3Igc29tZSByZWFzb24gYG5hdGl2ZVNsaWNlLmNhbGwocmVzdWx0LCAxLCByZXN1bHQubGVuZ3RoKWAgKGNhbGxlZCBpblxuICAgICAgICAvLyB0aGUgc2xpY2UgcG9seWZpbGwgd2hlbiBzbGljaW5nIG5hdGl2ZSBhcnJheXMpIFwiZG9lc24ndCB3b3JrXCIgaW4gc2FmYXJpIDkgYW5kXG4gICAgICAgIC8vIGNhdXNlcyBhIGNyYXNoIChodHRwczovL3Bhc3RlYmluLmNvbS9OMjFRemVRQSkgd2hlbiB0cnlpbmcgdG8gZGVidWcgaXQuXG4gICAgICAgIGZvciAodmFyIGogPSAxOyBqIDwgcmVzdWx0Lmxlbmd0aDsgaisrKSBjYXB0dXJlcy5wdXNoKG1heWJlVG9TdHJpbmcocmVzdWx0W2pdKSk7XG4gICAgICAgIHZhciBuYW1lZENhcHR1cmVzID0gcmVzdWx0Lmdyb3VwcztcbiAgICAgICAgaWYgKGZ1bmN0aW9uYWxSZXBsYWNlKSB7XG4gICAgICAgICAgdmFyIHJlcGxhY2VyQXJncyA9IFttYXRjaGVkXS5jb25jYXQoY2FwdHVyZXMsIHBvc2l0aW9uLCBTKTtcbiAgICAgICAgICBpZiAobmFtZWRDYXB0dXJlcyAhPT0gdW5kZWZpbmVkKSByZXBsYWNlckFyZ3MucHVzaChuYW1lZENhcHR1cmVzKTtcbiAgICAgICAgICB2YXIgcmVwbGFjZW1lbnQgPSBTdHJpbmcocmVwbGFjZVZhbHVlLmFwcGx5KHVuZGVmaW5lZCwgcmVwbGFjZXJBcmdzKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmVwbGFjZW1lbnQgPSBnZXRTdWJzdGl0dXRpb24obWF0Y2hlZCwgUywgcG9zaXRpb24sIGNhcHR1cmVzLCBuYW1lZENhcHR1cmVzLCByZXBsYWNlVmFsdWUpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwb3NpdGlvbiA+PSBuZXh0U291cmNlUG9zaXRpb24pIHtcbiAgICAgICAgICBhY2N1bXVsYXRlZFJlc3VsdCArPSBTLnNsaWNlKG5leHRTb3VyY2VQb3NpdGlvbiwgcG9zaXRpb24pICsgcmVwbGFjZW1lbnQ7XG4gICAgICAgICAgbmV4dFNvdXJjZVBvc2l0aW9uID0gcG9zaXRpb24gKyBtYXRjaGVkLmxlbmd0aDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIGFjY3VtdWxhdGVkUmVzdWx0ICsgUy5zbGljZShuZXh0U291cmNlUG9zaXRpb24pO1xuICAgIH1cbiAgXTtcblxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1nZXRzdWJzdGl0dXRpb25cbiAgZnVuY3Rpb24gZ2V0U3Vic3RpdHV0aW9uKG1hdGNoZWQsIHN0ciwgcG9zaXRpb24sIGNhcHR1cmVzLCBuYW1lZENhcHR1cmVzLCByZXBsYWNlbWVudCkge1xuICAgIHZhciB0YWlsUG9zID0gcG9zaXRpb24gKyBtYXRjaGVkLmxlbmd0aDtcbiAgICB2YXIgbSA9IGNhcHR1cmVzLmxlbmd0aDtcbiAgICB2YXIgc3ltYm9scyA9IFNVQlNUSVRVVElPTl9TWU1CT0xTX05PX05BTUVEO1xuICAgIGlmIChuYW1lZENhcHR1cmVzICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIG5hbWVkQ2FwdHVyZXMgPSB0b09iamVjdChuYW1lZENhcHR1cmVzKTtcbiAgICAgIHN5bWJvbHMgPSBTVUJTVElUVVRJT05fU1lNQk9MUztcbiAgICB9XG4gICAgcmV0dXJuIG5hdGl2ZVJlcGxhY2UuY2FsbChyZXBsYWNlbWVudCwgc3ltYm9scywgZnVuY3Rpb24gKG1hdGNoLCBjaCkge1xuICAgICAgdmFyIGNhcHR1cmU7XG4gICAgICBzd2l0Y2ggKGNoLmNoYXJBdCgwKSkge1xuICAgICAgICBjYXNlICckJzogcmV0dXJuICckJztcbiAgICAgICAgY2FzZSAnJic6IHJldHVybiBtYXRjaGVkO1xuICAgICAgICBjYXNlICdgJzogcmV0dXJuIHN0ci5zbGljZSgwLCBwb3NpdGlvbik7XG4gICAgICAgIGNhc2UgXCInXCI6IHJldHVybiBzdHIuc2xpY2UodGFpbFBvcyk7XG4gICAgICAgIGNhc2UgJzwnOlxuICAgICAgICAgIGNhcHR1cmUgPSBuYW1lZENhcHR1cmVzW2NoLnNsaWNlKDEsIC0xKV07XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6IC8vIFxcZFxcZD9cbiAgICAgICAgICB2YXIgbiA9ICtjaDtcbiAgICAgICAgICBpZiAobiA9PT0gMCkgcmV0dXJuIG1hdGNoO1xuICAgICAgICAgIGlmIChuID4gbSkge1xuICAgICAgICAgICAgdmFyIGYgPSBmbG9vcihuIC8gMTApO1xuICAgICAgICAgICAgaWYgKGYgPT09IDApIHJldHVybiBtYXRjaDtcbiAgICAgICAgICAgIGlmIChmIDw9IG0pIHJldHVybiBjYXB0dXJlc1tmIC0gMV0gPT09IHVuZGVmaW5lZCA/IGNoLmNoYXJBdCgxKSA6IGNhcHR1cmVzW2YgLSAxXSArIGNoLmNoYXJBdCgxKTtcbiAgICAgICAgICAgIHJldHVybiBtYXRjaDtcbiAgICAgICAgICB9XG4gICAgICAgICAgY2FwdHVyZSA9IGNhcHR1cmVzW24gLSAxXTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjYXB0dXJlID09PSB1bmRlZmluZWQgPyAnJyA6IGNhcHR1cmU7XG4gICAgfSk7XG4gIH1cbn0pO1xuIiwgIi8vIGEgc3RyaW5nIG9mIGFsbCB2YWxpZCB1bmljb2RlIHdoaXRlc3BhY2VzXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbWF4LWxlblxubW9kdWxlLmV4cG9ydHMgPSAnXFx1MDAwOVxcdTAwMEFcXHUwMDBCXFx1MDAwQ1xcdTAwMERcXHUwMDIwXFx1MDBBMFxcdTE2ODBcXHUyMDAwXFx1MjAwMVxcdTIwMDJcXHUyMDAzXFx1MjAwNFxcdTIwMDVcXHUyMDA2XFx1MjAwN1xcdTIwMDhcXHUyMDA5XFx1MjAwQVxcdTIwMkZcXHUyMDVGXFx1MzAwMFxcdTIwMjhcXHUyMDI5XFx1RkVGRic7XG4iLCAidmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG52YXIgd2hpdGVzcGFjZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2hpdGVzcGFjZXMnKTtcblxudmFyIHdoaXRlc3BhY2UgPSAnWycgKyB3aGl0ZXNwYWNlcyArICddJztcbnZhciBsdHJpbSA9IFJlZ0V4cCgnXicgKyB3aGl0ZXNwYWNlICsgd2hpdGVzcGFjZSArICcqJyk7XG52YXIgcnRyaW0gPSBSZWdFeHAod2hpdGVzcGFjZSArIHdoaXRlc3BhY2UgKyAnKiQnKTtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltLCB0cmltU3RhcnQsIHRyaW1FbmQsIHRyaW1MZWZ0LCB0cmltUmlnaHQgfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoJHRoaXMpIHtcbiAgICB2YXIgc3RyaW5nID0gU3RyaW5nKHJlcXVpcmVPYmplY3RDb2VyY2libGUoJHRoaXMpKTtcbiAgICBpZiAoVFlQRSAmIDEpIHN0cmluZyA9IHN0cmluZy5yZXBsYWNlKGx0cmltLCAnJyk7XG4gICAgaWYgKFRZUEUgJiAyKSBzdHJpbmcgPSBzdHJpbmcucmVwbGFjZShydHJpbSwgJycpO1xuICAgIHJldHVybiBzdHJpbmc7XG4gIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltTGVmdCwgdHJpbVN0YXJ0IH1gIG1ldGhvZHNcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3RyaW5nLnByb3RvdHlwZS50cmltc3RhcnRcbiAgc3RhcnQ6IGNyZWF0ZU1ldGhvZCgxKSxcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltUmlnaHQsIHRyaW1FbmQgfWAgbWV0aG9kc1xuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1lbmRcbiAgZW5kOiBjcmVhdGVNZXRob2QoMiksXG4gIC8vIGBTdHJpbmcucHJvdG90eXBlLnRyaW1gIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1cbiAgdHJpbTogY3JlYXRlTWV0aG9kKDMpXG59O1xuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdoaXRlc3BhY2VzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3doaXRlc3BhY2VzJyk7XG5cbnZhciBub24gPSAnXFx1MjAwQlxcdTAwODVcXHUxODBFJztcblxuLy8gY2hlY2sgdGhhdCBhIG1ldGhvZCB3b3JrcyB3aXRoIHRoZSBjb3JyZWN0IGxpc3Rcbi8vIG9mIHdoaXRlc3BhY2VzIGFuZCBoYXMgYSBjb3JyZWN0IG5hbWVcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKE1FVEhPRF9OQU1FKSB7XG4gIHJldHVybiBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuICEhd2hpdGVzcGFjZXNbTUVUSE9EX05BTUVdKCkgfHwgbm9uW01FVEhPRF9OQU1FXSgpICE9IG5vbiB8fCB3aGl0ZXNwYWNlc1tNRVRIT0RfTkFNRV0ubmFtZSAhPT0gTUVUSE9EX05BTUU7XG4gIH0pO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciAkdHJpbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbScpLnRyaW07XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUudHJpbWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1cbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBmb3JjZWRTdHJpbmdUcmltTWV0aG9kKCd0cmltJykgfSwge1xuICB0cmltOiBmdW5jdGlvbiB0cmltKCkge1xuICAgIHJldHVybiAkdHJpbSh0aGlzKTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgJHRyaW1FbmQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc3RyaW5nLXRyaW0nKS5lbmQ7XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxudmFyIEZPUkNFRCA9IGZvcmNlZFN0cmluZ1RyaW1NZXRob2QoJ3RyaW1FbmQnKTtcblxudmFyIHRyaW1FbmQgPSBGT1JDRUQgPyBmdW5jdGlvbiB0cmltRW5kKCkge1xuICByZXR1cm4gJHRyaW1FbmQodGhpcyk7XG59IDogJycudHJpbUVuZDtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltRW5kLCB0cmltUmlnaHQgfWAgbWV0aG9kc1xuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvZWNtYXNjcmlwdC1zdHJpbmctbGVmdC1yaWdodC10cmltXG4kKHsgdGFyZ2V0OiAnU3RyaW5nJywgcHJvdG86IHRydWUsIGZvcmNlZDogRk9SQ0VEIH0sIHtcbiAgdHJpbUVuZDogdHJpbUVuZCxcbiAgdHJpbVJpZ2h0OiB0cmltRW5kXG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciAkdHJpbVN0YXJ0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3N0cmluZy10cmltJykuc3RhcnQ7XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxudmFyIEZPUkNFRCA9IGZvcmNlZFN0cmluZ1RyaW1NZXRob2QoJ3RyaW1TdGFydCcpO1xuXG52YXIgdHJpbVN0YXJ0ID0gRk9SQ0VEID8gZnVuY3Rpb24gdHJpbVN0YXJ0KCkge1xuICByZXR1cm4gJHRyaW1TdGFydCh0aGlzKTtcbn0gOiAnJy50cmltU3RhcnQ7XG5cbi8vIGBTdHJpbmcucHJvdG90eXBlLnsgdHJpbVN0YXJ0LCB0cmltTGVmdCB9YCBtZXRob2RzXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9lY21hc2NyaXB0LXN0cmluZy1sZWZ0LXJpZ2h0LXRyaW1cbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICB0cmltU3RhcnQ6IHRyaW1TdGFydCxcbiAgdHJpbUxlZnQ6IHRyaW1TdGFydFxufSk7XG4iLCAidmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgU0FGRV9DTE9TSU5HID0gZmFsc2U7XG5cbnRyeSB7XG4gIHZhciBjYWxsZWQgPSAwO1xuICB2YXIgaXRlcmF0b3JXaXRoUmV0dXJuID0ge1xuICAgIG5leHQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgIHJldHVybiB7IGRvbmU6ICEhY2FsbGVkKysgfTtcbiAgICB9LFxuICAgICdyZXR1cm4nOiBmdW5jdGlvbiAoKSB7XG4gICAgICBTQUZFX0NMT1NJTkcgPSB0cnVlO1xuICAgIH1cbiAgfTtcbiAgaXRlcmF0b3JXaXRoUmV0dXJuW0lURVJBVE9SXSA9IGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXRocm93LWxpdGVyYWxcbiAgQXJyYXkuZnJvbShpdGVyYXRvcldpdGhSZXR1cm4sIGZ1bmN0aW9uICgpIHsgdGhyb3cgMjsgfSk7XG59IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGV4ZWMsIFNLSVBfQ0xPU0lORykge1xuICBpZiAoIVNLSVBfQ0xPU0lORyAmJiAhU0FGRV9DTE9TSU5HKSByZXR1cm4gZmFsc2U7XG4gIHZhciBJVEVSQVRJT05fU1VQUE9SVCA9IGZhbHNlO1xuICB0cnkge1xuICAgIHZhciBvYmplY3QgPSB7fTtcbiAgICBvYmplY3RbSVRFUkFUT1JdID0gZnVuY3Rpb24gKCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbmV4dDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiB7IGRvbmU6IElURVJBVElPTl9TVVBQT1JUID0gdHJ1ZSB9O1xuICAgICAgICB9XG4gICAgICB9O1xuICAgIH07XG4gICAgZXhlYyhvYmplY3QpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gIHJldHVybiBJVEVSQVRJT05fU1VQUE9SVDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIE5BVElWRV9BUlJBWV9CVUZGRVIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLW5hdGl2ZScpO1xudmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGhhcyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9oYXMnKTtcbnZhciBjbGFzc29mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NsYXNzb2YnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgcmVkZWZpbmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5JykuZjtcbnZhciBnZXRQcm90b3R5cGVPZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZ2V0LXByb3RvdHlwZS1vZicpO1xudmFyIHNldFByb3RvdHlwZU9mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1zZXQtcHJvdG90eXBlLW9mJyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgdWlkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VpZCcpO1xuXG52YXIgSW50OEFycmF5ID0gZ2xvYmFsLkludDhBcnJheTtcbnZhciBJbnQ4QXJyYXlQcm90b3R5cGUgPSBJbnQ4QXJyYXkgJiYgSW50OEFycmF5LnByb3RvdHlwZTtcbnZhciBVaW50OENsYW1wZWRBcnJheSA9IGdsb2JhbC5VaW50OENsYW1wZWRBcnJheTtcbnZhciBVaW50OENsYW1wZWRBcnJheVByb3RvdHlwZSA9IFVpbnQ4Q2xhbXBlZEFycmF5ICYmIFVpbnQ4Q2xhbXBlZEFycmF5LnByb3RvdHlwZTtcbnZhciBUeXBlZEFycmF5ID0gSW50OEFycmF5ICYmIGdldFByb3RvdHlwZU9mKEludDhBcnJheSk7XG52YXIgVHlwZWRBcnJheVByb3RvdHlwZSA9IEludDhBcnJheVByb3RvdHlwZSAmJiBnZXRQcm90b3R5cGVPZihJbnQ4QXJyYXlQcm90b3R5cGUpO1xudmFyIE9iamVjdFByb3RvdHlwZSA9IE9iamVjdC5wcm90b3R5cGU7XG52YXIgaXNQcm90b3R5cGVPZiA9IE9iamVjdFByb3RvdHlwZS5pc1Byb3RvdHlwZU9mO1xuXG52YXIgVE9fU1RSSU5HX1RBRyA9IHdlbGxLbm93blN5bWJvbCgndG9TdHJpbmdUYWcnKTtcbnZhciBUWVBFRF9BUlJBWV9UQUcgPSB1aWQoJ1RZUEVEX0FSUkFZX1RBRycpO1xuLy8gRml4aW5nIG5hdGl2ZSB0eXBlZCBhcnJheXMgaW4gT3BlcmEgUHJlc3RvIGNyYXNoZXMgdGhlIGJyb3dzZXIsIHNlZSAjNTk1XG52YXIgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IE5BVElWRV9BUlJBWV9CVUZGRVIgJiYgISFzZXRQcm90b3R5cGVPZiAmJiBjbGFzc29mKGdsb2JhbC5vcGVyYSkgIT09ICdPcGVyYSc7XG52YXIgVFlQRURfQVJSQVlfVEFHX1JFUUlSRUQgPSBmYWxzZTtcbnZhciBOQU1FO1xuXG52YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QgPSB7XG4gIEludDhBcnJheTogMSxcbiAgVWludDhBcnJheTogMSxcbiAgVWludDhDbGFtcGVkQXJyYXk6IDEsXG4gIEludDE2QXJyYXk6IDIsXG4gIFVpbnQxNkFycmF5OiAyLFxuICBJbnQzMkFycmF5OiA0LFxuICBVaW50MzJBcnJheTogNCxcbiAgRmxvYXQzMkFycmF5OiA0LFxuICBGbG9hdDY0QXJyYXk6IDhcbn07XG5cbnZhciBpc1ZpZXcgPSBmdW5jdGlvbiBpc1ZpZXcoaXQpIHtcbiAgdmFyIGtsYXNzID0gY2xhc3NvZihpdCk7XG4gIHJldHVybiBrbGFzcyA9PT0gJ0RhdGFWaWV3JyB8fCBoYXMoVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QsIGtsYXNzKTtcbn07XG5cbnZhciBpc1R5cGVkQXJyYXkgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGlzT2JqZWN0KGl0KSAmJiBoYXMoVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QsIGNsYXNzb2YoaXQpKTtcbn07XG5cbnZhciBhVHlwZWRBcnJheSA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoaXNUeXBlZEFycmF5KGl0KSkgcmV0dXJuIGl0O1xuICB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgYSB0eXBlZCBhcnJheScpO1xufTtcblxudmFyIGFUeXBlZEFycmF5Q29uc3RydWN0b3IgPSBmdW5jdGlvbiAoQykge1xuICBpZiAoc2V0UHJvdG90eXBlT2YpIHtcbiAgICBpZiAoaXNQcm90b3R5cGVPZi5jYWxsKFR5cGVkQXJyYXksIEMpKSByZXR1cm4gQztcbiAgfSBlbHNlIGZvciAodmFyIEFSUkFZIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSBpZiAoaGFzKFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0LCBOQU1FKSkge1xuICAgIHZhciBUeXBlZEFycmF5Q29uc3RydWN0b3IgPSBnbG9iYWxbQVJSQVldO1xuICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgKEMgPT09IFR5cGVkQXJyYXlDb25zdHJ1Y3RvciB8fCBpc1Byb3RvdHlwZU9mLmNhbGwoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBDKSkpIHtcbiAgICAgIHJldHVybiBDO1xuICAgIH1cbiAgfSB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgYSB0eXBlZCBhcnJheSBjb25zdHJ1Y3RvcicpO1xufTtcblxudmFyIGV4cG9ydFR5cGVkQXJyYXlNZXRob2QgPSBmdW5jdGlvbiAoS0VZLCBwcm9wZXJ0eSwgZm9yY2VkKSB7XG4gIGlmICghREVTQ1JJUFRPUlMpIHJldHVybjtcbiAgaWYgKGZvcmNlZCkgZm9yICh2YXIgQVJSQVkgaW4gVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QpIHtcbiAgICB2YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICBpZiAoVHlwZWRBcnJheUNvbnN0cnVjdG9yICYmIGhhcyhUeXBlZEFycmF5Q29uc3RydWN0b3IucHJvdG90eXBlLCBLRVkpKSB7XG4gICAgICBkZWxldGUgVHlwZWRBcnJheUNvbnN0cnVjdG9yLnByb3RvdHlwZVtLRVldO1xuICAgIH1cbiAgfVxuICBpZiAoIVR5cGVkQXJyYXlQcm90b3R5cGVbS0VZXSB8fCBmb3JjZWQpIHtcbiAgICByZWRlZmluZShUeXBlZEFycmF5UHJvdG90eXBlLCBLRVksIGZvcmNlZCA/IHByb3BlcnR5XG4gICAgICA6IE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgJiYgSW50OEFycmF5UHJvdG90eXBlW0tFWV0gfHwgcHJvcGVydHkpO1xuICB9XG59O1xuXG52YXIgZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCA9IGZ1bmN0aW9uIChLRVksIHByb3BlcnR5LCBmb3JjZWQpIHtcbiAgdmFyIEFSUkFZLCBUeXBlZEFycmF5Q29uc3RydWN0b3I7XG4gIGlmICghREVTQ1JJUFRPUlMpIHJldHVybjtcbiAgaWYgKHNldFByb3RvdHlwZU9mKSB7XG4gICAgaWYgKGZvcmNlZCkgZm9yIChBUlJBWSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICAgICAgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgaGFzKFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgS0VZKSkge1xuICAgICAgICBkZWxldGUgVHlwZWRBcnJheUNvbnN0cnVjdG9yW0tFWV07XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghVHlwZWRBcnJheVtLRVldIHx8IGZvcmNlZCkge1xuICAgICAgLy8gVjggfiBDaHJvbWUgNDktNTAgYCVUeXBlZEFycmF5JWAgbWV0aG9kcyBhcmUgbm9uLXdyaXRhYmxlIG5vbi1jb25maWd1cmFibGVcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiByZWRlZmluZShUeXBlZEFycmF5LCBLRVksIGZvcmNlZCA/IHByb3BlcnR5IDogTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyAmJiBJbnQ4QXJyYXlbS0VZXSB8fCBwcm9wZXJ0eSk7XG4gICAgICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gICAgfSBlbHNlIHJldHVybjtcbiAgfVxuICBmb3IgKEFSUkFZIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSB7XG4gICAgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICBpZiAoVHlwZWRBcnJheUNvbnN0cnVjdG9yICYmICghVHlwZWRBcnJheUNvbnN0cnVjdG9yW0tFWV0gfHwgZm9yY2VkKSkge1xuICAgICAgcmVkZWZpbmUoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBLRVksIHByb3BlcnR5KTtcbiAgICB9XG4gIH1cbn07XG5cbmZvciAoTkFNRSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICBpZiAoIWdsb2JhbFtOQU1FXSkgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IGZhbHNlO1xufVxuXG4vLyBXZWJLaXQgYnVnIC0gdHlwZWQgYXJyYXlzIGNvbnN0cnVjdG9ycyBwcm90b3R5cGUgaXMgT2JqZWN0LnByb3RvdHlwZVxuaWYgKCFOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTIHx8IHR5cGVvZiBUeXBlZEFycmF5ICE9ICdmdW5jdGlvbicgfHwgVHlwZWRBcnJheSA9PT0gRnVuY3Rpb24ucHJvdG90eXBlKSB7XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1zaGFkb3dcbiAgVHlwZWRBcnJheSA9IGZ1bmN0aW9uIFR5cGVkQXJyYXkoKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKCdJbmNvcnJlY3QgaW52b2NhdGlvbicpO1xuICB9O1xuICBpZiAoTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUykgZm9yIChOQU1FIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSB7XG4gICAgaWYgKGdsb2JhbFtOQU1FXSkgc2V0UHJvdG90eXBlT2YoZ2xvYmFsW05BTUVdLCBUeXBlZEFycmF5KTtcbiAgfVxufVxuXG5pZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgfHwgIVR5cGVkQXJyYXlQcm90b3R5cGUgfHwgVHlwZWRBcnJheVByb3RvdHlwZSA9PT0gT2JqZWN0UHJvdG90eXBlKSB7XG4gIFR5cGVkQXJyYXlQcm90b3R5cGUgPSBUeXBlZEFycmF5LnByb3RvdHlwZTtcbiAgaWYgKE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIGZvciAoTkFNRSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICAgIGlmIChnbG9iYWxbTkFNRV0pIHNldFByb3RvdHlwZU9mKGdsb2JhbFtOQU1FXS5wcm90b3R5cGUsIFR5cGVkQXJyYXlQcm90b3R5cGUpO1xuICB9XG59XG5cbi8vIFdlYktpdCBidWcgLSBvbmUgbW9yZSBvYmplY3QgaW4gVWludDhDbGFtcGVkQXJyYXkgcHJvdG90eXBlIGNoYWluXG5pZiAoTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyAmJiBnZXRQcm90b3R5cGVPZihVaW50OENsYW1wZWRBcnJheVByb3RvdHlwZSkgIT09IFR5cGVkQXJyYXlQcm90b3R5cGUpIHtcbiAgc2V0UHJvdG90eXBlT2YoVWludDhDbGFtcGVkQXJyYXlQcm90b3R5cGUsIFR5cGVkQXJyYXlQcm90b3R5cGUpO1xufVxuXG5pZiAoREVTQ1JJUFRPUlMgJiYgIWhhcyhUeXBlZEFycmF5UHJvdG90eXBlLCBUT19TVFJJTkdfVEFHKSkge1xuICBUWVBFRF9BUlJBWV9UQUdfUkVRSVJFRCA9IHRydWU7XG4gIGRlZmluZVByb3BlcnR5KFR5cGVkQXJyYXlQcm90b3R5cGUsIFRPX1NUUklOR19UQUcsIHsgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuIGlzT2JqZWN0KHRoaXMpID8gdGhpc1tUWVBFRF9BUlJBWV9UQUddIDogdW5kZWZpbmVkO1xuICB9IH0pO1xuICBmb3IgKE5BTUUgaW4gVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QpIGlmIChnbG9iYWxbTkFNRV0pIHtcbiAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoZ2xvYmFsW05BTUVdLCBUWVBFRF9BUlJBWV9UQUcsIE5BTUUpO1xuICB9XG59XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICBOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTOiBOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTLFxuICBUWVBFRF9BUlJBWV9UQUc6IFRZUEVEX0FSUkFZX1RBR19SRVFJUkVEICYmIFRZUEVEX0FSUkFZX1RBRyxcbiAgYVR5cGVkQXJyYXk6IGFUeXBlZEFycmF5LFxuICBhVHlwZWRBcnJheUNvbnN0cnVjdG9yOiBhVHlwZWRBcnJheUNvbnN0cnVjdG9yLFxuICBleHBvcnRUeXBlZEFycmF5TWV0aG9kOiBleHBvcnRUeXBlZEFycmF5TWV0aG9kLFxuICBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kOiBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kLFxuICBpc1ZpZXc6IGlzVmlldyxcbiAgaXNUeXBlZEFycmF5OiBpc1R5cGVkQXJyYXksXG4gIFR5cGVkQXJyYXk6IFR5cGVkQXJyYXksXG4gIFR5cGVkQXJyYXlQcm90b3R5cGU6IFR5cGVkQXJyYXlQcm90b3R5cGVcbn07XG4iLCAiLyogZXNsaW50LWRpc2FibGUgbm8tbmV3ICovXG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG52YXIgY2hlY2tDb3JyZWN0bmVzc09mSXRlcmF0aW9uID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NoZWNrLWNvcnJlY3RuZXNzLW9mLWl0ZXJhdGlvbicpO1xudmFyIE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLXZpZXctY29yZScpLk5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1M7XG5cbnZhciBBcnJheUJ1ZmZlciA9IGdsb2JhbC5BcnJheUJ1ZmZlcjtcbnZhciBJbnQ4QXJyYXkgPSBnbG9iYWwuSW50OEFycmF5O1xuXG5tb2R1bGUuZXhwb3J0cyA9ICFOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTIHx8ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIEludDhBcnJheSgxKTtcbn0pIHx8ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIG5ldyBJbnQ4QXJyYXkoLTEpO1xufSkgfHwgIWNoZWNrQ29ycmVjdG5lc3NPZkl0ZXJhdGlvbihmdW5jdGlvbiAoaXRlcmFibGUpIHtcbiAgbmV3IEludDhBcnJheSgpO1xuICBuZXcgSW50OEFycmF5KG51bGwpO1xuICBuZXcgSW50OEFycmF5KDEuNSk7XG4gIG5ldyBJbnQ4QXJyYXkoaXRlcmFibGUpO1xufSwgdHJ1ZSkgfHwgZmFpbHMoZnVuY3Rpb24gKCkge1xuICAvLyBTYWZhcmkgKDExKykgYnVnIC0gYSByZWFzb24gd2h5IGV2ZW4gU2FmYXJpIDEzIHNob3VsZCBsb2FkIGEgdHlwZWQgYXJyYXkgcG9seWZpbGxcbiAgcmV0dXJuIG5ldyBJbnQ4QXJyYXkobmV3IEFycmF5QnVmZmVyKDIpLCAxLCB1bmRlZmluZWQpLmxlbmd0aCAhPT0gMTtcbn0pO1xuIiwgInZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICB2YXIgcmVzdWx0ID0gdG9JbnRlZ2VyKGl0KTtcbiAgaWYgKHJlc3VsdCA8IDApIHRocm93IFJhbmdlRXJyb3IoXCJUaGUgYXJndW1lbnQgY2FuJ3QgYmUgbGVzcyB0aGFuIDBcIik7XG4gIHJldHVybiByZXN1bHQ7XG59O1xuIiwgInZhciB0b1Bvc2l0aXZlSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wb3NpdGl2ZS1pbnRlZ2VyJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBCWVRFUykge1xuICB2YXIgb2Zmc2V0ID0gdG9Qb3NpdGl2ZUludGVnZXIoaXQpO1xuICBpZiAob2Zmc2V0ICUgQllURVMpIHRocm93IFJhbmdlRXJyb3IoJ1dyb25nIG9mZnNldCcpO1xuICByZXR1cm4gb2Zmc2V0O1xufTtcbiIsICJ2YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgdG9MZW5ndGggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tbGVuZ3RoJyk7XG52YXIgZ2V0SXRlcmF0b3JNZXRob2QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWl0ZXJhdG9yLW1ldGhvZCcpO1xudmFyIGlzQXJyYXlJdGVyYXRvck1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheS1pdGVyYXRvci1tZXRob2QnKTtcbnZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIGFUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLXZpZXctY29yZScpLmFUeXBlZEFycmF5Q29uc3RydWN0b3I7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gZnJvbShzb3VyY2UgLyogLCBtYXBmbiwgdGhpc0FyZyAqLykge1xuICB2YXIgTyA9IHRvT2JqZWN0KHNvdXJjZSk7XG4gIHZhciBhcmd1bWVudHNMZW5ndGggPSBhcmd1bWVudHMubGVuZ3RoO1xuICB2YXIgbWFwZm4gPSBhcmd1bWVudHNMZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkO1xuICB2YXIgbWFwcGluZyA9IG1hcGZuICE9PSB1bmRlZmluZWQ7XG4gIHZhciBpdGVyYXRvck1ldGhvZCA9IGdldEl0ZXJhdG9yTWV0aG9kKE8pO1xuICB2YXIgaSwgbGVuZ3RoLCByZXN1bHQsIHN0ZXAsIGl0ZXJhdG9yLCBuZXh0O1xuICBpZiAoaXRlcmF0b3JNZXRob2QgIT0gdW5kZWZpbmVkICYmICFpc0FycmF5SXRlcmF0b3JNZXRob2QoaXRlcmF0b3JNZXRob2QpKSB7XG4gICAgaXRlcmF0b3IgPSBpdGVyYXRvck1ldGhvZC5jYWxsKE8pO1xuICAgIG5leHQgPSBpdGVyYXRvci5uZXh0O1xuICAgIE8gPSBbXTtcbiAgICB3aGlsZSAoIShzdGVwID0gbmV4dC5jYWxsKGl0ZXJhdG9yKSkuZG9uZSkge1xuICAgICAgTy5wdXNoKHN0ZXAudmFsdWUpO1xuICAgIH1cbiAgfVxuICBpZiAobWFwcGluZyAmJiBhcmd1bWVudHNMZW5ndGggPiAyKSB7XG4gICAgbWFwZm4gPSBiaW5kKG1hcGZuLCBhcmd1bWVudHNbMl0sIDIpO1xuICB9XG4gIGxlbmd0aCA9IHRvTGVuZ3RoKE8ubGVuZ3RoKTtcbiAgcmVzdWx0ID0gbmV3IChhVHlwZWRBcnJheUNvbnN0cnVjdG9yKHRoaXMpKShsZW5ndGgpO1xuICBmb3IgKGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIHtcbiAgICByZXN1bHRbaV0gPSBtYXBwaW5nID8gbWFwZm4oT1tpXSwgaSkgOiBPW2ldO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59O1xuIiwgInZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIEluZGV4ZWRPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaW5kZXhlZC1vYmplY3QnKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBhcnJheVNwZWNpZXNDcmVhdGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktc3BlY2llcy1jcmVhdGUnKTtcblxudmFyIHB1c2ggPSBbXS5wdXNoO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLnsgZm9yRWFjaCwgbWFwLCBmaWx0ZXIsIHNvbWUsIGV2ZXJ5LCBmaW5kLCBmaW5kSW5kZXggfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHZhciBJU19NQVAgPSBUWVBFID09IDE7XG4gIHZhciBJU19GSUxURVIgPSBUWVBFID09IDI7XG4gIHZhciBJU19TT01FID0gVFlQRSA9PSAzO1xuICB2YXIgSVNfRVZFUlkgPSBUWVBFID09IDQ7XG4gIHZhciBJU19GSU5EX0lOREVYID0gVFlQRSA9PSA2O1xuICB2YXIgTk9fSE9MRVMgPSBUWVBFID09IDUgfHwgSVNfRklORF9JTkRFWDtcbiAgcmV0dXJuIGZ1bmN0aW9uICgkdGhpcywgY2FsbGJhY2tmbiwgdGhhdCwgc3BlY2lmaWNDcmVhdGUpIHtcbiAgICB2YXIgTyA9IHRvT2JqZWN0KCR0aGlzKTtcbiAgICB2YXIgc2VsZiA9IEluZGV4ZWRPYmplY3QoTyk7XG4gICAgdmFyIGJvdW5kRnVuY3Rpb24gPSBiaW5kKGNhbGxiYWNrZm4sIHRoYXQsIDMpO1xuICAgIHZhciBsZW5ndGggPSB0b0xlbmd0aChzZWxmLmxlbmd0aCk7XG4gICAgdmFyIGluZGV4ID0gMDtcbiAgICB2YXIgY3JlYXRlID0gc3BlY2lmaWNDcmVhdGUgfHwgYXJyYXlTcGVjaWVzQ3JlYXRlO1xuICAgIHZhciB0YXJnZXQgPSBJU19NQVAgPyBjcmVhdGUoJHRoaXMsIGxlbmd0aCkgOiBJU19GSUxURVIgPyBjcmVhdGUoJHRoaXMsIDApIDogdW5kZWZpbmVkO1xuICAgIHZhciB2YWx1ZSwgcmVzdWx0O1xuICAgIGZvciAoO2xlbmd0aCA+IGluZGV4OyBpbmRleCsrKSBpZiAoTk9fSE9MRVMgfHwgaW5kZXggaW4gc2VsZikge1xuICAgICAgdmFsdWUgPSBzZWxmW2luZGV4XTtcbiAgICAgIHJlc3VsdCA9IGJvdW5kRnVuY3Rpb24odmFsdWUsIGluZGV4LCBPKTtcbiAgICAgIGlmIChUWVBFKSB7XG4gICAgICAgIGlmIChJU19NQVApIHRhcmdldFtpbmRleF0gPSByZXN1bHQ7IC8vIG1hcFxuICAgICAgICBlbHNlIGlmIChyZXN1bHQpIHN3aXRjaCAoVFlQRSkge1xuICAgICAgICAgIGNhc2UgMzogcmV0dXJuIHRydWU7ICAgICAgICAgICAgICAvLyBzb21lXG4gICAgICAgICAgY2FzZSA1OiByZXR1cm4gdmFsdWU7ICAgICAgICAgICAgIC8vIGZpbmRcbiAgICAgICAgICBjYXNlIDY6IHJldHVybiBpbmRleDsgICAgICAgICAgICAgLy8gZmluZEluZGV4XG4gICAgICAgICAgY2FzZSAyOiBwdXNoLmNhbGwodGFyZ2V0LCB2YWx1ZSk7IC8vIGZpbHRlclxuICAgICAgICB9IGVsc2UgaWYgKElTX0VWRVJZKSByZXR1cm4gZmFsc2U7ICAvLyBldmVyeVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gSVNfRklORF9JTkRFWCA/IC0xIDogSVNfU09NRSB8fCBJU19FVkVSWSA/IElTX0VWRVJZIDogdGFyZ2V0O1xuICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIC8vIGBBcnJheS5wcm90b3R5cGUuZm9yRWFjaGAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5mb3JlYWNoXG4gIGZvckVhY2g6IGNyZWF0ZU1ldGhvZCgwKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5tYXBgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUubWFwXG4gIG1hcDogY3JlYXRlTWV0aG9kKDEpLFxuICAvLyBgQXJyYXkucHJvdG90eXBlLmZpbHRlcmAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5maWx0ZXJcbiAgZmlsdGVyOiBjcmVhdGVNZXRob2QoMiksXG4gIC8vIGBBcnJheS5wcm90b3R5cGUuc29tZWAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5zb21lXG4gIHNvbWU6IGNyZWF0ZU1ldGhvZCgzKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5ldmVyeWAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5ldmVyeVxuICBldmVyeTogY3JlYXRlTWV0aG9kKDQpLFxuICAvLyBgQXJyYXkucHJvdG90eXBlLmZpbmRgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUuZmluZFxuICBmaW5kOiBjcmVhdGVNZXRob2QoNSksXG4gIC8vIGBBcnJheS5wcm90b3R5cGUuZmluZEluZGV4YCBtZXRob2RcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXkucHJvdG90eXBlLmZpbmRJbmRleFxuICBmaW5kSW5kZXg6IGNyZWF0ZU1ldGhvZCg2KVxufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG52YXIgc2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXNldC1wcm90b3R5cGUtb2YnKTtcblxuLy8gbWFrZXMgc3ViY2xhc3Npbmcgd29yayBjb3JyZWN0IGZvciB3cmFwcGVkIGJ1aWx0LWluc1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoJHRoaXMsIGR1bW15LCBXcmFwcGVyKSB7XG4gIHZhciBOZXdUYXJnZXQsIE5ld1RhcmdldFByb3RvdHlwZTtcbiAgaWYgKFxuICAgIC8vIGl0IGNhbiB3b3JrIG9ubHkgd2l0aCBuYXRpdmUgYHNldFByb3RvdHlwZU9mYFxuICAgIHNldFByb3RvdHlwZU9mICYmXG4gICAgLy8gd2UgaGF2ZW4ndCBjb21wbGV0ZWx5IGNvcnJlY3QgcHJlLUVTNiB3YXkgZm9yIGdldHRpbmcgYG5ldy50YXJnZXRgLCBzbyB1c2UgdGhpc1xuICAgIHR5cGVvZiAoTmV3VGFyZ2V0ID0gZHVtbXkuY29uc3RydWN0b3IpID09ICdmdW5jdGlvbicgJiZcbiAgICBOZXdUYXJnZXQgIT09IFdyYXBwZXIgJiZcbiAgICBpc09iamVjdChOZXdUYXJnZXRQcm90b3R5cGUgPSBOZXdUYXJnZXQucHJvdG90eXBlKSAmJlxuICAgIE5ld1RhcmdldFByb3RvdHlwZSAhPT0gV3JhcHBlci5wcm90b3R5cGVcbiAgKSBzZXRQcm90b3R5cGVPZigkdGhpcywgTmV3VGFyZ2V0UHJvdG90eXBlKTtcbiAgcmV0dXJuICR0aGlzO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9ycy1yZXF1aXJlLXdyYXBwZXJzJyk7XG52YXIgQXJyYXlCdWZmZXJWaWV3Q29yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJyk7XG52YXIgQXJyYXlCdWZmZXJNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyJyk7XG52YXIgYW5JbnN0YW5jZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1pbnN0YW5jZScpO1xudmFyIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWluZGV4Jyk7XG52YXIgdG9PZmZzZXQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2Zmc2V0Jyk7XG52YXIgdG9QcmltaXRpdmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tcHJpbWl0aXZlJyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZicpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGNyZWF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtY3JlYXRlJyk7XG52YXIgc2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXNldC1wcm90b3R5cGUtb2YnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eU5hbWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LW5hbWVzJykuZjtcbnZhciB0eXBlZEFycmF5RnJvbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tJyk7XG52YXIgZm9yRWFjaCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1pdGVyYXRpb24nKS5mb3JFYWNoO1xudmFyIHNldFNwZWNpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2V0LXNwZWNpZXMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LWRlc2NyaXB0b3InKTtcbnZhciBJbnRlcm5hbFN0YXRlTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlJyk7XG52YXIgaW5oZXJpdElmUmVxdWlyZWQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaW5oZXJpdC1pZi1yZXF1aXJlZCcpO1xuXG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0O1xudmFyIHNldEludGVybmFsU3RhdGUgPSBJbnRlcm5hbFN0YXRlTW9kdWxlLnNldDtcbnZhciBuYXRpdmVEZWZpbmVQcm9wZXJ0eSA9IGRlZmluZVByb3BlcnR5TW9kdWxlLmY7XG52YXIgbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yTW9kdWxlLmY7XG52YXIgcm91bmQgPSBNYXRoLnJvdW5kO1xudmFyIFJhbmdlRXJyb3IgPSBnbG9iYWwuUmFuZ2VFcnJvcjtcbnZhciBBcnJheUJ1ZmZlciA9IEFycmF5QnVmZmVyTW9kdWxlLkFycmF5QnVmZmVyO1xudmFyIERhdGFWaWV3ID0gQXJyYXlCdWZmZXJNb2R1bGUuRGF0YVZpZXc7XG52YXIgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IEFycmF5QnVmZmVyVmlld0NvcmUuTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUztcbnZhciBUWVBFRF9BUlJBWV9UQUcgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLlRZUEVEX0FSUkFZX1RBRztcbnZhciBUeXBlZEFycmF5ID0gQXJyYXlCdWZmZXJWaWV3Q29yZS5UeXBlZEFycmF5O1xudmFyIFR5cGVkQXJyYXlQcm90b3R5cGUgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLlR5cGVkQXJyYXlQcm90b3R5cGU7XG52YXIgYVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IEFycmF5QnVmZmVyVmlld0NvcmUuYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcjtcbnZhciBpc1R5cGVkQXJyYXkgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLmlzVHlwZWRBcnJheTtcbnZhciBCWVRFU19QRVJfRUxFTUVOVCA9ICdCWVRFU19QRVJfRUxFTUVOVCc7XG52YXIgV1JPTkdfTEVOR1RIID0gJ1dyb25nIGxlbmd0aCc7XG5cbnZhciBmcm9tTGlzdCA9IGZ1bmN0aW9uIChDLCBsaXN0KSB7XG4gIHZhciBpbmRleCA9IDA7XG4gIHZhciBsZW5ndGggPSBsaXN0Lmxlbmd0aDtcbiAgdmFyIHJlc3VsdCA9IG5ldyAoYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcihDKSkobGVuZ3RoKTtcbiAgd2hpbGUgKGxlbmd0aCA+IGluZGV4KSByZXN1bHRbaW5kZXhdID0gbGlzdFtpbmRleCsrXTtcbiAgcmV0dXJuIHJlc3VsdDtcbn07XG5cbnZhciBhZGRHZXR0ZXIgPSBmdW5jdGlvbiAoaXQsIGtleSkge1xuICBuYXRpdmVEZWZpbmVQcm9wZXJ0eShpdCwga2V5LCB7IGdldDogZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpW2tleV07XG4gIH0gfSk7XG59O1xuXG52YXIgaXNBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIChpdCkge1xuICB2YXIga2xhc3M7XG4gIHJldHVybiBpdCBpbnN0YW5jZW9mIEFycmF5QnVmZmVyIHx8IChrbGFzcyA9IGNsYXNzb2YoaXQpKSA9PSAnQXJyYXlCdWZmZXInIHx8IGtsYXNzID09ICdTaGFyZWRBcnJheUJ1ZmZlcic7XG59O1xuXG52YXIgaXNUeXBlZEFycmF5SW5kZXggPSBmdW5jdGlvbiAodGFyZ2V0LCBrZXkpIHtcbiAgcmV0dXJuIGlzVHlwZWRBcnJheSh0YXJnZXQpXG4gICAgJiYgdHlwZW9mIGtleSAhPSAnc3ltYm9sJ1xuICAgICYmIGtleSBpbiB0YXJnZXRcbiAgICAmJiBTdHJpbmcoK2tleSkgPT0gU3RyaW5nKGtleSk7XG59O1xuXG52YXIgd3JhcHBlZEdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IGZ1bmN0aW9uIGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIGtleSkge1xuICByZXR1cm4gaXNUeXBlZEFycmF5SW5kZXgodGFyZ2V0LCBrZXkgPSB0b1ByaW1pdGl2ZShrZXksIHRydWUpKVxuICAgID8gY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yKDIsIHRhcmdldFtrZXldKVxuICAgIDogbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRhcmdldCwga2V5KTtcbn07XG5cbnZhciB3cmFwcGVkRGVmaW5lUHJvcGVydHkgPSBmdW5jdGlvbiBkZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIGtleSwgZGVzY3JpcHRvcikge1xuICBpZiAoaXNUeXBlZEFycmF5SW5kZXgodGFyZ2V0LCBrZXkgPSB0b1ByaW1pdGl2ZShrZXksIHRydWUpKVxuICAgICYmIGlzT2JqZWN0KGRlc2NyaXB0b3IpXG4gICAgJiYgaGFzKGRlc2NyaXB0b3IsICd2YWx1ZScpXG4gICAgJiYgIWhhcyhkZXNjcmlwdG9yLCAnZ2V0JylcbiAgICAmJiAhaGFzKGRlc2NyaXB0b3IsICdzZXQnKVxuICAgIC8vIFRPRE86IGFkZCB2YWxpZGF0aW9uIGRlc2NyaXB0b3Igdy9vIGNhbGxpbmcgYWNjZXNzb3JzXG4gICAgJiYgIWRlc2NyaXB0b3IuY29uZmlndXJhYmxlXG4gICAgJiYgKCFoYXMoZGVzY3JpcHRvciwgJ3dyaXRhYmxlJykgfHwgZGVzY3JpcHRvci53cml0YWJsZSlcbiAgICAmJiAoIWhhcyhkZXNjcmlwdG9yLCAnZW51bWVyYWJsZScpIHx8IGRlc2NyaXB0b3IuZW51bWVyYWJsZSlcbiAgKSB7XG4gICAgdGFyZ2V0W2tleV0gPSBkZXNjcmlwdG9yLnZhbHVlO1xuICAgIHJldHVybiB0YXJnZXQ7XG4gIH0gcmV0dXJuIG5hdGl2ZURlZmluZVByb3BlcnR5KHRhcmdldCwga2V5LCBkZXNjcmlwdG9yKTtcbn07XG5cbmlmIChERVNDUklQVE9SUykge1xuICBpZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIHtcbiAgICBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUuZiA9IHdyYXBwZWRHZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG4gICAgZGVmaW5lUHJvcGVydHlNb2R1bGUuZiA9IHdyYXBwZWREZWZpbmVQcm9wZXJ0eTtcbiAgICBhZGRHZXR0ZXIoVHlwZWRBcnJheVByb3RvdHlwZSwgJ2J1ZmZlcicpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnYnl0ZU9mZnNldCcpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnYnl0ZUxlbmd0aCcpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnbGVuZ3RoJyk7XG4gIH1cblxuICAkKHsgdGFyZ2V0OiAnT2JqZWN0Jywgc3RhdDogdHJ1ZSwgZm9yY2VkOiAhTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyB9LCB7XG4gICAgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yOiB3cmFwcGVkR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yLFxuICAgIGRlZmluZVByb3BlcnR5OiB3cmFwcGVkRGVmaW5lUHJvcGVydHlcbiAgfSk7XG5cbiAgbW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoVFlQRSwgd3JhcHBlciwgQ0xBTVBFRCkge1xuICAgIHZhciBCWVRFUyA9IFRZUEUubWF0Y2goL1xcZCskLylbMF0gLyA4O1xuICAgIHZhciBDT05TVFJVQ1RPUl9OQU1FID0gVFlQRSArIChDTEFNUEVEID8gJ0NsYW1wZWQnIDogJycpICsgJ0FycmF5JztcbiAgICB2YXIgR0VUVEVSID0gJ2dldCcgKyBUWVBFO1xuICAgIHZhciBTRVRURVIgPSAnc2V0JyArIFRZUEU7XG4gICAgdmFyIE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IGdsb2JhbFtDT05TVFJVQ1RPUl9OQU1FXTtcbiAgICB2YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yO1xuICAgIHZhciBUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUgPSBUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgVHlwZWRBcnJheUNvbnN0cnVjdG9yLnByb3RvdHlwZTtcbiAgICB2YXIgZXhwb3J0ZWQgPSB7fTtcblxuICAgIHZhciBnZXR0ZXIgPSBmdW5jdGlvbiAodGhhdCwgaW5kZXgpIHtcbiAgICAgIHZhciBkYXRhID0gZ2V0SW50ZXJuYWxTdGF0ZSh0aGF0KTtcbiAgICAgIHJldHVybiBkYXRhLnZpZXdbR0VUVEVSXShpbmRleCAqIEJZVEVTICsgZGF0YS5ieXRlT2Zmc2V0LCB0cnVlKTtcbiAgICB9O1xuXG4gICAgdmFyIHNldHRlciA9IGZ1bmN0aW9uICh0aGF0LCBpbmRleCwgdmFsdWUpIHtcbiAgICAgIHZhciBkYXRhID0gZ2V0SW50ZXJuYWxTdGF0ZSh0aGF0KTtcbiAgICAgIGlmIChDTEFNUEVEKSB2YWx1ZSA9ICh2YWx1ZSA9IHJvdW5kKHZhbHVlKSkgPCAwID8gMCA6IHZhbHVlID4gMHhGRiA/IDB4RkYgOiB2YWx1ZSAmIDB4RkY7XG4gICAgICBkYXRhLnZpZXdbU0VUVEVSXShpbmRleCAqIEJZVEVTICsgZGF0YS5ieXRlT2Zmc2V0LCB2YWx1ZSwgdHJ1ZSk7XG4gICAgfTtcblxuICAgIHZhciBhZGRFbGVtZW50ID0gZnVuY3Rpb24gKHRoYXQsIGluZGV4KSB7XG4gICAgICBuYXRpdmVEZWZpbmVQcm9wZXJ0eSh0aGF0LCBpbmRleCwge1xuICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2V0dGVyKHRoaXMsIGluZGV4KTtcbiAgICAgICAgfSxcbiAgICAgICAgc2V0OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gc2V0dGVyKHRoaXMsIGluZGV4LCB2YWx1ZSk7XG4gICAgICAgIH0sXG4gICAgICAgIGVudW1lcmFibGU6IHRydWVcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICBpZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIHtcbiAgICAgIFR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHdyYXBwZXIoZnVuY3Rpb24gKHRoYXQsIGRhdGEsIG9mZnNldCwgJGxlbmd0aCkge1xuICAgICAgICBhbkluc3RhbmNlKHRoYXQsIFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgQ09OU1RSVUNUT1JfTkFNRSk7XG4gICAgICAgIHZhciBpbmRleCA9IDA7XG4gICAgICAgIHZhciBieXRlT2Zmc2V0ID0gMDtcbiAgICAgICAgdmFyIGJ1ZmZlciwgYnl0ZUxlbmd0aCwgbGVuZ3RoO1xuICAgICAgICBpZiAoIWlzT2JqZWN0KGRhdGEpKSB7XG4gICAgICAgICAgbGVuZ3RoID0gdG9JbmRleChkYXRhKTtcbiAgICAgICAgICBieXRlTGVuZ3RoID0gbGVuZ3RoICogQllURVM7XG4gICAgICAgICAgYnVmZmVyID0gbmV3IEFycmF5QnVmZmVyKGJ5dGVMZW5ndGgpO1xuICAgICAgICB9IGVsc2UgaWYgKGlzQXJyYXlCdWZmZXIoZGF0YSkpIHtcbiAgICAgICAgICBidWZmZXIgPSBkYXRhO1xuICAgICAgICAgIGJ5dGVPZmZzZXQgPSB0b09mZnNldChvZmZzZXQsIEJZVEVTKTtcbiAgICAgICAgICB2YXIgJGxlbiA9IGRhdGEuYnl0ZUxlbmd0aDtcbiAgICAgICAgICBpZiAoJGxlbmd0aCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoJGxlbiAlIEJZVEVTKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgICAgICAgICBieXRlTGVuZ3RoID0gJGxlbiAtIGJ5dGVPZmZzZXQ7XG4gICAgICAgICAgICBpZiAoYnl0ZUxlbmd0aCA8IDApIHRocm93IFJhbmdlRXJyb3IoV1JPTkdfTEVOR1RIKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYnl0ZUxlbmd0aCA9IHRvTGVuZ3RoKCRsZW5ndGgpICogQllURVM7XG4gICAgICAgICAgICBpZiAoYnl0ZUxlbmd0aCArIGJ5dGVPZmZzZXQgPiAkbGVuKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGxlbmd0aCA9IGJ5dGVMZW5ndGggLyBCWVRFUztcbiAgICAgICAgfSBlbHNlIGlmIChpc1R5cGVkQXJyYXkoZGF0YSkpIHtcbiAgICAgICAgICByZXR1cm4gZnJvbUxpc3QoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBkYXRhKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gdHlwZWRBcnJheUZyb20uY2FsbChUeXBlZEFycmF5Q29uc3RydWN0b3IsIGRhdGEpO1xuICAgICAgICB9XG4gICAgICAgIHNldEludGVybmFsU3RhdGUodGhhdCwge1xuICAgICAgICAgIGJ1ZmZlcjogYnVmZmVyLFxuICAgICAgICAgIGJ5dGVPZmZzZXQ6IGJ5dGVPZmZzZXQsXG4gICAgICAgICAgYnl0ZUxlbmd0aDogYnl0ZUxlbmd0aCxcbiAgICAgICAgICBsZW5ndGg6IGxlbmd0aCxcbiAgICAgICAgICB2aWV3OiBuZXcgRGF0YVZpZXcoYnVmZmVyKVxuICAgICAgICB9KTtcbiAgICAgICAgd2hpbGUgKGluZGV4IDwgbGVuZ3RoKSBhZGRFbGVtZW50KHRoYXQsIGluZGV4KyspO1xuICAgICAgfSk7XG5cbiAgICAgIGlmIChzZXRQcm90b3R5cGVPZikgc2V0UHJvdG90eXBlT2YoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBUeXBlZEFycmF5KTtcbiAgICAgIFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSA9IFR5cGVkQXJyYXlDb25zdHJ1Y3Rvci5wcm90b3R5cGUgPSBjcmVhdGUoVHlwZWRBcnJheVByb3RvdHlwZSk7XG4gICAgfSBlbHNlIGlmIChUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTKSB7XG4gICAgICBUeXBlZEFycmF5Q29uc3RydWN0b3IgPSB3cmFwcGVyKGZ1bmN0aW9uIChkdW1teSwgZGF0YSwgdHlwZWRBcnJheU9mZnNldCwgJGxlbmd0aCkge1xuICAgICAgICBhbkluc3RhbmNlKGR1bW15LCBUeXBlZEFycmF5Q29uc3RydWN0b3IsIENPTlNUUlVDVE9SX05BTUUpO1xuICAgICAgICByZXR1cm4gaW5oZXJpdElmUmVxdWlyZWQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGlmICghaXNPYmplY3QoZGF0YSkpIHJldHVybiBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKHRvSW5kZXgoZGF0YSkpO1xuICAgICAgICAgIGlmIChpc0FycmF5QnVmZmVyKGRhdGEpKSByZXR1cm4gJGxlbmd0aCAhPT0gdW5kZWZpbmVkXG4gICAgICAgICAgICA/IG5ldyBOYXRpdmVUeXBlZEFycmF5Q29uc3RydWN0b3IoZGF0YSwgdG9PZmZzZXQodHlwZWRBcnJheU9mZnNldCwgQllURVMpLCAkbGVuZ3RoKVxuICAgICAgICAgICAgOiB0eXBlZEFycmF5T2Zmc2V0ICE9PSB1bmRlZmluZWRcbiAgICAgICAgICAgICAgPyBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKGRhdGEsIHRvT2Zmc2V0KHR5cGVkQXJyYXlPZmZzZXQsIEJZVEVTKSlcbiAgICAgICAgICAgICAgOiBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKGRhdGEpO1xuICAgICAgICAgIGlmIChpc1R5cGVkQXJyYXkoZGF0YSkpIHJldHVybiBmcm9tTGlzdChUeXBlZEFycmF5Q29uc3RydWN0b3IsIGRhdGEpO1xuICAgICAgICAgIHJldHVybiB0eXBlZEFycmF5RnJvbS5jYWxsKFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgZGF0YSk7XG4gICAgICAgIH0oKSwgZHVtbXksIFR5cGVkQXJyYXlDb25zdHJ1Y3Rvcik7XG4gICAgICB9KTtcblxuICAgICAgaWYgKHNldFByb3RvdHlwZU9mKSBzZXRQcm90b3R5cGVPZihUeXBlZEFycmF5Q29uc3RydWN0b3IsIFR5cGVkQXJyYXkpO1xuICAgICAgZm9yRWFjaChnZXRPd25Qcm9wZXJ0eU5hbWVzKE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciksIGZ1bmN0aW9uIChrZXkpIHtcbiAgICAgICAgaWYgKCEoa2V5IGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcikpIHtcbiAgICAgICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBrZXksIE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcltrZXldKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBUeXBlZEFycmF5Q29uc3RydWN0b3IucHJvdG90eXBlID0gVHlwZWRBcnJheUNvbnN0cnVjdG9yUHJvdG90eXBlO1xuICAgIH1cblxuICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUuY29uc3RydWN0b3IgIT09IFR5cGVkQXJyYXlDb25zdHJ1Y3Rvcikge1xuICAgICAgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSwgJ2NvbnN0cnVjdG9yJywgVHlwZWRBcnJheUNvbnN0cnVjdG9yKTtcbiAgICB9XG5cbiAgICBpZiAoVFlQRURfQVJSQVlfVEFHKSB7XG4gICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yUHJvdG90eXBlLCBUWVBFRF9BUlJBWV9UQUcsIENPTlNUUlVDVE9SX05BTUUpO1xuICAgIH1cblxuICAgIGV4cG9ydGVkW0NPTlNUUlVDVE9SX05BTUVdID0gVHlwZWRBcnJheUNvbnN0cnVjdG9yO1xuXG4gICAgJCh7XG4gICAgICBnbG9iYWw6IHRydWUsIGZvcmNlZDogVHlwZWRBcnJheUNvbnN0cnVjdG9yICE9IE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3Rvciwgc2hhbTogIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1NcbiAgICB9LCBleHBvcnRlZCk7XG5cbiAgICBpZiAoIShCWVRFU19QRVJfRUxFTUVOVCBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3IpKSB7XG4gICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBCWVRFU19QRVJfRUxFTUVOVCwgQllURVMpO1xuICAgIH1cblxuICAgIGlmICghKEJZVEVTX1BFUl9FTEVNRU5UIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSkpIHtcbiAgICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUsIEJZVEVTX1BFUl9FTEVNRU5ULCBCWVRFUyk7XG4gICAgfVxuXG4gICAgc2V0U3BlY2llcyhDT05TVFJVQ1RPUl9OQU1FKTtcbiAgfTtcbn0gZWxzZSBtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uICgpIHsgLyogZW1wdHkgKi8gfTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBGbG9hdDMyQXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignRmxvYXQzMicsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBGbG9hdDMyQXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgInZhciBjcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdHlwZWQtYXJyYXktY29uc3RydWN0b3InKTtcblxuLy8gYEZsb2F0NjRBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdGbG9hdDY0JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIEZsb2F0NjRBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgSW50OEFycmF5YCBjb25zdHJ1Y3RvclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdHlwZWRhcnJheS1vYmplY3RzXG5jcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IoJ0ludDgnLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gSW50OEFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBJbnQxNkFycmF5YCBjb25zdHJ1Y3RvclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdHlwZWRhcnJheS1vYmplY3RzXG5jcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IoJ0ludDE2JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIEludDE2QXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgInZhciBjcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdHlwZWQtYXJyYXktY29uc3RydWN0b3InKTtcblxuLy8gYEludDMyQXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignSW50MzInLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gSW50MzJBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgVWludDhBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50OCcsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBVaW50OEFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBVaW50OENsYW1wZWRBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50OCcsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBVaW50OENsYW1wZWRBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSwgdHJ1ZSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgVWludDE2QXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignVWludDE2JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIFVpbnQxNkFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBVaW50MzJBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50MzInLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gVWludDMyQXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9ycy1yZXF1aXJlLXdyYXBwZXJzJyk7XG52YXIgZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJykuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZDtcbnZhciB0eXBlZEFycmF5RnJvbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tJyk7XG5cbi8vIGAlVHlwZWRBcnJheSUuZnJvbWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy0ldHlwZWRhcnJheSUuZnJvbVxuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCgnZnJvbScsIHR5cGVkQXJyYXlGcm9tLCBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTKTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgQXJyYXlCdWZmZXJWaWV3Q29yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJyk7XG52YXIgVFlQRURfQVJSQVlTX0NPTlNUUlVDVE9SU19SRVFVSVJFU19XUkFQUEVSUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcnMtcmVxdWlyZS13cmFwcGVycycpO1xuXG52YXIgYVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IEFycmF5QnVmZmVyVmlld0NvcmUuYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcjtcbnZhciBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kID0gQXJyYXlCdWZmZXJWaWV3Q29yZS5leHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kO1xuXG4vLyBgJVR5cGVkQXJyYXklLm9mYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLSV0eXBlZGFycmF5JS5vZlxuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCgnb2YnLCBmdW5jdGlvbiBvZigvKiAuLi5pdGVtcyAqLykge1xuICB2YXIgaW5kZXggPSAwO1xuICB2YXIgbGVuZ3RoID0gYXJndW1lbnRzLmxlbmd0aDtcbiAgdmFyIHJlc3VsdCA9IG5ldyAoYVR5cGVkQXJyYXlDb25zdHJ1Y3Rvcih0aGlzKSkobGVuZ3RoKTtcbiAgd2hpbGUgKGxlbmd0aCA+IGluZGV4KSByZXN1bHRbaW5kZXhdID0gYXJndW1lbnRzW2luZGV4KytdO1xuICByZXR1cm4gcmVzdWx0O1xufSwgVFlQRURfQVJSQVlTX0NPTlNUUlVDVE9SU19SRVFVSVJFU19XUkFQUEVSUyk7XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0IEZvcmJlcyBMaW5kZXNheVxuXG5QZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG5vZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG5pbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG50byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG5jb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbmZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cblRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluXG5hbGwgY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG5GSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbkFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbkxJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG5PVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOXG5USEUgU09GVFdBUkUuXG4gKi9cbid1c2Ugc3RyaWN0JztcblxuZnVuY3Rpb24gbm9vcCgpIHt9XG5cbi8vIFN0YXRlczpcbi8vXG4vLyAwIC0gcGVuZGluZ1xuLy8gMSAtIGZ1bGZpbGxlZCB3aXRoIF92YWx1ZVxuLy8gMiAtIHJlamVjdGVkIHdpdGggX3ZhbHVlXG4vLyAzIC0gYWRvcHRlZCB0aGUgc3RhdGUgb2YgYW5vdGhlciBwcm9taXNlLCBfdmFsdWVcbi8vXG4vLyBvbmNlIHRoZSBzdGF0ZSBpcyBubyBsb25nZXIgcGVuZGluZyAoMCkgaXQgaXMgaW1tdXRhYmxlXG5cbi8vIEFsbCBgX2AgcHJlZml4ZWQgcHJvcGVydGllcyB3aWxsIGJlIHJlZHVjZWQgdG8gYF97cmFuZG9tIG51bWJlcn1gXG4vLyBhdCBidWlsZCB0aW1lIHRvIG9iZnVzY2F0ZSB0aGVtIGFuZCBkaXNjb3VyYWdlIHRoZWlyIHVzZS5cbi8vIFdlIGRvbid0IHVzZSBzeW1ib2xzIG9yIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB0byBmdWxseSBoaWRlIHRoZW1cbi8vIGJlY2F1c2UgdGhlIHBlcmZvcm1hbmNlIGlzbid0IGdvb2QgZW5vdWdoLlxuXG4vLyB0byBhdm9pZCB1c2luZyB0cnkvY2F0Y2ggaW5zaWRlIGNyaXRpY2FsIGZ1bmN0aW9ucywgd2Vcbi8vIGV4dHJhY3QgdGhlbSB0byBoZXJlLlxudmFyIExBU1RfRVJST1IgPSBudWxsO1xudmFyIElTX0VSUk9SID0ge307XG5mdW5jdGlvbiBnZXRUaGVuKG9iaikge1xuICB0cnkge1xuICAgIHJldHVybiBvYmoudGhlbjtcbiAgfSBjYXRjaCAoZXgpIHtcbiAgICBMQVNUX0VSUk9SID0gZXg7XG4gICAgcmV0dXJuIElTX0VSUk9SO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRyeUNhbGxPbmUoZm4sIGEpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZm4oYSk7XG4gIH0gY2F0Y2ggKGV4KSB7XG4gICAgTEFTVF9FUlJPUiA9IGV4O1xuICAgIHJldHVybiBJU19FUlJPUjtcbiAgfVxufVxuZnVuY3Rpb24gdHJ5Q2FsbFR3byhmbiwgYSwgYikge1xuICB0cnkge1xuICAgIGZuKGEsIGIpO1xuICB9IGNhdGNoIChleCkge1xuICAgIExBU1RfRVJST1IgPSBleDtcbiAgICByZXR1cm4gSVNfRVJST1I7XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJpbVN0YWNrKHN0YWNrKSB7XG4gICAgaWYgKCFzdGFjaykge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuICAgIGNvbnN0IGluZGV4ID0gc3RhY2suaW5kZXhPZignXFxuJyk7XG4gICAgaWYgKGluZGV4ID09PSAtMSkge1xuICAgICAgICByZXR1cm4gc3RhY2s7XG4gICAgfVxuICAgIC8vIHJlbW92ZSBcImF0IFByb21pc2UyXCIgc3RhY2suXG4gICAgcmV0dXJuIHN0YWNrLnN1YnN0cmluZyhpbmRleCArIDEpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IChvcHQpID0+IHtcbiAgdmFyIG5leHRUaWNrID0gb3B0Lm5leHRUaWNrO1xuICBmdW5jdGlvbiBQcm9taXNlKGZuKSB7XG4gICAgLy8gS2VlcCBfX2NyZWF0ZVN0YWNrIG5vbi1lbnVtZXJhYmxlIHNvIGl0IGlzIHNraXBwZWQgd2hlbiB0aGUgcHJvbWlzZVxuICAgIC8vIG9iamVjdCBpcyBpdGVyYXRlZCAoZm9yLi4uaW4gLyBPYmplY3Qua2V5cyAvIHNwcmVhZCkuIEl0IGlzIG9ubHkgdXNlZFxuICAgIC8vIGludGVybmFsbHkgYnkgcmVqZWN0aW9uLXRyYWNraW5nIHRvIGF0dGFjaCBhIGNyZWF0aW9uIHN0YWNrLlxuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh0aGlzLCAnX19jcmVhdGVTdGFjaycsIHtcbiAgICAgIHZhbHVlOiB0cmltU3RhY2sobmV3IEVycm9yKCdQcm9taXNlIGNyZWF0aW9uIHN0YWNrJykuc3RhY2spLFxuICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICB3cml0YWJsZTogdHJ1ZSxcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICB9KTtcbiAgICBpZiAodHlwZW9mIHRoaXMgIT09ICdvYmplY3QnKSB7XG4gICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdQcm9taXNlcyBtdXN0IGJlIGNvbnN0cnVjdGVkIHZpYSBuZXcnKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb21pc2UgY29uc3RydWN0b3IncyBhcmd1bWVudCBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICB9XG4gICAgdGhpcy5fZGVmZXJyZWRTdGF0ZSA9IDA7XG4gICAgdGhpcy5fc3RhdGUgPSAwO1xuICAgIHRoaXMuX3ZhbHVlID0gbnVsbDtcbiAgICB0aGlzLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIGlmIChmbiA9PT0gbm9vcCkgcmV0dXJuO1xuICAgIGRvUmVzb2x2ZShmbiwgdGhpcyk7XG4gIH1cbiAgUHJvbWlzZS5fb25IYW5kbGUgPSBudWxsO1xuICBQcm9taXNlLl9vblJlamVjdCA9IG51bGw7XG4gIFByb21pc2UuX25vb3AgPSBub29wO1xuXG4gIFByb21pc2UucHJvdG90eXBlLnRoZW4gPSBmdW5jdGlvbihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgIGlmICh0aGlzLmNvbnN0cnVjdG9yICE9PSBQcm9taXNlKSB7XG4gICAgICByZXR1cm4gc2FmZVRoZW4odGhpcywgb25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQpO1xuICAgIH1cbiAgICB2YXIgcmVzID0gbmV3IFByb21pc2Uobm9vcCk7XG4gICAgaGFuZGxlKHRoaXMsIG5ldyBIYW5kbGVyKG9uRnVsZmlsbGVkLCBvblJlamVjdGVkLCByZXMpKTtcbiAgICByZXR1cm4gcmVzO1xuICB9O1xuXG4gIGZ1bmN0aW9uIHNhZmVUaGVuKHNlbGYsIG9uRnVsZmlsbGVkLCBvblJlamVjdGVkKSB7XG4gICAgcmV0dXJuIG5ldyBzZWxmLmNvbnN0cnVjdG9yKGZ1bmN0aW9uKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgdmFyIHJlcyA9IG5ldyBQcm9taXNlKG5vb3ApO1xuICAgICAgcmVzLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTtcbiAgICAgIGhhbmRsZShzZWxmLCBuZXcgSGFuZGxlcihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCwgcmVzKSk7XG4gICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gaGFuZGxlKHNlbGYsIGRlZmVycmVkKSB7XG4gICAgd2hpbGUgKHNlbGYuX3N0YXRlID09PSAzKSB7XG4gICAgICBzZWxmID0gc2VsZi5fdmFsdWU7XG4gICAgfVxuICAgIGlmIChQcm9taXNlLl9vbkhhbmRsZSkge1xuICAgICAgUHJvbWlzZS5fb25IYW5kbGUoc2VsZik7XG4gICAgfVxuICAgIGlmIChzZWxmLl9zdGF0ZSA9PT0gMCkge1xuICAgICAgaWYgKHNlbGYuX2RlZmVycmVkU3RhdGUgPT09IDApIHtcbiAgICAgICAgc2VsZi5fZGVmZXJyZWRTdGF0ZSA9IDE7XG4gICAgICAgIHNlbGYuX2RlZmVycmVkcyA9IGRlZmVycmVkO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMSkge1xuICAgICAgICBzZWxmLl9kZWZlcnJlZFN0YXRlID0gMjtcbiAgICAgICAgc2VsZi5fZGVmZXJyZWRzID0gW3NlbGYuX2RlZmVycmVkcywgZGVmZXJyZWRdO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBzZWxmLl9kZWZlcnJlZHMucHVzaChkZWZlcnJlZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGhhbmRsZVJlc29sdmVkKHNlbGYsIGRlZmVycmVkKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGhhbmRsZVJlc29sdmVkKHNlbGYsIGRlZmVycmVkKSB7XG4gICAgbmV4dFRpY2soZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgY2IgPSBzZWxmLl9zdGF0ZSA9PT0gMSA/IGRlZmVycmVkLm9uRnVsZmlsbGVkIDogZGVmZXJyZWQub25SZWplY3RlZDtcbiAgICAgIGlmIChjYiA9PT0gbnVsbCkge1xuICAgICAgICBpZiAoc2VsZi5fc3RhdGUgPT09IDEpIHtcbiAgICAgICAgICByZXNvbHZlKGRlZmVycmVkLnByb21pc2UsIHNlbGYuX3ZhbHVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZWplY3QoZGVmZXJyZWQucHJvbWlzZSwgc2VsZi5fdmFsdWUpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHZhciByZXQgPSB0cnlDYWxsT25lKGNiLCBzZWxmLl92YWx1ZSk7XG4gICAgICBpZiAocmV0ID09PSBJU19FUlJPUikge1xuICAgICAgICByZWplY3QoZGVmZXJyZWQucHJvbWlzZSwgTEFTVF9FUlJPUik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXNvbHZlKGRlZmVycmVkLnByb21pc2UsIHJldCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gcmVzb2x2ZShzZWxmLCBuZXdWYWx1ZSkge1xuICAgIC8vIFByb21pc2UgUmVzb2x1dGlvbiBQcm9jZWR1cmU6IGh0dHBzOi8vZ2l0aHViLmNvbS9wcm9taXNlcy1hcGx1cy9wcm9taXNlcy1zcGVjI3RoZS1wcm9taXNlLXJlc29sdXRpb24tcHJvY2VkdXJlXG4gICAgaWYgKG5ld1ZhbHVlID09PSBzZWxmKSB7XG4gICAgICByZXR1cm4gcmVqZWN0KHNlbGYsIG5ldyBUeXBlRXJyb3IoJ0EgcHJvbWlzZSBjYW5ub3QgYmUgcmVzb2x2ZWQgd2l0aCBpdHNlbGYuJykpO1xuICAgIH1cbiAgICBpZiAobmV3VmFsdWUgJiYgKHR5cGVvZiBuZXdWYWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIG5ld1ZhbHVlID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgdmFyIHRoZW4gPSBnZXRUaGVuKG5ld1ZhbHVlKTtcbiAgICAgIGlmICh0aGVuID09PSBJU19FUlJPUikge1xuICAgICAgICByZXR1cm4gcmVqZWN0KHNlbGYsIExBU1RfRVJST1IpO1xuICAgICAgfVxuICAgICAgaWYgKHRoZW4gPT09IHNlbGYudGhlbiAmJiBuZXdWYWx1ZSBpbnN0YW5jZW9mIFByb21pc2UpIHtcbiAgICAgICAgc2VsZi5fc3RhdGUgPSAzO1xuICAgICAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgICAgICBmaW5hbGUoc2VsZik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoZW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZG9SZXNvbHZlKHRoZW4uYmluZChuZXdWYWx1ZSksIHNlbGYpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIHNlbGYuX3N0YXRlID0gMTtcbiAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgIGZpbmFsZShzZWxmKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHJlamVjdChzZWxmLCBuZXdWYWx1ZSkge1xuICAgIHNlbGYuX3N0YXRlID0gMjtcbiAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgIGlmIChQcm9taXNlLl9vblJlamVjdCkge1xuICAgICAgUHJvbWlzZS5fb25SZWplY3Qoc2VsZiwgbmV3VmFsdWUpO1xuICAgIH1cbiAgICBmaW5hbGUoc2VsZik7XG4gIH1cbiAgZnVuY3Rpb24gZmluYWxlKHNlbGYpIHtcbiAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMSkge1xuICAgICAgaGFuZGxlKHNlbGYsIHNlbGYuX2RlZmVycmVkcyk7XG4gICAgICBzZWxmLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIH1cbiAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMikge1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzZWxmLl9kZWZlcnJlZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaGFuZGxlKHNlbGYsIHNlbGYuX2RlZmVycmVkc1tpXSk7XG4gICAgICB9XG4gICAgICBzZWxmLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIEhhbmRsZXIob25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQsIHByb21pc2UpIHtcbiAgICB0aGlzLm9uRnVsZmlsbGVkID0gdHlwZW9mIG9uRnVsZmlsbGVkID09PSAnZnVuY3Rpb24nID8gb25GdWxmaWxsZWQgOiBudWxsO1xuICAgIHRoaXMub25SZWplY3RlZCA9IHR5cGVvZiBvblJlamVjdGVkID09PSAnZnVuY3Rpb24nID8gb25SZWplY3RlZCA6IG51bGw7XG4gICAgdGhpcy5wcm9taXNlID0gcHJvbWlzZTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUYWtlIGEgcG90ZW50aWFsbHkgbWlzYmVoYXZpbmcgcmVzb2x2ZXIgZnVuY3Rpb24gYW5kIG1ha2Ugc3VyZVxuICAgKiBvbkZ1bGZpbGxlZCBhbmQgb25SZWplY3RlZCBhcmUgb25seSBjYWxsZWQgb25jZS5cbiAgICpcbiAgICogTWFrZXMgbm8gZ3VhcmFudGVlcyBhYm91dCBhc3luY2hyb255LlxuICAgKi9cbiAgZnVuY3Rpb24gZG9SZXNvbHZlKGZuLCBwcm9taXNlKSB7XG4gICAgdmFyIGRvbmUgPSBmYWxzZTtcbiAgICB2YXIgcmVzID0gdHJ5Q2FsbFR3byhcbiAgICAgIGZuLFxuICAgICAgZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgaWYgKGRvbmUpIHJldHVybjtcbiAgICAgICAgZG9uZSA9IHRydWU7XG4gICAgICAgIHJlc29sdmUocHJvbWlzZSwgdmFsdWUpO1xuICAgICAgfSxcbiAgICAgIGZ1bmN0aW9uKHJlYXNvbikge1xuICAgICAgICBpZiAoZG9uZSkgcmV0dXJuO1xuICAgICAgICBkb25lID0gdHJ1ZTtcbiAgICAgICAgcmVqZWN0KHByb21pc2UsIHJlYXNvbik7XG4gICAgICB9XG4gICAgKTtcbiAgICBpZiAoIWRvbmUgJiYgcmVzID09PSBJU19FUlJPUikge1xuICAgICAgZG9uZSA9IHRydWU7XG4gICAgICByZWplY3QocHJvbWlzZSwgTEFTVF9FUlJPUik7XG4gICAgfVxuICB9XG4gIHJldHVybiBQcm9taXNlO1xufTtcbiIsICIvKipcbiAqIEBsaWNlbnNlXG5Db3B5cmlnaHQgKGMpIDIwMTQgRm9yYmVzIExpbmRlc2F5XG5cblBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbm9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbmluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbnRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbmNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW5cbmFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG5USEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG5JTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbkZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbk9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU5cblRIRSBTT0ZUV0FSRS5cbiAqL1xuJ3VzZSBzdHJpY3QnO1xuXG4vL1RoaXMgZmlsZSBjb250YWlucyB0aGUgRVM2IGV4dGVuc2lvbnMgdG8gdGhlIGNvcmUgUHJvbWlzZXMvQSsgQVBJXG5cbm1vZHVsZS5leHBvcnRzID0gUHJvbWlzZSA9PiB7XG4gIC8qIFN0YXRpYyBGdW5jdGlvbnMgKi9cblxuICB2YXIgVFJVRSA9IHZhbHVlUHJvbWlzZSh0cnVlKTtcbiAgdmFyIEZBTFNFID0gdmFsdWVQcm9taXNlKGZhbHNlKTtcbiAgdmFyIE5VTEwgPSB2YWx1ZVByb21pc2UobnVsbCk7XG4gIHZhciBVTkRFRklORUQgPSB2YWx1ZVByb21pc2UodW5kZWZpbmVkKTtcbiAgdmFyIFpFUk8gPSB2YWx1ZVByb21pc2UoMCk7XG4gIHZhciBFTVBUWVNUUklORyA9IHZhbHVlUHJvbWlzZSgnJyk7XG5cbiAgZnVuY3Rpb24gdmFsdWVQcm9taXNlKHZhbHVlKSB7XG4gICAgdmFyIHAgPSBuZXcgUHJvbWlzZShQcm9taXNlLl9ub29wKTtcbiAgICBwLl9zdGF0ZSA9IDE7XG4gICAgcC5fdmFsdWUgPSB2YWx1ZTtcbiAgICByZXR1cm4gcDtcbiAgfVxuICBQcm9taXNlLnJlc29sdmUgPSBmdW5jdGlvbih2YWx1ZSkge1xuICAgIGlmICh2YWx1ZSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiB2YWx1ZTtcblxuICAgIGlmICh2YWx1ZSA9PT0gbnVsbCkgcmV0dXJuIE5VTEw7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHJldHVybiBVTkRFRklORUQ7XG4gICAgaWYgKHZhbHVlID09PSB0cnVlKSByZXR1cm4gVFJVRTtcbiAgICBpZiAodmFsdWUgPT09IGZhbHNlKSByZXR1cm4gRkFMU0U7XG4gICAgaWYgKHZhbHVlID09PSAwKSByZXR1cm4gWkVSTztcbiAgICBpZiAodmFsdWUgPT09ICcnKSByZXR1cm4gRU1QVFlTVFJJTkc7XG5cbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyB8fCB0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHZhciB0aGVuID0gdmFsdWUudGhlbjtcbiAgICAgICAgaWYgKHR5cGVvZiB0aGVuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHRoZW4uYmluZCh2YWx1ZSkpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChleCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgcmVqZWN0KGV4KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZVByb21pc2UodmFsdWUpO1xuICB9O1xuXG4gIHZhciBpdGVyYWJsZVRvQXJyYXkgPSBmdW5jdGlvbihpdGVyYWJsZSkge1xuICAgIGlmICh0eXBlb2YgQXJyYXkuZnJvbSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgLy8gRVMyMDE1KywgaXRlcmFibGVzIGV4aXN0XG4gICAgICBpdGVyYWJsZVRvQXJyYXkgPSBBcnJheS5mcm9tO1xuICAgICAgcmV0dXJuIEFycmF5LmZyb20oaXRlcmFibGUpO1xuICAgIH1cblxuICAgIC8vIEVTNSwgb25seSBhcnJheXMgYW5kIGFycmF5LWxpa2VzIGV4aXN0XG4gICAgaXRlcmFibGVUb0FycmF5ID0gZnVuY3Rpb24oeCkge1xuICAgICAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKHgpO1xuICAgIH07XG4gICAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGl0ZXJhYmxlKTtcbiAgfTtcblxuICBQcm9taXNlLmFsbCA9IGZ1bmN0aW9uKGFycikge1xuICAgIHZhciBhcmdzID0gaXRlcmFibGVUb0FycmF5KGFycik7XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHJldHVybiByZXNvbHZlKFtdKTtcbiAgICAgIHZhciByZW1haW5pbmcgPSBhcmdzLmxlbmd0aDtcbiAgICAgIGZ1bmN0aW9uIHJlcyhpLCB2YWwpIHtcbiAgICAgICAgaWYgKHZhbCAmJiAodHlwZW9mIHZhbCA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbCA9PT0gJ2Z1bmN0aW9uJykpIHtcbiAgICAgICAgICBpZiAodmFsIGluc3RhbmNlb2YgUHJvbWlzZSAmJiB2YWwudGhlbiA9PT0gUHJvbWlzZS5wcm90b3R5cGUudGhlbikge1xuICAgICAgICAgICAgd2hpbGUgKHZhbC5fc3RhdGUgPT09IDMpIHtcbiAgICAgICAgICAgICAgdmFsID0gdmFsLl92YWx1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh2YWwuX3N0YXRlID09PSAxKSByZXR1cm4gcmVzKGksIHZhbC5fdmFsdWUpO1xuICAgICAgICAgICAgaWYgKHZhbC5fc3RhdGUgPT09IDIpIHJlamVjdCh2YWwuX3ZhbHVlKTtcbiAgICAgICAgICAgIHZhbC50aGVuKGZ1bmN0aW9uKHZhbCkge1xuICAgICAgICAgICAgICByZXMoaSwgdmFsKTtcbiAgICAgICAgICAgIH0sIHJlamVjdCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZhciB0aGVuID0gdmFsLnRoZW47XG4gICAgICAgICAgICBpZiAodHlwZW9mIHRoZW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgdmFyIHAgPSBuZXcgUHJvbWlzZSh0aGVuLmJpbmQodmFsKSk7XG4gICAgICAgICAgICAgIHAudGhlbihmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgICAgICByZXMoaSwgdmFsKTtcbiAgICAgICAgICAgICAgfSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBhcmdzW2ldID0gdmFsO1xuICAgICAgICBpZiAoLS1yZW1haW5pbmcgPT09IDApIHtcbiAgICAgICAgICByZXNvbHZlKGFyZ3MpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyZ3MubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzKGksIGFyZ3NbaV0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UuYWxsU2V0dGxlZCA9IGZ1bmN0aW9uKGFycikge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlKSB7XG4gICAgICAvLyBDb25zdW1lIHRoZSBpdGVyYWJsZSBpbnNpZGUgdGhlIGV4ZWN1dG9yIHNvIGEgbm9uLWl0ZXJhYmxlIGlucHV0IG9yIGFcbiAgICAgIC8vIHRocm93aW5nIGl0ZXJhdG9yIHN1cmZhY2VzIGFzIGEgcmVqZWN0ZWQgcHJvbWlzZSAobWF0Y2hpbmcgdGhlIHNwZWMpXG4gICAgICAvLyBpbnN0ZWFkIG9mIGVzY2FwaW5nIHN5bmNocm9ub3VzbHkgYXQgdGhlIGNhbGwgc2l0ZS5cbiAgICAgIHZhciBhcmdzID0gaXRlcmFibGVUb0FycmF5KGFycik7XG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHJldHVybiByZXNvbHZlKFtdKTtcbiAgICAgIHZhciByZW1haW5pbmcgPSBhcmdzLmxlbmd0aDtcblxuICAgICAgZnVuY3Rpb24gc2V0dGxlKGksIHN0YXR1cywgdmFsdWVPclJlYXNvbikge1xuICAgICAgICBhcmdzW2ldID1cbiAgICAgICAgICBzdGF0dXMgPT09ICdmdWxmaWxsZWQnXG4gICAgICAgICAgICA/IHsgc3RhdHVzOiBzdGF0dXMsIHZhbHVlOiB2YWx1ZU9yUmVhc29uIH1cbiAgICAgICAgICAgIDogeyBzdGF0dXM6IHN0YXR1cywgcmVhc29uOiB2YWx1ZU9yUmVhc29uIH07XG4gICAgICAgIGlmICgtLXJlbWFpbmluZyA9PT0gMCkge1xuICAgICAgICAgIHJlc29sdmUoYXJncyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZnVuY3Rpb24gcmVzKGksIHZhbHVlKSB7XG4gICAgICAgIFByb21pc2UucmVzb2x2ZSh2YWx1ZSkudGhlbihcbiAgICAgICAgICBmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgIHNldHRsZShpLCAnZnVsZmlsbGVkJywgdmFsKTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIGZ1bmN0aW9uKHJlYXNvbikge1xuICAgICAgICAgICAgc2V0dGxlKGksICdyZWplY3RlZCcsIHJlYXNvbik7XG4gICAgICAgICAgfVxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyZ3MubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzKGksIGFyZ3NbaV0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UucmVqZWN0ID0gZnVuY3Rpb24odmFsdWUpIHtcbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICByZWplY3QodmFsdWUpO1xuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UucmFjZSA9IGZ1bmN0aW9uKHZhbHVlcykge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIGl0ZXJhYmxlVG9BcnJheSh2YWx1ZXMpLmZvckVhY2goZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgUHJvbWlzZS5yZXNvbHZlKHZhbHVlKS50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfTtcblxuICAvKiBQcm90b3R5cGUgTWV0aG9kcyAqL1xuXG4gIFByb21pc2UucHJvdG90eXBlWydjYXRjaCddID0gZnVuY3Rpb24ob25SZWplY3RlZCkge1xuICAgIHJldHVybiB0aGlzLnRoZW4obnVsbCwgb25SZWplY3RlZCk7XG4gIH07XG4gIFByb21pc2UucHJvdG90eXBlLmRvbmUgPSBmdW5jdGlvbihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgIHZhciBzZWxmID0gYXJndW1lbnRzLmxlbmd0aCA/IHRoaXMudGhlbi5hcHBseSh0aGlzLCBhcmd1bWVudHMpIDogdGhpcztcbiAgICBzZWxmLnRoZW4obnVsbCwgZnVuY3Rpb24oZXJyKSB7XG4gICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICB0aHJvdyBlcnI7XG4gICAgICB9LCAwKTtcbiAgICB9KTtcbiAgfTtcbiAgUHJvbWlzZS5wcm90b3R5cGUuZmluYWxseSA9IGZ1bmN0aW9uKGYpIHtcbiAgICByZXR1cm4gdGhpcy50aGVuKFxuICAgICAgZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmKCkpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgICBmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmKCkpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICApO1xuICB9O1xuICByZXR1cm4gUHJvbWlzZTtcbn07XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0IEZvcmJlcyBMaW5kZXNheVxuXG5QZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG5vZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG5pbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG50byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG5jb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbmZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cblRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluXG5hbGwgY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG5GSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbkFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbkxJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG5PVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOXG5USEUgU09GVFdBUkUuXG4gKi9cbid1c2Ugc3RyaWN0JztcblxubW9kdWxlLmV4cG9ydHMgPSAoUHJvbWlzZSwgc2V0VGltZW91dCwgY2xlYXJUaW1lb3V0KSA9PiB7XG4gIHZhciBERUZBVUxUX1dISVRFTElTVCA9IFtSZWZlcmVuY2VFcnJvciwgVHlwZUVycm9yLCBSYW5nZUVycm9yXTtcblxuICB2YXIgZW5hYmxlZCA9IGZhbHNlO1xuXG4gIGZ1bmN0aW9uIGRpc2FibGUoKSB7XG4gICAgZW5hYmxlZCA9IGZhbHNlO1xuICAgIFByb21pc2UuX29uSGFuZGxlID0gbnVsbDtcbiAgICBQcm9taXNlLl9vblJlamVjdCA9IG51bGw7XG4gIH1cblxuICBmdW5jdGlvbiBlbmFibGUob3B0aW9ucykge1xuICAgIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICAgIGlmIChlbmFibGVkKSBkaXNhYmxlKCk7XG4gICAgZW5hYmxlZCA9IHRydWU7XG4gICAgdmFyIGlkID0gMDtcbiAgICB2YXIgZGlzcGxheUlkID0gMDtcbiAgICB2YXIgcmVqZWN0aW9ucyA9IHt9O1xuICAgIFByb21pc2UuX29uSGFuZGxlID0gZnVuY3Rpb24ocHJvbWlzZSkge1xuICAgICAgaWYgKFxuICAgICAgICBwcm9taXNlLl9zdGF0ZSA9PT0gMiAmJiAvLyBJUyBSRUpFQ1RFRFxuICAgICAgICByZWplY3Rpb25zW3Byb21pc2UuX3JlamVjdGlvbklkXVxuICAgICAgKSB7XG4gICAgICAgIGlmIChyZWplY3Rpb25zW3Byb21pc2UuX3JlamVjdGlvbklkXS5sb2dnZWQpIHtcbiAgICAgICAgICBvbkhhbmRsZWQocHJvbWlzZS5fcmVqZWN0aW9uSWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNsZWFyVGltZW91dCAmJiBjbGVhclRpbWVvdXQocmVqZWN0aW9uc1twcm9taXNlLl9yZWplY3Rpb25JZF0udGltZW91dCk7XG4gICAgICAgIH1cbiAgICAgICAgZGVsZXRlIHJlamVjdGlvbnNbcHJvbWlzZS5fcmVqZWN0aW9uSWRdO1xuICAgICAgfVxuICAgIH07XG4gICAgUHJvbWlzZS5fb25SZWplY3QgPSBmdW5jdGlvbihwcm9taXNlLCBlcnIpIHtcbiAgICAgIGlmIChwcm9taXNlLl9kZWZlcnJlZFN0YXRlID09PSAwKSB7XG4gICAgICAgIC8vIG5vdCB5ZXQgaGFuZGxlZFxuICAgICAgICBwcm9taXNlLl9yZWplY3Rpb25JZCA9IGlkKys7XG4gICAgICAgIHJlamVjdGlvbnNbcHJvbWlzZS5fcmVqZWN0aW9uSWRdID0ge1xuICAgICAgICAgIGRpc3BsYXlJZDogbnVsbCxcbiAgICAgICAgICBlcnJvcjogZXJyLFxuICAgICAgICAgIHRpbWVvdXQ6IHNldFRpbWVvdXQoXG4gICAgICAgICAgICBvblVuaGFuZGxlZC5iaW5kKG51bGwsIHByb21pc2UpLCAwKSxcbiAgICAgICAgICBsb2dnZWQ6IGZhbHNlLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgIH07XG4gICAgZnVuY3Rpb24gb25VbmhhbmRsZWQocHJvbWlzZSkge1xuICAgICAgY29uc3QgaWQgPSBwcm9taXNlLl9yZWplY3Rpb25JZDtcbiAgICAgIGlmIChvcHRpb25zLmFsbFJlamVjdGlvbnMgfHwgbWF0Y2hXaGl0ZWxpc3QocmVqZWN0aW9uc1tpZF0uZXJyb3IsIG9wdGlvbnMud2hpdGVsaXN0IHx8IERFRkFVTFRfV0hJVEVMSVNUKSkge1xuICAgICAgICByZWplY3Rpb25zW2lkXS5kaXNwbGF5SWQgPSBkaXNwbGF5SWQrKztcbiAgICAgICAgaWYgKG9wdGlvbnMub25VbmhhbmRsZWQpIHtcbiAgICAgICAgICByZWplY3Rpb25zW2lkXS5sb2dnZWQgPSB0cnVlO1xuICAgICAgICAgIGlmIChyZWplY3Rpb25zW2lkXS5lcnJvciAmJiAhKHJlamVjdGlvbnNbaWRdLmVycm9yIGluc3RhbmNlb2YgRXJyb3IpKSB7XG4gICAgICAgICAgICBjb25zdCBlcnJvciA9IG5ldyBFcnJvcihKU09OLnN0cmluZ2lmeShyZWplY3Rpb25zW2lkXS5lcnJvcikpO1xuICAgICAgICAgICAgZXJyb3Iuc3RhY2sgPSBwcm9taXNlLl9fY3JlYXRlU3RhY2s7XG4gICAgICAgICAgICByZWplY3Rpb25zW2lkXS5lcnJvciA9IGVycm9yO1xuICAgICAgICAgIH1cbiAgICAgICAgICBvcHRpb25zLm9uVW5oYW5kbGVkKHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCwgcmVqZWN0aW9uc1tpZF0uZXJyb3IpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJlamVjdGlvbnNbaWRdLmxvZ2dlZCA9IHRydWU7XG4gICAgICAgICAgbG9nRXJyb3IocmVqZWN0aW9uc1tpZF0uZGlzcGxheUlkLCByZWplY3Rpb25zW2lkXS5lcnJvcik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZnVuY3Rpb24gb25IYW5kbGVkKGlkKSB7XG4gICAgICBpZiAocmVqZWN0aW9uc1tpZF0ubG9nZ2VkKSB7XG4gICAgICAgIGlmIChvcHRpb25zLm9uSGFuZGxlZCkge1xuICAgICAgICAgIG9wdGlvbnMub25IYW5kbGVkKHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCwgcmVqZWN0aW9uc1tpZF0uZXJyb3IpO1xuICAgICAgICB9IGVsc2UgaWYgKCFyZWplY3Rpb25zW2lkXS5vblVuaGFuZGxlZCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignUHJvbWlzZSBSZWplY3Rpb24gSGFuZGxlZCAoaWQ6ICcgKyByZWplY3Rpb25zW2lkXS5kaXNwbGF5SWQgKyAnKTonKTtcbiAgICAgICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICAgICAnICBUaGlzIG1lYW5zIHlvdSBjYW4gaWdub3JlIGFueSBwcmV2aW91cyBtZXNzYWdlcyBvZiB0aGUgZm9ybSBcIlBvc3NpYmxlIFVuaGFuZGxlZCBQcm9taXNlIFJlamVjdGlvblwiIHdpdGggaWQgJyArXG4gICAgICAgICAgICAgIHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCArXG4gICAgICAgICAgICAgICcuJ1xuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFByb21pc2U7XG4gIH1cblxuICBmdW5jdGlvbiBsb2dFcnJvcihpZCwgZXJyb3IpIHtcbiAgICBjb25zb2xlLndhcm4oJ1Bvc3NpYmxlIFVuaGFuZGxlZCBQcm9taXNlIFJlamVjdGlvbiAoaWQ6ICcgKyBpZCArICcpOicpO1xuICAgIHZhciBlcnJTdHIgPSAoZXJyb3IgJiYgKGVycm9yLnN0YWNrIHx8IGVycm9yKSkgKyAnJztcbiAgICBlcnJTdHIuc3BsaXQoJ1xcbicpLmZvckVhY2goZnVuY3Rpb24obGluZSkge1xuICAgICAgY29uc29sZS53YXJuKCcgICcgKyBsaW5lKTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIG1hdGNoV2hpdGVsaXN0KGVycm9yLCBsaXN0KSB7XG4gICAgcmV0dXJuIGxpc3Quc29tZShmdW5jdGlvbihjbHMpIHtcbiAgICAgIHJldHVybiBlcnJvciBpbnN0YW5jZW9mIGNscztcbiAgICB9KTtcbiAgfVxuICByZXR1cm4ge1xuICAgIGVuYWJsZSxcbiAgICBkaXNhYmxlLFxuICB9O1xufTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG52YXIgcHJvbWlzZUZhY3RvciA9IHJlcXVpcmUoJy4vY29yZScpO1xudmFyIGVzNiA9IHJlcXVpcmUoJy4vZXM2LWV4dGVuc2lvbnMnKTtcbnZhciByZWplY3Rpb25IYW5kbGUgPSByZXF1aXJlKCcuL3JlamVjdGlvbi10cmFja2luZycpO1xudmFyIGdnID0gbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tbXVsdGktYXNzaWduXG5nZy5nZXRQcm9taXNlID0gbW9kdWxlLmV4cG9ydHMuZ2V0UHJvbWlzZSA9IChvcHQpID0+IHtcbiAgdmFyIHNldFRpbWVvdXQgPSBvcHQuc2V0VGltZW91dDtcbiAgdmFyIG9uVW5oYW5kbGVkID0gb3B0Lm9uVW5oYW5kbGVkO1xuICB2YXIgY2xlYXJUaW1lb3V0ID0gb3B0LmNsZWFyVGltZW91dDtcbiAgdmFyIG5leHRUaWNrID0gb3B0Lm5leHRUaWNrIHx8IChmbiA9PiB7IHNldFRpbWVvdXQoZm4sIDApOyB9KTtcbiAgdmFyIFByb21pc2UgPSBwcm9taXNlRmFjdG9yKHsgbmV4dFRpY2s6IG5leHRUaWNrIH0pO1xuICBQcm9taXNlID0gZXM2KFByb21pc2UpO1xuICBQcm9taXNlID0gcmVqZWN0aW9uSGFuZGxlKFByb21pc2UsIHNldFRpbWVvdXQsIGNsZWFyVGltZW91dCkuZW5hYmxlKHtcbiAgICBhbGxSZWplY3Rpb25zOiB0cnVlLFxuICAgIG9uVW5oYW5kbGVkLFxuICB9KTtcblxuICByZXR1cm4gUHJvbWlzZTtcbn07XG4iLCAiLyoqXG4gKiBDb3B5cmlnaHQgKGMpIDIwMTQtcHJlc2VudCwgRmFjZWJvb2ssIEluYy5cbiAqXG4gKiBUaGlzIHNvdXJjZSBjb2RlIGlzIGxpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZSBmb3VuZCBpbiB0aGVcbiAqIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbiAqL1xuXG52YXIgcnVudGltZSA9IChmdW5jdGlvbiAoZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcblxuICB2YXIgT3AgPSBPYmplY3QucHJvdG90eXBlO1xuICB2YXIgaGFzT3duID0gT3AuaGFzT3duUHJvcGVydHk7XG4gIHZhciB1bmRlZmluZWQ7IC8vIE1vcmUgY29tcHJlc3NpYmxlIHRoYW4gdm9pZCAwLlxuICB2YXIgJFN5bWJvbCA9IHR5cGVvZiBTeW1ib2wgPT09IFwiZnVuY3Rpb25cIiA/IFN5bWJvbCA6IHt9O1xuICB2YXIgaXRlcmF0b3JTeW1ib2wgPSAkU3ltYm9sLml0ZXJhdG9yIHx8IFwiQEBpdGVyYXRvclwiO1xuICB2YXIgYXN5bmNJdGVyYXRvclN5bWJvbCA9ICRTeW1ib2wuYXN5bmNJdGVyYXRvciB8fCBcIkBAYXN5bmNJdGVyYXRvclwiO1xuICB2YXIgdG9TdHJpbmdUYWdTeW1ib2wgPSAkU3ltYm9sLnRvU3RyaW5nVGFnIHx8IFwiQEB0b1N0cmluZ1RhZ1wiO1xuXG4gIGZ1bmN0aW9uIGRlZmluZShvYmosIGtleSwgdmFsdWUpIHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkob2JqLCBrZXksIHtcbiAgICAgIHZhbHVlOiB2YWx1ZSxcbiAgICAgIGVudW1lcmFibGU6IHRydWUsXG4gICAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgICB3cml0YWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIHJldHVybiBvYmpba2V5XTtcbiAgfVxuICB0cnkge1xuICAgIC8vIElFIDggaGFzIGEgYnJva2VuIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB0aGF0IG9ubHkgd29ya3Mgb24gRE9NIG9iamVjdHMuXG4gICAgZGVmaW5lKHt9LCBcIlwiKTtcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgZGVmaW5lID0gZnVuY3Rpb24ob2JqLCBrZXksIHZhbHVlKSB7XG4gICAgICByZXR1cm4gb2JqW2tleV0gPSB2YWx1ZTtcbiAgICB9O1xuICB9XG5cbiAgZnVuY3Rpb24gd3JhcChpbm5lckZuLCBvdXRlckZuLCBzZWxmLCB0cnlMb2NzTGlzdCkge1xuICAgIC8vIElmIG91dGVyRm4gcHJvdmlkZWQgYW5kIG91dGVyRm4ucHJvdG90eXBlIGlzIGEgR2VuZXJhdG9yLCB0aGVuIG91dGVyRm4ucHJvdG90eXBlIGluc3RhbmNlb2YgR2VuZXJhdG9yLlxuICAgIHZhciBwcm90b0dlbmVyYXRvciA9IG91dGVyRm4gJiYgb3V0ZXJGbi5wcm90b3R5cGUgaW5zdGFuY2VvZiBHZW5lcmF0b3IgPyBvdXRlckZuIDogR2VuZXJhdG9yO1xuICAgIHZhciBnZW5lcmF0b3IgPSBPYmplY3QuY3JlYXRlKHByb3RvR2VuZXJhdG9yLnByb3RvdHlwZSk7XG4gICAgdmFyIGNvbnRleHQgPSBuZXcgQ29udGV4dCh0cnlMb2NzTGlzdCB8fCBbXSk7XG5cbiAgICAvLyBUaGUgLl9pbnZva2UgbWV0aG9kIHVuaWZpZXMgdGhlIGltcGxlbWVudGF0aW9ucyBvZiB0aGUgLm5leHQsXG4gICAgLy8gLnRocm93LCBhbmQgLnJldHVybiBtZXRob2RzLlxuICAgIGdlbmVyYXRvci5faW52b2tlID0gbWFrZUludm9rZU1ldGhvZChpbm5lckZuLCBzZWxmLCBjb250ZXh0KTtcblxuICAgIHJldHVybiBnZW5lcmF0b3I7XG4gIH1cbiAgZXhwb3J0cy53cmFwID0gd3JhcDtcblxuICAvLyBUcnkvY2F0Y2ggaGVscGVyIHRvIG1pbmltaXplIGRlb3B0aW1pemF0aW9ucy4gUmV0dXJucyBhIGNvbXBsZXRpb25cbiAgLy8gcmVjb3JkIGxpa2UgY29udGV4dC50cnlFbnRyaWVzW2ldLmNvbXBsZXRpb24uIFRoaXMgaW50ZXJmYWNlIGNvdWxkXG4gIC8vIGhhdmUgYmVlbiAoYW5kIHdhcyBwcmV2aW91c2x5KSBkZXNpZ25lZCB0byB0YWtlIGEgY2xvc3VyZSB0byBiZVxuICAvLyBpbnZva2VkIHdpdGhvdXQgYXJndW1lbnRzLCBidXQgaW4gYWxsIHRoZSBjYXNlcyB3ZSBjYXJlIGFib3V0IHdlXG4gIC8vIGFscmVhZHkgaGF2ZSBhbiBleGlzdGluZyBtZXRob2Qgd2Ugd2FudCB0byBjYWxsLCBzbyB0aGVyZSdzIG5vIG5lZWRcbiAgLy8gdG8gY3JlYXRlIGEgbmV3IGZ1bmN0aW9uIG9iamVjdC4gV2UgY2FuIGV2ZW4gZ2V0IGF3YXkgd2l0aCBhc3N1bWluZ1xuICAvLyB0aGUgbWV0aG9kIHRha2VzIGV4YWN0bHkgb25lIGFyZ3VtZW50LCBzaW5jZSB0aGF0IGhhcHBlbnMgdG8gYmUgdHJ1ZVxuICAvLyBpbiBldmVyeSBjYXNlLCBzbyB3ZSBkb24ndCBoYXZlIHRvIHRvdWNoIHRoZSBhcmd1bWVudHMgb2JqZWN0LiBUaGVcbiAgLy8gb25seSBhZGRpdGlvbmFsIGFsbG9jYXRpb24gcmVxdWlyZWQgaXMgdGhlIGNvbXBsZXRpb24gcmVjb3JkLCB3aGljaFxuICAvLyBoYXMgYSBzdGFibGUgc2hhcGUgYW5kIHNvIGhvcGVmdWxseSBzaG91bGQgYmUgY2hlYXAgdG8gYWxsb2NhdGUuXG4gIGZ1bmN0aW9uIHRyeUNhdGNoKGZuLCBvYmosIGFyZykge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4geyB0eXBlOiBcIm5vcm1hbFwiLCBhcmc6IGZuLmNhbGwob2JqLCBhcmcpIH07XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZXR1cm4geyB0eXBlOiBcInRocm93XCIsIGFyZzogZXJyIH07XG4gICAgfVxuICB9XG5cbiAgdmFyIEdlblN0YXRlU3VzcGVuZGVkU3RhcnQgPSBcInN1c3BlbmRlZFN0YXJ0XCI7XG4gIHZhciBHZW5TdGF0ZVN1c3BlbmRlZFlpZWxkID0gXCJzdXNwZW5kZWRZaWVsZFwiO1xuICB2YXIgR2VuU3RhdGVFeGVjdXRpbmcgPSBcImV4ZWN1dGluZ1wiO1xuICB2YXIgR2VuU3RhdGVDb21wbGV0ZWQgPSBcImNvbXBsZXRlZFwiO1xuXG4gIC8vIFJldHVybmluZyB0aGlzIG9iamVjdCBmcm9tIHRoZSBpbm5lckZuIGhhcyB0aGUgc2FtZSBlZmZlY3QgYXNcbiAgLy8gYnJlYWtpbmcgb3V0IG9mIHRoZSBkaXNwYXRjaCBzd2l0Y2ggc3RhdGVtZW50LlxuICB2YXIgQ29udGludWVTZW50aW5lbCA9IHt9O1xuXG4gIC8vIER1bW15IGNvbnN0cnVjdG9yIGZ1bmN0aW9ucyB0aGF0IHdlIHVzZSBhcyB0aGUgLmNvbnN0cnVjdG9yIGFuZFxuICAvLyAuY29uc3RydWN0b3IucHJvdG90eXBlIHByb3BlcnRpZXMgZm9yIGZ1bmN0aW9ucyB0aGF0IHJldHVybiBHZW5lcmF0b3JcbiAgLy8gb2JqZWN0cy4gRm9yIGZ1bGwgc3BlYyBjb21wbGlhbmNlLCB5b3UgbWF5IHdpc2ggdG8gY29uZmlndXJlIHlvdXJcbiAgLy8gbWluaWZpZXIgbm90IHRvIG1hbmdsZSB0aGUgbmFtZXMgb2YgdGhlc2UgdHdvIGZ1bmN0aW9ucy5cbiAgZnVuY3Rpb24gR2VuZXJhdG9yKCkge31cbiAgZnVuY3Rpb24gR2VuZXJhdG9yRnVuY3Rpb24oKSB7fVxuICBmdW5jdGlvbiBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZSgpIHt9XG5cbiAgLy8gVGhpcyBpcyBhIHBvbHlmaWxsIGZvciAlSXRlcmF0b3JQcm90b3R5cGUlIGZvciBlbnZpcm9ubWVudHMgdGhhdFxuICAvLyBkb24ndCBuYXRpdmVseSBzdXBwb3J0IGl0LlxuICB2YXIgSXRlcmF0b3JQcm90b3R5cGUgPSB7fTtcbiAgSXRlcmF0b3JQcm90b3R5cGVbaXRlcmF0b3JTeW1ib2xdID0gZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiB0aGlzO1xuICB9O1xuXG4gIHZhciBnZXRQcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZjtcbiAgdmFyIE5hdGl2ZUl0ZXJhdG9yUHJvdG90eXBlID0gZ2V0UHJvdG8gJiYgZ2V0UHJvdG8oZ2V0UHJvdG8odmFsdWVzKFtdKSkpO1xuICBpZiAoTmF0aXZlSXRlcmF0b3JQcm90b3R5cGUgJiZcbiAgICAgIE5hdGl2ZUl0ZXJhdG9yUHJvdG90eXBlICE9PSBPcCAmJlxuICAgICAgaGFzT3duLmNhbGwoTmF0aXZlSXRlcmF0b3JQcm90b3R5cGUsIGl0ZXJhdG9yU3ltYm9sKSkge1xuICAgIC8vIFRoaXMgZW52aXJvbm1lbnQgaGFzIGEgbmF0aXZlICVJdGVyYXRvclByb3RvdHlwZSU7IHVzZSBpdCBpbnN0ZWFkXG4gICAgLy8gb2YgdGhlIHBvbHlmaWxsLlxuICAgIEl0ZXJhdG9yUHJvdG90eXBlID0gTmF0aXZlSXRlcmF0b3JQcm90b3R5cGU7XG4gIH1cblxuICB2YXIgR3AgPSBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZS5wcm90b3R5cGUgPVxuICAgIEdlbmVyYXRvci5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKEl0ZXJhdG9yUHJvdG90eXBlKTtcbiAgR2VuZXJhdG9yRnVuY3Rpb24ucHJvdG90eXBlID0gR3AuY29uc3RydWN0b3IgPSBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZTtcbiAgR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUuY29uc3RydWN0b3IgPSBHZW5lcmF0b3JGdW5jdGlvbjtcbiAgR2VuZXJhdG9yRnVuY3Rpb24uZGlzcGxheU5hbWUgPSBkZWZpbmUoXG4gICAgR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUsXG4gICAgdG9TdHJpbmdUYWdTeW1ib2wsXG4gICAgXCJHZW5lcmF0b3JGdW5jdGlvblwiXG4gICk7XG5cbiAgLy8gSGVscGVyIGZvciBkZWZpbmluZyB0aGUgLm5leHQsIC50aHJvdywgYW5kIC5yZXR1cm4gbWV0aG9kcyBvZiB0aGVcbiAgLy8gSXRlcmF0b3IgaW50ZXJmYWNlIGluIHRlcm1zIG9mIGEgc2luZ2xlIC5faW52b2tlIG1ldGhvZC5cbiAgZnVuY3Rpb24gZGVmaW5lSXRlcmF0b3JNZXRob2RzKHByb3RvdHlwZSkge1xuICAgIFtcIm5leHRcIiwgXCJ0aHJvd1wiLCBcInJldHVyblwiXS5mb3JFYWNoKGZ1bmN0aW9uKG1ldGhvZCkge1xuICAgICAgZGVmaW5lKHByb3RvdHlwZSwgbWV0aG9kLCBmdW5jdGlvbihhcmcpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2ludm9rZShtZXRob2QsIGFyZyk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIGV4cG9ydHMuaXNHZW5lcmF0b3JGdW5jdGlvbiA9IGZ1bmN0aW9uKGdlbkZ1bikge1xuICAgIHZhciBjdG9yID0gdHlwZW9mIGdlbkZ1biA9PT0gXCJmdW5jdGlvblwiICYmIGdlbkZ1bi5jb25zdHJ1Y3RvcjtcbiAgICByZXR1cm4gY3RvclxuICAgICAgPyBjdG9yID09PSBHZW5lcmF0b3JGdW5jdGlvbiB8fFxuICAgICAgICAvLyBGb3IgdGhlIG5hdGl2ZSBHZW5lcmF0b3JGdW5jdGlvbiBjb25zdHJ1Y3RvciwgdGhlIGJlc3Qgd2UgY2FuXG4gICAgICAgIC8vIGRvIGlzIHRvIGNoZWNrIGl0cyAubmFtZSBwcm9wZXJ0eS5cbiAgICAgICAgKGN0b3IuZGlzcGxheU5hbWUgfHwgY3Rvci5uYW1lKSA9PT0gXCJHZW5lcmF0b3JGdW5jdGlvblwiXG4gICAgICA6IGZhbHNlO1xuICB9O1xuXG4gIGV4cG9ydHMubWFyayA9IGZ1bmN0aW9uKGdlbkZ1bikge1xuICAgIGlmIChPYmplY3Quc2V0UHJvdG90eXBlT2YpIHtcbiAgICAgIE9iamVjdC5zZXRQcm90b3R5cGVPZihnZW5GdW4sIEdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZ2VuRnVuLl9fcHJvdG9fXyA9IEdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlO1xuICAgICAgZGVmaW5lKGdlbkZ1biwgdG9TdHJpbmdUYWdTeW1ib2wsIFwiR2VuZXJhdG9yRnVuY3Rpb25cIik7XG4gICAgfVxuICAgIGdlbkZ1bi5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKEdwKTtcbiAgICByZXR1cm4gZ2VuRnVuO1xuICB9O1xuXG4gIC8vIFdpdGhpbiB0aGUgYm9keSBvZiBhbnkgYXN5bmMgZnVuY3Rpb24sIGBhd2FpdCB4YCBpcyB0cmFuc2Zvcm1lZCB0b1xuICAvLyBgeWllbGQgcmVnZW5lcmF0b3JSdW50aW1lLmF3cmFwKHgpYCwgc28gdGhhdCB0aGUgcnVudGltZSBjYW4gdGVzdFxuICAvLyBgaGFzT3duLmNhbGwodmFsdWUsIFwiX19hd2FpdFwiKWAgdG8gZGV0ZXJtaW5lIGlmIHRoZSB5aWVsZGVkIHZhbHVlIGlzXG4gIC8vIG1lYW50IHRvIGJlIGF3YWl0ZWQuXG4gIGV4cG9ydHMuYXdyYXAgPSBmdW5jdGlvbihhcmcpIHtcbiAgICByZXR1cm4geyBfX2F3YWl0OiBhcmcgfTtcbiAgfTtcblxuICBmdW5jdGlvbiBBc3luY0l0ZXJhdG9yKGdlbmVyYXRvciwgUHJvbWlzZUltcGwpIHtcbiAgICBmdW5jdGlvbiBpbnZva2UobWV0aG9kLCBhcmcsIHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgdmFyIHJlY29yZCA9IHRyeUNhdGNoKGdlbmVyYXRvclttZXRob2RdLCBnZW5lcmF0b3IsIGFyZyk7XG4gICAgICBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgICByZWplY3QocmVjb3JkLmFyZyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2YXIgcmVzdWx0ID0gcmVjb3JkLmFyZztcbiAgICAgICAgdmFyIHZhbHVlID0gcmVzdWx0LnZhbHVlO1xuICAgICAgICBpZiAodmFsdWUgJiZcbiAgICAgICAgICAgIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJlxuICAgICAgICAgICAgaGFzT3duLmNhbGwodmFsdWUsIFwiX19hd2FpdFwiKSkge1xuICAgICAgICAgIHJldHVybiBQcm9taXNlSW1wbC5yZXNvbHZlKHZhbHVlLl9fYXdhaXQpLnRoZW4oZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgICAgIGludm9rZShcIm5leHRcIiwgdmFsdWUsIHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgfSwgZnVuY3Rpb24oZXJyKSB7XG4gICAgICAgICAgICBpbnZva2UoXCJ0aHJvd1wiLCBlcnIsIHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gUHJvbWlzZUltcGwucmVzb2x2ZSh2YWx1ZSkudGhlbihmdW5jdGlvbih1bndyYXBwZWQpIHtcbiAgICAgICAgICAvLyBXaGVuIGEgeWllbGRlZCBQcm9taXNlIGlzIHJlc29sdmVkLCBpdHMgZmluYWwgdmFsdWUgYmVjb21lc1xuICAgICAgICAgIC8vIHRoZSAudmFsdWUgb2YgdGhlIFByb21pc2U8e3ZhbHVlLGRvbmV9PiByZXN1bHQgZm9yIHRoZVxuICAgICAgICAgIC8vIGN1cnJlbnQgaXRlcmF0aW9uLlxuICAgICAgICAgIHJlc3VsdC52YWx1ZSA9IHVud3JhcHBlZDtcbiAgICAgICAgICByZXNvbHZlKHJlc3VsdCk7XG4gICAgICAgIH0sIGZ1bmN0aW9uKGVycm9yKSB7XG4gICAgICAgICAgLy8gSWYgYSByZWplY3RlZCBQcm9taXNlIHdhcyB5aWVsZGVkLCB0aHJvdyB0aGUgcmVqZWN0aW9uIGJhY2tcbiAgICAgICAgICAvLyBpbnRvIHRoZSBhc3luYyBnZW5lcmF0b3IgZnVuY3Rpb24gc28gaXQgY2FuIGJlIGhhbmRsZWQgdGhlcmUuXG4gICAgICAgICAgcmV0dXJuIGludm9rZShcInRocm93XCIsIGVycm9yLCByZXNvbHZlLCByZWplY3QpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB2YXIgcHJldmlvdXNQcm9taXNlO1xuXG4gICAgZnVuY3Rpb24gZW5xdWV1ZShtZXRob2QsIGFyZykge1xuICAgICAgZnVuY3Rpb24gY2FsbEludm9rZVdpdGhNZXRob2RBbmRBcmcoKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZUltcGwoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgaW52b2tlKG1ldGhvZCwgYXJnLCByZXNvbHZlLCByZWplY3QpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHByZXZpb3VzUHJvbWlzZSA9XG4gICAgICAgIC8vIElmIGVucXVldWUgaGFzIGJlZW4gY2FsbGVkIGJlZm9yZSwgdGhlbiB3ZSB3YW50IHRvIHdhaXQgdW50aWxcbiAgICAgICAgLy8gYWxsIHByZXZpb3VzIFByb21pc2VzIGhhdmUgYmVlbiByZXNvbHZlZCBiZWZvcmUgY2FsbGluZyBpbnZva2UsXG4gICAgICAgIC8vIHNvIHRoYXQgcmVzdWx0cyBhcmUgYWx3YXlzIGRlbGl2ZXJlZCBpbiB0aGUgY29ycmVjdCBvcmRlci4gSWZcbiAgICAgICAgLy8gZW5xdWV1ZSBoYXMgbm90IGJlZW4gY2FsbGVkIGJlZm9yZSwgdGhlbiBpdCBpcyBpbXBvcnRhbnQgdG9cbiAgICAgICAgLy8gY2FsbCBpbnZva2UgaW1tZWRpYXRlbHksIHdpdGhvdXQgd2FpdGluZyBvbiBhIGNhbGxiYWNrIHRvIGZpcmUsXG4gICAgICAgIC8vIHNvIHRoYXQgdGhlIGFzeW5jIGdlbmVyYXRvciBmdW5jdGlvbiBoYXMgdGhlIG9wcG9ydHVuaXR5IHRvIGRvXG4gICAgICAgIC8vIGFueSBuZWNlc3Nhcnkgc2V0dXAgaW4gYSBwcmVkaWN0YWJsZSB3YXkuIFRoaXMgcHJlZGljdGFiaWxpdHlcbiAgICAgICAgLy8gaXMgd2h5IHRoZSBQcm9taXNlIGNvbnN0cnVjdG9yIHN5bmNocm9ub3VzbHkgaW52b2tlcyBpdHNcbiAgICAgICAgLy8gZXhlY3V0b3IgY2FsbGJhY2ssIGFuZCB3aHkgYXN5bmMgZnVuY3Rpb25zIHN5bmNocm9ub3VzbHlcbiAgICAgICAgLy8gZXhlY3V0ZSBjb2RlIGJlZm9yZSB0aGUgZmlyc3QgYXdhaXQuIFNpbmNlIHdlIGltcGxlbWVudCBzaW1wbGVcbiAgICAgICAgLy8gYXN5bmMgZnVuY3Rpb25zIGluIHRlcm1zIG9mIGFzeW5jIGdlbmVyYXRvcnMsIGl0IGlzIGVzcGVjaWFsbHlcbiAgICAgICAgLy8gaW1wb3J0YW50IHRvIGdldCB0aGlzIHJpZ2h0LCBldmVuIHRob3VnaCBpdCByZXF1aXJlcyBjYXJlLlxuICAgICAgICBwcmV2aW91c1Byb21pc2UgPyBwcmV2aW91c1Byb21pc2UudGhlbihcbiAgICAgICAgICBjYWxsSW52b2tlV2l0aE1ldGhvZEFuZEFyZyxcbiAgICAgICAgICAvLyBBdm9pZCBwcm9wYWdhdGluZyBmYWlsdXJlcyB0byBQcm9taXNlcyByZXR1cm5lZCBieSBsYXRlclxuICAgICAgICAgIC8vIGludm9jYXRpb25zIG9mIHRoZSBpdGVyYXRvci5cbiAgICAgICAgICBjYWxsSW52b2tlV2l0aE1ldGhvZEFuZEFyZ1xuICAgICAgICApIDogY2FsbEludm9rZVdpdGhNZXRob2RBbmRBcmcoKTtcbiAgICB9XG5cbiAgICAvLyBEZWZpbmUgdGhlIHVuaWZpZWQgaGVscGVyIG1ldGhvZCB0aGF0IGlzIHVzZWQgdG8gaW1wbGVtZW50IC5uZXh0LFxuICAgIC8vIC50aHJvdywgYW5kIC5yZXR1cm4gKHNlZSBkZWZpbmVJdGVyYXRvck1ldGhvZHMpLlxuICAgIHRoaXMuX2ludm9rZSA9IGVucXVldWU7XG4gIH1cblxuICBkZWZpbmVJdGVyYXRvck1ldGhvZHMoQXN5bmNJdGVyYXRvci5wcm90b3R5cGUpO1xuICBBc3luY0l0ZXJhdG9yLnByb3RvdHlwZVthc3luY0l0ZXJhdG9yU3ltYm9sXSA9IGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcbiAgZXhwb3J0cy5Bc3luY0l0ZXJhdG9yID0gQXN5bmNJdGVyYXRvcjtcblxuICAvLyBOb3RlIHRoYXQgc2ltcGxlIGFzeW5jIGZ1bmN0aW9ucyBhcmUgaW1wbGVtZW50ZWQgb24gdG9wIG9mXG4gIC8vIEFzeW5jSXRlcmF0b3Igb2JqZWN0czsgdGhleSBqdXN0IHJldHVybiBhIFByb21pc2UgZm9yIHRoZSB2YWx1ZSBvZlxuICAvLyB0aGUgZmluYWwgcmVzdWx0IHByb2R1Y2VkIGJ5IHRoZSBpdGVyYXRvci5cbiAgZXhwb3J0cy5hc3luYyA9IGZ1bmN0aW9uKGlubmVyRm4sIG91dGVyRm4sIHNlbGYsIHRyeUxvY3NMaXN0LCBQcm9taXNlSW1wbCkge1xuICAgIGlmIChQcm9taXNlSW1wbCA9PT0gdm9pZCAwKSBQcm9taXNlSW1wbCA9IFByb21pc2U7XG5cbiAgICB2YXIgaXRlciA9IG5ldyBBc3luY0l0ZXJhdG9yKFxuICAgICAgd3JhcChpbm5lckZuLCBvdXRlckZuLCBzZWxmLCB0cnlMb2NzTGlzdCksXG4gICAgICBQcm9taXNlSW1wbFxuICAgICk7XG5cbiAgICByZXR1cm4gZXhwb3J0cy5pc0dlbmVyYXRvckZ1bmN0aW9uKG91dGVyRm4pXG4gICAgICA/IGl0ZXIgLy8gSWYgb3V0ZXJGbiBpcyBhIGdlbmVyYXRvciwgcmV0dXJuIHRoZSBmdWxsIGl0ZXJhdG9yLlxuICAgICAgOiBpdGVyLm5leHQoKS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xuICAgICAgICAgIHJldHVybiByZXN1bHQuZG9uZSA/IHJlc3VsdC52YWx1ZSA6IGl0ZXIubmV4dCgpO1xuICAgICAgICB9KTtcbiAgfTtcblxuICBmdW5jdGlvbiBtYWtlSW52b2tlTWV0aG9kKGlubmVyRm4sIHNlbGYsIGNvbnRleHQpIHtcbiAgICB2YXIgc3RhdGUgPSBHZW5TdGF0ZVN1c3BlbmRlZFN0YXJ0O1xuXG4gICAgcmV0dXJuIGZ1bmN0aW9uIGludm9rZShtZXRob2QsIGFyZykge1xuICAgICAgaWYgKHN0YXRlID09PSBHZW5TdGF0ZUV4ZWN1dGluZykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJHZW5lcmF0b3IgaXMgYWxyZWFkeSBydW5uaW5nXCIpO1xuICAgICAgfVxuXG4gICAgICBpZiAoc3RhdGUgPT09IEdlblN0YXRlQ29tcGxldGVkKSB7XG4gICAgICAgIGlmIChtZXRob2QgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgIHRocm93IGFyZztcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEJlIGZvcmdpdmluZywgcGVyIDI1LjMuMy4zLjMgb2YgdGhlIHNwZWM6XG4gICAgICAgIC8vIGh0dHBzOi8vcGVvcGxlLm1vemlsbGEub3JnL35qb3JlbmRvcmZmL2VzNi1kcmFmdC5odG1sI3NlYy1nZW5lcmF0b3JyZXN1bWVcbiAgICAgICAgcmV0dXJuIGRvbmVSZXN1bHQoKTtcbiAgICAgIH1cblxuICAgICAgY29udGV4dC5tZXRob2QgPSBtZXRob2Q7XG4gICAgICBjb250ZXh0LmFyZyA9IGFyZztcblxuICAgICAgd2hpbGUgKHRydWUpIHtcbiAgICAgICAgdmFyIGRlbGVnYXRlID0gY29udGV4dC5kZWxlZ2F0ZTtcbiAgICAgICAgaWYgKGRlbGVnYXRlKSB7XG4gICAgICAgICAgdmFyIGRlbGVnYXRlUmVzdWx0ID0gbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCk7XG4gICAgICAgICAgaWYgKGRlbGVnYXRlUmVzdWx0KSB7XG4gICAgICAgICAgICBpZiAoZGVsZWdhdGVSZXN1bHQgPT09IENvbnRpbnVlU2VudGluZWwpIGNvbnRpbnVlO1xuICAgICAgICAgICAgcmV0dXJuIGRlbGVnYXRlUmVzdWx0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb250ZXh0Lm1ldGhvZCA9PT0gXCJuZXh0XCIpIHtcbiAgICAgICAgICAvLyBTZXR0aW5nIGNvbnRleHQuX3NlbnQgZm9yIGxlZ2FjeSBzdXBwb3J0IG9mIEJhYmVsJ3NcbiAgICAgICAgICAvLyBmdW5jdGlvbi5zZW50IGltcGxlbWVudGF0aW9uLlxuICAgICAgICAgIGNvbnRleHQuc2VudCA9IGNvbnRleHQuX3NlbnQgPSBjb250ZXh0LmFyZztcblxuICAgICAgICB9IGVsc2UgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInRocm93XCIpIHtcbiAgICAgICAgICBpZiAoc3RhdGUgPT09IEdlblN0YXRlU3VzcGVuZGVkU3RhcnQpIHtcbiAgICAgICAgICAgIHN0YXRlID0gR2VuU3RhdGVDb21wbGV0ZWQ7XG4gICAgICAgICAgICB0aHJvdyBjb250ZXh0LmFyZztcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb250ZXh0LmRpc3BhdGNoRXhjZXB0aW9uKGNvbnRleHQuYXJnKTtcblxuICAgICAgICB9IGVsc2UgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInJldHVyblwiKSB7XG4gICAgICAgICAgY29udGV4dC5hYnJ1cHQoXCJyZXR1cm5cIiwgY29udGV4dC5hcmcpO1xuICAgICAgICB9XG5cbiAgICAgICAgc3RhdGUgPSBHZW5TdGF0ZUV4ZWN1dGluZztcblxuICAgICAgICB2YXIgcmVjb3JkID0gdHJ5Q2F0Y2goaW5uZXJGbiwgc2VsZiwgY29udGV4dCk7XG4gICAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJub3JtYWxcIikge1xuICAgICAgICAgIC8vIElmIGFuIGV4Y2VwdGlvbiBpcyB0aHJvd24gZnJvbSBpbm5lckZuLCB3ZSBsZWF2ZSBzdGF0ZSA9PT1cbiAgICAgICAgICAvLyBHZW5TdGF0ZUV4ZWN1dGluZyBhbmQgbG9vcCBiYWNrIGZvciBhbm90aGVyIGludm9jYXRpb24uXG4gICAgICAgICAgc3RhdGUgPSBjb250ZXh0LmRvbmVcbiAgICAgICAgICAgID8gR2VuU3RhdGVDb21wbGV0ZWRcbiAgICAgICAgICAgIDogR2VuU3RhdGVTdXNwZW5kZWRZaWVsZDtcblxuICAgICAgICAgIGlmIChyZWNvcmQuYXJnID09PSBDb250aW51ZVNlbnRpbmVsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdmFsdWU6IHJlY29yZC5hcmcsXG4gICAgICAgICAgICBkb25lOiBjb250ZXh0LmRvbmVcbiAgICAgICAgICB9O1xuXG4gICAgICAgIH0gZWxzZSBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgIHN0YXRlID0gR2VuU3RhdGVDb21wbGV0ZWQ7XG4gICAgICAgICAgLy8gRGlzcGF0Y2ggdGhlIGV4Y2VwdGlvbiBieSBsb29waW5nIGJhY2sgYXJvdW5kIHRvIHRoZVxuICAgICAgICAgIC8vIGNvbnRleHQuZGlzcGF0Y2hFeGNlcHRpb24oY29udGV4dC5hcmcpIGNhbGwgYWJvdmUuXG4gICAgICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSByZWNvcmQuYXJnO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgfVxuXG4gIC8vIENhbGwgZGVsZWdhdGUuaXRlcmF0b3JbY29udGV4dC5tZXRob2RdKGNvbnRleHQuYXJnKSBhbmQgaGFuZGxlIHRoZVxuICAvLyByZXN1bHQsIGVpdGhlciBieSByZXR1cm5pbmcgYSB7IHZhbHVlLCBkb25lIH0gcmVzdWx0IGZyb20gdGhlXG4gIC8vIGRlbGVnYXRlIGl0ZXJhdG9yLCBvciBieSBtb2RpZnlpbmcgY29udGV4dC5tZXRob2QgYW5kIGNvbnRleHQuYXJnLFxuICAvLyBzZXR0aW5nIGNvbnRleHQuZGVsZWdhdGUgdG8gbnVsbCwgYW5kIHJldHVybmluZyB0aGUgQ29udGludWVTZW50aW5lbC5cbiAgZnVuY3Rpb24gbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCkge1xuICAgIHZhciBtZXRob2QgPSBkZWxlZ2F0ZS5pdGVyYXRvcltjb250ZXh0Lm1ldGhvZF07XG4gICAgaWYgKG1ldGhvZCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAvLyBBIC50aHJvdyBvciAucmV0dXJuIHdoZW4gdGhlIGRlbGVnYXRlIGl0ZXJhdG9yIGhhcyBubyAudGhyb3dcbiAgICAgIC8vIG1ldGhvZCBhbHdheXMgdGVybWluYXRlcyB0aGUgeWllbGQqIGxvb3AuXG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcblxuICAgICAgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInRocm93XCIpIHtcbiAgICAgICAgLy8gTm90ZTogW1wicmV0dXJuXCJdIG11c3QgYmUgdXNlZCBmb3IgRVMzIHBhcnNpbmcgY29tcGF0aWJpbGl0eS5cbiAgICAgICAgaWYgKGRlbGVnYXRlLml0ZXJhdG9yW1wicmV0dXJuXCJdKSB7XG4gICAgICAgICAgLy8gSWYgdGhlIGRlbGVnYXRlIGl0ZXJhdG9yIGhhcyBhIHJldHVybiBtZXRob2QsIGdpdmUgaXQgYVxuICAgICAgICAgIC8vIGNoYW5jZSB0byBjbGVhbiB1cC5cbiAgICAgICAgICBjb250ZXh0Lm1ldGhvZCA9IFwicmV0dXJuXCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCk7XG5cbiAgICAgICAgICBpZiAoY29udGV4dC5tZXRob2QgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgICAgLy8gSWYgbWF5YmVJbnZva2VEZWxlZ2F0ZShjb250ZXh0KSBjaGFuZ2VkIGNvbnRleHQubWV0aG9kIGZyb21cbiAgICAgICAgICAgIC8vIFwicmV0dXJuXCIgdG8gXCJ0aHJvd1wiLCBsZXQgdGhhdCBvdmVycmlkZSB0aGUgVHlwZUVycm9yIGJlbG93LlxuICAgICAgICAgICAgcmV0dXJuIENvbnRpbnVlU2VudGluZWw7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICAgIGNvbnRleHQuYXJnID0gbmV3IFR5cGVFcnJvcihcbiAgICAgICAgICBcIlRoZSBpdGVyYXRvciBkb2VzIG5vdCBwcm92aWRlIGEgJ3Rocm93JyBtZXRob2RcIik7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIHZhciByZWNvcmQgPSB0cnlDYXRjaChtZXRob2QsIGRlbGVnYXRlLml0ZXJhdG9yLCBjb250ZXh0LmFyZyk7XG5cbiAgICBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICBjb250ZXh0LmFyZyA9IHJlY29yZC5hcmc7XG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIHZhciBpbmZvID0gcmVjb3JkLmFyZztcblxuICAgIGlmICghIGluZm8pIHtcbiAgICAgIGNvbnRleHQubWV0aG9kID0gXCJ0aHJvd1wiO1xuICAgICAgY29udGV4dC5hcmcgPSBuZXcgVHlwZUVycm9yKFwiaXRlcmF0b3IgcmVzdWx0IGlzIG5vdCBhbiBvYmplY3RcIik7XG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIGlmIChpbmZvLmRvbmUpIHtcbiAgICAgIC8vIEFzc2lnbiB0aGUgcmVzdWx0IG9mIHRoZSBmaW5pc2hlZCBkZWxlZ2F0ZSB0byB0aGUgdGVtcG9yYXJ5XG4gICAgICAvLyB2YXJpYWJsZSBzcGVjaWZpZWQgYnkgZGVsZWdhdGUucmVzdWx0TmFtZSAoc2VlIGRlbGVnYXRlWWllbGQpLlxuICAgICAgY29udGV4dFtkZWxlZ2F0ZS5yZXN1bHROYW1lXSA9IGluZm8udmFsdWU7XG5cbiAgICAgIC8vIFJlc3VtZSBleGVjdXRpb24gYXQgdGhlIGRlc2lyZWQgbG9jYXRpb24gKHNlZSBkZWxlZ2F0ZVlpZWxkKS5cbiAgICAgIGNvbnRleHQubmV4dCA9IGRlbGVnYXRlLm5leHRMb2M7XG5cbiAgICAgIC8vIElmIGNvbnRleHQubWV0aG9kIHdhcyBcInRocm93XCIgYnV0IHRoZSBkZWxlZ2F0ZSBoYW5kbGVkIHRoZVxuICAgICAgLy8gZXhjZXB0aW9uLCBsZXQgdGhlIG91dGVyIGdlbmVyYXRvciBwcm9jZWVkIG5vcm1hbGx5LiBJZlxuICAgICAgLy8gY29udGV4dC5tZXRob2Qgd2FzIFwibmV4dFwiLCBmb3JnZXQgY29udGV4dC5hcmcgc2luY2UgaXQgaGFzIGJlZW5cbiAgICAgIC8vIFwiY29uc3VtZWRcIiBieSB0aGUgZGVsZWdhdGUgaXRlcmF0b3IuIElmIGNvbnRleHQubWV0aG9kIHdhc1xuICAgICAgLy8gXCJyZXR1cm5cIiwgYWxsb3cgdGhlIG9yaWdpbmFsIC5yZXR1cm4gY2FsbCB0byBjb250aW51ZSBpbiB0aGVcbiAgICAgIC8vIG91dGVyIGdlbmVyYXRvci5cbiAgICAgIGlmIChjb250ZXh0Lm1ldGhvZCAhPT0gXCJyZXR1cm5cIikge1xuICAgICAgICBjb250ZXh0Lm1ldGhvZCA9IFwibmV4dFwiO1xuICAgICAgICBjb250ZXh0LmFyZyA9IHVuZGVmaW5lZDtcbiAgICAgIH1cblxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBSZS15aWVsZCB0aGUgcmVzdWx0IHJldHVybmVkIGJ5IHRoZSBkZWxlZ2F0ZSBtZXRob2QuXG4gICAgICByZXR1cm4gaW5mbztcbiAgICB9XG5cbiAgICAvLyBUaGUgZGVsZWdhdGUgaXRlcmF0b3IgaXMgZmluaXNoZWQsIHNvIGZvcmdldCBpdCBhbmQgY29udGludWUgd2l0aFxuICAgIC8vIHRoZSBvdXRlciBnZW5lcmF0b3IuXG4gICAgY29udGV4dC5kZWxlZ2F0ZSA9IG51bGw7XG4gICAgcmV0dXJuIENvbnRpbnVlU2VudGluZWw7XG4gIH1cblxuICAvLyBEZWZpbmUgR2VuZXJhdG9yLnByb3RvdHlwZS57bmV4dCx0aHJvdyxyZXR1cm59IGluIHRlcm1zIG9mIHRoZVxuICAvLyB1bmlmaWVkIC5faW52b2tlIGhlbHBlciBtZXRob2QuXG4gIGRlZmluZUl0ZXJhdG9yTWV0aG9kcyhHcCk7XG5cbiAgZGVmaW5lKEdwLCB0b1N0cmluZ1RhZ1N5bWJvbCwgXCJHZW5lcmF0b3JcIik7XG5cbiAgLy8gQSBHZW5lcmF0b3Igc2hvdWxkIGFsd2F5cyByZXR1cm4gaXRzZWxmIGFzIHRoZSBpdGVyYXRvciBvYmplY3Qgd2hlbiB0aGVcbiAgLy8gQEBpdGVyYXRvciBmdW5jdGlvbiBpcyBjYWxsZWQgb24gaXQuIFNvbWUgYnJvd3NlcnMnIGltcGxlbWVudGF0aW9ucyBvZiB0aGVcbiAgLy8gaXRlcmF0b3IgcHJvdG90eXBlIGNoYWluIGluY29ycmVjdGx5IGltcGxlbWVudCB0aGlzLCBjYXVzaW5nIHRoZSBHZW5lcmF0b3JcbiAgLy8gb2JqZWN0IHRvIG5vdCBiZSByZXR1cm5lZCBmcm9tIHRoaXMgY2FsbC4gVGhpcyBlbnN1cmVzIHRoYXQgZG9lc24ndCBoYXBwZW4uXG4gIC8vIFNlZSBodHRwczovL2dpdGh1Yi5jb20vZmFjZWJvb2svcmVnZW5lcmF0b3IvaXNzdWVzLzI3NCBmb3IgbW9yZSBkZXRhaWxzLlxuICBHcFtpdGVyYXRvclN5bWJvbF0gPSBmdW5jdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcblxuICBHcC50b1N0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgIHJldHVybiBcIltvYmplY3QgR2VuZXJhdG9yXVwiO1xuICB9O1xuXG4gIGZ1bmN0aW9uIHB1c2hUcnlFbnRyeShsb2NzKSB7XG4gICAgdmFyIGVudHJ5ID0geyB0cnlMb2M6IGxvY3NbMF0gfTtcblxuICAgIGlmICgxIGluIGxvY3MpIHtcbiAgICAgIGVudHJ5LmNhdGNoTG9jID0gbG9jc1sxXTtcbiAgICB9XG5cbiAgICBpZiAoMiBpbiBsb2NzKSB7XG4gICAgICBlbnRyeS5maW5hbGx5TG9jID0gbG9jc1syXTtcbiAgICAgIGVudHJ5LmFmdGVyTG9jID0gbG9jc1szXTtcbiAgICB9XG5cbiAgICB0aGlzLnRyeUVudHJpZXMucHVzaChlbnRyeSk7XG4gIH1cblxuICBmdW5jdGlvbiByZXNldFRyeUVudHJ5KGVudHJ5KSB7XG4gICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb24gfHwge307XG4gICAgcmVjb3JkLnR5cGUgPSBcIm5vcm1hbFwiO1xuICAgIGRlbGV0ZSByZWNvcmQuYXJnO1xuICAgIGVudHJ5LmNvbXBsZXRpb24gPSByZWNvcmQ7XG4gIH1cblxuICBmdW5jdGlvbiBDb250ZXh0KHRyeUxvY3NMaXN0KSB7XG4gICAgLy8gVGhlIHJvb3QgZW50cnkgb2JqZWN0IChlZmZlY3RpdmVseSBhIHRyeSBzdGF0ZW1lbnQgd2l0aG91dCBhIGNhdGNoXG4gICAgLy8gb3IgYSBmaW5hbGx5IGJsb2NrKSBnaXZlcyB1cyBhIHBsYWNlIHRvIHN0b3JlIHZhbHVlcyB0aHJvd24gZnJvbVxuICAgIC8vIGxvY2F0aW9ucyB3aGVyZSB0aGVyZSBpcyBubyBlbmNsb3NpbmcgdHJ5IHN0YXRlbWVudC5cbiAgICB0aGlzLnRyeUVudHJpZXMgPSBbeyB0cnlMb2M6IFwicm9vdFwiIH1dO1xuICAgIHRyeUxvY3NMaXN0LmZvckVhY2gocHVzaFRyeUVudHJ5LCB0aGlzKTtcbiAgICB0aGlzLnJlc2V0KHRydWUpO1xuICB9XG5cbiAgZXhwb3J0cy5rZXlzID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgdmFyIGtleXMgPSBbXTtcbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqZWN0KSB7XG4gICAgICBrZXlzLnB1c2goa2V5KTtcbiAgICB9XG4gICAga2V5cy5yZXZlcnNlKCk7XG5cbiAgICAvLyBSYXRoZXIgdGhhbiByZXR1cm5pbmcgYW4gb2JqZWN0IHdpdGggYSBuZXh0IG1ldGhvZCwgd2Uga2VlcFxuICAgIC8vIHRoaW5ncyBzaW1wbGUgYW5kIHJldHVybiB0aGUgbmV4dCBmdW5jdGlvbiBpdHNlbGYuXG4gICAgcmV0dXJuIGZ1bmN0aW9uIG5leHQoKSB7XG4gICAgICB3aGlsZSAoa2V5cy5sZW5ndGgpIHtcbiAgICAgICAgdmFyIGtleSA9IGtleXMucG9wKCk7XG4gICAgICAgIGlmIChrZXkgaW4gb2JqZWN0KSB7XG4gICAgICAgICAgbmV4dC52YWx1ZSA9IGtleTtcbiAgICAgICAgICBuZXh0LmRvbmUgPSBmYWxzZTtcbiAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBUbyBhdm9pZCBjcmVhdGluZyBhbiBhZGRpdGlvbmFsIG9iamVjdCwgd2UganVzdCBoYW5nIHRoZSAudmFsdWVcbiAgICAgIC8vIGFuZCAuZG9uZSBwcm9wZXJ0aWVzIG9mZiB0aGUgbmV4dCBmdW5jdGlvbiBvYmplY3QgaXRzZWxmLiBUaGlzXG4gICAgICAvLyBhbHNvIGVuc3VyZXMgdGhhdCB0aGUgbWluaWZpZXIgd2lsbCBub3QgYW5vbnltaXplIHRoZSBmdW5jdGlvbi5cbiAgICAgIG5leHQuZG9uZSA9IHRydWU7XG4gICAgICByZXR1cm4gbmV4dDtcbiAgICB9O1xuICB9O1xuXG4gIGZ1bmN0aW9uIHZhbHVlcyhpdGVyYWJsZSkge1xuICAgIGlmIChpdGVyYWJsZSkge1xuICAgICAgdmFyIGl0ZXJhdG9yTWV0aG9kID0gaXRlcmFibGVbaXRlcmF0b3JTeW1ib2xdO1xuICAgICAgaWYgKGl0ZXJhdG9yTWV0aG9kKSB7XG4gICAgICAgIHJldHVybiBpdGVyYXRvck1ldGhvZC5jYWxsKGl0ZXJhYmxlKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiBpdGVyYWJsZS5uZXh0ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgcmV0dXJuIGl0ZXJhYmxlO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWlzTmFOKGl0ZXJhYmxlLmxlbmd0aCkpIHtcbiAgICAgICAgdmFyIGkgPSAtMSwgbmV4dCA9IGZ1bmN0aW9uIG5leHQoKSB7XG4gICAgICAgICAgd2hpbGUgKCsraSA8IGl0ZXJhYmxlLmxlbmd0aCkge1xuICAgICAgICAgICAgaWYgKGhhc093bi5jYWxsKGl0ZXJhYmxlLCBpKSkge1xuICAgICAgICAgICAgICBuZXh0LnZhbHVlID0gaXRlcmFibGVbaV07XG4gICAgICAgICAgICAgIG5leHQuZG9uZSA9IGZhbHNlO1xuICAgICAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBuZXh0LnZhbHVlID0gdW5kZWZpbmVkO1xuICAgICAgICAgIG5leHQuZG9uZSA9IHRydWU7XG5cbiAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgfTtcblxuICAgICAgICByZXR1cm4gbmV4dC5uZXh0ID0gbmV4dDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZXR1cm4gYW4gaXRlcmF0b3Igd2l0aCBubyB2YWx1ZXMuXG4gICAgcmV0dXJuIHsgbmV4dDogZG9uZVJlc3VsdCB9O1xuICB9XG4gIGV4cG9ydHMudmFsdWVzID0gdmFsdWVzO1xuXG4gIGZ1bmN0aW9uIGRvbmVSZXN1bHQoKSB7XG4gICAgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogdHJ1ZSB9O1xuICB9XG5cbiAgQ29udGV4dC5wcm90b3R5cGUgPSB7XG4gICAgY29uc3RydWN0b3I6IENvbnRleHQsXG5cbiAgICByZXNldDogZnVuY3Rpb24oc2tpcFRlbXBSZXNldCkge1xuICAgICAgdGhpcy5wcmV2ID0gMDtcbiAgICAgIHRoaXMubmV4dCA9IDA7XG4gICAgICAvLyBSZXNldHRpbmcgY29udGV4dC5fc2VudCBmb3IgbGVnYWN5IHN1cHBvcnQgb2YgQmFiZWwnc1xuICAgICAgLy8gZnVuY3Rpb24uc2VudCBpbXBsZW1lbnRhdGlvbi5cbiAgICAgIHRoaXMuc2VudCA9IHRoaXMuX3NlbnQgPSB1bmRlZmluZWQ7XG4gICAgICB0aGlzLmRvbmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuZGVsZWdhdGUgPSBudWxsO1xuXG4gICAgICB0aGlzLm1ldGhvZCA9IFwibmV4dFwiO1xuICAgICAgdGhpcy5hcmcgPSB1bmRlZmluZWQ7XG5cbiAgICAgIHRoaXMudHJ5RW50cmllcy5mb3JFYWNoKHJlc2V0VHJ5RW50cnkpO1xuXG4gICAgICBpZiAoIXNraXBUZW1wUmVzZXQpIHtcbiAgICAgICAgZm9yICh2YXIgbmFtZSBpbiB0aGlzKSB7XG4gICAgICAgICAgLy8gTm90IHN1cmUgYWJvdXQgdGhlIG9wdGltYWwgb3JkZXIgb2YgdGhlc2UgY29uZGl0aW9uczpcbiAgICAgICAgICBpZiAobmFtZS5jaGFyQXQoMCkgPT09IFwidFwiICYmXG4gICAgICAgICAgICAgIGhhc093bi5jYWxsKHRoaXMsIG5hbWUpICYmXG4gICAgICAgICAgICAgICFpc05hTigrbmFtZS5zbGljZSgxKSkpIHtcbiAgICAgICAgICAgIHRoaXNbbmFtZV0gPSB1bmRlZmluZWQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcblxuICAgIHN0b3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kb25lID0gdHJ1ZTtcblxuICAgICAgdmFyIHJvb3RFbnRyeSA9IHRoaXMudHJ5RW50cmllc1swXTtcbiAgICAgIHZhciByb290UmVjb3JkID0gcm9vdEVudHJ5LmNvbXBsZXRpb247XG4gICAgICBpZiAocm9vdFJlY29yZC50eXBlID09PSBcInRocm93XCIpIHtcbiAgICAgICAgdGhyb3cgcm9vdFJlY29yZC5hcmc7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiB0aGlzLnJ2YWw7XG4gICAgfSxcblxuICAgIGRpc3BhdGNoRXhjZXB0aW9uOiBmdW5jdGlvbihleGNlcHRpb24pIHtcbiAgICAgIGlmICh0aGlzLmRvbmUpIHtcbiAgICAgICAgdGhyb3cgZXhjZXB0aW9uO1xuICAgICAgfVxuXG4gICAgICB2YXIgY29udGV4dCA9IHRoaXM7XG4gICAgICBmdW5jdGlvbiBoYW5kbGUobG9jLCBjYXVnaHQpIHtcbiAgICAgICAgcmVjb3JkLnR5cGUgPSBcInRocm93XCI7XG4gICAgICAgIHJlY29yZC5hcmcgPSBleGNlcHRpb247XG4gICAgICAgIGNvbnRleHQubmV4dCA9IGxvYztcblxuICAgICAgICBpZiAoY2F1Z2h0KSB7XG4gICAgICAgICAgLy8gSWYgdGhlIGRpc3BhdGNoZWQgZXhjZXB0aW9uIHdhcyBjYXVnaHQgYnkgYSBjYXRjaCBibG9jayxcbiAgICAgICAgICAvLyB0aGVuIGxldCB0aGF0IGNhdGNoIGJsb2NrIGhhbmRsZSB0aGUgZXhjZXB0aW9uIG5vcm1hbGx5LlxuICAgICAgICAgIGNvbnRleHQubWV0aG9kID0gXCJuZXh0XCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gISEgY2F1Z2h0O1xuICAgICAgfVxuXG4gICAgICBmb3IgKHZhciBpID0gdGhpcy50cnlFbnRyaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBlbnRyeSA9IHRoaXMudHJ5RW50cmllc1tpXTtcbiAgICAgICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb247XG5cbiAgICAgICAgaWYgKGVudHJ5LnRyeUxvYyA9PT0gXCJyb290XCIpIHtcbiAgICAgICAgICAvLyBFeGNlcHRpb24gdGhyb3duIG91dHNpZGUgb2YgYW55IHRyeSBibG9jayB0aGF0IGNvdWxkIGhhbmRsZVxuICAgICAgICAgIC8vIGl0LCBzbyBzZXQgdGhlIGNvbXBsZXRpb24gdmFsdWUgb2YgdGhlIGVudGlyZSBmdW5jdGlvbiB0b1xuICAgICAgICAgIC8vIHRocm93IHRoZSBleGNlcHRpb24uXG4gICAgICAgICAgcmV0dXJuIGhhbmRsZShcImVuZFwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChlbnRyeS50cnlMb2MgPD0gdGhpcy5wcmV2KSB7XG4gICAgICAgICAgdmFyIGhhc0NhdGNoID0gaGFzT3duLmNhbGwoZW50cnksIFwiY2F0Y2hMb2NcIik7XG4gICAgICAgICAgdmFyIGhhc0ZpbmFsbHkgPSBoYXNPd24uY2FsbChlbnRyeSwgXCJmaW5hbGx5TG9jXCIpO1xuXG4gICAgICAgICAgaWYgKGhhc0NhdGNoICYmIGhhc0ZpbmFsbHkpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnByZXYgPCBlbnRyeS5jYXRjaExvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmNhdGNoTG9jLCB0cnVlKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5wcmV2IDwgZW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmZpbmFsbHlMb2MpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIGlmIChoYXNDYXRjaCkge1xuICAgICAgICAgICAgaWYgKHRoaXMucHJldiA8IGVudHJ5LmNhdGNoTG9jKSB7XG4gICAgICAgICAgICAgIHJldHVybiBoYW5kbGUoZW50cnkuY2F0Y2hMb2MsIHRydWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIGlmIChoYXNGaW5hbGx5KSB7XG4gICAgICAgICAgICBpZiAodGhpcy5wcmV2IDwgZW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmZpbmFsbHlMb2MpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcInRyeSBzdGF0ZW1lbnQgd2l0aG91dCBjYXRjaCBvciBmaW5hbGx5XCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG5cbiAgICBhYnJ1cHQ6IGZ1bmN0aW9uKHR5cGUsIGFyZykge1xuICAgICAgZm9yICh2YXIgaSA9IHRoaXMudHJ5RW50cmllcy5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgICB2YXIgZW50cnkgPSB0aGlzLnRyeUVudHJpZXNbaV07XG4gICAgICAgIGlmIChlbnRyeS50cnlMb2MgPD0gdGhpcy5wcmV2ICYmXG4gICAgICAgICAgICBoYXNPd24uY2FsbChlbnRyeSwgXCJmaW5hbGx5TG9jXCIpICYmXG4gICAgICAgICAgICB0aGlzLnByZXYgPCBlbnRyeS5maW5hbGx5TG9jKSB7XG4gICAgICAgICAgdmFyIGZpbmFsbHlFbnRyeSA9IGVudHJ5O1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChmaW5hbGx5RW50cnkgJiZcbiAgICAgICAgICAodHlwZSA9PT0gXCJicmVha1wiIHx8XG4gICAgICAgICAgIHR5cGUgPT09IFwiY29udGludWVcIikgJiZcbiAgICAgICAgICBmaW5hbGx5RW50cnkudHJ5TG9jIDw9IGFyZyAmJlxuICAgICAgICAgIGFyZyA8PSBmaW5hbGx5RW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAvLyBJZ25vcmUgdGhlIGZpbmFsbHkgZW50cnkgaWYgY29udHJvbCBpcyBub3QganVtcGluZyB0byBhXG4gICAgICAgIC8vIGxvY2F0aW9uIG91dHNpZGUgdGhlIHRyeS9jYXRjaCBibG9jay5cbiAgICAgICAgZmluYWxseUVudHJ5ID0gbnVsbDtcbiAgICAgIH1cblxuICAgICAgdmFyIHJlY29yZCA9IGZpbmFsbHlFbnRyeSA/IGZpbmFsbHlFbnRyeS5jb21wbGV0aW9uIDoge307XG4gICAgICByZWNvcmQudHlwZSA9IHR5cGU7XG4gICAgICByZWNvcmQuYXJnID0gYXJnO1xuXG4gICAgICBpZiAoZmluYWxseUVudHJ5KSB7XG4gICAgICAgIHRoaXMubWV0aG9kID0gXCJuZXh0XCI7XG4gICAgICAgIHRoaXMubmV4dCA9IGZpbmFsbHlFbnRyeS5maW5hbGx5TG9jO1xuICAgICAgICByZXR1cm4gQ29udGludWVTZW50aW5lbDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHRoaXMuY29tcGxldGUocmVjb3JkKTtcbiAgICB9LFxuXG4gICAgY29tcGxldGU6IGZ1bmN0aW9uKHJlY29yZCwgYWZ0ZXJMb2MpIHtcbiAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJ0aHJvd1wiKSB7XG4gICAgICAgIHRocm93IHJlY29yZC5hcmc7XG4gICAgICB9XG5cbiAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJicmVha1wiIHx8XG4gICAgICAgICAgcmVjb3JkLnR5cGUgPT09IFwiY29udGludWVcIikge1xuICAgICAgICB0aGlzLm5leHQgPSByZWNvcmQuYXJnO1xuICAgICAgfSBlbHNlIGlmIChyZWNvcmQudHlwZSA9PT0gXCJyZXR1cm5cIikge1xuICAgICAgICB0aGlzLnJ2YWwgPSB0aGlzLmFyZyA9IHJlY29yZC5hcmc7XG4gICAgICAgIHRoaXMubWV0aG9kID0gXCJyZXR1cm5cIjtcbiAgICAgICAgdGhpcy5uZXh0ID0gXCJlbmRcIjtcbiAgICAgIH0gZWxzZSBpZiAocmVjb3JkLnR5cGUgPT09IFwibm9ybWFsXCIgJiYgYWZ0ZXJMb2MpIHtcbiAgICAgICAgdGhpcy5uZXh0ID0gYWZ0ZXJMb2M7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH0sXG5cbiAgICBmaW5pc2g6IGZ1bmN0aW9uKGZpbmFsbHlMb2MpIHtcbiAgICAgIGZvciAodmFyIGkgPSB0aGlzLnRyeUVudHJpZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyAtLWkpIHtcbiAgICAgICAgdmFyIGVudHJ5ID0gdGhpcy50cnlFbnRyaWVzW2ldO1xuICAgICAgICBpZiAoZW50cnkuZmluYWxseUxvYyA9PT0gZmluYWxseUxvYykge1xuICAgICAgICAgIHRoaXMuY29tcGxldGUoZW50cnkuY29tcGxldGlvbiwgZW50cnkuYWZ0ZXJMb2MpO1xuICAgICAgICAgIHJlc2V0VHJ5RW50cnkoZW50cnkpO1xuICAgICAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcblxuICAgIFwiY2F0Y2hcIjogZnVuY3Rpb24odHJ5TG9jKSB7XG4gICAgICBmb3IgKHZhciBpID0gdGhpcy50cnlFbnRyaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBlbnRyeSA9IHRoaXMudHJ5RW50cmllc1tpXTtcbiAgICAgICAgaWYgKGVudHJ5LnRyeUxvYyA9PT0gdHJ5TG9jKSB7XG4gICAgICAgICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb247XG4gICAgICAgICAgaWYgKHJlY29yZC50eXBlID09PSBcInRocm93XCIpIHtcbiAgICAgICAgICAgIHZhciB0aHJvd24gPSByZWNvcmQuYXJnO1xuICAgICAgICAgICAgcmVzZXRUcnlFbnRyeShlbnRyeSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aHJvd247XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gVGhlIGNvbnRleHQuY2F0Y2ggbWV0aG9kIG11c3Qgb25seSBiZSBjYWxsZWQgd2l0aCBhIGxvY2F0aW9uXG4gICAgICAvLyBhcmd1bWVudCB0aGF0IGNvcnJlc3BvbmRzIHRvIGEga25vd24gY2F0Y2ggYmxvY2suXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJpbGxlZ2FsIGNhdGNoIGF0dGVtcHRcIik7XG4gICAgfSxcblxuICAgIGRlbGVnYXRlWWllbGQ6IGZ1bmN0aW9uKGl0ZXJhYmxlLCByZXN1bHROYW1lLCBuZXh0TG9jKSB7XG4gICAgICB0aGlzLmRlbGVnYXRlID0ge1xuICAgICAgICBpdGVyYXRvcjogdmFsdWVzKGl0ZXJhYmxlKSxcbiAgICAgICAgcmVzdWx0TmFtZTogcmVzdWx0TmFtZSxcbiAgICAgICAgbmV4dExvYzogbmV4dExvY1xuICAgICAgfTtcblxuICAgICAgaWYgKHRoaXMubWV0aG9kID09PSBcIm5leHRcIikge1xuICAgICAgICAvLyBEZWxpYmVyYXRlbHkgZm9yZ2V0IHRoZSBsYXN0IHNlbnQgdmFsdWUgc28gdGhhdCB3ZSBkb24ndFxuICAgICAgICAvLyBhY2NpZGVudGFsbHkgcGFzcyBpdCBvbiB0byB0aGUgZGVsZWdhdGUuXG4gICAgICAgIHRoaXMuYXJnID0gdW5kZWZpbmVkO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gQ29udGludWVTZW50aW5lbDtcbiAgICB9XG4gIH07XG5cbiAgLy8gUmVnYXJkbGVzcyBvZiB3aGV0aGVyIHRoaXMgc2NyaXB0IGlzIGV4ZWN1dGluZyBhcyBhIENvbW1vbkpTIG1vZHVsZVxuICAvLyBvciBub3QsIHJldHVybiB0aGUgcnVudGltZSBvYmplY3Qgc28gdGhhdCB3ZSBjYW4gZGVjbGFyZSB0aGUgdmFyaWFibGVcbiAgLy8gcmVnZW5lcmF0b3JSdW50aW1lIGluIHRoZSBvdXRlciBzY29wZSwgd2hpY2ggYWxsb3dzIHRoaXMgbW9kdWxlIHRvIGJlXG4gIC8vIGluamVjdGVkIGVhc2lseSBieSBgYmluL3JlZ2VuZXJhdG9yIC0taW5jbHVkZS1ydW50aW1lIHNjcmlwdC5qc2AuXG4gIHJldHVybiBleHBvcnRzO1xuXG59KFxuICAvLyBJZiB0aGlzIHNjcmlwdCBpcyBleGVjdXRpbmcgYXMgYSBDb21tb25KUyBtb2R1bGUsIHVzZSBtb2R1bGUuZXhwb3J0c1xuICAvLyBhcyB0aGUgcmVnZW5lcmF0b3JSdW50aW1lIG5hbWVzcGFjZS4gT3RoZXJ3aXNlIGNyZWF0ZSBhIG5ldyBlbXB0eVxuICAvLyBvYmplY3QuIEVpdGhlciB3YXksIHRoZSByZXN1bHRpbmcgb2JqZWN0IHdpbGwgYmUgdXNlZCB0byBpbml0aWFsaXplXG4gIC8vIHRoZSByZWdlbmVyYXRvclJ1bnRpbWUgdmFyaWFibGUgYXQgdGhlIHRvcCBvZiB0aGlzIGZpbGUuXG4gIHR5cGVvZiBtb2R1bGUgPT09IFwib2JqZWN0XCIgPyBtb2R1bGUuZXhwb3J0cyA6IHt9XG4pKTtcblxudHJ5IHtcbiAgcmVnZW5lcmF0b3JSdW50aW1lID0gcnVudGltZTtcbn0gY2F0Y2ggKGFjY2lkZW50YWxTdHJpY3RNb2RlKSB7XG4gIC8vIFRoaXMgbW9kdWxlIHNob3VsZCBub3QgYmUgcnVubmluZyBpbiBzdHJpY3QgbW9kZSwgc28gdGhlIGFib3ZlXG4gIC8vIGFzc2lnbm1lbnQgc2hvdWxkIGFsd2F5cyB3b3JrIHVubGVzcyBzb21ldGhpbmcgaXMgbWlzY29uZmlndXJlZC4gSnVzdFxuICAvLyBpbiBjYXNlIHJ1bnRpbWUuanMgYWNjaWRlbnRhbGx5IHJ1bnMgaW4gc3RyaWN0IG1vZGUsIHdlIGNhbiBlc2NhcGVcbiAgLy8gc3RyaWN0IG1vZGUgdXNpbmcgYSBnbG9iYWwgRnVuY3Rpb24gY2FsbC4gVGhpcyBjb3VsZCBjb25jZWl2YWJseSBmYWlsXG4gIC8vIGlmIGEgQ29udGVudCBTZWN1cml0eSBQb2xpY3kgZm9yYmlkcyB1c2luZyBGdW5jdGlvbiwgYnV0IGluIHRoYXQgY2FzZVxuICAvLyB0aGUgcHJvcGVyIHNvbHV0aW9uIGlzIHRvIGZpeCB0aGUgYWNjaWRlbnRhbCBzdHJpY3QgbW9kZSBwcm9ibGVtLiBJZlxuICAvLyB5b3UndmUgbWlzY29uZmlndXJlZCB5b3VyIGJ1bmRsZXIgdG8gZm9yY2Ugc3RyaWN0IG1vZGUgYW5kIGFwcGxpZWQgYVxuICAvLyBDU1AgdG8gZm9yYmlkIEZ1bmN0aW9uLCBhbmQgeW91J3JlIG5vdCB3aWxsaW5nIHRvIGZpeCBlaXRoZXIgb2YgdGhvc2VcbiAgLy8gcHJvYmxlbXMsIHBsZWFzZSBkZXRhaWwgeW91ciB1bmlxdWUgcHJlZGljYW1lbnQgaW4gYSBHaXRIdWIgaXNzdWUuXG4gIEZ1bmN0aW9uKFwiclwiLCBcInJlZ2VuZXJhdG9yUnVudGltZSA9IHJcIikocnVudGltZSk7XG59XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0LTIwMjMgRGVuaXMgUHVzaGthcmV2XG5cblBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbm9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbmluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbnRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbmNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW5cbmFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG5USEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG5JTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbkZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbk9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU5cblRIRSBTT0ZUV0FSRS5cbiAqLztcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuZGVzY3JpcHRpb24nKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuYXN5bmMtaXRlcmF0b3InKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wubWF0Y2gtYWxsJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuZmxhdCcpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LmZsYXQtbWFwJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkucmV2ZXJzZScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LnNvcnQnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS51bnNjb3BhYmxlcy5mbGF0Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkudW5zY29wYWJsZXMuZmxhdC1tYXAnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS1idWZmZXIuY29uc3RydWN0b3InKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS1idWZmZXIuc2xpY2UnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5nbG9iYWwtdGhpcycpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmpzb24uc3RyaW5naWZ5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMub2JqZWN0LmZyb20tZW50cmllcycpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnN0cmluZy5tYXRjaC1hbGwnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcucmVwbGFjZScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnN0cmluZy50cmltJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0tZW5kJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0tc3RhcnQnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5mbG9hdDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZmxvYXQ2NC1hcnJheScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmludDgtYXJyYXknKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQxNi1hcnJheScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmludDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDgtYXJyYXknKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS51aW50OC1jbGFtcGVkLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDE2LWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZnJvbScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5Lm9mJyk7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbmltcG9ydCAnQGx5bngtanMvaW9zLXBvbHlmaWxsJztcbmltcG9ydCAnQGx5bngtanMvaW9zLXBvbHlmaWxsLXByb21pc2UnO1xuaW1wb3J0ICdyZWdlbmVyYXRvci1ydW50aW1lL3J1bnRpbWUnO1xuaW1wb3J0ICcuL2luZGV4LmNhcmQnO1xuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbi8vIEdldCB0aGUgZ2xvYmFsIHZhcmlhYmxlIG9mIHRoZSBjdXJyZW50IEpTIHJ1bnRpbWUuXG5jb25zdCBfZ2xvYmFsID0gKGZ1bmN0aW9uICgpIHtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV2YWxcbiAgcmV0dXJuIHRoaXMgfHwgKDAsIGV2YWwpKCd0aGlzJyk7XG59KSgpO1xuZXhwb3J0IGRlZmF1bHQgX2dsb2JhbDtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5leHBvcnQgZnVuY3Rpb24gaGFzUHJvcGVydHkob2JqZWN0LCBwcm9wZXJ0eSk6IGJvb2xlYW4ge1xuICAvLyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKE9iamVjdC5nZXRQcm90b3R5cGVPZihvYmplY3QpLCBwcm9wZXJ0eSlcbiAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QgfHwge30sIHByb3BlcnR5KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldERhdGFUeXBlKGRhdGE6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IHR5cGUgPSB0eXBlb2YgZGF0YTtcbiAgaWYgKHR5cGUgIT09ICdvYmplY3QnKSByZXR1cm4gdHlwZTtcbiAgaWYgKEFycmF5LmlzQXJyYXkoZGF0YSkpIHJldHVybiAnYXJyYXknO1xuICBpZiAoZGF0YSA9PSBudWxsKSByZXR1cm4gJ251bGwnO1xuICBpZiAoZGF0YSBpbnN0YW5jZW9mIERhdGUpIHJldHVybiAnZGF0ZSc7XG4gIGlmIChkYXRhIGluc3RhbmNlb2YgUmVnRXhwKSByZXR1cm4gJ3JlZ0V4cCc7XG4gIHJldHVybiAnb2JqZWN0Jztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzU3RyaW5nKHZhbDogdW5rbm93bik6IHZhbCBpcyBzdHJpbmcge1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ3N0cmluZyc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc09iamVjdCh2YWw6IHVua25vd24pOiBib29sZWFuIHtcbiAgcmV0dXJuIGdldERhdGFUeXBlKHZhbCkgPT09ICdvYmplY3QnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNGdW5jdGlvbihvYmo6IHVua25vd24pOiBvYmogaXMgQW55RnVuY3Rpb24ge1xuICBjb25zdCBkYXRhVHlwZSA9IGdldERhdGFUeXBlKG9iaik7XG4gIHJldHVybiBkYXRhVHlwZSA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQXJyYXkoYXJyYXk6IHVua25vd24pOiBhcnJheSBpcyBBcnJheTx1bmtub3duPiB7XG4gIHJldHVybiBnZXREYXRhVHlwZShhcnJheSkgPT09ICdhcnJheSc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc051bGwobzogdW5rbm93bik6IG8gaXMgbnVsbCB7XG4gIHJldHVybiBvID09PSBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNVbmRlZmluZWQobzogdW5rbm93bik6IG8gaXMgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIG8gPT09IHZvaWQgMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTnVsbE9yVW5kZWYobzogdW5rbm93bik6IG8gaXMgbnVsbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBpc1VuZGVmaW5lZChvKSB8fCBpc051bGwobyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0Vycm9yKG86IHVua25vd24pOiBvIGlzIEVycm9yIHtcbiAgc3dpdGNoIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwobykpIHtcbiAgICBjYXNlICdbb2JqZWN0IEVycm9yXSc6XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICBjYXNlICdbb2JqZWN0IEV4Y2VwdGlvbl0nOlxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgY2FzZSAnW29iamVjdCBET01FeGNlcHRpb25dJzpcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gaXNJbnN0YW5jZU9mKG8sIEVycm9yKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNJbnN0YW5jZU9mPFQgZXh0ZW5kcyBGdW5jdGlvbj4obzogdW5rbm93biwgYmFzZTogVCk6IG8gaXMgVCB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIG8gaW5zdGFuY2VvZiBiYXNlO1xuICB9IGNhdGNoIChfZSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgVGhpcmRTY3JpcHRFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgdHlwZTogc3RyaW5nO1xuICBjb25zdHJ1Y3Rvcihtc2c6IGFueSkge1xuICAgIHN1cGVyKGAke21zZ31gKTtcbiAgICB0aGlzLnR5cGUgPSAnVGhpcmRTY3JpcHRFcnJvcic7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEFwcFNlcnZpY2VTZGtLbm93bkVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICB0eXBlOiBzdHJpbmc7XG4gIGNvbnN0cnVjdG9yKG1zZykge1xuICAgIHN1cGVyKGBBUFAtU0VSVklDRS1TREs6ICsgJHttc2d9YCk7XG4gICAgdGhpcy50eXBlID0gJ0FwcFNlcnZpY2VTZGtLbm93bkVycm9yJztcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3VpZCgpOiBzdHJpbmcge1xuICByZXR1cm4gJ3h4eHh4eHh4LXh4eHgtNHh4eC15eHh4LXh4eHh4eHh4eHh4eCcucmVwbGFjZSgvW3h5XS9nLCAoY2hhcikgPT4ge1xuICAgIGNvbnN0IHJhbmQgPSAoMTYgKiBNYXRoLnJhbmRvbSgpKSB8IDA7XG4gICAgcmV0dXJuIChjaGFyID09PSAneCcgPyByYW5kIDogKDMgJiByYW5kKSB8IDgpLnRvU3RyaW5nKDE2KTtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub29wKCk6IHZvaWQge31cblxuZXhwb3J0IGZ1bmN0aW9uIGZvckVhY2hSaWdodDxUPihhcnI6IEFycmF5PFQ+LCBjYjogKHZhbHVlOiBUKSA9PiB2b2lkKTogdm9pZCB7XG4gIGlmIChBcnJheS5pc0FycmF5KGFycikpIHtcbiAgICBsZXQgbGVuID0gYXJyLmxlbmd0aDtcbiAgICBmb3IgKGxldCBpbmRleCA9IGxlbiAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICAgIGNiKGFycltpbmRleF0pO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ2ZvckVhY2hSaWdodCBFUlJPUjogZmlyc3QgcGFyYW1zIG11c3QgYmUgYXJyYXkuJyk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGxiYWNrTWVyZ2UoX2Nicyk6IHZvaWQge1xuICBpZiAoQXJyYXkuaXNBcnJheShfY2JzKSkge1xuICAgIGZvciAobGV0IGkgPSAwLCBsZW4gPSBfY2JzLmxlbmd0aDsgaSA8IGxlbjsgKytpKSB7XG4gICAgICBfY2JzW2ldKCk7XG4gICAgfVxuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IHR5cGUgRXJyb3JOYW1lID1cbiAgfCAnSU5URVJOQUxfUEFSU0VfRVJST1InXG4gIHwgJ0lOVEVSTkFMX1JVTlRJTUVfRVJST1InXG4gIHwgJ1VTRVJfVkFMSURBVEVfRVJST1InXG4gIHwgJ1VTRVJfUlVOVElNRV9FUlJPUidcbiAgfCAnREFUQV9DSEFOR0VfSEFORExFX0VSUk9SJ1xuICB8ICdJTlZPS0VfRVJST1InO1xuXG5leHBvcnQgdHlwZSBFcnJvcktpbmQgPSAnSU5URVJOQUxfRVJST1InIHwgJ1VTRVJfRVJST1InO1xuZXhwb3J0IHR5cGUgRXJyb3JFbnYgPSAnU0VSVklDRSc7XG5cbi8qKlxuICogVGhlIGVudW0gdmFsdWVzIHNob3VsZCBiZSBzeW5jIHdpdGggYGx5bnhfZXJyb3IuaGAuXG4gKi9cbmV4cG9ydCBjb25zdCBlbnVtIEx5bnhFcnJvckxldmVsIHtcbiAgRmF0YWwgPSAwLFxuICBFcnJvcixcbiAgV2Fybixcbn1cblxuZXhwb3J0IGFic3RyYWN0IGNsYXNzIEJhc2VFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgYWJzdHJhY3Qga2luZDogRXJyb3JLaW5kO1xuICBhYnN0cmFjdCBuYW1lOiBFcnJvck5hbWU7XG4gIGVudj86IEVycm9yRW52O1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlOiBzdHJpbmcsIHN0YWNrPzogc3RyaW5nKSB7XG4gICAgc3VwZXIobWVzc2FnZSk7XG4gICAgaWYgKHN0YWNrKSB7XG4gICAgICB0aGlzLnN0YWNrID0gc3RhY2s7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBJbnRlcm5hbEVycm9yIGV4dGVuZHMgQmFzZUVycm9yIHtcbiAga2luZCA9ICdJTlRFUk5BTF9FUlJPUicgYXMgY29uc3Q7XG59XG5cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBVc2VyRXJyb3IgZXh0ZW5kcyBCYXNlRXJyb3Ige1xuICBraW5kID0gJ1VTRVJfRVJST1InIGFzIGNvbnN0O1xufVxuXG5leHBvcnQgY2xhc3MgVXNlclZhbGlkYXRlRXJyb3IgZXh0ZW5kcyBVc2VyRXJyb3Ige1xuICBuYW1lID0gJ1VTRVJfVkFMSURBVEVfRVJST1InIGFzIGNvbnN0O1xufVxuXG4vKiogZXJyb3IgY29tZXMgZm9ybSB1c2UgY29kZSAqL1xuZXhwb3J0IGNsYXNzIFVzZXJSdW50aW1lRXJyb3IgZXh0ZW5kcyBVc2VyRXJyb3Ige1xuICBuYW1lID0gJ1VTRVJfUlVOVElNRV9FUlJPUicgYXMgY29uc3Q7XG59XG5cbi8qKlxuICogZXJyb3IgZnJvbSBpbnRlcm5hbCBmcmFtZXdvcmtcbiAqL1xuZXhwb3J0IGNsYXNzIEludGVybmFsUnVudGltZUVycm9yIGV4dGVuZHMgSW50ZXJuYWxFcnJvciB7XG4gIG5hbWUgPSAnSU5URVJOQUxfUlVOVElNRV9FUlJPUicgYXMgY29uc3Q7XG59XG5cbi8qKlxuICogZXJyb3IgZnJvbSBsZXB1c05HXG4gKi9cbmV4cG9ydCBjbGFzcyBJbnRlcm5hbExlcHVzTmdFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgbmFtZTogc3RyaW5nO1xuICBzdGFjazogc3RyaW5nO1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlOiBzdHJpbmcsIHN0YWNrPzogc3RyaW5nKSB7XG4gICAgc3VwZXIobWVzc2FnZSk7XG4gICAgaWYgKHN0YWNrKSB7XG4gICAgICB0aGlzLnN0YWNrID0gc3RhY2s7XG4gICAgfVxuICB9XG59XG5cbi8qKiBlcnJvciBjb21lcyBmcm9tIGpzYiBpbnZva2UgICovXG5leHBvcnQgY2xhc3MgSW52b2tlRXJyb3IgZXh0ZW5kcyBJbnRlcm5hbEVycm9yIHtcbiAgbmFtZSA9ICdJTlZPS0VfRVJST1InIGFzIGNvbnN0O1xufVxuXG5leHBvcnQgY2xhc3MgQXBwU2VydmljZUVuZ2luZUtub3duRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIHR5cGU6IHN0cmluZztcbiAgY29uc3RydWN0b3IobXNnKSB7XG4gICAgc3VwZXIoYEFQUC1TRVJWSUNFLUVuZ2luZTogJHttc2d9YCk7XG4gICAgdGhpcy50eXBlID0gJ0FwcFNlcnZpY2VFbmdpbmVLbm93bkVycm9yJztcbiAgfVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIHNvdXJjZU1hcFJlbGVhc2VPYmoge1xuICBuYW1lOiBzdHJpbmc7XG4gIHN0YWNrOiBzdHJpbmc7IC8vIGRldGFpbCBzdGFjayBvZiBlcnJvclxuICBtZXNzYWdlOiBzdHJpbmc7IC8vIHRoZSBzb3VyY2VNYXBSZWxlYXNlSWQsIHN1Y2ggYXMgXCJkNzMxNjAxMTllZjdlNzc3NzYyNDZjYWNhMmE3Yjk4ZVwiXG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfRU5UUlkgPSAnX19DYXJkX18nO1xuZXhwb3J0IGNvbnN0IEFQUF9TRVJWSUNFX05BTUUgPSAnYXBwLXNlcnZpY2UuanMnO1xuZXhwb3J0IGNvbnN0IFNPVVJDRV9NQVBfUkVMRUFTRV9FUlJPUl9OQU1FID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuZXhwb3J0IGludGVyZmFjZSBSVU5fVFlQRSB7XG4gIGZpbGVuYW1lOiBzdHJpbmc7XG4gIC8qKiBSZXBsYWNlIHRoZSBjb2RlIHdpdGggdGhlIGNvcnJlc3BvbmRpbmcgY29tbWl0SGFzaCBhZnRlciBjb21waWxhdGlvbiAqL1xuICBzbG90OiBzdHJpbmc7XG5cbiAgLyoqIHNvdXJjZW1hcCByZWxlYXNlIGZvciBrZXJuZWwgKi9cbiAgcmVsZWFzZTogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgTFlOWF9DT1JFOiBSVU5fVFlQRSA9IHtcbiAgZmlsZW5hbWU6ICdseW54X2NvcmUnLFxuICBzbG90OiBfX0NPTU1JVF9IQVNIX18sXG4gIHJlbGVhc2U6IF9fQlVJTERfVkVSU0lPTl9fLFxufTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG4vKipcbiAqIFRoZSBTdWJqZWN0IGludGVyZmFjZSBkZWNsYXJlcyBhIHNldCBvZiBtZXRob2RzIGZvciBtYW5hZ2luZyBzdWJzY3JpYmVycy5cbiAqL1xuaW50ZXJmYWNlIFN1YmplY3Qge1xuICByZWdpc3Rlck9ic2VydmVyKG9ic2VydmVyOiBGdW5jdGlvbik6IHZvaWQ7XG4gIHJlbW92ZU9ic2VydmVyKG9ic2VydmVyOiBGdW5jdGlvbik6IHZvaWQ7XG4gIG5vdGlmeURhdGFDaGFuZ2UodmFsdWU6IGFueSk6IHZvaWQ7XG59XG5cbi8qKlxuICogVGhlIFN1YmplY3Qgb3ducyBzb21lIGltcG9ydGFudCBzdGF0ZSBhbmQgbm90aWZpZXMgb2JzZXJ2ZXJzIHdoZW4gdGhlIHN0YXRlXG4gKiBjaGFuZ2VzLlxuICovXG5jbGFzcyBTaGFyZURhdGFTdWJqZWN0IGltcGxlbWVudHMgU3ViamVjdCB7XG4gIC8qKlxuICAgKiBAdHlwZSB7bnVtYmVyfSBGb3IgdGhlIHNha2Ugb2Ygc2ltcGxpY2l0eSwgdGhlIFN1YmplY3QncyBzdGF0ZSwgZXNzZW50aWFsXG4gICAqIHRvIGFsbCBzdWJzY3JpYmVycywgaXMgc3RvcmVkIGluIHRoaXMgdmFyaWFibGUuXG4gICAqL1xuICBwdWJsaWMgc3RhdGU6IG51bWJlcjtcblxuICAvKipcbiAgICogQHR5cGUge09ic2VydmVyW119IExpc3Qgb2Ygc3Vic2NyaWJlcnMuXG4gICAqXG4gICAqL1xuICBwcml2YXRlIG9ic2VydmVyc0Z1bmM6IEZ1bmN0aW9uW10gPSBbXTtcblxuICAvKipcbiAgICogVGhlIHN1YnNjcmlwdGlvbiBtYW5hZ2VtZW50IG1ldGhvZHMuXG4gICAqL1xuICBwdWJsaWMgcmVnaXN0ZXJPYnNlcnZlcihvYnNlcnZlcjogRnVuY3Rpb24pOiB2b2lkIHtcbiAgICBjb25zdCBpc0V4aXN0ID0gdGhpcy5vYnNlcnZlcnNGdW5jLmluY2x1ZGVzKG9ic2VydmVyKTtcbiAgICBpZiAoaXNFeGlzdCkge1xuICAgICAgcmV0dXJuIG5hdGl2ZUNvbnNvbGUubG9nKCdTdWJqZWN0OiBPYnNlcnZlciBoYXMgYmVlbiBhdHRhY2hlZCBhbHJlYWR5LicpO1xuICAgIH1cbiAgICB0aGlzLm9ic2VydmVyc0Z1bmMucHVzaChvYnNlcnZlcik7XG4gIH1cblxuICBwdWJsaWMgcmVtb3ZlT2JzZXJ2ZXIob2JzZXJ2ZXI6IEZ1bmN0aW9uKTogdm9pZCB7XG4gICAgLy8gbmF0aXZlQ29uc29sZS5sb2coJ1N1YmplY3Q6IE5vbmV4aXN0ZW50IG9ic2VydmVyLicpO1xuICAgIGNvbnN0IG9ic2VydmVySW5kZXggPSB0aGlzLm9ic2VydmVyc0Z1bmMuaW5kZXhPZihvYnNlcnZlcik7XG4gICAgaWYgKG9ic2VydmVySW5kZXggPT09IC0xKSB7XG4gICAgICByZXR1cm4gbmF0aXZlQ29uc29sZS5sb2coJ1N1YmplY3Q6IE5vbmV4aXN0ZW50IG9ic2VydmVyLicpO1xuICAgIH1cblxuICAgIHRoaXMub2JzZXJ2ZXJzRnVuYy5zcGxpY2Uob2JzZXJ2ZXJJbmRleCwgMSk7XG4gICAgLy8gICBuYXRpdmVDb25zb2xlLmxvZygnU3ViamVjdDogRGV0YWNoZWQgYW4gb2JzZXJ2ZXIuJyk7XG4gIH1cblxuICBwdWJsaWMgbm90aWZ5RGF0YUNoYW5nZSh2YWx1ZTogYW55KTogdm9pZCB7XG4gICAgdGhpcy5vYnNlcnZlcnNGdW5jLmZvckVhY2goKHRvT2JzZXJ2ZXIpID0+IHtcbiAgICAgIGlmICh0eXBlb2YgdG9PYnNlcnZlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHRvT2JzZXJ2ZXIodmFsdWUpO1xuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgIG5hdGl2ZUNvbnNvbGUubG9nKFxuICAgICAgICAgICAgJ1NoYXJlZERhdGEgY2hhbmdlIGFuZCBub3RpZnlEYXRhQ2hhbmdlIGVycm9yIGluZm86JyArIGVycm9yXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG5cbmV4cG9ydCB7IFNoYXJlRGF0YVN1YmplY3QgfTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBERUZBVUxUX0VOVFJZIH0gZnJvbSAnLi9jb25zdGFudHMnO1xuaW1wb3J0IHsgU2hhcmVEYXRhU3ViamVjdCB9IGZyb20gJy4uL21vZHVsZXMvc2hhcmVkRGF0YS9TaGFyZURhdGFTdWJqZWN0JztcbmltcG9ydCB7IG5hdGl2ZUdsb2JhbCBhcyBfZ2xvYmFsIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgTHlueE5hcGlMb2FkZXIgfSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5cbi8vIGZvciBjYXJkLlxuX2dsb2JhbC5tdWx0aUFwcHMgPSB7fTtcbl9nbG9iYWwuY3VycmVudEFwcElkID0gJyc7XG5fZ2xvYmFsLmdsb2JDb21wb25lbnRSZWdpc3RQYXRoID0gJyc7XG5fZ2xvYmFsLnNoYXJlZERhdGEgPSB7fTtcbl9nbG9iYWwuZ2xvYkR5bmFtaWNDb21wb25lbnRFbnRyeSA9IERFRkFVTFRfRU5UUlk7XG5cbl9nbG9iYWwuc2hhcmVEYXRhU3ViamVjdCA9IG5ldyBTaGFyZURhdGFTdWJqZWN0KCk7XG5cbl9nbG9iYWwuVGFyb0x5bnggPSB7fTtcbi8vIGJ1bmRsZSBydW4gd2l0aCBubyBldmFsXG5fZ2xvYmFsLmJ1bmRsZVN1cHBvcnRMb2FkU2NyaXB0ID0gdHJ1ZTtcbi8vIGZvciBuYXBpXG5fZ2xvYmFsLmdldE5hcGlMb2FkZXIgPSAoKTogTHlueE5hcGlMb2FkZXIgfCB1bmRlZmluZWQgPT4ge1xuICByZXR1cm4gX2dsb2JhbC5fX2x5bnhOYXBpTG9hZGVyO1xufTtcblxuZXhwb3J0IGNvbnN0IHsgbG9hZFNjcmlwdCB9ID0gX2dsb2JhbDtcbmV4cG9ydCBkZWZhdWx0IF9nbG9iYWw7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxubGV0IGlzTmF0aXZlQ29uc29sZUhhc0FMb2c6IGJvb2xlYW4gfCB1bmRlZmluZWQ7XG5cbmV4cG9ydCBmdW5jdGlvbiBhbG9nKHN0cjogc3RyaW5nKSB7XG4gIGlmICghX19PUEVOX0lOVEVSTkFMX0xPR19fKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChpc05hdGl2ZUNvbnNvbGVIYXNBTG9nID09PSB1bmRlZmluZWQpIHtcbiAgICBpc05hdGl2ZUNvbnNvbGVIYXNBTG9nID0gdHlwZW9mIG5hdGl2ZUNvbnNvbGUuYWxvZyA9PT0gJ2Z1bmN0aW9uJztcbiAgfVxuICBpZiAoaXNOYXRpdmVDb25zb2xlSGFzQUxvZykge1xuICAgIG5hdGl2ZUNvbnNvbGUuYWxvZygnW0x5bnhKU1NES10nICsgc3RyKTtcbiAgfVxufVxuXG5sZXQgaXNOYXRpdmVDb25zb2xlSGFzUmVwb3J0OiBib29sZWFuIHwgdW5kZWZpbmVkO1xuXG5leHBvcnQgZnVuY3Rpb24gcmVwb3J0KHN0cjogc3RyaW5nKSB7XG4gIGlmICghX19PUEVOX0lOVEVSTkFMX0xPR19fKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChpc05hdGl2ZUNvbnNvbGVIYXNSZXBvcnQgPT09IHVuZGVmaW5lZCkge1xuICAgIGlzTmF0aXZlQ29uc29sZUhhc1JlcG9ydCA9IHR5cGVvZiBuYXRpdmVDb25zb2xlLnJlcG9ydCA9PT0gJ2Z1bmN0aW9uJztcbiAgfVxuICBpZiAoaXNOYXRpdmVDb25zb2xlSGFzUmVwb3J0KSB7XG4gICAgbmF0aXZlQ29uc29sZS5yZXBvcnQoJ1tMeW54SlNTREtdJyArIHN0cik7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5jb25zdCBudW1iZXJSZWdFeHAgPSAvXFxkKy87XG5jbGFzcyBWZXJzaW9uIHtcbiAgbWFqb3I6IG51bWJlciA9IDA7XG4gIG1pbm9yOiBudW1iZXIgPSAwO1xuICByZXZpc2lvbjogbnVtYmVyID0gMDtcbiAgYnVpbGQ6IG51bWJlciA9IDA7XG5cbiAgLy8gdmVyc2lvbjogbWFqb3IubWlub3IucmV2aXNpb24uYnVpbGRcbiAgY29uc3RydWN0b3IodmVyc2lvbjogc3RyaW5nKSB7XG4gICAgdmVyc2lvbiA9IFN0cmluZyh2ZXJzaW9uKTtcbiAgICBbXG4gICAgICB0aGlzLm1ham9yID0gMCxcbiAgICAgIHRoaXMubWlub3IgPSAwLFxuICAgICAgdGhpcy5yZXZpc2lvbiA9IDAsXG4gICAgICB0aGlzLmJ1aWxkID0gMCxcbiAgICBdID0gdmVyc2lvbi5zcGxpdCgnLicpLm1hcCgodikgPT4ge1xuICAgICAgY29uc3QgcmVzdWx0ID0gbnVtYmVyUmVnRXhwLmV4ZWModik7XG4gICAgICBpZiAocmVzdWx0ICYmIHJlc3VsdC5sZW5ndGggPiAwKSB7XG4gICAgICAgIHJldHVybiArcmVzdWx0WzBdO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gMDtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBHcmVhdGVyIFRoYW5cbiAgICogQHBhcmFtIHZlcnNpb24gdGhlIHZlcnNpb24gdG8gYmUgY29tcGFyZWRcbiAgICogQHJldHVybnMgdGhpcyA+IHZlcnNpb25cbiAgICovXG4gIGd0KHZlcnNpb246IHN0cmluZyB8IFZlcnNpb24pOiBib29sZWFuIHtcbiAgICBpZiAodHlwZW9mIHZlcnNpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICB2ZXJzaW9uID0gbmV3IFZlcnNpb24odmVyc2lvbik7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWFqb3IgPiB2ZXJzaW9uLm1ham9yKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWFqb3IgPCB2ZXJzaW9uLm1ham9yKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWlub3IgPiB2ZXJzaW9uLm1pbm9yKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWlub3IgPCB2ZXJzaW9uLm1pbm9yKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucmV2aXNpb24gPiB2ZXJzaW9uLnJldmlzaW9uKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucmV2aXNpb24gPCB2ZXJzaW9uLnJldmlzaW9uKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYnVpbGQgPiB2ZXJzaW9uLmJ1aWxkKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYnVpbGQgPCB2ZXJzaW9uLmJ1aWxkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gZXF1YWxzXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgLyoqXG4gICAqIEVRdWFsXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPT0gdmVyc2lvblxuICAgKi9cbiAgZXEodmVyc2lvbjogc3RyaW5nIHwgVmVyc2lvbik6IGJvb2xlYW4ge1xuICAgIGlmICh0eXBlb2YgdmVyc2lvbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHZlcnNpb24gPSBuZXcgVmVyc2lvbih2ZXJzaW9uKTtcbiAgICB9XG5cbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5tYWpvciA9PT0gdmVyc2lvbi5tYWpvciAmJlxuICAgICAgdGhpcy5taW5vciA9PT0gdmVyc2lvbi5taW5vciAmJlxuICAgICAgdGhpcy5yZXZpc2lvbiA9PT0gdmVyc2lvbi5yZXZpc2lvbiAmJlxuICAgICAgdGhpcy5idWlsZCA9PT0gdmVyc2lvbi5idWlsZFxuICAgICk7XG4gIH1cblxuICAvKipcbiAgICogTGVzcyBUaGFuXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPCB2ZXJzaW9uXG4gICAqL1xuICBsdCh2ZXJzaW9uOiBzdHJpbmcgfCBWZXJzaW9uKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuZXEodmVyc2lvbikpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICByZXR1cm4gIXRoaXMuZ3QodmVyc2lvbik7XG4gIH1cblxuICAvKipcbiAgICogR3JlYXRlciBUaGFuIG9yIEVxdWFsXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPj0gdmVyc2lvblxuICAgKi9cbiAgZ3RlKHZlcnNpb246IHN0cmluZyB8IFZlcnNpb24pOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5lcSh2ZXJzaW9uKSB8fCB0aGlzLmd0KHZlcnNpb24pO1xuICB9XG5cbiAgLyoqXG4gICAqIExlc3MgVGhhbiBvciBFcXVhbFxuICAgKiBAcGFyYW0gdmVyc2lvbiB0aGUgdmVyc2lvbiB0byBiZSBjb21wYXJlZFxuICAgKiBAcmV0dXJucyB0aGlzIDw9IHZlcnNpb25cbiAgICovXG4gIGx0ZSh2ZXJzaW9uOiBzdHJpbmcgfCBWZXJzaW9uKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuZXEodmVyc2lvbikgfHwgdGhpcy5sdCh2ZXJzaW9uKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBWZXJzaW9uO1xuXG5leHBvcnQgY29uc3QgdmVyc2lvbjJfNCA9IG5ldyBWZXJzaW9uKCcyLjQnKTtcbmV4cG9ydCBjb25zdCB2ZXJzaW9uMl83ID0gbmV3IFZlcnNpb24oJzIuNycpO1xuZXhwb3J0IGNvbnN0IHZlcnNpb24yXzkgPSBuZXcgVmVyc2lvbignMi45Jyk7XG5leHBvcnQgY29uc3QgdmVyc2lvbjJfMTIgPSBuZXcgVmVyc2lvbignMi4xMicpO1xuZXhwb3J0IGNvbnN0IHZlcnNpb24yXzE0ID0gbmV3IFZlcnNpb24oJzIuMTQnKTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBMWU5YX0NPUkUsIFJVTl9UWVBFIH0gZnJvbSAnLi4vLi4vY29tbW9uJztcbmltcG9ydCB7IEFwcCwgTmF0aXZlQXBwIH0gZnJvbSAnLi4vLi4vYXBwJztcbmltcG9ydCB7IGlzT2JqZWN0IH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgQmFzZUVycm9yLCBMeW54RXJyb3JMZXZlbCB9IGZyb20gJy4vZXJyb3JzJztcblxuZXhwb3J0IGZ1bmN0aW9uIHJlcG9ydEVycm9yKFxuICBlcnJvcjogQmFzZUVycm9yLFxuICBuYXRpdmVBcHA6IE5hdGl2ZUFwcCxcbiAgb3B0aW9ucz86IHtcbiAgICBydW5UeXBlPzogUlVOX1RZUEU7XG4gICAgb3JpZ2luRXJyb3I/OiBhbnk7XG4gICAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgICBnZXRTb3VyY2VNYXBSZWxlYXNlPzogKHVybDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgZXJyb3JDb2RlPzogbnVtYmVyO1xuICAgIGVycm9yTGV2ZWw/OiBMeW54RXJyb3JMZXZlbDtcbiAgfVxuKTogdm9pZCB7XG4gIGNvbnN0IHsgb3JpZ2luRXJyb3IsIGVycm9yQ29kZSwgZXJyb3JMZXZlbCwgcnVuVHlwZSA9IExZTlhfQ09SRSB9ID1cbiAgICBvcHRpb25zID8/IHt9O1xuICBuYXRpdmVDb25zb2xlLmVycm9yKCdUaGUgZm9sbG93aW5nIGVycm9yIG9jY3VycmVkIGluIHRoZSBKU1J1bnRpbWU6Jyk7XG4gIG5hdGl2ZUNvbnNvbGUuZXJyb3IoYCR7ZXJyb3I/Lm1lc3NhZ2V9XFxuJHtlcnJvcj8uc3RhY2t9YCk7XG4gIGVycm9yLmNhdXNlID0gaXNPYmplY3QoZXJyb3IuY2F1c2UpXG4gICAgPyBKU09OLnN0cmluZ2lmeShlcnJvci5jYXVzZSlcbiAgICA6IGVycm9yLmNhdXNlO1xuICB0cnkge1xuICAgIG5hdGl2ZUFwcC5yZXBvcnRFeGNlcHRpb24oZXJyb3IsIHtcbiAgICAgIC4uLnJ1blR5cGUsXG4gICAgICBidWlsZFZlcnNpb246IF9fQlVJTERfVkVSU0lPTl9fLFxuICAgICAgdmVyc2lvbkNvZGU6IF9fVkVSU0lPTl9fLFxuICAgICAgZXJyb3JDb2RlLFxuICAgICAgZXJyb3JMZXZlbCxcbiAgICB9KTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBuYXRpdmVDb25zb2xlLmVycm9yKCdyZXBvcnRFcnJvciBlcnI6XFxuJywgZXJyb3IpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsZWdhY3lSZXBvcnRFcnJvcihcbiAgZXJyb3I6IEJhc2VFcnJvcixcbiAgbmF0aXZlQXBwOiBOYXRpdmVBcHAsXG4gIHJ1blR5cGUgPSBMWU5YX0NPUkUsXG4gIG9yaWdpbkVycm9yPzogYW55LFxuICBwcm94eT86IEFwcFxuKSB7XG4gIHJldHVybiByZXBvcnRFcnJvcihlcnJvciwgbmF0aXZlQXBwLCB7XG4gICAgcnVuVHlwZSxcbiAgICBvcmlnaW5FcnJvcixcbiAgICBfX3NvdXJjZW1hcF9fcmVsZWFzZV9fOiBwcm94eS5fX3NvdXJjZW1hcF9fcmVsZWFzZV9fLFxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlcG9ydFRocm93RXJyb3Ioe1xuICBlcnJvcixcbiAgbmF0aXZlQXBwLFxuICBydW5UeXBlID0gTFlOWF9DT1JFLFxuICByYXdFcnJvcixcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXyxcbiAgZ2V0U291cmNlTWFwUmVsZWFzZSxcbn06IHtcbiAgZXJyb3I6IEJhc2VFcnJvcjtcbiAgbmF0aXZlQXBwOiBOYXRpdmVBcHA7XG4gIHJ1blR5cGU/OiBSVU5fVFlQRTtcbiAgcmF3RXJyb3I6IG9iamVjdDtcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgZ2V0U291cmNlTWFwUmVsZWFzZT86ICh1cmw6IHN0cmluZykgPT4gc3RyaW5nO1xufSk6IHZvaWQge1xuICByZXBvcnRFcnJvcihlcnJvciwgbmF0aXZlQXBwLCB7XG4gICAgb3JpZ2luRXJyb3I6IHJhd0Vycm9yLFxuICAgIHJ1blR5cGUsXG4gICAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXyxcbiAgICBnZXRTb3VyY2VNYXBSZWxlYXNlLFxuICB9KTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBpc0Z1bmN0aW9uLCBub29wIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgRXJyb3JLaW5kLCBVc2VyUnVudGltZUVycm9yLCBJbnRlcm5hbFJ1bnRpbWVFcnJvciB9IGZyb20gJy4vZXJyb3JzJztcbmltcG9ydCB7IHJlcG9ydEVycm9yIH0gZnJvbSAnLi9yZXBvcnQtZXJyb3InO1xuaW1wb3J0IHsgUlVOX1RZUEUsIExZTlhfQ09SRSB9IGZyb20gJy4uLy4uL2NvbW1vbic7XG5pbXBvcnQgeyBOYXRpdmVBcHAgfSBmcm9tICcuLi8uLi9hcHAnO1xuXG50eXBlIEluc3RhbmNlID0ge1xuICBfbmF0aXZlQXBwOiBOYXRpdmVBcHA7XG4gIG9uRXJyb3I/OiAoZXJyb3I6IHN0cmluZywgZXJyb3JPYmo6IGFueSkgPT4gdm9pZDtcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgZ2V0U291cmNlTWFwUmVsZWFzZT86ICh1cmw6IHN0cmluZykgPT4gc3RyaW5nO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHdyYXBVc2VyRnVuY3Rpb248VCBleHRlbmRzIEFueUZ1bmN0aW9uPihcbiAgZGVzYzogc3RyaW5nLFxuICBpbnN0YW5jZTogSW5zdGFuY2UsXG4gIGNhbGxiYWNrOiBULFxuICBydW5UeXBlOiBSVU5fVFlQRSA9IExZTlhfQ09SRVxuKTogVCB7XG4gIGlmICghaXNGdW5jdGlvbihjYWxsYmFjaykpIHJldHVybiBub29wIGFzIFQ7XG4gIHJldHVybiB3cmFwRnVuY3Rpb24oJ1VTRVJfRVJST1InLCBkZXNjLCBjYWxsYmFjaywgaW5zdGFuY2UsIHJ1blR5cGUpIGFzIFQ7XG59XG5mdW5jdGlvbiB3cmFwRnVuY3Rpb24oXG4gIGVycm9yS2luZDogRXJyb3JLaW5kID0gJ0lOVEVSTkFMX0VSUk9SJyxcbiAgZGVzYzogc3RyaW5nLFxuICBjYWxsYmFjazogQW55RnVuY3Rpb24sXG4gIGluc3RhbmNlOiBJbnN0YW5jZSxcbiAgcnVuVHlwZTogUlVOX1RZUEVcbikge1xuICByZXR1cm4gZnVuY3Rpb24gd3JhcEZ1bmN0aW9uSW5uZXIoLi4uYXJncykge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gY2FsbGJhY2suYXBwbHkodGhpcywgYXJncyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBgJHtkZXNjfSBcXG4ke2Vycm9yLm1lc3NhZ2V9YDtcbiAgICAgIGlmIChcbiAgICAgICAgY2FsbGJhY2submFtZSAhPT0gJ29uRXJyb3InICYmXG4gICAgICAgIHR5cGVvZiBpbnN0YW5jZS5vbkVycm9yID09PSAnZnVuY3Rpb24nXG4gICAgICApIHtcbiAgICAgICAgaW5zdGFuY2Uub25FcnJvcihcbiAgICAgICAgICBgQ2FyZCAke2NhbGxiYWNrLm5hbWV9IGV4ZWMgZXJyb3I6JHttZXNzYWdlfVxcbiR7ZXJyb3Iuc3RhY2t9YCxcbiAgICAgICAgICBlcnJvclxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgY29uc3QgZXJyID1cbiAgICAgICAgZXJyb3JLaW5kID09PSAnSU5URVJOQUxfRVJST1InXG4gICAgICAgICAgPyBuZXcgSW50ZXJuYWxSdW50aW1lRXJyb3IobWVzc2FnZSwgZXJyb3Iuc3RhY2spXG4gICAgICAgICAgOiBuZXcgVXNlclJ1bnRpbWVFcnJvcihtZXNzYWdlLCBlcnJvci5zdGFjayk7XG4gICAgICBuYXRpdmVDb25zb2xlLmxvZyhgd3JhcEVycm9yLSR7ZGVzY31gLCBlcnIpO1xuICAgICAgcmVwb3J0RXJyb3IoZXJyLCBpbnN0YW5jZS5fbmF0aXZlQXBwLCB7XG4gICAgICAgIHJ1blR5cGUsXG4gICAgICAgIF9fc291cmNlbWFwX19yZWxlYXNlX186IGluc3RhbmNlLl9fc291cmNlbWFwX19yZWxlYXNlX18sXG4gICAgICAgIGdldFNvdXJjZU1hcFJlbGVhc2U6IGluc3RhbmNlLmdldFNvdXJjZU1hcFJlbGVhc2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH07XG59XG5leHBvcnQgZnVuY3Rpb24gd3JhcElubmVyRnVuY3Rpb248VCBleHRlbmRzIEFueUZ1bmN0aW9uPihcbiAgZGVzYzogc3RyaW5nLFxuICBpbnN0YW5jZTogSW5zdGFuY2UsXG4gIGNhbGxiYWNrOiBULFxuICBydW5UeXBlOiBSVU5fVFlQRSA9IExZTlhfQ09SRVxuKTogVCB7XG4gIGlmICghaXNGdW5jdGlvbihjYWxsYmFjaykpIHJldHVybiBub29wIGFzIFQ7XG4gIHJldHVybiB3cmFwRnVuY3Rpb24oJ0lOVEVSTkFMX0VSUk9SJywgZGVzYywgY2FsbGJhY2ssIGluc3RhbmNlLCBydW5UeXBlKSBhcyBUO1xufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IGlzRXJyb3IsIGlzU3RyaW5nIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgQmFzZUFwcCwgTmF0aXZlQXBwIH0gZnJvbSAnLi4vLi4vYXBwJztcbmltcG9ydCB7IGFsb2cgfSBmcm9tICcuLi8uLi9jb21tb24vbG9nJztcblxuZXhwb3J0IGNsYXNzIFJlcG9ydGVyIHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJpdmF0ZSBnZXRBcHA6ICgpID0+IEJhc2VBcHAsXG4gICAgcHJpdmF0ZSByZWFkb25seSBnZXROYXRpdmVBcHA6ICgpID0+IE5hdGl2ZUFwcFxuICApIHtcbiAgICB0aGlzLmdldEFwcCA9IGdldEFwcDtcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCA9IGdldE5hdGl2ZUFwcDtcbiAgfVxuXG4gIHB1YmxpYyByZWJpbmQoZ2V0QXBwOiAoKSA9PiBCYXNlQXBwKSB7XG4gICAgdGhpcy5nZXRBcHAgPSBnZXRBcHA7XG4gIH1cblxuICAvLyAvKipcbiAgLy8gICoga2V5IHVybCAtPiB2YWx1ZSBzb3VyY2VtYXBcbiAgLy8gICogc3VwcG9ydCBkaWZmZXJlbnQgc291cmNlbWFwIGZvciBleHRlcm5hbCBqc1xuICAvLyAgKi9cbiAgLy8gc291cmNlbWFwczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHt9O1xuXG4gIC8qKlxuICAgKiBTZXQgc291cmNlbWFwIHJlbGVhc2Ugd2l0aCBhIG5ld2x5IHRocm93biBlcnJvclxuICAgKiBAcGFyYW0ge0Vycm9yfSBlcnJvclxuICAgKiBUaGUgZXJyb3IgdGhyb3duIGZyb20gdGhlIGZpbGUgdGhhdCB3YW50cyB0byBzZXQgc291cmNlbWFwIHJlbGVhc2UuXG4gICAqIFRoZSB0b3AgZnJhbWUgb2YgYGVycm9yLnN0YWNrYCAqKm11c3QgYmUqKiB0aGUgZmlsZW5hbWUuXG4gICAqIFRoZSBgZXJyb3IubmFtZWAgKiptdXN0IGJlKiogYCdMeW54R2V0U291cmNlTWFwUmVsZWFzZUVycm9yJ2AuXG4gICAqIFRoZSBgZXJyb3IubWVzc2FnZWAgKiptdXN0IGJlKiogdGhlIHNvdXJjZW1hcCByZWxlYXNlLlxuICAgKlxuICAgKiBAZXhhbXBsZVxuICAgKiAoZnVuY3Rpb24gKCkge1xuICAgKiAgIHRyeSB7XG4gICAqICAgICB0aHJvdyBuZXcgRXJyb3Ioc291cmNlbWFwUmVsZWFzZSk7XG4gICAqICAgfSBjYXRjaCAoZSkge1xuICAgKiAgICAgZS5uYW1lID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuICAgKiAgICAgdHQuc2V0U291cmNlTWFwUmVsZWFzZShlKTtcbiAgICogICB9XG4gICAqIH0pKClcbiAgICovXG4gIHNldFNvdXJjZU1hcFJlbGVhc2UgPSAoZXJyb3I6IEVycm9yKSA9PiB7XG4gICAgaWYgKFxuICAgICAgaXNFcnJvcihlcnJvcikgJiZcbiAgICAgIGVycm9yLm5hbWUgPT09IEJhc2VBcHAua0dldFNvdXJjZU1hcFJlbGVhc2VFcnJvck5hbWUgJiZcbiAgICAgIGlzU3RyaW5nKGVycm9yLm1lc3NhZ2UpICYmXG4gICAgICBpc1N0cmluZyhlcnJvci5zdGFjaylcbiAgICApIHtcbiAgICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkuX19TZXRTb3VyY2VNYXBSZWxlYXNlKHtcbiAgICAgICAgbmFtZTogZXJyb3IubmFtZSxcbiAgICAgICAgbWVzc2FnZTogZXJyb3IubWVzc2FnZSxcbiAgICAgICAgc3RhY2s6IGVycm9yLnN0YWNrLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGFsb2coYHNldFNvdXJjZU1hcFJlbGVhc2UgZmFpbGVkIHdpdGggZXJyb3I6ICR7SlNPTi5zdHJpbmdpZnkoZXJyb3IpfWApO1xuICB9O1xuXG4gIGdldFNvdXJjZU1hcFJlbGVhc2UgPSAodXJsOiBzdHJpbmcpOiBzdHJpbmcgPT4ge1xuICAgIGxldCByZXQgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fR2V0U291cmNlTWFwUmVsZWFzZSh1cmwpO1xuICAgIGlmICghcmV0KSB7XG4gICAgICByZXQgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fR2V0U291cmNlTWFwUmVsZWFzZShcbiAgICAgICAgQmFzZUFwcC5rRGVmYXVsdFNvdXJjZU1hcFVSTFxuICAgICAgKTtcbiAgICB9XG4gICAgcmV0dXJuIHJldDtcbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBBbmltYXRpb24gYXMgSUFuaW1hdGlvbiB9IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCB7IEtleWZyYW1lRWZmZWN0IH0gZnJvbSAnLi9lZmZlY3QnO1xuXG5leHBvcnQgY29uc3QgZW51bSBBbmltYXRpb25PcGVyYXRpb24ge1xuICBTVEFSVCA9IDAsXG4gIFBMQVksXG4gIFBBVVNFLFxuICBDQU5DRUwsXG4gIEZJTklTSCxcbn1cblxuZXhwb3J0IGNsYXNzIEFuaW1hdGlvbiBpbXBsZW1lbnRzIElBbmltYXRpb24ge1xuICBzdGF0aWMgY291bnQ6IG51bWJlciA9IDA7XG4gIHB1YmxpYyByZWFkb25seSBlZmZlY3Q6IEtleWZyYW1lRWZmZWN0O1xuICBwdWJsaWMgcmVhZG9ubHkgaWQ6IHN0cmluZztcblxuICBjb25zdHJ1Y3RvcihlZmZlY3Q6IEtleWZyYW1lRWZmZWN0KSB7XG4gICAgdGhpcy5lZmZlY3QgPSBlZmZlY3Q7XG4gICAgdGhpcy5pZCA9ICdfX2x5bngtaW5uZXItanMtYW5pbWF0aW9uLScgKyBBbmltYXRpb24uY291bnQrKztcbiAgfVxuXG4gIGNhbmNlbCgpOiB2b2lkIHtcbiAgICB0aGlzLmVmZmVjdC50YXJnZXQuY2FuY2VsQW5pbWF0ZSh0aGlzKTtcbiAgfVxuXG4gIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuZWZmZWN0LnRhcmdldC5wYXVzZUFuaW1hdGUodGhpcyk7XG4gIH1cblxuICBwbGF5KCk6IHZvaWQge1xuICAgIHRoaXMuZWZmZWN0LnRhcmdldC5wbGF5QW5pbWF0ZSh0aGlzKTtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7XG4gIEtleWZyYW1lRWZmZWN0IGFzIElLZXlmcmFtZUVmZmVjdCxcbiAgS2V5ZnJhbWVFZmZlY3RWMiBhcyBJS2V5ZnJhbWVFZmZlY3RWMixcbn0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IEVsZW1lbnQgZnJvbSAnLi4vZWxlbWVudCc7XG5cbmV4cG9ydCBjbGFzcyBLZXlmcmFtZUVmZmVjdCBpbXBsZW1lbnRzIElLZXlmcmFtZUVmZmVjdCB7XG4gIHB1YmxpYyByZWFkb25seSB0YXJnZXQ6IEVsZW1lbnQ7XG4gIHB1YmxpYyByZWFkb25seSBrZXlmcmFtZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+O1xuICBwdWJsaWMgcmVhZG9ubHkgb3B0aW9uczogUmVjb3JkPHN0cmluZywgYW55PjtcblxuICBjb25zdHJ1Y3RvcihcbiAgICB0YXJnZXQ6IEVsZW1lbnQsXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMudGFyZ2V0ID0gdGFyZ2V0O1xuICAgIHRoaXMua2V5ZnJhbWVzID0ga2V5ZnJhbWVzO1xuICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEtleWZyYW1lRWZmZWN0VjIgaW1wbGVtZW50cyBJS2V5ZnJhbWVFZmZlY3RWMiB7XG4gIHB1YmxpYyByZWFkb25seSB0YXJnZXQ/OiBFbGVtZW50O1xuICBwdWJsaWMgcmVhZG9ubHkga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PjtcbiAgcHVibGljIHJlYWRvbmx5IG9wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT47XG5cbiAgY29uc3RydWN0b3IoXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMua2V5ZnJhbWVzID0ga2V5ZnJhbWVzO1xuICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNSBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBBbmltYXRpb25WMiBhcyBJQW5pbWF0aW9uIH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHsgS2V5ZnJhbWVFZmZlY3RWMiB9IGZyb20gJy4vZWZmZWN0JztcblxuZXhwb3J0IGNsYXNzIEFuaW1hdGlvblYyIGltcGxlbWVudHMgSUFuaW1hdGlvbiB7XG4gIHB1YmxpYyByZWFkb25seSBlZmZlY3Q6IEtleWZyYW1lRWZmZWN0VjI7XG4gIHB1YmxpYyByZWFkb25seSBpZDogc3RyaW5nO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGlkOiBzdHJpbmcsXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMuaWQgPSBpZDtcbiAgICB0aGlzLmVmZmVjdCA9IG5ldyBLZXlmcmFtZUVmZmVjdFYyKGtleWZyYW1lcywgb3B0aW9ucyk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBbmltYXRpb24sIEFuaW1hdGlvbk9wZXJhdGlvbiwgS2V5ZnJhbWVFZmZlY3QgfSBmcm9tICcuLi9hbmltYXRpb24nO1xuaW1wb3J0IHsgTHlueCB9IGZyb20gJy4uLy4uL2x5bngnO1xuXG4vKipcbiAqIE5hdGl2ZSBFbGVtZW50LCBIZWxkIGJ5IHtAbGluayBFbGVtZW50fSBhbmQgaW50ZXJhY3Rpbmcgd2l0aCBuYXRpdmUuXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgTmF0aXZlRWxlbWVudFByb3h5IHtcbiAgYW5pbWF0ZShcbiAgICBvcGVyYXRpb246IEFuaW1hdGlvbk9wZXJhdGlvbixcbiAgICBpZDogc3RyaW5nLFxuICAgIGtleWZyYW1lcz86IFJlY29yZDxzdHJpbmcsIGFueT5bXSxcbiAgICB0aW1pbmdPcHRpb25zPzogUmVjb3JkPHN0cmluZywgYW55PlxuICApOiB2b2lkO1xuICBzZXRQcm9wZXJ0eShwcm9wc05hbWU6IHN0cmluZywgcHJvcHNWYWx1ZTogc3RyaW5nKTogdm9pZDtcbiAgc2V0UHJvcGVydHkocHJvcHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiB2b2lkO1xufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFbGVtZW50IHtcbiAgcHJpdmF0ZSByZWFkb25seSBfcm9vdDogc3RyaW5nO1xuICBwcml2YXRlIHJlYWRvbmx5IF9pZFNlbGVjdG9yOiBzdHJpbmc7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2x5bng6IEx5bng7XG4gIHByaXZhdGUgX2VsZW1lbnQ6IE5hdGl2ZUVsZW1lbnRQcm94eTtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBzdHJpbmcsIGlkOiBzdHJpbmcsIGx5bnhQcm94eTogTHlueCkge1xuICAgIHRoaXMuX3Jvb3QgPSByb290O1xuICAgIHRoaXMuX2lkU2VsZWN0b3IgPSAnIycgKyBpZDtcbiAgICB0aGlzLl9seW54ID0gbHlueFByb3h5O1xuICAgIHRoaXMuX2VsZW1lbnQgPSB1bmRlZmluZWQ7XG4gIH1cblxuICBwcml2YXRlIGVuc3VyZUVsZW1lbnQoKSB7XG4gICAgaWYgKCF0aGlzLl9lbGVtZW50KSB7XG4gICAgICB0aGlzLl9lbGVtZW50ID0gdGhpcy5fbHlueC5jcmVhdGVFbGVtZW50KHRoaXMuX3Jvb3QsIHRoaXMuX2lkU2VsZWN0b3IpO1xuICAgIH1cbiAgfVxuXG4gIC8vIGtleWZyYW1lczogc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9XZWJfQW5pbWF0aW9uc19BUEkvS2V5ZnJhbWVfRm9ybWF0c1xuICAvLyAgRWl0aGVyIGFuIGFycmF5IG9mIGtleWZyYW1lIG9iamVjdHMsIG9yIGEga2V5ZnJhbWUgb2JqZWN0IHdob3NlIHByb3BlcnR5IGFyZSBhcnJheXMgb2YgdmFsdWVzIHRvIGl0ZXJhdGUgb3Zlci4gU2VlIEtleWZyYW1lIEZvcm1hdHMgZm9yIG1vcmUgZGV0YWlscy5cbiAgLy9cbiAgLy8gdGltaW5nT3B0aW9uczogc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9FbGVtZW50L2FuaW1hdGVcbiAgLy8gIGlkIE9wdGlvbmFsOiBBIHByb3BlcnR5IHVuaXF1ZSB0byBhbmltYXRlKCk6IGEgRE9NU3RyaW5nIHdpdGggd2hpY2ggdG8gcmVmZXJlbmNlIHRoZSBhbmltYXRpb24uXG4gIC8vICBkZWxheSBPcHRpb25hbDogVGhlIG51bWJlciBvZiBtaWxsaXNlY29uZHMgdG8gZGVsYXkgdGhlIHN0YXJ0IG9mIHRoZSBhbmltYXRpb24uIERlZmF1bHRzIHRvIDAuXG4gIC8vICBkaXJlY3Rpb24gT3B0aW9uYWw6IFdoZXRoZXIgdGhlIGFuaW1hdGlvbiBydW5zIGZvcndhcmRzIChub3JtYWwpLCBiYWNrd2FyZHMgKHJldmVyc2UpLCBzd2l0Y2hlcyBkaXJlY3Rpb24gYWZ0ZXIgZWFjaCBpdGVyYXRpb24gKGFsdGVybmF0ZSksIG9yIHJ1bnMgYmFja3dhcmRzIGFuZCBzd2l0Y2hlcyBkaXJlY3Rpb24gYWZ0ZXIgZWFjaCBpdGVyYXRpb24gKGFsdGVybmF0ZS1yZXZlcnNlKS4gRGVmYXVsdHMgdG8gXCJub3JtYWxcIi5cbiAgLy8gIGR1cmF0aW9uIE9wdGlvbmFsOiBUaGUgbnVtYmVyIG9mIG1pbGxpc2Vjb25kcyBlYWNoIGl0ZXJhdGlvbiBvZiB0aGUgYW5pbWF0aW9uIHRha2VzIHRvIGNvbXBsZXRlLiBEZWZhdWx0cyB0byAwLiBBbHRob3VnaCB0aGlzIGlzIHRlY2huaWNhbGx5IG9wdGlvbmFsLCBrZWVwIGluIG1pbmQgdGhhdCB5b3VyIGFuaW1hdGlvbiB3aWxsIG5vdCBydW4gaWYgdGhpcyB2YWx1ZSBpcyAwLlxuICAvLyAgZWFzaW5nIE9wdGlvbmFsOiBUaGUgcmF0ZSBvZiB0aGUgYW5pbWF0aW9uJ3MgY2hhbmdlIG92ZXIgdGltZS4gQWNjZXB0cyB0aGUgcHJlLWRlZmluZWQgdmFsdWVzIFwibGluZWFyXCIsIFwiZWFzZVwiLCBcImVhc2UtaW5cIiwgXCJlYXNlLW91dFwiLCBhbmQgXCJlYXNlLWluLW91dFwiLCBvciBhIGN1c3RvbSBcImN1YmljLWJlemllclwiIHZhbHVlIGxpa2UgXCJjdWJpYy1iZXppZXIoMC40MiwgMCwgMC41OCwgMSlcIi4gRGVmYXVsdHMgdG8gXCJsaW5lYXJcIi5cbiAgLy8gIGVuZERlbGF5IE9wdGlvbmFsOiBUaGUgbnVtYmVyIG9mIG1pbGxpc2Vjb25kcyB0byBkZWxheSBhZnRlciB0aGUgZW5kIG9mIGFuIGFuaW1hdGlvbi4gVGhpcyBpcyBwcmltYXJpbHkgb2YgdXNlIHdoZW4gc2VxdWVuY2luZyBhbmltYXRpb25zIGJhc2VkIG9uIHRoZSBlbmQgdGltZSBvZiBhbm90aGVyIGFuaW1hdGlvbi4gRGVmYXVsdHMgdG8gMC5cbiAgLy8gIGZpbGwgT3B0aW9uYWw6IERpY3RhdGVzIHdoZXRoZXIgdGhlIGFuaW1hdGlvbidzIGVmZmVjdHMgc2hvdWxkIGJlIHJlZmxlY3RlZCBieSB0aGUgZWxlbWVudChzKSBwcmlvciB0byBwbGF5aW5nIChcImJhY2t3YXJkc1wiKSwgcmV0YWluZWQgYWZ0ZXIgdGhlIGFuaW1hdGlvbiBoYXMgY29tcGxldGVkIHBsYXlpbmcgKFwiZm9yd2FyZHNcIiksIG9yIGJvdGguIERlZmF1bHRzIHRvIFwibm9uZVwiLlxuICAvLyAgaXRlcmF0aW9uU3RhcnQgT3B0aW9uYWw6IERlc2NyaWJlcyBhdCB3aGF0IHBvaW50IGluIHRoZSBpdGVyYXRpb24gdGhlIGFuaW1hdGlvbiBzaG91bGQgc3RhcnQuIDAuNSB3b3VsZCBpbmRpY2F0ZSBzdGFydGluZyBoYWxmd2F5IHRocm91Z2ggdGhlIGZpcnN0IGl0ZXJhdGlvbiBmb3IgZXhhbXBsZSwgYW5kIHdpdGggdGhpcyB2YWx1ZSBzZXQsIGFuIGFuaW1hdGlvbiB3aXRoIDIgaXRlcmF0aW9ucyB3b3VsZCBlbmQgaGFsZndheSB0aHJvdWdoIGEgdGhpcmQgaXRlcmF0aW9uLiBEZWZhdWx0cyB0byAwLjAuXG4gIC8vIGl0ZXJhdGlvbnMgT3B0aW9uYWw6IFRoZSBudW1iZXIgb2YgdGltZXMgdGhlIGFuaW1hdGlvbiBzaG91bGQgcmVwZWF0LiBEZWZhdWx0cyB0byAxLCBhbmQgY2FuIGFsc28gdGFrZSBhIHZhbHVlIG9mIEluZmluaXR5IHRvIG1ha2UgaXQgcmVwZWF0IGZvciBhcyBsb25nIGFzIHRoZSBlbGVtZW50IGV4aXN0cy5cbiAgYW5pbWF0ZShcbiAgICBrZXlmcmFtZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+LFxuICAgIHRpbWluZ09wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT5cbiAgKTogQW5pbWF0aW9uIHtcbiAgICB0aGlzLmVuc3VyZUVsZW1lbnQoKTtcbiAgICBsZXQgYW5pID0gbmV3IEFuaW1hdGlvbihuZXcgS2V5ZnJhbWVFZmZlY3QodGhpcywga2V5ZnJhbWVzLCB0aW1pbmdPcHRpb25zKSk7XG4gICAgdGhpcy5fZWxlbWVudC5hbmltYXRlKDAsIGFuaS5pZCwga2V5ZnJhbWVzLCB0aW1pbmdPcHRpb25zKTtcbiAgICByZXR1cm4gYW5pO1xuICB9XG5cbiAgcGxheUFuaW1hdGUoYW5pOiBBbmltYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLl9lbGVtZW50LmFuaW1hdGUoMSwgYW5pLmlkLCB1bmRlZmluZWQsIHVuZGVmaW5lZCk7XG4gIH1cblxuICBwYXVzZUFuaW1hdGUoYW5pOiBBbmltYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLl9lbGVtZW50LmFuaW1hdGUoMiwgYW5pLmlkLCB1bmRlZmluZWQsIHVuZGVmaW5lZCk7XG4gIH1cblxuICBjYW5jZWxBbmltYXRlKGFuaTogQW5pbWF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5fZWxlbWVudC5hbmltYXRlKDMsIGFuaS5pZCwgdW5kZWZpbmVkLCB1bmRlZmluZWQpO1xuICB9XG5cbiAgZmluaXNoQW5pbWF0ZShhbmk6IEFuaW1hdGlvbik6IHZvaWQge1xuICAgIHRoaXMuX2VsZW1lbnQuYW5pbWF0ZSg0LCBhbmkuaWQsIHVuZGVmaW5lZCwgdW5kZWZpbmVkKTtcbiAgfVxuXG4gIHNldFByb3BlcnR5KFxuICAgIHByb3BzT2JqOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+LFxuICAgIHByb3BzVmFsPzogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIHRoaXMuZW5zdXJlRWxlbWVudCgpO1xuICAgIGlmICh0eXBlb2YgcHJvcHNPYmogPT09ICdzdHJpbmcnICYmIHR5cGVvZiBwcm9wc1ZhbCA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHRoaXMuX2VsZW1lbnQuc2V0UHJvcGVydHkoe1xuICAgICAgICBbcHJvcHNPYmpdOiBwcm9wc1ZhbCxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHByb3BzT2JqID09PSAnb2JqZWN0Jykge1xuICAgICAgdGhpcy5fZWxlbWVudC5zZXRQcm9wZXJ0eShwcm9wc09iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgYHNldFByb3BlcnR5J3MgcGFyYW0gbXVzdCBiZSBzdHJpbmcgb3Igb2JqZWN0LiBXaGlsZSBjdXJyZW50IHR5cGUgaXMgJHt0eXBlb2YgcHJvcHNPYmp9IGFuZCAke3R5cGVvZiBwcm9wc1ZhbH0uYFxuICAgICAgKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRWxlbWVudCBmcm9tICcuL2VsZW1lbnQnO1xuZXhwb3J0IGRlZmF1bHQgRWxlbWVudDtcblxuZXhwb3J0IHR5cGUgeyBOYXRpdmVFbGVtZW50UHJveHkgfSBmcm9tICcuL2VsZW1lbnQnO1xuIiwgInR5cGUgVHlwZWRBcnJheSA9XG4gIHwgSW50OEFycmF5XG4gIHwgVWludDhBcnJheVxuICB8IFVpbnQ4Q2xhbXBlZEFycmF5XG4gIHwgSW50MTZBcnJheVxuICB8IFVpbnQxNkFycmF5XG4gIHwgSW50MzJBcnJheVxuICB8IFVpbnQzMkFycmF5XG4gIHwgRmxvYXQzMkFycmF5XG4gIHwgRmxvYXQ2NEFycmF5O1xuXG5leHBvcnQgY2xhc3MgVGV4dERlY29kZXIge1xuICBjb25zdHJ1Y3RvcigpIHt9XG5cbiAgZGVjb2RlKGJ1ZmZlcjogQXJyYXlCdWZmZXIgfCBUeXBlZEFycmF5IHwgRGF0YVZpZXcpOiBzdHJpbmcge1xuICAgIGlmIChidWZmZXIuYnl0ZUxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuICcnO1xuICAgIH1cblxuICAgIGlmIChidWZmZXIgaW5zdGFuY2VvZiBEYXRhVmlldykge1xuICAgICAgYnVmZmVyID0gYnVmZmVyLmJ1ZmZlci5zbGljZShcbiAgICAgICAgYnVmZmVyLmJ5dGVPZmZzZXQsXG4gICAgICAgIGJ1ZmZlci5ieXRlT2Zmc2V0ICsgYnVmZmVyLmJ5dGVMZW5ndGhcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChBcnJheUJ1ZmZlci5pc1ZpZXcoYnVmZmVyKSkge1xuICAgICAgYnVmZmVyID0gYnVmZmVyLmJ1ZmZlcjtcbiAgICB9XG5cbiAgICByZXR1cm4gZ2xvYmFsVGhpcy5UZXh0Q29kZWNIZWxwZXIuZGVjb2RlKGJ1ZmZlcik7XG4gIH1cblxuICBlbmNvZGVJbnRvKCkge1xuICAgIHRocm93IFR5cGVFcnJvcignVGV4dEVuY29kZXIoKS5lbmNvZGVJbnRvIG5vdCBzdXBwb3J0ZWQnKTtcbiAgfVxuXG4gIGdldCBlbmNvZGluZygpIHtcbiAgICByZXR1cm4gJ3V0Zi04JztcbiAgfVxuXG4gIGdldCBmYXRhbCgpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBnZXQgaWdub3JlQk9NKCkge1xuICAgIHJldHVybiB0cnVlO1xuICB9XG59XG4iLCAiZXhwb3J0IGNsYXNzIFRleHRFbmNvZGVyIHtcbiAgY29uc3RydWN0b3IoKSB7fVxuXG4gIGVuY29kZShzdHI6IHN0cmluZyk6IFVpbnQ4QXJyYXkge1xuICAgIHJldHVybiBuZXcgVWludDhBcnJheShnbG9iYWxUaGlzLlRleHRDb2RlY0hlbHBlci5lbmNvZGUoc3RyKSk7XG4gIH1cblxuICBlbmNvZGVJbnRvKCkge1xuICAgIHRocm93IFR5cGVFcnJvcignVGV4dEVuY29kZXIoKS5lbmNvZGVJbnRvIG5vdCBzdXBwb3J0ZWQnKTtcbiAgfVxuXG4gIGdldCBlbmNvZGluZygpIHtcbiAgICByZXR1cm4gJ3V0Zi04JztcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEV2ZW50RW1pdHRlciBhcyBJRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHsgQ2FsbEx5bnhTZXRNb2R1bGUgfSBmcm9tICcuLi9uYXRpdmVNb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXZlbnRFbWl0dGVyIGltcGxlbWVudHMgSUV2ZW50RW1pdHRlciB7XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvcHJlZmVyLXJlYWRvbmx5XG4gIHByaXZhdGUgX2V2ZW50czogTWFwPFxuICAgIHN0cmluZyxcbiAgICB7IGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkOyBjb250ZXh0Pzogb2JqZWN0IH1bXVxuICA+O1xuICBwcml2YXRlIF9pbnRlcm5hbF9jYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlO1xuICBjb25zdHJ1Y3RvcihjYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUgPSBjYWxsTHlueFNldE1vZHVsZTtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgTWFwKCk7XG4gIH1cblxuICBnZXRFdmVudHNTaXplKGV2ZW50VHlwZTogc3RyaW5nKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5fZXZlbnRzLmdldChldmVudFR5cGUpPy5sZW5ndGg7XG4gIH1cblxuICBzZXRDYWxsTHlueFNldE1vZHVsZShjYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUgPSBjYWxsTHlueFNldE1vZHVsZTtcbiAgfVxuXG4gIGFkZExpc3RlbmVyKFxuICAgIGV2ZW50TmFtZTogc3RyaW5nLFxuICAgIGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkLFxuICAgIGNvbnRleHQ/OiBvYmplY3RcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZXZlbnQgPSB0aGlzLl9ldmVudHMuZ2V0KGV2ZW50TmFtZSk7XG4gICAgLy8gVE9ETzogcmVtb3ZlZCB0aGlzIGFwaSBkZXNpZ24gYWZ0ZXIgc3ByaW5nXG4gICAgaWYgKGV2ZW50TmFtZSA9PSAna2V5Ym9hcmRzdGF0dXNjaGFuZ2VkJykge1xuICAgICAgaWYgKHRoaXMuX2ludGVybmFsX2NhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgICAgIHRoaXMuX2ludGVybmFsX2NhbGxMeW54U2V0TW9kdWxlKCdzd2l0Y2hLZXlCb2FyZERldGVjdCcsIFt0cnVlXSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChldmVudCkge1xuICAgICAgZXZlbnQucHVzaCh7XG4gICAgICAgIGxpc3RlbmVyLFxuICAgICAgICBjb250ZXh0LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuX2V2ZW50cy5zZXQoZXZlbnROYW1lLCBbXG4gICAgICAgIHtcbiAgICAgICAgICBsaXN0ZW5lcixcbiAgICAgICAgICBjb250ZXh0LFxuICAgICAgICB9LFxuICAgICAgXSk7XG4gICAgfVxuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXIoXG4gICAgZXZlbnROYW1lOiBzdHJpbmcsXG4gICAgbGlzdGVuZXI6ICguLi5hcmdzOiB1bmtub3duW10pID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgaWYgKHR5cGVvZiBsaXN0ZW5lciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdyZW1vdmVMaXN0ZW5lciBvbmx5IHRha2VzIGluc3RhbmNlcyBvZiBGdW5jdGlvbicpO1xuICAgIH1cbiAgICBjb25zdCBldmVudHMgPSB0aGlzLl9ldmVudHMuZ2V0KGV2ZW50TmFtZSk7XG4gICAgbGV0IGluZGV4ID0gMDtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShldmVudHMpKSB7XG4gICAgICBjb25zdCBmbGFnID0gZXZlbnRzLnNvbWUoKGl0ZW0pID0+IHtcbiAgICAgICAgaWYgKGxpc3RlbmVyID09PSBpdGVtLmxpc3RlbmVyKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaW5kZXgrKztcbiAgICAgIH0pO1xuICAgICAgZmxhZyAmJiBldmVudHMuc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG5cbiAgICAvLyBUT0RPOiByZW1vdmVkIHRoaXMgYXBpIGRlc2lnbiBhZnRlciBzcHJpbmdcbiAgICBpZiAoZXZlbnROYW1lID09ICdrZXlib2FyZHN0YXR1c2NoYW5nZWQnKSB7XG4gICAgICBpZiAodGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUpIHtcbiAgICAgICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUoJ3N3aXRjaEtleUJvYXJkRGV0ZWN0JywgW2ZhbHNlXSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZW1pdChldmVudE5hbWU6IHN0cmluZywgZGF0YTogdW5rbm93bik6IHZvaWQge1xuICAgIGNvbnN0IGV2ZW50cyA9IHRoaXMuX2V2ZW50cy5nZXQoZXZlbnROYW1lKTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShldmVudHMpKSB7XG4gICAgICBldmVudHMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCB7IGxpc3RlbmVyLCBjb250ZXh0IH0gPSBpdGVtO1xuICAgICAgICBpZiAodHlwZW9mIGxpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgbGlzdGVuZXIuYXBwbHkoY29udGV4dCB8fCB0aGlzLCBkYXRhKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50TmFtZT86IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0eXBlb2YgZXZlbnROYW1lID09PSAnc3RyaW5nJykge1xuICAgICAgdGhpcy5fZXZlbnRzLmRlbGV0ZShldmVudE5hbWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIGNsZWFyIGFsbFxuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBNYXAoKTtcbiAgfVxuXG4gIHRyaWdnZXIoZXZlbnROYW1lOiBzdHJpbmcsIHBhcmFtczogc3RyaW5nIHwgUmVjb3JkPGFueSwgYW55Pik6IHZvaWQge1xuICAgIC8vIGZvciBhcGkgdXNhZ2U7XG4gICAgY29uc3QgZXZlbnRzID0gdGhpcy5fZXZlbnRzLmdldChldmVudE5hbWUpO1xuICAgIGlmIChBcnJheS5pc0FycmF5KGV2ZW50cykpIHtcbiAgICAgIGlmICh0eXBlb2YgcGFyYW1zID09PSAnc3RyaW5nJykge1xuICAgICAgICBwYXJhbXMgPSBKU09OLnBhcnNlKHBhcmFtcyk7XG4gICAgICB9XG4gICAgICBldmVudHMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCB7IGxpc3RlbmVyLCBjb250ZXh0IH0gPSBpdGVtO1xuICAgICAgICBpZiAodHlwZW9mIGxpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgbGlzdGVuZXIuY2FsbChjb250ZXh0IHx8IHRoaXMsIHBhcmFtcyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZShldmVudE5hbWU6IHN0cmluZywgLi4uZGF0YTogdW5rbm93bltdKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KGV2ZW50TmFtZSwgZGF0YSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUV2ZW50RW1pdHRlcigpIHtcbiAgcmV0dXJuIG5ldyBFdmVudEVtaXR0ZXIoKTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBCZWZvcmVQdWJsaXNoRXZlbnQgYXMgSUJlZm9yZVB1Ymxpc2hFdmVudCB9IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9ldmVudEVtaXR0ZXInO1xuXG5leHBvcnQgY2xhc3MgQW9wTWFuYWdlciB7XG4gIHB1YmxpYyBfYmVmb3JlUHVibGlzaEV2ZW50OiBCZWZvcmVQdWJsaXNoRXZlbnQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5fYmVmb3JlUHVibGlzaEV2ZW50ID0gbmV3IEJlZm9yZVB1Ymxpc2hFdmVudCgpO1xuICB9XG59XG5cbmV4cG9ydCBjbGFzcyBCZWZvcmVQdWJsaXNoRXZlbnRcbiAgZXh0ZW5kcyBFdmVudEVtaXR0ZXJcbiAgaW1wbGVtZW50cyBJQmVmb3JlUHVibGlzaEV2ZW50IHtcbiAgYWRkKFxuICAgIGV2ZW50TmFtZTogc3RyaW5nLFxuICAgIGNhbGxiYWNrOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkLFxuICAgIGNvbnRleHQ/OiBvYmplY3RcbiAgKTogQmVmb3JlUHVibGlzaEV2ZW50IHtcbiAgICBzdXBlci5hZGRMaXN0ZW5lcihldmVudE5hbWUsIGNhbGxiYWNrLCBjb250ZXh0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZShcbiAgICBldmVudE5hbWU6IHN0cmluZyxcbiAgICBjYWxsYmFjazogKC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdm9pZFxuICApOiBCZWZvcmVQdWJsaXNoRXZlbnQge1xuICAgIHN1cGVyLnJlbW92ZUxpc3RlbmVyKGV2ZW50TmFtZSwgY2FsbGJhY2spO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2V2ZW50RW1pdHRlcic7XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXI7XG5leHBvcnQgeyBjcmVhdGVFdmVudEVtaXR0ZXIgfSBmcm9tICcuL2V2ZW50RW1pdHRlcic7XG5cbmV4cG9ydCAqIGZyb20gJy4vYW9wJztcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4uL2V2ZW50JztcblxuaW50ZXJmYWNlIFN0cmVhbURlbGVnYXRlIHtcbiAgb25EYXRhKGRhdGE6IEFycmF5QnVmZmVyKTogdm9pZDtcbiAgb25FbmQoKTogdm9pZDtcbiAgb25FcnJvcihlcnJvcjogc3RyaW5nKTogdm9pZDtcbn1cblxudHlwZSBQcm9taXNlUHJvdmlkZXIgPVxuICB8IFByb21pc2VDb25zdHJ1Y3RvclxuICB8IHtcbiAgICAgIGdldFByb21pc2U6ICgpID0+IFByb21pc2VDb25zdHJ1Y3RvcjtcbiAgICB9O1xuLyoqXG4gKiBTZXJ2ZXMgYXMgYSBzdGFibGUgdHlwZSBpZGVudGlmaWVyIGFjcm9zcyBkaWZmZXJlbnQgUHJvbWlzZSBjb25zdHJ1Y3RvciBlbnZpcm9ubWVudHNcbiAqXG4gKiBUaGlzIGNsYXNzIGlzIHVzZWQgdG8gZW5zdXJlIHR5cGUgcmVjb2duaXRpb24gd29ya3Mgd2hlbiBzYW1lLWNsYXNzIGluc3RhbmNlcyBjb21lIGZyb21cbiAqIGRpZmZlcmVudCBQcm9taXNlIGNvbnN0cnVjdG9yIGVudmlyb25tZW50cyAoZS5nLiBkaWZmZXJlbnQgbHlueCBpbnN0YW5jZXMpXG4gKi9cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBMeW54UmVhZGFibGVTdHJlYW0ge31cblxuZnVuY3Rpb24gcmVzb2x2ZVByb21pc2VDdG9yKHByb3ZpZGVyOiBQcm9taXNlUHJvdmlkZXIpOiBQcm9taXNlQ29uc3RydWN0b3Ige1xuICBpZiAodHlwZW9mIHByb3ZpZGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIHByb3ZpZGVyO1xuICB9XG4gIHJldHVybiBwcm92aWRlci5nZXRQcm9taXNlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzKHByb3ZpZGVyOiBQcm9taXNlUHJvdmlkZXIpOiBhbnkge1xuICByZXR1cm4gY2xhc3MgUmVhZGFibGVTdHJlYW1cbiAgICBleHRlbmRzIEx5bnhSZWFkYWJsZVN0cmVhbVxuICAgIGltcGxlbWVudHMgU3RyZWFtRGVsZWdhdGUge1xuICAgIHByaXZhdGUgX19Qcm9taXNlOiBQcm9taXNlQ29uc3RydWN0b3I7XG4gICAgcHJpdmF0ZSBfX2V2ZW50Q2VudGVyOiBFdmVudEVtaXR0ZXI7XG4gICAgcHJpdmF0ZSBfX2RhdGFSZWNlaXZlZDogQXJyYXlCdWZmZXJbXTtcbiAgICBwcml2YXRlIF9fZG9uZTogYm9vbGVhbjtcbiAgICBwcml2YXRlIF9fY2FuY2VsbGVkOiBib29sZWFuO1xuICAgIHByaXZhdGUgX19sb2NrZWQ6IGJvb2xlYW47XG4gICAgcHJpdmF0ZSBfX2Vycm9yOiBFcnJvcjtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgIHN1cGVyKCk7XG4gICAgICB0aGlzLl9fUHJvbWlzZSA9IHJlc29sdmVQcm9taXNlQ3Rvcihwcm92aWRlcik7XG4gICAgICB0aGlzLl9fZGF0YVJlY2VpdmVkID0gW107XG4gICAgICB0aGlzLl9fZG9uZSA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2NhbmNlbGxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2xvY2tlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICAgIH1cbiAgICBvbkRhdGEoZGF0YTogQXJyYXlCdWZmZXIpOiB2b2lkIHtcbiAgICAgIGlmICh0aGlzLl9fY2FuY2VsbGVkKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuX19kYXRhUmVjZWl2ZWQucHVzaChkYXRhKTtcbiAgICAgIHRoaXMuX19ldmVudENlbnRlci5lbWl0KCd3YWl0U2lnbmFsJywgbnVsbCk7XG4gICAgfVxuICAgIG9uRW5kKCk6IHZvaWQge1xuICAgICAgdGhpcy5fX2RvbmUgPSB0cnVlO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyLmVtaXQoJ3dhaXRTaWduYWwnLCBudWxsKTtcbiAgICB9XG4gICAgb25FcnJvcihlcnJvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgICB0aGlzLl9fZXJyb3IgPSBuZXcgRXJyb3IoZXJyb3IpO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyLmVtaXQoJ3dhaXRTaWduYWwnLCBudWxsKTtcbiAgICB9XG4gICAgcHJpdmF0ZSBwcm9jZXNzUmVhZChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIGlmICh0aGlzLl9fZXJyb3IpIHtcbiAgICAgICAgcmV0dXJuIHJlamVjdCh0aGlzLl9fZXJyb3IpO1xuICAgICAgfVxuICAgICAgaWYgKFxuICAgICAgICB0aGlzLl9fY2FuY2VsbGVkIHx8XG4gICAgICAgICh0aGlzLl9fZG9uZSAmJiB0aGlzLl9fZGF0YVJlY2VpdmVkLmxlbmd0aCA9PSAwKVxuICAgICAgKSB7XG4gICAgICAgIHJldHVybiByZXNvbHZlKHsgZG9uZTogdHJ1ZSwgdmFsdWU6IHVuZGVmaW5lZCB9KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLl9fZGF0YVJlY2VpdmVkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgY3VyckRhdGEgPSB0aGlzLl9fZGF0YVJlY2VpdmVkLnNoaWZ0KCk7XG4gICAgICAgIHJldHVybiByZXNvbHZlKHsgZG9uZTogZmFsc2UsIHZhbHVlOiBjdXJyRGF0YSB9KTtcbiAgICAgIH1cbiAgICAgIC8vIHdhaXQgZm9yIHNpZ25hbHNcbiAgICAgIGNvbnN0IHdhaXRTaWduYWwgPSAoKSA9PiB7XG4gICAgICAgIHRoaXMuX19ldmVudENlbnRlci5yZW1vdmVMaXN0ZW5lcignd2FpdFNpZ25hbCcsIHdhaXRTaWduYWwpO1xuICAgICAgICB0aGlzLnByb2Nlc3NSZWFkKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9O1xuXG4gICAgICB0aGlzLl9fZXZlbnRDZW50ZXIuYWRkTGlzdGVuZXIoJ3dhaXRTaWduYWwnLCB3YWl0U2lnbmFsLCB0aGlzKTtcbiAgICB9XG4gICAgcHVibGljIF9fcmVhZCgpIHtcbiAgICAgIHJldHVybiBuZXcgdGhpcy5fX1Byb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICB0aGlzLnByb2Nlc3NSZWFkKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgcHVibGljIGdldCBsb2NrZWQoKSB7XG4gICAgICByZXR1cm4gdGhpcy5fX2xvY2tlZDtcbiAgICB9XG4gICAgcHVibGljIGNhbmNlbChyZWFzb24/OiBhbnkpIHtcbiAgICAgIHRoaXMuX19jYW5jZWxsZWQgPSB0cnVlO1xuICAgICAgdGhpcy5fX2RhdGFSZWNlaXZlZCA9IG51bGw7XG4gICAgICB0aGlzLl9fZXZlbnRDZW50ZXIuZW1pdCgnd2FpdFNpZ25hbCcsIG51bGwpO1xuICAgICAgcmV0dXJuIHRoaXMuX19Qcm9taXNlLnJlc29sdmUocmVhc29uKTtcbiAgICB9XG4gICAgcHVibGljIGdldFJlYWRlcigpIHtcbiAgICAgIGlmICh0aGlzLl9fbG9ja2VkKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfVxuICAgICAgdGhpcy5fX2xvY2tlZCA9IHRydWU7XG4gICAgICByZXR1cm4gbmV3IFJlYWRhYmxlU3RyZWFtRGVmYXVsdFJlYWRlcih0aGlzIGFzIGFueSk7XG4gICAgfVxuICB9O1xufVxuY2xhc3MgUmVhZGFibGVTdHJlYW1EZWZhdWx0UmVhZGVyIHtcbiAgcHJpdmF0ZSBfX3N0cmVhbTtcbiAgY29uc3RydWN0b3Ioc3RyZWFtOiBSZWFkYWJsZVN0cmVhbSkge1xuICAgIHRoaXMuX19zdHJlYW0gPSBzdHJlYW07XG4gIH1cbiAgcHVibGljIGNhbmNlbChyZWFzb24/OiBhbnkpIHtcbiAgICByZXR1cm4gdGhpcy5fX3N0cmVhbS5jYW5jZWwocmVhc29uKTtcbiAgfVxuICBwdWJsaWMgcmVhZCgpIHtcbiAgICByZXR1cm4gdGhpcy5fX3N0cmVhbS5fX3JlYWQoKTtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IFRleHREZWNvZGVyIH0gZnJvbSAnLi9UZXh0RGVjb2Rlcic7XG5pbXBvcnQgeyBUZXh0RW5jb2RlciB9IGZyb20gJy4vVGV4dEVuY29kZXInO1xuaW1wb3J0IHsgTHlueFJlYWRhYmxlU3RyZWFtIH0gZnJvbSAnLi9SZWFkYWJsZVN0cmVhbSc7XG5leHBvcnQgY2xhc3MgQm9keU1peGluIHtcbiAgX2FycmF5QnVmZmVyOiBBcnJheUJ1ZmZlcjtcbiAgX2JvZHlTdHJlYW06IEx5bnhSZWFkYWJsZVN0cmVhbTtcbiAgX2JvZHlVc2VkOiBib29sZWFuO1xuICBfZW5hYmxlRmV0Y2hBUElTdGFuZGFyZFN0cmVhbWluZzogYm9vbGVhbjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IG5ldyBBcnJheUJ1ZmZlcigwKTtcbiAgICB0aGlzLl9ib2R5U3RyZWFtID0gbnVsbDtcbiAgICB0aGlzLl9ib2R5VXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgPSBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgc2FmZVVzZUJvZHk8VD4odXNlOiAoYm9keTogQXJyYXlCdWZmZXIpID0+IFQpOiBUIHtcbiAgICBpZiAodGhpcy5fYm9keVVzZWQpIHtcbiAgICAgIC8vIFRPRE8oaHV6aGFuYm8ubHVjKTogdGhyb3cgYSBlcnJvciBpZiB0aGUgYnJlYWsgY2hhbmdlIGlzIG9rLlxuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICBjb25zdCByZXQgPSB1c2UodGhpcy5fYXJyYXlCdWZmZXIpO1xuICAgIHRoaXMuX2JvZHlVc2VkID0gdHJ1ZTtcbiAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IG51bGw7XG4gICAgcmV0dXJuIHJldDtcbiAgfVxuXG4gIHByaXZhdGUgY2xvbmVBcnJheUJ1ZmZlcihzcmM6IEFycmF5QnVmZmVyKSB7XG4gICAgcmV0dXJuIHNyYy5zbGljZSgwKTtcbiAgfVxuXG4gIHByb3RlY3RlZCBzZXRCb2R5KFxuICAgIGJvZHk/OiBCb2R5SW5pdCB8IEJvZHlNaXhpbiB8IFJlYWRhYmxlU3RyZWFtLFxuICAgIGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmc/OiBib29sZWFuXG4gICkge1xuICAgIGlmIChib2R5IGluc3RhbmNlb2YgQm9keU1peGluKSB7XG4gICAgICBpZiAoYm9keS5fYm9keVVzZWQgfHwgYm9keS5fYm9keVN0cmVhbSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2JvZHkgdXNlZCwgb3IgdHJ5IHRvIGNvcHkgYm9keSBzdHJlYW0nKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gdGhpcy5jbG9uZUFycmF5QnVmZmVyKGJvZHkuX2FycmF5QnVmZmVyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKGJvZHkgaW5zdGFuY2VvZiBBcnJheUJ1ZmZlcikge1xuICAgICAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IHRoaXMuY2xvbmVBcnJheUJ1ZmZlcihib2R5KTtcbiAgICAgIH0gZWxzZSBpZiAoYm9keSBpbnN0YW5jZW9mIERhdGFWaWV3KSB7XG4gICAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gdGhpcy5jbG9uZUFycmF5QnVmZmVyKFxuICAgICAgICAgIGJvZHkuYnVmZmVyLnNsaWNlKGJvZHkuYnl0ZU9mZnNldCwgYm9keS5ieXRlT2Zmc2V0ICsgYm9keS5ieXRlTGVuZ3RoKVxuICAgICAgICApO1xuICAgICAgfSBlbHNlIGlmIChBcnJheUJ1ZmZlci5pc1ZpZXcoYm9keSkpIHtcbiAgICAgICAgdGhpcy5fYXJyYXlCdWZmZXIgPSB0aGlzLmNsb25lQXJyYXlCdWZmZXIoYm9keS5idWZmZXIpO1xuICAgICAgfSBlbHNlIGlmIChib2R5KSB7XG4gICAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKGJvZHkudG9TdHJpbmcoKSkuYnVmZmVyO1xuICAgICAgfVxuICAgICAgaWYgKGJvZHkgaW5zdGFuY2VvZiBMeW54UmVhZGFibGVTdHJlYW0pIHtcbiAgICAgICAgdGhpcy5fYm9keVN0cmVhbSA9IGJvZHk7XG4gICAgICAgIHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgPSBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBhcnJheUJ1ZmZlcigpOiBQcm9taXNlPEFycmF5QnVmZmVyPiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBBcnJheUJ1ZmZlcigwKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBidWZmZXI7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUodGhpcy5zYWZlVXNlQm9keSgoYm9keSkgPT4gYm9keSkpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXQgYm9keSgpIHtcbiAgICBpZiAodGhpcy5fYm9keVVzZWQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignYm9keSB1c2VkJyk7XG4gICAgfVxuICAgIHRoaXMuX2JvZHlVc2VkID0gdHJ1ZTtcbiAgICByZXR1cm4gdGhpcy5fYm9keVN0cmVhbTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB0ZXh0KCk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICcnO1xuICAgICAgfVxuICAgICAgcmV0dXJuIG5ldyBUZXh0RGVjb2RlcigpLmRlY29kZShidWZmZXIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLnNhZmVVc2VCb2R5KChib2R5KSA9PlxuICAgICAgICBuZXcgVGV4dERlY29kZXIoKS5kZWNvZGUoYm9keSlcbiAgICAgICk7XG4gICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBqc29uKCk6IFByb21pc2U8YW55PiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9XG4gICAgICBjb25zdCB0ZXh0ID0gbmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJ1ZmZlcik7XG4gICAgICByZXR1cm4gSlNPTi5wYXJzZSh0ZXh0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcmVzdWx0ID0gdGhpcy5zYWZlVXNlQm9keSgoYm9keSkgPT4gbmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJvZHkpKTtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzdWx0KS50aGVuKCh0ZXh0KSA9PiBKU09OLnBhcnNlKHRleHQpKTtcbiAgICB9XG4gIH1cblxuICAvLyBUT0RPKGh1emhhbmJvLmx1Yyk6IHRoZXNlIEFQSXMgcmVseSBvbiBmb3VuZGFtZW50YWwgdHlwZXNcbiAgLy8gd2hpY2ggcmVxdWlyZSBleHRyYSB3b3JrcyB0byBzdXBwb3J0LCB3ZSB3aWxsIHN1cHBvcnQgdGhlc2VcbiAgLy8gbGF0ZXIgd2hlbiB3ZSBoYXZlIGltcGxlbWVudGVkIHRoZXNlIHR5cGVzLlxuXG4gIC8vIGJsb2IoKTogQmxvYjtcbiAgLy8gZm9ybURhdGEoKTogRm9ybURhdGE7XG4gIC8vIGNsb25lU3RyZWFtKCk6IFJlYWRhYmxlU3RyZWFtO1xuXG4gIHB1YmxpYyBnZXQgYm9keVVzZWQoKSB7XG4gICAgcmV0dXJuIHRoaXMuX2JvZHlVc2VkO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBnZXRBcnJheUJ1ZmZlck9mU3RyZWFtaW5nKCk6IFByb21pc2U8QXJyYXlCdWZmZXI+IHtcbiAgICBjb25zdCBjaHVua3M6IFVpbnQ4QXJyYXlbXSA9IFtdO1xuICAgIGxldCB0b3RhbExlbmd0aCA9IDA7XG4gICAgY29uc3QgcmVhZGVyID0gKCh0aGlzXG4gICAgICAuX2JvZHlTdHJlYW0gYXMgdW5rbm93bikgYXMgUmVhZGFibGVTdHJlYW0pLmdldFJlYWRlcigpO1xuICAgIHtcbiAgICAgIC8vIDEuIHJlYWQgYWxsIGRhdGEgY2h1bmtzXG4gICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICBjb25zdCB7IGRvbmUsIHZhbHVlIH0gPSBhd2FpdCByZWFkZXIucmVhZCgpO1xuICAgICAgICBpZiAoZG9uZSkge1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNodW5rcy5wdXNoKG5ldyBVaW50OEFycmF5KHZhbHVlKSk7XG4gICAgICAgIHRvdGFsTGVuZ3RoICs9IHZhbHVlLmJ5dGVMZW5ndGg7XG4gICAgICB9XG4gICAgICAvLyAyLiBjcmVhdGUgZmluYWxCdWZmZXIgYW5kIG1lcmdlIGRhdGFzXG4gICAgICBjb25zdCBmaW5hbEJ1ZmZlciA9IG5ldyBVaW50OEFycmF5KHRvdGFsTGVuZ3RoKTtcbiAgICAgIGxldCBvZmZzZXQgPSAwO1xuICAgICAgZm9yIChjb25zdCBjaHVuayBvZiBjaHVua3MpIHtcbiAgICAgICAgZmluYWxCdWZmZXIuc2V0KGNodW5rLCBvZmZzZXQpO1xuICAgICAgICBvZmZzZXQgKz0gY2h1bmsuYnl0ZUxlbmd0aDtcbiAgICAgIH1cbiAgICAgIHJldHVybiBmaW5hbEJ1ZmZlci5idWZmZXI7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBjb25zdW1lU3RyZWFtKCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKHRoaXMuX2JvZHlVc2VkKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICB0aGlzLl9ib2R5VXNlZCA9IHRydWU7XG4gICAgcmV0dXJuIGF3YWl0IHRoaXMuZ2V0QXJyYXlCdWZmZXJPZlN0cmVhbWluZygpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAbGljZW5zZSBNSVRcbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9tc3dqcy9oZWFkZXJzLXBvbHlmaWxsL2Jsb2IvbWFpbi9MSUNFTlNFXG4gKlxuQ29weXJpZ2h0IChjKSAyMDIw4oCTcHJlc2VudCBBcnRlbSBaYWtoYXJjaGVua29cblxuUGVybWlzc2lvbiBpcyBoZXJlYnkgZ3JhbnRlZCwgZnJlZSBvZiBjaGFyZ2UsIHRvIGFueSBwZXJzb24gb2J0YWluaW5nIGEgY29weSBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHMgdG8gdXNlLCBjb3B5LCBtb2RpZnksIG1lcmdlLCBwdWJsaXNoLCBkaXN0cmlidXRlLCBzdWJsaWNlbnNlLCBhbmQvb3Igc2VsbCBjb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXMgZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW4gYWxsIGNvcGllcyBvciBzdWJzdGFudGlhbCBwb3J0aW9ucyBvZiB0aGUgU29mdHdhcmUuXG5cblRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCBcIkFTIElTXCIsIFdJVEhPVVQgV0FSUkFOVFkgT0YgQU5ZIEtJTkQsIEVYUFJFU1MgT1IgSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRSBBVVRIT1JTIE9SIENPUFlSSUdIVCBIT0xERVJTIEJFIExJQUJMRSBGT1IgQU5ZIENMQUlNLCBEQU1BR0VTIE9SIE9USEVSIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU4gVEhFIFNPRlRXQVJFLlxuICovXG5leHBvcnQgY2xhc3MgSGVhZGVycyB7XG4gIHByaXZhdGUgX2hlYWRlcnNfbWFwOiBNYXA8c3RyaW5nLCBzdHJpbmc+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgbm9ybWFsaXplTmFtZShuYW1lOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHJldHVybiBTdHJpbmcobmFtZSkucmVwbGFjZSgvW0EtWl0vZywgKGNoYXJhY3RlcikgPT5cbiAgICAgIFN0cmluZy5mcm9tQ2hhckNvZGUoY2hhcmFjdGVyLmNoYXJDb2RlQXQoMCkgKyAweDIwKVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGlzSHR0cFdoaXRlc3BhY2UoY2hhckNvZGU6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICBjaGFyQ29kZSA9PT0gMHgwOSB8fFxuICAgICAgY2hhckNvZGUgPT09IDB4MGEgfHxcbiAgICAgIGNoYXJDb2RlID09PSAweDBkIHx8XG4gICAgICBjaGFyQ29kZSA9PT0gMHgyMFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIG5vcm1hbGl6ZVZhbHVlKHZhbHVlOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSBTdHJpbmcodmFsdWUpO1xuICAgIGxldCBzdGFydCA9IDA7XG4gICAgbGV0IGVuZCA9IG5vcm1hbGl6ZWQubGVuZ3RoO1xuXG4gICAgd2hpbGUgKHN0YXJ0IDwgZW5kICYmIHRoaXMuaXNIdHRwV2hpdGVzcGFjZShub3JtYWxpemVkLmNoYXJDb2RlQXQoc3RhcnQpKSkge1xuICAgICAgc3RhcnQrKztcbiAgICB9XG4gICAgd2hpbGUgKFxuICAgICAgZW5kID4gc3RhcnQgJiZcbiAgICAgIHRoaXMuaXNIdHRwV2hpdGVzcGFjZShub3JtYWxpemVkLmNoYXJDb2RlQXQoZW5kIC0gMSkpXG4gICAgKSB7XG4gICAgICBlbmQtLTtcbiAgICB9XG5cbiAgICByZXR1cm4gbm9ybWFsaXplZC5zbGljZShzdGFydCwgZW5kKTtcbiAgfVxuXG4gIHByaXZhdGUgc29ydGVkRW50cmllcygpOiBbc3RyaW5nLCBzdHJpbmddW10ge1xuICAgIHJldHVybiBBcnJheS5mcm9tKHRoaXMuX2hlYWRlcnNfbWFwLmVudHJpZXMoKSkuc29ydCgoW2xlZnRdLCBbcmlnaHRdKSA9PiB7XG4gICAgICBpZiAobGVmdCA8IHJpZ2h0KSB7XG4gICAgICAgIHJldHVybiAtMTtcbiAgICAgIH1cbiAgICAgIGlmIChsZWZ0ID4gcmlnaHQpIHtcbiAgICAgICAgcmV0dXJuIDE7XG4gICAgICB9XG4gICAgICByZXR1cm4gMDtcbiAgICB9KTtcbiAgfVxuXG4gIGNvbnN0cnVjdG9yKGluaXQ/OiBIZWFkZXJzSW5pdCkge1xuICAgIGlmIChpbml0ID09PSBudWxsIHx8IHR5cGVvZiBpbml0ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSGVhZGVycyBpbml0IHdpdGggbnVsbC9udW1iZXJgKTtcbiAgICB9XG4gICAgaWYgKGluaXQgaW5zdGFuY2VvZiBIZWFkZXJzKSB7XG4gICAgICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBpbml0KSB7XG4gICAgICAgIHRoaXMuYXBwZW5kKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShpbml0KSkge1xuICAgICAgaW5pdC5mb3JFYWNoKChbbmFtZSwgdmFsdWVdKSA9PiB7XG4gICAgICAgIHRoaXMuYXBwZW5kKG5hbWUsIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUuam9pbignICcpIDogdmFsdWUpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChpbml0KSB7XG4gICAgICBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhpbml0KS5mb3JFYWNoKChuYW1lKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbHVlID0gaW5pdFtuYW1lXTtcbiAgICAgICAgdGhpcy5hcHBlbmQobmFtZSwgQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZS5qb2luKCcgJykgOiB2YWx1ZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBbU3ltYm9sLnRvU3RyaW5nVGFnXSA9ICdIZWFkZXJzJztcblxuICBbU3ltYm9sLml0ZXJhdG9yXSgpIHtcbiAgICByZXR1cm4gdGhpcy5lbnRyaWVzKCk7XG4gIH1cblxuICAqa2V5cygpOiBJdGVyYWJsZUl0ZXJhdG9yPHN0cmluZz4ge1xuICAgIGZvciAoY29uc3QgW2tleV0gb2YgdGhpcy5zb3J0ZWRFbnRyaWVzKCkpIHtcbiAgICAgIHlpZWxkIGtleTtcbiAgICB9XG4gIH1cblxuICAqdmFsdWVzKCk6IEl0ZXJhYmxlSXRlcmF0b3I8c3RyaW5nPiB7XG4gICAgZm9yIChjb25zdCBbLCB2YWx1ZV0gb2YgdGhpcy5zb3J0ZWRFbnRyaWVzKCkpIHtcbiAgICAgIHlpZWxkIHZhbHVlO1xuICAgIH1cbiAgfVxuXG4gICplbnRyaWVzKCk6IEl0ZXJhYmxlSXRlcmF0b3I8W3N0cmluZywgc3RyaW5nXT4ge1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgdGhpcy5zb3J0ZWRFbnRyaWVzKCkpIHtcbiAgICAgIHlpZWxkIGVudHJ5O1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBSZXR1cm5zIGEgYm9vbGVhbiBzdGF0aW5nIHdoZXRoZXIgYSBgSGVhZGVyc2Agb2JqZWN0IGNvbnRhaW5zIGEgY2VydGFpbiBoZWFkZXIuXG4gICAqL1xuICBoYXMobmFtZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuX2hlYWRlcnNfbWFwLmhhcyh0aGlzLm5vcm1hbGl6ZU5hbWUobmFtZSkpO1xuICB9XG5cbiAgLyoqXG4gICAqIFJldHVybnMgYSBgQnl0ZVN0cmluZ2Agc2VxdWVuY2Ugb2YgYWxsIHRoZSB2YWx1ZXMgb2YgYSBoZWFkZXIgd2l0aCBhIGdpdmVuIG5hbWUuXG4gICAqL1xuICBnZXQobmFtZTogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMuX2hlYWRlcnNfbWFwLmdldCh0aGlzLm5vcm1hbGl6ZU5hbWUobmFtZSkpID8/IG51bGw7XG4gIH1cblxuICAvKipcbiAgICogU2V0cyBhIG5ldyB2YWx1ZSBmb3IgYW4gZXhpc3RpbmcgaGVhZGVyIGluc2lkZSBhIGBIZWFkZXJzYCBvYmplY3QsIG9yIGFkZHMgdGhlIGhlYWRlciBpZiBpdCBkb2VzIG5vdCBhbHJlYWR5IGV4aXN0LlxuICAgKi9cbiAgc2V0KG5hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuX2hlYWRlcnNfbWFwLnNldCh0aGlzLm5vcm1hbGl6ZU5hbWUobmFtZSksIHRoaXMubm9ybWFsaXplVmFsdWUodmFsdWUpKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBBcHBlbmRzIGEgbmV3IHZhbHVlIG9udG8gYW4gZXhpc3RpbmcgaGVhZGVyIGluc2lkZSBhIGBIZWFkZXJzYCBvYmplY3QsIG9yIGFkZHMgdGhlIGhlYWRlciBpZiBpdCBkb2VzIG5vdCBhbHJlYWR5IGV4aXN0LlxuICAgKi9cbiAgYXBwZW5kKG5hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRWYWx1ZSA9IHRoaXMubm9ybWFsaXplVmFsdWUodmFsdWUpO1xuICAgIGxldCByZXNvbHZlZFZhbHVlID0gdGhpcy5oYXMobmFtZSlcbiAgICAgID8gYCR7dGhpcy5nZXQobmFtZSl9LCAke25vcm1hbGl6ZWRWYWx1ZX1gXG4gICAgICA6IG5vcm1hbGl6ZWRWYWx1ZTtcblxuICAgIHRoaXMuc2V0KG5hbWUsIHJlc29sdmVkVmFsdWUpO1xuICB9XG5cbiAgLyoqXG4gICAqIERlbGV0ZXMgYSBoZWFkZXIgZnJvbSB0aGUgYEhlYWRlcnNgIG9iamVjdC5cbiAgICovXG4gIGRlbGV0ZShuYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLl9oZWFkZXJzX21hcC5kZWxldGUodGhpcy5ub3JtYWxpemVOYW1lKG5hbWUpKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUcmF2ZXJzZXMgdGhlIGBIZWFkZXJzYCBvYmplY3QsXG4gICAqIGNhbGxpbmcgdGhlIGdpdmVuIGNhbGxiYWNrIGZvciBlYWNoIGhlYWRlci5cbiAgICovXG4gIGZvckVhY2g8VGhpc0FyZyA9IHRoaXM+KFxuICAgIGNhbGxiYWNrOiAoXG4gICAgICB0aGlzOiBUaGlzQXJnLFxuICAgICAgdmFsdWU6IHN0cmluZyxcbiAgICAgIG5hbWU6IHN0cmluZyxcbiAgICAgIHBhcmVudDogdGhpc1xuICAgICkgPT4gdm9pZCxcbiAgICB0aGlzQXJnPzogVGhpc0FyZ1xuICApIHtcbiAgICBmb3IgKGNvbnN0IFtuYW1lLCB2YWx1ZV0gb2YgdGhpcy5lbnRyaWVzKCkpIHtcbiAgICAgIGNhbGxiYWNrLmNhbGwodGhpc0FyZywgdmFsdWUsIG5hbWUsIHRoaXMpO1xuICAgIH1cbiAgfVxufVxuIiwgIi8vIE1JVCBMaWNlbnNlXG5cbi8vIENvcHlyaWdodCAoYykgMjAxNyBtb2xzc29uXG5cbi8vIFBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbi8vIG9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbi8vIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbi8vIHRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbi8vIGNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuLy8gZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuLy8gVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW4gYWxsXG4vLyBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG4vLyBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG4vLyBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbi8vIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuLy8gQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuLy8gTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbi8vIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU4gVEhFXG4vLyBTT0ZUV0FSRS5cblxuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuLi9ldmVudCc7XG5cbmludGVyZmFjZSBBYm9ydEV2ZW50IHtcbiAgdHlwZTogJ2Fib3J0JztcbiAgcmVhc29uPzogYW55O1xufVxuXG5leHBvcnQgY2xhc3MgQWJvcnRTaWduYWwgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwcml2YXRlIF9hYm9ydGVkOiBib29sZWFuO1xuICBwcml2YXRlIF9yZWFzb246IGFueTtcblxuICBwdWJsaWMgb25hYm9ydDogKC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdm9pZDtcblxuICBnZXQgYWJvcnRlZCgpIHtcbiAgICByZXR1cm4gdGhpcy5fYWJvcnRlZDtcbiAgfVxuXG4gIGdldCByZWFzb24oKSB7XG4gICAgcmV0dXJuIHRoaXMuX3JlYXNvbjtcbiAgfVxuXG4gIHByaXZhdGUgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLl9hYm9ydGVkID0gZmFsc2U7XG4gIH1cblxuICBnZXQgW1N5bWJvbC50b1N0cmluZ1RhZ10oKSB7XG4gICAgcmV0dXJuICdbb2JqZWN0IEFib3J0U2lnbmFsXSc7XG4gIH1cblxuICBkaXNwYXRjaEV2ZW50KGV2ZW50OiBBYm9ydEV2ZW50KSB7XG4gICAgaWYgKGV2ZW50LnR5cGUgPT09ICdhYm9ydCcpIHtcbiAgICAgIHRoaXMuX2Fib3J0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5fcmVhc29uID0gZXZlbnQucmVhc29uO1xuICAgICAgaWYgKHR5cGVvZiB0aGlzLm9uYWJvcnQgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpcy5vbmFib3J0LmNhbGwodGhpcywgZXZlbnQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHN1cGVyLmVtaXQoZXZlbnQudHlwZSwgZXZlbnQpO1xuICB9XG5cbiAgYWRkRXZlbnRMaXN0ZW5lcih0eXBlOiBzdHJpbmcsIGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkKSB7XG4gICAgc3VwZXIuYWRkTGlzdGVuZXIodHlwZSwgbGlzdGVuZXIpO1xuICB9XG5cbiAgcmVtb3ZlRXZlbnRMaXN0ZW5lcih0eXBlOiBzdHJpbmcsIGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkKSB7XG4gICAgc3VwZXIucmVtb3ZlTGlzdGVuZXIodHlwZSwgbGlzdGVuZXIpO1xuICB9XG5cbiAgc3RhdGljIF9fY3JlYXRlKCkge1xuICAgIHJldHVybiBuZXcgQWJvcnRTaWduYWwoKTtcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgQWJvcnRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBfc2lnbmFsOiBBYm9ydFNpZ25hbDtcbiAgZ2V0IHNpZ25hbCgpIHtcbiAgICByZXR1cm4gdGhpcy5fc2lnbmFsO1xuICB9XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5fc2lnbmFsID0gQWJvcnRTaWduYWwuX19jcmVhdGUoKTtcbiAgfVxuXG4gIGFib3J0KHJlYXNvbj86IGFueSkge1xuICAgIGxldCBzaWduYWxSZWFzb24gPSByZWFzb247XG4gICAgaWYgKHNpZ25hbFJlYXNvbiA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBzaWduYWxSZWFzb24gPSBuZXcgRXJyb3IoJ1RoaXMgb3BlcmF0aW9uIHdhcyBhYm9ydGVkJyk7XG4gICAgICBzaWduYWxSZWFzb24ubmFtZSA9ICdBYm9ydEVycm9yJztcbiAgICB9XG5cbiAgICBjb25zdCBldmVudDogQWJvcnRFdmVudCA9IHtcbiAgICAgIHR5cGU6ICdhYm9ydCcsXG4gICAgICByZWFzb246IHNpZ25hbFJlYXNvbixcbiAgICB9O1xuXG4gICAgdGhpcy5zaWduYWwuZGlzcGF0Y2hFdmVudChldmVudCk7XG4gIH1cblxuICBnZXQgW1N5bWJvbC50b1N0cmluZ1RhZ10oKSB7XG4gICAgcmV0dXJuICdbb2JqZWN0IEFib3J0Q29udHJvbGxlcl0nO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHsgQm9keU1peGluIH0gZnJvbSAnLi9Cb2R5TWl4aW4nO1xuaW1wb3J0IHsgSGVhZGVycyB9IGZyb20gJy4vSGVhZGVycyc7XG5pbXBvcnQgeyBBYm9ydENvbnRyb2xsZXIsIEFib3J0U2lnbmFsIH0gZnJvbSAnLi9BYm9ydENvbnRyb2xsZXInO1xuXG50eXBlIFJlcXVlc3RMeW54RXh0ZW5zaW9uID0gUmVjb3JkPHN0cmluZywgYW55PjtcblxuaW50ZXJmYWNlIFJlcXVlc3RJbml0SW5uZXIgZXh0ZW5kcyBSZXF1ZXN0SW5pdCB7XG4gIGx5bnhFeHRlbnNpb24/OiBSZXF1ZXN0THlueEV4dGVuc2lvbjtcbn1cblxuZXhwb3J0IGNsYXNzIFJlcXVlc3QgZXh0ZW5kcyBCb2R5TWl4aW4ge1xuICBwcml2YXRlIF91cmw6IHN0cmluZztcbiAgcHJpdmF0ZSBfaGVhZGVyczogSGVhZGVycztcbiAgcHJpdmF0ZSBfbWV0aG9kOiBzdHJpbmc7XG4gIHByaXZhdGUgX3NpZ25hbDogQWJvcnRTaWduYWw7XG4gIHByaXZhdGUgX2x5bnhFeHRlbnNpb246IFJlcXVlc3RMeW54RXh0ZW5zaW9uO1xuXG4gIGdldCB1cmwoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3VybDtcbiAgfVxuXG4gIGdldCBoZWFkZXJzKCkge1xuICAgIHJldHVybiB0aGlzLl9oZWFkZXJzO1xuICB9XG5cbiAgZ2V0IG1ldGhvZCgpIHtcbiAgICByZXR1cm4gdGhpcy5fbWV0aG9kO1xuICB9XG5cbiAgZ2V0IHNpZ25hbCgpIHtcbiAgICByZXR1cm4gdGhpcy5fc2lnbmFsO1xuICB9XG5cbiAgZ2V0IGx5bnhFeHRlbnNpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMuX2x5bnhFeHRlbnNpb247XG4gIH1cblxuICBjb25zdHJ1Y3RvcihpbnB1dDogUmVxdWVzdEluZm8sIG9wdGlvbnM/OiBSZXF1ZXN0SW5pdElubmVyKSB7XG4gICAgc3VwZXIoKTtcbiAgICBvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIGlmIChpbnB1dCBpbnN0YW5jZW9mIFJlcXVlc3QpIHtcbiAgICAgIGlmIChpbnB1dC5ib2R5VXNlZCkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdBbHJlYWR5IHJlYWQnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuX3VybCA9IGlucHV0LnVybDtcbiAgICAgIGlmICghb3B0aW9ucy5oZWFkZXJzKSB7XG4gICAgICAgIHRoaXMuX2hlYWRlcnMgPSBuZXcgSGVhZGVycyhpbnB1dC5oZWFkZXJzIGFzIGdsb2JhbFRoaXMuSGVhZGVycyk7XG4gICAgICB9XG4gICAgICB0aGlzLl9tZXRob2QgPSBpbnB1dC5tZXRob2Q7XG4gICAgICB0aGlzLl9zaWduYWwgPSAoaW5wdXQuc2lnbmFsIGFzIGFueSkgYXMgQWJvcnRTaWduYWw7XG4gICAgICB0aGlzLnNldEJvZHkoaW5wdXQuX2FycmF5QnVmZmVyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5fdXJsID0gU3RyaW5nKGlucHV0KTtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5oZWFkZXJzIHx8ICF0aGlzLmhlYWRlcnMpIHtcbiAgICAgIHRoaXMuX2hlYWRlcnMgPSBuZXcgSGVhZGVycyhvcHRpb25zLmhlYWRlcnMpO1xuICAgIH1cbiAgICB0aGlzLl9tZXRob2QgPSBvcHRpb25zLm1ldGhvZCB8fCB0aGlzLm1ldGhvZCB8fCAnR0VUJztcbiAgICB0aGlzLl9tZXRob2QgPSB0aGlzLl9tZXRob2QudG9VcHBlckNhc2UoKTtcblxuICAgIGlmICgodGhpcy5tZXRob2QgPT09ICdHRVQnIHx8IHRoaXMubWV0aG9kID09PSAnSEVBRCcpICYmIG9wdGlvbnMuYm9keSkge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignQm9keSBub3QgYWxsb3dlZCBmb3IgR0VUIG9yIEhFQUQgcmVxdWVzdHMnKTtcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9wdGlvbnMuc2lnbmFsICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgdGhpcy5fc2lnbmFsID0gKG9wdGlvbnMuc2lnbmFsIGFzIGFueSkgYXMgQWJvcnRTaWduYWw7XG4gICAgfVxuICAgIHRoaXMuX3NpZ25hbCA9IHRoaXMuX3NpZ25hbCB8fCBBYm9ydFNpZ25hbC5fX2NyZWF0ZSgpO1xuXG4gICAgdGhpcy5fbHlueEV4dGVuc2lvbiA9IG9wdGlvbnMubHlueEV4dGVuc2lvbiB8fCB7fTtcblxuICAgIGlmICghdGhpcy5faGVhZGVycy5nZXQoJ0NvbnRlbnQtVHlwZScpKSB7XG4gICAgICBpZiAodHlwZW9mIG9wdGlvbnMuYm9keSA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgdGhpcy5faGVhZGVycy5zZXQoJ0NvbnRlbnQtVHlwZScsICd0ZXh0L3BsYWluO2NoYXJzZXQ9VVRGLTgnKTtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGdsb2JhbFRoaXMuVVJMU2VhcmNoUGFyYW1zICYmXG4gICAgICAgIG9wdGlvbnMuYm9keSBpbnN0YW5jZW9mIFVSTFNlYXJjaFBhcmFtc1xuICAgICAgKSB7XG4gICAgICAgIHRoaXMuX2hlYWRlcnMuc2V0KFxuICAgICAgICAgICdDb250ZW50LVR5cGUnLFxuICAgICAgICAgICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQ7Y2hhcnNldD1VVEYtOCdcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSBpZiAob3B0aW9ucy5ib2R5IGluc3RhbmNlb2YgQXJyYXlCdWZmZXIpIHtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuX2hlYWRlcnMuc2V0KCdDb250ZW50LVR5cGUnLCAndGV4dC9wbGFpbjtjaGFyc2V0PVVURi04Jyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zZXRCb2R5KG9wdGlvbnMuYm9keSk7XG4gIH1cblxuICBwdWJsaWMgY2xvbmUoKTogUmVxdWVzdCB7XG4gICAgY29uc3QgY2xvbmVkID0gbmV3IFJlcXVlc3QodGhpcyBhcyBhbnksIHtcbiAgICAgIG1ldGhvZDogdGhpcy5tZXRob2QsXG4gICAgfSk7XG5cbiAgICBjbG9uZWQuc2V0Qm9keSh0aGlzKTtcbiAgICByZXR1cm4gY2xvbmVkO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHsgQm9keU1peGluIH0gZnJvbSAnLi9Cb2R5TWl4aW4nO1xuaW1wb3J0IHsgSGVhZGVycyB9IGZyb20gJy4vSGVhZGVycyc7XG5cbnR5cGUgUmVzcG9uc2VMeW54RXh0ZW5zaW9uID0gUmVjb3JkPHN0cmluZywgYW55PjtcblxuaW50ZXJmYWNlIFJlc3BvbnNlSW5pdElubmVyIGV4dGVuZHMgUmVzcG9uc2VJbml0IHtcbiAgdXJsPzogc3RyaW5nO1xuICBseW54RXh0ZW5zaW9uPzogUmVzcG9uc2VMeW54RXh0ZW5zaW9uO1xufVxuXG5leHBvcnQgY2xhc3MgUmVzcG9uc2UgZXh0ZW5kcyBCb2R5TWl4aW4ge1xuICBwcml2YXRlIF91cmw6IHN0cmluZztcbiAgcHJpdmF0ZSBfc3RhdHVzOiBudW1iZXI7XG4gIHByaXZhdGUgX3N0YXR1c1RleHQ6IHN0cmluZztcbiAgcHJpdmF0ZSBfb2s6IGJvb2xlYW47XG4gIHByaXZhdGUgX2hlYWRlcnM6IEhlYWRlcnM7XG4gIHByaXZhdGUgX2x5bnhFeHRlbnNpb246IFJlc3BvbnNlTHlueEV4dGVuc2lvbjtcblxuICBnZXQgdXJsKCkge1xuICAgIHJldHVybiB0aGlzLl91cmw7XG4gIH1cblxuICBnZXQgc3RhdHVzKCkge1xuICAgIHJldHVybiB0aGlzLl9zdGF0dXM7XG4gIH1cblxuICBnZXQgc3RhdHVzVGV4dCgpIHtcbiAgICByZXR1cm4gdGhpcy5fc3RhdHVzVGV4dDtcbiAgfVxuXG4gIGdldCBvaygpIHtcbiAgICByZXR1cm4gdGhpcy5fb2s7XG4gIH1cblxuICBnZXQgaGVhZGVycygpIHtcbiAgICByZXR1cm4gdGhpcy5faGVhZGVycztcbiAgfVxuXG4gIGdldCBseW54RXh0ZW5zaW9uKCkge1xuICAgIHJldHVybiB0aGlzLl9seW54RXh0ZW5zaW9uO1xuICB9XG5cbiAgY29uc3RydWN0b3IoXG4gICAgYm9keUluaXQ/OiBCb2R5SW5pdCxcbiAgICBvcHRpb25zPzogUmVzcG9uc2VJbml0SW5uZXIsXG4gICAgZW5hYmxlRmV0Y2hBUElTdGFuZGFyZFN0cmVhbWluZz86IGJvb2xlYW5cbiAgKSB7XG4gICAgc3VwZXIoKTtcbiAgICBvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIHRoaXMuX3N0YXR1cyA9IG9wdGlvbnMuc3RhdHVzID09PSB1bmRlZmluZWQgPyAyMDAgOiBvcHRpb25zLnN0YXR1cztcbiAgICBpZiAodGhpcy5fc3RhdHVzIDwgMjAwIHx8IHRoaXMuX3N0YXR1cyA+IDU5OSkge1xuICAgICAgdGhyb3cgbmV3IFJhbmdlRXJyb3IoXG4gICAgICAgIFwiRmFpbGVkIHRvIGNvbnN0cnVjdCAnUmVzcG9uc2UnOiBUaGUgc3RhdHVzIHByb3ZpZGVkICgwKSBpcyBvdXRzaWRlIHRoZSByYW5nZSBbMjAwLCA1OTldLlwiXG4gICAgICApO1xuICAgIH1cbiAgICB0aGlzLl9vayA9IHRoaXMuX3N0YXR1cyA+PSAyMDAgJiYgdGhpcy5fc3RhdHVzIDwgMzAwO1xuICAgIHRoaXMuX3N0YXR1c1RleHQgPVxuICAgICAgb3B0aW9ucy5zdGF0dXNUZXh0ID09PSB1bmRlZmluZWQgPyAnJyA6ICcnICsgb3B0aW9ucy5zdGF0dXNUZXh0O1xuICAgIHRoaXMuX2hlYWRlcnMgPSBuZXcgSGVhZGVycyhvcHRpb25zLmhlYWRlcnMpO1xuICAgIHRoaXMuX3VybCA9IG9wdGlvbnMudXJsIHx8ICcnO1xuICAgIHRoaXMuX2x5bnhFeHRlbnNpb24gPSBvcHRpb25zLmx5bnhFeHRlbnNpb24gfHwge307XG4gICAgdGhpcy5zZXRCb2R5KGJvZHlJbml0LCBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nKTtcbiAgfVxuXG4gIHB1YmxpYyBjbG9uZSgpOiBSZXNwb25zZSB7XG4gICAgY29uc3QgY2xvbmVkID0gbmV3IFJlc3BvbnNlKG51bGwsIHtcbiAgICAgIHN0YXR1czogdGhpcy5fc3RhdHVzLFxuICAgICAgc3RhdHVzVGV4dDogdGhpcy5fc3RhdHVzVGV4dCxcbiAgICAgIGhlYWRlcnM6IG5ldyBIZWFkZXJzKHRoaXMuX2hlYWRlcnMpLFxuICAgICAgdXJsOiB0aGlzLl91cmwsXG4gICAgfSk7XG5cbiAgICBjbG9uZWQuc2V0Qm9keSh0aGlzKTtcblxuICAgIHJldHVybiBjbG9uZWQ7XG4gIH1cbn1cbiIsICIvKipcbiAqIENvcHlyaWdodCAoYykgTWV0YSBQbGF0Zm9ybXMsIEluYy4gYW5kIGFmZmlsaWF0ZXMuXG4gKlxuICogVGhpcyBzb3VyY2UgY29kZSBpcyBsaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UgZm91bmQgaW4gdGhlXG4gKiBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG4gKlxuICovXG5cbmZ1bmN0aW9uIHZhbGlkYXRlQmFzZVVybCh1cmwpIHtcbiAgICAvLyBmcm9tIHRoaXMgTUlULWxpY2Vuc2VkIGdpc3Q6IGh0dHBzOi8vZ2lzdC5naXRodWIuY29tL2RwZXJpbmkvNzI5Mjk0XG4gICAgcmV0dXJuIC9eKD86KD86KD86aHR0cHM/fGZ0cCk6KT9cXC9cXC8pKD86KD86WzEtOV1cXGQ/fDFcXGRcXGR8MlswMV1cXGR8MjJbMC0zXSkoPzpcXC4oPzoxP1xcZHsxLDJ9fDJbMC00XVxcZHwyNVswLTVdKSl7Mn0oPzpcXC4oPzpbMS05XVxcZD98MVxcZFxcZHwyWzAtNF1cXGR8MjVbMC00XSkpfCg/Oig/OlthLXowLTlcXHUwMGExLVxcdWZmZmZdW2EtejAtOVxcdTAwYTEtXFx1ZmZmZl8tXXswLDYyfSk/W2EtejAtOVxcdTAwYTEtXFx1ZmZmZl1cXC4pKig/OlthLXpcXHUwMGExLVxcdWZmZmZdezIsfVxcLj8pKSg/OjpcXGR7Miw1fSk/KD86Wy8/I11cXFMqKT8kLy50ZXN0KFxuICAgICAgdXJsLFxuICAgICk7XG4gIH1cbiAgXG5leHBvcnQgY2xhc3MgVVJMIHtcbiAgICBfdXJsO1xuICAgIF9zZWFyY2hQYXJhbXNJbnN0YW5jZSA9IG51bGw7XG4gIFxuICAgIGNvbnN0cnVjdG9yKHVybCwgYmFzZSkge1xuICAgICAgbGV0IGJhc2VVcmwgPSBudWxsO1xuICAgICAgaWYgKCFiYXNlIHx8IHZhbGlkYXRlQmFzZVVybCh1cmwpKSB7XG4gICAgICAgIHRoaXMuX3VybCA9IHVybDtcbiAgICAgICAgaWYgKCF0aGlzLl91cmwuZW5kc1dpdGgoJy8nKSkge1xuICAgICAgICAgIHRoaXMuX3VybCArPSAnLyc7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICh0eXBlb2YgYmFzZSA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICBiYXNlVXJsID0gYmFzZTtcbiAgICAgICAgICBpZiAoIXZhbGlkYXRlQmFzZVVybChiYXNlVXJsKSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSW52YWxpZCBiYXNlIFVSTDogJHtiYXNlVXJsfWApO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBiYXNlVXJsID0gYmFzZS50b1N0cmluZygpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChiYXNlVXJsLmVuZHNXaXRoKCcvJykpIHtcbiAgICAgICAgICBiYXNlVXJsID0gYmFzZVVybC5zbGljZSgwLCBiYXNlVXJsLmxlbmd0aCAtIDEpO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdXJsLnN0YXJ0c1dpdGgoJy8nKSkge1xuICAgICAgICAgIHVybCA9IGAvJHt1cmx9YDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYmFzZVVybC5lbmRzV2l0aCh1cmwpKSB7XG4gICAgICAgICAgdXJsID0gJyc7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5fdXJsID0gYCR7YmFzZVVybH0ke3VybH1gO1xuICAgICAgfVxuICAgIH1cblxuICAgIGdldCBocmVmKCkge1xuICAgICAgcmV0dXJuIHRoaXMudG9TdHJpbmcoKTtcbiAgICB9XG4gIFxuICAgIGdldCBzZWFyY2hQYXJhbXMoKSB7XG4gICAgICBpZiAodGhpcy5fc2VhcmNoUGFyYW1zSW5zdGFuY2UgPT0gbnVsbCkge1xuICAgICAgICB0aGlzLl9zZWFyY2hQYXJhbXNJbnN0YW5jZSA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0aGlzLl9zZWFyY2hQYXJhbXNJbnN0YW5jZTtcbiAgICB9XG4gIFxuICAgIHRvSlNPTigpIHtcbiAgICAgIHJldHVybiB0aGlzLnRvU3RyaW5nKCk7XG4gICAgfVxuICBcbiAgICB0b1N0cmluZygpIHtcbiAgICAgIGlmICh0aGlzLl9zZWFyY2hQYXJhbXNJbnN0YW5jZSA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fdXJsO1xuICAgICAgfVxuICBcbiAgICAgIGNvbnN0IGluc3RhbmNlU3RyaW5nID0gdGhpcy5fc2VhcmNoUGFyYW1zSW5zdGFuY2UudG9TdHJpbmcoKTtcbiAgICAgIGNvbnN0IHNlcGFyYXRvciA9IHRoaXMuX3VybC5pbmRleE9mKCc/JykgPiAtMSA/ICcmJyA6ICc/JztcbiAgICAgIHJldHVybiB0aGlzLl91cmwgKyBzZXBhcmF0b3IgKyBpbnN0YW5jZVN0cmluZztcbiAgICB9XG4gIH1cbiAgIiwgIi8vIE1JVCBMaWNlbnNlXG5cbi8vIENvcHlyaWdodCAoYykgMjAxNiBKZXJyeSBCZW5keVxuXG4vLyBQZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG4vLyBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG4vLyBpbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG4vLyB0byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG4vLyBjb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbi8vIGZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cbi8vIFRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluIGFsbFxuLy8gY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuLy8gVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuLy8gSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG4vLyBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbi8vIEFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbi8vIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG4vLyBPVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOIFRIRVxuLy8gU09GVFdBUkUuXG5cbi8qKiFcbiAqIHVybC1zZWFyY2gtcGFyYW1zLXBvbHlmaWxsXG4gKlxuICogQGF1dGhvciBKZXJyeSBCZW5keSAoaHR0cHM6Ly9naXRodWIuY29tL2plcnJ5YmVuZHkpXG4gKiBAbGljZW5jZSBNSVRcbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gVVJMU2VhcmNoUGFyYW1zUG9seWZpbGwoc2VsZikge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICBjb25zdCBfX1VSTFNlYXJjaFBhcmFtc19fID0gXCJfX1VSTFNlYXJjaFBhcmFtc19fXCI7XG4vKipcbiAqIE1ha2UgYSBVUkxTZWFyY2hQYXJhbXMgaW5zdGFuY2VcbiAqXG4gKiBAcGFyYW0ge29iamVjdHxzdHJpbmd8VVJMU2VhcmNoUGFyYW1zfSBzZWFyY2hcbiAqIEBjb25zdHJ1Y3RvclxuICovXG5mdW5jdGlvbiBVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbChzZWFyY2gpIHtcbiAgICBzZWFyY2ggPSBzZWFyY2ggfHwgXCJcIjtcblxuICAgIC8vIHN1cHBvcnQgY29uc3RydWN0IG9iamVjdCB3aXRoIGFub3RoZXIgVVJMU2VhcmNoUGFyYW1zIGluc3RhbmNlXG4gICAgaWYgKHNlYXJjaCBpbnN0YW5jZW9mIFVSTFNlYXJjaFBhcmFtcykge1xuICAgICAgICBzZWFyY2ggPSBzZWFyY2gudG9TdHJpbmcoKTtcbiAgICB9XG4gICAgdGhpcyBbX19VUkxTZWFyY2hQYXJhbXNfX10gPSBwYXJzZVRvRGljdChzZWFyY2gpO1xufVxuXG5jb25zdCBwcm90b3R5cGUgPSBVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbC5wcm90b3R5cGU7XG5cbi8qKlxuICogQXBwZW5kcyBhIHNwZWNpZmllZCBrZXkvdmFsdWUgcGFpciBhcyBhIG5ldyBzZWFyY2ggcGFyYW1ldGVyLlxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcGFyYW0ge3N0cmluZ30gdmFsdWVcbiAqL1xucHJvdG90eXBlLmFwcGVuZCA9IGZ1bmN0aW9uKG5hbWUsIHZhbHVlKSB7XG4gICAgYXBwZW5kVG8odGhpcyBbX19VUkxTZWFyY2hQYXJhbXNfX10sIG5hbWUsIHZhbHVlKTtcbn07XG5cbi8qKlxuICogRGVsZXRlcyB0aGUgZ2l2ZW4gc2VhcmNoIHBhcmFtZXRlciwgYW5kIGl0cyBhc3NvY2lhdGVkIHZhbHVlLFxuICogZnJvbSB0aGUgbGlzdCBvZiBhbGwgc2VhcmNoIHBhcmFtZXRlcnMuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IG5hbWVcbiAqL1xucHJvdG90eXBlWydkZWxldGUnXSA9IGZ1bmN0aW9uKG5hbWUpIHtcbiAgICBkZWxldGUgdGhpcyBbX19VUkxTZWFyY2hQYXJhbXNfX10gW25hbWVdO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBmaXJzdCB2YWx1ZSBhc3NvY2lhdGVkIHRvIHRoZSBnaXZlbiBzZWFyY2ggcGFyYW1ldGVyLlxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcmV0dXJucyB7c3RyaW5nfG51bGx9XG4gKi9cbnByb3RvdHlwZS5nZXQgPSBmdW5jdGlvbihuYW1lKSB7XG4gICAgdmFyIGRpY3QgPSB0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXTtcbiAgICByZXR1cm4gdGhpcy5oYXMobmFtZSkgPyBkaWN0W25hbWVdWzBdIDogbnVsbDtcbn07XG5cbi8qKlxuICogUmV0dXJucyBhbGwgdGhlIHZhbHVlcyBhc3NvY2lhdGlvbiB3aXRoIGEgZ2l2ZW4gc2VhcmNoIHBhcmFtZXRlci5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZVxuICogQHJldHVybnMge0FycmF5fVxuICovXG5wcm90b3R5cGUuZ2V0QWxsID0gZnVuY3Rpb24obmFtZSkge1xuICAgIHZhciBkaWN0ID0gdGhpcyBbX19VUkxTZWFyY2hQYXJhbXNfX107XG4gICAgcmV0dXJuIHRoaXMuaGFzKG5hbWUpID8gZGljdCBbbmFtZV0uc2xpY2UoMCkgOiBbXTtcbn07XG5cbi8qKlxuICogUmV0dXJucyBhIEJvb2xlYW4gaW5kaWNhdGluZyBpZiBzdWNoIGEgc2VhcmNoIHBhcmFtZXRlciBleGlzdHMuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IG5hbWVcbiAqIEByZXR1cm5zIHtib29sZWFufVxuICovXG5wcm90b3R5cGUuaGFzID0gZnVuY3Rpb24obmFtZSkge1xuICAgIHJldHVybiBoYXNPd25Qcm9wZXJ0eSh0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXSwgbmFtZSk7XG59O1xuXG4vKipcbiAqIFNldHMgdGhlIHZhbHVlIGFzc29jaWF0ZWQgdG8gYSBnaXZlbiBzZWFyY2ggcGFyYW1ldGVyIHRvXG4gKiB0aGUgZ2l2ZW4gdmFsdWUuIElmIHRoZXJlIHdlcmUgc2V2ZXJhbCB2YWx1ZXMsIGRlbGV0ZSB0aGVcbiAqIG90aGVycy5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZVxuICogQHBhcmFtIHtzdHJpbmd9IHZhbHVlXG4gKi9cbnByb3RvdHlwZS5zZXQgPSBmdW5jdGlvbiBzZXQobmFtZSwgdmFsdWUpIHtcbiAgICB0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXVtuYW1lXSA9IFsnJyArIHZhbHVlXTtcbn07XG5cbi8qKlxuICogUmV0dXJucyBhIHN0cmluZyBjb250YWluaW5nIGEgcXVlcnkgc3RyaW5nIHN1aXRhYmxlIGZvciB1c2UgaW4gYSBVUkwuXG4gKlxuICogQHJldHVybnMge3N0cmluZ31cbiAqL1xucHJvdG90eXBlLnRvU3RyaW5nID0gZnVuY3Rpb24oKSB7XG4gICAgdmFyIGRpY3QgPSB0aGlzW19fVVJMU2VhcmNoUGFyYW1zX19dLCBxdWVyeSA9IFtdLCBpLCBrZXksIG5hbWUsIHZhbHVlO1xuICAgIGZvciAoa2V5IGluIGRpY3QpIHtcbiAgICAgICAgbmFtZSA9IGVuY29kZShrZXkpO1xuICAgICAgICBmb3IgKGkgPSAwLCB2YWx1ZSA9IGRpY3Rba2V5XTsgaSA8IHZhbHVlLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBxdWVyeS5wdXNoKG5hbWUgKyAnPScgKyBlbmNvZGUodmFsdWVbaV0pKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcXVlcnkuam9pbignJicpO1xufTtcblxucHJvdG90eXBlLnBvbHlmaWxsID0gdHJ1ZTtcbnByb3RvdHlwZVtTeW1ib2wudG9TdHJpbmdUYWddID0gJ1VSTFNlYXJjaFBhcmFtcyc7XG5cbi8qKlxuICpcbiAqIEBwYXJhbSB7ZnVuY3Rpb259IGNhbGxiYWNrXG4gKiBAcGFyYW0ge29iamVjdH0gdGhpc0FyZ1xuICovXG5wcm90b3R5cGUuZm9yRWFjaCA9IGZ1bmN0aW9uKGNhbGxiYWNrLCB0aGlzQXJnKSB7XG4gICAgdmFyIGRpY3QgPSBwYXJzZVRvRGljdCh0aGlzLnRvU3RyaW5nKCkpO1xuICAgIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKGRpY3QpLmZvckVhY2goZnVuY3Rpb24obmFtZSkge1xuICAgICAgICBkaWN0W25hbWVdLmZvckVhY2goZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwodGhpc0FyZywgdmFsdWUsIG5hbWUsIHRoaXMpO1xuICAgICAgICB9LCB0aGlzKTtcbiAgICB9LCB0aGlzKTtcbn07XG5cbi8qKlxuICogU29ydCBhbGwgbmFtZS12YWx1ZSBwYWlyc1xuICovXG5wcm90b3R5cGUuc29ydCA9IGZ1bmN0aW9uKCkge1xuICAgIHZhciBkaWN0ID0gcGFyc2VUb0RpY3QodGhpcy50b1N0cmluZygpKSwga2V5cyA9IFtdLCBrLCBpLCBqO1xuICAgIGZvciAoayBpbiBkaWN0KSB7XG4gICAgICAgIGtleXMucHVzaChrKTtcbiAgICB9XG4gICAga2V5cy5zb3J0KCk7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwga2V5cy5sZW5ndGg7IGkrKykge1xuICAgICAgICB0aGlzWydkZWxldGUnXShrZXlzW2ldKTtcbiAgICB9XG4gICAgZm9yIChpID0gMDsgaSA8IGtleXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdmFyIGtleSA9IGtleXNbaV0sIHZhbHVlcyA9IGRpY3Rba2V5XTtcbiAgICAgICAgZm9yIChqID0gMDsgaiA8IHZhbHVlcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgdGhpcy5hcHBlbmQoa2V5LCB2YWx1ZXNbal0pO1xuICAgICAgICB9XG4gICAgfVxufTtcblxuLyoqXG4gKiBSZXR1cm5zIGFuIGl0ZXJhdG9yIGFsbG93aW5nIHRvIGdvIHRocm91Z2ggYWxsIGtleXMgb2ZcbiAqIHRoZSBrZXkvdmFsdWUgcGFpcnMgY29udGFpbmVkIGluIHRoaXMgb2JqZWN0LlxuICpcbiAqIEByZXR1cm5zIHtmdW5jdGlvbn1cbiAqL1xucHJvdG90eXBlLmtleXMgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgaXRlbXMgPSBbXTtcbiAgICB0aGlzLmZvckVhY2goZnVuY3Rpb24oaXRlbSwgbmFtZSkge1xuICAgICAgICBpdGVtcy5wdXNoKG5hbWUpO1xuICAgIH0pO1xuICAgIHJldHVybiBtYWtlSXRlcmF0b3IoaXRlbXMpO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIGFuIGl0ZXJhdG9yIGFsbG93aW5nIHRvIGdvIHRocm91Z2ggYWxsIHZhbHVlcyBvZlxuICogdGhlIGtleS92YWx1ZSBwYWlycyBjb250YWluZWQgaW4gdGhpcyBvYmplY3QuXG4gKlxuICogQHJldHVybnMge2Z1bmN0aW9ufVxuICovXG5wcm90b3R5cGUudmFsdWVzID0gZnVuY3Rpb24oKSB7XG4gICAgdmFyIGl0ZW1zID0gW107XG4gICAgdGhpcy5mb3JFYWNoKGZ1bmN0aW9uKGl0ZW0pIHtcbiAgICAgICAgaXRlbXMucHVzaChpdGVtKTtcbiAgICB9KTtcbiAgICByZXR1cm4gbWFrZUl0ZXJhdG9yKGl0ZW1zKTtcbn07XG5cbi8qKlxuICogUmV0dXJucyBhbiBpdGVyYXRvciBhbGxvd2luZyB0byBnbyB0aHJvdWdoIGFsbCBrZXkvdmFsdWVcbiAqIHBhaXJzIGNvbnRhaW5lZCBpbiB0aGlzIG9iamVjdC5cbiAqXG4gKiBAcmV0dXJucyB7ZnVuY3Rpb259XG4gKi9cbnByb3RvdHlwZS5lbnRyaWVzID0gZnVuY3Rpb24oKSB7XG4gICAgdmFyIGl0ZW1zID0gW107XG4gICAgdGhpcy5mb3JFYWNoKGZ1bmN0aW9uKGl0ZW0sIG5hbWUpIHtcbiAgICAgICAgaXRlbXMucHVzaChbbmFtZSwgaXRlbV0pO1xuICAgIH0pO1xuICAgIHJldHVybiBtYWtlSXRlcmF0b3IoaXRlbXMpO1xufTtcblxucHJvdG90eXBlW1N5bWJvbC5pdGVyYXRvcl0gPSBwcm90b3R5cGUuZW50cmllcztcblxuT2JqZWN0LmRlZmluZVByb3BlcnR5KHByb3RvdHlwZSwgJ3NpemUnLCB7XG4gICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciBkaWN0ID0gcGFyc2VUb0RpY3QodGhpcy50b1N0cmluZygpKVxuICAgICAgICBpZiAocHJvdG90eXBlID09PSB0aGlzKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdJbGxlZ2FsIGludm9jYXRpb24gYXQgVVJMU2VhcmNoUGFyYW1zLmludm9rZUdldHRlcicpXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIE9iamVjdC5rZXlzKGRpY3QpLnJlZHVjZShmdW5jdGlvbiAocHJldiwgY3VyKSB7XG4gICAgICAgICAgICByZXR1cm4gcHJldiArIGRpY3RbY3VyXS5sZW5ndGg7XG4gICAgICAgIH0sIDApO1xuICAgIH1cbn0pO1xuXG5mdW5jdGlvbiBlbmNvZGUoc3RyKSB7XG4gICAgdmFyIHJlcGxhY2UgPSB7XG4gICAgICAgICchJzogJyUyMScsXG4gICAgICAgIFwiJ1wiOiAnJTI3JyxcbiAgICAgICAgJygnOiAnJTI4JyxcbiAgICAgICAgJyknOiAnJTI5JyxcbiAgICAgICAgJ34nOiAnJTdFJyxcbiAgICAgICAgJyUyMCc6ICcrJyxcbiAgICAgICAgJyUwMCc6ICdcXHgwMCdcbiAgICB9O1xuICAgIHJldHVybiBlbmNvZGVVUklDb21wb25lbnQoc3RyKS5yZXBsYWNlKC9bISdcXChcXCl+XXwlMjB8JTAwL2csIGZ1bmN0aW9uKG1hdGNoKSB7XG4gICAgICAgIHJldHVybiByZXBsYWNlW21hdGNoXTtcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gZGVjb2RlKHN0cikge1xuICAgIHJldHVybiBzdHJcbiAgICAgICAgLnJlcGxhY2UoL1sgK10vZywgJyUyMCcpXG4gICAgICAgIC5yZXBsYWNlKC8oJVthLWYwLTldezJ9KSsvaWcsIGZ1bmN0aW9uKG1hdGNoKSB7XG4gICAgICAgICAgICByZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KG1hdGNoKTtcbiAgICAgICAgfSk7XG59XG5cbmZ1bmN0aW9uIG1ha2VJdGVyYXRvcihhcnIpIHtcbiAgICB2YXIgaXRlcmF0b3IgPSB7XG4gICAgICAgIG5leHQ6IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgdmFyIHZhbHVlID0gYXJyLnNoaWZ0KCk7XG4gICAgICAgICAgICByZXR1cm4ge2RvbmU6IHZhbHVlID09PSB1bmRlZmluZWQsIHZhbHVlOiB2YWx1ZX07XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgaXRlcmF0b3JbU3ltYm9sLml0ZXJhdG9yXSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICByZXR1cm4gaXRlcmF0b3I7XG4gICAgfTtcblxuICAgIHJldHVybiBpdGVyYXRvcjtcbn1cblxuZnVuY3Rpb24gcGFyc2VUb0RpY3Qoc2VhcmNoKSB7XG4gICAgdmFyIGRpY3QgPSB7fTtcblxuICAgIGlmICh0eXBlb2Ygc2VhcmNoID09PSBcIm9iamVjdFwiKSB7XG4gICAgICAgIC8vIGlmIGBzZWFyY2hgIGlzIGFuIGFycmF5LCB0cmVhdCBpdCBhcyBhIHNlcXVlbmNlXG4gICAgICAgIGlmIChpc0FycmF5KHNlYXJjaCkpIHtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc2VhcmNoLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgdmFyIGl0ZW0gPSBzZWFyY2hbaV07XG4gICAgICAgICAgICAgICAgaWYgKGlzQXJyYXkoaXRlbSkgJiYgaXRlbS5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgICAgICAgICAgICAgYXBwZW5kVG8oZGljdCwgaXRlbVswXSwgaXRlbVsxXSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkZhaWxlZCB0byBjb25zdHJ1Y3QgJ1VSTFNlYXJjaFBhcmFtcyc6IFNlcXVlbmNlIGluaXRpYWxpemVyIG11c3Qgb25seSBjb250YWluIHBhaXIgZWxlbWVudHNcIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBmb3IgKHZhciBrZXkgaW4gc2VhcmNoKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNlYXJjaC5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICAgICAgICAgIGFwcGVuZFRvKGRpY3QsIGtleSwgc2VhcmNoW2tleV0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfSBlbHNlIHtcbiAgICAgICAgLy8gcmVtb3ZlIGZpcnN0ICc/J1xuICAgICAgICBpZiAoc2VhcmNoLmluZGV4T2YoXCI/XCIpID09PSAwKSB7XG4gICAgICAgICAgICBzZWFyY2ggPSBzZWFyY2guc2xpY2UoMSk7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIgcGFpcnMgPSBzZWFyY2guc3BsaXQoXCImXCIpO1xuICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IHBhaXJzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICB2YXIgdmFsdWUgPSBwYWlycyBbal0sXG4gICAgICAgICAgICAgICAgaW5kZXggPSB2YWx1ZS5pbmRleE9mKCc9Jyk7XG5cbiAgICAgICAgICAgIGlmICgtMSA8IGluZGV4KSB7XG4gICAgICAgICAgICAgICAgYXBwZW5kVG8oZGljdCwgZGVjb2RlKHZhbHVlLnNsaWNlKDAsIGluZGV4KSksIGRlY29kZSh2YWx1ZS5zbGljZShpbmRleCArIDEpKSk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaWYgKHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGFwcGVuZFRvKGRpY3QsIGRlY29kZSh2YWx1ZSksICcnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gZGljdDtcbn1cblxuZnVuY3Rpb24gYXBwZW5kVG8oZGljdCwgbmFtZSwgdmFsdWUpIHtcbiAgICB2YXIgdmFsID0gdHlwZW9mIHZhbHVlID09PSAnc3RyaW5nJyA/IHZhbHVlIDogKFxuICAgICAgICB2YWx1ZSAhPT0gbnVsbCAmJiB2YWx1ZSAhPT0gdW5kZWZpbmVkICYmIHR5cGVvZiB2YWx1ZS50b1N0cmluZyA9PT0gJ2Z1bmN0aW9uJyA/IHZhbHVlLnRvU3RyaW5nKCkgOiBKU09OLnN0cmluZ2lmeSh2YWx1ZSlcbiAgICApO1xuXG4gICAgLy8gIzQ3IFByZXZlbnQgdXNpbmcgYGhhc093blByb3BlcnR5YCBhcyBhIHByb3BlcnR5IG5hbWVcbiAgICBpZiAoaGFzT3duUHJvcGVydHkoZGljdCwgbmFtZSkpIHtcbiAgICAgICAgZGljdFtuYW1lXS5wdXNoKHZhbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgZGljdFtuYW1lXSA9IFt2YWxdO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gaXNBcnJheSh2YWwpIHtcbiAgICByZXR1cm4gISF2YWwgJiYgJ1tvYmplY3QgQXJyYXldJyA9PT0gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHZhbCk7XG59XG5cbmZ1bmN0aW9uIGhhc093blByb3BlcnR5KG9iaiwgcHJvcCkge1xuICAgIHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKTtcbn1cblxuc2VsZi5VUkxTZWFyY2hQYXJhbXMgPSBzZWxmLlVSTFNlYXJjaFBhcmFtcyA/PyBVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbDtcblxufSIsICJpbXBvcnQgeyBMeW54IH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHsgQmFzZUV2ZW50T3JpZywgVGFyZ2V0IH0gZnJvbSAnLi4vLi4vLi4vLi4vdHlwZXMvdHlwZXMvY29tbW9uL2V2ZW50cyc7XG5cbnR5cGUgRXZlbnRTb3VyY2VFdmVudCA9IHtcbiAgZGF0YTogc3RyaW5nO1xuICBldmVudD86IHN0cmluZztcbiAgaWQ/OiBzdHJpbmc7XG4gIFtrZXk6IHN0cmluZ106IGFueTtcbn07XG50eXBlIEV2ZW50ID0gQmFzZUV2ZW50T3JpZzxhbnk+O1xuXG5pbnRlcmZhY2UgRmV0Y2hFdmVudFNvdXJjZU9wdGlvbnMgZXh0ZW5kcyBSZXF1ZXN0SW5pdCB7fVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRXZlbnRTb3VyY2UoZmV0Y2g6IEx5bnhbJ2ZldGNoJ10pOiBhbnkge1xuICByZXR1cm4gY2xhc3MgRXZlbnRTb3VyY2Uge1xuICAgIHByaXZhdGUgdXJsOiBzdHJpbmc7XG4gICAgcHJpdmF0ZSBvcHRpb25zOiBGZXRjaEV2ZW50U291cmNlT3B0aW9ucztcbiAgICBwcml2YXRlIGxpc3RlbmVyczogUmVjb3JkPHN0cmluZywgRXZlbnRMaXN0ZW5lcltdPiA9IHt9O1xuICAgIHByaXZhdGUgX2Nsb3NlZDogYm9vbGVhbjtcbiAgICBvbm1lc3NhZ2U6IChldmVudDogRXZlbnRTb3VyY2VFdmVudCkgPT4gdm9pZDtcbiAgICBvbmVycm9yOiAoZXZlbnQ6IEV2ZW50KSA9PiB2b2lkO1xuICAgIG9ub3BlbjogKGV2ZW50OiBFdmVudCkgPT4gdm9pZDtcblxuICAgIGNvbnN0cnVjdG9yKHVybDogc3RyaW5nLCBvcHRpb25zOiBGZXRjaEV2ZW50U291cmNlT3B0aW9ucyA9IHt9KSB7XG4gICAgICB0aGlzLnVybCA9IHVybDtcbiAgICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gICAgICB0aGlzLl9jbG9zZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuX2Nvbm5lY3QoKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgY2xvc2UoKTogdm9pZCB7XG4gICAgICB0aGlzLl9jbG9zZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2Rpc3BhdGNoRXZlbnQodHlwZTogc3RyaW5nLCBldmVudDogRXZlbnRTb3VyY2VFdmVudCk6IHZvaWQge1xuICAgICAgY29uc3QgZXZlbnRUb0Rpc3BhdGNoOiBFdmVudCA9IHtcbiAgICAgICAgdHlwZTogdHlwZSxcbiAgICAgICAgZGV0YWlsOiBldmVudCxcbiAgICAgICAgdGltZXN0YW1wOiBEYXRlLm5vdygpLFxuICAgICAgICB0YXJnZXQ6IHt9IGFzIFRhcmdldCxcbiAgICAgICAgY3VycmVudFRhcmdldDoge30gYXMgVGFyZ2V0LFxuICAgICAgICBwcmV2ZW50RGVmYXVsdDogKCkgPT4ge30sXG4gICAgICAgIHN0b3BQcm9wYWdhdGlvbjogKCkgPT4ge30sXG4gICAgICB9O1xuXG4gICAgICBpZiAodHlwZSA9PT0gJ21lc3NhZ2UnICYmIHRoaXMub25tZXNzYWdlKSB7XG4gICAgICAgIHRoaXMub25tZXNzYWdlKGV2ZW50KTtcbiAgICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2Vycm9yJyAmJiB0aGlzLm9uZXJyb3IpIHtcbiAgICAgICAgdGhpcy5vbmVycm9yKGV2ZW50VG9EaXNwYXRjaCk7XG4gICAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdvcGVuJyAmJiB0aGlzLm9ub3Blbikge1xuICAgICAgICB0aGlzLm9ub3BlbihldmVudFRvRGlzcGF0Y2gpO1xuICAgICAgfVxuICAgICAgY29uc3QgbGlzdGVuZXJzID0gdGhpcy5saXN0ZW5lcnNbdHlwZV0gfHwgW107XG4gICAgICBsaXN0ZW5lcnMuZm9yRWFjaCgobGlzdGVuZXIpID0+IGxpc3RlbmVyKGV2ZW50IGFzIGFueSkpO1xuICAgIH1cblxuICAgIHB1YmxpYyBhZGRFdmVudExpc3RlbmVyKHR5cGU6IHN0cmluZywgbGlzdGVuZXI6IEV2ZW50TGlzdGVuZXIpOiB2b2lkIHtcbiAgICAgIHRoaXMubGlzdGVuZXJzW3R5cGVdID0gdGhpcy5saXN0ZW5lcnNbdHlwZV0gfHwgW107XG4gICAgICB0aGlzLmxpc3RlbmVyc1t0eXBlXS5wdXNoKGxpc3RlbmVyKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgcmVtb3ZlRXZlbnRMaXN0ZW5lcih0eXBlOiBzdHJpbmcsIGxpc3RlbmVyOiBFdmVudExpc3RlbmVyKTogdm9pZCB7XG4gICAgICB0aGlzLmxpc3RlbmVyc1t0eXBlXSA9IHRoaXMubGlzdGVuZXJzW3R5cGVdIHx8IFtdO1xuICAgICAgdGhpcy5saXN0ZW5lcnNbdHlwZV0gPSB0aGlzLmxpc3RlbmVyc1t0eXBlXS5maWx0ZXIoKGwpID0+IGwgIT09IGxpc3RlbmVyKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIF9jb25uZWN0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh0aGlzLnVybCwge1xuICAgICAgICAgIC4uLnRoaXMub3B0aW9ucyxcbiAgICAgICAgICBseW54RXh0ZW5zaW9uOiB7XG4gICAgICAgICAgICB1c2VTdHJlYW1pbmc6IHRydWUsXG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuX2Rpc3BhdGNoRXZlbnQoJ29wZW4nLCB7IGRhdGE6ICcnIH0pO1xuICAgICAgICBjb25zdCByZWFkZXIgPSByZXNwb25zZS5ib2R5LmdldFJlYWRlcigpO1xuICAgICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICAgIGNvbnN0IHsgZG9uZSwgdmFsdWUgfSA9IGF3YWl0IHJlYWRlci5yZWFkKCk7XG4gICAgICAgICAgaWYgKGRvbmUpIGJyZWFrO1xuICAgICAgICAgIGNvbnN0IHJhd0V2ZW50ID0gZ2xvYmFsVGhpcy5UZXh0Q29kZWNIZWxwZXIuZGVjb2RlKHZhbHVlKTtcbiAgICAgICAgICBjb25zdCBldmVudCA9IHRoaXMuX3BhcnNlRXZlbnQocmF3RXZlbnQpO1xuICAgICAgICAgIGlmIChldmVudCkge1xuICAgICAgICAgICAgdGhpcy5fZGlzcGF0Y2hFdmVudChldmVudC5ldmVudCB8fCAnbWVzc2FnZScsIGV2ZW50KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHRoaXMuX2Rpc3BhdGNoRXZlbnQoJ2Vycm9yJywgeyBkYXRhOiAnJywgZXJyb3I6IGVyciB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9wYXJzZUV2ZW50KHJhdzogc3RyaW5nKTogRXZlbnRTb3VyY2VFdmVudCB8IG51bGwge1xuICAgICAgY29uc3QgbGluZXMgPSByYXcuc3BsaXQoJ1xcbicpO1xuICAgICAgbGV0IGV2ZW50OiBFdmVudFNvdXJjZUV2ZW50ID0geyBkYXRhOiAnJyB9O1xuICAgICAgZm9yIChjb25zdCBsaW5lIG9mIGxpbmVzKSB7XG4gICAgICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoJ2RhdGE6JykpIHtcbiAgICAgICAgICBldmVudC5kYXRhICs9IGxpbmUuc2xpY2UoNSkudHJpbSgpICsgJ1xcbic7XG4gICAgICAgIH0gZWxzZSBpZiAobGluZS5zdGFydHNXaXRoKCdldmVudDonKSkge1xuICAgICAgICAgIGV2ZW50LmV2ZW50ID0gbGluZS5zbGljZSg2KS50cmltKCk7XG4gICAgICAgIH0gZWxzZSBpZiAobGluZS5zdGFydHNXaXRoKCdpZDonKSkge1xuICAgICAgICAgIGV2ZW50LmlkID0gbGluZS5zbGljZSgzKS50cmltKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIHJlbW92ZSBsYXN0IG5ld2xpbmVcbiAgICAgIGlmIChldmVudC5kYXRhKSBldmVudC5kYXRhID0gZXZlbnQuZGF0YS5zbGljZSgwLCAtMSk7XG4gICAgICByZXR1cm4gZXZlbnQuZGF0YSA/IGV2ZW50IDogbnVsbDtcbiAgICB9XG4gIH07XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHtcbiAgTm9kZXNSZWYgYXMgSU5vZGVzUmVmLFxuICBNdWx0aU5vZGVzUmVmIGFzIElNdWx0aU5vZGVzUmVmLFxuICBTZWxlY3RvclF1ZXJ5IGFzIElTZWxlY3RvclF1ZXJ5LFxuICB1aUZpZWxkc09wdGlvbnMsXG4gIHVpTWV0aG9kT3B0aW9ucyxcbn0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHtcbiAgRXJyb3JDb2RlLFxuICBJZGVudGlmaWVyVHlwZSxcbiAgTm9kZVNlbGVjdFRva2VuLFxuICBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHksXG59IGZyb20gJy4vaW50ZXJmYWNlJztcbmltcG9ydCB7IEludm9rZUVycm9yLCByZXBvcnRFcnJvciB9IGZyb20gJy4uL3JlcG9ydCc7XG5pbXBvcnQgeyBBbmltYXRpb25PcGVyYXRpb24sIEFuaW1hdGlvblYyIH0gZnJvbSAnLi4vYW5pbWF0aW9uJztcblxuLyoqXG4gKiBTZWxlY3RvclF1ZXJ5IGlzIGEgcXVlcnkgb2JqZWN0IHRoYXQgY2FuIGJlIHVzZWQgdG8gc2VsZWN0IG5vZGVzIGluIHRoZSBWaXJ0dWFsIERPTSB0cmVlLlxuICpcbiAqIEV4YW1wbGU6XG4gKiB0aGlzLmNyZWF0ZVNlbGVjdG9yUXVlcnkoKVxuICogICAuc2VsZWN0KCcjdmlkZW8nKVxuICogICAuaW52b2tlKHtcbiAqICAgICBtZXRob2Q6ICdzZWVrVG8nLFxuICogICAgIHBhcmFtczoge1xuICogICAgICAgZHVyYXRpb246IDEwMDAsXG4gKiAgICAgfSxcbiAqICAgICBzdWNjZXNzOiBmdW5jdGlvbiAocmVzKSB7XG4gKiAgICAgICBjb25zb2xlLmxvZyhyZXMpO1xuICogICAgIH0sXG4gKiAgICAgZmFpbDogZnVuY3Rpb24gKHJlcykge1xuICogICAgICAgY29uc29sZS5sb2cocmVzLmNvZGUsIHJlcy5kYXRhKTtcbiAqICAgICB9LFxuICogICB9KVxuICogICAuZXhlYygpO1xuICovXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZWxlY3RvclF1ZXJ5IGltcGxlbWVudHMgSVNlbGVjdG9yUXVlcnkge1xuICBwcml2YXRlIHJlYWRvbmx5IF9jb21wb25lbnQ6IHN0cmluZztcbiAgcHJpdmF0ZSByZWFkb25seSBfdGFza1F1ZXVlOiBGdW5jdGlvbltdO1xuICBwcml2YXRlIHJlYWRvbmx5IF9uYXRpdmVfcHJveHk6IFNlbGVjdG9yUXVlcnlOYXRpdmVQcm94eTtcbiAgcHJpdmF0ZSBfcm9vdF91bmlxdWVfaWQ/OiBudW1iZXI7XG5cbiAgLyoqXG4gICAqIE5vcm1hbGx5LCBhIHF1ZXJ5IGlzIGV4ZWN1dGVkIGFmdGVyIGNhbGxpbmcgZXhlYygpLlxuICAgKiBIb3dldmVyLCB3aGVuIGBfZmlyZV9pbW1lZGlhdGVseWAgaXMgc2V0IHRvIHRydWUsXG4gICAqIHRoZSBxdWVyeSB3aWxsIGJlIGV4ZWN1dGVkIGltbWVkaWF0ZWx5IGFmdGVyIHRhc2sgY29tbWl0dGVkICh3aGVuIGNhbGxpbmcgYGludm9rZSgpYCwgZXRjLilcbiAgICogd2l0aG91dCB0aGUgbmVlZCBvZiBjYWxsaW5nIGBleGVjKClgIGV4cGxpY2l0bHkuXG4gICAqXG4gICAqIFRoaXMgaXMgdXNlZCB3aGVuIFNlbGVjdG9yUXVlcnkgaXMgdXNlZCBhcyBSZWFjdFJlZi5cbiAgICovXG4gIHByaXZhdGUgX2ZpcmVfaW1tZWRpYXRlbHk6IGJvb2xlYW47XG5cbiAgcHJpdmF0ZSBjb25zdHJ1Y3RvcihcbiAgICBjb21wb25lbnQ6IHN0cmluZyxcbiAgICB0YXNrUXVldWU6IEZ1bmN0aW9uW10sXG4gICAgcHJveHk6IFNlbGVjdG9yUXVlcnlOYXRpdmVQcm94eVxuICApIHtcbiAgICB0aGlzLl9jb21wb25lbnQgPSBjb21wb25lbnQ7XG4gICAgdGhpcy5fdGFza1F1ZXVlID0gdGFza1F1ZXVlO1xuICAgIHRoaXMuX25hdGl2ZV9wcm94eSA9IHByb3h5O1xuICAgIHRoaXMuX2ZpcmVfaW1tZWRpYXRlbHkgPSBmYWxzZTtcbiAgICB0aGlzLl9yb290X3VuaXF1ZV9pZCA9IHVuZGVmaW5lZDtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tUXVlcnkoXG4gICAgcHJldlF1ZXJ5OiBTZWxlY3RvclF1ZXJ5LFxuICAgIGNvbXBvbmVudD86IHN0cmluZ1xuICApOiBTZWxlY3RvclF1ZXJ5IHtcbiAgICByZXR1cm4gbmV3IFNlbGVjdG9yUXVlcnkoXG4gICAgICBjb21wb25lbnQgPz8gcHJldlF1ZXJ5Ll9jb21wb25lbnQsXG4gICAgICBwcmV2UXVlcnkuX3Rhc2tRdWV1ZS5zbGljZSgpLFxuICAgICAgcHJldlF1ZXJ5Ll9uYXRpdmVfcHJveHlcbiAgICApO1xuICB9XG5cbiAgc3RhdGljIG5ld0VtcHR5UXVlcnkoXG4gICAgcHJveHk6IFNlbGVjdG9yUXVlcnlOYXRpdmVQcm94eSxcbiAgICBjb21wb25lbnQ/OiBzdHJpbmdcbiAgKTogU2VsZWN0b3JRdWVyeSB7XG4gICAgcmV0dXJuIG5ldyBTZWxlY3RvclF1ZXJ5KGNvbXBvbmVudCA/PyAnJywgW10sIHByb3h5KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBBY2NvcmRpbmcgdG8gYHRoaXMuX2ZpcmVfaW1tZWRpYXRlbHlgLFxuICAgKiBlaXRoZXIgZXhlY3V0ZSB0aGUgcXVlcnkgaW1tZWRpYXRlbHkgb3IgYWRkIGl0IHRvIHRoZSB0YXNrIHF1ZXVlIG9mIHRoZSBTZWxlY3RvclF1ZXJ5LlxuICAgKiBJbiB0aGUgbGF0dGVyIGNhc2UsIGEgbmV3IHF1ZXJ5IGlzIHJldHVybmVkLCBhbmQgYHRoaXNgIGlzIG5vdCBtb2RpZmllZC5cbiAgICogQHBhcmFtIHRhc2sgdGhlIHRhc2sgdG8gY29tbWl0XG4gICAqL1xuICBjb21taXRUYXNrKHRhc2s6IEZ1bmN0aW9uKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIGxldCBuZXdfcXVlcnkgPSBTZWxlY3RvclF1ZXJ5LmZyb21RdWVyeSh0aGlzLCB0aGlzLl9jb21wb25lbnQpO1xuICAgIG5ld19xdWVyeS5fdGFza1F1ZXVlLnB1c2godGFzayk7XG5cbiAgICBpZiAodGhpcy5fZmlyZV9pbW1lZGlhdGVseSkge1xuICAgICAgbmV3X3F1ZXJ5LmV4ZWMoKTtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHJldHVybiBuZXdfcXVlcnk7XG4gIH1cblxuICBpbihjb21wb25lbnQ6IHsgY3JlYXRlU2VsZWN0b3JRdWVyeTogRnVuY3Rpb24gfSk6IElTZWxlY3RvclF1ZXJ5IHtcbiAgICByZXR1cm4gY29tcG9uZW50LmNyZWF0ZVNlbGVjdG9yUXVlcnkodGhpcyk7XG4gIH1cblxuICAvKipcbiAgICogU2VsZWN0cyBhIHNpbmdsZSBub2RlIGJ5IENTUyBzZWxlY3Rvci5cbiAgICogQHBhcmFtIHNlbGVjdG9yIENTUyBzZWxlY3RvclxuICAgKi9cbiAgc2VsZWN0KHNlbGVjdG9yOiBzdHJpbmcpOiBJTm9kZXNSZWYge1xuICAgIHJldHVybiBuZXcgTm9kZXNSZWYodGhpcywge1xuICAgICAgdHlwZTogSWRlbnRpZmllclR5cGUuSURfU0VMRUNUT1IsXG4gICAgICBpZGVudGlmaWVyOiBzZWxlY3RvcixcbiAgICAgIGNvbXBvbmVudF9pZDogdGhpcy5fY29tcG9uZW50LFxuICAgICAgcm9vdF91bmlxdWVfaWQ6IHRoaXMuX3Jvb3RfdW5pcXVlX2lkLFxuICAgICAgZmlyc3Rfb25seTogdHJ1ZSxcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZWxlY3RzIGFsbCBub2RlcyBzYXRpc2Z5aW5nIENTUyBzZWxlY3Rvci5cbiAgICogQHBhcmFtIHNlbGVjdG9yIENTUyBzZWxlY3RvclxuICAgKi9cbiAgc2VsZWN0QWxsKHNlbGVjdG9yOiBzdHJpbmcpOiBJTXVsdGlOb2Rlc1JlZiB7XG4gICAgcmV0dXJuIG5ldyBOb2Rlc1JlZih0aGlzLCB7XG4gICAgICB0eXBlOiBJZGVudGlmaWVyVHlwZS5JRF9TRUxFQ1RPUixcbiAgICAgIGlkZW50aWZpZXI6IHNlbGVjdG9yLFxuICAgICAgY29tcG9uZW50X2lkOiB0aGlzLl9jb21wb25lbnQsXG4gICAgICByb290X3VuaXF1ZV9pZDogdGhpcy5fcm9vdF91bmlxdWVfaWQsXG4gICAgICBmaXJzdF9vbmx5OiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZWxlY3RzIGEgc2luZ2xlIG5vZGUgYXMgUmVhY3QgcmVmLlxuICAgKiBXaGVuIHdvcmtzIGFzIFJlYWN0UmVmLCBTZWxlY3RvclF1ZXJ5IHNob3VsZCBhY3QgbGlrZSBnZXROb2RlUmVmLCB3aGljaCBtZWFuczpcbiAgICogMS4gY2FzY2FkZSBxdWVyeSBpcyBkaXNhYmxlZC5cbiAgICogMi4gdGFza3MgYXJlIGV4ZWN1dGVkIGltbWVkaWF0ZWx5IHdpdGhvdXQgY2FsbGluZyBleGVjKCkuXG4gICAqL1xuICBzZWxlY3RSZWFjdFJlZihyZWZfc3RyaW5nOiBzdHJpbmcpOiBJTm9kZXNSZWYge1xuICAgIGlmICh0aGlzLl90YXNrUXVldWUubGVuZ3RoKSB7XG4gICAgICBjb25zdCBlcnJvck1lc3NhZ2UgPVxuICAgICAgICAnc2VsZWN0UmVhY3RSZWYoKSBzaG91bGQgYmUgY2FsbGVkIGJlZm9yZSBhbnkgb3RoZXIgc2VsZWN0b3IgcXVlcnkgbWV0aG9kcyc7XG4gICAgICBuYXRpdmVDb25zb2xlLndhcm4oZXJyb3JNZXNzYWdlKTtcbiAgICAgIGNvbnN0IGVycm9yID0gbmV3IEVycm9yKGVycm9yTWVzc2FnZSk7XG4gICAgICByZXBvcnRFcnJvcihcbiAgICAgICAgbmV3IEludm9rZUVycm9yKGVycm9yTWVzc2FnZSwgZXJyb3Iuc3RhY2spLFxuICAgICAgICB0aGlzLl9uYXRpdmVfcHJveHkubmF0aXZlQXBwXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuX2ZpcmVfaW1tZWRpYXRlbHkgPSB0cnVlO1xuICAgIHJldHVybiBuZXcgTm9kZXNSZWYodGhpcywge1xuICAgICAgdHlwZTogSWRlbnRpZmllclR5cGUuUkVGX0lELFxuICAgICAgaWRlbnRpZmllcjogcmVmX3N0cmluZyxcbiAgICAgIGNvbXBvbmVudF9pZDogdGhpcy5fY29tcG9uZW50LFxuICAgICAgcm9vdF91bmlxdWVfaWQ6IHRoaXMuX3Jvb3RfdW5pcXVlX2lkLFxuICAgICAgZmlyc3Rfb25seTogdHJ1ZSxcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZWxlY3Qgcm9vdCBub2RlIG9mIHRoZSBjb21wb25lbnQuXG4gICAqL1xuICBzZWxlY3RSb290KCk6IElOb2Rlc1JlZiB7XG4gICAgcmV0dXJuIHRoaXMuc2VsZWN0KCcnKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZWxlY3RzIGEgc2luZ2xlIG5vZGUgYnkgZWxlbWVudCBpZC5cbiAgICogV2hlbiBhIHRvdWNoIGV2ZW50IGlzIHRyaWdnZXJlZCwgdGhlIGVsZW1lbnQgaWQgb2YgdGhlIG5vZGUgaXMgcGFzc2VkIHRvIHRoZSBldmVudCBoYW5kbGVyIGFzICd1aWQnLFxuICAgKiBieSB3aGljaCBjYW4gYSBub2RlIGJlIHNlbGVjdGVkIGluIGl0cyBldmVudCBoYW5kbGVyLlxuICAgKi9cbiAgc2VsZWN0VW5pcXVlSUQodW5pcXVlSWQ6IHN0cmluZyB8IG51bWJlcik6IElOb2Rlc1JlZiB7XG4gICAgcmV0dXJuIG5ldyBOb2Rlc1JlZih0aGlzLCB7XG4gICAgICB0eXBlOiBJZGVudGlmaWVyVHlwZS5VTklRVUVfSUQsXG4gICAgICBpZGVudGlmaWVyOiB1bmlxdWVJZC50b1N0cmluZygpLFxuICAgICAgY29tcG9uZW50X2lkOiB0aGlzLl9jb21wb25lbnQsXG4gICAgICByb290X3VuaXF1ZV9pZDogdGhpcy5fcm9vdF91bmlxdWVfaWQsXG4gICAgICBmaXJzdF9vbmx5OiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIEV4ZWN1dGUgYWxsIHRhc2tzIGluIHRoZSB0YXNrIHF1ZXVlLlxuICAgKiBXaGVuIGB0aGlzLl9maXJlX2ltbWVkaWF0ZWx5YCBpcyBzZXQgdG8gdHJ1ZSwgdGhpcyBtZXRob2QgaXMgY2FsbGVkIGF1dG9tYXRpY2FsbHkuXG4gICAqL1xuICBleGVjKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5fdGFza1F1ZXVlLmxlbmd0aDsgKytpKSB7XG4gICAgICB0aGlzLl90YXNrUXVldWVbaV0odGhpcy5fbmF0aXZlX3Byb3h5KTtcbiAgICB9XG4gIH1cblxuICBzZXRSb290KHVuaXF1ZUlkOiBzdHJpbmcgfCBudW1iZXIpOiBTZWxlY3RvclF1ZXJ5IHtcbiAgICB0aGlzLl9yb290X3VuaXF1ZV9pZCA9IE51bWJlcih1bmlxdWVJZCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIE5vZGVzUmVmIGltcGxlbWVudHMgSU5vZGVzUmVmIHtcbiAgcHJpdmF0ZSBzdGF0aWMgbm9kZVBvb2wgPSB7fTtcblxuICBwcml2YXRlIHJlYWRvbmx5IF9ub2RlU2VsZWN0VG9rZW46IE5vZGVTZWxlY3RUb2tlbjtcbiAgcHJpdmF0ZSByZWFkb25seSBfc2VsZWN0b3JRdWVyeTogU2VsZWN0b3JRdWVyeTtcblxuICBjb25zdHJ1Y3RvcihzZWxlY3RvclF1ZXJ5OiBTZWxlY3RvclF1ZXJ5LCBub2RlU2VsZWN0VG9rZW46IE5vZGVTZWxlY3RUb2tlbikge1xuICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbiA9IG5vZGVTZWxlY3RUb2tlbjtcbiAgICB0aGlzLl9zZWxlY3RvclF1ZXJ5ID0gc2VsZWN0b3JRdWVyeTtcbiAgfVxuICBpbnZva2Uob3B0aW9uczogdWlNZXRob2RPcHRpb25zKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIGxldCBlcnJvclN0YWNrO1xuICAgIGlmIChOT0RFX0VOViA9PT0gJ2RldmVsb3BtZW50JyB8fCBOT0RFX0VOViA9PT0gJ3Rlc3QnKSB7XG4gICAgICBlcnJvclN0YWNrID0gbmV3IEVycm9yKCcnKTtcbiAgICB9XG5cbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBsZXQgY2FsbGJhY2sgPSAocmVzKSA9PiB7XG4gICAgICAgIGlmIChyZXMuY29kZSA9PT0gRXJyb3JDb2RlLlNVQ0NFU1MpIHtcbiAgICAgICAgICBvcHRpb25zLnN1Y2Nlc3MgJiYgb3B0aW9ucy5zdWNjZXNzKHJlcy5kYXRhKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAob3B0aW9ucy5mYWlsKSB7XG4gICAgICAgICAgICBvcHRpb25zLmZhaWwocmVzKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gZW5hYmxlIHdhcm5pbmcgaW4gZGV2ZWxvcG1lbnQgYW5kIHRlc3RcbiAgICAgICAgICAgIGlmIChOT0RFX0VOViA9PT0gJ2RldmVsb3BtZW50JyB8fCBOT0RFX0VOViA9PT0gJ3Rlc3QnKSB7XG4gICAgICAgICAgICAgIGlmICghcHJveHkubHlueC5fc3dpdGNoZXMuZGlzYWJsZVNlbGVjdG9yUXVlcnlXYXJuaW5nV2hlbkZhaWxlZCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGVycm9yTWVzc2FnZSA9IGBGYWlsZWQgdG8gZXhlYyBjcmVhdGVTZWxlY3RvclF1ZXJ5KCkuaW52b2tlKCkgb24gTm9kZXNSZWYgJHtKU09OLnN0cmluZ2lmeShcbiAgICAgICAgICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlblxuICAgICAgICAgICAgICAgICl9LiBBZGQgYSBmYWlsIGNhbGxiYWNrIHRvIHN1cHByZXNzIHRoaXMgd2FybmluZy4gTXNnOiAke0pTT04uc3RyaW5naWZ5KFxuICAgICAgICAgICAgICAgICAgcmVzXG4gICAgICAgICAgICAgICAgKX1gO1xuICAgICAgICAgICAgICAgIG5hdGl2ZUNvbnNvbGUud2FybihlcnJvck1lc3NhZ2UpO1xuICAgICAgICAgICAgICAgIHJlcG9ydEVycm9yKFxuICAgICAgICAgICAgICAgICAgbmV3IEludm9rZUVycm9yKGVycm9yTWVzc2FnZSwgZXJyb3JTdGFjay5zdGFjayksXG4gICAgICAgICAgICAgICAgICBwcm94eS5uYXRpdmVBcHBcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgaWYgKCF0aGlzLl9ub2RlU2VsZWN0VG9rZW4uZmlyc3Rfb25seSkge1xuICAgICAgICBjYWxsYmFjayh7XG4gICAgICAgICAgY29kZTogRXJyb3JDb2RlLlNFTEVDVE9SX05PVF9TVVBQT1JURUQsXG4gICAgICAgICAgZGF0YTogJ3NlbGVjdEFsbCBub3Qgc3VwcG9ydGVkIGZvciBpbnZva2UgbWV0aG9kJyxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHByb3h5Lm5hdGl2ZUFwcC5pbnZva2VVSU1ldGhvZChcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnR5cGUsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5pZGVudGlmaWVyLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uY29tcG9uZW50X2lkLFxuICAgICAgICBvcHRpb25zLm1ldGhvZCxcbiAgICAgICAgb3B0aW9ucy5wYXJhbXMgPz8ge30sXG4gICAgICAgIGNhbGxiYWNrLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4ucm9vdF91bmlxdWVfaWRcbiAgICAgICk7XG4gICAgfTtcbiAgICByZXR1cm4gdGhpcy5fc2VsZWN0b3JRdWVyeS5jb21taXRUYXNrKHRhc2spO1xuICB9XG5cbiAgcGF0aChjYjogRnVuY3Rpb24pIHtcbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBsZXQgY2FsbGJhY2sgPSAocmVzKSA9PiB7XG4gICAgICAgIGNiICYmIGNiKHJlcy5kYXRhLCByZXMuc3RhdHVzKTtcbiAgICAgIH07XG4gICAgICBwcm94eS5uYXRpdmVBcHAuZ2V0UGF0aEluZm8oXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi50eXBlLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uaWRlbnRpZmllcixcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmNvbXBvbmVudF9pZCxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmZpcnN0X29ubHksXG4gICAgICAgIGNhbGxiYWNrLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4ucm9vdF91bmlxdWVfaWRcbiAgICAgICk7XG4gICAgfTtcbiAgICByZXR1cm4gdGhpcy5fc2VsZWN0b3JRdWVyeS5jb21taXRUYXNrKHRhc2spO1xuICB9XG5cbiAgZmllbGRzKGZpZWxkczogdWlGaWVsZHNPcHRpb25zLCBjYjogRnVuY3Rpb24pIHtcbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBsZXQgY2FsbGJhY2sgPSAocmVzOiB7IGRhdGE6IGFueTsgc3RhdHVzOiBhbnkgfSkgPT4ge1xuICAgICAgICAvLyB3aGVuICdxdWVyeScgaXMgcGFzc2VkLCAndW5pcXVlX2lkJyBpcyBhY3R1YWxseSByZXR1cm5lZC5cbiAgICAgICAgLy8gc2hvdWxkIGNyZWF0ZSBTZWxlY3RvclF1ZXJ5IHVzaW5nICd1bmlxdWVfaWQnIGFzIHJvb3QgaGVyZS5cbiAgICAgICAgaWYgKGZpZWxkcy5xdWVyeSkge1xuICAgICAgICAgIGNvbnN0IGFkZFF1ZXJ5T2JqZWN0ID0gKHJlc3VsdCkgPT4ge1xuICAgICAgICAgICAgcmVzdWx0LnF1ZXJ5ID0gU2VsZWN0b3JRdWVyeS5uZXdFbXB0eVF1ZXJ5KHByb3h5KTtcbiAgICAgICAgICAgIHJlc3VsdC5xdWVyeS5zZXRSb290KHJlc3VsdC51bmlxdWVfaWQudG9TdHJpbmcoKSk7XG4gICAgICAgICAgICBpZiAoIWZpZWxkcy51bmlxdWVfaWQpIHtcbiAgICAgICAgICAgICAgZGVsZXRlIHJlc3VsdC51bmlxdWVfaWQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfTtcbiAgICAgICAgICBpZiAodGhpcy5fbm9kZVNlbGVjdFRva2VuLmZpcnN0X29ubHkpIHtcbiAgICAgICAgICAgIGxldCByZXN1bHQgPSByZXMuZGF0YTtcbiAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcbiAgICAgICAgICAgICAgYWRkUXVlcnlPYmplY3QocmVzdWx0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZm9yIChsZXQgcmVzdWx0IG9mIHJlcy5kYXRhKSB7XG4gICAgICAgICAgICAgIGFkZFF1ZXJ5T2JqZWN0KHJlc3VsdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNiICYmIGNiKHJlcy5kYXRhLCByZXMuc3RhdHVzKTtcbiAgICAgIH07XG4gICAgICBsZXQgZmllbGRzX2FycmF5OiBzdHJpbmdbXSA9IFtdO1xuICAgICAgZm9yIChsZXQga2V5IGluIGZpZWxkcykge1xuICAgICAgICAvLyBmaWx0ZXIgJ3F1ZXJ5Jy4gdXNlICd1bmlxdWVfaWQnIGluc3RlYWQuXG4gICAgICAgIGlmIChrZXkgPT0gJ3F1ZXJ5JyAmJiBmaWVsZHNba2V5XSA9PSB0cnVlICYmICFmaWVsZHMudW5pcXVlX2lkKSB7XG4gICAgICAgICAgZmllbGRzX2FycmF5LnB1c2goJ3VuaXF1ZV9pZCcpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChmaWVsZHNba2V5XSkge1xuICAgICAgICAgIGZpZWxkc19hcnJheS5wdXNoKGtleSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHByb3h5Lm5hdGl2ZUFwcC5nZXRGaWVsZHMoXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi50eXBlLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uaWRlbnRpZmllcixcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmNvbXBvbmVudF9pZCxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmZpcnN0X29ubHksXG4gICAgICAgIGZpZWxkc19hcnJheSxcbiAgICAgICAgY2FsbGJhY2ssXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5yb290X3VuaXF1ZV9pZFxuICAgICAgKTtcbiAgICB9O1xuICAgIHJldHVybiB0aGlzLl9zZWxlY3RvclF1ZXJ5LmNvbW1pdFRhc2sodGFzayk7XG4gIH1cblxuICBhbmltYXRlKGFuaW1hdGlvbnM6IEFuaW1hdGlvblYyW10gfCBBbmltYXRpb25WMik6IElTZWxlY3RvclF1ZXJ5IHtcbiAgICBsZXQgYW5pbWF0aW9uc0FycmF5ID0gW107XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoYW5pbWF0aW9ucykpIHtcbiAgICAgIGFuaW1hdGlvbnNBcnJheSA9IGFuaW1hdGlvbnM7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFuaW1hdGlvbnNBcnJheS5wdXNoKGFuaW1hdGlvbnMpO1xuICAgIH1cbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBhbmltYXRpb25zQXJyYXkuZm9yRWFjaCgoYW5pbWF0aW9uKSA9PiB7XG4gICAgICAgIHByb3h5Lm5hdGl2ZUFwcC5hbmltYXRlKFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi50eXBlLFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5pZGVudGlmaWVyLFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5jb21wb25lbnRfaWQsXG4gICAgICAgICAgQW5pbWF0aW9uT3BlcmF0aW9uLlNUQVJULFxuICAgICAgICAgIGFuaW1hdGlvbj8uaWQsXG4gICAgICAgICAgYW5pbWF0aW9uPy5lZmZlY3Q/LmtleWZyYW1lcyxcbiAgICAgICAgICBhbmltYXRpb24/LmVmZmVjdD8ub3B0aW9uc1xuICAgICAgICApO1xuICAgICAgfSk7XG4gICAgfTtcbiAgICByZXR1cm4gdGhpcy5fc2VsZWN0b3JRdWVyeS5jb21taXRUYXNrKHRhc2spO1xuICB9XG5cbiAgYW5pbWF0aW9uT3BlcmF0ZShcbiAgICBvcGVyYXRpb246IEFuaW1hdGlvbk9wZXJhdGlvbixcbiAgICBpZHM6IHN0cmluZ1tdIHwgc3RyaW5nXG4gICk6IElTZWxlY3RvclF1ZXJ5IHtcbiAgICBsZXQgaWRBcnJheSA9IFtdO1xuICAgIGlmIChBcnJheS5pc0FycmF5KGlkcykpIHtcbiAgICAgIGlkQXJyYXkgPSBpZHM7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlkQXJyYXkucHVzaChpZHMpO1xuICAgIH1cbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBpZEFycmF5LmZvckVhY2goKGlkKSA9PiB7XG4gICAgICAgIHByb3h5Lm5hdGl2ZUFwcC5hbmltYXRlKFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi50eXBlLFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5pZGVudGlmaWVyLFxuICAgICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5jb21wb25lbnRfaWQsXG4gICAgICAgICAgb3BlcmF0aW9uLFxuICAgICAgICAgIGlkLFxuICAgICAgICAgIG51bGwsXG4gICAgICAgICAgbnVsbFxuICAgICAgICApO1xuICAgICAgfSk7XG4gICAgfTtcbiAgICByZXR1cm4gdGhpcy5fc2VsZWN0b3JRdWVyeS5jb21taXRUYXNrKHRhc2spO1xuICB9XG5cbiAgcGxheUFuaW1hdGlvbihpZHM6IHN0cmluZ1tdIHwgc3RyaW5nKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIHJldHVybiB0aGlzLmFuaW1hdGlvbk9wZXJhdGUoQW5pbWF0aW9uT3BlcmF0aW9uLlBMQVksIGlkcyk7XG4gIH1cblxuICBwYXVzZUFuaW1hdGlvbihpZHM6IHN0cmluZ1tdKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIHJldHVybiB0aGlzLmFuaW1hdGlvbk9wZXJhdGUoQW5pbWF0aW9uT3BlcmF0aW9uLlBBVVNFLCBpZHMpO1xuICB9XG5cbiAgY2FuY2VsQW5pbWF0aW9uKGlkczogc3RyaW5nW10pOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgcmV0dXJuIHRoaXMuYW5pbWF0aW9uT3BlcmF0ZShBbmltYXRpb25PcGVyYXRpb24uQ0FOQ0VMLCBpZHMpO1xuICB9XG5cbiAgZmluaXNoQW5pbWF0aW9uKGlkczogc3RyaW5nW10pOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgcmV0dXJuIHRoaXMuYW5pbWF0aW9uT3BlcmF0ZShBbmltYXRpb25PcGVyYXRpb24uRklOSVNILCBpZHMpO1xuICB9XG5cbiAgc2V0TmF0aXZlUHJvcHMobmF0aXZlUHJvcHM6IFJlY29yZDxzdHJpbmcsIHVua25vd24+KSB7XG4gICAgbGV0IHRhc2sgPSAocHJveHk6IFNlbGVjdG9yUXVlcnlOYXRpdmVQcm94eSkgPT4ge1xuICAgICAgcHJveHkubmF0aXZlQXBwLnNldE5hdGl2ZVByb3BzKFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4udHlwZSxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmlkZW50aWZpZXIsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5jb21wb25lbnRfaWQsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5maXJzdF9vbmx5LFxuICAgICAgICBuYXRpdmVQcm9wcyxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnJvb3RfdW5pcXVlX2lkXG4gICAgICApO1xuICAgIH07XG4gICAgcmV0dXJuIHRoaXMuX3NlbGVjdG9yUXVlcnkuY29tbWl0VGFzayh0YXNrKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIGlzRXJyb3IsXG4gIGlzRnVuY3Rpb24sXG4gIGlzT2JqZWN0LFxuICBpc1N0cmluZyxcbn0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHtcbiAgQ3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXJGdW5jLFxuICBHbG9iYWxQcm9wcyxcbiAgTG9hZER5bmFtaWNDb21wb25lbnRGYWlsZWRSZXN1bHQsXG4gIExvYWREeW5hbWljQ29tcG9uZW50RnVuYyxcbiAgTG9hZER5bmFtaWNDb21wb25lbnRTdWNjZXNzUmVzdWx0LFxuICBMeW54U2V0VGltZW91dCxcbiAgTWVzc2FnZUV2ZW50LFxuICBSZXNvdXJjZVByZWZldGNoRGF0YSxcbiAgUmVzb3VyY2VQcmVmZXRjaFJlc3VsdCxcbiAgUmVzb3VyY2VQcmVmZXRjaENvbmZpZyxcbn0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHtcbiAgUmVxdWlyZU1vZHVsZSxcbiAgUmVxdWlyZU1vZHVsZUFzeW5jLFxuICBOYXRpdmVMeW54UHJveHksXG4gIE1lc3NhZ2VFdmVudFR5cGUsXG4gIExvYWRTY3JpcHQsXG59IGZyb20gJy4vaW50ZXJmYWNlJztcbmltcG9ydCB7IEJhc2VBcHAsIE5hdGl2ZUFwcCB9IGZyb20gJy4uL2FwcCc7XG5pbXBvcnQgeyBUZXh0SW5mbywgVGV4dE1ldHJpY3MgfSBmcm9tICcuLi9tb2R1bGVzL25hdGl2ZU1vZHVsZXMnO1xuaW1wb3J0IG5hdGl2ZUdsb2JhbCBmcm9tICcuLi9jb21tb24vbmF0aXZlR2xvYmFsJztcbmltcG9ydCBFbGVtZW50IGZyb20gJy4uL21vZHVsZXMvZWxlbWVudCc7XG5pbXBvcnQgeyBMeW54RXJyb3JMZXZlbCB9IGZyb20gJy4uL21vZHVsZXMvcmVwb3J0JztcbmltcG9ydCB7IGNyZWF0ZUV2ZW50U291cmNlIH0gZnJvbSAnLi4vbW9kdWxlcy9mZXRjaCc7XG5pbXBvcnQgUGVyZm9ybWFuY2UgZnJvbSAnLi4vbW9kdWxlcy9wZXJmb3JtYW5jZSc7XG5pbXBvcnQgU2VsZWN0b3JRdWVyeSBmcm9tICcuLi9tb2R1bGVzL3NlbGVjdG9yUXVlcnkvU2VsZWN0b3JRdWVyeSc7XG5pbXBvcnQgeyBBbmltYXRpb25WMiB9IGZyb20gJy4uL21vZHVsZXMvYW5pbWF0aW9uL2FuaW1hdGlvblYyJztcbmltcG9ydCB7IERFRkFVTFRfRU5UUlkgfSBmcm9tICcuLi9jb21tb24vY29uc3RhbnRzJztcblxuaW50ZXJmYWNlIEx5bnhNb2R1bGVMb2FkZXIge1xuICBsb2FkKG1vZHVsZU5hbWU6IHN0cmluZyk6IGFueTtcbn1cblxuZXhwb3J0IGNsYXNzIEx5bngge1xuICBzdGF0aWMgX19yZWdpc3RlclNoYXJlZERhdGFDb3VudGVyOiBudW1iZXIgPSAwO1xuICBfX2dsb2JhbFByb3BzOiBHbG9iYWxQcm9wcztcbiAgX19wcmVzZXREYXRhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgX3N3aXRjaGVzOiBSZWNvcmQ8c3RyaW5nLCBib29sZWFuPjtcbiAgdGFyZ2V0U2RrVmVyc2lvbj86IHN0cmluZztcblxuICBjb25zdHJ1Y3RvcihcbiAgICAvLyBzaG91bGQgdXNlIGZ1bmN0aW9uIHRvIGdldCBuYXRpdmUgYXBwIHRvIGF2b2lkIGN5Y2xlXG4gICAgcHVibGljIGdldE5hdGl2ZUFwcDogKCkgPT4gTmF0aXZlQXBwLFxuICAgIHB1YmxpYyBnZXRBcHA6ICgpID0+IEJhc2VBcHAsXG4gICAgcHVibGljIFByb21pc2U6IFByb21pc2VDb25zdHJ1Y3RvcixcbiAgICBwdWJsaWMgZ2V0TmF0aXZlTHlueDogKCkgPT4gTmF0aXZlTHlueFByb3h5XG4gICkge1xuICAgIHRoaXMuaW5pdCh1bmRlZmluZWQpO1xuICB9XG5cbiAgc2V0VGltZW91dDogTHlueFNldFRpbWVvdXQgPSB0aGlzLmdldEFwcCgpLndyYXBSZXBvcnQoXG4gICAgdGhpcy5nZXROYXRpdmVBcHAoKS5zZXRUaW1lb3V0LFxuICAgICdzZXRUaW1lb3V0IEVycm9yJ1xuICApO1xuXG4gIHB1YmxpYyByZWJpbmQoZ2V0QXBwOiAoKSA9PiBCYXNlQXBwKSB7XG4gICAgdGhpcy5pbml0KGdldEFwcCk7XG4gIH1cblxuICBwcml2YXRlIGluaXQoZ2V0QXBwPzogKCkgPT4gQmFzZUFwcCkge1xuICAgIGlmIChnZXRBcHApIHtcbiAgICAgIHRoaXMuZ2V0QXBwID0gZ2V0QXBwO1xuICAgICAgLy8gUmVsb2FkIGtlZXBzIHRoZSBsYXRlc3QgSlMgcHJvcHM7IG5hdGl2ZSBvbmx5IGV4cG9zZXMgaW5pdGlhbCBwcm9wcy5cbiAgICAgIGlmICghZ2V0QXBwKCkucGFyYW1zLmlzUmVsb2FkKSB7XG4gICAgICAgIHRoaXMuX19nbG9iYWxQcm9wcyA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLl9fZ2xvYmFsUHJvcHMgfHwge307XG4gICAgICB9XG4gICAgICB0aGlzLl9fcHJlc2V0RGF0YSA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLl9fcHJlc2V0RGF0YSB8fCB7fTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY2FjaGUgPSB7fTtcbiAgICAgIHRoaXMucmVxdWlyZU1vZHVsZS5jYWNoZSA9IGNhY2hlO1xuICAgICAgdGhpcy5yZXF1aXJlTW9kdWxlQXN5bmMuY2FjaGUgPSBjYWNoZTtcbiAgICAgIHRoaXMubG9hZFNjcmlwdC5jYWNoZSA9IHt9O1xuICAgICAgdGhpcy5fX2dsb2JhbFByb3BzID0gdGhpcy5nZXROYXRpdmVMeW54KCkuX19nbG9iYWxQcm9wcyB8fCB7fTtcbiAgICAgIHRoaXMuX19wcmVzZXREYXRhID0gdGhpcy5nZXROYXRpdmVMeW54KCkuX19wcmVzZXREYXRhIHx8IHt9O1xuICAgICAgdGhpcy5fc3dpdGNoZXMgPSB7fTtcbiAgICB9XG4gIH1cblxuICBzZXRJbnRlcnZhbDogTHlueFNldFRpbWVvdXQgPSB0aGlzLmdldEFwcCgpLndyYXBSZXBvcnQoXG4gICAgdGhpcy5nZXROYXRpdmVBcHAoKS5zZXRJbnRlcnZhbCxcbiAgICAnc2V0SW50ZXJ2YWwgRXJyb3InXG4gICk7XG4gIGNsZWFySW50ZXJ2YWwgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLmNsZWFySW50ZXJ2YWw7XG4gIGNsZWFyVGltZW91dCA9IHRoaXMuZ2V0TmF0aXZlQXBwKCkuY2xlYXJUaW1lb3V0O1xuXG4gIHJlc3VtZUV4cG9zdXJlID0gdGhpcy5nZXRBcHAoKS5fYXBpTGlzdFsncmVzdW1lRXhwb3N1cmUnXSBhcyAoKSA9PiB2b2lkO1xuXG4gIHJlcXVpcmVNb2R1bGUgPSA8UmVxdWlyZU1vZHVsZT4oPFQ+KFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBlbnRyeU5hbWU/OiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IHsgdGltZW91dDogbnVtYmVyIH1cbiAgKTogVCA9PiB7XG4gICAgaWYgKHRoaXMucmVxdWlyZU1vZHVsZS5jYWNoZVtwYXRoXSkge1xuICAgICAgcmV0dXJuIHRoaXMucmVxdWlyZU1vZHVsZS5jYWNoZVtwYXRoXSBhcyBUO1xuICAgIH1cbiAgICAvLyBUT0RPKHdhbmdxaW5neXUpOiBkZWFsIHdpdGggY3ljbGljIHJlcXVpcmVNb2R1bGVcbiAgICBjb25zdCBleHBvcnRzID0gdGhpcy5nZXRBcHAoKS5yZXF1aXJlTW9kdWxlPFQ+KHBhdGgsIGVudHJ5TmFtZSwgb3B0aW9ucyk7XG5cbiAgICAvLyBXaGVuIGVycm9yIGhhcHBlbnMgaW4gbG9hZGluZyBvciBleGVjdXRpbmcsIGEgSlMgZXJyb3Igd2lsbCBiZSB0aHJvd24uXG4gICAgLy8gU28gd2hlbiB3ZSBhcmUgaGVyZSwgdGhlIG1vZHVsZSBpcyBsb2FkZWQgYW5kIGV4ZWN1dGVkIHN1Y2Nlc3NmdWxseS5cbiAgICB0aGlzLnJlcXVpcmVNb2R1bGUuY2FjaGVbcGF0aF0gPSBleHBvcnRzO1xuICAgIHJldHVybiBleHBvcnRzO1xuICB9KTtcblxuICByZXF1aXJlTW9kdWxlQXN5bmMgPSA8UmVxdWlyZU1vZHVsZUFzeW5jPig8VD4oXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIGNhbGxiYWNrPzogKGVycm9yPzogRXJyb3IsIHJldD86IFQpID0+IHZvaWRcbiAgKTogdm9pZCA9PiB7XG4gICAgY2FsbGJhY2sgPz89IChlcnJvcj86IEVycm9yKSA9PiB7XG4gICAgICBpZiAoIWVycm9yKSB7XG4gICAgICAgIC8vIGB1bmRlZmluZWQgfCBudWxsYCBtZWFucyBubyBlcnJvciBvY2N1cnJlZFxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLmdldEFwcCgpLmhhbmRsZVVzZXJFcnJvcihlcnJvcik7XG4gICAgfTtcblxuICAgIGlmICh0aGlzLnJlcXVpcmVNb2R1bGVBc3luYy5jYWNoZVtwYXRoXSkge1xuICAgICAgY2FsbGJhY2sobnVsbCwgdGhpcy5yZXF1aXJlTW9kdWxlQXN5bmMuY2FjaGVbcGF0aF0gYXMgVCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIFRPRE8od2FuZ3Fpbmd5dSk6IGRlYWwgd2l0aCBjeWNsaWMgcmVxdWlyZU1vZHVsZVxuICAgIGNvbnN0IG93bmVyQXBwID0gdGhpcy5nZXRBcHAoKTtcbiAgICBvd25lckFwcC5yZXF1aXJlTW9kdWxlQXN5bmM8VD4ocGF0aCwgKGVycm9yLCBleHBvcnRzKSA9PiB7XG4gICAgICBpZiAoIWVycm9yICYmIHRoaXMuZ2V0QXBwKCkgPT09IG93bmVyQXBwKSB7XG4gICAgICAgIC8vIE9ubHkgY2FjaGUgdGhlIGV4cG9ydHMgd2hlbiBubyBlcnJvciBoYXBwZW5kcy5cbiAgICAgICAgdGhpcy5yZXF1aXJlTW9kdWxlQXN5bmMuY2FjaGVbcGF0aF0gPSBleHBvcnRzO1xuICAgICAgfVxuICAgICAgY2FsbGJhY2soZXJyb3IsIGV4cG9ydHMpO1xuICAgIH0pO1xuICB9KTtcblxuICBjcmVhdGVFbGVtZW50ID0gKHJvb3RJZDogc3RyaW5nLCBpZDogc3RyaW5nKSA9PlxuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLmNyZWF0ZUVsZW1lbnQocm9vdElkLCBpZCk7XG5cbiAgZ2V0RWxlbWVudEJ5SWQgPSAoaWQ6IHN0cmluZyk6IEVsZW1lbnQgPT4ge1xuICAgIHJldHVybiBuZXcgRWxlbWVudCgnJywgaWQsIHRoaXMpO1xuICB9O1xuXG4gIHJlcG9ydEVycm9yID0gKGVycm9yOiBFcnJvciB8IHN0cmluZywgb3B0aW9ucz86IHsgbGV2ZWw/OiBzdHJpbmcgfSk6IHZvaWQgPT4ge1xuICAgIGxldCBlcnJvck9iajogRXJyb3I7XG4gICAgaWYgKGlzRXJyb3IoZXJyb3IpKSB7XG4gICAgICBlcnJvck9iaiA9IGVycm9yO1xuICAgIH0gZWxzZSB7XG4gICAgICBsZXQgbWVzc2FnZTogc3RyaW5nO1xuICAgICAgaWYgKHR5cGVvZiBlcnJvciAhPT0gJ3N0cmluZycpIHtcbiAgICAgICAgbWVzc2FnZSA9IEpTT04uc3RyaW5naWZ5KGVycm9yKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1lc3NhZ2UgPSBlcnJvcjtcbiAgICAgIH1cbiAgICAgIGVycm9yT2JqID0gbmV3IEVycm9yKG1lc3NhZ2UpO1xuICAgIH1cbiAgICBjb25zdCB7IGxldmVsID0gJ2Vycm9yJyB9ID0gb3B0aW9ucyB8fCB7fTtcbiAgICBsZXQgZXJyb3JMZXZlbDogTHlueEVycm9yTGV2ZWw7XG4gICAgc3dpdGNoIChsZXZlbCkge1xuICAgICAgY2FzZSAnZXJyb3InOlxuICAgICAgICBlcnJvckxldmVsID0gTHlueEVycm9yTGV2ZWwuRXJyb3I7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnd2FybmluZyc6XG4gICAgICAgIGVycm9yTGV2ZWwgPSBMeW54RXJyb3JMZXZlbC5XYXJuO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2ZhdGFsJzpcbiAgICAgICAgZXJyb3JMZXZlbCA9IEx5bnhFcnJvckxldmVsLkZhdGFsO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGVycm9yTGV2ZWwgPSBMeW54RXJyb3JMZXZlbC5FcnJvcjtcbiAgICB9XG4gICAgdGhpcy5nZXRBcHAoKS5oYW5kbGVVc2VyRXJyb3IoZXJyb3JPYmosIGVycm9yT2JqLmNhdXNlLCBlcnJvckxldmVsKTtcbiAgfTtcblxuICByZWdpc3Rlck1vZHVsZSA9IDxNb2R1bGUgZXh0ZW5kcyBvYmplY3Q+KFxuICAgIG5hbWU6IHN0cmluZyxcbiAgICBtb2R1bGU6IE1vZHVsZVxuICApOiB2b2lkID0+IHRoaXMuZ2V0QXBwKCkucmVnaXN0ZXJNb2R1bGUobmFtZSwgbW9kdWxlKTtcblxuICBnZXRKU01vZHVsZSA9IDxNb2R1bGUgPSB1bmtub3duPihuYW1lOiBzdHJpbmcpOiBNb2R1bGUgPT4ge1xuICAgIHJldHVybiB0aGlzLmdldEFwcCgpLmdldEpTTW9kdWxlPE1vZHVsZT4obmFtZSk7XG4gIH07XG5cbiAgZ2V0VGV4dEluZm8gPSB0aGlzLmdldEFwcCgpLl9hcGlMaXN0WydnZXRUZXh0SW5mbyddIGFzIChcbiAgICB0ZXh0OiBzdHJpbmcsXG4gICAgaW5mbzogVGV4dEluZm9cbiAgKSA9PiBUZXh0TWV0cmljcztcblxuICBhZGRGb250ID0gKFxuICAgIGZvbnQ6IHsgc3JjOiBzdHJpbmc7ICdmb250LWZhbWlseSc6IHN0cmluZyB9LFxuICAgIGNhbGxiYWNrOiAoZT86IEVycm9yKSA9PiB2b2lkXG4gICkgPT4ge1xuICAgIGlmICghaXNPYmplY3QoZm9udCkpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignVGhlIGZpcnN0IGFyZ3VtZW50IG11c3QgYmUgb2JqZWN0IHR5cGUnKTtcbiAgICB9XG4gICAgaWYgKCFpc1N0cmluZyhmb250Wydmb250LWZhbWlseSddKSB8fCAhaXNTdHJpbmcoZm9udFsnc3JjJ10pKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1RoZSBmb250IHZhbHVlIG11c3QgaGF2ZSBmb250LWZhbWlseSBhbmQgc3JjJyk7XG4gICAgfVxuICAgIGlmICghaXNGdW5jdGlvbihjYWxsYmFjaykpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignVGhlIHNlY29uZCBhcmd1bWVudCBtdXN0IGJlIGZ1bmN0aW9uIHR5cGUnKTtcbiAgICB9XG5cbiAgICB0aGlzLmdldE5hdGl2ZUx5bngoKS5hZGRGb250KGZvbnQsIGNhbGxiYWNrKTtcbiAgfTtcblxuICBzdG9wRXhwb3N1cmUgPSB0aGlzLmdldEFwcCgpLl9hcGlMaXN0WydzdG9wRXhwb3N1cmUnXSBhcyAob3B0aW9ucz86IHtcbiAgICBzZW5kRXZlbnQ6IGJvb2xlYW47XG4gIH0pID0+IHZvaWQ7XG5cbiAgc2V0T2JzZXJ2ZXJGcmFtZVJhdGUgPSB0aGlzLmdldEFwcCgpLl9hcGlMaXN0W1xuICAgICdzZXRPYnNlcnZlckZyYW1lUmF0ZSdcbiAgXSBhcyAob3B0aW9ucz86IHsgZm9yUGFnZVJlY3Q/OiBudW1iZXI7IGZvckV4cG9zdXJlQ2hlY2s/OiBudW1iZXIgfSkgPT4gdm9pZDtcblxuICBwZXJmb3JtYW5jZTogUGVyZm9ybWFuY2UgPSB0aGlzLmdldEFwcCgpLnBlcmZvcm1hbmNlO1xuXG4gIGJlZm9yZVB1Ymxpc2hFdmVudCA9IHRoaXMuZ2V0QXBwKCkuX2FvcE1hbmFnZXIuX2JlZm9yZVB1Ymxpc2hFdmVudDtcblxuICBkaXNwYXRjaFNlc3Npb25TdG9yYWdlRXZlbnQoZXZlbnQ6IE1lc3NhZ2VFdmVudCk6IHZvaWQge1xuICAgIHZhciBldmVudFJlc3VsdCA9IHRoaXMuZ2V0Q29yZUNvbnRleHQoKS5kaXNwYXRjaEV2ZW50KGV2ZW50KTtcblxuICAgIC8vIEluIEx5bnhWaWV3LCB0aGUgZXZlbnQgaGFzIGJlZW4gc3VjZXNzZnVsbHkgaGFuZGxlZCBieSBgQ29yZUNvbnRleHRgLlxuICAgIGlmIChldmVudFJlc3VsdCA9PSAwKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSW4gcnVudGltZSBzdGFuZGFsb25lIG1vZGUsIHJ1bnRpbWUgY2Fubm90IGRpc3BhdGNoIGV2ZW50IHRvIGBDb3JlQ29udGV4dGAsXG4gICAgLy8gZmFsbGJhY2sgdG8gYEpTQ29udGV4dGAgc28gdGhhdCBydW50aW1lIGNhbiBoYW5kbGUgc2Vzc2lvbiBzdG9yYWdlIGV2ZW50c1xuICAgIC8vIGJ5IGl0c2VsZi5cbiAgICB0aGlzLmdldEpTQ29udGV4dCgpLmRpc3BhdGNoRXZlbnQoZXZlbnQpO1xuICB9XG5cbiAgLy8gc2Vzc2lvblN0b3JhZ2UgQXBpXG4gIHNldFNlc3Npb25TdG9yYWdlSXRlbSA9IDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiB2b2lkID0+IHtcbiAgICB0aGlzLmRpc3BhdGNoU2Vzc2lvblN0b3JhZ2VFdmVudCh7XG4gICAgICB0eXBlOiBNZXNzYWdlRXZlbnRUeXBlLkVWRU5UX1NFVF9TRVNTSU9OX1NUT1JBR0UsXG4gICAgICBkYXRhOiB7XG4gICAgICAgIGtleSxcbiAgICAgICAgdmFsdWUsXG4gICAgICB9LFxuICAgIH0pO1xuICB9O1xuXG4gIGdldFNlc3Npb25TdG9yYWdlSXRlbSA9IDxUPihcbiAgICBrZXk6IHN0cmluZyxcbiAgICBjYWxsYmFjazogKHZhbHVlOiBUKSA9PiB2b2lkXG4gICk6IHZvaWQgPT4ge1xuICAgIC8vIFRPRE8obmloYW8ucm95YWwpOiByZWZhY3RvciB0byBkaXNwYXRjaEV2ZW50IGFmdGVyIEFwaUNhbGxiYWNrIHN1cHBvcnRlZC5cbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLmdldFNlc3Npb25TdG9yYWdlSXRlbShrZXksIGNhbGxiYWNrKTtcbiAgfTtcblxuICBzdWJzY3JpYmVTZXNzaW9uU3RvcmFnZSA9IDxUPihcbiAgICBrZXk6IHN0cmluZyxcbiAgICBjYWxsYmFjazogKHZhbHVlOiBUKSA9PiB2b2lkXG4gICk6IG51bWJlciA9PiB7XG4gICAgLy8gVE9ETyhuaWhhby5yb3lhbCk6IHJlZmFjdG9yIHRvIGRpc3BhdGNoRXZlbnQgYWZ0ZXIgQXBpQ2FsbGJhY2sgc3VwcG9ydGVkLlxuICAgIGxldCBsaXN0ZW5lcklkID0gTHlueC5fX3JlZ2lzdGVyU2hhcmVkRGF0YUNvdW50ZXIrKztcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLnN1YnNjcmliZVNlc3Npb25TdG9yYWdlKGtleSwgbGlzdGVuZXJJZCwgY2FsbGJhY2spO1xuICAgIHJldHVybiBsaXN0ZW5lcklkO1xuICB9O1xuXG4gIHVuc3Vic2NyaWJlU2Vzc2lvblN0b3JhZ2UgPSAoa2V5OiBzdHJpbmcsIGxpc3RlbmVySWQ6IG51bWJlcikgPT4ge1xuICAgIHRoaXMuZGlzcGF0Y2hTZXNzaW9uU3RvcmFnZUV2ZW50KHtcbiAgICAgIHR5cGU6IE1lc3NhZ2VFdmVudFR5cGUuRVZFTlRfVU5TVUJTQ1JJQkVfU0VTU0lPTl9TVE9SQUdFLFxuICAgICAgZGF0YToge1xuICAgICAgICBrZXksXG4gICAgICAgIGxpc3RlbmVySWQsXG4gICAgICB9LFxuICAgIH0pO1xuICB9O1xuXG4gIGdldERldnRvb2wgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5nZXREZXZ0b29sO1xuICBnZXRDb3JlQ29udGV4dCA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldENvcmVDb250ZXh0O1xuICBnZXRKU0NvbnRleHQgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5nZXRKU0NvbnRleHQ7XG4gIGdldFVJQ29udGV4dCA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldFVJQ29udGV4dDtcbiAgZ2V0TmF0aXZlID0gdGhpcy5nZXROYXRpdmVMeW54KCkuZ2V0TmF0aXZlO1xuICBnZXRFbmdpbmUgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5nZXRFbmdpbmU7XG5cbiAgZ2V0Q3VzdG9tU2VjdGlvblN5bmMgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5nZXRDdXN0b21TZWN0aW9uU3luYztcblxuICBhY2Nlc3NpYmlsaXR5QW5ub3VuY2UgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLm5hdGl2ZU1vZHVsZVByb3h5XG4gICAgLkx5bnhBY2Nlc3NpYmlsaXR5TW9kdWxlPy5hY2Nlc3NpYmlsaXR5QW5ub3VuY2U7XG5cbiAgcmVxdWVzdFJlc291cmNlUHJlZmV0Y2ggPSAoXG4gICAgZGF0YTogUmVzb3VyY2VQcmVmZXRjaERhdGEsXG4gICAgY2FsbGJhY2s6IChyZXM6IFJlc291cmNlUHJlZmV0Y2hSZXN1bHQpID0+IHZvaWQsXG4gICAgY29uZmlnPzogUmVzb3VyY2VQcmVmZXRjaENvbmZpZ1xuICApOiB2b2lkID0+IHtcbiAgICBpZiAoIWlzT2JqZWN0KGRhdGEpIHx8ICFBcnJheS5pc0FycmF5KGRhdGEuZGF0YSkpIHtcbiAgICAgIGNvbnN0IHJlcyA9IHtcbiAgICAgICAgY29kZTogMzIxMDEsXG4gICAgICAgIG1zZzpcbiAgICAgICAgICBcIlBhcmFtZXRlcnMgZXJyb3IgaW4gTHlueCByZXNvdXJjZSBwcmVmZXRjaCBtb2R1bGUhIFZhbHVlIG9mICdkYXRhJyBzaG91bGQgYmUgYW4gYXJyYXkuXCIsXG4gICAgICAgIGRldGFpbHM6IFtdLFxuICAgICAgfTtcbiAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICBjYWxsYmFjayhyZXMpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICBjb25maWcgJiZcbiAgICAgICghTnVtYmVyLmlzSW50ZWdlcihjb25maWcuYXdhaXRUaW1lb3V0KSB8fCBjb25maWcuYXdhaXRUaW1lb3V0IDw9IDApXG4gICAgKSB7XG4gICAgICBjb25maWcgPSB7IC4uLmNvbmZpZywgYXdhaXRUaW1lb3V0OiA2MDAwMCB9O1xuICAgIH1cbiAgICBjb25zdCBuYXRpdmVNZXRob2QgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLm5hdGl2ZU1vZHVsZVByb3h5XG4gICAgICAuTHlueFJlc291cmNlTW9kdWxlPy5yZXF1ZXN0UmVzb3VyY2VQcmVmZXRjaDtcbiAgICBpZiAobmF0aXZlTWV0aG9kKSB7XG4gICAgICBuYXRpdmVNZXRob2QoZGF0YSwgY2FsbGJhY2ssIGNvbmZpZyA/PyB7fSk7XG4gICAgfVxuICB9O1xuXG4gIGNhbmNlbFJlc291cmNlUHJlZmV0Y2ggPSB0aGlzLmdldE5hdGl2ZUFwcCgpLm5hdGl2ZU1vZHVsZVByb3h5XG4gICAgLkx5bnhSZXNvdXJjZU1vZHVsZT8uY2FuY2VsUmVzb3VyY2VQcmVmZXRjaDtcblxuICBzZXRTaGFyZWREYXRhID0gKGRhdGFLZXk6IHN0cmluZywgZGF0YVZhbDogdW5rbm93bik6IHZvaWQgPT4ge1xuICAgIG5hdGl2ZUdsb2JhbC5zaGFyZWREYXRhW2RhdGFLZXldID0gZGF0YVZhbDtcbiAgICBsZXQgdmFyaWFibGUgPSB7fTtcbiAgICB2YXJpYWJsZVtkYXRhS2V5XSA9IGRhdGFWYWw7XG4gICAgbmF0aXZlR2xvYmFsLnNoYXJlRGF0YVN1YmplY3Qubm90aWZ5RGF0YUNoYW5nZSh2YXJpYWJsZSk7XG4gIH07XG5cbiAgZ2V0U2hhcmVkRGF0YSA9IDxUID0gdW5rbm93bj4oZGF0YUtleTogc3RyaW5nKTogVCA9PiB7XG4gICAgbGV0IGRhdGEgPSBuYXRpdmVHbG9iYWwuc2hhcmVkRGF0YVtkYXRhS2V5XTtcbiAgICBpZiAoTk9ERV9FTlYgPT09ICdkZXZlbG9wbWVudCcpIHtcbiAgICAgIGlmIChkYXRhID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgZGF0YSA9IHRoaXMuZ2V0QXBwKCkuTmF0aXZlTW9kdWxlcy5MeW54UmVjb3JkZXJSZXBsYXlEYXRhTW9kdWxlPy5nZXRTaGFyZWREYXRhKFxuICAgICAgICAgIGRhdGFLZXlcbiAgICAgICAgKS52YWx1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkucmVjb3JkU2hhcmVkRGF0YShkYXRhS2V5LCBkYXRhKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGRhdGE7XG4gIH07XG5cbiAgcmVnaXN0ZXJTaGFyZWREYXRhT2JzZXJ2ZXIgPSA8VD4oY2FsbGJhY2s6IChkYXRhOiBUKSA9PiB2b2lkKTogdm9pZCA9PlxuICAgIG5hdGl2ZUdsb2JhbC5zaGFyZURhdGFTdWJqZWN0LnJlZ2lzdGVyT2JzZXJ2ZXIoY2FsbGJhY2spO1xuXG4gIHJlbW92ZVNoYXJlZERhdGFPYnNlcnZlciA9IDxUPihjYWxsYmFjazogKGRhdGE6IFQpID0+IHZvaWQpOiB2b2lkID0+XG4gICAgbmF0aXZlR2xvYmFsLnNoYXJlRGF0YVN1YmplY3QucmVtb3ZlT2JzZXJ2ZXIoY2FsbGJhY2spO1xuXG4gIHRyaWdnZXJMZXB1c0dsb2JhbEV2ZW50ID0gKGV2ZW50OiBzdHJpbmcsIHBhcmFtczogUmVjb3JkPGFueSwgYW55Pik6IHZvaWQgPT5cbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLnRyaWdnZXJMZXB1c0dsb2JhbEV2ZW50KGV2ZW50LCBwYXJhbXMpO1xuXG4gIC8vIGZvciByZWxvYWRcbiAgcmVsb2FkID0gKHZhbHVlOiBvYmplY3QsIGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB7XG4gICAgdGhpcy5nZXROYXRpdmVMeW54KCkucmVsb2FkKHZhbHVlLCBjYWxsYmFjayk7XG4gIH07XG5cbiAgc3RhcnRSZWNvcmRpbmcgPSAodmFsdWU6IG9iamVjdCkgPT4ge1xuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLnN0YXJ0UmVjb3JkaW5nKHZhbHVlKTtcbiAgfTtcblxuICBzdG9wUmVjb3JkaW5nID0gKHZhbHVlOiBvYmplY3QpID0+IHtcbiAgICB0aGlzLmdldE5hdGl2ZUx5bngoKS5zdG9wUmVjb3JkaW5nKHZhbHVlKTtcbiAgfTtcblxuICBjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlcjogQ3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXJGdW5jO1xuXG4gIGZldGNoRHluYW1pY0NvbXBvbmVudCA9IChcbiAgICB1cmw6IHN0cmluZyxcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+LFxuICAgIGNhbGxiYWNrOiAocmVzOiB7IGNvZGU6IG51bWJlciB9KSA9PiB2b2lkLFxuICAgIGlkOiBzdHJpbmdbXVxuICApID0+IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmZldGNoRHluYW1pY0NvbXBvbmVudCh1cmwsIG9wdGlvbnMsIGNhbGxiYWNrLCBpZCk7XG5cbiAgLy8gV3JhcHBlciBRdWVyeUNvbXBvbmVudCB0byBkZWNpZGUgaWYgY29tcG9uZW50IGhhcyBsb2FkZWQuXG4gIFF1ZXJ5Q29tcG9uZW50ID0gKHNvdXJjZTogc3RyaW5nLCBjYWxsYmFjazogKHJlc3VsdDogYW55KSA9PiB2b2lkKSA9PiB7XG4gICAgY29uc3QgaW5uZXJJbnZva2VDYWxsYmFjayA9ICgpID0+IHtcbiAgICAgIGNhbGxiYWNrKHtcbiAgICAgICAgY29kZTogMCxcbiAgICAgICAgZGF0YTogeyB1cmw6IHNvdXJjZSwgc3luYzogdHJ1ZSwgZXJyb3JfbWVzc2FnZTogJycsIG1vZGU6ICdjYWNoZScgfSxcbiAgICAgICAgZGV0YWlsOiB7IHNjaGVtYTogc291cmNlLCBjYWNoZTogZmFsc2UsIGVyck1zZzogJycgfSxcbiAgICAgIH0pO1xuICAgIH07XG4gICAgLy8gaWYgZHluYW1pYyBjb21wb25ldCBoYXMgYmVlbiByZWFkeSBpbiBiYWNrZ3JvdW5kIHRocmVhZCwgY2FsbGJhY2sgZGlyZWN0bHlcbiAgICBpZiAodGhpcy5nZXRBcHAoKS5sb2FkZWREeW5hbWljQ29tcG9uZW50c1NldC5oYXMoc291cmNlKSkge1xuICAgICAgaW5uZXJJbnZva2VDYWxsYmFjaygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBpZiBkeW5hbWljIGNvbXBvbmV0IGhhcyBiZWVuIHJlYWR5IGluIG1haW4gdGhyZWFkLCBsb2FkRHluYW1pY0NvbXBvbmVudCBhbmQgY2FsbGJhY2sgZGlyZWN0bHlcbiAgICBjb25zdCBpbm5lckNhbGxiYWNrID0gKHJlc3VsdDogYW55KSA9PiB7XG4gICAgICBpZiAocmVzdWx0Ll9faGFzUmVhZHkgPT09IHRydWUpIHtcbiAgICAgICAgbmF0aXZlR2xvYmFsLmxvYWREeW5hbWljQ29tcG9uZW50KHRoaXMuZ2V0QXBwKCksIHNvdXJjZSk7XG4gICAgICAgIGlubmVySW52b2tlQ2FsbGJhY2soKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNhbGxiYWNrKHJlc3VsdCk7XG4gICAgICB9XG4gICAgfTtcbiAgICAvLyBxdWVyeSBjb21wb25ldFxuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLlF1ZXJ5Q29tcG9uZW50KHNvdXJjZSwgaW5uZXJDYWxsYmFjayk7XG4gIH07XG5cbiAgbG9hZER5bmFtaWNDb21wb25lbnQ6IExvYWREeW5hbWljQ29tcG9uZW50RnVuYyA9IChcbiAgICBpZE9yVXJsOiBzdHJpbmcgfCBzdHJpbmdbXSxcbiAgICB1cmxPck9wdGlvbnM/OiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBhbnk+LFxuICAgIG9wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT4gPSB7fVxuICApOiBQcm9taXNlPFxuICAgIExvYWREeW5hbWljQ29tcG9uZW50U3VjY2Vzc1Jlc3VsdCB8IExvYWREeW5hbWljQ29tcG9uZW50RmFpbGVkUmVzdWx0XG4gID4gPT4ge1xuICAgIHJldHVybiBuZXcgdGhpcy5Qcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIC8vIGxlZ2FsIHBhcmFtIHR5cGVzOlxuICAgICAgLy8gMC4gKHVybDogc3RyaW5nLCA/b3B0aW9ucylcbiAgICAgIC8vIDEuIChpZDogc3RyaW5nLCB1cmw6IHN0cmluZywgP29wdGlvbnMpXG4gICAgICAvLyAyLiAoaWRzOiBzdHJpbmdbXSwgdXJsOiBzdHJpbmcsID9vcHRpb25zKVxuICAgICAgbGV0IGlkczogc3RyaW5nW10gPSBbXTtcbiAgICAgIGxldCB1cmw6IHN0cmluZztcbiAgICAgIGlmIChBcnJheS5pc0FycmF5KGlkT3JVcmwpKSB7XG4gICAgICAgIGlkcyA9IGlkT3JVcmw7XG4gICAgICAgIHVybCA9IHVybE9yT3B0aW9ucyBhcyBzdHJpbmc7XG4gICAgICB9IGVsc2UgaWYgKHR5cGVvZiB1cmxPck9wdGlvbnMgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIGlkcyA9IFtpZE9yVXJsXTtcbiAgICAgICAgdXJsID0gdXJsT3JPcHRpb25zO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsID0gaWRPclVybDtcbiAgICAgICAgb3B0aW9ucyA9IHVybE9yT3B0aW9ucztcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmdldEFwcCgpLmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0Lmhhcyh1cmwpKSB7XG4gICAgICAgIC8vIGludm9rZSBkaXJlY3RseVxuICAgICAgICByZXNvbHZlKHtcbiAgICAgICAgICBjb2RlOiAwLFxuICAgICAgICAgIGRhdGE6IHsgdXJsOiB1cmwsIHN5bmM6IGZhbHNlLCBlcnJvcl9tZXNzYWdlOiAnJywgbW9kZTogJ25vcm1hbCcgfSxcbiAgICAgICAgICBkZXRhaWw6IHsgc2NoZW1hOiB1cmwsIGNhY2hlOiBmYWxzZSwgZXJyTXNnOiAnJyB9LFxuICAgICAgICB9IGFzIExvYWREeW5hbWljQ29tcG9uZW50U3VjY2Vzc1Jlc3VsdCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5nZXROYXRpdmVMeW54KCkuZmV0Y2hEeW5hbWljQ29tcG9uZW50KFxuICAgICAgICB1cmwsXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIChyZXMpID0+IHtcbiAgICAgICAgICBpZiAocmVzICYmIHJlcy5jb2RlID09IDApIHtcbiAgICAgICAgICAgIHJlc29sdmUocmVzIGFzIExvYWREeW5hbWljQ29tcG9uZW50U3VjY2Vzc1Jlc3VsdCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJlamVjdChyZXMpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgaWRzXG4gICAgICApO1xuICAgIH0pO1xuICB9O1xuXG4gIGZldGNoID0gKGlucHV0OiBSZXF1ZXN0SW5mbywgaW5pdD86IFJlcXVlc3RJbml0KTogUHJvbWlzZTxSZXNwb25zZT4gPT4ge1xuICAgIHJldHVybiBuZXcgdGhpcy5Qcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIGNvbnN0IHJlcXVlc3QgPSBuZXcgbmF0aXZlR2xvYmFsLlJlcXVlc3QoaW5wdXQsIGluaXQpO1xuICAgICAgY29uc3Qgc2lnbmFsID0gcmVxdWVzdC5zaWduYWw7XG4gICAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgICAgcmV0dXJuIHJlamVjdChzaWduYWwucmVhc29uKTtcbiAgICAgIH1cblxuICAgICAgc2lnbmFsLmFkZEV2ZW50TGlzdGVuZXIoJ2Fib3J0JywgKGV2ZW50KSA9PiB7XG4gICAgICAgIHJlamVjdChzaWduYWwucmVhc29uKTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nID0gdGhpcy5nZXRBcHAoKS5wYXJhbXNcbiAgICAgICAgPy5wYWdlQ29uZmlnU3Vic2V0Py5lbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nO1xuICAgICAgcmVxdWVzdC5seW54RXh0ZW5zaW9uW1xuICAgICAgICAnZW5hYmxlRmV0Y2hBUElTdGFuZGFyZFN0cmVhbWluZydcbiAgICAgIF0gPSBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nO1xuICAgICAgY29uc3QgZmV0Y2hBcmcgPSB7XG4gICAgICAgIG1ldGhvZDogcmVxdWVzdC5tZXRob2QsXG4gICAgICAgIHVybDogcmVxdWVzdC51cmwsXG4gICAgICAgIG9yaWdpbjogdGhpcy5nZXROYXRpdmVBcHAoKS5fX3BhZ2VVcmwsXG4gICAgICAgIGhlYWRlcnM6IE9iamVjdC5mcm9tRW50cmllcyhyZXF1ZXN0LmhlYWRlcnMuZW50cmllcygpKSxcbiAgICAgICAgYm9keTogcmVxdWVzdC5fYXJyYXlCdWZmZXIsXG4gICAgICAgIGx5bnhFeHRlbnNpb246IHJlcXVlc3QubHlueEV4dGVuc2lvbixcbiAgICAgIH07XG4gICAgICBjb25zdCB1c2VTdHJlYW1pbmcgPVxuICAgICAgICByZXF1ZXN0Lmx5bnhFeHRlbnNpb25bJ3VzZVN0cmVhbWluZyddIHx8XG4gICAgICAgIGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmc7XG4gICAgICB0aGlzLmdldEFwcCgpLk5hdGl2ZU1vZHVsZXMuTHlueEZldGNoTW9kdWxlLmZldGNoKFxuICAgICAgICBmZXRjaEFyZyxcbiAgICAgICAgKHJlc3BvbnNlOiBhbnkpID0+IHtcbiAgICAgICAgICBpZiAoc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnN0IHN0cmVhbWluZ0JvZHlSZWNlaXZlciA9IG5ldyAodGhpcy5nZXRBcHAoKS5fUmVhZGFibGVTdHJlYW1DbGFzcykoKTtcblxuICAgICAgICAgICAgY29uc3QgcmVzcCA9IG5ldyBuYXRpdmVHbG9iYWwuUmVzcG9uc2UoXG4gICAgICAgICAgICAgIHVzZVN0cmVhbWluZyA/IHN0cmVhbWluZ0JvZHlSZWNlaXZlciA6IHJlc3BvbnNlLmJvZHksXG4gICAgICAgICAgICAgIHJlc3BvbnNlLFxuICAgICAgICAgICAgICBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICBpZiAodXNlU3RyZWFtaW5nKSB7XG4gICAgICAgICAgICAgIGNvbnN0IGlkID0gcmVzcC5seW54RXh0ZW5zaW9uWydzdHJlYW1pbmdJZCddO1xuICAgICAgICAgICAgICB0aGlzLmdldEFwcCgpLkdsb2JhbEV2ZW50RW1pdHRlci5hZGRMaXN0ZW5lcihcbiAgICAgICAgICAgICAgICBpZCxcbiAgICAgICAgICAgICAgICAocmVzdWx0OiBhbnkpID0+IHtcbiAgICAgICAgICAgICAgICAgIGNvbnN0IGV2ZW50ID0gcmVzdWx0LmV2ZW50O1xuICAgICAgICAgICAgICAgICAgaWYgKGV2ZW50ID09PSAnb25EYXRhJykge1xuICAgICAgICAgICAgICAgICAgICBzdHJlYW1pbmdCb2R5UmVjZWl2ZXIub25EYXRhKHJlc3VsdC5kYXRhKTtcbiAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQgPT09ICdvbkVuZCcpIHtcbiAgICAgICAgICAgICAgICAgICAgc3RyZWFtaW5nQm9keVJlY2VpdmVyLm9uRW5kKCk7XG4gICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGV2ZW50ID09PSAnb25FcnJvcicpIHtcbiAgICAgICAgICAgICAgICAgICAgc3RyZWFtaW5nQm9keVJlY2VpdmVyLm9uRXJyb3IocmVzdWx0LmVycm9yKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXNvbHZlKHJlc3ApO1xuICAgICAgICAgIH0gY2F0Y2ggKF8pIHtcbiAgICAgICAgICAgIC8vIENhdGNoZXMgYW55IGV4Y2VwdGlvbiB0aGF0IG1pZ2h0IGxlYWQgdG8gYSBmYWlsdXJlIGluXG4gICAgICAgICAgICAvLyBjcmVhdGluZyBhIFJlc3BvbnNlIGFuZCB0aHJvd3MgdGhlIGVycm9yIHVzaW5nIGByZWplY3RgLFxuICAgICAgICAgICAgLy8gZW5hYmxpbmcgdGhlIGZyb250ZW5kIHRvIGhhbmRsZSB0aGUgZXJyb3IuXG4gICAgICAgICAgICByZWplY3QobmV3IFR5cGVFcnJvcihyZXNwb25zZS5zdGF0dXNUZXh0KSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyb3I6IGFueSkgPT4ge1xuICAgICAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZWplY3QobmV3IFR5cGVFcnJvcihlcnJvci5tZXNzYWdlKSk7XG4gICAgICAgIH1cbiAgICAgICk7XG4gICAgfSk7XG4gIH07XG5cbiAgRXZlbnRTb3VyY2UgPSBjcmVhdGVFdmVudFNvdXJjZSh0aGlzLmZldGNoKTtcblxuICBnZXQgUmVhZGFibGVTdHJlYW0oKSB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0QXBwKCkuX1JlYWRhYmxlU3RyZWFtQ2xhc3M7XG4gIH1cblxuICBjcmVhdGVTZWxlY3RvclF1ZXJ5ID0gKGNvbXBvbmVudD86IHN0cmluZyk6IFNlbGVjdG9yUXVlcnkgPT4ge1xuICAgIHJldHVybiBTZWxlY3RvclF1ZXJ5Lm5ld0VtcHR5UXVlcnkoXG4gICAgICB7XG4gICAgICAgIG5hdGl2ZUFwcDogdGhpcy5nZXROYXRpdmVBcHAoKSxcbiAgICAgICAgbHlueDogdGhpcyxcbiAgICAgIH0sXG4gICAgICBjb21wb25lbnRcbiAgICApO1xuICB9O1xuXG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZSA9IChjYWxsYmFjazogKCkgPT4gdm9pZCkgPT5cbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLnJlcXVlc3RBbmltYXRpb25GcmFtZShjYWxsYmFjayk7XG5cbiAgY2FuY2VsQW5pbWF0aW9uRnJhbWUgPSAoYW5pbWF0aW9uSWQ6IG51bWJlcikgPT5cbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLmNhbmNlbEFuaW1hdGlvbkZyYW1lKGFuaW1hdGlvbklkKTtcblxuICBxdWV1ZU1pY3JvdGFzayhjYWxsYmFjazogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLnF1ZXVlTWljcm90YXNrKGNhbGxiYWNrKTtcbiAgfVxuXG4gIGxvYWRTY3JpcHQgPSA8TG9hZFNjcmlwdD4oPFQ+KFxuICAgIHVybDogc3RyaW5nLFxuICAgIG9wdGlvbnM/OiB7IGJ1bmRsZU5hbWU/OiBzdHJpbmc7IHVzZU1vZHVsZVdyYXBwZXI/OiBib29sZWFuIH1cbiAgKTogVCA9PiB7XG4gICAgY29uc3QgeyBidW5kbGVOYW1lID0gREVGQVVMVF9FTlRSWSB9ID0gb3B0aW9ucztcbiAgICBjb25zdCBjYWNoZUtleSA9IGJ1bmRsZU5hbWUgKyAnOicgKyB1cmw7XG4gICAgaWYgKHRoaXMubG9hZFNjcmlwdC5jYWNoZVtjYWNoZUtleV0pIHtcbiAgICAgIHJldHVybiB0aGlzLmxvYWRTY3JpcHQuY2FjaGVbY2FjaGVLZXldIGFzIFQ7XG4gICAgfVxuICAgIGNvbnN0IGV4cG9ydHMgPSB0aGlzLmdldEFwcCgpLmxvYWRTY3JpcHQ8VD4odXJsLCBvcHRpb25zKTtcbiAgICB0aGlzLmxvYWRTY3JpcHQuY2FjaGVbY2FjaGVLZXldID0gZXhwb3J0cztcbiAgICByZXR1cm4gZXhwb3J0cztcbiAgfSk7XG5cbiAgZmV0Y2hCdW5kbGUgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5mZXRjaEJ1bmRsZTtcblxuICBfX2FkZFJlcG9ydGVyQ3VzdG9tSW5mbyA9IChpbmZvOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+KTogdm9pZCA9PiB7XG4gICAgdGhpcy5nZXROYXRpdmVBcHAoKS5fX2FkZFJlcG9ydGVyQ3VzdG9tSW5mbyhpbmZvKTtcbiAgfTtcblxuICBnZXRNb2R1bGVMb2FkZXIgPSAoKTogTHlueE1vZHVsZUxvYWRlciA9PiB7XG4gICAgcmV0dXJuIG5hdGl2ZUdsb2JhbFsnbmFwaUxvYWRlck9uUlQnICsgdGhpcy5nZXRBcHAoKS5uYXRpdmVBcHBJZF07XG4gIH07XG5cbiAgY3JlYXRlQW5pbWF0aW9uID0gKFxuICAgIGlkOiBzdHJpbmcsXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkgPT4ge1xuICAgIHJldHVybiBuZXcgQW5pbWF0aW9uVjIoaWQsIGtleWZyYW1lcywgb3B0aW9ucyk7XG4gIH07XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IGludGVyZmFjZSBUZXh0SW5mbyB7XG4gIGZvbnRTaXplOiBzdHJpbmc7XG4gIGZvbnRGYW1pbHk/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVGV4dE1ldHJpY3Mge1xuICB3aWR0aDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgVGV4dEluZm9NYW5hZ2VyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBfbmF0aXZlTW9kdWxlczogYW55O1xuICBwcml2YXRlIF90ZXh0SW5mb01vZHVsZTogYW55ID0gdW5kZWZpbmVkO1xuXG4gIGNvbnN0cnVjdG9yKG5hdGl2ZU1vZHVsZXM6IG9iamVjdCkge1xuICAgIHRoaXMuX25hdGl2ZU1vZHVsZXMgPSBuYXRpdmVNb2R1bGVzO1xuICB9XG5cbiAgZ2V0VGV4dEluZm8gPSAocGFyYW06IGFueSwgb3B0aW9ucz86IFRleHRJbmZvKTogVGV4dE1ldHJpY3MgPT4ge1xuICAgIGlmICh0aGlzLl90ZXh0SW5mb01vZHVsZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICB0aGlzLl90ZXh0SW5mb01vZHVsZSA9IHRoaXMuX25hdGl2ZU1vZHVsZXMuTHlueFRleHRJbmZvTW9kdWxlO1xuICAgIH1cbiAgICBpZiAodGhpcy5fdGV4dEluZm9Nb2R1bGUgJiYgdGhpcy5fdGV4dEluZm9Nb2R1bGUuZ2V0VGV4dEluZm8pIHtcbiAgICAgIHJldHVybiB0aGlzLl90ZXh0SW5mb01vZHVsZS5nZXRUZXh0SW5mbyhwYXJhbSwgb3B0aW9ucyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHdpZHRoOiBwYXJhbS5sZW5ndGgsXG4gICAgICB9O1xuICAgIH1cbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5leHBvcnQgY2xhc3MgRXhwb3N1cmVNYW5hZ2VyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBfbmF0aXZlTW9kdWxlczogYW55O1xuICBwcml2YXRlIHJlYWRvbmx5IF9leHBvc3VyZU1vZHVsZTogYW55O1xuXG4gIGNvbnN0cnVjdG9yKG5hdGl2ZU1vZHVsZXM6IG9iamVjdCkge1xuICAgIHRoaXMuX25hdGl2ZU1vZHVsZXMgPSBuYXRpdmVNb2R1bGVzO1xuICAgIHRoaXMuX2V4cG9zdXJlTW9kdWxlID0gdGhpcy5fbmF0aXZlTW9kdWxlcy5MeW54RXhwb3N1cmVNb2R1bGU7XG4gIH1cblxuICByZXN1bWVFeHBvc3VyZSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLl9leHBvc3VyZU1vZHVsZS5yZXN1bWVFeHBvc3VyZSgpO1xuICB9O1xuXG4gIHN0b3BFeHBvc3VyZSA9IChvcHRpb25zPzogeyBzZW5kRXZlbnQ/OiBib29sZWFuIH0pOiB2b2lkID0+IHtcbiAgICB0aGlzLl9leHBvc3VyZU1vZHVsZS5zdG9wRXhwb3N1cmUob3B0aW9ucyk7XG4gIH07XG5cbiAgc2V0T2JzZXJ2ZXJGcmFtZVJhdGUgPSAob3B0aW9ucz86IHtcbiAgICBmb3JQYWdlUmVjdD86IG51bWJlcjtcbiAgICBmb3JFeHBvc3VyZUNoZWNrPzogbnVtYmVyO1xuICB9KTogdm9pZCA9PiB7XG4gICAgdGhpcy5fZXhwb3N1cmVNb2R1bGUuc2V0T2JzZXJ2ZXJGcmFtZVJhdGUob3B0aW9ucyk7XG4gIH07XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHsgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgYXMgSUludGVyc2VjdGlvbk9ic2VydmVyIH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlIHtcbiAgY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXI6IEZ1bmN0aW9uO1xuICByZWxhdGl2ZVRvOiBGdW5jdGlvbjtcbiAgcmVsYXRpdmVUb1ZpZXdwb3J0OiBGdW5jdGlvbjtcbiAgcmVsYXRpdmVUb1NjcmVlbjogRnVuY3Rpb247XG4gIG9ic2VydmU6IEZ1bmN0aW9uO1xuICBkaXNjb25uZWN0OiBGdW5jdGlvbjtcbn1cblxuY2xhc3MgSW50ZXJzZWN0aW9uT2JzZXJ2YXRpb25UYXJnZXQge1xuICBwcml2YXRlIHJlYWRvbmx5IF9zZWxlY3Rvcjogc3RyaW5nO1xuICBwcml2YXRlIHJlYWRvbmx5IF9jYWxsYmFjazogRnVuY3Rpb247XG5cbiAgY29uc3RydWN0b3Ioc2VsZWN0b3I6IHN0cmluZywgY2FsbGJhY2s6IEZ1bmN0aW9uKSB7XG4gICAgdGhpcy5fc2VsZWN0b3IgPSBzZWxlY3RvcjtcbiAgICB0aGlzLl9jYWxsYmFjayA9IGNhbGxiYWNrO1xuICB9XG5cbiAgaW52b2tlQ2FsbGJhY2soZGF0YTogb2JqZWN0KTogdm9pZCB7XG4gICAgdGhpcy5fY2FsbGJhY2soZGF0YSk7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEludGVyc2VjdGlvbk9ic2VydmVyIGltcGxlbWVudHMgSUludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBfaWQ6IG51bWJlcjtcbiAgcHJpdmF0ZSByZWFkb25seSBfaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGU6IEludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlO1xuICBwcml2YXRlIHJlYWRvbmx5IF9tYW5hZ2VyOiBJbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXI7XG4gIHByaXZhdGUgcmVhZG9ubHkgX29ic2VydmF0aW9uVGFyZ2V0czogSW50ZXJzZWN0aW9uT2JzZXJ2YXRpb25UYXJnZXRbXTtcbiAgcHJpdmF0ZSByZWFkb25seSBfZGVmYXVsdE1hcmdpbnM6IG9iamVjdDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBpZDogbnVtYmVyLFxuICAgIGludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlOiBJbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZSxcbiAgICBtYW5hZ2VyOiBJbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXJcbiAgKSB7XG4gICAgdGhpcy5faWQgPSBpZDtcbiAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZSA9IGludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlO1xuICAgIHRoaXMuX21hbmFnZXIgPSBtYW5hZ2VyO1xuICAgIHRoaXMuX29ic2VydmF0aW9uVGFyZ2V0cyA9IFtdO1xuICAgIHRoaXMuX2RlZmF1bHRNYXJnaW5zID0ge1xuICAgICAgbGVmdDogMCxcbiAgICAgIHJpZ2h0OiAwLFxuICAgICAgdG9wOiAwLFxuICAgICAgYm90dG9tOiAwLFxuICAgIH07XG4gIH1cblxuICByZWxhdGl2ZVRvKHNlbGVjdG9yOiBzdHJpbmcsIG1hcmdpbnM/OiB7fSk6IEludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZS5yZWxhdGl2ZVRvKFxuICAgICAgdGhpcy5faWQsXG4gICAgICBzZWxlY3RvcixcbiAgICAgIG1hcmdpbnMgfHwgdGhpcy5fZGVmYXVsdE1hcmdpbnNcbiAgICApO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVsYXRpdmVUb1ZpZXdwb3J0KG1hcmdpbnM/OiB7fSk6IEludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZS5yZWxhdGl2ZVRvVmlld3BvcnQoXG4gICAgICB0aGlzLl9pZCxcbiAgICAgIG1hcmdpbnMgfHwgdGhpcy5fZGVmYXVsdE1hcmdpbnNcbiAgICApO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVsYXRpdmVUb1NjcmVlbihtYXJnaW5zPzoge30pOiBJbnRlcnNlY3Rpb25PYnNlcnZlciB7XG4gICAgdGhpcy5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUucmVsYXRpdmVUb1NjcmVlbihcbiAgICAgIHRoaXMuX2lkLFxuICAgICAgbWFyZ2lucyB8fCB0aGlzLl9kZWZhdWx0TWFyZ2luc1xuICAgICk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBvYnNlcnZlKHNlbGVjdG9yOiBzdHJpbmcsIGNhbGxiYWNrOiBGdW5jdGlvbik6IHZvaWQge1xuICAgIHRoaXMuX29ic2VydmF0aW9uVGFyZ2V0cy5wdXNoKFxuICAgICAgbmV3IEludGVyc2VjdGlvbk9ic2VydmF0aW9uVGFyZ2V0KHNlbGVjdG9yLCBjYWxsYmFjaylcbiAgICApO1xuICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLm9ic2VydmUoXG4gICAgICB0aGlzLl9pZCxcbiAgICAgIHNlbGVjdG9yLFxuICAgICAgdGhpcy5fb2JzZXJ2YXRpb25UYXJnZXRzLmxlbmd0aCAtIDFcbiAgICApO1xuICB9XG5cbiAgZGlzY29ubmVjdCgpOiB2b2lkIHtcbiAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZS5kaXNjb25uZWN0KHRoaXMuX2lkKTtcbiAgICB0aGlzLl9tYW5hZ2VyLnJlbW92ZU9ic2VydmVyKHRoaXMuX2lkKTtcbiAgfVxuXG4gIGludm9rZUNhbGxiYWNrKGNhbGxiYWNrSWQ6IG51bWJlciwgZGF0YTogb2JqZWN0KTogdm9pZCB7XG4gICAgaWYgKGNhbGxiYWNrSWQgPCB0aGlzLl9vYnNlcnZhdGlvblRhcmdldHMubGVuZ3RoKSB7XG4gICAgICB0aGlzLl9vYnNlcnZhdGlvblRhcmdldHNbY2FsbGJhY2tJZF0uaW52b2tlQ2FsbGJhY2soZGF0YSk7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBjbGFzcyBJbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIge1xuICBwcml2YXRlIHJlYWRvbmx5IF9uYXRpdmVNb2R1bGVzOiBvYmplY3Q7XG4gIHByaXZhdGUgX29ic2VydmVySWQ6IG51bWJlcjtcbiAgcHJpdmF0ZSBfb2JzZXJ2ZXJzOiBvYmplY3Q7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2RlZmF1bHRPcHRpb25zOiBvYmplY3Q7XG5cbiAgY29uc3RydWN0b3IobmF0aXZlTW9kdWxlczogb2JqZWN0KSB7XG4gICAgdGhpcy5fbmF0aXZlTW9kdWxlcyA9IG5hdGl2ZU1vZHVsZXM7XG4gICAgdGhpcy5fb2JzZXJ2ZXJJZCA9IDA7XG4gICAgdGhpcy5fb2JzZXJ2ZXJzID0ge307XG4gICAgdGhpcy5fZGVmYXVsdE9wdGlvbnMgPSB7XG4gICAgICB0aHJlc2hvbGRzOiBbMF0sXG4gICAgICBpbml0aWFsUmF0aW86IDAsXG4gICAgICBvYnNlcnZlQWxsOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoXG4gICAgY29tcG9uZW50SWQ6IHN0cmluZyxcbiAgICBvcHRpb25zPzogb2JqZWN0XG4gICk6IEludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgICBsZXQgaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUgPSB0aGlzLl9uYXRpdmVNb2R1bGVzW1xuICAgICAgJ0ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlJ1xuICAgIF07XG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoXG4gICAgICB0aGlzLl9vYnNlcnZlcklkLFxuICAgICAgaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUsXG4gICAgICB0aGlzXG4gICAgKTtcbiAgICB0aGlzLl9vYnNlcnZlcnNbdGhpcy5fb2JzZXJ2ZXJJZF0gPSBvYnNlcnZlcjtcbiAgICBpbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZS5jcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlcihcbiAgICAgIHRoaXMuX29ic2VydmVySWQsXG4gICAgICBjb21wb25lbnRJZCxcbiAgICAgIG9wdGlvbnMgfHwgdGhpcy5fZGVmYXVsdE9wdGlvbnNcbiAgICApO1xuICAgIHRoaXMuX29ic2VydmVySWQrKztcbiAgICByZXR1cm4gb2JzZXJ2ZXI7XG4gIH1cblxuICBnZXRPYnNlcnZlcihvYnNlcnZlcklkOiBudW1iZXIpOiBJbnRlcnNlY3Rpb25PYnNlcnZlciB7XG4gICAgcmV0dXJuIHRoaXMuX29ic2VydmVyc1tvYnNlcnZlcklkXTtcbiAgfVxuXG4gIHJlbW92ZU9ic2VydmVyKG9ic2VydmVySWQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuX29ic2VydmVyc1tvYnNlcnZlcklkXSA9IG51bGw7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4uL2V2ZW50JztcbmltcG9ydCB7XG4gIFBlcmZvcm1hbmNlT2JzZXJ2ZXIgYXMgSVBlcmZvcm1hbmNlT2JzZXJ2ZXIsXG4gIFBlcmZvcm1hbmNlQ2FsbGJhY2ssXG4gIFBlcmZvcm1hbmNlRW50cnksXG59IGZyb20gJ0BseW54LWpzL3R5cGVzJztcblxuY29uc3QgTGlzdGVuZXJLZXlzID0ge1xuICBvblBlcmZvcm1hbmNlOiAnbHlueC5wZXJmb3JtYW5jZS5vblBlcmZvcm1hbmNlRXZlbnQnLFxufTtcblxuZXhwb3J0IGNsYXNzIFBlcmZvcm1hbmNlT2JzZXJ2ZXIgaW1wbGVtZW50cyBJUGVyZm9ybWFuY2VPYnNlcnZlciB7XG4gIF9lbWl0dGVyOiBFdmVudEVtaXR0ZXI7XG4gIF9vYnNlcnZlZE5hbWVzOiBzdHJpbmdbXTtcbiAgX29uUGVyZm9ybWFuY2U6IFBlcmZvcm1hbmNlQ2FsbGJhY2s7XG4gIGNvbnN0cnVjdG9yKGVtaXR0ZXI6IEV2ZW50RW1pdHRlciwgY2FsbGJhY2s6IFBlcmZvcm1hbmNlQ2FsbGJhY2spIHtcbiAgICB0aGlzLl9lbWl0dGVyID0gZW1pdHRlcjtcbiAgICB0aGlzLl9vblBlcmZvcm1hbmNlID0gY2FsbGJhY2s7XG4gICAgdGhpcy5fb2JzZXJ2ZWROYW1lcyA9IFtdO1xuICB9XG5cbiAgb2JzZXJ2ZShuYW1lczogc3RyaW5nW10pOiB2b2lkIHtcbiAgICAvLyBUaGUgcHJldmlvdXMgb2JzZXJ2ZSBtdXN0IGJlIGNsb3NlZCB1c2luZyB0aGUgZGlzY29ubmVjdCBtZXRob2QgYmVmb3JlIHJlLW9ic2VydmluZy5cbiAgICBpZiAodGhpcy5fb2JzZXJ2ZWROYW1lcy5sZW5ndGggPiAwKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5fb2JzZXJ2ZWROYW1lcyA9IG5hbWVzO1xuICAgIHRoaXMuX2VtaXR0ZXIuYWRkTGlzdGVuZXIoXG4gICAgICBMaXN0ZW5lcktleXMub25QZXJmb3JtYW5jZSxcbiAgICAgIHRoaXMub25QZXJmb3JtYW5jZUV2ZW50LmJpbmQodGhpcylcbiAgICApO1xuICB9XG5cbiAgZGlzY29ubmVjdCgpOiB2b2lkIHtcbiAgICB0aGlzLl9vYnNlcnZlZE5hbWVzID0gW107XG4gICAgdGhpcy5fZW1pdHRlci5yZW1vdmVMaXN0ZW5lcihcbiAgICAgIExpc3RlbmVyS2V5cy5vblBlcmZvcm1hbmNlLFxuICAgICAgdGhpcy5vblBlcmZvcm1hbmNlRXZlbnQuYmluZCh0aGlzKVxuICAgICk7XG4gIH1cblxuICBvblBlcmZvcm1hbmNlRXZlbnQoZW50cnk6IFBlcmZvcm1hbmNlRW50cnkpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5fb2JzZXJ2ZWROYW1lcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBsZXQgZW50cnlOYW1lID0gZW50cnkuZW50cnlUeXBlICsgJy4nICsgZW50cnkubmFtZTtcbiAgICBpZiAoXG4gICAgICB0aGlzLl9vYnNlcnZlZE5hbWVzLmluY2x1ZGVzKGVudHJ5TmFtZSkgfHxcbiAgICAgIHRoaXMuX29ic2VydmVkTmFtZXMuaW5jbHVkZXMoZW50cnkuZW50cnlUeXBlKVxuICAgICkge1xuICAgICAgdGhpcy5fb25QZXJmb3JtYW5jZShlbnRyeSk7XG4gICAgfVxuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuLi9ldmVudCc7XG5pbXBvcnQge1xuICBQZXJmb3JtYW5jZSBhcyBJUGVyZm9ybWFuY2UsXG4gIFRpbWluZ0xpc3RlbmVyLFxuICBQZXJmb3JtYW5jZUNhbGxiYWNrLFxufSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQgeyBOYXRpdmVBcHAgfSBmcm9tICcuLi8uLi9hcHAnO1xuaW1wb3J0IHsgVHJhY2VPcHRpb24gfSBmcm9tICdAbHlueC1qcy90eXBlcy90eXBlcy9jb21tb24vcGVyZm9ybWFuY2UnO1xuaW1wb3J0IHsgUGVyZm9ybWFuY2VPYnNlcnZlciB9IGZyb20gJy4vcGVyZm9ybWFuY2VPYnNlcnZlcic7XG5cbmNvbnN0IExpc3RlbmVyS2V5cyA9IHtcbiAgb25TZXR1cDogJ2x5bngucGVyZm9ybWFuY2UudGltaW5nLm9uU2V0dXAnLFxuICBvblVwZGF0ZTogJ2x5bngucGVyZm9ybWFuY2UudGltaW5nLm9uVXBkYXRlJyxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGlwZWxpbmVPcHRpb25zIHtcbiAgcGlwZWxpbmVJRDogc3RyaW5nO1xuICBwaXBlbGluZU9yaWdpbjogc3RyaW5nOyAvLyBUaGUgb3JpZ2luIG9mIHRoZSBwaXBlbGluZVxuICBuZWVkVGltZXN0YW1wczogYm9vbGVhbjtcbiAgZHNsOiBzdHJpbmc7XG4gIHN0YWdlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBlcmZvcm1hbmNlIGltcGxlbWVudHMgSVBlcmZvcm1hbmNlIHtcbiAgX2VtaXR0ZXI6IEV2ZW50RW1pdHRlcjtcbiAgX2dlbmVyYXRlUGlwZWxpbmVPcHRpb25zOiAoKSA9PiBQaXBlbGluZU9wdGlvbnM7XG4gIF9vblBpcGVsaW5lU3RhcnQ6IChcbiAgICBwaXBlbGluZV9pZDogc3RyaW5nLFxuICAgIHBpcGVsaW5lX29wdGlvbnM/OiBQaXBlbGluZU9wdGlvbnNcbiAgKSA9PiB2b2lkO1xuICBfbWFya1RpbWluZzogKHBpcGVsaW5lX2lkOiBzdHJpbmcsIHRpbWluZ19rZXk6IHN0cmluZykgPT4gdm9pZDtcbiAgX3Byb2ZpbGVTdGFydDogKHRyYWNlTmFtZTogc3RyaW5nLCBvcHRpb24/OiBUcmFjZU9wdGlvbikgPT4gdm9pZDtcbiAgX3Byb2ZpbGVFbmQ6IChvcHRpb24/OiBUcmFjZU9wdGlvbikgPT4gdm9pZDtcbiAgX3Byb2ZpbGVNYXJrOiAodHJhY2VOYW1lOiBzdHJpbmcsIG9wdGlvbj86IFRyYWNlT3B0aW9uKSA9PiB2b2lkO1xuICBfcHJvZmlsZUZsb3dJZDogKCkgPT4gbnVtYmVyO1xuICBfaXNQcm9maWxlUmVjb3JkaW5nOiAoKSA9PiBib29sZWFuO1xuICBfYmluZFBpcGVsaW5lSWRXaXRoVGltaW5nRmxhZzogKFxuICAgIHBpcGVsaW5lX2lkOiBzdHJpbmcsXG4gICAgdGltaW5nX2ZsYWc6IHN0cmluZ1xuICApID0+IHZvaWQ7XG4gIGNvbnN0cnVjdG9yKGVtaXR0ZXI6IEV2ZW50RW1pdHRlciwgbmF0aXZlQXBwOiBOYXRpdmVBcHApIHtcbiAgICB0aGlzLl9lbWl0dGVyID0gZW1pdHRlcjtcbiAgICB0aGlzLl9nZW5lcmF0ZVBpcGVsaW5lT3B0aW9ucyA9IG5hdGl2ZUFwcC5nZW5lcmF0ZVBpcGVsaW5lT3B0aW9ucztcbiAgICB0aGlzLl9vblBpcGVsaW5lU3RhcnQgPSBuYXRpdmVBcHAub25QaXBlbGluZVN0YXJ0O1xuICAgIHRoaXMuX21hcmtUaW1pbmcgPSBuYXRpdmVBcHAubWFya1BpcGVsaW5lVGltaW5nO1xuICAgIHRoaXMuX3Byb2ZpbGVTdGFydCA9IG5hdGl2ZUFwcC5wcm9maWxlU3RhcnQ7XG4gICAgdGhpcy5fcHJvZmlsZUVuZCA9IG5hdGl2ZUFwcC5wcm9maWxlRW5kO1xuICAgIHRoaXMuX3Byb2ZpbGVNYXJrID0gbmF0aXZlQXBwLnByb2ZpbGVNYXJrO1xuICAgIHRoaXMuX3Byb2ZpbGVGbG93SWQgPSBuYXRpdmVBcHAucHJvZmlsZUZsb3dJZDtcbiAgICB0aGlzLl9pc1Byb2ZpbGVSZWNvcmRpbmcgPSBuYXRpdmVBcHAuaXNQcm9maWxlUmVjb3JkaW5nO1xuICAgIHRoaXMuX2JpbmRQaXBlbGluZUlkV2l0aFRpbWluZ0ZsYWcgPSBuYXRpdmVBcHAuYmluZFBpcGVsaW5lSWRXaXRoVGltaW5nRmxhZztcbiAgfVxuXG4gIHByb2ZpbGVTdGFydCh0cmFjZU5hbWU6IHN0cmluZywgb3B0aW9uPzogVHJhY2VPcHRpb24pIHtcbiAgICB0aGlzLl9wcm9maWxlU3RhcnQodHJhY2VOYW1lLCBvcHRpb24pO1xuICB9XG5cbiAgcHJvZmlsZUVuZCgpIHtcbiAgICB0aGlzLl9wcm9maWxlRW5kKCk7XG4gIH1cblxuICBwcm9maWxlTWFyayh0cmFjZU5hbWU6IHN0cmluZywgb3B0aW9uPzogVHJhY2VPcHRpb24pIHtcbiAgICB0aGlzLl9wcm9maWxlTWFyayh0cmFjZU5hbWUsIG9wdGlvbik7XG4gIH1cblxuICBwcm9maWxlRmxvd0lkKCkge1xuICAgIHJldHVybiB0aGlzLl9wcm9maWxlRmxvd0lkKCk7XG4gIH1cblxuICBjcmVhdGVPYnNlcnZlcihjYWxsYmFjazogUGVyZm9ybWFuY2VDYWxsYmFjayk6IFBlcmZvcm1hbmNlT2JzZXJ2ZXIge1xuICAgIHJldHVybiBuZXcgUGVyZm9ybWFuY2VPYnNlcnZlcih0aGlzLl9lbWl0dGVyLCBjYWxsYmFjayk7XG4gIH1cblxuICBpc1Byb2ZpbGVSZWNvcmRpbmcoKSB7XG4gICAgcmV0dXJuIHRoaXMuX2lzUHJvZmlsZVJlY29yZGluZygpO1xuICB9XG5cbiAgYWRkVGltaW5nTGlzdGVuZXIobGlzdGVuZXI6IFRpbWluZ0xpc3RlbmVyKTogdm9pZCB7XG4gICAgdGhpcy5fZW1pdHRlci5hZGRMaXN0ZW5lcihMaXN0ZW5lcktleXMub25TZXR1cCwgbGlzdGVuZXIub25TZXR1cCwgbGlzdGVuZXIpO1xuICAgIHRoaXMuX2VtaXR0ZXIuYWRkTGlzdGVuZXIoXG4gICAgICBMaXN0ZW5lcktleXMub25VcGRhdGUsXG4gICAgICBsaXN0ZW5lci5vblVwZGF0ZSxcbiAgICAgIGxpc3RlbmVyXG4gICAgKTtcbiAgfVxuXG4gIHJlbW92ZVRpbWluZ0xpc3RlbmVyKGxpc3RlbmVyOiBUaW1pbmdMaXN0ZW5lcikge1xuICAgIHRoaXMuX2VtaXR0ZXIucmVtb3ZlTGlzdGVuZXIoTGlzdGVuZXJLZXlzLm9uU2V0dXAsIGxpc3RlbmVyLm9uU2V0dXApO1xuICAgIHRoaXMuX2VtaXR0ZXIucmVtb3ZlTGlzdGVuZXIoTGlzdGVuZXJLZXlzLm9uVXBkYXRlLCBsaXN0ZW5lci5vblVwZGF0ZSk7XG4gIH1cblxuICByZW1vdmVBbGxUaW1pbmdMaXN0ZW5lcigpIHtcbiAgICB0aGlzLl9lbWl0dGVyLnJlbW92ZUFsbExpc3RlbmVycyhMaXN0ZW5lcktleXMub25TZXR1cCk7XG4gICAgdGhpcy5fZW1pdHRlci5yZW1vdmVBbGxMaXN0ZW5lcnMoTGlzdGVuZXJLZXlzLm9uVXBkYXRlKTtcbiAgfVxuICBfaW5pdGlhbGl6ZUFuZFN0YXJ0UGlwZWxpbmUoKTogUGlwZWxpbmVPcHRpb25zIHtcbiAgICBjb25zdCBwaXBlbGluZU9wdGlvbnMgPSB0aGlzLl9nZW5lcmF0ZVBpcGVsaW5lT3B0aW9ucygpO1xuICAgIGlmIChwaXBlbGluZU9wdGlvbnMpIHtcbiAgICAgIHRoaXMuX29uUGlwZWxpbmVTdGFydChwaXBlbGluZU9wdGlvbnMucGlwZWxpbmVJRCk7XG4gICAgfVxuICAgIHJldHVybiBwaXBlbGluZU9wdGlvbnM7XG4gIH1cbiAgX2NoZWNrQW5kQmluZFRpbWluZ0ZsYWcoXG4gICAgcGlwZWxpbmVPcHRpb25zOiBQaXBlbGluZU9wdGlvbnMsXG4gICAgZGF0YTogUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgKSB7XG4gICAgaWYgKCFwaXBlbGluZU9wdGlvbnMpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgUGVyZm9ybWFuY2VUaW1pbmdGbGFnID0gJ19fbHlueF90aW1pbmdfZmxhZyc7XG4gICAgaWYgKGRhdGFbUGVyZm9ybWFuY2VUaW1pbmdGbGFnXSkge1xuICAgICAgdGhpcy5fYmluZFBpcGVsaW5lSWRXaXRoVGltaW5nRmxhZyhcbiAgICAgICAgcGlwZWxpbmVPcHRpb25zLnBpcGVsaW5lSUQsXG4gICAgICAgIGRhdGFbUGVyZm9ybWFuY2VUaW1pbmdGbGFnXSBhcyBzdHJpbmdcbiAgICAgICk7XG4gICAgICB0aGlzLl9tYXJrVGltaW5nKHBpcGVsaW5lT3B0aW9ucy5waXBlbGluZUlELCAndXBkYXRlX3NldF9zdGF0ZV90cmlnZ2VyJyk7XG4gICAgICBwaXBlbGluZU9wdGlvbnMubmVlZFRpbWVzdGFtcHMgPSB0cnVlO1xuICAgIH1cbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCBQZXJmb3JtYW5jZSBmcm9tICcuL3BlcmZvcm1hbmNlJztcbmV4cG9ydCBkZWZhdWx0IFBlcmZvcm1hbmNlO1xuZXhwb3J0ICogZnJvbSAnLi9wZXJmb3JtYW5jZSc7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IG5hdGl2ZUdsb2JhbCBmcm9tICcuL25hdGl2ZUdsb2JhbCc7XG5leHBvcnQgZGVmYXVsdCBuYXRpdmVHbG9iYWwuTHlueEpTQkk7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuLy8gQ2FjaGUgYWNjZXNzIHRvIGZ1bmN0aW9ucyBvZiB0aGUgdGFyZ2V0IG9iamVjdC5cbi8vXG4vLyBXaGVuIGEgZnVuY3Rpb24gb24gdGFyZ2V0IG9iaiBpcyBhY2Nlc3NlZCBmb3IgdGhlIGZpcnN0IHRpbWUsXG4vLyB0aGUgcHJveHkgb2J0YWlucyB0aGUgZnVuY3Rpb24gb2JqZWN0IGFuZCBzYXZlcyBpdCxcbi8vIGFuZCByZXR1cm5zIHRoZSBjYWNoZWQgZnVuY3Rpb24gb2JqZWN0IGRpcmVjdGx5IGR1cmluZyBzdWJzZXF1ZW50IGFjY2Vzc1xuLy8gd2l0aG91dCBhY2Nlc3NpbmcgYWdhaW4uXG5leHBvcnQgY2xhc3MgQ2FjaGVkRnVuY3Rpb25Qcm94eTxUPiB7XG4gIHByaXZhdGUgX2NhY2hlZEZ1bmN0aW9uczogUmVjb3JkPHN0cmluZywgRnVuY3Rpb24+ID0ge307XG5cbiAgc3RhdGljIGNyZWF0ZTxUPihvYmo6IFQpOiBUIHtcbiAgICByZXR1cm4gbmV3IENhY2hlZEZ1bmN0aW9uUHJveHkob2JqKSBhcyBhbnk7XG4gIH1cblxuICBjb25zdHJ1Y3RvcihvYmo6IFQpIHtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmopIHtcbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh0aGlzLCBrZXksIHtcbiAgICAgICAgZ2V0KCkge1xuICAgICAgICAgIGlmICh0aGlzLl9jYWNoZWRGdW5jdGlvbnNba2V5XSkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuX2NhY2hlZEZ1bmN0aW9uc1trZXldO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCB2YWx1ZSA9IG9ialtrZXldO1xuICAgICAgICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIHRoaXMuX2NhY2hlZEZ1bmN0aW9uc1trZXldID0gdmFsdWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEx5bnhDbGVhclRpbWVvdXQsIEx5bnhTZXRUaW1lb3V0IH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IG5hdGl2ZUdsb2JhbCBmcm9tICcuLi9jb21tb24vbmF0aXZlR2xvYmFsJztcblxudHlwZSBuZXh0VGljayA9IChjYWxsYmFjazogKCkgPT4gdm9pZCkgPT4gdm9pZDtcbmV4cG9ydCBmdW5jdGlvbiBnZXRQcm9taXNlTWF5YmVQb2x5ZmlsbChcbiAgc2V0VGltZW91dDogTHlueFNldFRpbWVvdXQsXG4gIG9uVW5oYW5kbGVkLFxuICBjbGVhclRpbWVvdXQ6IEx5bnhDbGVhclRpbWVvdXQsXG4gIHF1ZXVlTWljcm90YXNrOiBuZXh0VGljayA9IHVuZGVmaW5lZCxcbiAgZW5hYmxlTWljcm90YXNrUHJvbWlzZVBvbHlmaWxsOiBib29sZWFuID0gZmFsc2Vcbikge1xuICBjb25zdCB7IGdldFByb21pc2UgfSA9IG5hdGl2ZUdsb2JhbDtcbiAgaWYgKHR5cGVvZiBnZXRQcm9taXNlID09PSAnZnVuY3Rpb24nKSB7XG4gICAgY29uc3QgbmV4dFRpY2sgPSBlbmFibGVNaWNyb3Rhc2tQcm9taXNlUG9seWZpbGxcbiAgICAgID8gcXVldWVNaWNyb3Rhc2tcbiAgICAgIDogKGZuOiAoKSA9PiB2b2lkKSA9PiBzZXRUaW1lb3V0KGZuLCAwKTtcbiAgICByZXR1cm4gZ2V0UHJvbWlzZSh7IG5leHRUaWNrLCBzZXRUaW1lb3V0LCBvblVuaGFuZGxlZCwgY2xlYXJUaW1lb3V0IH0pO1xuICB9IGVsc2Uge1xuICAgIC8vIFRPRE86IHNob3VsZCByZXBvcnQgZXJyb3I7XG4gICAgcmV0dXJuIG5hdGl2ZUdsb2JhbC5Qcm9taXNlO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjUgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IGNsYXNzIFRyYWNlRXZlbnREZWYge1xuICBzdGF0aWMgcmVhZG9ubHkgRVhFQ1VURV9MT0FERURfU0NSSVBUID0gJ2V4ZWN1dGVMb2FkZWRTY3JpcHQnO1xufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7XG4gIEFwcFByb3h5UGFyYW1zLFxuICBCdW5kbGVJbml0UmV0dXJuT2JqLFxuICBFbnZLZXksXG4gIExpZmVFdmVudCxcbiAgbG9hZENhcmRQYXJhbXMsXG4gIE5hdGl2ZUFwcCxcbiAgcmVxdWlyZVBhcmFtT2JqLFxufSBmcm9tICcuL2ludGVyZmFjZSc7XG5pbXBvcnQgeyBBTURGYWN0b3J5LCBBTURNb2R1bGUgfSBmcm9tICcuLi9jb21tb24nO1xuaW1wb3J0IHtcbiAgUmVwb3J0ZXIsXG4gIEJhc2VFcnJvcixcbiAgSW50ZXJuYWxSdW50aW1lRXJyb3IsXG4gIEx5bnhFcnJvckxldmVsLFxuICBVc2VyUnVudGltZUVycm9yLFxufSBmcm9tICcuLi9tb2R1bGVzL3JlcG9ydCc7XG5pbXBvcnQgeyBDb250ZXh0UHJveHlUeXBlLCBMeW54LCBOYXRpdmVMeW54UHJveHkgfSBmcm9tICcuLi9seW54JztcbmltcG9ydCBFdmVudEVtaXR0ZXIsIHsgQW9wTWFuYWdlciwgQmVmb3JlUHVibGlzaEV2ZW50IH0gZnJvbSAnLi4vbW9kdWxlcy9ldmVudCc7XG5pbXBvcnQge1xuICBFeHBvc3VyZU1hbmFnZXIsXG4gIEludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlcixcbiAgTmF0aXZlTHlueFVJTW9kdWxlLFxuICBOYXRpdmVNb2R1bGUsXG4gIFRleHRJbmZvLFxuICBUZXh0SW5mb01hbmFnZXIsXG4gIFRleHRNZXRyaWNzLFxufSBmcm9tICcuLi9tb2R1bGVzL25hdGl2ZU1vZHVsZXMnO1xuaW1wb3J0IHtcbiAgQVBQX1NFUlZJQ0VfTkFNRSxcbiAgREVGQVVMVF9FTlRSWSxcbiAgU09VUkNFX01BUF9SRUxFQVNFX0VSUk9SX05BTUUsXG59IGZyb20gJy4uL2NvbW1vbic7XG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4uL2NvbW1vbi9uYXRpdmVHbG9iYWwnO1xuaW1wb3J0IHtcbiAgQ3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXJGdW5jLFxuICBMeW54Q2xlYXJUaW1lb3V0LFxuICBMeW54U2V0VGltZW91dCxcbiAgTWVzc2FnZUV2ZW50LFxufSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQgUGVyZm9ybWFuY2UgZnJvbSAnLi4vbW9kdWxlcy9wZXJmb3JtYW5jZSc7XG5pbXBvcnQgeyByZXBvcnRFcnJvciB9IGZyb20gJy4uL21vZHVsZXMvcmVwb3J0JztcbmltcG9ydCBMeW54SlNCSSBmcm9tICcuLi9jb21tb24vanNiaSc7XG5pbXBvcnQgeyBDYWNoZWRGdW5jdGlvblByb3h5IH0gZnJvbSAnLi4vdXRpbC9jYWNoZWRGdW5jdGlvblByb3h5JztcbmltcG9ydCB7IGdldFByb21pc2VNYXliZVBvbHlmaWxsIH0gZnJvbSAnLi4vdXRpbC9zZXR1cC1wcm9taXNlJztcbmltcG9ydCB7IGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3MsIFJlcXVlc3QsIFJlc3BvbnNlIH0gZnJvbSAnLi4vbW9kdWxlcy9mZXRjaCc7XG5pbXBvcnQgeyBNZXNzYWdlRXZlbnRUeXBlIH0gZnJvbSAnLi4vbHlueCc7XG5pbXBvcnQgeyBUcmFjZUV2ZW50RGVmIH0gZnJvbSAnLi4vdXRpbC9UcmFjZUV2ZW50RGVmJztcblxuZXhwb3J0IGFic3RyYWN0IGNsYXNzIEJhc2VBcHA8XG4gIE5hdGl2ZUFwcFByb3h5IGV4dGVuZHMgTmF0aXZlQXBwID0gTmF0aXZlQXBwLFxuICBMeW54SW1wbCBleHRlbmRzIEx5bnggPSBMeW54XG4+IHtcbiAgX25hdGl2ZUFwcDogTmF0aXZlQXBwUHJveHk7XG4gIG5hdGl2ZUFwcElkOiBzdHJpbmc7XG4gIF9wYXJhbXM6IGxvYWRDYXJkUGFyYW1zO1xuICBseW54OiBMeW54SW1wbDtcbiAgbW9kdWxlczogUmVjb3JkPHN0cmluZywgUmVjb3JkPHN0cmluZywgQU1ETW9kdWxlPj47XG4gIHNoYXJlZENvbnNvbGU6IHR5cGVvZiBuYXRpdmVDb25zb2xlO1xuICBkeW5hbWljQ29tcG9uZW50RXhwb3J0czogb2JqZWN0O1xuICBsb2FkZWREeW5hbWljQ29tcG9uZW50c1NldDogU2V0PHN0cmluZz47XG4gIHJlc29sdmVkUHJvbWlzZTogUHJvbWlzZTx2b2lkPjtcblxuICBSZXBvcnRlcjogUmVwb3J0ZXI7XG4gIF9sYXp5Q2FsbGFibGVNb2R1bGVzOiBNYXA8c3RyaW5nLCB1bmtub3duPjtcbiAgR2xvYmFsRXZlbnRFbWl0dGVyOiBFdmVudEVtaXR0ZXI7XG4gIE5hdGl2ZU1vZHVsZXM6IE5hdGl2ZU1vZHVsZTtcbiAgTHlueFVJTWV0aG9kTW9kdWxlOiBOYXRpdmVMeW54VUlNb2R1bGU7XG4gIEx5bnhUZXN0TW9kdWxlOiBvYmplY3Q7XG4gIEx5bnhSZXNvdXJjZU1vZHVsZTogb2JqZWN0O1xuICBMeW54QWNjZXNzaWJpbGl0eU1vZHVsZTogb2JqZWN0O1xuICBMeW54U2V0TW9kdWxlOiBvYmplY3Q7XG5cbiAgX2FwaUxpc3Q6IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBfaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyOiBJbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXI7XG4gIF9leHBvc3VyZU1hbmFnZXI6IEV4cG9zdXJlTWFuYWdlcjtcbiAgX3RleHRJbmZvTWFuYWdlcjogVGV4dEluZm9NYW5hZ2VyO1xuICBfYW9wTWFuYWdlcjogQW9wTWFuYWdlcjtcbiAgYmVmb3JlUHVibGlzaEV2ZW50OiBCZWZvcmVQdWJsaXNoRXZlbnQ7XG5cbiAgcGVyZm9ybWFuY2U6IFBlcmZvcm1hbmNlO1xuXG4gIHNldFRpbWVvdXQ6IEx5bnhTZXRUaW1lb3V0O1xuICBzZXRJbnRlcnZhbDogTHlueFNldFRpbWVvdXQ7XG4gIGNsZWFySW50ZXJ2YWw6IChpbnRlcnZhbElkOiBudW1iZXIpID0+IHZvaWQ7XG4gIGNsZWFyVGltZW91dDogKHRpbWVvdXRJZDogbnVtYmVyKSA9PiB2b2lkO1xuXG4gIF9jcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzOiAoXG4gICAgcHJvdmlkZXI6IFByb21pc2VDb25zdHJ1Y3RvciB8IHsgZ2V0UHJvbWlzZTogKCkgPT4gUHJvbWlzZUNvbnN0cnVjdG9yIH1cbiAgKSA9PiBSZXR1cm5UeXBlPHR5cGVvZiBjcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzPjtcbiAgX1JlYWRhYmxlU3RyZWFtQ2xhc3M6IFJldHVyblR5cGU8dHlwZW9mIGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3M+O1xuXG4gIGRhdGFUeXBlU2V0ID0gbmV3IFNldChbXG4gICAgJ3N0cmluZycsXG4gICAgJ251bWJlcicsXG4gICAgJ2FycmF5JyxcbiAgICAnb2JqZWN0JyxcbiAgICAnYm9vbGVhbicsXG4gICAgJ251bGwnLFxuICAgICdmdW5jdGlvbicsXG4gIF0pO1xuXG4gIC8qKlxuICAgKiBJbnRlcm5hbCBFdmVudCBMaXN0ZW5lclxuICAgKiBAcHJpdmF0ZVxuICAgKi9cbiAgcHJpdmF0ZSBjb250ZXh0UHJveHlUeXBlVG9NZXRob2Q6IHt9O1xuICBwcml2YXRlIHJlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnNDYWxsYmFja3M6ICgoKSA9PiB2b2lkKVtdID0gW107XG5cbiAgY29uc3RydWN0b3IoXG4gICAgb3B0aW9uczogQXBwUHJveHlQYXJhbXM8TmF0aXZlQXBwUHJveHk+LFxuICAgIG90aGVyQXBwPzogQmFzZUFwcCAvKiogU3RhbmRhbG9uZUFwcCAqKi9cbiAgKSB7XG4gICAgdGhpcy5pbml0QmFzZShvcHRpb25zKTtcbiAgICB0aGlzLmluaXRXaXRoUmV1c2VkQXBwKG9wdGlvbnMsIG90aGVyQXBwKTtcbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcnMoKTtcblxuICAgIG5hdGl2ZUdsb2JhbFsnbm90aWZ5UnVudGltZVJlYWR5T25SVCcgKyB0aGlzLm5hdGl2ZUFwcElkXSAmJlxuICAgICAgbmF0aXZlR2xvYmFsWydub3RpZnlSdW50aW1lUmVhZHlPblJUJyArIHRoaXMubmF0aXZlQXBwSWRdKHRoaXMubHlueCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRXaXRoUmV1c2VkQXBwKFxuICAgIG9wdGlvbnM6IEFwcFByb3h5UGFyYW1zPE5hdGl2ZUFwcFByb3h5PixcbiAgICBvdGhlckFwcD86IEJhc2VBcHBcbiAgKSB7XG4gICAgaWYgKG90aGVyQXBwKSB7XG4gICAgICB0aGlzLl9uYXRpdmVBcHAgPSBvdGhlckFwcC5uYXRpdmVBcHAgYXMgTmF0aXZlQXBwUHJveHk7XG4gICAgICB0aGlzLnNoYXJlZENvbnNvbGUgPSBvdGhlckFwcC5zaGFyZWRDb25zb2xlO1xuICAgICAgdGhpcy5keW5hbWljQ29tcG9uZW50RXhwb3J0cyA9IG90aGVyQXBwLmR5bmFtaWNDb21wb25lbnRFeHBvcnRzO1xuICAgICAgdGhpcy5sb2FkZWREeW5hbWljQ29tcG9uZW50c1NldCA9IG90aGVyQXBwLmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0O1xuICAgICAgdGhpcy5fYXBpTGlzdCA9IG90aGVyQXBwLl9hcGlMaXN0O1xuICAgICAgdGhpcy5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyID0gb3RoZXJBcHAuX2ludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlcjtcbiAgICAgIHRoaXMuX2V4cG9zdXJlTWFuYWdlciA9IG90aGVyQXBwLl9leHBvc3VyZU1hbmFnZXI7XG4gICAgICB0aGlzLl90ZXh0SW5mb01hbmFnZXIgPSBvdGhlckFwcC5fdGV4dEluZm9NYW5hZ2VyO1xuICAgICAgb3RoZXJBcHAuR2xvYmFsRXZlbnRFbWl0dGVyLnNldENhbGxMeW54U2V0TW9kdWxlKFxuICAgICAgICB0aGlzLl9faW50ZXJuYWxfX2NhbGxMeW54U2V0TW9kdWxlLmJpbmQodGhpcylcbiAgICAgICk7XG4gICAgICB0aGlzLkdsb2JhbEV2ZW50RW1pdHRlciA9IG90aGVyQXBwLkdsb2JhbEV2ZW50RW1pdHRlcjtcbiAgICAgIHRoaXMuX2FvcE1hbmFnZXIgPSBvdGhlckFwcC5fYW9wTWFuYWdlcjtcbiAgICAgIHRoaXMucGVyZm9ybWFuY2UgPSBvdGhlckFwcC5wZXJmb3JtYW5jZTtcbiAgICAgIHRoaXMubW9kdWxlcyA9IG90aGVyQXBwLm1vZHVsZXM7XG4gICAgICB0aGlzLl9sYXp5Q2FsbGFibGVNb2R1bGVzID0gb3RoZXJBcHAuX2xhenlDYWxsYWJsZU1vZHVsZXM7XG4gICAgICBvdGhlckFwcC5seW54LnJlYmluZCgoKSA9PiB0aGlzKTtcbiAgICAgIHRoaXMubHlueCA9IG90aGVyQXBwLmx5bnggYXMgTHlueEltcGw7XG4gICAgICBvdGhlckFwcC5SZXBvcnRlci5yZWJpbmQoKCkgPT4gdGhpcyk7XG4gICAgICB0aGlzLlJlcG9ydGVyID0gb3RoZXJBcHAuUmVwb3J0ZXI7XG4gICAgICB0aGlzLnNldFRpbWVvdXQgPSBvdGhlckFwcC5zZXRUaW1lb3V0O1xuICAgICAgdGhpcy5zZXRJbnRlcnZhbCA9IG90aGVyQXBwLnNldEludGVydmFsO1xuICAgICAgdGhpcy5jbGVhckludGVydmFsID0gb3RoZXJBcHAuY2xlYXJJbnRlcnZhbDtcbiAgICAgIHRoaXMuY2xlYXJUaW1lb3V0ID0gb3RoZXJBcHAuY2xlYXJUaW1lb3V0O1xuICAgICAgdGhpcy5yZXNvbHZlZFByb21pc2UgPSBvdGhlckFwcC5yZXNvbHZlZFByb21pc2U7XG4gICAgICAvLyBmZXRjaCBhcGkgcmVsYXRlZFxuICAgICAgdGhpcy5fY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcyA9IG90aGVyQXBwLl9jcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzO1xuICAgICAgdGhpcy5fUmVhZGFibGVTdHJlYW1DbGFzcyA9IG90aGVyQXBwLl9SZWFkYWJsZVN0cmVhbUNsYXNzO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCB7IGx5bnggfSA9IG9wdGlvbnM7XG5cbiAgICAgIHRoaXMuc2V0VGltZW91dCA9IHRoaXMubmF0aXZlQXBwLnNldFRpbWVvdXQ7XG4gICAgICB0aGlzLnNldEludGVydmFsID0gdGhpcy5uYXRpdmVBcHAuc2V0SW50ZXJ2YWw7XG4gICAgICB0aGlzLmNsZWFySW50ZXJ2YWwgPSB0aGlzLm5hdGl2ZUFwcC5jbGVhckludGVydmFsO1xuICAgICAgdGhpcy5jbGVhclRpbWVvdXQgPSB0aGlzLm5hdGl2ZUFwcC5jbGVhclRpbWVvdXQ7XG5cbiAgICAgIHRoaXMubW9kdWxlcyA9IHt9O1xuICAgICAgdGhpcy5fYXBpTGlzdCA9IHt9O1xuICAgICAgdGhpcy5fdGV4dEluZm9NYW5hZ2VyID0gbmV3IFRleHRJbmZvTWFuYWdlcih0aGlzLk5hdGl2ZU1vZHVsZXMpO1xuICAgICAgdGhpcy5zZXR1cEdldFRleHRJbmZvQXBpKCk7XG4gICAgICB0aGlzLl9sYXp5Q2FsbGFibGVNb2R1bGVzID0gbmV3IE1hcCgpO1xuICAgICAgdGhpcy5fbmF0aXZlQXBwID0gQ2FjaGVkRnVuY3Rpb25Qcm94eS5jcmVhdGU8TmF0aXZlQXBwUHJveHk+KFxuICAgICAgICB0aGlzLl9uYXRpdmVBcHBcbiAgICAgICk7XG4gICAgICB0aGlzLnNoYXJlZENvbnNvbGUgPSBuYXRpdmVDb25zb2xlO1xuICAgICAgdGhpcy5keW5hbWljQ29tcG9uZW50RXhwb3J0cyA9IHt9O1xuICAgICAgdGhpcy5sb2FkZWREeW5hbWljQ29tcG9uZW50c1NldCA9IG5ldyBTZXQoKTtcbiAgICAgIHRoaXMuX2xhenlDYWxsYWJsZU1vZHVsZXMgPSBuZXcgTWFwKCk7XG5cbiAgICAgIHRoaXMuUmVwb3J0ZXIgPSBuZXcgUmVwb3J0ZXIoXG4gICAgICAgICgpID0+IHRoaXMsXG4gICAgICAgICgpID0+IHRoaXMubmF0aXZlQXBwXG4gICAgICApO1xuXG4gICAgICAvLyBpbml0IGV2ZW50RW1pdHRlclxuICAgICAgdGhpcy5HbG9iYWxFdmVudEVtaXR0ZXIgPSBuZXcgRXZlbnRFbWl0dGVyKFxuICAgICAgICB0aGlzLl9faW50ZXJuYWxfX2NhbGxMeW54U2V0TW9kdWxlLmJpbmQodGhpcylcbiAgICAgICk7XG4gICAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIgPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyKFxuICAgICAgICB0aGlzLk5hdGl2ZU1vZHVsZXNcbiAgICAgICk7XG5cbiAgICAgIHRoaXMuX2V4cG9zdXJlTWFuYWdlciA9IG5ldyBFeHBvc3VyZU1hbmFnZXIodGhpcy5OYXRpdmVNb2R1bGVzKTtcbiAgICAgIHRoaXMuc2V0dXBFeHBvc3VyZUFwaSgpO1xuICAgICAgdGhpcy5fYW9wTWFuYWdlciA9IG5ldyBBb3BNYW5hZ2VyKCk7XG4gICAgICB0aGlzLmJlZm9yZVB1Ymxpc2hFdmVudCA9IHRoaXMuX2FvcE1hbmFnZXIuX2JlZm9yZVB1Ymxpc2hFdmVudDtcblxuICAgICAgdGhpcy5wZXJmb3JtYW5jZSA9IG5ldyBQZXJmb3JtYW5jZShcbiAgICAgICAgdGhpcy5HbG9iYWxFdmVudEVtaXR0ZXIsXG4gICAgICAgIHRoaXMubmF0aXZlQXBwXG4gICAgICApO1xuXG4gICAgICBjb25zdCBwcm9taXNlQ3RvciA9IHRoaXMuc2V0dXBQcm9taXNlKFxuICAgICAgICB0aGlzLm5hdGl2ZUFwcC5zZXRUaW1lb3V0LFxuICAgICAgICB0aGlzLm5hdGl2ZUFwcC5jbGVhclRpbWVvdXQsXG4gICAgICAgIGx5bnhcbiAgICAgICk7XG5cbiAgICAgIHRoaXMubHlueCA9IHRoaXMuY3JlYXRlTHlueChseW54LCBwcm9taXNlQ3Rvcik7XG4gICAgICB0aGlzLnNldHVwSlNNb2R1bGUoKTtcbiAgICAgIHRoaXMuc2V0dXBJbnRlcnNlY3Rpb25BcGkoKTtcbiAgICAgIHRoaXMuc2V0dXBGZXRjaEFQSShwcm9taXNlQ3Rvcik7XG4gICAgfVxuICB9XG5cbiAgcHJvdGVjdGVkIGluaXRCYXNlKG9wdGlvbnM6IEFwcFByb3h5UGFyYW1zPE5hdGl2ZUFwcFByb3h5Pikge1xuICAgIGNvbnN0IHsgbmF0aXZlQXBwLCBwYXJhbXMgfSA9IG9wdGlvbnM7XG5cbiAgICAvLyBpbml0IGlkICYgbG9hZENhcmRQYXJhbVxuICAgIHRoaXMubmF0aXZlQXBwSWQgPSBuYXRpdmVBcHAuaWQ7XG4gICAgdGhpcy5fcGFyYW1zID0gcGFyYW1zO1xuICAgIHRoaXMuX25hdGl2ZUFwcCA9IG5hdGl2ZUFwcDtcblxuICAgIC8vIGluaXQgbmF0aXZlIE5hdGl2ZU1vZHVsZXNcbiAgICB0aGlzLk5hdGl2ZU1vZHVsZXMgPSBuYXRpdmVBcHAubmF0aXZlTW9kdWxlUHJveHk7XG4gICAgdGhpcy5MeW54VUlNZXRob2RNb2R1bGUgPSBuYXRpdmVBcHAubmF0aXZlTW9kdWxlUHJveHkuTHlueFVJTWV0aG9kTW9kdWxlO1xuICAgIHRoaXMuTHlueFRlc3RNb2R1bGUgPSBuYXRpdmVBcHAubmF0aXZlTW9kdWxlUHJveHkuTHlueFRlc3RNb2R1bGU7XG4gICAgdGhpcy5MeW54UmVzb3VyY2VNb2R1bGUgPSBuYXRpdmVBcHAubmF0aXZlTW9kdWxlUHJveHkuTHlueFJlc291cmNlTW9kdWxlO1xuICAgIHRoaXMuTHlueEFjY2Vzc2liaWxpdHlNb2R1bGUgPVxuICAgICAgbmF0aXZlQXBwLm5hdGl2ZU1vZHVsZVByb3h5Lkx5bnhBY2Nlc3NpYmlsaXR5TW9kdWxlO1xuICAgIHRoaXMuTHlueFNldE1vZHVsZSA9IG5hdGl2ZUFwcC5uYXRpdmVNb2R1bGVQcm94eS5MeW54U2V0TW9kdWxlO1xuICB9XG5cbiAgc3RhdGljIGtEZWZhdWx0U291cmNlTWFwVVJMID0gJ2RlZmF1bHQnO1xuICBzdGF0aWMga0dldFNvdXJjZU1hcFJlbGVhc2VFcnJvck5hbWUgPSBTT1VSQ0VfTUFQX1JFTEVBU0VfRVJST1JfTkFNRTtcbiAgLyoqXG4gICAqIGxlZ2FjeSBzb3VyY2VtYXAgcmVsZWFzZSB1c2UgdXJsIGRlZmF1bHRcbiAgICogdXNlZCBmb3IgYmFja3dhcmQgY29tcGF0aWJpbGl0eVxuICAgKlxuICAgKiBuZXcgdGVtcGxhdGUgc2hvdWxkIHVzZSBzZXRTb3VyY2VNYXBSZWxlYXNlXG4gICAqL1xuICBzZXQgX19zb3VyY2VtYXBfX3JlbGVhc2VfXyhyZWxlYXNlOiBzdHJpbmcpIHtcbiAgICBsZXQgZXJyb3IgPSBuZXcgRXJyb3IoKTtcbiAgICBlcnJvci5uYW1lID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuICAgIGVycm9yLm1lc3NhZ2UgPSByZWxlYXNlO1xuICAgIGVycm9yLnN0YWNrID0gYGF0IDxhbm9ueW1vdXM+ICgke0Jhc2VBcHAua0RlZmF1bHRTb3VyY2VNYXBVUkx9OjE6MSlgO1xuICAgIHRoaXMuc2V0U291cmNlTWFwUmVsZWFzZShlcnJvcik7XG4gIH1cblxuICAvKipcbiAgICogU2V0IHNvdXJjZW1hcCByZWxlYXNlIHdpdGggYSBuZXdseSB0aHJvd24gZXJyb3JcbiAgICogQHBhcmFtIHtFcnJvcn0gZXJyb3JcbiAgICogVGhlIGVycm9yIHRocm93biBmcm9tIHRoZSBmaWxlIHRoYXQgd2FudHMgdG8gc2V0IHNvdXJjZW1hcCByZWxlYXNlLlxuICAgKiBUaGUgdG9wIGZyYW1lIG9mIGBlcnJvci5zdGFja2AgKiptdXN0IGJlKiogdGhlIGZpbGVuYW1lLlxuICAgKiBUaGUgYGVycm9yLm5hbWVgICoqbXVzdCBiZSoqIGAnTHlueEdldFNvdXJjZU1hcFJlbGVhc2VFcnJvcidgLlxuICAgKiBUaGUgYGVycm9yLm1lc3NhZ2VgICoqbXVzdCBiZSoqIHRoZSBzb3VyY2VtYXAgcmVsZWFzZS5cbiAgICpcbiAgICogQGV4YW1wbGVcbiAgICogKGZ1bmN0aW9uICgpIHtcbiAgICogICB0cnkge1xuICAgKiAgICAgdGhyb3cgbmV3IEVycm9yKHNvdXJjZW1hcFJlbGVhc2UpO1xuICAgKiAgIH0gY2F0Y2ggKGUpIHtcbiAgICogICAgIGUubmFtZSA9ICdMeW54R2V0U291cmNlTWFwUmVsZWFzZUVycm9yJztcbiAgICogICAgIHR0LnNldFNvdXJjZU1hcFJlbGVhc2UoZSk7XG4gICAqICAgfVxuICAgKiB9KSgpXG4gICAqL1xuICBzZXRTb3VyY2VNYXBSZWxlYXNlID0gKGVycm9yOiBFcnJvcikgPT4ge1xuICAgIHRoaXMuUmVwb3J0ZXIuc2V0U291cmNlTWFwUmVsZWFzZShlcnJvcik7XG4gIH07XG5cbiAgZ2V0U291cmNlTWFwUmVsZWFzZSA9ICh1cmw6IHN0cmluZyk6IHN0cmluZyA9PiB7XG4gICAgcmV0dXJuIHRoaXMuUmVwb3J0ZXIuZ2V0U291cmNlTWFwUmVsZWFzZSh1cmwpO1xuICB9O1xuXG4gIGRlc3Ryb3koKSB7XG4gICAgdGhpcy5fX3JlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnMoKTtcbiAgICB0aGlzLl9uYXRpdmVBcHAgPSBudWxsO1xuICAgIHRoaXMuX3BhcmFtcyA9IG51bGw7XG4gICAgdGhpcy5fbGF6eUNhbGxhYmxlTW9kdWxlcyA9IG51bGw7XG4gICAgdGhpcy5HbG9iYWxFdmVudEVtaXR0ZXIgPSBudWxsO1xuICB9XG5cbiAgcmVnaXN0ZXJNb2R1bGUobmFtZTogc3RyaW5nLCBtb2R1bGU6IG9iamVjdCk6IHZvaWQge1xuICAgIHRoaXMuX2xhenlDYWxsYWJsZU1vZHVsZXNbbmFtZV0gPSBtb2R1bGU7XG4gIH1cblxuICBnZXRKU01vZHVsZTxNb2R1bGUgPSB1bmtub3duPihuYW1lOiBzdHJpbmcpOiBNb2R1bGUge1xuICAgIHJldHVybiB0aGlzLl9sYXp5Q2FsbGFibGVNb2R1bGVzW25hbWVdO1xuICB9XG5cbiAgc2V0dXBKU01vZHVsZSgpIHtcbiAgICB0aGlzLnJlZ2lzdGVyTW9kdWxlKCdHbG9iYWxFdmVudEVtaXR0ZXInLCB0aGlzLkdsb2JhbEV2ZW50RW1pdHRlcik7XG4gICAgdGhpcy5yZWdpc3Rlck1vZHVsZSgnUmVwb3J0ZXInLCB0aGlzLlJlcG9ydGVyKTtcbiAgfVxuXG4gIHNldHVwRmV0Y2hBUEkoUHJvbWlzZTogUHJvbWlzZUNvbnN0cnVjdG9yKSB7XG4gICAgdGhpcy5fY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcyA9IGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3M7XG4gICAgdGhpcy5fUmVhZGFibGVTdHJlYW1DbGFzcyA9IGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3MoUHJvbWlzZSk7XG4gICAgY29uc3QgZW5hYmxlUmVhZGFibGVTdHJlYW1NZW1vcnlGaXggPVxuICAgICAgdGhpcy5wYXJhbXM/LnBhZ2VDb25maWdTdWJzZXQ/LmVuYWJsZVJlYWRhYmxlU3RyZWFtTWVtb3J5Rml4ID8/IHRydWU7XG4gICAgaWYgKCFuYXRpdmVHbG9iYWwuUmVxdWVzdCkge1xuICAgICAgbmF0aXZlR2xvYmFsLlJlcXVlc3QgPSBSZXF1ZXN0O1xuICAgIH1cbiAgICBpZiAoIW5hdGl2ZUdsb2JhbC5SZXNwb25zZSkge1xuICAgICAgbmF0aXZlR2xvYmFsLlJlc3BvbnNlID0gUmVzcG9uc2U7XG4gICAgfVxuICAgIGlmICghbmF0aXZlR2xvYmFsLlJlYWRhYmxlU3RyZWFtKSB7XG4gICAgICBpZiAoIWVuYWJsZVJlYWRhYmxlU3RyZWFtTWVtb3J5Rml4KSB7XG4gICAgICAgIG5hdGl2ZUdsb2JhbC5SZWFkYWJsZVN0cmVhbSA9IHRoaXMuX1JlYWRhYmxlU3RyZWFtQ2xhc3M7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIC8vIEdsb2JhbCBSZWFkYWJsZVN0cmVhbSBzdGlsbCBjYWNoZXNcbiAgICAgIC8vIE9iamVjdC52YWx1ZXMobmF0aXZlR2xvYmFsLm11bHRpQXBwcylbMF0ubHlueC5Qcm9taXNlIG9uIHRoZSBmaXJzdFxuICAgICAgLy8gYG5ldyBSZWFkYWJsZVN0cmVhbSgpYCBjYWxsLiBUaGlzIGlzIGEgc2hvcnQtdGVybSBtaXRpZ2F0aW9uIGFuZCBkb2VzXG4gICAgICAvLyBub3QgZ3VhcmFudGVlIGJpbmRpbmcgdG8gdGhlIGN1cnJlbnQgY2FsbGVyIGFwcC4gV2hlbiBtdWx0aXBsZSBhcHBzXG4gICAgICAvLyBzaGFyZSBvbmUgY29udGV4dCwgdGhlIGdsb2JhbCBBUEkgbWF5IHN0aWxsIGJpbmQgdG8gdGhlIGZpcnN0IGFwcC5cbiAgICAgIC8vIFRoZSBsb25nLXRlcm0gbWlncmF0aW9uIHRhcmdldCBpcyBgbHlueC5SZWFkYWJsZVN0cmVhbWAuXG4gICAgICBsZXQgZml4ZWRQcm9taXNlOiBQcm9taXNlQ29uc3RydWN0b3IgfCB1bmRlZmluZWQ7XG4gICAgICBuYXRpdmVHbG9iYWwuUmVhZGFibGVTdHJlYW0gPSBjcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzKHtcbiAgICAgICAgZ2V0UHJvbWlzZTogKCkgPT4ge1xuICAgICAgICAgIGlmIChmaXhlZFByb21pc2UpIHtcbiAgICAgICAgICAgIHJldHVybiBmaXhlZFByb21pc2U7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGFwcCA9IE9iamVjdC52YWx1ZXMobmF0aXZlR2xvYmFsLm11bHRpQXBwcylbMF0gYXNcbiAgICAgICAgICAgIHwgQmFzZUFwcFxuICAgICAgICAgICAgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgaWYgKCFhcHA/Lmx5bng/LlByb21pc2UpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignUmVhZGFibGVTdHJlYW0gUHJvbWlzZSBpcyB1bmF2YWlsYWJsZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBmaXhlZFByb21pc2UgPSBhcHAubHlueC5Qcm9taXNlO1xuICAgICAgICAgIHJldHVybiBmaXhlZFByb21pc2U7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIF9faW50ZXJuYWxfX2NhbGxMeW54U2V0TW9kdWxlKGZ1bmN0aW9uTmFtZTogc3RyaW5nLCBwYXlsb2FkOiBhbnlbXSkge1xuICAgIGNvbnN0IG5hdGl2ZUZ1bmN0aW9uID0gdGhpcy5MeW54U2V0TW9kdWxlW2Z1bmN0aW9uTmFtZV07XG4gICAgaWYgKG5hdGl2ZUZ1bmN0aW9uKSB7XG4gICAgICBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuY2FsbChuYXRpdmVGdW5jdGlvbiwgdW5kZWZpbmVkLCBwYXlsb2FkKTtcbiAgICB9XG4gIH1cblxuICBnZXQgbmF0aXZlQXBwKCk6IE5hdGl2ZUFwcFByb3h5IHtcbiAgICByZXR1cm4gdGhpcy5fbmF0aXZlQXBwO1xuICB9XG5cbiAgc2V0IG5hdGl2ZUFwcChuYXRpdmVBcHA6IE5hdGl2ZUFwcFByb3h5KSB7XG4gICAgdGhpcy5fbmF0aXZlQXBwID0gbmF0aXZlQXBwO1xuICB9XG5cbiAgLyoqXG4gICAqIFJlLWV2YWx1YXRlIHRoaXMgY2FyZCdzIGVudHJ5IHVzaW5nIGl0cyBleGlzdGluZyBuYXRpdmUgbG9hZGluZyBjb250ZXh0LlxuICAgKiBUaGUgZnJhbWV3b3JrIG11c3QgcmV0aXJlIGl0cyBwcmV2aW91cyBsaWZldGltZSBiZWZvcmUgY2FsbGluZyB0aGlzIG1ldGhvZC5cbiAgICogTW9kdWxlIHJlc3VsdCBjYWNoZXMgYXJlIGNsZWFyZWQ7IGNvbXBpbGVkIGZhY3RvcmllcyByZW1haW4gcmV1c2FibGUuXG4gICAqIEBwYXJhbSB1cGRhdGVEYXRhIC0gRGF0YSBwYXNzZWQgdG8gdGhlIG5ldyBjYXJkJ3MgcmVsb2FkIGluaXRpYWxpemF0aW9uLlxuICAgKiBAcGFyYW0gb3B0aW9ucyAtIE9wdGlvbnMgcmVjZWl2ZWQgZnJvbSB0aGUgbmF0aXZlIHJlbG9hZCBjYWxsYmFjay5cbiAgICogQHJldHVybnMgV2hldGhlciB0aGUgbmV3IGNhcmQgbG9hZGVkIHN1Y2Nlc3NmdWxseS5cbiAgICovXG4gIHJlbG9hZENhcmQodXBkYXRlRGF0YT86IG9iamVjdCwgb3B0aW9ucz86IFJlY29yZDxzdHJpbmcsIHVua25vd24+KTogYm9vbGVhbiB7XG4gICAgdGhpcy5fX3JlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnMoKTtcbiAgICBjb25zdCBjYWNoZSA9IHRoaXMubHlueC5yZXF1aXJlTW9kdWxlLmNhY2hlO1xuICAgIGZvciAoY29uc3QgcGF0aCBvZiBPYmplY3Qua2V5cyhjYWNoZSkpIHtcbiAgICAgIGRlbGV0ZSBjYWNoZVtwYXRoXTtcbiAgICB9XG4gICAgdGhpcy5seW54LmxvYWRTY3JpcHQuY2FjaGUgPSB7fTtcbiAgICByZXR1cm4gbmF0aXZlR2xvYmFsLmxvYWRDYXJkKFxuICAgICAgdGhpcy5uYXRpdmVBcHAsXG4gICAgICB7XG4gICAgICAgIC4uLnRoaXMucGFyYW1zLFxuICAgICAgICB1cGRhdGVEYXRhLFxuICAgICAgICBwcm9jZXNzb3JOYW1lOiBvcHRpb25zPy5wcm9jZXNzb3JOYW1lIGFzIGxvYWRDYXJkUGFyYW1zWydwcm9jZXNzb3JOYW1lJ10sXG4gICAgICAgIGlzUmVsb2FkOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHRoaXMubHlueC5nZXROYXRpdmVMeW54KClcbiAgICApO1xuICB9XG5cbiAgZ2V0IHBhcmFtcygpOiBsb2FkQ2FyZFBhcmFtcyB7XG4gICAgcmV0dXJuIHRoaXMuX3BhcmFtcztcbiAgfVxuXG4gIHNldCBhcGlMaXN0KGFwaTogb2JqZWN0KSB7XG4gICAgdGhpcy5fYXBpTGlzdCA9IHsgLi4udGhpcy5fYXBpTGlzdCwgLi4uYXBpIH07XG4gIH1cblxuICBzZXR1cEludGVyc2VjdGlvbkFwaSgpIHtcbiAgICBsZXQgc2VsZiA9IHRoaXM7XG4gICAgdGhpcy5fYXBpTGlzdFsnY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXInXSA9IGZ1bmN0aW9uIChcbiAgICAgIGNvbXBvbmVudDogeyBjb21wb25lbnRJZDogc3RyaW5nIH0gJiB7IFtrZXk6IHN0cmluZ106IGFueSB9LFxuICAgICAgb3B0aW9ucz86IHtcbiAgICAgICAgdGhyZXNob2xkcz86IFtdO1xuICAgICAgICBpbml0aWFsUmF0aW8/OiBudW1iZXI7XG4gICAgICAgIG9ic2VydmVBbGw/OiBib29sZWFuO1xuICAgICAgfVxuICAgICkge1xuICAgICAgY29uc3QgeyBjb21wb25lbnRJZCA9ICcnIH0gPSBjb21wb25lbnQ7XG4gICAgICByZXR1cm4gc2VsZi5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyLmNyZWF0ZUludGVyc2VjdGlvbk9ic2VydmVyKFxuICAgICAgICBjb21wb25lbnRJZCxcbiAgICAgICAgb3B0aW9uc1xuICAgICAgKTtcbiAgICB9O1xuICAgIHRoaXMubHlueFsnY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXInXSA9IHRoaXMuX2FwaUxpc3RbXG4gICAgICAnY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXInXG4gICAgXSBhcyBDcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlckZ1bmM7XG4gIH1cblxuICBvbkludGVyc2VjdGlvbk9ic2VydmVyRXZlbnQoXG4gICAgb2JzZXJ2ZXJJZDogbnVtYmVyLFxuICAgIGNhbGxiYWNrSWQ6IG51bWJlcixcbiAgICBkYXRhOiBSZWNvcmQ8YW55LCBhbnk+XG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG9ic2VydmVyID0gdGhpcy5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyLmdldE9ic2VydmVyKG9ic2VydmVySWQpO1xuICAgIGlmIChvYnNlcnZlcikge1xuICAgICAgb2JzZXJ2ZXIuaW52b2tlQ2FsbGJhY2soY2FsbGJhY2tJZCwgZGF0YSk7XG4gICAgfVxuICB9XG5cbiAgc2V0dXBHZXRUZXh0SW5mb0FwaSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLl9hcGlMaXN0WydnZXRUZXh0SW5mbyddID0gKFxuICAgICAgdGV4dDogU3RyaW5nLFxuICAgICAgb3B0aW9ucz86IFRleHRJbmZvXG4gICAgKTogVGV4dE1ldHJpY3MgPT4ge1xuICAgICAgcmV0dXJuIHRoaXMuX3RleHRJbmZvTWFuYWdlci5nZXRUZXh0SW5mbyh0ZXh0LCBvcHRpb25zKTtcbiAgICB9O1xuICB9O1xuXG4gIHNldHVwRXhwb3N1cmVBcGkgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5fYXBpTGlzdFsncmVzdW1lRXhwb3N1cmUnXSA9ICgpOiB2b2lkID0+IHtcbiAgICAgIHRoaXMuX2V4cG9zdXJlTWFuYWdlci5yZXN1bWVFeHBvc3VyZSgpO1xuICAgIH07XG4gICAgdGhpcy5fYXBpTGlzdFsnc3RvcEV4cG9zdXJlJ10gPSAob3B0aW9ucz86IHtcbiAgICAgIHNlbmRFdmVudD86IGJvb2xlYW47XG4gICAgfSk6IHZvaWQgPT4ge1xuICAgICAgdGhpcy5fZXhwb3N1cmVNYW5hZ2VyLnN0b3BFeHBvc3VyZShcbiAgICAgICAgb3B0aW9ucyA/IG9wdGlvbnMgOiB7IHNlbmRFdmVudDogdHJ1ZSB9XG4gICAgICApO1xuICAgIH07XG4gICAgdGhpcy5fYXBpTGlzdFsnc2V0T2JzZXJ2ZXJGcmFtZVJhdGUnXSA9IChvcHRpb25zPzoge1xuICAgICAgZm9yUGFnZVJlY3Q/OiBudW1iZXI7XG4gICAgICBmb3JFeHBvc3VyZUNoZWNrPzogbnVtYmVyO1xuICAgIH0pOiB2b2lkID0+IHtcbiAgICAgIHRoaXMuX2V4cG9zdXJlTWFuYWdlci5zZXRPYnNlcnZlckZyYW1lUmF0ZShcbiAgICAgICAgb3B0aW9ucyA/IG9wdGlvbnMgOiB7IGZvclBhZ2VSZWN0OiAyMCwgZm9yRXhwb3N1cmVDaGVjazogMjAgfVxuICAgICAgKTtcbiAgICB9O1xuICB9O1xuXG4gIHJlcG9ydEVycm9yKGVycm9yOiBFcnJvcikge1xuICAgIHJldHVybiB0aGlzLmx5bngucmVwb3J0RXJyb3IoZXJyb3IpO1xuICB9XG5cbiAgaGFuZGxlRXJyb3IoXG4gICAgZXJyb3I6IEJhc2VFcnJvcixcbiAgICBvcmlnaW5FcnJvcj86IEVycm9yLFxuICAgIGVycm9yTGV2ZWw/OiBMeW54RXJyb3JMZXZlbFxuICApIHtcbiAgICByZXBvcnRFcnJvcihlcnJvciwgdGhpcy5uYXRpdmVBcHAsIHtcbiAgICAgIG9yaWdpbkVycm9yLFxuICAgICAgZ2V0U291cmNlTWFwUmVsZWFzZTogdGhpcy5nZXRTb3VyY2VNYXBSZWxlYXNlLFxuICAgICAgZXJyb3JMZXZlbDogZXJyb3JMZXZlbCxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZVVzZXJFcnJvcihcbiAgICBlcnJvcj86IEVycm9yLFxuICAgIG91dGVyQ2F1c2U/OiB1bmtub3duLFxuICAgIGVycm9yTGV2ZWw/OiBMeW54RXJyb3JMZXZlbCxcbiAgICBwcmVmaXg/OiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgbGV0IHsgbWVzc2FnZSwgbmFtZSwgc3RhY2ssIGNhdXNlIH0gPSBlcnJvciB8fCB7fTtcbiAgICBpZiAoIW1lc3NhZ2UpIHtcbiAgICAgIC8vIElmIHRoZXJlIGlzIG5vIGVycm9yIG1lc3NhZ2UgaW4gZXJyb3IsIG1lYW5zIHRoYXQgaXQgaXMgbm90IGFuIGVycm9yLWxpa2Ugb2JqZWN0LlxuICAgICAgLy8gV2UgY29uc3RydWN0IGEgbmV3IEVycm9yIHVzaW5nIEpTT04uc3RyaW5naWZ5XG4gICAgICAoeyBtZXNzYWdlLCBuYW1lLCBzdGFjayB9ID0gbmV3IEVycm9yKEpTT04uc3RyaW5naWZ5KGVycm9yKSkpO1xuICAgIH1cbiAgICBjYXVzZSA9IGNhdXNlID8/IG91dGVyQ2F1c2U7XG4gICAgY29uc3QgdXNlckVycm9yID0gbmV3IFVzZXJSdW50aW1lRXJyb3IoXG4gICAgICBwcmVmaXggPyBgJHtwcmVmaXh9ICR7bmFtZX06ICR7bWVzc2FnZX1gIDogYCR7bmFtZX06ICR7bWVzc2FnZX1gLFxuICAgICAgc3RhY2tcbiAgICApO1xuICAgIHVzZXJFcnJvci5jYXVzZSA9IGNhdXNlO1xuICAgIHRoaXMuaGFuZGxlRXJyb3IodXNlckVycm9yLCBlcnJvciwgZXJyb3JMZXZlbCk7XG4gIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqL1xuICBoYW5kbGVJbnRlcm5hbEVycm9yKGVycm9yPzogRXJyb3IsIGNhdXNlPzogdW5rbm93bik6IHZvaWQge1xuICAgIGxldCB7IG1lc3NhZ2UsIG5hbWUsIHN0YWNrIH0gPSBlcnJvciB8fCB7fTtcbiAgICBpZiAoIW1lc3NhZ2UpIHtcbiAgICAgIC8vIElmIHRoZXJlIGlzIG5vIGVycm9yIG1lc3NhZ2UgaW4gZXJyb3IsIG1lYW5zIHRoYXQgaXQgaXMgbm90IGFuIGVycm9yLWxpa2Ugb2JqZWN0LlxuICAgICAgLy8gV2UgY29uc3RydWN0IGEgbmV3IEVycm9yIHVzaW5nIEpTT04uc3RyaW5naWZ5XG4gICAgICAoeyBtZXNzYWdlLCBuYW1lLCBzdGFjayB9ID0gbmV3IEVycm9yKEpTT04uc3RyaW5naWZ5KGVycm9yKSkpO1xuICAgIH1cbiAgICBjb25zdCBpbnRlcm5hbEVycm9yID0gbmV3IEludGVybmFsUnVudGltZUVycm9yKFxuICAgICAgYCR7bmFtZX06ICR7bWVzc2FnZX1gLFxuICAgICAgc3RhY2tcbiAgICApO1xuICAgIGludGVybmFsRXJyb3IuY2F1c2UgPSBjYXVzZTtcbiAgICB0aGlzLmhhbmRsZUVycm9yKGludGVybmFsRXJyb3IsIGVycm9yKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBHZXQgYSBleHRlcm5hbCBlbnYgd2l0aCBib29sZWFuIHZhbHVlLlxuICAgKiBUaGUgc2FtZSBhcyBgYmFzZTo6THlueEVudjo6R2V0SW5zdGFuY2UoKS5HZXRCb29sRW52YFxuICAgKlxuICAgKiBAcGFyYW0ge0VudktleX0ga2V5IFRoZSB7QGxpbmsgRW52S2V5fSwgc2hvdWxkIGJlIHBsYWNlZCBpbiBgbHlueF9lbnYuaGBcbiAgICovXG4gIGdldEJvb2xFbnYoa2V5OiBFbnZLZXkpOiBib29sZWFuIHtcbiAgICBjb25zdCBlbnYgPSB0aGlzLm5hdGl2ZUFwcC5nZXRFbnYoa2V5KTtcbiAgICByZXR1cm4gZW52Py50b0xvd2VyQ2FzZSgpID09PSAndHJ1ZSc7XG4gIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqIEBzdGF0aWNcbiAgICogVGhlIEx5bnhHcm91cCBsZXZlbCBjYWNoZSBmb3IgcmVxdWlyZU1vZHVsZSAsIHtAbGluayByZWdpc3Rlck1vZHVsZX1cbiAgICovXG4gIHN0YXRpYyBfJGZhY3RvcnlDYWNoZTogUmVjb3JkPFxuICAgIHN0cmluZyxcbiAgICA8VD4oaW5qZWN0ZWQ6IHsgdHQ6IEJhc2VBcHAgfSkgPT4gVFxuICA+ID0ge307XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKiBAc3RhdGljXG4gICAqIFRoZSBMeW54R3JvdXAgbGV2ZWwgY2FjaGUgZm9yIGxvYWRTY3JpcHRcbiAgICovXG4gIHN0YXRpYyBfJGxvYWRTY3JpcHRDYWNoZTogUmVjb3JkPHN0cmluZywgQnVuZGxlSW5pdFJldHVybk9iaiB8IEZ1bmN0aW9uPiA9IHt9O1xuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICogRXhlY3V0ZSB0aGUgbG9hZGVkIEpTIG1vZHVsZSAsICBDYWxsZWQgYnkge0BsaW5rIHJlcXVpcmVNb2R1bGV9ICYge0BsaW5rIHJlcXVpcmVNb2R1bGVBc3luY31cbiAgICogQHRocm93cyB7VXNlclJ1bnRpbWVFcnJvcn0gd2hlbiBsb2FkaW5nIG9yIGV2YWx1YXRpbmcgZmFpbGVkXG4gICAqIEB0aHJvd3Mge0Vycm9yfSB3aGVuIGV4ZWN1dGluZyBmYWlsZWRcbiAgICovXG4gIHByaXZhdGUgXyRleGVjdXRlSW5pdDxUPihcbiAgICBleHBvcnRzOiBSZXR1cm5UeXBlPE5hdGl2ZUFwcFsnbG9hZFNjcmlwdCddPixcbiAgICB7XG4gICAgICBwYXRoLFxuICAgICAgZW50cnlOYW1lLFxuICAgICAgc2hvdWxkQ2FjaGVGYWN0b3J5ID0gdHJ1ZSxcbiAgICAgIGNhY2hlS2V5LFxuICAgIH06IHtcbiAgICAgIHBhdGg6IHN0cmluZztcbiAgICAgIGVudHJ5TmFtZT86IHN0cmluZztcbiAgICAgIHNob3VsZENhY2hlRmFjdG9yeT86IGJvb2xlYW47XG4gICAgICBjYWNoZUtleT86IHN0cmluZztcbiAgICB9XG4gICk6IFQge1xuICAgIGxldCBmYWN0b3J5OiA8VD4oaW5qZWN0ZWQ6IHsgdHQ6IEJhc2VBcHAgfSkgPT4gVDtcbiAgICBpZiAoZXhwb3J0cyAmJiBleHBvcnRzLmluaXQpIHtcbiAgICAgIC8vIGFwcC1zZXJ2aWNlLmpzIGFuZCBjb21tb24tY2h1bmsuanMgd2l0aCBuZXcgZm9ybWF0IHdpbGwgaGF2ZSBpbml0IGZ1bmN0aW9uXG4gICAgICBmYWN0b3J5ID0gZXhwb3J0cy5pbml0LmJpbmQoZXhwb3J0cyk7XG4gICAgfSBlbHNlIGlmIChuYXRpdmVHbG9iYWwuaW5pdEJ1bmRsZSkge1xuICAgICAgLy8gY29tbW9uLWNodW5rLmpzIHdpdGggb2xkIGZvcm1hdCB3aWxsIHNldCBnbG9iYWwuaW5pdEJ1bmRsZSBkdXJpbmcgbG9hZFNjcmlwdFxuICAgICAgZmFjdG9yeSA9IG5hdGl2ZUdsb2JhbC5pbml0QnVuZGxlLmJpbmQobmF0aXZlR2xvYmFsLmluaXRCdW5kbGUpO1xuICAgICAgZGVsZXRlIG5hdGl2ZUdsb2JhbC5pbml0QnVuZGxlOyAvLyBzaG91bGQgZGVsZXRlIGluaXRCdW5kbGUgYWZ0ZXIgdXNlZFxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBubyBmYWN0b3J5IGZ1bmN0aW9uIGZvdW5kLCBwcm9iYWJseSBsb2FkU2NyaXB0IGZhaWxlZC5cbiAgICAgIC8vIFRPRE8od2FuZ3Fpbmd5dSk6IGRvIG5vdCB0aHJvdyB0aGlzIHdoZW4gYG5hdGl2ZUFwcC5sb2FkU2NyaXB0YCBzdXBwb3J0IGV4Y2VwdGlvbnNcbiAgICAgIHRocm93IG5ldyBVc2VyUnVudGltZUVycm9yKFxuICAgICAgICBgbG9hZCBmYWlsZWQuIHBhdGg6JHtwYXRofSxlbnRyeU5hbWU6JHtlbnRyeU5hbWV9YFxuICAgICAgKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIHRoaXMubHlueC5wZXJmb3JtYW5jZS5wcm9maWxlU3RhcnQoVHJhY2VFdmVudERlZi5FWEVDVVRFX0xPQURFRF9TQ1JJUFQsIHtcbiAgICAgICAgYXJnczogeyBwYXRoIH0sXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IHJldCA9IGZhY3Rvcnk8VD4oeyB0dDogdGhpcyB9KTtcblxuICAgICAgLy8gSGVyZSBtZWFucyB0aGF0IG5vIGVycm9yIG9jY3VycmVkIHdoZW4gZXhlY3V0aW5nLlxuICAgICAgLy8gT25seSB0aGVuIHdlIGNhY2hlIHRoZSBmYWN0b3J5LlxuICAgICAgaWYgKHNob3VsZENhY2hlRmFjdG9yeSkge1xuICAgICAgICBCYXNlQXBwLl8kZmFjdG9yeUNhY2hlW3BhdGhdID0gZmFjdG9yeTtcbiAgICAgIH1cbiAgICAgIGFkZExvYWRTY3JpcHRDYWNoZShjYWNoZUtleSwgZXhwb3J0cyk7XG5cbiAgICAgIHJldHVybiByZXQ7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHRoaXMubHlueC5wZXJmb3JtYW5jZS5wcm9maWxlRW5kKCk7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKiBVc2VkIHRvIGxvYWQgdGhlIGpzb24gbW9kdWxlLiBDYWxsZWQgYnkge0BsaW5rIHJlcXVpcmVNb2R1bGV9ICYge0BsaW5rIHJlcXVpcmVNb2R1bGVBc3luY31cbiAgICogQHBhcmFtIGNvbnRlbnRcbiAgICogQHBhcmFtIHBhdGhcbiAgICogQHByaXZhdGVcbiAgICovXG4gIHByaXZhdGUgXyRleGVjdXRlSlNPTjxUPihcbiAgICBjb250ZW50OiBSZXR1cm5UeXBlPE5hdGl2ZUFwcFsncmVhZFNjcmlwdCddPixcbiAgICB7IHBhdGggfTogeyBwYXRoOiBzdHJpbmc7IGVudHJ5TmFtZT86IHN0cmluZyB9XG4gICk6IFQge1xuICAgIGNvbnN0IHJldCA9IEpTT04ucGFyc2UoY29udGVudCk7XG4gICAgY29uc3QgaW5pdCA9ICgpID0+IHJldDtcbiAgICBCYXNlQXBwLl8kZmFjdG9yeUNhY2hlW3BhdGhdID0gaW5pdDtcbiAgICByZXR1cm4gcmV0O1xuICB9XG5cbiAgcmVxdWlyZU1vZHVsZTxUPihcbiAgICBwYXRoOiBzdHJpbmcsXG4gICAgZW50cnlOYW1lPzogc3RyaW5nLFxuICAgIG9wdGlvbnM/OiB7IHRpbWVvdXQ6IG51bWJlciB9XG4gICk6IFQge1xuICAgIGNvbnN0IGluaXQgPSBCYXNlQXBwLl8kZmFjdG9yeUNhY2hlW3BhdGhdO1xuICAgIGlmICh0aGlzLnNob3VsZFVzZU1vZHVsZUNhY2hlKCkgJiYgaW5pdCkge1xuICAgICAgLy8gY2FjaGUgaGl0XG4gICAgICByZXR1cm4gdGhpcy5fJGV4ZWN1dGVJbml0PFQ+KHsgaW5pdCB9LCB7IHBhdGgsIGVudHJ5TmFtZSB9KTtcbiAgICB9XG5cbiAgICAvLyBjYWNoZSBtaXNzXG4gICAgaWYgKHBhdGguc3BsaXQoJz8nKVswXS5lbmRzV2l0aCgnLmpzb24nKSkge1xuICAgICAgY29uc3QgY29udGVudCA9IHRoaXMubmF0aXZlQXBwLnJlYWRTY3JpcHQocGF0aCwge1xuICAgICAgICBkeW5hbWljQ29tcG9uZW50RW50cnk6IGVudHJ5TmFtZSA/PyBERUZBVUxUX0VOVFJZLFxuICAgICAgICAuLi5vcHRpb25zLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gdGhpcy5fJGV4ZWN1dGVKU09OKGNvbnRlbnQsIHsgcGF0aCwgZW50cnlOYW1lIH0pO1xuICAgIH1cbiAgICBjb25zdCBjYWNoZUtleSA9IHRoaXMuZ2V0TG9hZFNjcmlwdENhY2hlS2V5KFxuICAgICAgcGF0aCxcbiAgICAgIGVudHJ5TmFtZSxcbiAgICAgIHRoaXMucGFyYW1zLnNyY05hbWVcbiAgICApO1xuICAgIGNvbnN0IGNhY2hlID0gdHJ5R2V0TG9hZFNjcmlwdENhY2hlKGNhY2hlS2V5KTtcbiAgICBpZiAoY2FjaGUpIHtcbiAgICAgIC8vIGNhY2hlIGhpdFxuICAgICAgcmV0dXJuIHRoaXMuXyRleGVjdXRlSW5pdDxUPihjYWNoZSBhcyBCdW5kbGVJbml0UmV0dXJuT2JqLCB7XG4gICAgICAgIHBhdGgsXG4gICAgICAgIGVudHJ5TmFtZSxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBleHBvcnRzID0gdGhpcy5uYXRpdmVBcHAubG9hZFNjcmlwdChwYXRoLCBlbnRyeU5hbWUsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIHRoaXMuXyRleGVjdXRlSW5pdDxUPihleHBvcnRzLCB7IHBhdGgsIGVudHJ5TmFtZSwgY2FjaGVLZXkgfSk7XG4gICAgfVxuICB9XG5cbiAgcmVxdWlyZU1vZHVsZUFzeW5jPFQ+KFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBjYWxsYmFjazogKGVycm9yPzogRXJyb3IsIGV4cG9ydHM/OiBUKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGluaXQgPSBCYXNlQXBwLl8kZmFjdG9yeUNhY2hlW3BhdGhdO1xuICAgIGlmICh0aGlzLnNob3VsZFVzZU1vZHVsZUNhY2hlKCkgJiYgaW5pdCkge1xuICAgICAgLy8gY2FjaGUgaGl0XG4gICAgICBjYWxsYmFjayhudWxsLCB0aGlzLl8kZXhlY3V0ZUluaXQ8VD4oeyBpbml0IH0sIHsgcGF0aCB9KSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIGNhY2hlIG1pc3NcbiAgICBpZiAocGF0aC5zcGxpdCgnPycpWzBdLmVuZHNXaXRoKCcuanNvbicpKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjb250ZW50ID0gdGhpcy5uYXRpdmVBcHAucmVhZFNjcmlwdChwYXRoKTtcbiAgICAgICAgY29uc3QgcmV0ID0gdGhpcy5fJGV4ZWN1dGVKU09OPFQ+KGNvbnRlbnQsIHsgcGF0aCB9KTtcbiAgICAgICAgY2FsbGJhY2sobnVsbCwgcmV0KTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY2FsbGJhY2soZSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gZ2V0IGNhY2hlIGZpcnN0XG4gICAgY29uc3QgY2FjaGVLZXkgPSB0aGlzLmdldExvYWRTY3JpcHRDYWNoZUtleShcbiAgICAgIHBhdGgsXG4gICAgICB1bmRlZmluZWQsXG4gICAgICB0aGlzLnBhcmFtcy5zcmNOYW1lXG4gICAgKTtcbiAgICBjb25zdCBjYWNoZSA9IHRyeUdldExvYWRTY3JpcHRDYWNoZShjYWNoZUtleSk7XG4gICAgaWYgKGNhY2hlKSB7XG4gICAgICAvLyBjYWNoZSBoaXRcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBjYWxsYmFjayhcbiAgICAgICAgICBudWxsLFxuICAgICAgICAgIHRoaXMuXyRleGVjdXRlSW5pdChjYWNoZSBhcyBCdW5kbGVJbml0UmV0dXJuT2JqLCB7IHBhdGggfSlcbiAgICAgICAgKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY2FsbGJhY2soZSk7XG4gICAgICB9XG4gICAgfVxuICAgIC8vIENyZWF0ZSBhbiBlcnJvciBoZXJlIHRvIG1ha2Ugc3VyZSB0aGUgc3RhY2sgY29udGFpbnNcbiAgICAvLyBseW54LnJlcXVpcmVNb2R1bGVBc3luYyBhbmQgaXQncyBjYWxsZXIuXG4gICAgY29uc3QgZXJyb3IgPSBuZXcgRXJyb3IoKTtcbiAgICB0aGlzLm5hdGl2ZUFwcC5sb2FkU2NyaXB0QXN5bmMocGF0aCwgKG1lc3NhZ2UsIGV4cG9ydHMpOiB2b2lkID0+IHtcbiAgICAgIGlmIChtZXNzYWdlKSB7XG4gICAgICAgIGVycm9yLm1lc3NhZ2UgPSBtZXNzYWdlO1xuICAgICAgICAvLyBPbmx5IG92ZXJyaWRlIGVycm9yLm1lc3NhZ2Ugc28gdGhhdCB3ZSBjb3VsZCBwcml2aWRlIHN0YWNrIHdpdGhcbiAgICAgICAgLy8gbHlueC5yZXF1aXJlTW9kdWxlQXN5bmMgYW5kIGl0J3MgY2FsbGVyLlxuICAgICAgICByZXR1cm4gY2FsbGJhY2soZXJyb3IpO1xuICAgICAgfVxuXG4gICAgICB0cnkge1xuICAgICAgICByZXR1cm4gY2FsbGJhY2sobnVsbCwgdGhpcy5fJGV4ZWN1dGVJbml0KGV4cG9ydHMsIHsgcGF0aCwgY2FjaGVLZXkgfSkpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICByZXR1cm4gY2FsbGJhY2soZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICByZXF1aXJlKHBhdGg6IHN0cmluZywgcGFyYW1zPzogcmVxdWlyZVBhcmFtT2JqKSB7XG4gICAgY29uc3QgdGhhdCA9IHRoaXM7XG4gICAgaWYgKHR5cGVvZiBwYXRoICE9PSAnc3RyaW5nJykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdyZXF1aXJlIGFyZ3MgbXVzdCBiZSBhIHN0cmluZycpO1xuICAgIH1cbiAgICBjb25zdCBlbnRyeU5hbWUgPVxuICAgICAgcGFyYW1zICYmIHBhcmFtcy5keW5hbWljQ29tcG9uZW50RW50cnlcbiAgICAgICAgPyBwYXJhbXMuZHluYW1pY0NvbXBvbmVudEVudHJ5XG4gICAgICAgIDogREVGQVVMVF9FTlRSWTtcbiAgICBpZiAoIXRoYXQubW9kdWxlc1tlbnRyeU5hbWVdKSB7XG4gICAgICB0aGF0Lm1vZHVsZXNbZW50cnlOYW1lXSA9IHt9O1xuICAgIH1cbiAgICBsZXQgbW9kdWxlID0gdGhhdC5tb2R1bGVzW2VudHJ5TmFtZV1bcGF0aF07XG4gICAgaWYgKCFtb2R1bGUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tdW51c2VkLXZhcnNcbiAgICAgICAgY29uc3QgdHQgPSB0aGF0O1xuICAgICAgICBjb25zdCBqc0NvbnRlbnQgPSB0aGF0Ll9uYXRpdmVBcHAucmVhZFNjcmlwdChwYXRoLCB7XG4gICAgICAgICAgZHluYW1pY0NvbXBvbmVudEVudHJ5OiBlbnRyeU5hbWUsXG4gICAgICAgIH0pO1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tZXZhbFxuICAgICAgICBldmFsKGpzQ29udGVudCk7XG4gICAgICAgIG1vZHVsZSA9IHRoYXQubW9kdWxlc1tlbnRyeU5hbWVdW3BhdGhdO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICB0aGlzLmhhbmRsZUVycm9yKFxuICAgICAgICAgIG5ldyBVc2VyUnVudGltZUVycm9yKFxuICAgICAgICAgICAgYGV2YWwgdXNlcjogJHt0aGF0Ll9uYXRpdmVBcHAuaWR9IGVycm9yOiAke2UubWVzc2FnZX1gLFxuICAgICAgICAgICAgZS5zdGFja1xuICAgICAgICAgICksXG4gICAgICAgICAgZVxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBpZiAoIXRoYXQubW9kdWxlc1tlbnRyeU5hbWVdW3BhdGhdKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgICBgbW9kdWxlICR7cGF0aH0gaW4gJHtlbnRyeU5hbWV9IGlzIG5vdCBkZWZpbmVkIGluIGNhcmQ6ICR7dGhhdC5fbmF0aXZlQXBwLmlkfWBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIW1vZHVsZS5oYXNSdW4pIHtcbiAgICAgIGNvbnN0IHsgZmFjdG9yeSB9ID0gbW9kdWxlO1xuICAgICAgY29uc3QgX21vZHVsZSA9IHtcbiAgICAgICAgZXhwb3J0czoge30sXG4gICAgICB9O1xuICAgICAgbGV0IHJlcztcblxuICAgICAgbW9kdWxlLmhhc1J1biA9IHRydWU7XG4gICAgICBtb2R1bGUuZXhwb3J0cyA9IF9tb2R1bGUuZXhwb3J0cztcbiAgICAgIGlmICh0eXBlb2YgZmFjdG9yeSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBjb25zdCBpblJlcXVpcmVDb3B5ID0gaW5SZXF1aXJlLmNhbGwodGhhdCwgcGF0aCk7XG4gICAgICAgIGNvbnN0IHR0ID0gdGhhdDtcbiAgICAgICAgcmVzID0gZmFjdG9yeShcbiAgICAgICAgICBpblJlcXVpcmVDb3B5LFxuICAgICAgICAgIF9tb2R1bGUsXG4gICAgICAgICAgX21vZHVsZS5leHBvcnRzLFxuICAgICAgICAgIHRoYXQuQ2FyZC5iaW5kKHR0KSxcbiAgICAgICAgICB0aGF0LnNldFRpbWVvdXQsXG4gICAgICAgICAgdGhhdC5zZXRJbnRlcnZhbCxcbiAgICAgICAgICB0aGF0LmNsZWFySW50ZXJ2YWwsXG4gICAgICAgICAgdGhhdC5jbGVhclRpbWVvdXQsXG4gICAgICAgICAgdGhhdC5OYXRpdmVNb2R1bGVzLFxuICAgICAgICAgIHRoYXQuX2FwaUxpc3QsXG4gICAgICAgICAgdGhhdC5zaGFyZWRDb25zb2xlLFxuICAgICAgICAgIHRoYXQuQ29tcG9uZW50LmJpbmQodHQpLFxuICAgICAgICAgIHBhcmFtcz8uUmVhY3RMeW54LFxuICAgICAgICAgIHRoYXQubmF0aXZlQXBwSWQsXG4gICAgICAgICAgdGhhdC5CZWhhdmlvci5iaW5kKHR0KSxcbiAgICAgICAgICBMeW54SlNCSSxcbiAgICAgICAgICB0aGF0Lmx5bngsXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyB3aW5kb3dcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGRvY3VtZW50XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBmcmFtZXNcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHNlbGZcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGxvY2F0aW9uXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBuYXZpZ2F0b3JcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGxvY2FsU3RvcmFnZVxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gaGlzdG9yeVxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gQ2FjaGVzXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBzY3JlZW5cbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGFsZXJ0XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBjb25maXJtXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBwcm9tcHRcbiAgICAgICAgICB0aGF0Lmx5bnguZmV0Y2gsIC8vIGZldGNoXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBYTUxIdHRwUmVxdWVzdFxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gV2ViU29ja2V0XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyB3ZWJraXRcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIFJlcG9ydGVyXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBwcmludFxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gZ2xvYmFsXG4gICAgICAgICAgdGhhdC5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUsXG4gICAgICAgICAgdGhhdC5jYW5jZWxBbmltYXRpb25GcmFtZVxuICAgICAgICApO1xuICAgICAgICBtb2R1bGUuZXhwb3J0cyA9IF9tb2R1bGUuZXhwb3J0cyB8fCByZXM7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiAgfVxuXG4gIGRlZmluZShwYXRoOiBzdHJpbmcsIGZhY3Rvcnk6IEFNREZhY3RvcnksIGVudHJ5TmFtZT86IHN0cmluZykge1xuICAgIGVudHJ5TmFtZSA9IGVudHJ5TmFtZSA/IGVudHJ5TmFtZSA6IERFRkFVTFRfRU5UUlk7XG4gICAgaWYgKCF0aGlzLm1vZHVsZXNbZW50cnlOYW1lXSkge1xuICAgICAgdGhpcy5tb2R1bGVzW2VudHJ5TmFtZV0gPSB7fTtcbiAgICB9XG4gICAgdGhpcy5tb2R1bGVzW2VudHJ5TmFtZV1bcGF0aF0gPSB7XG4gICAgICBoYXNSdW46IGZhbHNlLFxuICAgICAgZmFjdG9yeTogZmFjdG9yeS5iaW5kKHRoaXMpLFxuICAgIH07XG4gIH1cblxuICBsb2FkU2NyaXB0PFQ+KFxuICAgIHVybDogc3RyaW5nLFxuICAgIG9wdGlvbnM/OiB7IGJ1bmRsZU5hbWU/OiBzdHJpbmc7IHVzZU1vZHVsZVdyYXBwZXI/OiBib29sZWFuIH1cbiAgKTogVCB7XG4gICAgY29uc3QgeyBidW5kbGVOYW1lID0gREVGQVVMVF9FTlRSWSwgdXNlTW9kdWxlV3JhcHBlciA9IGZhbHNlIH0gPVxuICAgICAgb3B0aW9ucyB8fCB7fTtcbiAgICBjb25zdCBjYWNoZUtleSA9IHRoaXMuZ2V0TG9hZFNjcmlwdENhY2hlS2V5KFxuICAgICAgdXJsLFxuICAgICAgYnVuZGxlTmFtZSxcbiAgICAgIHRoaXMucGFyYW1zLnNyY05hbWUsXG4gICAgICB0cnVlXG4gICAgKTtcbiAgICBsZXQgZXhwb3J0czogQnVuZGxlSW5pdFJldHVybk9iaiB8IG9iamVjdCA9IHRyeUdldExvYWRTY3JpcHRDYWNoZShjYWNoZUtleSk7XG4gICAgaWYgKCF0aGlzLnNob3VsZFVzZU1vZHVsZUNhY2hlKCkgfHwgIWV4cG9ydHMpIHtcbiAgICAgIGxldCBtYXliZUV4cG9ydHMgPSB0aGlzLmx5bnguZ2V0TmF0aXZlTHlueCgpLmxvYWRTY3JpcHQodXJsLCBvcHRpb25zKTtcbiAgICAgIGlmIChtYXliZUV4cG9ydHMgJiYgdHlwZW9mIChtYXliZUV4cG9ydHMgYXMgYW55KS5pbml0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGV4cG9ydHMgPSBtYXliZUV4cG9ydHMgYXMgQnVuZGxlSW5pdFJldHVybk9iajtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIHVzZU1vZHVsZVdyYXBwZXIgJiZcbiAgICAgICAgbWF5YmVFeHBvcnRzICYmXG4gICAgICAgIHR5cGVvZiBtYXliZUV4cG9ydHMgPT09ICdmdW5jdGlvbidcbiAgICAgICkge1xuICAgICAgICBleHBvcnRzID0gbWF5YmVFeHBvcnRzO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIG1heWJlRXhwb3J0cyBhcyBUO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh1c2VNb2R1bGVXcmFwcGVyKSB7XG4gICAgICBjb25zdCBtb2R1bGUgPSB7IGV4cG9ydHM6IHt9IH07XG4gICAgICBsZXQgdGhhdCA9IHRoaXM7XG4gICAgICBjb25zdCBpblJlcXVpcmVDb3B5ID0gaW5SZXF1aXJlLmNhbGwodGhhdCwgdXJsKTtcbiAgICAgIGNvbnN0IGFyZ3MgPSBbXG4gICAgICAgIGluUmVxdWlyZUNvcHksXG4gICAgICAgIG1vZHVsZSxcbiAgICAgICAgbW9kdWxlLmV4cG9ydHMsXG4gICAgICAgIHRoYXQuc2V0VGltZW91dCxcbiAgICAgICAgdGhhdC5zZXRJbnRlcnZhbCxcbiAgICAgICAgdGhhdC5jbGVhckludGVydmFsLFxuICAgICAgICB0aGF0LmNsZWFyVGltZW91dCxcbiAgICAgICAgdGhhdC5OYXRpdmVNb2R1bGVzLFxuICAgICAgICB0aGF0LnNoYXJlZENvbnNvbGUsXG4gICAgICAgIHRoYXQubmF0aXZlQXBwSWQsXG4gICAgICAgIEx5bnhKU0JJLFxuICAgICAgICB0aGF0Lmx5bngsXG4gICAgICAgIHRoYXQucmVxdWVzdEFuaW1hdGlvbkZyYW1lLFxuICAgICAgICB0aGF0LmNhbmNlbEFuaW1hdGlvbkZyYW1lLFxuICAgICAgICB0aGF0Lmx5bnguZmV0Y2gsXG4gICAgICBdO1xuICAgICAgKGV4cG9ydHMgYXMgRnVuY3Rpb24pLmFwcGx5KG1vZHVsZS5leHBvcnRzLCBhcmdzKTtcbiAgICAgIGFkZExvYWRTY3JpcHRDYWNoZShjYWNoZUtleSwgZXhwb3J0cyBhcyBGdW5jdGlvbik7XG4gICAgICByZXR1cm4gbW9kdWxlLmV4cG9ydHMgYXMgVDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIHRoaXMuXyRleGVjdXRlSW5pdDxUPihleHBvcnRzIGFzIEJ1bmRsZUluaXRSZXR1cm5PYmosIHtcbiAgICAgICAgcGF0aDogdXJsLFxuICAgICAgICBlbnRyeU5hbWU6IG9wdGlvbnM/LmJ1bmRsZU5hbWUsXG4gICAgICAgIHNob3VsZENhY2hlRmFjdG9yeTogZmFsc2UsXG4gICAgICAgIGNhY2hlS2V5OiBjYWNoZUtleSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBDYWxsIEJ5IE5hdGl2ZSBqc19hcHBcbiAgICogQGludGVybmFsXG4gICAqIEBwYXJhbSBtb2R1bGVcbiAgICogQHBhcmFtIG1ldGhvZFxuICAgKiBAcGFyYW0gYXJnc1xuICAgKi9cbiAgY2FsbEZ1bmN0aW9uKG1vZHVsZTogc3RyaW5nLCBtZXRob2Q6IHN0cmluZywgYXJncz86IHVua25vd25bXSk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBtb2R1bGVNZXRob2RzID0gdGhpcy5nZXRKU01vZHVsZShtb2R1bGUpO1xuICAgICAgaWYgKHR5cGVvZiBtb2R1bGVNZXRob2RzW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgbW9kdWxlTWV0aG9kc1ttZXRob2RdLmFwcGx5KG1vZHVsZU1ldGhvZHMsIGFyZ3MpO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHRoaXMuaGFuZGxlVXNlckVycm9yKGUsIHsgYnk6IGAke21vZHVsZX0uJHttZXRob2R9YCB9KTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogQ2FsbCBCeSBOYXRpdmUganNfYXBwXG4gICAqIEBpbnRlcm5hbFxuICAgKiBAcGFyYW0ge25ldmVyfSBfIFVzZWQgZm9yIGJhY2t3YXJkIGNvbXBhdGlibGl0eSwgRE8gTk9UIFVTRS5cbiAgICogQHBhcmFtIHtFcnJvcn0gZXJyb3IgdGhlIEVycm9yIG9iamVjdCBlbWl0IGJ5IG5hdGl2ZS5cbiAgICovXG4gIG9uQXBwRXJyb3IoXzogbmV2ZXIsIGVycm9yOiBFcnJvcik6IHZvaWQge1xuICAgIHRoaXMuaGFuZGxlSW50ZXJuYWxFcnJvcihlcnJvcik7XG4gIH1cblxuICBzYXZlRHluYW1pY0NvbXBvbmVudEV4cG9ydHMoY29tcG9uZW50VXJsLCBtb2R1bGVFeHBvcnRzKSB7XG4gICAgdGhpcy5keW5hbWljQ29tcG9uZW50RXhwb3J0c1tjb21wb25lbnRVcmxdID0gbW9kdWxlRXhwb3J0cztcbiAgfVxuXG4gIGdldER5bmFtaWNDb21wb25lbnRFeHBvcnRzKGNvbXBvbmVudFVybCkge1xuICAgIHJldHVybiB0aGlzLmR5bmFtaWNDb21wb25lbnRFeHBvcnRzW2NvbXBvbmVudFVybF07XG4gIH1cblxuICBDb21wb25lbnQoLi4uYXJnczogdW5rbm93bltdKTogdm9pZCB7fVxuXG4gIENhcmQoLi4uYXJnczogdW5rbm93bltdKTogdm9pZCB7fVxuXG4gIEJlaGF2aW9yPyguLi5hcmdzOiB1bmtub3duW10pOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqIEBwYXJhbSBzZXRUaW1lb3V0XG4gICAqL1xuICB3cmFwUmVwb3J0KHNldFRpbWVvdXQ6IEZ1bmN0aW9uLCBkZXNjOiBzdHJpbmcpIHtcbiAgICBjb25zdCB0aGF0ID0gdGhpcztcblxuICAgIGZ1bmN0aW9uIHdyYXBSZXBvcnQoZm46IEZ1bmN0aW9uKSB7XG4gICAgICByZXR1cm4gZnVuY3Rpb24gd3JhcFJlcG9ydElubmVyKC4uLmFyZ3M6IGFueVtdKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgcmV0dXJuIGZuLmFwcGx5KHRoaXMsIGFyZ3MpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgdGhhdC5oYW5kbGVVc2VyRXJyb3IoZSwgeyBieTogZGVzYyB9KTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICB9XG5cbiAgICByZXR1cm4gZnVuY3Rpb24gV3JhcFRpbWVvdXQoZm46IEZ1bmN0aW9uLCAuLi5hcmdzOiBhbnlbXSkge1xuICAgICAgcmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5jYWxsKHNldFRpbWVvdXQsIHVuZGVmaW5lZCwgW1xuICAgICAgICB3cmFwUmVwb3J0KGZuKSxcbiAgICAgICAgLi4uYXJncyxcbiAgICAgIF0pO1xuICAgIH07XG4gIH1cblxuICBzZXR1cFByb21pc2UoXG4gICAgc2V0VGltZW91dDogTHlueFNldFRpbWVvdXQsXG4gICAgY2xlYXJUaW1lb3V0OiBMeW54Q2xlYXJUaW1lb3V0LFxuICAgIGx5bng6IE5hdGl2ZUx5bnhQcm94eVxuICApIHtcbiAgICBjb25zdCBlbmFibGVQcm9taXNlTWVtb3J5Rml4ID1cbiAgICAgIHRoaXMucGFyYW1zLnBhZ2VDb25maWdTdWJzZXQ/LmVuYWJsZVByb21pc2VNZW1vcnlGaXggPz8gdHJ1ZTtcbiAgICBjb25zdCBuYXRpdmVBcHBJZCA9IHRoaXMubmF0aXZlQXBwSWQ7XG4gICAgY29uc3Qgb25VbmhhbmRsZWQgPSBlbmFibGVQcm9taXNlTWVtb3J5Rml4XG4gICAgICA/IChpZCwgcmVhc29uOiBFcnJvcikgPT4ge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBpZiAocmVhc29uKSB7XG4gICAgICAgICAgICAgIGlmICghcmVhc29uLnN0YWNrKSB7XG4gICAgICAgICAgICAgICAgcmVhc29uID0gbmV3IEVycm9yKEpTT04uc3RyaW5naWZ5KHJlYXNvbikpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHJlYXNvbi5uYW1lID0gJ3VuaGFuZGxlZCByZWplY3Rpb24nO1xuXG4gICAgICAgICAgICAgIGNvbnN0IGFwcCA9IG5hdGl2ZUdsb2JhbC5tdWx0aUFwcHNbbmF0aXZlQXBwSWRdIGFzXG4gICAgICAgICAgICAgICAgfCBCYXNlQXBwXG4gICAgICAgICAgICAgICAgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgICAgIGlmIChhcHApIHtcbiAgICAgICAgICAgICAgICBhcHAuaGFuZGxlVXNlckVycm9yKHJlYXNvbik7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIC8vIGp1c3QgaWdub3JlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICA6IChpZCwgcmVhc29uOiBFcnJvcikgPT4ge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBpZiAocmVhc29uKSB7XG4gICAgICAgICAgICAgIGlmICghcmVhc29uLnN0YWNrKSB7XG4gICAgICAgICAgICAgICAgcmVhc29uID0gbmV3IEVycm9yKEpTT04uc3RyaW5naWZ5KHJlYXNvbikpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHJlYXNvbi5uYW1lID0gJ3VuaGFuZGxlZCByZWplY3Rpb24nO1xuICAgICAgICAgICAgICB0aGlzLmhhbmRsZVVzZXJFcnJvcihyZWFzb24pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8ganVzdCBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICBjb25zdCBQcm9taXNlQ29uc3RydWN0b3IgPSBnZXRQcm9taXNlTWF5YmVQb2x5ZmlsbChcbiAgICAgIHNldFRpbWVvdXQsXG4gICAgICBvblVuaGFuZGxlZCxcbiAgICAgIGNsZWFyVGltZW91dCxcbiAgICAgIGx5bngucXVldWVNaWNyb3Rhc2ssXG4gICAgICB0aGlzLl9wYXJhbXM/LnBhZ2VDb25maWdTdWJzZXQ/LmVuYWJsZU1pY3JvdGFza1Byb21pc2VQb2x5ZmlsbCA/PyBmYWxzZVxuICAgICk7XG4gICAgdGhpcy5yZXNvbHZlZFByb21pc2UgPSBQcm9taXNlQ29uc3RydWN0b3IucmVzb2x2ZSgpO1xuICAgIHJldHVybiBQcm9taXNlQ29uc3RydWN0b3I7XG4gIH1cblxuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUgPSAoY2FsbGJhY2s6ICgpID0+IHZvaWQpID0+XG4gICAgdGhpcy5fbmF0aXZlQXBwLnJlcXVlc3RBbmltYXRpb25GcmFtZShjYWxsYmFjayk7XG5cbiAgY2FuY2VsQW5pbWF0aW9uRnJhbWUgPSAoYW5pbWF0aW9uSWQ6IG51bWJlcikgPT5cbiAgICB0aGlzLl9uYXRpdmVBcHAuY2FuY2VsQW5pbWF0aW9uRnJhbWUoYW5pbWF0aW9uSWQpO1xuXG4gIHByb3RlY3RlZCBhZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgY29udGV4dFByb3h5VHlwZTogQ29udGV4dFByb3h5VHlwZSxcbiAgICB0eXBlOiBzdHJpbmcsXG4gICAgbGlzdGVuZXI6IChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB2b2lkXG4gICkge1xuICAgIHRoaXMuY29udGV4dFByb3h5VHlwZVRvTWV0aG9kW2NvbnRleHRQcm94eVR5cGVdKCkuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgIHR5cGUsXG4gICAgICBsaXN0ZW5lclxuICAgICk7XG4gICAgdGhpcy5yZW1vdmVJbnRlcm5hbEV2ZW50TGlzdGVuZXJzQ2FsbGJhY2tzLnB1c2goKCkgPT4ge1xuICAgICAgdGhpcy5jb250ZXh0UHJveHlUeXBlVG9NZXRob2RbY29udGV4dFByb3h5VHlwZV0oKS5yZW1vdmVFdmVudExpc3RlbmVyKFxuICAgICAgICB0eXBlLFxuICAgICAgICBsaXN0ZW5lclxuICAgICAgKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByb3RlY3RlZCBhZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXJzKCkge1xuICAgIGlmICghdGhpcy5jb250ZXh0UHJveHlUeXBlVG9NZXRob2QpIHtcbiAgICAgIHRoaXMuY29udGV4dFByb3h5VHlwZVRvTWV0aG9kID0ge1xuICAgICAgICBbQ29udGV4dFByb3h5VHlwZS5Db3JlQ29udGV4dF06ICgpID0+IHRoaXMubHlueC5nZXRDb3JlQ29udGV4dCgpLFxuICAgICAgICBbQ29udGV4dFByb3h5VHlwZS5EZXZUb29sXTogKCkgPT4gdGhpcy5seW54LmdldERldnRvb2woKSxcbiAgICAgICAgW0NvbnRleHRQcm94eVR5cGUuSlNDb250ZXh0XTogKCkgPT4gdGhpcy5seW54LmdldEpTQ29udGV4dCgpLFxuICAgICAgICBbQ29udGV4dFByb3h5VHlwZS5VSUNvbnRleHRdOiAoKSA9PiB0aGlzLmx5bnguZ2V0VUlDb250ZXh0KCksXG4gICAgICAgIFtDb250ZXh0UHJveHlUeXBlLk5hdGl2ZV06ICgpID0+IHRoaXMubHlueC5nZXROYXRpdmUoKSxcbiAgICAgICAgW0NvbnRleHRQcm94eVR5cGUuRW5naW5lXTogKCkgPT4gdGhpcy5seW54LmdldEVuZ2luZSgpLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICAgIENvbnRleHRQcm94eVR5cGUuQ29yZUNvbnRleHQsXG4gICAgICBNZXNzYWdlRXZlbnRUeXBlLk9OX05BVElWRV9BUFBfUkVBRFksXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMub25OYXRpdmVBcHBSZWFkeSgpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgICBDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0LFxuICAgICAgTWVzc2FnZUV2ZW50VHlwZS5OT1RJRllfR0xPQkFMX1BST1BTX1VQREFURUQsXG4gICAgICAoZXZlbnQ6IE1lc3NhZ2VFdmVudCkgPT4ge1xuICAgICAgICB0aGlzLnVwZGF0ZUdsb2JhbFByb3BzKGV2ZW50LmRhdGEpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgICBDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0LFxuICAgICAgTWVzc2FnZUV2ZW50VHlwZS5PTl9MSUZFQ1lDTEVfRVZFTlQsXG4gICAgICAoZXZlbnQ6IE1lc3NhZ2VFdmVudCkgPT4ge1xuICAgICAgICB0aGlzLk9uTGlmZWN5Y2xlRXZlbnQoZXZlbnQuZGF0YSk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICAgIENvbnRleHRQcm94eVR5cGUuQ29yZUNvbnRleHQsXG4gICAgICBNZXNzYWdlRXZlbnRUeXBlLk9OX0FQUF9GSVJTVF9TQ1JFRU4sXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMub25BcHBGaXJzdFNjcmVlbigpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgICBDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0LFxuICAgICAgTWVzc2FnZUV2ZW50VHlwZS5PTl9EWU5BTUlDX0pTX1NPVVJDRV9QUkVQQVJFRCxcbiAgICAgIChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICAgIG5hdGl2ZUdsb2JhbC5sb2FkRHluYW1pY0NvbXBvbmVudCh0aGlzLCBldmVudC5kYXRhKTtcbiAgICAgIH1cbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJuYWxFdmVudExpc3RlbmVyKFxuICAgICAgQ29udGV4dFByb3h5VHlwZS5Db3JlQ29udGV4dCxcbiAgICAgIE1lc3NhZ2VFdmVudFR5cGUuT05fQVBQX0VOVEVSX0ZPUkVHUk9VTkQsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMub25BcHBFbnRlckZvcmVncm91bmQoKTtcbiAgICAgIH1cbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJuYWxFdmVudExpc3RlbmVyKFxuICAgICAgQ29udGV4dFByb3h5VHlwZS5Db3JlQ29udGV4dCxcbiAgICAgIE1lc3NhZ2VFdmVudFR5cGUuT05fQVBQX0VOVEVSX0JBQ0tHUk9VTkQsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMub25BcHBFbnRlckJhY2tncm91bmQoKTtcbiAgICAgIH1cbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBfX3JlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnMgPSAoKSA9PiB7XG4gICAgdGhpcy5yZW1vdmVJbnRlcm5hbEV2ZW50TGlzdGVuZXJzQ2FsbGJhY2tzLmZvckVhY2goKGYpID0+IHtcbiAgICAgIGYoKTtcbiAgICB9KTtcbiAgfTtcblxuICBwcml2YXRlIGdldExvYWRTY3JpcHRDYWNoZUtleShcbiAgICBwYXRoOiBzdHJpbmcsXG4gICAgZW50cnlOYW1lPzogc3RyaW5nLFxuICAgIHRlbXBsYXRlVXJsPzogc3RyaW5nLFxuICAgIGlnbm9yZUNvbmZpZzogYm9vbGVhbiA9IGZhbHNlXG4gICk6IHN0cmluZyB8IHVuZGVmaW5lZCB7XG4gICAgaWYgKFxuICAgICAgIXRlbXBsYXRlVXJsIHx8XG4gICAgICAhdGhpcy5zaG91bGRVc2VNb2R1bGVDYWNoZSgpIHx8XG4gICAgICAoIXRoaXMucGFyYW1zPy5wYWdlQ29uZmlnU3Vic2V0Py5lbmFibGVSZXVzZUxvYWRTY3JpcHRFeHBvcnRzICYmXG4gICAgICAgICFpZ25vcmVDb25maWcpXG4gICAgKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBsZXQgY2FjaGVLZXkgPSAoZW50cnlOYW1lID8gZW50cnlOYW1lIDogREVGQVVMVF9FTlRSWSkgKyBwYXRoO1xuICAgIGlmIChcbiAgICAgIHBhdGggPT09IEFQUF9TRVJWSUNFX05BTUUgfHxcbiAgICAgIHBhdGguc3RhcnRzV2l0aCgnLycpIHx8XG4gICAgICBwYXRoLnN0YXJ0c1dpdGgoJ2x5bnhfYXNzZXRzJylcbiAgICApIHtcbiAgICAgIGNhY2hlS2V5ID0gdGVtcGxhdGVVcmwgKyBjYWNoZUtleTtcbiAgICB9XG4gICAgcmV0dXJuIGNhY2hlS2V5O1xuICB9XG5cbiAgcHJpdmF0ZSBzaG91bGRVc2VNb2R1bGVDYWNoZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gTk9ERV9FTlYgIT09ICdkZXZlbG9wbWVudCcgJiYgIXRoaXMuaXNNb2R1bGVDYWNoZURpc2FibGVkKCk7XG4gIH1cblxuICBwcml2YXRlIGlzTW9kdWxlQ2FjaGVEaXNhYmxlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdHlwZW9mIF9fbHlueERpc2FibGVNb2R1bGVDYWNoZSAhPT0gJ3VuZGVmaW5lZCcgJiZcbiAgICAgIF9fbHlueERpc2FibGVNb2R1bGVDYWNoZSA9PT0gdHJ1ZVxuICAgICk7XG4gIH1cblxuICAvKipcbiAgICogIG92ZXJyaWRlIGJ5IHN1YmNsYXNzXG4gICAqIEBwYXJhbSBuZXdEYXRhXG4gICAqL1xuICB1cGRhdGVHbG9iYWxQcm9wcyhuZXdEYXRhOiBvYmplY3QpOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqICBvdmVycmlkZSBieSBzdWJjbGFzc1xuICAgKiBAcGFyYW0gbmV3RGF0YVxuICAgKi9cbiAgT25MaWZlY3ljbGVFdmVudChcbiAgICBhcmdzOiBbXG4gICAgICBzdHJpbmcsXG4gICAgICBMaWZlRXZlbnQgfCBMaWZlRXZlbnRbXSxcbiAgICAgIHtcbiAgICAgICAgcHJvcHM/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgICAgICAgaW5pdERhdGE/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgICAgICAgZGF0YXNldD86IFJlY29yZDxzdHJpbmcsIHN0cmluZz47XG4gICAgICAgIGlkPzogc3RyaW5nO1xuICAgICAgICBjbGFzc05hbWU/OiBzdHJpbmc7XG4gICAgICAgIHBhcmVudElkPzogc3RyaW5nO1xuICAgICAgICBwYXRoPzogc3RyaW5nO1xuICAgICAgICBlbnRyeU5hbWU/OiBzdHJpbmc7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiBhZGRpdGlvbmFsIGFyZ3VtZW50cyBsaWtlIGZvcmNlRmx1c2ggZm9yIFNTUiBjYW4gYmUgcHV0IGhlcmVcbiAgICAgICAgICovXG4gICAgICAgIFtrZXk6IHN0cmluZ106IHVua25vd247XG4gICAgICB9XG4gICAgXVxuICApOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqICBvdmVycmlkZSBieSBzdWJjbGFzc1xuICAgKiBAcGFyYW0gbmV3RGF0YVxuICAgKi9cbiAgb25OYXRpdmVBcHBSZWFkeSgpOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqICBvdmVycmlkZSBieSBzdWJjbGFzc1xuICAgKiBAcGFyYW0gbmV3RGF0YVxuICAgKi9cbiAgb25BcHBGaXJzdFNjcmVlbigpOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqICBvdmVycmlkZSBieSBzdWJjbGFzc1xuICAgKiBAcGFyYW0gbmV3RGF0YVxuICAgKi9cbiAgb25BcHBFbnRlckJhY2tncm91bmQoKTogdm9pZCB7fVxuXG4gIC8qKlxuICAgKiAgb3ZlcnJpZGUgYnkgc3ViY2xhc3NcbiAgICogQHBhcmFtIG5ld0RhdGFcbiAgICovXG4gIG9uQXBwRW50ZXJGb3JlZ3JvdW5kKCk6IHZvaWQge31cblxuICBhYnN0cmFjdCBjcmVhdGVMeW54KFxuICAgIG5hdGl2ZUx5bng6IE5hdGl2ZUx5bnhQcm94eSxcbiAgICBwcm9taXNlQ3RvcjogUHJvbWlzZUNvbnN0cnVjdG9yXG4gICk6IEx5bnhJbXBsO1xufVxuXG5mdW5jdGlvbiBwYXRoUHJvY2VzcyhwYXRoOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBtYXRjaCA9IHBhdGgubWF0Y2goLyguKilcXC8oW14vXSspPyQvKTtcbiAgcmV0dXJuIG1hdGNoPy5bMV0gPyBtYXRjaFsxXSA6ICcuLyc7XG59XG5cbmZ1bmN0aW9uIGluUmVxdWlyZShwYXRoOiBzdHJpbmcpOiBGdW5jdGlvbiB7XG4gIGNvbnN0IHRoYXQgPSB0aGlzO1xuICBjb25zdCBwd2QgPSBwYXRoUHJvY2VzcyhwYXRoKTtcblxuICByZXR1cm4gZnVuY3Rpb24gKHBhdGgpIHtcbiAgICBjb25zdCB0ID0gW107XG4gICAgY29uc3QgciA9IGAke3B3ZH0vJHtwYXRofWAuc3BsaXQoJy8nKTtcbiAgICBjb25zdCBpID0gci5sZW5ndGg7XG5cbiAgICBpZiAodHlwZW9mIHBhdGggIT09ICdzdHJpbmcnKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ3JlcXVpcmUgYXJncyBtdXN0IGJlIGEgc3RyaW5nJyk7XG4gICAgfVxuICAgIGZvciAobGV0IG8gPSAwOyBvIDwgaTsgKytvKSB7XG4gICAgICBjb25zdCBhID0gcltvXTtcbiAgICAgIGlmIChhICE9PSAnJyAmJiBhICE9PSAnLicpIHtcbiAgICAgICAgaWYgKGEgPT09ICcuLicpIHtcbiAgICAgICAgICBpZiAodC5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgICAgICAgYGNhbid0IGZpbmQgbW9kdWxlICR7cGF0aH0gaW4gYXBwOiAke3RoYXQuX25hdGl2ZUFwcC5pZH1gXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0LnBvcCgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG8gKyAxIDwgaSAmJiByW28gKyAxXSA9PT0gJy4uJyA/IG8rKyA6IHQucHVzaChhKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBsZXQgYyA9IHQuam9pbignLycpO1xuICAgIC8qIGVzbGludC1kaXNhYmxlIG5vLXJldHVybi1hc3NpZ24gKi9cbiAgICAvKiBlc2xpbnQtZGlzYWJsZSBuby1zZXF1ZW5jZXMgKi9cbiAgICByZXR1cm4gYy5lbmRzV2l0aCgnLmpzJykgfHwgKGMgKz0gJy5qcycpLCB0aGF0LnJlcXVpcmUoYyk7XG4gIH07XG59XG5cbmZ1bmN0aW9uIHRyeUdldExvYWRTY3JpcHRDYWNoZShcbiAgY2FjaGVLZXk6IHN0cmluZyB8IHVuZGVmaW5lZFxuKTogQnVuZGxlSW5pdFJldHVybk9iaiB8IHVuZGVmaW5lZCB8IEZ1bmN0aW9uIHtcbiAgaWYgKCFjYWNoZUtleSkge1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH1cbiAgcmV0dXJuIEJhc2VBcHAuXyRsb2FkU2NyaXB0Q2FjaGVbY2FjaGVLZXldO1xufVxuXG5mdW5jdGlvbiBhZGRMb2FkU2NyaXB0Q2FjaGUoXG4gIGNhY2hlS2V5OiBzdHJpbmcgfCB1bmRlZmluZWQsXG4gIGV4cG9ydHM6IEJ1bmRsZUluaXRSZXR1cm5PYmogfCB1bmRlZmluZWQgfCBGdW5jdGlvblxuKSB7XG4gIGlmICghY2FjaGVLZXkgfHwgIWV4cG9ydHMpIHtcbiAgICByZXR1cm47XG4gIH1cbiAgQmFzZUFwcC5fJGxvYWRTY3JpcHRDYWNoZVtjYWNoZUtleV0gPSBleHBvcnRzO1xufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEJhc2VBcHAgfSBmcm9tICcuLi9hcHAnO1xuaW1wb3J0IHsgTHlueCwgTmF0aXZlTHlueFByb3h5IH0gZnJvbSAnLi4vbHlueCc7XG5pbXBvcnQgeyBDYWNoZWRGdW5jdGlvblByb3h5IH0gZnJvbSAnLi4vdXRpbCc7XG5cbmV4cG9ydCBjbGFzcyBSZWFjdEFwcCBleHRlbmRzIEJhc2VBcHAge1xuICBjcmVhdGVMeW54KFxuICAgIG5hdGl2ZUx5bng6IE5hdGl2ZUx5bnhQcm94eSxcbiAgICBwcm9taXNlQ3RvcjogUHJvbWlzZUNvbnN0cnVjdG9yXG4gICk6IEx5bngge1xuICAgIGNvbnN0IGx5bnhfcHJveHkgPSBDYWNoZWRGdW5jdGlvblByb3h5LmNyZWF0ZShuYXRpdmVMeW54KTtcbiAgICByZXR1cm4gbmV3IEx5bngoXG4gICAgICAoKSA9PiB0aGlzLm5hdGl2ZUFwcCxcbiAgICAgICgpID0+IHRoaXMsXG4gICAgICBwcm9taXNlQ3RvcixcbiAgICAgICgpID0+IGx5bnhfcHJveHlcbiAgICApO1xuICB9XG5cbiAgY2FsbEJlZm9yZVB1Ymxpc2hFdmVudChldmVudERhdGE/OiBhbnkpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLl9hb3BNYW5hZ2VyLl9iZWZvcmVQdWJsaXNoRXZlbnQuZ2V0RXZlbnRzU2l6ZShldmVudERhdGEudHlwZSkgIT09IDBcbiAgICApIHtcbiAgICAgIGNvbnN0IGNvcHlEYXRhID0geyAuLi5ldmVudERhdGEgfTtcbiAgICAgIHRyeSB7XG4gICAgICAgIHRoaXMuX2FvcE1hbmFnZXIuX2JlZm9yZVB1Ymxpc2hFdmVudC5lbWl0KGNvcHlEYXRhLnR5cGUsIFtjb3B5RGF0YV0pO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICB0aGlzLmhhbmRsZVVzZXJFcnJvcihlLCB7XG4gICAgICAgICAgYnk6ICdjYWxsQmVmb3JlUHVibGlzaEV2ZW50JyxcbiAgICAgICAgICB0eXBlOiAoY29weURhdGEgYXMgYW55KS50eXBlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBERUZBVUxUX0VOVFJZIH0gZnJvbSAnLi4vY29tbW9uJztcbmltcG9ydCB7IEFwcFByb3h5UGFyYW1zLCBCYXNlQXBwLCBsb2FkQ2FyZFBhcmFtcywgTmF0aXZlQXBwIH0gZnJvbSAnLi4vYXBwJztcbmltcG9ydCB7IEx5bngsIE5hdGl2ZUx5bnhQcm94eSB9IGZyb20gJy4uL2x5bngnO1xuaW1wb3J0IHsgQ2FjaGVkRnVuY3Rpb25Qcm94eSB9IGZyb20gJy4uL3V0aWwnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFuZGFsb25lQXBwIGV4dGVuZHMgQmFzZUFwcCB7XG4gIGNvbnN0cnVjdG9yKG9wdGlvbnM6IEFwcFByb3h5UGFyYW1zPE5hdGl2ZUFwcD4sIHBhcmFtczogbG9hZENhcmRQYXJhbXMpIHtcbiAgICBzdXBlcihvcHRpb25zLCB1bmRlZmluZWQpO1xuICAgIHRyeSB7XG4gICAgICBpZiAocGFyYW1zLnNyY05hbWUpIHtcbiAgICAgICAgZGVsZXRlIHRoaXMubHlueC5yZXF1aXJlTW9kdWxlLmNhY2hlW3BhcmFtcy5zcmNOYW1lXTtcbiAgICAgICAgZGVsZXRlIEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbcGFyYW1zLnNyY05hbWVdO1xuICAgICAgICB0aGlzLmx5bngucmVxdWlyZU1vZHVsZShwYXJhbXMuc3JjTmFtZSwgREVGQVVMVF9FTlRSWSk7XG4gICAgICAgIHRoaXMuZGF0YVR5cGVTZXQuYWRkKCd1bmRlZmluZWQnKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICB0aGlzLmhhbmRsZVVzZXJFcnJvcihlKTtcbiAgICB9XG4gIH1cblxuICBjcmVhdGVMeW54KG5hdGl2ZUx5bng6IE5hdGl2ZUx5bnhQcm94eSwgcHJvbWlzZTogUHJvbWlzZUNvbnN0cnVjdG9yKTogTHlueCB7XG4gICAgY29uc3QgbHlueF9wcm94eSA9IENhY2hlZEZ1bmN0aW9uUHJveHkuY3JlYXRlKG5hdGl2ZUx5bngpO1xuICAgIHJldHVybiBuZXcgTHlueChcbiAgICAgICgpID0+IHRoaXMubmF0aXZlQXBwLFxuICAgICAgKCkgPT4gdGhpcyxcbiAgICAgIHByb21pc2UsXG4gICAgICAoKSA9PiBseW54X3Byb3h5XG4gICAgKTtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbi8vIHN0YXJ0IGpzIGFwcCwgbmF0aXZlIGhhcyBkZWNvZGUganMgY29kZTtcbi8vIHJldHVybiBtZWFucyBsb2FkQ2FyZCBzdWNjZXNzIG9yIGZhaWxlZC5cbmltcG9ydCB7IEJhc2VBcHAsIGxvYWRDYXJkUGFyYW1zLCBOYXRpdmVBcHAgfSBmcm9tICcuL2FwcCc7XG5pbXBvcnQgeyBMeW54LCBOYXRpdmVMeW54UHJveHkgfSBmcm9tICcuL2x5bngnO1xuaW1wb3J0IHsgYWxvZyB9IGZyb20gJy4vY29tbW9uL2xvZyc7XG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4vY29tbW9uL25hdGl2ZUdsb2JhbCc7XG5pbXBvcnQgeyBBUFBfU0VSVklDRV9OQU1FLCBERUZBVUxUX0VOVFJZLCBMeW54RmVhdHVyZSB9IGZyb20gJy4vY29tbW9uJztcbmltcG9ydCB7IFJlYWN0QXBwIH0gZnJvbSAnLi9yZWFjdC9yZWFjdEFwcCc7XG5pbXBvcnQgeyBJbnRlcm5hbFJ1bnRpbWVFcnJvciwgcmVwb3J0RXJyb3IgfSBmcm9tICcuL21vZHVsZXMvcmVwb3J0JztcbmltcG9ydCBTdGFuZGFsb25lQXBwIGZyb20gJy4vc3RhbmRhbG9uZS9TdGFuZGFsb25lQXBwJztcblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWRDYXJkKFxuICBuYXRpdmVBcHA6IE5hdGl2ZUFwcCxcbiAgcGFyYW1zOiBsb2FkQ2FyZFBhcmFtcyxcbiAgbHlueD86IE5hdGl2ZUx5bnhQcm94eVxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IHsgaWQgfSA9IG5hdGl2ZUFwcDtcbiAgY29uc3QgeyBjYXJkVHlwZSB9ID0gcGFyYW1zO1xuICBhbG9nKGBsb2FkIGNhcmQgbmF0aXZlIGFwcCBpZDogJHtpZH1gKTtcbiAgbGV0IGxvYWRTdWNjZXNzOiBib29sZWFuID0gdHJ1ZTtcbiAgbGV0IHR0OiBSZWFjdEFwcCB8IFN0YW5kYWxvbmVBcHA7XG4gIHRyeSB7XG4gICAgaWYgKGNhcmRUeXBlID09ICdzdGFuZGFsb25lJykge1xuICAgICAgdHQgPSBuZXcgU3RhbmRhbG9uZUFwcCh7IG5hdGl2ZUFwcCwgcGFyYW1zLCBseW54IH0sIHBhcmFtcyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHR0ID0gbmV3IFJlYWN0QXBwKFxuICAgICAgICB7XG4gICAgICAgICAgbmF0aXZlQXBwLFxuICAgICAgICAgIHBhcmFtcyxcbiAgICAgICAgICBseW54LFxuICAgICAgICB9LFxuICAgICAgICBuYXRpdmVHbG9iYWw/Lm11bHRpQXBwc1tpZF1cbiAgICAgICk7XG4gICAgfVxuICAgIG5hdGl2ZUdsb2JhbC5jdXJyZW50QXBwSWQgPSBpZDtcbiAgICBuYXRpdmVHbG9iYWwubXVsdGlBcHBzW2lkXSA9IHR0O1xuXG4gICAgaWYgKGNhcmRUeXBlID09PSAnc3RhbmRhbG9uZScpIHtcbiAgICAgIG5hdGl2ZUFwcC5zZXRDYXJkKHR0KTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGFsb2coXG4gICAgICBgbG9hZCBjYXJkIG5hdGl2ZSBhcHAgbG9hZCBhcHAtc2VydmljZS5qcyBwYXJhbXMuYnVuZGxlU3VwcG9ydExvYWRTY3JpcHQgJHtwYXJhbXMuYnVuZGxlU3VwcG9ydExvYWRTY3JpcHR9YFxuICAgICk7XG4gICAgbG9hZFN1Y2Nlc3MgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBkZWxldGUgdHQubHlueC5yZXF1aXJlTW9kdWxlLmNhY2hlW0FQUF9TRVJWSUNFX05BTUVdO1xuICAgICAgZGVsZXRlIEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbQVBQX1NFUlZJQ0VfTkFNRV07XG4gICAgICB0dC5seW54LnJlcXVpcmVNb2R1bGUoQVBQX1NFUlZJQ0VfTkFNRSwgREVGQVVMVF9FTlRSWSk7XG4gICAgICBpZiAodHQubHlueC5fc3dpdGNoZXNbJ2FsbG93VW5kZWZpbmVkSW5OYXRpdmVEYXRhVHlwZVNldCddKSB7XG4gICAgICAgIHR0LmRhdGFUeXBlU2V0LmFkZCgndW5kZWZpbmVkJyk7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgbG9hZFN1Y2Nlc3MgPSBmYWxzZTtcbiAgICAgIHR0LmhhbmRsZVVzZXJFcnJvcihlLCB1bmRlZmluZWQsIHVuZGVmaW5lZCwgJ2xvYWRDYXJkIGZhaWxlZCcpO1xuICAgIH1cbiAgICBuYXRpdmVBcHAuc2V0Q2FyZCh0dCk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBoYW5kbGVMb2FkQ2FyZEVycm9yKG5hdGl2ZUFwcCwgZSk7XG4gICAgbG9hZFN1Y2Nlc3MgPSBmYWxzZTtcbiAgfVxuICByZXR1cm4gbG9hZFN1Y2Nlc3M7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZXN0cm95Q2FyZChpZDogc3RyaW5nKTogdm9pZCB7XG4gIGFsb2coYGRlc3Ryb3kgJHtpZH1gKTtcbiAgY29uc3QgYXBwSW5zdGFuY2UgPSBuYXRpdmVHbG9iYWwubXVsdGlBcHBzW2lkXTtcbiAgYXBwSW5zdGFuY2UuZGVzdHJveSgpO1xuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWR5bmFtaWMtZGVsZXRlXG4gIGRlbGV0ZSBuYXRpdmVHbG9iYWwubXVsdGlBcHBzW2lkXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGxEZXN0cm95TGlmZXRpbWVGdW4oaWQ6IHN0cmluZyk6IHZvaWQge1xuICBhbG9nKGBjYWxsRGVzdHJveUxpZmV0aW1lRnVuICR7aWR9YCk7XG4gIGNvbnN0IGFwcEluc3RhbmNlID0gbmF0aXZlR2xvYmFsLm11bHRpQXBwc1tpZF07XG4gIGFwcEluc3RhbmNlLmNhbGxEZXN0cm95TGlmZXRpbWVGdW4oKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWREeW5hbWljQ29tcG9uZW50PFQ+KHR0OiBCYXNlQXBwLCBjb21wb25lbnRVcmw6IHN0cmluZyk6IFQge1xuICBpZiAodHQubG9hZGVkRHluYW1pY0NvbXBvbmVudHNTZXQuaGFzKGNvbXBvbmVudFVybCkpIHtcbiAgICByZXR1cm4gdHQuZ2V0RHluYW1pY0NvbXBvbmVudEV4cG9ydHMoY29tcG9uZW50VXJsKTtcbiAgfVxuXG4gIGNvbnN0IHByZUVudHJ5ID0gbmF0aXZlR2xvYmFsLmdsb2JEeW5hbWljQ29tcG9uZW50RW50cnk7XG4gIG5hdGl2ZUdsb2JhbC5nbG9iRHluYW1pY0NvbXBvbmVudEVudHJ5ID0gY29tcG9uZW50VXJsO1xuXG4gIHRyeSB7XG4gICAgZGVsZXRlIHR0Lmx5bngucmVxdWlyZU1vZHVsZS5jYWNoZVtBUFBfU0VSVklDRV9OQU1FXTtcbiAgICBkZWxldGUgQmFzZUFwcC5fJGZhY3RvcnlDYWNoZVtBUFBfU0VSVklDRV9OQU1FXTtcbiAgICBjb25zdCByZXQgPSB0dC5seW54LnJlcXVpcmVNb2R1bGU8VD4oQVBQX1NFUlZJQ0VfTkFNRSwgY29tcG9uZW50VXJsKTtcbiAgICB0dC5zYXZlRHluYW1pY0NvbXBvbmVudEV4cG9ydHMoY29tcG9uZW50VXJsLCByZXQpO1xuICAgIHR0LmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0LmFkZChjb21wb25lbnRVcmwpO1xuICAgIHJldHVybiByZXQ7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgdHQuaGFuZGxlVXNlckVycm9yKGVycm9yKTtcbiAgfSBmaW5hbGx5IHtcbiAgICAvLyBIZXJlIHJlc2V0IGdsb2JEeW5hbWljQ29tcG9uZW50RW50cnkgdG8gYXZvaWQgYWZmZWN0IG90aGVyIEx5bnhWaWV3IGluIHRoZSBzYW1lIEx5bnhHcm91cFxuICAgIC8vIGRldGFpbCBzZWU6ICM4NzIwXG4gICAgbmF0aXZlR2xvYmFsLmdsb2JEeW5hbWljQ29tcG9uZW50RW50cnkgPSBwcmVFbnRyeTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaGFuZGxlTG9hZENhcmRFcnJvcihcbiAgbmF0aXZlQXBwOiBOYXRpdmVBcHAsXG4gIGVycm9yPzogRXJyb3IsXG4gIGNhdXNlPzogdW5rbm93blxuKSB7XG4gIGxldCB7IG1lc3NhZ2UsIG5hbWUsIHN0YWNrIH0gPSBlcnJvciB8fCB7fTtcbiAgaWYgKCFtZXNzYWdlKSB7XG4gICAgLy8gSWYgdGhlcmUgaXMgbm8gZXJyb3IgbWVzc2FnZSBpbiBlcnJvciwgbWVhbnMgdGhhdCBpdCBpcyBub3QgYW4gZXJyb3ItbGlrZSBvYmplY3QuXG4gICAgLy8gV2UgY29uc3RydWN0IGEgbmV3IEVycm9yIHVzaW5nIEpTT04uc3RyaW5naWZ5XG4gICAgKHsgbWVzc2FnZSwgbmFtZSwgc3RhY2sgfSA9IG5ldyBFcnJvcihKU09OLnN0cmluZ2lmeShlcnJvcikpKTtcbiAgfVxuICBjb25zdCBpbnRlcm5hbEVycm9yID0gbmV3IEludGVybmFsUnVudGltZUVycm9yKFxuICAgIGBsb2FkQ2FyZCBmYWlsZWQgJHtuYW1lfTogJHttZXNzYWdlfWAsXG4gICAgc3RhY2tcbiAgKTtcbiAgaW50ZXJuYWxFcnJvci5jYXVzZSA9IGNhdXNlO1xuICByZXBvcnRFcnJvcihpbnRlcm5hbEVycm9yLCBuYXRpdmVBcHAsIHtcbiAgICBvcmlnaW5FcnJvcjogZXJyb3IsXG4gICAgZ2V0U291cmNlTWFwUmVsZWFzZTogKHVybDogc3RyaW5nKTogc3RyaW5nID0+IHtcbiAgICAgIGxldCByZXQgPSBuYXRpdmVBcHAuX19HZXRTb3VyY2VNYXBSZWxlYXNlKHVybCk7XG4gICAgICBpZiAoIXJldCkge1xuICAgICAgICByZXR1cm4gbmF0aXZlQXBwLl9fR2V0U291cmNlTWFwUmVsZWFzZShCYXNlQXBwLmtEZWZhdWx0U291cmNlTWFwVVJMKTtcbiAgICAgIH1cbiAgICB9LFxuICB9KTtcbn1cbiIsICIvKipcbiAqIEBzZWU6IGh0dHBzOi8vZGV2ZWxvcGVyLmFwcGxlLmNvbS9kb2N1bWVudGF0aW9uL2phdmFzY3JpcHRjb3JlLzE2NDQ1OTgtanNvYmplY3RtYWtldHlwZWRhcnJheXdpdGhhcnJheWJcbiAqIEBkZXNjcmlwdGlvbjogSmF2YVNjcmlwdCBDb3JlIHByb3ZpZGUgQXJyYXlCdWZmZXIgQVBJIEluIEpTUnVudGltZS4gQnV0IGRpZCBub3QgZXhwb3J0IHNvbWUgYy1hcGkgb24gaU9TOS5cbiAqL1xuXG4vLyBiYXNlNjQgY2hhcmFjdGVyIHNldCwgcGx1cyBwYWRkaW5nIGNoYXJhY3RlciAoPSlcbmNvbnN0IGNoYXJzID1cbiAgJ0FCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXowMTIzNDU2Nzg5Ky8nO1xuLy8gUmVndWxhciBleHByZXNzaW9uIHRvIGNoZWNrIGZvcm1hbCBjb3JyZWN0bmVzcyBvZiBiYXNlNjQgZW5jb2RlZCBzdHJpbmdzXG5jb25zdCBsb29rdXAgPSBuZXcgVWludDhBcnJheSgyNTYpO1xuZm9yIChsZXQgaSA9IDA7IGkgPCBjaGFycy5sZW5ndGg7IGkrKykge1xuICBsb29rdXBbY2hhcnMuY2hhckNvZGVBdChpKV0gPSBpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXJyYXlCdWZmZXJUb0Jhc2U2NChidWZmZXI6IEFycmF5QnVmZmVyKTogc3RyaW5nIHtcbiAgdmFyIGJ5dGVzID0gbmV3IFVpbnQ4QXJyYXkoYnVmZmVyKTtcbiAgdmFyIGk6IG51bWJlcjtcbiAgdmFyIGxlbjogbnVtYmVyID0gYnl0ZXMubGVuZ3RoO1xuICB2YXIgYmFzZTY0ID0gJyc7XG5cbiAgZm9yIChpID0gMDsgaSA8IGxlbjsgaSArPSAzKSB7XG4gICAgYmFzZTY0ICs9IGNoYXJzW2J5dGVzW2ldID4+IDJdO1xuICAgIGJhc2U2NCArPSBjaGFyc1soKGJ5dGVzW2ldICYgMykgPDwgNCkgfCAoYnl0ZXNbaSArIDFdID4+IDQpXTtcbiAgICBiYXNlNjQgKz0gY2hhcnNbKChieXRlc1tpICsgMV0gJiAxNSkgPDwgMikgfCAoYnl0ZXNbaSArIDJdID4+IDYpXTtcbiAgICBiYXNlNjQgKz0gY2hhcnNbYnl0ZXNbaSArIDJdICYgNjNdO1xuICB9XG5cbiAgaWYgKGxlbiAlIDMgPT09IDIpIHtcbiAgICBiYXNlNjQgPSBiYXNlNjQuc3Vic3RyaW5nKDAsIGJhc2U2NC5sZW5ndGggLSAxKSArICc9JztcbiAgfSBlbHNlIGlmIChsZW4gJSAzID09PSAxKSB7XG4gICAgYmFzZTY0ID0gYmFzZTY0LnN1YnN0cmluZygwLCBiYXNlNjQubGVuZ3RoIC0gMikgKyAnPT0nO1xuICB9XG5cbiAgcmV0dXJuIGJhc2U2NDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhc2U2NFRvQXJyYXlCdWZmZXIoYmFzZTY0OiBzdHJpbmcpOiBBcnJheUJ1ZmZlciB7XG4gIGxldCBidWZmZXJMZW5ndGg6IG51bWJlciA9IGJhc2U2NC5sZW5ndGggKiAwLjc1O1xuICBjb25zdCBsZW46IG51bWJlciA9IGJhc2U2NC5sZW5ndGg7XG4gIGxldCBpO1xuICBsZXQgcCA9IDA7XG4gIGxldCBlbmNvZGVkMTtcbiAgbGV0IGVuY29kZWQyO1xuICBsZXQgZW5jb2RlZDM7XG4gIGxldCBlbmNvZGVkNDtcblxuICBpZiAoYmFzZTY0W2Jhc2U2NC5sZW5ndGggLSAxXSA9PT0gJz0nKSB7XG4gICAgYnVmZmVyTGVuZ3RoLS07XG4gICAgaWYgKGJhc2U2NFtiYXNlNjQubGVuZ3RoIC0gMl0gPT09ICc9Jykge1xuICAgICAgYnVmZmVyTGVuZ3RoLS07XG4gICAgfVxuICB9XG5cbiAgbGV0IGFycmF5YnVmZmVyID0gbmV3IEFycmF5QnVmZmVyKGJ1ZmZlckxlbmd0aCk7XG4gIGxldCBieXRlcyA9IG5ldyBVaW50OEFycmF5KGFycmF5YnVmZmVyKTtcblxuICBmb3IgKGkgPSAwOyBpIDwgbGVuOyBpICs9IDQpIHtcbiAgICBlbmNvZGVkMSA9IGxvb2t1cFtiYXNlNjQuY2hhckNvZGVBdChpKV07XG4gICAgZW5jb2RlZDIgPSBsb29rdXBbYmFzZTY0LmNoYXJDb2RlQXQoaSArIDEpXTtcbiAgICBlbmNvZGVkMyA9IGxvb2t1cFtiYXNlNjQuY2hhckNvZGVBdChpICsgMildO1xuICAgIGVuY29kZWQ0ID0gbG9va3VwW2Jhc2U2NC5jaGFyQ29kZUF0KGkgKyAzKV07XG5cbiAgICBieXRlc1twKytdID0gKGVuY29kZWQxIDw8IDIpIHwgKGVuY29kZWQyID4+IDQpO1xuICAgIGJ5dGVzW3ArK10gPSAoKGVuY29kZWQyICYgMTUpIDw8IDQpIHwgKGVuY29kZWQzID4+IDIpO1xuICAgIGJ5dGVzW3ArK10gPSAoKGVuY29kZWQzICYgMykgPDwgNikgfCAoZW5jb2RlZDQgJiA2Myk7XG4gIH1cblxuICByZXR1cm4gYXJyYXlidWZmZXI7XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbmltcG9ydCB7XG4gIGxvYWRDYXJkLFxuICBkZXN0cm95Q2FyZCxcbiAgY2FsbERlc3Ryb3lMaWZldGltZUZ1bixcbiAgbG9hZER5bmFtaWNDb21wb25lbnQsXG59IGZyb20gJy4vYXBwTWFuYWdlcic7XG5pbXBvcnQgeyBhcnJheUJ1ZmZlclRvQmFzZTY0LCBiYXNlNjRUb0FycmF5QnVmZmVyIH0gZnJvbSAnLi9wb2x5ZmlsbCc7XG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4vY29tbW9uL25hdGl2ZUdsb2JhbCc7XG5pbXBvcnQge1xuICBjcmVhdGVFdmVudEVtaXR0ZXIsXG4gIGxlZ2FjeVJlcG9ydEVycm9yLFxuICB3cmFwSW5uZXJGdW5jdGlvbixcbiAgd3JhcFVzZXJGdW5jdGlvbixcbn0gZnJvbSAnLi9tb2R1bGVzJztcbmltcG9ydCB7XG4gIEhlYWRlcnMsXG4gIFVSTCxcbiAgVVJMU2VhcmNoUGFyYW1zUG9seWZpbGwsXG4gIEFib3J0Q29udHJvbGxlcixcbiAgQWJvcnRTaWduYWwsXG4gIFRleHRFbmNvZGVyLFxuICBUZXh0RGVjb2Rlcixcbn0gZnJvbSAnLi9tb2R1bGVzL2ZldGNoJztcblxuZXhwb3J0IHsgbG9hZENhcmQsIGRlc3Ryb3lDYXJkLCBjYWxsRGVzdHJveUxpZmV0aW1lRnVuLCBsb2FkRHluYW1pY0NvbXBvbmVudCB9O1xuXG5uYXRpdmVHbG9iYWwubG9hZENhcmQgPSBsb2FkQ2FyZDtcbm5hdGl2ZUdsb2JhbC5kZXN0cm95Q2FyZCA9IGRlc3Ryb3lDYXJkO1xubmF0aXZlR2xvYmFsLmNhbGxEZXN0cm95TGlmZXRpbWVGdW4gPSBjYWxsRGVzdHJveUxpZmV0aW1lRnVuO1xubmF0aXZlR2xvYmFsLmxvYWREeW5hbWljQ29tcG9uZW50ID0gbG9hZER5bmFtaWNDb21wb25lbnQ7XG4vKipcbiAqIG9ubHkgZm9yIGx5bnggbmF0aXZlIHJ1bnRpbWVcbiAqL1xubmF0aXZlR2xvYmFsLl9fY3JlYXRlRXZlbnRFbWl0dGVyID0gY3JlYXRlRXZlbnRFbWl0dGVyO1xubmF0aXZlR2xvYmFsLl9fbHlueEFycmF5QnVmZmVyVG9CYXNlNjQgPSBhcnJheUJ1ZmZlclRvQmFzZTY0O1xubmF0aXZlR2xvYmFsLl9fbHlueEJhc2U2NFRvQXJyYXlCdWZmZXIgPSBiYXNlNjRUb0FycmF5QnVmZmVyO1xubmF0aXZlR2xvYmFsLkx5bnhTREtDb3JlID0ge1xuICByZXBvcnQ6IGxlZ2FjeVJlcG9ydEVycm9yLFxuICByZXBvcnRJbm5lcjogd3JhcElubmVyRnVuY3Rpb24sXG4gIHJlcG9ydFVzZXI6IHdyYXBVc2VyRnVuY3Rpb24sXG59O1xuXG5uYXRpdmVHbG9iYWwuSGVhZGVycyA9IEhlYWRlcnM7XG5uYXRpdmVHbG9iYWwuQWJvcnRDb250cm9sbGVyID0gQWJvcnRDb250cm9sbGVyO1xubmF0aXZlR2xvYmFsLkFib3J0U2lnbmFsID0gQWJvcnRTaWduYWw7XG5uYXRpdmVHbG9iYWwuVVJMID0gVVJMO1xuVVJMU2VhcmNoUGFyYW1zUG9seWZpbGwobmF0aXZlR2xvYmFsKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsZUFBQUEsU0FBQTtBQUFBLFVBQUksUUFBUSxTQUFVLElBQUk7QUFDeEIsZUFBTyxNQUFNLEdBQUcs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QVc7QUFFdEMsU0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLEtBQUssR0FBRztBQUMzQixpQkFBVyxPQUFPLE9BQU8sV0FBVyxDQUFDLENBQUM7QUFDdEMsaUJBQVcsT0FBTyxPQUFPLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFDMUMsaUJBQVcsT0FBTyxPQUFPLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFDMUMsaUJBQVcsT0FBTyxPQUFPLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFFMUMsWUFBTSxHQUFHLElBQUssWUFBWSxJQUFNLFlBQVk7QUFDNUMsWUFBTSxHQUFHLEtBQU0sV0FBVyxPQUFPLElBQU0sWUFBWTtBQUNuRCxZQUFNLEdBQUcsS0FBTSxXQUFXLE1BQU0sSUFBTSxXQUFXO0FBQUEsSUFDbkQ7QUFFQSxXQUFPO0FBQUEsRUFDVDs7O0FDdkNBLEVBQUFDLHNCQUFhLFdBQVc7QUFDeEIsRUFBQUEsc0JBQWEsY0FBYztBQUMzQixFQUFBQSxzQkFBYSx5QkFBeUI7QUFDdEMsRUFBQUEsc0JBQWEsdUJBQXVCO0FBSXBDLEVBQUFBLHNCQUFhLHVCQUF1QjtBQUNwQyxFQUFBQSxzQkFBYSw0QkFBNEI7QUFDekMsRUFBQUEsc0JBQWEsNEJBQTRCO0FBQ3pDLEVBQUFBLHNCQUFhLGNBQWM7QUFBQSxJQUN6QixRQUFRO0FBQUEsSUFDUixhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUEsRUFDZDtBQUVBLEVBQUFBLHNCQUFhLFVBQVU7QUFDdkIsRUFBQUEsc0JBQWEsa0JBQWtCO0FBQy9CLEVBQUFBLHNCQUFhLGNBQWM7QUFDM0IsRUFBQUEsc0JBQWEsTUFBTTtBQUNuQiwwQkFBd0JBLHFCQUFZOyIsCiAgIm5hbWVzIjogWyJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiaXNPYmplY3QiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiaXNPYmplY3QiLCAiZG9jdW1lbnQiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJpc09iamVjdCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAibW9kdWxlIiwgInBhdGgiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiZ2xvYmFsIiwgImlzT2JqZWN0IiwgIlN5bWJvbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiU3ltYm9sIiwgIm1vZHVsZSIsICJwYXRoIiwgIlN5bWJvbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJ0aGF0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImlzT2JqZWN0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiYWN0aXZlWERvY3VtZW50IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImlzT2JqZWN0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiUmFuZ2VFcnJvciIsICJrZXkiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAibW9kdWxlIiwgImdsb2JhbCIsICJBcnJheUJ1ZmZlciIsICJtb2R1bGUiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJ0aGF0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAidGhhdCIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAidHJpbUVuZCIsICJ0cmltU3RhcnQiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiaXNPYmplY3QiLCAiaXNWaWV3IiwgIlR5cGVkQXJyYXkiLCAibW9kdWxlIiwgImdsb2JhbCIsICJBcnJheUJ1ZmZlciIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAidGhhdCIsICJzZWxmIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgImlzT2JqZWN0IiwgIlJhbmdlRXJyb3IiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAidGhhdCIsICJVaW50OEFycmF5IiwgIm1vZHVsZSIsICJub29wIiwgIlByb21pc2UiLCAic2VsZiIsICJyZXNvbHZlIiwgInJlamVjdCIsICJtb2R1bGUiLCAiUHJvbWlzZSIsICJpIiwgInZhbCIsICJzZWxmIiwgIm1vZHVsZSIsICJQcm9taXNlIiwgInNldFRpbWVvdXQiLCAiaWQiLCAibW9kdWxlIiwgInNldFRpbWVvdXQiLCAiUHJvbWlzZSIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJ1bmRlZmluZWQiLCAic2VsZiIsICJ2YWx1ZSIsICJrZXkiLCAibmV4dCIsICJpbXBvcnRfcnVudGltZSIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJlcnJvciIsICJfYSIsICJwYXJhbXMiLCAiX2EiLCAic2VsZiIsICJfYSIsICJVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbCIsICJfYSIsICJfYiIsICJfYSIsICJQcm9taXNlIiwgInBhdGgiLCAiZW50cnlOYW1lIiwgIm1vZHVsZSIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJwYXJhbXMiLCAiX2IiLCAiZW50cnlOYW1lIiwgIkxpc3RlbmVyS2V5cyIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJzZXRUaW1lb3V0IiwgIm5hdGl2ZUdsb2JhbF9kZWZhdWx0IiwgIm5hdGl2ZUdsb2JhbF9kZWZhdWx0IiwgInBhcmFtcyIsICJtb2R1bGUiLCAiUHJvbWlzZSIsICJfYSIsICJfYiIsICJwYXRoIiwgInNlbGYiLCAiZW50cnlOYW1lIiwgInR0IiwgInRoYXQiLCAic2V0VGltZW91dCIsICJwYXJhbXMiLCAicGFyYW1zIiwgIl9hIiwgInR0IiwgIm5hdGl2ZUdsb2JhbF9kZWZhdWx0IiwgIm5hdGl2ZUdsb2JhbF9kZWZhdWx0Il0KfQo=
