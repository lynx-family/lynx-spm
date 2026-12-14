/** build time: Mon, 14 Dec 2026 09:18:29 GMT, commit: d2e1ad34870e694e823666276824ead235e904bf */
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
    slot: "d2e1ad34870e694e823666276824ead235e904bf",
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
  var Headers2 = class _Headers {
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
    [(_a = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    *keys() {
      for (const [key, value] of this._headers_map) {
        yield key;
      }
    }
    *values() {
      for (const [key, value] of this._headers_map) {
        yield value;
      }
    }
    *entries() {
      for (const entry of this._headers_map) {
        yield entry;
      }
    }
    /**
     * Returns a boolean stating whether a `Headers` object contains a certain header.
     */
    has(name) {
      return this._headers_map.has(name);
    }
    /**
     * Returns a `ByteString` sequence of all the values of a header with a given name.
     */
    get(name) {
      var _a3;
      return (_a3 = this._headers_map.get(name)) != null ? _a3 : null;
    }
    /**
     * Sets a new value for an existing header inside a `Headers` object, or adds the header if it does not already exist.
     */
    set(name, value) {
      this._headers_map.set(name, String(value));
    }
    /**
     * Appends a new value onto an existing header inside a `Headers` object, or adds the header if it does not already exist.
     */
    append(name, value) {
      let resolvedValue = this.has(name) ? "".concat(this.get(name), ", ").concat(
      value) : value;
      this.set(name, resolvedValue);
    }
    /**
     * Deletes a header from the `Headers` object.
     */
    delete(name) {
      if (!this.has(name)) {
        return;
      }
      this._headers_map.delete(name);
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
          this._headers = new Headers2(input.headers);
        }
        this._method = input.method;
        this._signal = input.signal;
        this.setBody(input._arrayBuffer);
      } else {
        this._url = String(input);
      }
      if (options.headers || !this.headers) {
        this._headers = new Headers2(options.headers);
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
  nativeGlobal_default2.Headers = Headers2;
  nativeGlobal_default2.AbortController = AbortController;
  nativeGlobal_default2.AbortSignal = AbortSignal;
  nativeGlobal_default2.URL = URL;
  URLSearchParamsPolyfill(nativeGlobal_default2);
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2dsb2JhbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZmFpbHMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2Rlc2NyaXB0b3JzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtcHJvcGVydHktaXMtZW51bWVyYWJsZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5LWRlc2NyaXB0b3IuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NsYXNzb2YtcmF3LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pbmRleGVkLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaXMtb2JqZWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1wcmltaXRpdmUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2hhcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZG9jdW1lbnQtY3JlYXRlLWVsZW1lbnQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2llOC1kb20tZGVmaW5lLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LW93bi1wcm9wZXJ0eS1kZXNjcmlwdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hbi1vYmplY3QuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2V0LWdsb2JhbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2hhcmVkLXN0b3JlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pbnNwZWN0LXNvdXJjZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvbmF0aXZlLXdlYWstbWFwLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1wdXJlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zaGFyZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3VpZC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc2hhcmVkLWtleS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaGlkZGVuLWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWRlZmluZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvcGF0aC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbnRlZ2VyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1sZW5ndGguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3RvLWFic29sdXRlLWluZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1pbmNsdWRlcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWtleXMtaW50ZXJuYWwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2VudW0tYnVnLWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LW5hbWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LW93bi1wcm9wZXJ0eS1zeW1ib2xzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vd24ta2V5cy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY29weS1jb25zdHJ1Y3Rvci1wcm9wZXJ0aWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1mb3JjZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2V4cG9ydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnN5bWJvbC5kZXNjcmlwdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdXNlLXN5bWJvbC1hcy11aWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbC13cmFwcGVkLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9kZWZpbmUtd2VsbC1rbm93bi1zeW1ib2wuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuYXN5bmMtaXRlcmF0b3IuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wubWF0Y2gtYWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYS1mdW5jdGlvbi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvZnVuY3Rpb24tYmluZC1jb250ZXh0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9mbGF0dGVuLWludG8tYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3RvLW9iamVjdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYXJyYXktc3BlY2llcy1jcmVhdGUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS5mbGF0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuZmxhdC1tYXAuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS5yZXZlcnNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1tZXRob2QtaXMtc3RyaWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuc29ydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWtleXMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydGllcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaHRtbC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvb2JqZWN0LWNyZWF0ZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYWRkLXRvLXVuc2NvcGFibGVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkudW5zY29wYWJsZXMuZmxhdC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LnVuc2NvcGFibGVzLmZsYXQtbWFwLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1idWZmZXItbmF0aXZlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWRlZmluZS1hbGwuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2FuLWluc3RhbmNlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1pbmRleC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaWVlZTc1NC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY29ycmVjdC1wcm90b3R5cGUtZ2V0dGVyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9vYmplY3QtZ2V0LXByb3RvdHlwZS1vZi5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYS1wb3NzaWJsZS1wcm90b3R5cGUuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL29iamVjdC1zZXQtcHJvdG90eXBlLW9mLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1maWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zZXQtdG8tc3RyaW5nLXRhZy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zZXQtc3BlY2llcy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LWJ1ZmZlci5jb25zdHJ1Y3Rvci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3BlY2llcy1jb25zdHJ1Y3Rvci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LWJ1ZmZlci5zbGljZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLmdsb2JhbC10aGlzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuanNvbi5zdHJpbmdpZnkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2l0ZXJhdG9ycy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvaXMtYXJyYXktaXRlcmF0b3ItbWV0aG9kLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90by1zdHJpbmctdGFnLXN1cHBvcnQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NsYXNzb2YuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2dldC1pdGVyYXRvci1tZXRob2QuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2NhbGwtd2l0aC1zYWZlLWl0ZXJhdGlvbi1jbG9zaW5nLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pdGVyYXRlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5vYmplY3QuZnJvbS1lbnRyaWVzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pdGVyYXRvcnMtY29yZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY3JlYXRlLWl0ZXJhdG9yLWNvbnN0cnVjdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9pcy1yZWdleHAuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1mbGFncy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3RyaW5nLW11bHRpYnl0ZS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvYWR2YW5jZS1zdHJpbmctaW5kZXguanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcubWF0Y2gtYWxsLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9yZWdleHAtc3RpY2t5LWhlbHBlcnMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1leGVjLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMucmVnZXhwLmV4ZWMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3JlZ2V4cC1leGVjLWFic3RyYWN0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnJlcGxhY2UuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3doaXRlc3BhY2VzLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9zdHJpbmctdHJpbS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvc3RyaW5nLXRyaW0tZm9yY2VkLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcudHJpbS1lbmQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcudHJpbS1zdGFydC5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvY2hlY2stY29ycmVjdG5lc3Mtb2YtaXRlcmF0aW9uLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcnMtcmVxdWlyZS13cmFwcGVycy5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdG8tcG9zaXRpdmUtaW50ZWdlci5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9pbnRlcm5hbHMvdG8tb2Zmc2V0LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL2ludGVybmFscy9hcnJheS1pdGVyYXRpb24uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL2luaGVyaXQtaWYtcmVxdWlyZWQuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yLmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZmxvYXQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmZsb2F0NjQtYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQ4LWFycmF5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuaW50MTYtYXJyYXkuanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQ4LWFycmF5LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9jb3JlLWpzQDMuNi40L25vZGVfbW9kdWxlcy9jb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDgtY2xhbXBlZC1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQxNi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LnVpbnQzMi1hcnJheS5qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvLnBucG0vY29yZS1qc0AzLjYuNC9ub2RlX21vZHVsZXMvY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmZyb20uanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzLy5wbnBtL2NvcmUtanNAMy42LjQvbm9kZV9tb2R1bGVzL2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5vZi5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL2NvcmUuanMiLCAiLi4vLi4vbHlueC1wcm9taXNlL3NyYy9lczYtZXh0ZW5zaW9ucy5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL3JlamVjdGlvbi10cmFja2luZy5qcyIsICIuLi8uLi9seW54LXByb21pc2Uvc3JjL2luZGV4LmpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy8ucG5wbS9yZWdlbmVyYXRvci1ydW50aW1lQDAuMTMuNy9ub2RlX21vZHVsZXMvcmVnZW5lcmF0b3ItcnVudGltZS9ydW50aW1lLmpzIiwgIi4uLy4uL2x5bngtcG9seWZpbGwvc3JjL2luZGV4LmpzIiwgIi4uL3NyYy9pbmRleC5idWlsZC50cyIsICIuLi8uLi9seW54LXJ1bnRpbWUtc2hhcmVkL3NyYy9uYXRpdmVHbG9iYWwudHMiLCAiLi4vLi4vbHlueC1ydW50aW1lLXNoYXJlZC9zcmMvdXRpbHMudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L2Vycm9ycy50cyIsICIuLi9zcmMvY29tbW9uL2NvbnN0YW50cy50cyIsICIuLi9zcmMvbW9kdWxlcy9zaGFyZWREYXRhL1NoYXJlRGF0YVN1YmplY3QudHMiLCAiLi4vc3JjL2NvbW1vbi9uYXRpdmVHbG9iYWwudHMiLCAiLi4vc3JjL2NvbW1vbi9sb2cudHMiLCAiLi4vc3JjL2NvbW1vbi92ZXJzaW9uLnRzIiwgIi4uL3NyYy9tb2R1bGVzL3JlcG9ydC9yZXBvcnQtZXJyb3IudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L3dyYXBwZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvcmVwb3J0L3JlcG9ydGVyLnRzIiwgIi4uL3NyYy9tb2R1bGVzL2FuaW1hdGlvbi9hbmltYXRpb24udHMiLCAiLi4vc3JjL21vZHVsZXMvYW5pbWF0aW9uL2VmZmVjdC50cyIsICIuLi9zcmMvbW9kdWxlcy9hbmltYXRpb24vYW5pbWF0aW9uVjIudHMiLCAiLi4vc3JjL21vZHVsZXMvZWxlbWVudC9lbGVtZW50LnRzIiwgIi4uL3NyYy9tb2R1bGVzL2VsZW1lbnQvaW5kZXgudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVGV4dERlY29kZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVGV4dEVuY29kZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZXZlbnQvZXZlbnRFbWl0dGVyLnRzIiwgIi4uL3NyYy9tb2R1bGVzL2V2ZW50L2FvcC50cyIsICIuLi9zcmMvbW9kdWxlcy9ldmVudC9pbmRleC50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9SZWFkYWJsZVN0cmVhbS50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9Cb2R5TWl4aW4udHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvSGVhZGVycy50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9BYm9ydENvbnRyb2xsZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvUmVxdWVzdC50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9SZXNwb25zZS50cyIsICIuLi9zcmMvbW9kdWxlcy9mZXRjaC9VUkwuanMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvVXJsU2VhcmNoUGFyYW1zUG9seWZpbGwuanMiLCAiLi4vc3JjL21vZHVsZXMvZmV0Y2gvRXZlbnRTb3VyY2UudHMiLCAiLi4vc3JjL21vZHVsZXMvc2VsZWN0b3JRdWVyeS9TZWxlY3RvclF1ZXJ5LnRzIiwgIi4uL3NyYy9seW54L2x5bngudHMiLCAiLi4vc3JjL21vZHVsZXMvbmF0aXZlTW9kdWxlcy90ZXh0SW5mby50cyIsICIuLi9zcmMvbW9kdWxlcy9uYXRpdmVNb2R1bGVzL2V4cG9zdXJlLnRzIiwgIi4uL3NyYy9tb2R1bGVzL25hdGl2ZU1vZHVsZXMvaW50ZXJzZWN0aW9uT2JzZXJ2ZXIudHMiLCAiLi4vc3JjL21vZHVsZXMvcGVyZm9ybWFuY2UvcGVyZm9ybWFuY2VPYnNlcnZlci50cyIsICIuLi9zcmMvbW9kdWxlcy9wZXJmb3JtYW5jZS9wZXJmb3JtYW5jZS50cyIsICIuLi9zcmMvbW9kdWxlcy9wZXJmb3JtYW5jZS9pbmRleC50cyIsICIuLi9zcmMvY29tbW9uL2pzYmkudHMiLCAiLi4vc3JjL3V0aWwvY2FjaGVkRnVuY3Rpb25Qcm94eS50cyIsICIuLi9zcmMvdXRpbC9zZXR1cC1wcm9taXNlLnRzIiwgIi4uL3NyYy91dGlsL1RyYWNlRXZlbnREZWYudHMiLCAiLi4vc3JjL2FwcC9hcHAudHMiLCAiLi4vc3JjL3JlYWN0L3JlYWN0QXBwLnRzIiwgIi4uL3NyYy9zdGFuZGFsb25lL1N0YW5kYWxvbmVBcHAudHMiLCAiLi4vc3JjL2FwcE1hbmFnZXIudHMiLCAiLi4vc3JjL3BvbHlmaWxsL2FycmF5YnVmZmVyLnRzIiwgIi4uL3NyYy9pbmRleC5jYXJkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ2YXIgY2hlY2sgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGl0ICYmIGl0Lk1hdGggPT0gTWF0aCAmJiBpdDtcbn07XG5cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS96bG9pcm9jay9jb3JlLWpzL2lzc3Vlcy84NiNpc3N1ZWNvbW1lbnQtMTE1NzU5MDI4XG5tb2R1bGUuZXhwb3J0cyA9XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bmRlZlxuICBjaGVjayh0eXBlb2YgZ2xvYmFsVGhpcyA9PSAnb2JqZWN0JyAmJiBnbG9iYWxUaGlzKSB8fFxuICBjaGVjayh0eXBlb2Ygd2luZG93ID09ICdvYmplY3QnICYmIHdpbmRvdykgfHxcbiAgY2hlY2sodHlwZW9mIHNlbGYgPT0gJ29iamVjdCcgJiYgc2VsZikgfHxcbiAgY2hlY2sodHlwZW9mIGdsb2JhbCA9PSAnb2JqZWN0JyAmJiBnbG9iYWwpIHx8XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1uZXctZnVuY1xuICBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuIiwgIm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGV4ZWMpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gISFleGVjKCk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbn07XG4iLCAidmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG5cbi8vIFRoYW5rJ3MgSUU4IGZvciBoaXMgZnVubnkgZGVmaW5lUHJvcGVydHlcbm1vZHVsZS5leHBvcnRzID0gIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgcmV0dXJuIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh7fSwgMSwgeyBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIDc7IH0gfSlbMV0gIT0gNztcbn0pO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZSA9IHt9LnByb3BlcnR5SXNFbnVtZXJhYmxlO1xudmFyIGdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG5cbi8vIE5hc2hvcm4gfiBKREs4IGJ1Z1xudmFyIE5BU0hPUk5fQlVHID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yICYmICFuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZS5jYWxsKHsgMTogMiB9LCAxKTtcblxuLy8gYE9iamVjdC5wcm90b3R5cGUucHJvcGVydHlJc0VudW1lcmFibGVgIG1ldGhvZCBpbXBsZW1lbnRhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eWlzZW51bWVyYWJsZVxuZXhwb3J0cy5mID0gTkFTSE9STl9CVUcgPyBmdW5jdGlvbiBwcm9wZXJ0eUlzRW51bWVyYWJsZShWKSB7XG4gIHZhciBkZXNjcmlwdG9yID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRoaXMsIFYpO1xuICByZXR1cm4gISFkZXNjcmlwdG9yICYmIGRlc2NyaXB0b3IuZW51bWVyYWJsZTtcbn0gOiBuYXRpdmVQcm9wZXJ0eUlzRW51bWVyYWJsZTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChiaXRtYXAsIHZhbHVlKSB7XG4gIHJldHVybiB7XG4gICAgZW51bWVyYWJsZTogIShiaXRtYXAgJiAxKSxcbiAgICBjb25maWd1cmFibGU6ICEoYml0bWFwICYgMiksXG4gICAgd3JpdGFibGU6ICEoYml0bWFwICYgNCksXG4gICAgdmFsdWU6IHZhbHVlXG4gIH07XG59O1xuIiwgInZhciB0b1N0cmluZyA9IHt9LnRvU3RyaW5nO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICByZXR1cm4gdG9TdHJpbmcuY2FsbChpdCkuc2xpY2UoOCwgLTEpO1xufTtcbiIsICJ2YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBjbGFzc29mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NsYXNzb2YtcmF3Jyk7XG5cbnZhciBzcGxpdCA9ICcnLnNwbGl0O1xuXG4vLyBmYWxsYmFjayBmb3Igbm9uLWFycmF5LWxpa2UgRVMzIGFuZCBub24tZW51bWVyYWJsZSBvbGQgVjggc3RyaW5nc1xubW9kdWxlLmV4cG9ydHMgPSBmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vIHRocm93cyBhbiBlcnJvciBpbiByaGlubywgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9tb3ppbGxhL3JoaW5vL2lzc3Vlcy8zNDZcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXByb3RvdHlwZS1idWlsdGluc1xuICByZXR1cm4gIU9iamVjdCgneicpLnByb3BlcnR5SXNFbnVtZXJhYmxlKDApO1xufSkgPyBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGNsYXNzb2YoaXQpID09ICdTdHJpbmcnID8gc3BsaXQuY2FsbChpdCwgJycpIDogT2JqZWN0KGl0KTtcbn0gOiBPYmplY3Q7XG4iLCAiLy8gYFJlcXVpcmVPYmplY3RDb2VyY2libGVgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVxdWlyZW9iamVjdGNvZXJjaWJsZVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgaWYgKGl0ID09IHVuZGVmaW5lZCkgdGhyb3cgVHlwZUVycm9yKFwiQ2FuJ3QgY2FsbCBtZXRob2Qgb24gXCIgKyBpdCk7XG4gIHJldHVybiBpdDtcbn07XG4iLCAiLy8gdG9PYmplY3Qgd2l0aCBmYWxsYmFjayBmb3Igbm9uLWFycmF5LWxpa2UgRVMzIHN0cmluZ3NcbnZhciBJbmRleGVkT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2luZGV4ZWQtb2JqZWN0Jyk7XG52YXIgcmVxdWlyZU9iamVjdENvZXJjaWJsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9yZXF1aXJlLW9iamVjdC1jb2VyY2libGUnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIEluZGV4ZWRPYmplY3QocmVxdWlyZU9iamVjdENvZXJjaWJsZShpdCkpO1xufTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICByZXR1cm4gdHlwZW9mIGl0ID09PSAnb2JqZWN0JyA/IGl0ICE9PSBudWxsIDogdHlwZW9mIGl0ID09PSAnZnVuY3Rpb24nO1xufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbi8vIGBUb1ByaW1pdGl2ZWAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b3ByaW1pdGl2ZVxuLy8gaW5zdGVhZCBvZiB0aGUgRVM2IHNwZWMgdmVyc2lvbiwgd2UgZGlkbid0IGltcGxlbWVudCBAQHRvUHJpbWl0aXZlIGNhc2Vcbi8vIGFuZCB0aGUgc2Vjb25kIGFyZ3VtZW50IC0gZmxhZyAtIHByZWZlcnJlZCB0eXBlIGlzIGEgc3RyaW5nXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpbnB1dCwgUFJFRkVSUkVEX1NUUklORykge1xuICBpZiAoIWlzT2JqZWN0KGlucHV0KSkgcmV0dXJuIGlucHV0O1xuICB2YXIgZm4sIHZhbDtcbiAgaWYgKFBSRUZFUlJFRF9TVFJJTkcgJiYgdHlwZW9mIChmbiA9IGlucHV0LnRvU3RyaW5nKSA9PSAnZnVuY3Rpb24nICYmICFpc09iamVjdCh2YWwgPSBmbi5jYWxsKGlucHV0KSkpIHJldHVybiB2YWw7XG4gIGlmICh0eXBlb2YgKGZuID0gaW5wdXQudmFsdWVPZikgPT0gJ2Z1bmN0aW9uJyAmJiAhaXNPYmplY3QodmFsID0gZm4uY2FsbChpbnB1dCkpKSByZXR1cm4gdmFsO1xuICBpZiAoIVBSRUZFUlJFRF9TVFJJTkcgJiYgdHlwZW9mIChmbiA9IGlucHV0LnRvU3RyaW5nKSA9PSAnZnVuY3Rpb24nICYmICFpc09iamVjdCh2YWwgPSBmbi5jYWxsKGlucHV0KSkpIHJldHVybiB2YWw7XG4gIHRocm93IFR5cGVFcnJvcihcIkNhbid0IGNvbnZlcnQgb2JqZWN0IHRvIHByaW1pdGl2ZSB2YWx1ZVwiKTtcbn07XG4iLCAidmFyIGhhc093blByb3BlcnR5ID0ge30uaGFzT3duUHJvcGVydHk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBrZXkpIHtcbiAgcmV0dXJuIGhhc093blByb3BlcnR5LmNhbGwoaXQsIGtleSk7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbnZhciBkb2N1bWVudCA9IGdsb2JhbC5kb2N1bWVudDtcbi8vIHR5cGVvZiBkb2N1bWVudC5jcmVhdGVFbGVtZW50IGlzICdvYmplY3QnIGluIG9sZCBJRVxudmFyIEVYSVNUUyA9IGlzT2JqZWN0KGRvY3VtZW50KSAmJiBpc09iamVjdChkb2N1bWVudC5jcmVhdGVFbGVtZW50KTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIEVYSVNUUyA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoaXQpIDoge307XG59O1xuIiwgInZhciBERVNDUklQVE9SUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZXNjcmlwdG9ycycpO1xudmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG52YXIgY3JlYXRlRWxlbWVudCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kb2N1bWVudC1jcmVhdGUtZWxlbWVudCcpO1xuXG4vLyBUaGFuaydzIElFOCBmb3IgaGlzIGZ1bm55IGRlZmluZVByb3BlcnR5XG5tb2R1bGUuZXhwb3J0cyA9ICFERVNDUklQVE9SUyAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gT2JqZWN0LmRlZmluZVByb3BlcnR5KGNyZWF0ZUVsZW1lbnQoJ2RpdicpLCAnYScsIHtcbiAgICBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIDc7IH1cbiAgfSkuYSAhPSA3O1xufSk7XG4iLCAidmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG52YXIgcHJvcGVydHlJc0VudW1lcmFibGVNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXByb3BlcnR5LWlzLWVudW1lcmFibGUnKTtcbnZhciBjcmVhdGVQcm9wZXJ0eURlc2NyaXB0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5LWRlc2NyaXB0b3InKTtcbnZhciB0b0luZGV4ZWRPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW5kZXhlZC1vYmplY3QnKTtcbnZhciB0b1ByaW1pdGl2ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wcmltaXRpdmUnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgSUU4X0RPTV9ERUZJTkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaWU4LWRvbS1kZWZpbmUnKTtcblxudmFyIG5hdGl2ZUdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG5cbi8vIGBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLW9iamVjdC5nZXRvd25wcm9wZXJ0eWRlc2NyaXB0b3JcbmV4cG9ydHMuZiA9IERFU0NSSVBUT1JTID8gbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIDogZnVuY3Rpb24gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKE8sIFApIHtcbiAgTyA9IHRvSW5kZXhlZE9iamVjdChPKTtcbiAgUCA9IHRvUHJpbWl0aXZlKFAsIHRydWUpO1xuICBpZiAoSUU4X0RPTV9ERUZJTkUpIHRyeSB7XG4gICAgcmV0dXJuIG5hdGl2ZUdldE93blByb3BlcnR5RGVzY3JpcHRvcihPLCBQKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHsgLyogZW1wdHkgKi8gfVxuICBpZiAoaGFzKE8sIFApKSByZXR1cm4gY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yKCFwcm9wZXJ0eUlzRW51bWVyYWJsZU1vZHVsZS5mLmNhbGwoTywgUCksIE9bUF0pO1xufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIGlmICghaXNPYmplY3QoaXQpKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKFN0cmluZyhpdCkgKyAnIGlzIG5vdCBhbiBvYmplY3QnKTtcbiAgfSByZXR1cm4gaXQ7XG59O1xuIiwgInZhciBERVNDUklQVE9SUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZXNjcmlwdG9ycycpO1xudmFyIElFOF9ET01fREVGSU5FID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2llOC1kb20tZGVmaW5lJyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgdG9QcmltaXRpdmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tcHJpbWl0aXZlJyk7XG5cbnZhciBuYXRpdmVEZWZpbmVQcm9wZXJ0eSA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eTtcblxuLy8gYE9iamVjdC5kZWZpbmVQcm9wZXJ0eWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1vYmplY3QuZGVmaW5lcHJvcGVydHlcbmV4cG9ydHMuZiA9IERFU0NSSVBUT1JTID8gbmF0aXZlRGVmaW5lUHJvcGVydHkgOiBmdW5jdGlvbiBkZWZpbmVQcm9wZXJ0eShPLCBQLCBBdHRyaWJ1dGVzKSB7XG4gIGFuT2JqZWN0KE8pO1xuICBQID0gdG9QcmltaXRpdmUoUCwgdHJ1ZSk7XG4gIGFuT2JqZWN0KEF0dHJpYnV0ZXMpO1xuICBpZiAoSUU4X0RPTV9ERUZJTkUpIHRyeSB7XG4gICAgcmV0dXJuIG5hdGl2ZURlZmluZVByb3BlcnR5KE8sIFAsIEF0dHJpYnV0ZXMpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gIGlmICgnZ2V0JyBpbiBBdHRyaWJ1dGVzIHx8ICdzZXQnIGluIEF0dHJpYnV0ZXMpIHRocm93IFR5cGVFcnJvcignQWNjZXNzb3JzIG5vdCBzdXBwb3J0ZWQnKTtcbiAgaWYgKCd2YWx1ZScgaW4gQXR0cmlidXRlcykgT1tQXSA9IEF0dHJpYnV0ZXMudmFsdWU7XG4gIHJldHVybiBPO1xufTtcbiIsICJ2YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1wcm9wZXJ0eS1kZXNjcmlwdG9yJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gREVTQ1JJUFRPUlMgPyBmdW5jdGlvbiAob2JqZWN0LCBrZXksIHZhbHVlKSB7XG4gIHJldHVybiBkZWZpbmVQcm9wZXJ0eU1vZHVsZS5mKG9iamVjdCwga2V5LCBjcmVhdGVQcm9wZXJ0eURlc2NyaXB0b3IoMSwgdmFsdWUpKTtcbn0gOiBmdW5jdGlvbiAob2JqZWN0LCBrZXksIHZhbHVlKSB7XG4gIG9iamVjdFtrZXldID0gdmFsdWU7XG4gIHJldHVybiBvYmplY3Q7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eScpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XG4gIHRyeSB7XG4gICAgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KGdsb2JhbCwga2V5LCB2YWx1ZSk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgZ2xvYmFsW2tleV0gPSB2YWx1ZTtcbiAgfSByZXR1cm4gdmFsdWU7XG59O1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcblxudmFyIFNIQVJFRCA9ICdfX2NvcmUtanNfc2hhcmVkX18nO1xudmFyIHN0b3JlID0gZ2xvYmFsW1NIQVJFRF0gfHwgc2V0R2xvYmFsKFNIQVJFRCwge30pO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHN0b3JlO1xuIiwgInZhciBzdG9yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQtc3RvcmUnKTtcblxudmFyIGZ1bmN0aW9uVG9TdHJpbmcgPSBGdW5jdGlvbi50b1N0cmluZztcblxuLy8gdGhpcyBoZWxwZXIgYnJva2VuIGluIGAzLjQuMS0zLjQuNGAsIHNvIHdlIGNhbid0IHVzZSBgc2hhcmVkYCBoZWxwZXJcbmlmICh0eXBlb2Ygc3RvcmUuaW5zcGVjdFNvdXJjZSAhPSAnZnVuY3Rpb24nKSB7XG4gIHN0b3JlLmluc3BlY3RTb3VyY2UgPSBmdW5jdGlvbiAoaXQpIHtcbiAgICByZXR1cm4gZnVuY3Rpb25Ub1N0cmluZy5jYWxsKGl0KTtcbiAgfTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBzdG9yZS5pbnNwZWN0U291cmNlO1xuIiwgInZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaW5zcGVjdFNvdXJjZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnNwZWN0LXNvdXJjZScpO1xuXG52YXIgV2Vha01hcCA9IGdsb2JhbC5XZWFrTWFwO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHR5cGVvZiBXZWFrTWFwID09PSAnZnVuY3Rpb24nICYmIC9uYXRpdmUgY29kZS8udGVzdChpbnNwZWN0U291cmNlKFdlYWtNYXApKTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IGZhbHNlO1xuIiwgInZhciBJU19QVVJFID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLXB1cmUnKTtcbnZhciBzdG9yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQtc3RvcmUnKTtcblxuKG1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcbiAgcmV0dXJuIHN0b3JlW2tleV0gfHwgKHN0b3JlW2tleV0gPSB2YWx1ZSAhPT0gdW5kZWZpbmVkID8gdmFsdWUgOiB7fSk7XG59KSgndmVyc2lvbnMnLCBbXSkucHVzaCh7XG4gIHZlcnNpb246ICczLjYuNCcsXG4gIG1vZGU6IElTX1BVUkUgPyAncHVyZScgOiAnZ2xvYmFsJyxcbiAgY29weXJpZ2h0OiAnwqkgMjAyMCBEZW5pcyBQdXNoa2FyZXYgKHpsb2lyb2NrLnJ1KSdcbn0pO1xuIiwgInZhciBpZCA9IDA7XG52YXIgcG9zdGZpeCA9IE1hdGgucmFuZG9tKCk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGtleSkge1xuICByZXR1cm4gJ1N5bWJvbCgnICsgU3RyaW5nKGtleSA9PT0gdW5kZWZpbmVkID8gJycgOiBrZXkpICsgJylfJyArICgrK2lkICsgcG9zdGZpeCkudG9TdHJpbmcoMzYpO1xufTtcbiIsICJ2YXIgc2hhcmVkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NoYXJlZCcpO1xudmFyIHVpZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy91aWQnKTtcblxudmFyIGtleXMgPSBzaGFyZWQoJ2tleXMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoa2V5KSB7XG4gIHJldHVybiBrZXlzW2tleV0gfHwgKGtleXNba2V5XSA9IHVpZChrZXkpKTtcbn07XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB7fTtcbiIsICJ2YXIgTkFUSVZFX1dFQUtfTUFQID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL25hdGl2ZS13ZWFrLW1hcCcpO1xudmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBpc09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1vYmplY3QnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgb2JqZWN0SGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHNoYXJlZEtleSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQta2V5Jyk7XG52YXIgaGlkZGVuS2V5cyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9oaWRkZW4ta2V5cycpO1xuXG52YXIgV2Vha01hcCA9IGdsb2JhbC5XZWFrTWFwO1xudmFyIHNldCwgZ2V0LCBoYXM7XG5cbnZhciBlbmZvcmNlID0gZnVuY3Rpb24gKGl0KSB7XG4gIHJldHVybiBoYXMoaXQpID8gZ2V0KGl0KSA6IHNldChpdCwge30pO1xufTtcblxudmFyIGdldHRlckZvciA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoaXQpIHtcbiAgICB2YXIgc3RhdGU7XG4gICAgaWYgKCFpc09iamVjdChpdCkgfHwgKHN0YXRlID0gZ2V0KGl0KSkudHlwZSAhPT0gVFlQRSkge1xuICAgICAgdGhyb3cgVHlwZUVycm9yKCdJbmNvbXBhdGlibGUgcmVjZWl2ZXIsICcgKyBUWVBFICsgJyByZXF1aXJlZCcpO1xuICAgIH0gcmV0dXJuIHN0YXRlO1xuICB9O1xufTtcblxuaWYgKE5BVElWRV9XRUFLX01BUCkge1xuICB2YXIgc3RvcmUgPSBuZXcgV2Vha01hcCgpO1xuICB2YXIgd21nZXQgPSBzdG9yZS5nZXQ7XG4gIHZhciB3bWhhcyA9IHN0b3JlLmhhcztcbiAgdmFyIHdtc2V0ID0gc3RvcmUuc2V0O1xuICBzZXQgPSBmdW5jdGlvbiAoaXQsIG1ldGFkYXRhKSB7XG4gICAgd21zZXQuY2FsbChzdG9yZSwgaXQsIG1ldGFkYXRhKTtcbiAgICByZXR1cm4gbWV0YWRhdGE7XG4gIH07XG4gIGdldCA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiB3bWdldC5jYWxsKHN0b3JlLCBpdCkgfHwge307XG4gIH07XG4gIGhhcyA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiB3bWhhcy5jYWxsKHN0b3JlLCBpdCk7XG4gIH07XG59IGVsc2Uge1xuICB2YXIgU1RBVEUgPSBzaGFyZWRLZXkoJ3N0YXRlJyk7XG4gIGhpZGRlbktleXNbU1RBVEVdID0gdHJ1ZTtcbiAgc2V0ID0gZnVuY3Rpb24gKGl0LCBtZXRhZGF0YSkge1xuICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShpdCwgU1RBVEUsIG1ldGFkYXRhKTtcbiAgICByZXR1cm4gbWV0YWRhdGE7XG4gIH07XG4gIGdldCA9IGZ1bmN0aW9uIChpdCkge1xuICAgIHJldHVybiBvYmplY3RIYXMoaXQsIFNUQVRFKSA/IGl0W1NUQVRFXSA6IHt9O1xuICB9O1xuICBoYXMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgICByZXR1cm4gb2JqZWN0SGFzKGl0LCBTVEFURSk7XG4gIH07XG59XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICBzZXQ6IHNldCxcbiAgZ2V0OiBnZXQsXG4gIGhhczogaGFzLFxuICBlbmZvcmNlOiBlbmZvcmNlLFxuICBnZXR0ZXJGb3I6IGdldHRlckZvclxufTtcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcbnZhciBpbnNwZWN0U291cmNlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2luc3BlY3Qtc291cmNlJyk7XG52YXIgSW50ZXJuYWxTdGF0ZU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnRlcm5hbC1zdGF0ZScpO1xuXG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0O1xudmFyIGVuZm9yY2VJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5lbmZvcmNlO1xudmFyIFRFTVBMQVRFID0gU3RyaW5nKFN0cmluZykuc3BsaXQoJ1N0cmluZycpO1xuXG4obW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoTywga2V5LCB2YWx1ZSwgb3B0aW9ucykge1xuICB2YXIgdW5zYWZlID0gb3B0aW9ucyA/ICEhb3B0aW9ucy51bnNhZmUgOiBmYWxzZTtcbiAgdmFyIHNpbXBsZSA9IG9wdGlvbnMgPyAhIW9wdGlvbnMuZW51bWVyYWJsZSA6IGZhbHNlO1xuICB2YXIgbm9UYXJnZXRHZXQgPSBvcHRpb25zID8gISFvcHRpb25zLm5vVGFyZ2V0R2V0IDogZmFsc2U7XG4gIGlmICh0eXBlb2YgdmFsdWUgPT0gJ2Z1bmN0aW9uJykge1xuICAgIGlmICh0eXBlb2Yga2V5ID09ICdzdHJpbmcnICYmICFoYXModmFsdWUsICduYW1lJykpIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSh2YWx1ZSwgJ25hbWUnLCBrZXkpO1xuICAgIGVuZm9yY2VJbnRlcm5hbFN0YXRlKHZhbHVlKS5zb3VyY2UgPSBURU1QTEFURS5qb2luKHR5cGVvZiBrZXkgPT0gJ3N0cmluZycgPyBrZXkgOiAnJyk7XG4gIH1cbiAgaWYgKE8gPT09IGdsb2JhbCkge1xuICAgIGlmIChzaW1wbGUpIE9ba2V5XSA9IHZhbHVlO1xuICAgIGVsc2Ugc2V0R2xvYmFsKGtleSwgdmFsdWUpO1xuICAgIHJldHVybjtcbiAgfSBlbHNlIGlmICghdW5zYWZlKSB7XG4gICAgZGVsZXRlIE9ba2V5XTtcbiAgfSBlbHNlIGlmICghbm9UYXJnZXRHZXQgJiYgT1trZXldKSB7XG4gICAgc2ltcGxlID0gdHJ1ZTtcbiAgfVxuICBpZiAoc2ltcGxlKSBPW2tleV0gPSB2YWx1ZTtcbiAgZWxzZSBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoTywga2V5LCB2YWx1ZSk7XG4vLyBhZGQgZmFrZSBGdW5jdGlvbiN0b1N0cmluZyBmb3IgY29ycmVjdCB3b3JrIHdyYXBwZWQgbWV0aG9kcyAvIGNvbnN0cnVjdG9ycyB3aXRoIG1ldGhvZHMgbGlrZSBMb0Rhc2ggaXNOYXRpdmVcbn0pKEZ1bmN0aW9uLnByb3RvdHlwZSwgJ3RvU3RyaW5nJywgZnVuY3Rpb24gdG9TdHJpbmcoKSB7XG4gIHJldHVybiB0eXBlb2YgdGhpcyA9PSAnZnVuY3Rpb24nICYmIGdldEludGVybmFsU3RhdGUodGhpcykuc291cmNlIHx8IGluc3BlY3RTb3VyY2UodGhpcyk7XG59KTtcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGdsb2JhbDtcbiIsICJ2YXIgcGF0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9wYXRoJyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG52YXIgYUZ1bmN0aW9uID0gZnVuY3Rpb24gKHZhcmlhYmxlKSB7XG4gIHJldHVybiB0eXBlb2YgdmFyaWFibGUgPT0gJ2Z1bmN0aW9uJyA/IHZhcmlhYmxlIDogdW5kZWZpbmVkO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAobmFtZXNwYWNlLCBtZXRob2QpIHtcbiAgcmV0dXJuIGFyZ3VtZW50cy5sZW5ndGggPCAyID8gYUZ1bmN0aW9uKHBhdGhbbmFtZXNwYWNlXSkgfHwgYUZ1bmN0aW9uKGdsb2JhbFtuYW1lc3BhY2VdKVxuICAgIDogcGF0aFtuYW1lc3BhY2VdICYmIHBhdGhbbmFtZXNwYWNlXVttZXRob2RdIHx8IGdsb2JhbFtuYW1lc3BhY2VdICYmIGdsb2JhbFtuYW1lc3BhY2VdW21ldGhvZF07XG59O1xuIiwgInZhciBjZWlsID0gTWF0aC5jZWlsO1xudmFyIGZsb29yID0gTWF0aC5mbG9vcjtcblxuLy8gYFRvSW50ZWdlcmAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b2ludGVnZXJcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGFyZ3VtZW50KSB7XG4gIHJldHVybiBpc05hTihhcmd1bWVudCA9ICthcmd1bWVudCkgPyAwIDogKGFyZ3VtZW50ID4gMCA/IGZsb29yIDogY2VpbCkoYXJndW1lbnQpO1xufTtcbiIsICJ2YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcblxudmFyIG1pbiA9IE1hdGgubWluO1xuXG4vLyBgVG9MZW5ndGhgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdG9sZW5ndGhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGFyZ3VtZW50KSB7XG4gIHJldHVybiBhcmd1bWVudCA+IDAgPyBtaW4odG9JbnRlZ2VyKGFyZ3VtZW50KSwgMHgxRkZGRkZGRkZGRkZGRikgOiAwOyAvLyAyICoqIDUzIC0gMSA9PSA5MDA3MTk5MjU0NzQwOTkxXG59O1xuIiwgInZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xuXG52YXIgbWF4ID0gTWF0aC5tYXg7XG52YXIgbWluID0gTWF0aC5taW47XG5cbi8vIEhlbHBlciBmb3IgYSBwb3B1bGFyIHJlcGVhdGluZyBjYXNlIG9mIHRoZSBzcGVjOlxuLy8gTGV0IGludGVnZXIgYmUgPyBUb0ludGVnZXIoaW5kZXgpLlxuLy8gSWYgaW50ZWdlciA8IDAsIGxldCByZXN1bHQgYmUgbWF4KChsZW5ndGggKyBpbnRlZ2VyKSwgMCk7IGVsc2UgbGV0IHJlc3VsdCBiZSBtaW4oaW50ZWdlciwgbGVuZ3RoKS5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGluZGV4LCBsZW5ndGgpIHtcbiAgdmFyIGludGVnZXIgPSB0b0ludGVnZXIoaW5kZXgpO1xuICByZXR1cm4gaW50ZWdlciA8IDAgPyBtYXgoaW50ZWdlciArIGxlbmd0aCwgMCkgOiBtaW4oaW50ZWdlciwgbGVuZ3RoKTtcbn07XG4iLCAidmFyIHRvSW5kZXhlZE9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHRvQWJzb2x1dGVJbmRleCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1hYnNvbHV0ZS1pbmRleCcpO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLnsgaW5kZXhPZiwgaW5jbHVkZXMgfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChJU19JTkNMVURFUykge1xuICByZXR1cm4gZnVuY3Rpb24gKCR0aGlzLCBlbCwgZnJvbUluZGV4KSB7XG4gICAgdmFyIE8gPSB0b0luZGV4ZWRPYmplY3QoJHRoaXMpO1xuICAgIHZhciBsZW5ndGggPSB0b0xlbmd0aChPLmxlbmd0aCk7XG4gICAgdmFyIGluZGV4ID0gdG9BYnNvbHV0ZUluZGV4KGZyb21JbmRleCwgbGVuZ3RoKTtcbiAgICB2YXIgdmFsdWU7XG4gICAgLy8gQXJyYXkjaW5jbHVkZXMgdXNlcyBTYW1lVmFsdWVaZXJvIGVxdWFsaXR5IGFsZ29yaXRobVxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1zZWxmLWNvbXBhcmVcbiAgICBpZiAoSVNfSU5DTFVERVMgJiYgZWwgIT0gZWwpIHdoaWxlIChsZW5ndGggPiBpbmRleCkge1xuICAgICAgdmFsdWUgPSBPW2luZGV4KytdO1xuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICAgICAgaWYgKHZhbHVlICE9IHZhbHVlKSByZXR1cm4gdHJ1ZTtcbiAgICAvLyBBcnJheSNpbmRleE9mIGlnbm9yZXMgaG9sZXMsIEFycmF5I2luY2x1ZGVzIC0gbm90XG4gICAgfSBlbHNlIGZvciAoO2xlbmd0aCA+IGluZGV4OyBpbmRleCsrKSB7XG4gICAgICBpZiAoKElTX0lOQ0xVREVTIHx8IGluZGV4IGluIE8pICYmIE9baW5kZXhdID09PSBlbCkgcmV0dXJuIElTX0lOQ0xVREVTIHx8IGluZGV4IHx8IDA7XG4gICAgfSByZXR1cm4gIUlTX0lOQ0xVREVTICYmIC0xO1xuICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIC8vIGBBcnJheS5wcm90b3R5cGUuaW5jbHVkZXNgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUuaW5jbHVkZXNcbiAgaW5jbHVkZXM6IGNyZWF0ZU1ldGhvZCh0cnVlKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5pbmRleE9mYCBtZXRob2RcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXkucHJvdG90eXBlLmluZGV4b2ZcbiAgaW5kZXhPZjogY3JlYXRlTWV0aG9kKGZhbHNlKVxufTtcbiIsICJ2YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHRvSW5kZXhlZE9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbmRleGVkLW9iamVjdCcpO1xudmFyIGluZGV4T2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktaW5jbHVkZXMnKS5pbmRleE9mO1xudmFyIGhpZGRlbktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGlkZGVuLWtleXMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAob2JqZWN0LCBuYW1lcykge1xuICB2YXIgTyA9IHRvSW5kZXhlZE9iamVjdChvYmplY3QpO1xuICB2YXIgaSA9IDA7XG4gIHZhciByZXN1bHQgPSBbXTtcbiAgdmFyIGtleTtcbiAgZm9yIChrZXkgaW4gTykgIWhhcyhoaWRkZW5LZXlzLCBrZXkpICYmIGhhcyhPLCBrZXkpICYmIHJlc3VsdC5wdXNoKGtleSk7XG4gIC8vIERvbid0IGVudW0gYnVnICYgaGlkZGVuIGtleXNcbiAgd2hpbGUgKG5hbWVzLmxlbmd0aCA+IGkpIGlmIChoYXMoTywga2V5ID0gbmFtZXNbaSsrXSkpIHtcbiAgICB+aW5kZXhPZihyZXN1bHQsIGtleSkgfHwgcmVzdWx0LnB1c2goa2V5KTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufTtcbiIsICIvLyBJRTgtIGRvbid0IGVudW0gYnVnIGtleXNcbm1vZHVsZS5leHBvcnRzID0gW1xuICAnY29uc3RydWN0b3InLFxuICAnaGFzT3duUHJvcGVydHknLFxuICAnaXNQcm90b3R5cGVPZicsXG4gICdwcm9wZXJ0eUlzRW51bWVyYWJsZScsXG4gICd0b0xvY2FsZVN0cmluZycsXG4gICd0b1N0cmluZycsXG4gICd2YWx1ZU9mJ1xuXTtcbiIsICJ2YXIgaW50ZXJuYWxPYmplY3RLZXlzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1rZXlzLWludGVybmFsJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xuXG52YXIgaGlkZGVuS2V5cyA9IGVudW1CdWdLZXlzLmNvbmNhdCgnbGVuZ3RoJywgJ3Byb3RvdHlwZScpO1xuXG4vLyBgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmdldG93bnByb3BlcnR5bmFtZXNcbmV4cG9ydHMuZiA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzIHx8IGZ1bmN0aW9uIGdldE93blByb3BlcnR5TmFtZXMoTykge1xuICByZXR1cm4gaW50ZXJuYWxPYmplY3RLZXlzKE8sIGhpZGRlbktleXMpO1xufTtcbiIsICJleHBvcnRzLmYgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzO1xuIiwgInZhciBnZXRCdWlsdEluID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dldC1idWlsdC1pbicpO1xudmFyIGdldE93blByb3BlcnR5TmFtZXNNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktbmFtZXMnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eVN5bWJvbHNNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktc3ltYm9scycpO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xuXG4vLyBhbGwgb2JqZWN0IGtleXMsIGluY2x1ZGVzIG5vbi1lbnVtZXJhYmxlIGFuZCBzeW1ib2xzXG5tb2R1bGUuZXhwb3J0cyA9IGdldEJ1aWx0SW4oJ1JlZmxlY3QnLCAnb3duS2V5cycpIHx8IGZ1bmN0aW9uIG93bktleXMoaXQpIHtcbiAgdmFyIGtleXMgPSBnZXRPd25Qcm9wZXJ0eU5hbWVzTW9kdWxlLmYoYW5PYmplY3QoaXQpKTtcbiAgdmFyIGdldE93blByb3BlcnR5U3ltYm9scyA9IGdldE93blByb3BlcnR5U3ltYm9sc01vZHVsZS5mO1xuICByZXR1cm4gZ2V0T3duUHJvcGVydHlTeW1ib2xzID8ga2V5cy5jb25jYXQoZ2V0T3duUHJvcGVydHlTeW1ib2xzKGl0KSkgOiBrZXlzO1xufTtcbiIsICJ2YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIG93bktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb3duLWtleXMnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIGRlZmluZVByb3BlcnR5TW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAodGFyZ2V0LCBzb3VyY2UpIHtcbiAgdmFyIGtleXMgPSBvd25LZXlzKHNvdXJjZSk7XG4gIHZhciBkZWZpbmVQcm9wZXJ0eSA9IGRlZmluZVByb3BlcnR5TW9kdWxlLmY7XG4gIHZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPSBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUuZjtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGtleSA9IGtleXNbaV07XG4gICAgaWYgKCFoYXModGFyZ2V0LCBrZXkpKSBkZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIGtleSwgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHNvdXJjZSwga2V5KSk7XG4gIH1cbn07XG4iLCAidmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG5cbnZhciByZXBsYWNlbWVudCA9IC8jfFxcLnByb3RvdHlwZVxcLi87XG5cbnZhciBpc0ZvcmNlZCA9IGZ1bmN0aW9uIChmZWF0dXJlLCBkZXRlY3Rpb24pIHtcbiAgdmFyIHZhbHVlID0gZGF0YVtub3JtYWxpemUoZmVhdHVyZSldO1xuICByZXR1cm4gdmFsdWUgPT0gUE9MWUZJTEwgPyB0cnVlXG4gICAgOiB2YWx1ZSA9PSBOQVRJVkUgPyBmYWxzZVxuICAgIDogdHlwZW9mIGRldGVjdGlvbiA9PSAnZnVuY3Rpb24nID8gZmFpbHMoZGV0ZWN0aW9uKVxuICAgIDogISFkZXRlY3Rpb247XG59O1xuXG52YXIgbm9ybWFsaXplID0gaXNGb3JjZWQubm9ybWFsaXplID0gZnVuY3Rpb24gKHN0cmluZykge1xuICByZXR1cm4gU3RyaW5nKHN0cmluZykucmVwbGFjZShyZXBsYWNlbWVudCwgJy4nKS50b0xvd2VyQ2FzZSgpO1xufTtcblxudmFyIGRhdGEgPSBpc0ZvcmNlZC5kYXRhID0ge307XG52YXIgTkFUSVZFID0gaXNGb3JjZWQuTkFUSVZFID0gJ04nO1xudmFyIFBPTFlGSUxMID0gaXNGb3JjZWQuUE9MWUZJTEwgPSAnUCc7XG5cbm1vZHVsZS5leHBvcnRzID0gaXNGb3JjZWQ7XG4iLCAidmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktZGVzY3JpcHRvcicpLmY7XG52YXIgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1ub24tZW51bWVyYWJsZS1wcm9wZXJ0eScpO1xudmFyIHJlZGVmaW5lID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZGVmaW5lJyk7XG52YXIgc2V0R2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1nbG9iYWwnKTtcbnZhciBjb3B5Q29uc3RydWN0b3JQcm9wZXJ0aWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NvcHktY29uc3RydWN0b3ItcHJvcGVydGllcycpO1xudmFyIGlzRm9yY2VkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLWZvcmNlZCcpO1xuXG4vKlxuICBvcHRpb25zLnRhcmdldCAgICAgIC0gbmFtZSBvZiB0aGUgdGFyZ2V0IG9iamVjdFxuICBvcHRpb25zLmdsb2JhbCAgICAgIC0gdGFyZ2V0IGlzIHRoZSBnbG9iYWwgb2JqZWN0XG4gIG9wdGlvbnMuc3RhdCAgICAgICAgLSBleHBvcnQgYXMgc3RhdGljIG1ldGhvZHMgb2YgdGFyZ2V0XG4gIG9wdGlvbnMucHJvdG8gICAgICAgLSBleHBvcnQgYXMgcHJvdG90eXBlIG1ldGhvZHMgb2YgdGFyZ2V0XG4gIG9wdGlvbnMucmVhbCAgICAgICAgLSByZWFsIHByb3RvdHlwZSBtZXRob2QgZm9yIHRoZSBgcHVyZWAgdmVyc2lvblxuICBvcHRpb25zLmZvcmNlZCAgICAgIC0gZXhwb3J0IGV2ZW4gaWYgdGhlIG5hdGl2ZSBmZWF0dXJlIGlzIGF2YWlsYWJsZVxuICBvcHRpb25zLmJpbmQgICAgICAgIC0gYmluZCBtZXRob2RzIHRvIHRoZSB0YXJnZXQsIHJlcXVpcmVkIGZvciB0aGUgYHB1cmVgIHZlcnNpb25cbiAgb3B0aW9ucy53cmFwICAgICAgICAtIHdyYXAgY29uc3RydWN0b3JzIHRvIHByZXZlbnRpbmcgZ2xvYmFsIHBvbGx1dGlvbiwgcmVxdWlyZWQgZm9yIHRoZSBgcHVyZWAgdmVyc2lvblxuICBvcHRpb25zLnVuc2FmZSAgICAgIC0gdXNlIHRoZSBzaW1wbGUgYXNzaWdubWVudCBvZiBwcm9wZXJ0eSBpbnN0ZWFkIG9mIGRlbGV0ZSArIGRlZmluZVByb3BlcnR5XG4gIG9wdGlvbnMuc2hhbSAgICAgICAgLSBhZGQgYSBmbGFnIHRvIG5vdCBjb21wbGV0ZWx5IGZ1bGwgcG9seWZpbGxzXG4gIG9wdGlvbnMuZW51bWVyYWJsZSAgLSBleHBvcnQgYXMgZW51bWVyYWJsZSBwcm9wZXJ0eVxuICBvcHRpb25zLm5vVGFyZ2V0R2V0IC0gcHJldmVudCBjYWxsaW5nIGEgZ2V0dGVyIG9uIHRhcmdldFxuKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9wdGlvbnMsIHNvdXJjZSkge1xuICB2YXIgVEFSR0VUID0gb3B0aW9ucy50YXJnZXQ7XG4gIHZhciBHTE9CQUwgPSBvcHRpb25zLmdsb2JhbDtcbiAgdmFyIFNUQVRJQyA9IG9wdGlvbnMuc3RhdDtcbiAgdmFyIEZPUkNFRCwgdGFyZ2V0LCBrZXksIHRhcmdldFByb3BlcnR5LCBzb3VyY2VQcm9wZXJ0eSwgZGVzY3JpcHRvcjtcbiAgaWYgKEdMT0JBTCkge1xuICAgIHRhcmdldCA9IGdsb2JhbDtcbiAgfSBlbHNlIGlmIChTVEFUSUMpIHtcbiAgICB0YXJnZXQgPSBnbG9iYWxbVEFSR0VUXSB8fCBzZXRHbG9iYWwoVEFSR0VULCB7fSk7XG4gIH0gZWxzZSB7XG4gICAgdGFyZ2V0ID0gKGdsb2JhbFtUQVJHRVRdIHx8IHt9KS5wcm90b3R5cGU7XG4gIH1cbiAgaWYgKHRhcmdldCkgZm9yIChrZXkgaW4gc291cmNlKSB7XG4gICAgc291cmNlUHJvcGVydHkgPSBzb3VyY2Vba2V5XTtcbiAgICBpZiAob3B0aW9ucy5ub1RhcmdldEdldCkge1xuICAgICAgZGVzY3JpcHRvciA9IGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIGtleSk7XG4gICAgICB0YXJnZXRQcm9wZXJ0eSA9IGRlc2NyaXB0b3IgJiYgZGVzY3JpcHRvci52YWx1ZTtcbiAgICB9IGVsc2UgdGFyZ2V0UHJvcGVydHkgPSB0YXJnZXRba2V5XTtcbiAgICBGT1JDRUQgPSBpc0ZvcmNlZChHTE9CQUwgPyBrZXkgOiBUQVJHRVQgKyAoU1RBVElDID8gJy4nIDogJyMnKSArIGtleSwgb3B0aW9ucy5mb3JjZWQpO1xuICAgIC8vIGNvbnRhaW5lZCBpbiB0YXJnZXRcbiAgICBpZiAoIUZPUkNFRCAmJiB0YXJnZXRQcm9wZXJ0eSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBpZiAodHlwZW9mIHNvdXJjZVByb3BlcnR5ID09PSB0eXBlb2YgdGFyZ2V0UHJvcGVydHkpIGNvbnRpbnVlO1xuICAgICAgY29weUNvbnN0cnVjdG9yUHJvcGVydGllcyhzb3VyY2VQcm9wZXJ0eSwgdGFyZ2V0UHJvcGVydHkpO1xuICAgIH1cbiAgICAvLyBhZGQgYSBmbGFnIHRvIG5vdCBjb21wbGV0ZWx5IGZ1bGwgcG9seWZpbGxzXG4gICAgaWYgKG9wdGlvbnMuc2hhbSB8fCAodGFyZ2V0UHJvcGVydHkgJiYgdGFyZ2V0UHJvcGVydHkuc2hhbSkpIHtcbiAgICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShzb3VyY2VQcm9wZXJ0eSwgJ3NoYW0nLCB0cnVlKTtcbiAgICB9XG4gICAgLy8gZXh0ZW5kIGdsb2JhbFxuICAgIHJlZGVmaW5lKHRhcmdldCwga2V5LCBzb3VyY2VQcm9wZXJ0eSwgb3B0aW9ucyk7XG4gIH1cbn07XG4iLCAiLy8gYFN5bWJvbC5wcm90b3R5cGUuZGVzY3JpcHRpb25gIGdldHRlclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3ltYm9sLnByb3RvdHlwZS5kZXNjcmlwdGlvblxuJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKS5mO1xudmFyIGNvcHlDb25zdHJ1Y3RvclByb3BlcnRpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY29weS1jb25zdHJ1Y3Rvci1wcm9wZXJ0aWVzJyk7XG5cbnZhciBOYXRpdmVTeW1ib2wgPSBnbG9iYWwuU3ltYm9sO1xuXG5pZiAoREVTQ1JJUFRPUlMgJiYgdHlwZW9mIE5hdGl2ZVN5bWJvbCA9PSAnZnVuY3Rpb24nICYmICghKCdkZXNjcmlwdGlvbicgaW4gTmF0aXZlU3ltYm9sLnByb3RvdHlwZSkgfHxcbiAgLy8gU2FmYXJpIDEyIGJ1Z1xuICBOYXRpdmVTeW1ib2woKS5kZXNjcmlwdGlvbiAhPT0gdW5kZWZpbmVkXG4pKSB7XG4gIHZhciBFbXB0eVN0cmluZ0Rlc2NyaXB0aW9uU3RvcmUgPSB7fTtcbiAgLy8gd3JhcCBTeW1ib2wgY29uc3RydWN0b3IgZm9yIGNvcnJlY3Qgd29yayB3aXRoIHVuZGVmaW5lZCBkZXNjcmlwdGlvblxuICB2YXIgU3ltYm9sV3JhcHBlciA9IGZ1bmN0aW9uIFN5bWJvbCgpIHtcbiAgICB2YXIgZGVzY3JpcHRpb24gPSBhcmd1bWVudHMubGVuZ3RoIDwgMSB8fCBhcmd1bWVudHNbMF0gPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IFN0cmluZyhhcmd1bWVudHNbMF0pO1xuICAgIHZhciByZXN1bHQgPSB0aGlzIGluc3RhbmNlb2YgU3ltYm9sV3JhcHBlclxuICAgICAgPyBuZXcgTmF0aXZlU3ltYm9sKGRlc2NyaXB0aW9uKVxuICAgICAgLy8gaW4gRWRnZSAxMywgU3RyaW5nKFN5bWJvbCh1bmRlZmluZWQpKSA9PT0gJ1N5bWJvbCh1bmRlZmluZWQpJ1xuICAgICAgOiBkZXNjcmlwdGlvbiA9PT0gdW5kZWZpbmVkID8gTmF0aXZlU3ltYm9sKCkgOiBOYXRpdmVTeW1ib2woZGVzY3JpcHRpb24pO1xuICAgIGlmIChkZXNjcmlwdGlvbiA9PT0gJycpIEVtcHR5U3RyaW5nRGVzY3JpcHRpb25TdG9yZVtyZXN1bHRdID0gdHJ1ZTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9O1xuICBjb3B5Q29uc3RydWN0b3JQcm9wZXJ0aWVzKFN5bWJvbFdyYXBwZXIsIE5hdGl2ZVN5bWJvbCk7XG4gIHZhciBzeW1ib2xQcm90b3R5cGUgPSBTeW1ib2xXcmFwcGVyLnByb3RvdHlwZSA9IE5hdGl2ZVN5bWJvbC5wcm90b3R5cGU7XG4gIHN5bWJvbFByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IFN5bWJvbFdyYXBwZXI7XG5cbiAgdmFyIHN5bWJvbFRvU3RyaW5nID0gc3ltYm9sUHJvdG90eXBlLnRvU3RyaW5nO1xuICB2YXIgbmF0aXZlID0gU3RyaW5nKE5hdGl2ZVN5bWJvbCgndGVzdCcpKSA9PSAnU3ltYm9sKHRlc3QpJztcbiAgdmFyIHJlZ2V4cCA9IC9eU3ltYm9sXFwoKC4qKVxcKVteKV0rJC87XG4gIGRlZmluZVByb3BlcnR5KHN5bWJvbFByb3RvdHlwZSwgJ2Rlc2NyaXB0aW9uJywge1xuICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICBnZXQ6IGZ1bmN0aW9uIGRlc2NyaXB0aW9uKCkge1xuICAgICAgdmFyIHN5bWJvbCA9IGlzT2JqZWN0KHRoaXMpID8gdGhpcy52YWx1ZU9mKCkgOiB0aGlzO1xuICAgICAgdmFyIHN0cmluZyA9IHN5bWJvbFRvU3RyaW5nLmNhbGwoc3ltYm9sKTtcbiAgICAgIGlmIChoYXMoRW1wdHlTdHJpbmdEZXNjcmlwdGlvblN0b3JlLCBzeW1ib2wpKSByZXR1cm4gJyc7XG4gICAgICB2YXIgZGVzYyA9IG5hdGl2ZSA/IHN0cmluZy5zbGljZSg3LCAtMSkgOiBzdHJpbmcucmVwbGFjZShyZWdleHAsICckMScpO1xuICAgICAgcmV0dXJuIGRlc2MgPT09ICcnID8gdW5kZWZpbmVkIDogZGVzYztcbiAgICB9XG4gIH0pO1xuXG4gICQoeyBnbG9iYWw6IHRydWUsIGZvcmNlZDogdHJ1ZSB9LCB7XG4gICAgU3ltYm9sOiBTeW1ib2xXcmFwcGVyXG4gIH0pO1xufVxuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9ICEhT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICAvLyBDaHJvbWUgMzggU3ltYm9sIGhhcyBpbmNvcnJlY3QgdG9TdHJpbmcgY29udmVyc2lvblxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdW5kZWZcbiAgcmV0dXJuICFTdHJpbmcoU3ltYm9sKCkpO1xufSk7XG4iLCAidmFyIE5BVElWRV9TWU1CT0wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IE5BVElWRV9TWU1CT0xcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVuZGVmXG4gICYmICFTeW1ib2wuc2hhbVxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdW5kZWZcbiAgJiYgdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PSAnc3ltYm9sJztcbiIsICJ2YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIHNoYXJlZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zaGFyZWQnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgdWlkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VpZCcpO1xudmFyIE5BVElWRV9TWU1CT0wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvbmF0aXZlLXN5bWJvbCcpO1xudmFyIFVTRV9TWU1CT0xfQVNfVUlEID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VzZS1zeW1ib2wtYXMtdWlkJyk7XG5cbnZhciBXZWxsS25vd25TeW1ib2xzU3RvcmUgPSBzaGFyZWQoJ3drcycpO1xudmFyIFN5bWJvbCA9IGdsb2JhbC5TeW1ib2w7XG52YXIgY3JlYXRlV2VsbEtub3duU3ltYm9sID0gVVNFX1NZTUJPTF9BU19VSUQgPyBTeW1ib2wgOiBTeW1ib2wgJiYgU3ltYm9sLndpdGhvdXRTZXR0ZXIgfHwgdWlkO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChuYW1lKSB7XG4gIGlmICghaGFzKFdlbGxLbm93blN5bWJvbHNTdG9yZSwgbmFtZSkpIHtcbiAgICBpZiAoTkFUSVZFX1NZTUJPTCAmJiBoYXMoU3ltYm9sLCBuYW1lKSkgV2VsbEtub3duU3ltYm9sc1N0b3JlW25hbWVdID0gU3ltYm9sW25hbWVdO1xuICAgIGVsc2UgV2VsbEtub3duU3ltYm9sc1N0b3JlW25hbWVdID0gY3JlYXRlV2VsbEtub3duU3ltYm9sKCdTeW1ib2wuJyArIG5hbWUpO1xuICB9IHJldHVybiBXZWxsS25vd25TeW1ib2xzU3RvcmVbbmFtZV07XG59O1xuIiwgInZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxuZXhwb3J0cy5mID0gd2VsbEtub3duU3ltYm9sO1xuIiwgInZhciBwYXRoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3BhdGgnKTtcbnZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgd3JhcHBlZFdlbGxLbm93blN5bWJvbE1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbC13cmFwcGVkJyk7XG52YXIgZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpLmY7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKE5BTUUpIHtcbiAgdmFyIFN5bWJvbCA9IHBhdGguU3ltYm9sIHx8IChwYXRoLlN5bWJvbCA9IHt9KTtcbiAgaWYgKCFoYXMoU3ltYm9sLCBOQU1FKSkgZGVmaW5lUHJvcGVydHkoU3ltYm9sLCBOQU1FLCB7XG4gICAgdmFsdWU6IHdyYXBwZWRXZWxsS25vd25TeW1ib2xNb2R1bGUuZihOQU1FKVxuICB9KTtcbn07XG4iLCAidmFyIGRlZmluZVdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9kZWZpbmUtd2VsbC1rbm93bi1zeW1ib2wnKTtcblxuLy8gYFN5bWJvbC5hc3luY0l0ZXJhdG9yYCB3ZWxsLWtub3duIHN5bWJvbFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3ltYm9sLmFzeW5jaXRlcmF0b3JcbmRlZmluZVdlbGxLbm93blN5bWJvbCgnYXN5bmNJdGVyYXRvcicpO1xuIiwgInZhciBkZWZpbmVXZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVmaW5lLXdlbGwta25vd24tc3ltYm9sJyk7XG5cbi8vIGBTeW1ib2wubWF0Y2hBbGxgIHdlbGwta25vd24gc3ltYm9sXG5kZWZpbmVXZWxsS25vd25TeW1ib2woJ21hdGNoQWxsJyk7XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcblxuLy8gYElzQXJyYXlgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtaXNhcnJheVxubW9kdWxlLmV4cG9ydHMgPSBBcnJheS5pc0FycmF5IHx8IGZ1bmN0aW9uIGlzQXJyYXkoYXJnKSB7XG4gIHJldHVybiBjbGFzc29mKGFyZykgPT0gJ0FycmF5Jztcbn07XG4iLCAibW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQpIHtcbiAgaWYgKHR5cGVvZiBpdCAhPSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKFN0cmluZyhpdCkgKyAnIGlzIG5vdCBhIGZ1bmN0aW9uJyk7XG4gIH0gcmV0dXJuIGl0O1xufTtcbiIsICJ2YXIgYUZ1bmN0aW9uID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2EtZnVuY3Rpb24nKTtcblxuLy8gb3B0aW9uYWwgLyBzaW1wbGUgY29udGV4dCBiaW5kaW5nXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChmbiwgdGhhdCwgbGVuZ3RoKSB7XG4gIGFGdW5jdGlvbihmbik7XG4gIGlmICh0aGF0ID09PSB1bmRlZmluZWQpIHJldHVybiBmbjtcbiAgc3dpdGNoIChsZW5ndGgpIHtcbiAgICBjYXNlIDA6IHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0KTtcbiAgICB9O1xuICAgIGNhc2UgMTogcmV0dXJuIGZ1bmN0aW9uIChhKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhKTtcbiAgICB9O1xuICAgIGNhc2UgMjogcmV0dXJuIGZ1bmN0aW9uIChhLCBiKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhLCBiKTtcbiAgICB9O1xuICAgIGNhc2UgMzogcmV0dXJuIGZ1bmN0aW9uIChhLCBiLCBjKSB7XG4gICAgICByZXR1cm4gZm4uY2FsbCh0aGF0LCBhLCBiLCBjKTtcbiAgICB9O1xuICB9XG4gIHJldHVybiBmdW5jdGlvbiAoLyogLi4uYXJncyAqLykge1xuICAgIHJldHVybiBmbi5hcHBseSh0aGF0LCBhcmd1bWVudHMpO1xuICB9O1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgaXNBcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheScpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIGJpbmQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZnVuY3Rpb24tYmluZC1jb250ZXh0Jyk7XG5cbi8vIGBGbGF0dGVuSW50b0FycmF5YCBhYnN0cmFjdCBvcGVyYXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vcHJvcG9zYWwtZmxhdE1hcC8jc2VjLUZsYXR0ZW5JbnRvQXJyYXlcbnZhciBmbGF0dGVuSW50b0FycmF5ID0gZnVuY3Rpb24gKHRhcmdldCwgb3JpZ2luYWwsIHNvdXJjZSwgc291cmNlTGVuLCBzdGFydCwgZGVwdGgsIG1hcHBlciwgdGhpc0FyZykge1xuICB2YXIgdGFyZ2V0SW5kZXggPSBzdGFydDtcbiAgdmFyIHNvdXJjZUluZGV4ID0gMDtcbiAgdmFyIG1hcEZuID0gbWFwcGVyID8gYmluZChtYXBwZXIsIHRoaXNBcmcsIDMpIDogZmFsc2U7XG4gIHZhciBlbGVtZW50O1xuXG4gIHdoaWxlIChzb3VyY2VJbmRleCA8IHNvdXJjZUxlbikge1xuICAgIGlmIChzb3VyY2VJbmRleCBpbiBzb3VyY2UpIHtcbiAgICAgIGVsZW1lbnQgPSBtYXBGbiA/IG1hcEZuKHNvdXJjZVtzb3VyY2VJbmRleF0sIHNvdXJjZUluZGV4LCBvcmlnaW5hbCkgOiBzb3VyY2Vbc291cmNlSW5kZXhdO1xuXG4gICAgICBpZiAoZGVwdGggPiAwICYmIGlzQXJyYXkoZWxlbWVudCkpIHtcbiAgICAgICAgdGFyZ2V0SW5kZXggPSBmbGF0dGVuSW50b0FycmF5KHRhcmdldCwgb3JpZ2luYWwsIGVsZW1lbnQsIHRvTGVuZ3RoKGVsZW1lbnQubGVuZ3RoKSwgdGFyZ2V0SW5kZXgsIGRlcHRoIC0gMSkgLSAxO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKHRhcmdldEluZGV4ID49IDB4MUZGRkZGRkZGRkZGRkYpIHRocm93IFR5cGVFcnJvcignRXhjZWVkIHRoZSBhY2NlcHRhYmxlIGFycmF5IGxlbmd0aCcpO1xuICAgICAgICB0YXJnZXRbdGFyZ2V0SW5kZXhdID0gZWxlbWVudDtcbiAgICAgIH1cblxuICAgICAgdGFyZ2V0SW5kZXgrKztcbiAgICB9XG4gICAgc291cmNlSW5kZXgrKztcbiAgfVxuICByZXR1cm4gdGFyZ2V0SW5kZXg7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZsYXR0ZW5JbnRvQXJyYXk7XG4iLCAidmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG5cbi8vIGBUb09iamVjdGAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10b29iamVjdFxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoYXJndW1lbnQpIHtcbiAgcmV0dXJuIE9iamVjdChyZXF1aXJlT2JqZWN0Q29lcmNpYmxlKGFyZ3VtZW50KSk7XG59O1xuIiwgInZhciBpc09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1vYmplY3QnKTtcbnZhciBpc0FycmF5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLWFycmF5Jyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbi8vIGBBcnJheVNwZWNpZXNDcmVhdGVgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXlzcGVjaWVzY3JlYXRlXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChvcmlnaW5hbEFycmF5LCBsZW5ndGgpIHtcbiAgdmFyIEM7XG4gIGlmIChpc0FycmF5KG9yaWdpbmFsQXJyYXkpKSB7XG4gICAgQyA9IG9yaWdpbmFsQXJyYXkuY29uc3RydWN0b3I7XG4gICAgLy8gY3Jvc3MtcmVhbG0gZmFsbGJhY2tcbiAgICBpZiAodHlwZW9mIEMgPT0gJ2Z1bmN0aW9uJyAmJiAoQyA9PT0gQXJyYXkgfHwgaXNBcnJheShDLnByb3RvdHlwZSkpKSBDID0gdW5kZWZpbmVkO1xuICAgIGVsc2UgaWYgKGlzT2JqZWN0KEMpKSB7XG4gICAgICBDID0gQ1tTUEVDSUVTXTtcbiAgICAgIGlmIChDID09PSBudWxsKSBDID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgfSByZXR1cm4gbmV3IChDID09PSB1bmRlZmluZWQgPyBBcnJheSA6IEMpKGxlbmd0aCA9PT0gMCA/IDAgOiBsZW5ndGgpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBmbGF0dGVuSW50b0FycmF5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZsYXR0ZW4taW50by1hcnJheScpO1xudmFyIHRvT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLW9iamVjdCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHRvSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbnRlZ2VyJyk7XG52YXIgYXJyYXlTcGVjaWVzQ3JlYXRlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LXNwZWNpZXMtY3JlYXRlJyk7XG5cbi8vIGBBcnJheS5wcm90b3R5cGUuZmxhdGAgbWV0aG9kXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1mbGF0TWFwXG4kKHsgdGFyZ2V0OiAnQXJyYXknLCBwcm90bzogdHJ1ZSB9LCB7XG4gIGZsYXQ6IGZ1bmN0aW9uIGZsYXQoLyogZGVwdGhBcmcgPSAxICovKSB7XG4gICAgdmFyIGRlcHRoQXJnID0gYXJndW1lbnRzLmxlbmd0aCA/IGFyZ3VtZW50c1swXSA6IHVuZGVmaW5lZDtcbiAgICB2YXIgTyA9IHRvT2JqZWN0KHRoaXMpO1xuICAgIHZhciBzb3VyY2VMZW4gPSB0b0xlbmd0aChPLmxlbmd0aCk7XG4gICAgdmFyIEEgPSBhcnJheVNwZWNpZXNDcmVhdGUoTywgMCk7XG4gICAgQS5sZW5ndGggPSBmbGF0dGVuSW50b0FycmF5KEEsIE8sIE8sIHNvdXJjZUxlbiwgMCwgZGVwdGhBcmcgPT09IHVuZGVmaW5lZCA/IDEgOiB0b0ludGVnZXIoZGVwdGhBcmcpKTtcbiAgICByZXR1cm4gQTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgZmxhdHRlbkludG9BcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mbGF0dGVuLWludG8tYXJyYXknKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBhRnVuY3Rpb24gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYS1mdW5jdGlvbicpO1xudmFyIGFycmF5U3BlY2llc0NyZWF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1zcGVjaWVzLWNyZWF0ZScpO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLmZsYXRNYXBgIG1ldGhvZFxuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtZmxhdE1hcFxuJCh7IHRhcmdldDogJ0FycmF5JywgcHJvdG86IHRydWUgfSwge1xuICBmbGF0TWFwOiBmdW5jdGlvbiBmbGF0TWFwKGNhbGxiYWNrZm4gLyogLCB0aGlzQXJnICovKSB7XG4gICAgdmFyIE8gPSB0b09iamVjdCh0aGlzKTtcbiAgICB2YXIgc291cmNlTGVuID0gdG9MZW5ndGgoTy5sZW5ndGgpO1xuICAgIHZhciBBO1xuICAgIGFGdW5jdGlvbihjYWxsYmFja2ZuKTtcbiAgICBBID0gYXJyYXlTcGVjaWVzQ3JlYXRlKE8sIDApO1xuICAgIEEubGVuZ3RoID0gZmxhdHRlbkludG9BcnJheShBLCBPLCBPLCBzb3VyY2VMZW4sIDAsIDEsIGNhbGxiYWNrZm4sIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKTtcbiAgICByZXR1cm4gQTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgaXNBcnJheSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheScpO1xuXG52YXIgbmF0aXZlUmV2ZXJzZSA9IFtdLnJldmVyc2U7XG52YXIgdGVzdCA9IFsxLCAyXTtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5yZXZlcnNlYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5yZXZlcnNlXG4vLyBmaXggZm9yIFNhZmFyaSAxMi4wIGJ1Z1xuLy8gaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE4ODc5NFxuJCh7IHRhcmdldDogJ0FycmF5JywgcHJvdG86IHRydWUsIGZvcmNlZDogU3RyaW5nKHRlc3QpID09PSBTdHJpbmcodGVzdC5yZXZlcnNlKCkpIH0sIHtcbiAgcmV2ZXJzZTogZnVuY3Rpb24gcmV2ZXJzZSgpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tc2VsZi1hc3NpZ25cbiAgICBpZiAoaXNBcnJheSh0aGlzKSkgdGhpcy5sZW5ndGggPSB0aGlzLmxlbmd0aDtcbiAgICByZXR1cm4gbmF0aXZlUmV2ZXJzZS5jYWxsKHRoaXMpO1xuICB9XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoTUVUSE9EX05BTUUsIGFyZ3VtZW50KSB7XG4gIHZhciBtZXRob2QgPSBbXVtNRVRIT0RfTkFNRV07XG4gIHJldHVybiAhIW1ldGhvZCAmJiBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXVzZWxlc3MtY2FsbCxuby10aHJvdy1saXRlcmFsXG4gICAgbWV0aG9kLmNhbGwobnVsbCwgYXJndW1lbnQgfHwgZnVuY3Rpb24gKCkgeyB0aHJvdyAxOyB9LCAxKTtcbiAgfSk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBhcnJheU1ldGhvZElzU3RyaWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LW1ldGhvZC1pcy1zdHJpY3QnKTtcblxudmFyIHRlc3QgPSBbXTtcbnZhciBuYXRpdmVTb3J0ID0gdGVzdC5zb3J0O1xuXG4vLyBJRTgtXG52YXIgRkFJTFNfT05fVU5ERUZJTkVEID0gZmFpbHMoZnVuY3Rpb24gKCkge1xuICB0ZXN0LnNvcnQodW5kZWZpbmVkKTtcbn0pO1xuLy8gVjggYnVnXG52YXIgRkFJTFNfT05fTlVMTCA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgdGVzdC5zb3J0KG51bGwpO1xufSk7XG4vLyBPbGQgV2ViS2l0XG52YXIgU1RSSUNUX01FVEhPRCA9IGFycmF5TWV0aG9kSXNTdHJpY3QoJ3NvcnQnKTtcblxudmFyIEZPUkNFRCA9IEZBSUxTX09OX1VOREVGSU5FRCB8fCAhRkFJTFNfT05fTlVMTCB8fCAhU1RSSUNUX01FVEhPRDtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5zb3J0YCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5zb3J0XG4kKHsgdGFyZ2V0OiAnQXJyYXknLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICBzb3J0OiBmdW5jdGlvbiBzb3J0KGNvbXBhcmVmbikge1xuICAgIHJldHVybiBjb21wYXJlZm4gPT09IHVuZGVmaW5lZFxuICAgICAgPyBuYXRpdmVTb3J0LmNhbGwodG9PYmplY3QodGhpcykpXG4gICAgICA6IG5hdGl2ZVNvcnQuY2FsbCh0b09iamVjdCh0aGlzKSwgYUZ1bmN0aW9uKGNvbXBhcmVmbikpO1xuICB9XG59KTtcbiIsICJ2YXIgaW50ZXJuYWxPYmplY3RLZXlzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1rZXlzLWludGVybmFsJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xuXG4vLyBgT2JqZWN0LmtleXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmtleXNcbm1vZHVsZS5leHBvcnRzID0gT2JqZWN0LmtleXMgfHwgZnVuY3Rpb24ga2V5cyhPKSB7XG4gIHJldHVybiBpbnRlcm5hbE9iamVjdEtleXMoTywgZW51bUJ1Z0tleXMpO1xufTtcbiIsICJ2YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgb2JqZWN0S2V5cyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3Qta2V5cycpO1xuXG4vLyBgT2JqZWN0LmRlZmluZVByb3BlcnRpZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmRlZmluZXByb3BlcnRpZXNcbm1vZHVsZS5leHBvcnRzID0gREVTQ1JJUFRPUlMgPyBPYmplY3QuZGVmaW5lUHJvcGVydGllcyA6IGZ1bmN0aW9uIGRlZmluZVByb3BlcnRpZXMoTywgUHJvcGVydGllcykge1xuICBhbk9iamVjdChPKTtcbiAgdmFyIGtleXMgPSBvYmplY3RLZXlzKFByb3BlcnRpZXMpO1xuICB2YXIgbGVuZ3RoID0ga2V5cy5sZW5ndGg7XG4gIHZhciBpbmRleCA9IDA7XG4gIHZhciBrZXk7XG4gIHdoaWxlIChsZW5ndGggPiBpbmRleCkgZGVmaW5lUHJvcGVydHlNb2R1bGUuZihPLCBrZXkgPSBrZXlzW2luZGV4KytdLCBQcm9wZXJ0aWVzW2tleV0pO1xuICByZXR1cm4gTztcbn07XG4iLCAidmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZ2V0QnVpbHRJbignZG9jdW1lbnQnLCAnZG9jdW1lbnRFbGVtZW50Jyk7XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGRlZmluZVByb3BlcnRpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0aWVzJyk7XG52YXIgZW51bUJ1Z0tleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZW51bS1idWcta2V5cycpO1xudmFyIGhpZGRlbktleXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGlkZGVuLWtleXMnKTtcbnZhciBodG1sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2h0bWwnKTtcbnZhciBkb2N1bWVudENyZWF0ZUVsZW1lbnQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZG9jdW1lbnQtY3JlYXRlLWVsZW1lbnQnKTtcbnZhciBzaGFyZWRLZXkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2hhcmVkLWtleScpO1xuXG52YXIgR1QgPSAnPic7XG52YXIgTFQgPSAnPCc7XG52YXIgUFJPVE9UWVBFID0gJ3Byb3RvdHlwZSc7XG52YXIgU0NSSVBUID0gJ3NjcmlwdCc7XG52YXIgSUVfUFJPVE8gPSBzaGFyZWRLZXkoJ0lFX1BST1RPJyk7XG5cbnZhciBFbXB0eUNvbnN0cnVjdG9yID0gZnVuY3Rpb24gKCkgeyAvKiBlbXB0eSAqLyB9O1xuXG52YXIgc2NyaXB0VGFnID0gZnVuY3Rpb24gKGNvbnRlbnQpIHtcbiAgcmV0dXJuIExUICsgU0NSSVBUICsgR1QgKyBjb250ZW50ICsgTFQgKyAnLycgKyBTQ1JJUFQgKyBHVDtcbn07XG5cbi8vIENyZWF0ZSBvYmplY3Qgd2l0aCBmYWtlIGBudWxsYCBwcm90b3R5cGU6IHVzZSBBY3RpdmVYIE9iamVjdCB3aXRoIGNsZWFyZWQgcHJvdG90eXBlXG52YXIgTnVsbFByb3RvT2JqZWN0VmlhQWN0aXZlWCA9IGZ1bmN0aW9uIChhY3RpdmVYRG9jdW1lbnQpIHtcbiAgYWN0aXZlWERvY3VtZW50LndyaXRlKHNjcmlwdFRhZygnJykpO1xuICBhY3RpdmVYRG9jdW1lbnQuY2xvc2UoKTtcbiAgdmFyIHRlbXAgPSBhY3RpdmVYRG9jdW1lbnQucGFyZW50V2luZG93Lk9iamVjdDtcbiAgYWN0aXZlWERvY3VtZW50ID0gbnVsbDsgLy8gYXZvaWQgbWVtb3J5IGxlYWtcbiAgcmV0dXJuIHRlbXA7XG59O1xuXG4vLyBDcmVhdGUgb2JqZWN0IHdpdGggZmFrZSBgbnVsbGAgcHJvdG90eXBlOiB1c2UgaWZyYW1lIE9iamVjdCB3aXRoIGNsZWFyZWQgcHJvdG90eXBlXG52YXIgTnVsbFByb3RvT2JqZWN0VmlhSUZyYW1lID0gZnVuY3Rpb24gKCkge1xuICAvLyBUaHJhc2gsIHdhc3RlIGFuZCBzb2RvbXk6IElFIEdDIGJ1Z1xuICB2YXIgaWZyYW1lID0gZG9jdW1lbnRDcmVhdGVFbGVtZW50KCdpZnJhbWUnKTtcbiAgdmFyIEpTID0gJ2phdmEnICsgU0NSSVBUICsgJzonO1xuICB2YXIgaWZyYW1lRG9jdW1lbnQ7XG4gIGlmcmFtZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICBodG1sLmFwcGVuZENoaWxkKGlmcmFtZSk7XG4gIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS96bG9pcm9jay9jb3JlLWpzL2lzc3Vlcy80NzVcbiAgaWZyYW1lLnNyYyA9IFN0cmluZyhKUyk7XG4gIGlmcmFtZURvY3VtZW50ID0gaWZyYW1lLmNvbnRlbnRXaW5kb3cuZG9jdW1lbnQ7XG4gIGlmcmFtZURvY3VtZW50Lm9wZW4oKTtcbiAgaWZyYW1lRG9jdW1lbnQud3JpdGUoc2NyaXB0VGFnKCdkb2N1bWVudC5GPU9iamVjdCcpKTtcbiAgaWZyYW1lRG9jdW1lbnQuY2xvc2UoKTtcbiAgcmV0dXJuIGlmcmFtZURvY3VtZW50LkY7XG59O1xuXG4vLyBDaGVjayBmb3IgZG9jdW1lbnQuZG9tYWluIGFuZCBhY3RpdmUgeCBzdXBwb3J0XG4vLyBObyBuZWVkIHRvIHVzZSBhY3RpdmUgeCBhcHByb2FjaCB3aGVuIGRvY3VtZW50LmRvbWFpbiBpcyBub3Qgc2V0XG4vLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2VzLXNoaW1zL2VzNS1zaGltL2lzc3Vlcy8xNTBcbi8vIHZhcmlhdGlvbiBvZiBodHRwczovL2dpdGh1Yi5jb20va2l0Y2FtYnJpZGdlL2VzNS1zaGltL2NvbW1pdC80ZjczOGFjMDY2MzQ2XG4vLyBhdm9pZCBJRSBHQyBidWdcbnZhciBhY3RpdmVYRG9jdW1lbnQ7XG52YXIgTnVsbFByb3RvT2JqZWN0ID0gZnVuY3Rpb24gKCkge1xuICB0cnkge1xuICAgIC8qIGdsb2JhbCBBY3RpdmVYT2JqZWN0ICovXG4gICAgYWN0aXZlWERvY3VtZW50ID0gZG9jdW1lbnQuZG9tYWluICYmIG5ldyBBY3RpdmVYT2JqZWN0KCdodG1sZmlsZScpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBpZ25vcmUgKi8gfVxuICBOdWxsUHJvdG9PYmplY3QgPSBhY3RpdmVYRG9jdW1lbnQgPyBOdWxsUHJvdG9PYmplY3RWaWFBY3RpdmVYKGFjdGl2ZVhEb2N1bWVudCkgOiBOdWxsUHJvdG9PYmplY3RWaWFJRnJhbWUoKTtcbiAgdmFyIGxlbmd0aCA9IGVudW1CdWdLZXlzLmxlbmd0aDtcbiAgd2hpbGUgKGxlbmd0aC0tKSBkZWxldGUgTnVsbFByb3RvT2JqZWN0W1BST1RPVFlQRV1bZW51bUJ1Z0tleXNbbGVuZ3RoXV07XG4gIHJldHVybiBOdWxsUHJvdG9PYmplY3QoKTtcbn07XG5cbmhpZGRlbktleXNbSUVfUFJPVE9dID0gdHJ1ZTtcblxuLy8gYE9iamVjdC5jcmVhdGVgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LmNyZWF0ZVxubW9kdWxlLmV4cG9ydHMgPSBPYmplY3QuY3JlYXRlIHx8IGZ1bmN0aW9uIGNyZWF0ZShPLCBQcm9wZXJ0aWVzKSB7XG4gIHZhciByZXN1bHQ7XG4gIGlmIChPICE9PSBudWxsKSB7XG4gICAgRW1wdHlDb25zdHJ1Y3RvcltQUk9UT1RZUEVdID0gYW5PYmplY3QoTyk7XG4gICAgcmVzdWx0ID0gbmV3IEVtcHR5Q29uc3RydWN0b3IoKTtcbiAgICBFbXB0eUNvbnN0cnVjdG9yW1BST1RPVFlQRV0gPSBudWxsO1xuICAgIC8vIGFkZCBcIl9fcHJvdG9fX1wiIGZvciBPYmplY3QuZ2V0UHJvdG90eXBlT2YgcG9seWZpbGxcbiAgICByZXN1bHRbSUVfUFJPVE9dID0gTztcbiAgfSBlbHNlIHJlc3VsdCA9IE51bGxQcm90b09iamVjdCgpO1xuICByZXR1cm4gUHJvcGVydGllcyA9PT0gdW5kZWZpbmVkID8gcmVzdWx0IDogZGVmaW5lUHJvcGVydGllcyhyZXN1bHQsIFByb3BlcnRpZXMpO1xufTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgY3JlYXRlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1jcmVhdGUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG5cbnZhciBVTlNDT1BBQkxFUyA9IHdlbGxLbm93blN5bWJvbCgndW5zY29wYWJsZXMnKTtcbnZhciBBcnJheVByb3RvdHlwZSA9IEFycmF5LnByb3RvdHlwZTtcblxuLy8gQXJyYXkucHJvdG90eXBlW0BAdW5zY29wYWJsZXNdXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUtQEB1bnNjb3BhYmxlc1xuaWYgKEFycmF5UHJvdG90eXBlW1VOU0NPUEFCTEVTXSA9PSB1bmRlZmluZWQpIHtcbiAgZGVmaW5lUHJvcGVydHlNb2R1bGUuZihBcnJheVByb3RvdHlwZSwgVU5TQ09QQUJMRVMsIHtcbiAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgdmFsdWU6IGNyZWF0ZShudWxsKVxuICB9KTtcbn1cblxuLy8gYWRkIGEga2V5IHRvIEFycmF5LnByb3RvdHlwZVtAQHVuc2NvcGFibGVzXVxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoa2V5KSB7XG4gIEFycmF5UHJvdG90eXBlW1VOU0NPUEFCTEVTXVtrZXldID0gdHJ1ZTtcbn07XG4iLCAiLy8gdGhpcyBtZXRob2Qgd2FzIGFkZGVkIHRvIHVuc2NvcGFibGVzIGFmdGVyIGltcGxlbWVudGF0aW9uXG4vLyBpbiBwb3B1bGFyIGVuZ2luZXMsIHNvIGl0J3MgbW92ZWQgdG8gYSBzZXBhcmF0ZSBtb2R1bGVcbnZhciBhZGRUb1Vuc2NvcGFibGVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkZC10by11bnNjb3BhYmxlcycpO1xuXG5hZGRUb1Vuc2NvcGFibGVzKCdmbGF0Jyk7XG4iLCAiLy8gdGhpcyBtZXRob2Qgd2FzIGFkZGVkIHRvIHVuc2NvcGFibGVzIGFmdGVyIGltcGxlbWVudGF0aW9uXG4vLyBpbiBwb3B1bGFyIGVuZ2luZXMsIHNvIGl0J3MgbW92ZWQgdG8gYSBzZXBhcmF0ZSBtb2R1bGVcbnZhciBhZGRUb1Vuc2NvcGFibGVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkZC10by11bnNjb3BhYmxlcycpO1xuXG5hZGRUb1Vuc2NvcGFibGVzKCdmbGF0TWFwJyk7XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB0eXBlb2YgQXJyYXlCdWZmZXIgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiBEYXRhVmlldyAhPT0gJ3VuZGVmaW5lZCc7XG4iLCAidmFyIHJlZGVmaW5lID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZGVmaW5lJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKHRhcmdldCwgc3JjLCBvcHRpb25zKSB7XG4gIGZvciAodmFyIGtleSBpbiBzcmMpIHJlZGVmaW5lKHRhcmdldCwga2V5LCBzcmNba2V5XSwgb3B0aW9ucyk7XG4gIHJldHVybiB0YXJnZXQ7XG59O1xuIiwgIm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBDb25zdHJ1Y3RvciwgbmFtZSkge1xuICBpZiAoIShpdCBpbnN0YW5jZW9mIENvbnN0cnVjdG9yKSkge1xuICAgIHRocm93IFR5cGVFcnJvcignSW5jb3JyZWN0ICcgKyAobmFtZSA/IG5hbWUgKyAnICcgOiAnJykgKyAnaW52b2NhdGlvbicpO1xuICB9IHJldHVybiBpdDtcbn07XG4iLCAidmFyIHRvSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1pbnRlZ2VyJyk7XG52YXIgdG9MZW5ndGggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tbGVuZ3RoJyk7XG5cbi8vIGBUb0luZGV4YCBhYnN0cmFjdCBvcGVyYXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXRvaW5kZXhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIGlmIChpdCA9PT0gdW5kZWZpbmVkKSByZXR1cm4gMDtcbiAgdmFyIG51bWJlciA9IHRvSW50ZWdlcihpdCk7XG4gIHZhciBsZW5ndGggPSB0b0xlbmd0aChudW1iZXIpO1xuICBpZiAobnVtYmVyICE9PSBsZW5ndGgpIHRocm93IFJhbmdlRXJyb3IoJ1dyb25nIGxlbmd0aCBvciBpbmRleCcpO1xuICByZXR1cm4gbGVuZ3RoO1xufTtcbiIsICIvLyBJRUVFNzU0IGNvbnZlcnNpb25zIGJhc2VkIG9uIGh0dHBzOi8vZ2l0aHViLmNvbS9mZXJvc3MvaWVlZTc1NFxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNoYWRvdy1yZXN0cmljdGVkLW5hbWVzXG52YXIgSW5maW5pdHkgPSAxIC8gMDtcbnZhciBhYnMgPSBNYXRoLmFicztcbnZhciBwb3cgPSBNYXRoLnBvdztcbnZhciBmbG9vciA9IE1hdGguZmxvb3I7XG52YXIgbG9nID0gTWF0aC5sb2c7XG52YXIgTE4yID0gTWF0aC5MTjI7XG5cbnZhciBwYWNrID0gZnVuY3Rpb24gKG51bWJlciwgbWFudGlzc2FMZW5ndGgsIGJ5dGVzKSB7XG4gIHZhciBidWZmZXIgPSBuZXcgQXJyYXkoYnl0ZXMpO1xuICB2YXIgZXhwb25lbnRMZW5ndGggPSBieXRlcyAqIDggLSBtYW50aXNzYUxlbmd0aCAtIDE7XG4gIHZhciBlTWF4ID0gKDEgPDwgZXhwb25lbnRMZW5ndGgpIC0gMTtcbiAgdmFyIGVCaWFzID0gZU1heCA+PiAxO1xuICB2YXIgcnQgPSBtYW50aXNzYUxlbmd0aCA9PT0gMjMgPyBwb3coMiwgLTI0KSAtIHBvdygyLCAtNzcpIDogMDtcbiAgdmFyIHNpZ24gPSBudW1iZXIgPCAwIHx8IG51bWJlciA9PT0gMCAmJiAxIC8gbnVtYmVyIDwgMCA/IDEgOiAwO1xuICB2YXIgaW5kZXggPSAwO1xuICB2YXIgZXhwb25lbnQsIG1hbnRpc3NhLCBjO1xuICBudW1iZXIgPSBhYnMobnVtYmVyKTtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICBpZiAobnVtYmVyICE9IG51bWJlciB8fCBudW1iZXIgPT09IEluZmluaXR5KSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXNlbGYtY29tcGFyZVxuICAgIG1hbnRpc3NhID0gbnVtYmVyICE9IG51bWJlciA/IDEgOiAwO1xuICAgIGV4cG9uZW50ID0gZU1heDtcbiAgfSBlbHNlIHtcbiAgICBleHBvbmVudCA9IGZsb29yKGxvZyhudW1iZXIpIC8gTE4yKTtcbiAgICBpZiAobnVtYmVyICogKGMgPSBwb3coMiwgLWV4cG9uZW50KSkgPCAxKSB7XG4gICAgICBleHBvbmVudC0tO1xuICAgICAgYyAqPSAyO1xuICAgIH1cbiAgICBpZiAoZXhwb25lbnQgKyBlQmlhcyA+PSAxKSB7XG4gICAgICBudW1iZXIgKz0gcnQgLyBjO1xuICAgIH0gZWxzZSB7XG4gICAgICBudW1iZXIgKz0gcnQgKiBwb3coMiwgMSAtIGVCaWFzKTtcbiAgICB9XG4gICAgaWYgKG51bWJlciAqIGMgPj0gMikge1xuICAgICAgZXhwb25lbnQrKztcbiAgICAgIGMgLz0gMjtcbiAgICB9XG4gICAgaWYgKGV4cG9uZW50ICsgZUJpYXMgPj0gZU1heCkge1xuICAgICAgbWFudGlzc2EgPSAwO1xuICAgICAgZXhwb25lbnQgPSBlTWF4O1xuICAgIH0gZWxzZSBpZiAoZXhwb25lbnQgKyBlQmlhcyA+PSAxKSB7XG4gICAgICBtYW50aXNzYSA9IChudW1iZXIgKiBjIC0gMSkgKiBwb3coMiwgbWFudGlzc2FMZW5ndGgpO1xuICAgICAgZXhwb25lbnQgPSBleHBvbmVudCArIGVCaWFzO1xuICAgIH0gZWxzZSB7XG4gICAgICBtYW50aXNzYSA9IG51bWJlciAqIHBvdygyLCBlQmlhcyAtIDEpICogcG93KDIsIG1hbnRpc3NhTGVuZ3RoKTtcbiAgICAgIGV4cG9uZW50ID0gMDtcbiAgICB9XG4gIH1cbiAgZm9yICg7IG1hbnRpc3NhTGVuZ3RoID49IDg7IGJ1ZmZlcltpbmRleCsrXSA9IG1hbnRpc3NhICYgMjU1LCBtYW50aXNzYSAvPSAyNTYsIG1hbnRpc3NhTGVuZ3RoIC09IDgpO1xuICBleHBvbmVudCA9IGV4cG9uZW50IDw8IG1hbnRpc3NhTGVuZ3RoIHwgbWFudGlzc2E7XG4gIGV4cG9uZW50TGVuZ3RoICs9IG1hbnRpc3NhTGVuZ3RoO1xuICBmb3IgKDsgZXhwb25lbnRMZW5ndGggPiAwOyBidWZmZXJbaW5kZXgrK10gPSBleHBvbmVudCAmIDI1NSwgZXhwb25lbnQgLz0gMjU2LCBleHBvbmVudExlbmd0aCAtPSA4KTtcbiAgYnVmZmVyWy0taW5kZXhdIHw9IHNpZ24gKiAxMjg7XG4gIHJldHVybiBidWZmZXI7XG59O1xuXG52YXIgdW5wYWNrID0gZnVuY3Rpb24gKGJ1ZmZlciwgbWFudGlzc2FMZW5ndGgpIHtcbiAgdmFyIGJ5dGVzID0gYnVmZmVyLmxlbmd0aDtcbiAgdmFyIGV4cG9uZW50TGVuZ3RoID0gYnl0ZXMgKiA4IC0gbWFudGlzc2FMZW5ndGggLSAxO1xuICB2YXIgZU1heCA9ICgxIDw8IGV4cG9uZW50TGVuZ3RoKSAtIDE7XG4gIHZhciBlQmlhcyA9IGVNYXggPj4gMTtcbiAgdmFyIG5CaXRzID0gZXhwb25lbnRMZW5ndGggLSA3O1xuICB2YXIgaW5kZXggPSBieXRlcyAtIDE7XG4gIHZhciBzaWduID0gYnVmZmVyW2luZGV4LS1dO1xuICB2YXIgZXhwb25lbnQgPSBzaWduICYgMTI3O1xuICB2YXIgbWFudGlzc2E7XG4gIHNpZ24gPj49IDc7XG4gIGZvciAoOyBuQml0cyA+IDA7IGV4cG9uZW50ID0gZXhwb25lbnQgKiAyNTYgKyBidWZmZXJbaW5kZXhdLCBpbmRleC0tLCBuQml0cyAtPSA4KTtcbiAgbWFudGlzc2EgPSBleHBvbmVudCAmICgxIDw8IC1uQml0cykgLSAxO1xuICBleHBvbmVudCA+Pj0gLW5CaXRzO1xuICBuQml0cyArPSBtYW50aXNzYUxlbmd0aDtcbiAgZm9yICg7IG5CaXRzID4gMDsgbWFudGlzc2EgPSBtYW50aXNzYSAqIDI1NiArIGJ1ZmZlcltpbmRleF0sIGluZGV4LS0sIG5CaXRzIC09IDgpO1xuICBpZiAoZXhwb25lbnQgPT09IDApIHtcbiAgICBleHBvbmVudCA9IDEgLSBlQmlhcztcbiAgfSBlbHNlIGlmIChleHBvbmVudCA9PT0gZU1heCkge1xuICAgIHJldHVybiBtYW50aXNzYSA/IE5hTiA6IHNpZ24gPyAtSW5maW5pdHkgOiBJbmZpbml0eTtcbiAgfSBlbHNlIHtcbiAgICBtYW50aXNzYSA9IG1hbnRpc3NhICsgcG93KDIsIG1hbnRpc3NhTGVuZ3RoKTtcbiAgICBleHBvbmVudCA9IGV4cG9uZW50IC0gZUJpYXM7XG4gIH0gcmV0dXJuIChzaWduID8gLTEgOiAxKSAqIG1hbnRpc3NhICogcG93KDIsIGV4cG9uZW50IC0gbWFudGlzc2FMZW5ndGgpO1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIHBhY2s6IHBhY2ssXG4gIHVucGFjazogdW5wYWNrXG59O1xuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIGZ1bmN0aW9uIEYoKSB7IC8qIGVtcHR5ICovIH1cbiAgRi5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBudWxsO1xuICByZXR1cm4gT2JqZWN0LmdldFByb3RvdHlwZU9mKG5ldyBGKCkpICE9PSBGLnByb3RvdHlwZTtcbn0pO1xuIiwgInZhciBoYXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaGFzJyk7XG52YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgc2hhcmVkS2V5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NoYXJlZC1rZXknKTtcbnZhciBDT1JSRUNUX1BST1RPVFlQRV9HRVRURVIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY29ycmVjdC1wcm90b3R5cGUtZ2V0dGVyJyk7XG5cbnZhciBJRV9QUk9UTyA9IHNoYXJlZEtleSgnSUVfUFJPVE8nKTtcbnZhciBPYmplY3RQcm90b3R5cGUgPSBPYmplY3QucHJvdG90eXBlO1xuXG4vLyBgT2JqZWN0LmdldFByb3RvdHlwZU9mYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLW9iamVjdC5nZXRwcm90b3R5cGVvZlxubW9kdWxlLmV4cG9ydHMgPSBDT1JSRUNUX1BST1RPVFlQRV9HRVRURVIgPyBPYmplY3QuZ2V0UHJvdG90eXBlT2YgOiBmdW5jdGlvbiAoTykge1xuICBPID0gdG9PYmplY3QoTyk7XG4gIGlmIChoYXMoTywgSUVfUFJPVE8pKSByZXR1cm4gT1tJRV9QUk9UT107XG4gIGlmICh0eXBlb2YgTy5jb25zdHJ1Y3RvciA9PSAnZnVuY3Rpb24nICYmIE8gaW5zdGFuY2VvZiBPLmNvbnN0cnVjdG9yKSB7XG4gICAgcmV0dXJuIE8uY29uc3RydWN0b3IucHJvdG90eXBlO1xuICB9IHJldHVybiBPIGluc3RhbmNlb2YgT2JqZWN0ID8gT2JqZWN0UHJvdG90eXBlIDogbnVsbDtcbn07XG4iLCAidmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoIWlzT2JqZWN0KGl0KSAmJiBpdCAhPT0gbnVsbCkge1xuICAgIHRocm93IFR5cGVFcnJvcihcIkNhbid0IHNldCBcIiArIFN0cmluZyhpdCkgKyAnIGFzIGEgcHJvdG90eXBlJyk7XG4gIH0gcmV0dXJuIGl0O1xufTtcbiIsICJ2YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgYVBvc3NpYmxlUHJvdG90eXBlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2EtcG9zc2libGUtcHJvdG90eXBlJyk7XG5cbi8vIGBPYmplY3Quc2V0UHJvdG90eXBlT2ZgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtb2JqZWN0LnNldHByb3RvdHlwZW9mXG4vLyBXb3JrcyB3aXRoIF9fcHJvdG9fXyBvbmx5LiBPbGQgdjggY2FuJ3Qgd29yayB3aXRoIG51bGwgcHJvdG8gb2JqZWN0cy5cbi8qIGVzbGludC1kaXNhYmxlIG5vLXByb3RvICovXG5tb2R1bGUuZXhwb3J0cyA9IE9iamVjdC5zZXRQcm90b3R5cGVPZiB8fCAoJ19fcHJvdG9fXycgaW4ge30gPyBmdW5jdGlvbiAoKSB7XG4gIHZhciBDT1JSRUNUX1NFVFRFUiA9IGZhbHNlO1xuICB2YXIgdGVzdCA9IHt9O1xuICB2YXIgc2V0dGVyO1xuICB0cnkge1xuICAgIHNldHRlciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoT2JqZWN0LnByb3RvdHlwZSwgJ19fcHJvdG9fXycpLnNldDtcbiAgICBzZXR0ZXIuY2FsbCh0ZXN0LCBbXSk7XG4gICAgQ09SUkVDVF9TRVRURVIgPSB0ZXN0IGluc3RhbmNlb2YgQXJyYXk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7IC8qIGVtcHR5ICovIH1cbiAgcmV0dXJuIGZ1bmN0aW9uIHNldFByb3RvdHlwZU9mKE8sIHByb3RvKSB7XG4gICAgYW5PYmplY3QoTyk7XG4gICAgYVBvc3NpYmxlUHJvdG90eXBlKHByb3RvKTtcbiAgICBpZiAoQ09SUkVDVF9TRVRURVIpIHNldHRlci5jYWxsKE8sIHByb3RvKTtcbiAgICBlbHNlIE8uX19wcm90b19fID0gcHJvdG87XG4gICAgcmV0dXJuIE87XG4gIH07XG59KCkgOiB1bmRlZmluZWQpO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0Fic29sdXRlSW5kZXggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tYWJzb2x1dGUtaW5kZXgnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcblxuLy8gYEFycmF5LnByb3RvdHlwZS5maWxsYCBtZXRob2QgaW1wbGVtZW50YXRpb25cbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5maWxsXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGZpbGwodmFsdWUgLyogLCBzdGFydCA9IDAsIGVuZCA9IEBsZW5ndGggKi8pIHtcbiAgdmFyIE8gPSB0b09iamVjdCh0aGlzKTtcbiAgdmFyIGxlbmd0aCA9IHRvTGVuZ3RoKE8ubGVuZ3RoKTtcbiAgdmFyIGFyZ3VtZW50c0xlbmd0aCA9IGFyZ3VtZW50cy5sZW5ndGg7XG4gIHZhciBpbmRleCA9IHRvQWJzb2x1dGVJbmRleChhcmd1bWVudHNMZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkLCBsZW5ndGgpO1xuICB2YXIgZW5kID0gYXJndW1lbnRzTGVuZ3RoID4gMiA/IGFyZ3VtZW50c1syXSA6IHVuZGVmaW5lZDtcbiAgdmFyIGVuZFBvcyA9IGVuZCA9PT0gdW5kZWZpbmVkID8gbGVuZ3RoIDogdG9BYnNvbHV0ZUluZGV4KGVuZCwgbGVuZ3RoKTtcbiAgd2hpbGUgKGVuZFBvcyA+IGluZGV4KSBPW2luZGV4KytdID0gdmFsdWU7XG4gIHJldHVybiBPO1xufTtcbiIsICJ2YXIgZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpLmY7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xuXG52YXIgVE9fU1RSSU5HX1RBRyA9IHdlbGxLbm93blN5bWJvbCgndG9TdHJpbmdUYWcnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXQsIFRBRywgU1RBVElDKSB7XG4gIGlmIChpdCAmJiAhaGFzKGl0ID0gU1RBVElDID8gaXQgOiBpdC5wcm90b3R5cGUsIFRPX1NUUklOR19UQUcpKSB7XG4gICAgZGVmaW5lUHJvcGVydHkoaXQsIFRPX1NUUklOR19UQUcsIHsgY29uZmlndXJhYmxlOiB0cnVlLCB2YWx1ZTogVEFHIH0pO1xuICB9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBOQVRJVkVfQVJSQVlfQlVGRkVSID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LWJ1ZmZlci1uYXRpdmUnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgcmVkZWZpbmVBbGwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUtYWxsJyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcbnZhciBhbkluc3RhbmNlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLWluc3RhbmNlJyk7XG52YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWluZGV4Jyk7XG52YXIgSUVFRTc1NCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pZWVlNzU0Jyk7XG52YXIgZ2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1wcm90b3R5cGUtb2YnKTtcbnZhciBzZXRQcm90b3R5cGVPZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3Qtc2V0LXByb3RvdHlwZS1vZicpO1xudmFyIGdldE93blByb3BlcnR5TmFtZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1vd24tcHJvcGVydHktbmFtZXMnKS5mO1xudmFyIGRlZmluZVByb3BlcnR5ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1kZWZpbmUtcHJvcGVydHknKS5mO1xudmFyIGFycmF5RmlsbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1maWxsJyk7XG52YXIgc2V0VG9TdHJpbmdUYWcgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2V0LXRvLXN0cmluZy10YWcnKTtcbnZhciBJbnRlcm5hbFN0YXRlTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlJyk7XG5cbnZhciBnZXRJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5nZXQ7XG52YXIgc2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuc2V0O1xudmFyIEFSUkFZX0JVRkZFUiA9ICdBcnJheUJ1ZmZlcic7XG52YXIgREFUQV9WSUVXID0gJ0RhdGFWaWV3JztcbnZhciBQUk9UT1RZUEUgPSAncHJvdG90eXBlJztcbnZhciBXUk9OR19MRU5HVEggPSAnV3JvbmcgbGVuZ3RoJztcbnZhciBXUk9OR19JTkRFWCA9ICdXcm9uZyBpbmRleCc7XG52YXIgTmF0aXZlQXJyYXlCdWZmZXIgPSBnbG9iYWxbQVJSQVlfQlVGRkVSXTtcbnZhciAkQXJyYXlCdWZmZXIgPSBOYXRpdmVBcnJheUJ1ZmZlcjtcbnZhciAkRGF0YVZpZXcgPSBnbG9iYWxbREFUQV9WSUVXXTtcbnZhciAkRGF0YVZpZXdQcm90b3R5cGUgPSAkRGF0YVZpZXcgJiYgJERhdGFWaWV3W1BST1RPVFlQRV07XG52YXIgT2JqZWN0UHJvdG90eXBlID0gT2JqZWN0LnByb3RvdHlwZTtcbnZhciBSYW5nZUVycm9yID0gZ2xvYmFsLlJhbmdlRXJyb3I7XG5cbnZhciBwYWNrSUVFRTc1NCA9IElFRUU3NTQucGFjaztcbnZhciB1bnBhY2tJRUVFNzU0ID0gSUVFRTc1NC51bnBhY2s7XG5cbnZhciBwYWNrSW50OCA9IGZ1bmN0aW9uIChudW1iZXIpIHtcbiAgcmV0dXJuIFtudW1iZXIgJiAweEZGXTtcbn07XG5cbnZhciBwYWNrSW50MTYgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBbbnVtYmVyICYgMHhGRiwgbnVtYmVyID4+IDggJiAweEZGXTtcbn07XG5cbnZhciBwYWNrSW50MzIgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBbbnVtYmVyICYgMHhGRiwgbnVtYmVyID4+IDggJiAweEZGLCBudW1iZXIgPj4gMTYgJiAweEZGLCBudW1iZXIgPj4gMjQgJiAweEZGXTtcbn07XG5cbnZhciB1bnBhY2tJbnQzMiA9IGZ1bmN0aW9uIChidWZmZXIpIHtcbiAgcmV0dXJuIGJ1ZmZlclszXSA8PCAyNCB8IGJ1ZmZlclsyXSA8PCAxNiB8IGJ1ZmZlclsxXSA8PCA4IHwgYnVmZmVyWzBdO1xufTtcblxudmFyIHBhY2tGbG9hdDMyID0gZnVuY3Rpb24gKG51bWJlcikge1xuICByZXR1cm4gcGFja0lFRUU3NTQobnVtYmVyLCAyMywgNCk7XG59O1xuXG52YXIgcGFja0Zsb2F0NjQgPSBmdW5jdGlvbiAobnVtYmVyKSB7XG4gIHJldHVybiBwYWNrSUVFRTc1NChudW1iZXIsIDUyLCA4KTtcbn07XG5cbnZhciBhZGRHZXR0ZXIgPSBmdW5jdGlvbiAoQ29uc3RydWN0b3IsIGtleSkge1xuICBkZWZpbmVQcm9wZXJ0eShDb25zdHJ1Y3RvcltQUk9UT1RZUEVdLCBrZXksIHsgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpW2tleV07IH0gfSk7XG59O1xuXG52YXIgZ2V0ID0gZnVuY3Rpb24gKHZpZXcsIGNvdW50LCBpbmRleCwgaXNMaXR0bGVFbmRpYW4pIHtcbiAgdmFyIGludEluZGV4ID0gdG9JbmRleChpbmRleCk7XG4gIHZhciBzdG9yZSA9IGdldEludGVybmFsU3RhdGUodmlldyk7XG4gIGlmIChpbnRJbmRleCArIGNvdW50ID4gc3RvcmUuYnl0ZUxlbmd0aCkgdGhyb3cgUmFuZ2VFcnJvcihXUk9OR19JTkRFWCk7XG4gIHZhciBieXRlcyA9IGdldEludGVybmFsU3RhdGUoc3RvcmUuYnVmZmVyKS5ieXRlcztcbiAgdmFyIHN0YXJ0ID0gaW50SW5kZXggKyBzdG9yZS5ieXRlT2Zmc2V0O1xuICB2YXIgcGFjayA9IGJ5dGVzLnNsaWNlKHN0YXJ0LCBzdGFydCArIGNvdW50KTtcbiAgcmV0dXJuIGlzTGl0dGxlRW5kaWFuID8gcGFjayA6IHBhY2sucmV2ZXJzZSgpO1xufTtcblxudmFyIHNldCA9IGZ1bmN0aW9uICh2aWV3LCBjb3VudCwgaW5kZXgsIGNvbnZlcnNpb24sIHZhbHVlLCBpc0xpdHRsZUVuZGlhbikge1xuICB2YXIgaW50SW5kZXggPSB0b0luZGV4KGluZGV4KTtcbiAgdmFyIHN0b3JlID0gZ2V0SW50ZXJuYWxTdGF0ZSh2aWV3KTtcbiAgaWYgKGludEluZGV4ICsgY291bnQgPiBzdG9yZS5ieXRlTGVuZ3RoKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0lOREVYKTtcbiAgdmFyIGJ5dGVzID0gZ2V0SW50ZXJuYWxTdGF0ZShzdG9yZS5idWZmZXIpLmJ5dGVzO1xuICB2YXIgc3RhcnQgPSBpbnRJbmRleCArIHN0b3JlLmJ5dGVPZmZzZXQ7XG4gIHZhciBwYWNrID0gY29udmVyc2lvbigrdmFsdWUpO1xuICBmb3IgKHZhciBpID0gMDsgaSA8IGNvdW50OyBpKyspIGJ5dGVzW3N0YXJ0ICsgaV0gPSBwYWNrW2lzTGl0dGxlRW5kaWFuID8gaSA6IGNvdW50IC0gaSAtIDFdO1xufTtcblxuaWYgKCFOQVRJVkVfQVJSQVlfQlVGRkVSKSB7XG4gICRBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIEFycmF5QnVmZmVyKGxlbmd0aCkge1xuICAgIGFuSW5zdGFuY2UodGhpcywgJEFycmF5QnVmZmVyLCBBUlJBWV9CVUZGRVIpO1xuICAgIHZhciBieXRlTGVuZ3RoID0gdG9JbmRleChsZW5ndGgpO1xuICAgIHNldEludGVybmFsU3RhdGUodGhpcywge1xuICAgICAgYnl0ZXM6IGFycmF5RmlsbC5jYWxsKG5ldyBBcnJheShieXRlTGVuZ3RoKSwgMCksXG4gICAgICBieXRlTGVuZ3RoOiBieXRlTGVuZ3RoXG4gICAgfSk7XG4gICAgaWYgKCFERVNDUklQVE9SUykgdGhpcy5ieXRlTGVuZ3RoID0gYnl0ZUxlbmd0aDtcbiAgfTtcblxuICAkRGF0YVZpZXcgPSBmdW5jdGlvbiBEYXRhVmlldyhidWZmZXIsIGJ5dGVPZmZzZXQsIGJ5dGVMZW5ndGgpIHtcbiAgICBhbkluc3RhbmNlKHRoaXMsICREYXRhVmlldywgREFUQV9WSUVXKTtcbiAgICBhbkluc3RhbmNlKGJ1ZmZlciwgJEFycmF5QnVmZmVyLCBEQVRBX1ZJRVcpO1xuICAgIHZhciBidWZmZXJMZW5ndGggPSBnZXRJbnRlcm5hbFN0YXRlKGJ1ZmZlcikuYnl0ZUxlbmd0aDtcbiAgICB2YXIgb2Zmc2V0ID0gdG9JbnRlZ2VyKGJ5dGVPZmZzZXQpO1xuICAgIGlmIChvZmZzZXQgPCAwIHx8IG9mZnNldCA+IGJ1ZmZlckxlbmd0aCkgdGhyb3cgUmFuZ2VFcnJvcignV3Jvbmcgb2Zmc2V0Jyk7XG4gICAgYnl0ZUxlbmd0aCA9IGJ5dGVMZW5ndGggPT09IHVuZGVmaW5lZCA/IGJ1ZmZlckxlbmd0aCAtIG9mZnNldCA6IHRvTGVuZ3RoKGJ5dGVMZW5ndGgpO1xuICAgIGlmIChvZmZzZXQgKyBieXRlTGVuZ3RoID4gYnVmZmVyTGVuZ3RoKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgc2V0SW50ZXJuYWxTdGF0ZSh0aGlzLCB7XG4gICAgICBidWZmZXI6IGJ1ZmZlcixcbiAgICAgIGJ5dGVMZW5ndGg6IGJ5dGVMZW5ndGgsXG4gICAgICBieXRlT2Zmc2V0OiBvZmZzZXRcbiAgICB9KTtcbiAgICBpZiAoIURFU0NSSVBUT1JTKSB7XG4gICAgICB0aGlzLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHRoaXMuYnl0ZUxlbmd0aCA9IGJ5dGVMZW5ndGg7XG4gICAgICB0aGlzLmJ5dGVPZmZzZXQgPSBvZmZzZXQ7XG4gICAgfVxuICB9O1xuXG4gIGlmIChERVNDUklQVE9SUykge1xuICAgIGFkZEdldHRlcigkQXJyYXlCdWZmZXIsICdieXRlTGVuZ3RoJyk7XG4gICAgYWRkR2V0dGVyKCREYXRhVmlldywgJ2J1ZmZlcicpO1xuICAgIGFkZEdldHRlcigkRGF0YVZpZXcsICdieXRlTGVuZ3RoJyk7XG4gICAgYWRkR2V0dGVyKCREYXRhVmlldywgJ2J5dGVPZmZzZXQnKTtcbiAgfVxuXG4gIHJlZGVmaW5lQWxsKCREYXRhVmlld1tQUk9UT1RZUEVdLCB7XG4gICAgZ2V0SW50ODogZnVuY3Rpb24gZ2V0SW50OChieXRlT2Zmc2V0KSB7XG4gICAgICByZXR1cm4gZ2V0KHRoaXMsIDEsIGJ5dGVPZmZzZXQpWzBdIDw8IDI0ID4+IDI0O1xuICAgIH0sXG4gICAgZ2V0VWludDg6IGZ1bmN0aW9uIGdldFVpbnQ4KGJ5dGVPZmZzZXQpIHtcbiAgICAgIHJldHVybiBnZXQodGhpcywgMSwgYnl0ZU9mZnNldClbMF07XG4gICAgfSxcbiAgICBnZXRJbnQxNjogZnVuY3Rpb24gZ2V0SW50MTYoYnl0ZU9mZnNldCAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgdmFyIGJ5dGVzID0gZ2V0KHRoaXMsIDIsIGJ5dGVPZmZzZXQsIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKTtcbiAgICAgIHJldHVybiAoYnl0ZXNbMV0gPDwgOCB8IGJ5dGVzWzBdKSA8PCAxNiA+PiAxNjtcbiAgICB9LFxuICAgIGdldFVpbnQxNjogZnVuY3Rpb24gZ2V0VWludDE2KGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHZhciBieXRlcyA9IGdldCh0aGlzLCAyLCBieXRlT2Zmc2V0LCBhcmd1bWVudHMubGVuZ3RoID4gMSA/IGFyZ3VtZW50c1sxXSA6IHVuZGVmaW5lZCk7XG4gICAgICByZXR1cm4gYnl0ZXNbMV0gPDwgOCB8IGJ5dGVzWzBdO1xuICAgIH0sXG4gICAgZ2V0SW50MzI6IGZ1bmN0aW9uIGdldEludDMyKGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHJldHVybiB1bnBhY2tJbnQzMihnZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpKTtcbiAgICB9LFxuICAgIGdldFVpbnQzMjogZnVuY3Rpb24gZ2V0VWludDMyKGJ5dGVPZmZzZXQgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHJldHVybiB1bnBhY2tJbnQzMihnZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpKSA+Pj4gMDtcbiAgICB9LFxuICAgIGdldEZsb2F0MzI6IGZ1bmN0aW9uIGdldEZsb2F0MzIoYnl0ZU9mZnNldCAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgcmV0dXJuIHVucGFja0lFRUU3NTQoZ2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIGFyZ3VtZW50cy5sZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkKSwgMjMpO1xuICAgIH0sXG4gICAgZ2V0RmxvYXQ2NDogZnVuY3Rpb24gZ2V0RmxvYXQ2NChieXRlT2Zmc2V0IC8qICwgbGl0dGxlRW5kaWFuICovKSB7XG4gICAgICByZXR1cm4gdW5wYWNrSUVFRTc1NChnZXQodGhpcywgOCwgYnl0ZU9mZnNldCwgYXJndW1lbnRzLmxlbmd0aCA+IDEgPyBhcmd1bWVudHNbMV0gOiB1bmRlZmluZWQpLCA1Mik7XG4gICAgfSxcbiAgICBzZXRJbnQ4OiBmdW5jdGlvbiBzZXRJbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBzZXQodGhpcywgMSwgYnl0ZU9mZnNldCwgcGFja0ludDgsIHZhbHVlKTtcbiAgICB9LFxuICAgIHNldFVpbnQ4OiBmdW5jdGlvbiBzZXRVaW50OChieXRlT2Zmc2V0LCB2YWx1ZSkge1xuICAgICAgc2V0KHRoaXMsIDEsIGJ5dGVPZmZzZXQsIHBhY2tJbnQ4LCB2YWx1ZSk7XG4gICAgfSxcbiAgICBzZXRJbnQxNjogZnVuY3Rpb24gc2V0SW50MTYoYnl0ZU9mZnNldCwgdmFsdWUgLyogLCBsaXR0bGVFbmRpYW4gKi8pIHtcbiAgICAgIHNldCh0aGlzLCAyLCBieXRlT2Zmc2V0LCBwYWNrSW50MTYsIHZhbHVlLCBhcmd1bWVudHMubGVuZ3RoID4gMiA/IGFyZ3VtZW50c1syXSA6IHVuZGVmaW5lZCk7XG4gICAgfSxcbiAgICBzZXRVaW50MTY6IGZ1bmN0aW9uIHNldFVpbnQxNihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDIsIGJ5dGVPZmZzZXQsIHBhY2tJbnQxNiwgdmFsdWUsIGFyZ3VtZW50cy5sZW5ndGggPiAyID8gYXJndW1lbnRzWzJdIDogdW5kZWZpbmVkKTtcbiAgICB9LFxuICAgIHNldEludDMyOiBmdW5jdGlvbiBzZXRJbnQzMihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIHBhY2tJbnQzMiwgdmFsdWUsIGFyZ3VtZW50cy5sZW5ndGggPiAyID8gYXJndW1lbnRzWzJdIDogdW5kZWZpbmVkKTtcbiAgICB9LFxuICAgIHNldFVpbnQzMjogZnVuY3Rpb24gc2V0VWludDMyKGJ5dGVPZmZzZXQsIHZhbHVlIC8qICwgbGl0dGxlRW5kaWFuICovKSB7XG4gICAgICBzZXQodGhpcywgNCwgYnl0ZU9mZnNldCwgcGFja0ludDMyLCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH0sXG4gICAgc2V0RmxvYXQzMjogZnVuY3Rpb24gc2V0RmxvYXQzMihieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDQsIGJ5dGVPZmZzZXQsIHBhY2tGbG9hdDMyLCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH0sXG4gICAgc2V0RmxvYXQ2NDogZnVuY3Rpb24gc2V0RmxvYXQ2NChieXRlT2Zmc2V0LCB2YWx1ZSAvKiAsIGxpdHRsZUVuZGlhbiAqLykge1xuICAgICAgc2V0KHRoaXMsIDgsIGJ5dGVPZmZzZXQsIHBhY2tGbG9hdDY0LCB2YWx1ZSwgYXJndW1lbnRzLmxlbmd0aCA+IDIgPyBhcmd1bWVudHNbMl0gOiB1bmRlZmluZWQpO1xuICAgIH1cbiAgfSk7XG59IGVsc2Uge1xuICBpZiAoIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICBOYXRpdmVBcnJheUJ1ZmZlcigxKTtcbiAgfSkgfHwgIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICBuZXcgTmF0aXZlQXJyYXlCdWZmZXIoLTEpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLW5ld1xuICB9KSB8fCBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKCk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKDEuNSk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgbmV3IE5hdGl2ZUFycmF5QnVmZmVyKE5hTik7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbmV3XG4gICAgcmV0dXJuIE5hdGl2ZUFycmF5QnVmZmVyLm5hbWUgIT0gQVJSQVlfQlVGRkVSO1xuICB9KSkge1xuICAgICRBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIEFycmF5QnVmZmVyKGxlbmd0aCkge1xuICAgICAgYW5JbnN0YW5jZSh0aGlzLCAkQXJyYXlCdWZmZXIpO1xuICAgICAgcmV0dXJuIG5ldyBOYXRpdmVBcnJheUJ1ZmZlcih0b0luZGV4KGxlbmd0aCkpO1xuICAgIH07XG4gICAgdmFyIEFycmF5QnVmZmVyUHJvdG90eXBlID0gJEFycmF5QnVmZmVyW1BST1RPVFlQRV0gPSBOYXRpdmVBcnJheUJ1ZmZlcltQUk9UT1RZUEVdO1xuICAgIGZvciAodmFyIGtleXMgPSBnZXRPd25Qcm9wZXJ0eU5hbWVzKE5hdGl2ZUFycmF5QnVmZmVyKSwgaiA9IDAsIGtleTsga2V5cy5sZW5ndGggPiBqOykge1xuICAgICAgaWYgKCEoKGtleSA9IGtleXNbaisrXSkgaW4gJEFycmF5QnVmZmVyKSkge1xuICAgICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoJEFycmF5QnVmZmVyLCBrZXksIE5hdGl2ZUFycmF5QnVmZmVyW2tleV0pO1xuICAgICAgfVxuICAgIH1cbiAgICBBcnJheUJ1ZmZlclByb3RvdHlwZS5jb25zdHJ1Y3RvciA9ICRBcnJheUJ1ZmZlcjtcbiAgfVxuXG4gIC8vIFdlYktpdCBidWcgLSB0aGUgc2FtZSBwYXJlbnQgcHJvdG90eXBlIGZvciB0eXBlZCBhcnJheXMgYW5kIGRhdGEgdmlld1xuICBpZiAoc2V0UHJvdG90eXBlT2YgJiYgZ2V0UHJvdG90eXBlT2YoJERhdGFWaWV3UHJvdG90eXBlKSAhPT0gT2JqZWN0UHJvdG90eXBlKSB7XG4gICAgc2V0UHJvdG90eXBlT2YoJERhdGFWaWV3UHJvdG90eXBlLCBPYmplY3RQcm90b3R5cGUpO1xuICB9XG5cbiAgLy8gaU9TIFNhZmFyaSA3LnggYnVnXG4gIHZhciB0ZXN0VmlldyA9IG5ldyAkRGF0YVZpZXcobmV3ICRBcnJheUJ1ZmZlcigyKSk7XG4gIHZhciBuYXRpdmVTZXRJbnQ4ID0gJERhdGFWaWV3UHJvdG90eXBlLnNldEludDg7XG4gIHRlc3RWaWV3LnNldEludDgoMCwgMjE0NzQ4MzY0OCk7XG4gIHRlc3RWaWV3LnNldEludDgoMSwgMjE0NzQ4MzY0OSk7XG4gIGlmICh0ZXN0Vmlldy5nZXRJbnQ4KDApIHx8ICF0ZXN0Vmlldy5nZXRJbnQ4KDEpKSByZWRlZmluZUFsbCgkRGF0YVZpZXdQcm90b3R5cGUsIHtcbiAgICBzZXRJbnQ4OiBmdW5jdGlvbiBzZXRJbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBuYXRpdmVTZXRJbnQ4LmNhbGwodGhpcywgYnl0ZU9mZnNldCwgdmFsdWUgPDwgMjQgPj4gMjQpO1xuICAgIH0sXG4gICAgc2V0VWludDg6IGZ1bmN0aW9uIHNldFVpbnQ4KGJ5dGVPZmZzZXQsIHZhbHVlKSB7XG4gICAgICBuYXRpdmVTZXRJbnQ4LmNhbGwodGhpcywgYnl0ZU9mZnNldCwgdmFsdWUgPDwgMjQgPj4gMjQpO1xuICAgIH1cbiAgfSwgeyB1bnNhZmU6IHRydWUgfSk7XG59XG5cbnNldFRvU3RyaW5nVGFnKCRBcnJheUJ1ZmZlciwgQVJSQVlfQlVGRkVSKTtcbnNldFRvU3RyaW5nVGFnKCREYXRhVmlldywgREFUQV9WSUVXKTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIEFycmF5QnVmZmVyOiAkQXJyYXlCdWZmZXIsXG4gIERhdGFWaWV3OiAkRGF0YVZpZXdcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG52YXIgZGVmaW5lUHJvcGVydHlNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWRlZmluZS1wcm9wZXJ0eScpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKENPTlNUUlVDVE9SX05BTUUpIHtcbiAgdmFyIENvbnN0cnVjdG9yID0gZ2V0QnVpbHRJbihDT05TVFJVQ1RPUl9OQU1FKTtcbiAgdmFyIGRlZmluZVByb3BlcnR5ID0gZGVmaW5lUHJvcGVydHlNb2R1bGUuZjtcblxuICBpZiAoREVTQ1JJUFRPUlMgJiYgQ29uc3RydWN0b3IgJiYgIUNvbnN0cnVjdG9yW1NQRUNJRVNdKSB7XG4gICAgZGVmaW5lUHJvcGVydHkoQ29uc3RydWN0b3IsIFNQRUNJRVMsIHtcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICAgIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdGhpczsgfVxuICAgIH0pO1xuICB9XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGdsb2JhbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9nbG9iYWwnKTtcbnZhciBhcnJheUJ1ZmZlck1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXInKTtcbnZhciBzZXRTcGVjaWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC1zcGVjaWVzJyk7XG5cbnZhciBBUlJBWV9CVUZGRVIgPSAnQXJyYXlCdWZmZXInO1xudmFyIEFycmF5QnVmZmVyID0gYXJyYXlCdWZmZXJNb2R1bGVbQVJSQVlfQlVGRkVSXTtcbnZhciBOYXRpdmVBcnJheUJ1ZmZlciA9IGdsb2JhbFtBUlJBWV9CVUZGRVJdO1xuXG4vLyBgQXJyYXlCdWZmZXJgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheWJ1ZmZlci1jb25zdHJ1Y3RvclxuJCh7IGdsb2JhbDogdHJ1ZSwgZm9yY2VkOiBOYXRpdmVBcnJheUJ1ZmZlciAhPT0gQXJyYXlCdWZmZXIgfSwge1xuICBBcnJheUJ1ZmZlcjogQXJyYXlCdWZmZXJcbn0pO1xuXG5zZXRTcGVjaWVzKEFSUkFZX0JVRkZFUik7XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbi8vIGBTcGVjaWVzQ29uc3RydWN0b3JgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3BlY2llc2NvbnN0cnVjdG9yXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChPLCBkZWZhdWx0Q29uc3RydWN0b3IpIHtcbiAgdmFyIEMgPSBhbk9iamVjdChPKS5jb25zdHJ1Y3RvcjtcbiAgdmFyIFM7XG4gIHJldHVybiBDID09PSB1bmRlZmluZWQgfHwgKFMgPSBhbk9iamVjdChDKVtTUEVDSUVTXSkgPT0gdW5kZWZpbmVkID8gZGVmYXVsdENvbnN0cnVjdG9yIDogYUZ1bmN0aW9uKFMpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIEFycmF5QnVmZmVyTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FycmF5LWJ1ZmZlcicpO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIHRvQWJzb2x1dGVJbmRleCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1hYnNvbHV0ZS1pbmRleCcpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIHNwZWNpZXNDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zcGVjaWVzLWNvbnN0cnVjdG9yJyk7XG5cbnZhciBBcnJheUJ1ZmZlciA9IEFycmF5QnVmZmVyTW9kdWxlLkFycmF5QnVmZmVyO1xudmFyIERhdGFWaWV3ID0gQXJyYXlCdWZmZXJNb2R1bGUuRGF0YVZpZXc7XG52YXIgbmF0aXZlQXJyYXlCdWZmZXJTbGljZSA9IEFycmF5QnVmZmVyLnByb3RvdHlwZS5zbGljZTtcblxudmFyIElOQ09SUkVDVF9TTElDRSA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgcmV0dXJuICFuZXcgQXJyYXlCdWZmZXIoMikuc2xpY2UoMSwgdW5kZWZpbmVkKS5ieXRlTGVuZ3RoO1xufSk7XG5cbi8vIGBBcnJheUJ1ZmZlci5wcm90b3R5cGUuc2xpY2VgIG1ldGhvZFxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXlidWZmZXIucHJvdG90eXBlLnNsaWNlXG4kKHsgdGFyZ2V0OiAnQXJyYXlCdWZmZXInLCBwcm90bzogdHJ1ZSwgdW5zYWZlOiB0cnVlLCBmb3JjZWQ6IElOQ09SUkVDVF9TTElDRSB9LCB7XG4gIHNsaWNlOiBmdW5jdGlvbiBzbGljZShzdGFydCwgZW5kKSB7XG4gICAgaWYgKG5hdGl2ZUFycmF5QnVmZmVyU2xpY2UgIT09IHVuZGVmaW5lZCAmJiBlbmQgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIG5hdGl2ZUFycmF5QnVmZmVyU2xpY2UuY2FsbChhbk9iamVjdCh0aGlzKSwgc3RhcnQpOyAvLyBGRiBmaXhcbiAgICB9XG4gICAgdmFyIGxlbmd0aCA9IGFuT2JqZWN0KHRoaXMpLmJ5dGVMZW5ndGg7XG4gICAgdmFyIGZpcnN0ID0gdG9BYnNvbHV0ZUluZGV4KHN0YXJ0LCBsZW5ndGgpO1xuICAgIHZhciBmaW4gPSB0b0Fic29sdXRlSW5kZXgoZW5kID09PSB1bmRlZmluZWQgPyBsZW5ndGggOiBlbmQsIGxlbmd0aCk7XG4gICAgdmFyIHJlc3VsdCA9IG5ldyAoc3BlY2llc0NvbnN0cnVjdG9yKHRoaXMsIEFycmF5QnVmZmVyKSkodG9MZW5ndGgoZmluIC0gZmlyc3QpKTtcbiAgICB2YXIgdmlld1NvdXJjZSA9IG5ldyBEYXRhVmlldyh0aGlzKTtcbiAgICB2YXIgdmlld1RhcmdldCA9IG5ldyBEYXRhVmlldyhyZXN1bHQpO1xuICAgIHZhciBpbmRleCA9IDA7XG4gICAgd2hpbGUgKGZpcnN0IDwgZmluKSB7XG4gICAgICB2aWV3VGFyZ2V0LnNldFVpbnQ4KGluZGV4KyssIHZpZXdTb3VyY2UuZ2V0VWludDgoZmlyc3QrKykpO1xuICAgIH0gcmV0dXJuIHJlc3VsdDtcbiAgfVxufSk7XG4iLCAidmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xuXG4vLyBgZ2xvYmFsVGhpc2Agb2JqZWN0XG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1nbG9iYWxcbiQoeyBnbG9iYWw6IHRydWUgfSwge1xuICBnbG9iYWxUaGlzOiBnbG9iYWxcbn0pO1xuIiwgInZhciAkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2V4cG9ydCcpO1xudmFyIGdldEJ1aWx0SW4gPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWJ1aWx0LWluJyk7XG52YXIgZmFpbHMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZmFpbHMnKTtcblxudmFyICRzdHJpbmdpZnkgPSBnZXRCdWlsdEluKCdKU09OJywgJ3N0cmluZ2lmeScpO1xudmFyIHJlID0gL1tcXHVEODAwLVxcdURGRkZdL2c7XG52YXIgbG93ID0gL15bXFx1RDgwMC1cXHVEQkZGXSQvO1xudmFyIGhpID0gL15bXFx1REMwMC1cXHVERkZGXSQvO1xuXG52YXIgZml4ID0gZnVuY3Rpb24gKG1hdGNoLCBvZmZzZXQsIHN0cmluZykge1xuICB2YXIgcHJldiA9IHN0cmluZy5jaGFyQXQob2Zmc2V0IC0gMSk7XG4gIHZhciBuZXh0ID0gc3RyaW5nLmNoYXJBdChvZmZzZXQgKyAxKTtcbiAgaWYgKChsb3cudGVzdChtYXRjaCkgJiYgIWhpLnRlc3QobmV4dCkpIHx8IChoaS50ZXN0KG1hdGNoKSAmJiAhbG93LnRlc3QocHJldikpKSB7XG4gICAgcmV0dXJuICdcXFxcdScgKyBtYXRjaC5jaGFyQ29kZUF0KDApLnRvU3RyaW5nKDE2KTtcbiAgfSByZXR1cm4gbWF0Y2g7XG59O1xuXG52YXIgRk9SQ0VEID0gZmFpbHMoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gJHN0cmluZ2lmeSgnXFx1REYwNlxcdUQ4MzQnKSAhPT0gJ1wiXFxcXHVkZjA2XFxcXHVkODM0XCInXG4gICAgfHwgJHN0cmluZ2lmeSgnXFx1REVBRCcpICE9PSAnXCJcXFxcdWRlYWRcIic7XG59KTtcblxuaWYgKCRzdHJpbmdpZnkpIHtcbiAgLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtd2VsbC1mb3JtZWQtc3RyaW5naWZ5XG4gICQoeyB0YXJnZXQ6ICdKU09OJywgc3RhdDogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby11bnVzZWQtdmFyc1xuICAgIHN0cmluZ2lmeTogZnVuY3Rpb24gc3RyaW5naWZ5KGl0LCByZXBsYWNlciwgc3BhY2UpIHtcbiAgICAgIHZhciByZXN1bHQgPSAkc3RyaW5naWZ5LmFwcGx5KG51bGwsIGFyZ3VtZW50cyk7XG4gICAgICByZXR1cm4gdHlwZW9mIHJlc3VsdCA9PSAnc3RyaW5nJyA/IHJlc3VsdC5yZXBsYWNlKHJlLCBmaXgpIDogcmVzdWx0O1xuICAgIH1cbiAgfSk7XG59XG4iLCAibW9kdWxlLmV4cG9ydHMgPSB7fTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgSXRlcmF0b3JzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2l0ZXJhdG9ycycpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgQXJyYXlQcm90b3R5cGUgPSBBcnJheS5wcm90b3R5cGU7XG5cbi8vIGNoZWNrIG9uIGRlZmF1bHQgQXJyYXkgaXRlcmF0b3Jcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIHJldHVybiBpdCAhPT0gdW5kZWZpbmVkICYmIChJdGVyYXRvcnMuQXJyYXkgPT09IGl0IHx8IEFycmF5UHJvdG90eXBlW0lURVJBVE9SXSA9PT0gaXQpO1xufTtcbiIsICJ2YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG5cbnZhciBUT19TVFJJTkdfVEFHID0gd2VsbEtub3duU3ltYm9sKCd0b1N0cmluZ1RhZycpO1xudmFyIHRlc3QgPSB7fTtcblxudGVzdFtUT19TVFJJTkdfVEFHXSA9ICd6JztcblxubW9kdWxlLmV4cG9ydHMgPSBTdHJpbmcodGVzdCkgPT09ICdbb2JqZWN0IHpdJztcbiIsICJ2YXIgVE9fU1RSSU5HX1RBR19TVVBQT1JUID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLXN0cmluZy10YWctc3VwcG9ydCcpO1xudmFyIGNsYXNzb2ZSYXcgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIFRPX1NUUklOR19UQUcgPSB3ZWxsS25vd25TeW1ib2woJ3RvU3RyaW5nVGFnJyk7XG4vLyBFUzMgd3JvbmcgaGVyZVxudmFyIENPUlJFQ1RfQVJHVU1FTlRTID0gY2xhc3NvZlJhdyhmdW5jdGlvbiAoKSB7IHJldHVybiBhcmd1bWVudHM7IH0oKSkgPT0gJ0FyZ3VtZW50cyc7XG5cbi8vIGZhbGxiYWNrIGZvciBJRTExIFNjcmlwdCBBY2Nlc3MgRGVuaWVkIGVycm9yXG52YXIgdHJ5R2V0ID0gZnVuY3Rpb24gKGl0LCBrZXkpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gaXRba2V5XTtcbiAgfSBjYXRjaCAoZXJyb3IpIHsgLyogZW1wdHkgKi8gfVxufTtcblxuLy8gZ2V0dGluZyB0YWcgZnJvbSBFUzYrIGBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nYFxubW9kdWxlLmV4cG9ydHMgPSBUT19TVFJJTkdfVEFHX1NVUFBPUlQgPyBjbGFzc29mUmF3IDogZnVuY3Rpb24gKGl0KSB7XG4gIHZhciBPLCB0YWcsIHJlc3VsdDtcbiAgcmV0dXJuIGl0ID09PSB1bmRlZmluZWQgPyAnVW5kZWZpbmVkJyA6IGl0ID09PSBudWxsID8gJ051bGwnXG4gICAgLy8gQEB0b1N0cmluZ1RhZyBjYXNlXG4gICAgOiB0eXBlb2YgKHRhZyA9IHRyeUdldChPID0gT2JqZWN0KGl0KSwgVE9fU1RSSU5HX1RBRykpID09ICdzdHJpbmcnID8gdGFnXG4gICAgLy8gYnVpbHRpblRhZyBjYXNlXG4gICAgOiBDT1JSRUNUX0FSR1VNRU5UUyA/IGNsYXNzb2ZSYXcoTylcbiAgICAvLyBFUzMgYXJndW1lbnRzIGZhbGxiYWNrXG4gICAgOiAocmVzdWx0ID0gY2xhc3NvZlJhdyhPKSkgPT0gJ09iamVjdCcgJiYgdHlwZW9mIE8uY2FsbGVlID09ICdmdW5jdGlvbicgPyAnQXJndW1lbnRzJyA6IHJlc3VsdDtcbn07XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZicpO1xudmFyIEl0ZXJhdG9ycyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pdGVyYXRvcnMnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIElURVJBVE9SID0gd2VsbEtub3duU3ltYm9sKCdpdGVyYXRvcicpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoaXQgIT0gdW5kZWZpbmVkKSByZXR1cm4gaXRbSVRFUkFUT1JdXG4gICAgfHwgaXRbJ0BAaXRlcmF0b3InXVxuICAgIHx8IEl0ZXJhdG9yc1tjbGFzc29mKGl0KV07XG59O1xuIiwgInZhciBhbk9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1vYmplY3QnKTtcblxuLy8gY2FsbCBzb21ldGhpbmcgb24gaXRlcmF0b3Igc3RlcCB3aXRoIHNhZmUgY2xvc2luZyBvbiBlcnJvclxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoaXRlcmF0b3IsIGZuLCB2YWx1ZSwgRU5UUklFUykge1xuICB0cnkge1xuICAgIHJldHVybiBFTlRSSUVTID8gZm4oYW5PYmplY3QodmFsdWUpWzBdLCB2YWx1ZVsxXSkgOiBmbih2YWx1ZSk7XG4gIC8vIDcuNC42IEl0ZXJhdG9yQ2xvc2UoaXRlcmF0b3IsIGNvbXBsZXRpb24pXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgdmFyIHJldHVybk1ldGhvZCA9IGl0ZXJhdG9yWydyZXR1cm4nXTtcbiAgICBpZiAocmV0dXJuTWV0aG9kICE9PSB1bmRlZmluZWQpIGFuT2JqZWN0KHJldHVybk1ldGhvZC5jYWxsKGl0ZXJhdG9yKSk7XG4gICAgdGhyb3cgZXJyb3I7XG4gIH1cbn07XG4iLCAidmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xudmFyIGlzQXJyYXlJdGVyYXRvck1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheS1pdGVyYXRvci1tZXRob2QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIGdldEl0ZXJhdG9yTWV0aG9kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dldC1pdGVyYXRvci1tZXRob2QnKTtcbnZhciBjYWxsV2l0aFNhZmVJdGVyYXRpb25DbG9zaW5nID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NhbGwtd2l0aC1zYWZlLWl0ZXJhdGlvbi1jbG9zaW5nJyk7XG5cbnZhciBSZXN1bHQgPSBmdW5jdGlvbiAoc3RvcHBlZCwgcmVzdWx0KSB7XG4gIHRoaXMuc3RvcHBlZCA9IHN0b3BwZWQ7XG4gIHRoaXMucmVzdWx0ID0gcmVzdWx0O1xufTtcblxudmFyIGl0ZXJhdGUgPSBtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdGVyYWJsZSwgZm4sIHRoYXQsIEFTX0VOVFJJRVMsIElTX0lURVJBVE9SKSB7XG4gIHZhciBib3VuZEZ1bmN0aW9uID0gYmluZChmbiwgdGhhdCwgQVNfRU5UUklFUyA/IDIgOiAxKTtcbiAgdmFyIGl0ZXJhdG9yLCBpdGVyRm4sIGluZGV4LCBsZW5ndGgsIHJlc3VsdCwgbmV4dCwgc3RlcDtcblxuICBpZiAoSVNfSVRFUkFUT1IpIHtcbiAgICBpdGVyYXRvciA9IGl0ZXJhYmxlO1xuICB9IGVsc2Uge1xuICAgIGl0ZXJGbiA9IGdldEl0ZXJhdG9yTWV0aG9kKGl0ZXJhYmxlKTtcbiAgICBpZiAodHlwZW9mIGl0ZXJGbiAhPSAnZnVuY3Rpb24nKSB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgaXRlcmFibGUnKTtcbiAgICAvLyBvcHRpbWlzYXRpb24gZm9yIGFycmF5IGl0ZXJhdG9yc1xuICAgIGlmIChpc0FycmF5SXRlcmF0b3JNZXRob2QoaXRlckZuKSkge1xuICAgICAgZm9yIChpbmRleCA9IDAsIGxlbmd0aCA9IHRvTGVuZ3RoKGl0ZXJhYmxlLmxlbmd0aCk7IGxlbmd0aCA+IGluZGV4OyBpbmRleCsrKSB7XG4gICAgICAgIHJlc3VsdCA9IEFTX0VOVFJJRVNcbiAgICAgICAgICA/IGJvdW5kRnVuY3Rpb24oYW5PYmplY3Qoc3RlcCA9IGl0ZXJhYmxlW2luZGV4XSlbMF0sIHN0ZXBbMV0pXG4gICAgICAgICAgOiBib3VuZEZ1bmN0aW9uKGl0ZXJhYmxlW2luZGV4XSk7XG4gICAgICAgIGlmIChyZXN1bHQgJiYgcmVzdWx0IGluc3RhbmNlb2YgUmVzdWx0KSByZXR1cm4gcmVzdWx0O1xuICAgICAgfSByZXR1cm4gbmV3IFJlc3VsdChmYWxzZSk7XG4gICAgfVxuICAgIGl0ZXJhdG9yID0gaXRlckZuLmNhbGwoaXRlcmFibGUpO1xuICB9XG5cbiAgbmV4dCA9IGl0ZXJhdG9yLm5leHQ7XG4gIHdoaWxlICghKHN0ZXAgPSBuZXh0LmNhbGwoaXRlcmF0b3IpKS5kb25lKSB7XG4gICAgcmVzdWx0ID0gY2FsbFdpdGhTYWZlSXRlcmF0aW9uQ2xvc2luZyhpdGVyYXRvciwgYm91bmRGdW5jdGlvbiwgc3RlcC52YWx1ZSwgQVNfRU5UUklFUyk7XG4gICAgaWYgKHR5cGVvZiByZXN1bHQgPT0gJ29iamVjdCcgJiYgcmVzdWx0ICYmIHJlc3VsdCBpbnN0YW5jZW9mIFJlc3VsdCkgcmV0dXJuIHJlc3VsdDtcbiAgfSByZXR1cm4gbmV3IFJlc3VsdChmYWxzZSk7XG59O1xuXG5pdGVyYXRlLnN0b3AgPSBmdW5jdGlvbiAocmVzdWx0KSB7XG4gIHJldHVybiBuZXcgUmVzdWx0KHRydWUsIHJlc3VsdCk7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciB0b1ByaW1pdGl2ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wcmltaXRpdmUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NyZWF0ZS1wcm9wZXJ0eS1kZXNjcmlwdG9yJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9iamVjdCwga2V5LCB2YWx1ZSkge1xuICB2YXIgcHJvcGVydHlLZXkgPSB0b1ByaW1pdGl2ZShrZXkpO1xuICBpZiAocHJvcGVydHlLZXkgaW4gb2JqZWN0KSBkZWZpbmVQcm9wZXJ0eU1vZHVsZS5mKG9iamVjdCwgcHJvcGVydHlLZXksIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvcigwLCB2YWx1ZSkpO1xuICBlbHNlIG9iamVjdFtwcm9wZXJ0eUtleV0gPSB2YWx1ZTtcbn07XG4iLCAidmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgaXRlcmF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pdGVyYXRlJyk7XG52YXIgY3JlYXRlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLXByb3BlcnR5Jyk7XG5cbi8vIGBPYmplY3QuZnJvbUVudHJpZXNgIG1ldGhvZFxuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtb2JqZWN0LWZyb20tZW50cmllc1xuJCh7IHRhcmdldDogJ09iamVjdCcsIHN0YXQ6IHRydWUgfSwge1xuICBmcm9tRW50cmllczogZnVuY3Rpb24gZnJvbUVudHJpZXMoaXRlcmFibGUpIHtcbiAgICB2YXIgb2JqID0ge307XG4gICAgaXRlcmF0ZShpdGVyYWJsZSwgZnVuY3Rpb24gKGssIHYpIHtcbiAgICAgIGNyZWF0ZVByb3BlcnR5KG9iaiwgaywgdik7XG4gICAgfSwgdW5kZWZpbmVkLCB0cnVlKTtcbiAgICByZXR1cm4gb2JqO1xuICB9XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgZ2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWdldC1wcm90b3R5cGUtb2YnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIElTX1BVUkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtcHVyZScpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgQlVHR1lfU0FGQVJJX0lURVJBVE9SUyA9IGZhbHNlO1xuXG52YXIgcmV0dXJuVGhpcyA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHRoaXM7IH07XG5cbi8vIGAlSXRlcmF0b3JQcm90b3R5cGUlYCBvYmplY3Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLSVpdGVyYXRvcnByb3RvdHlwZSUtb2JqZWN0XG52YXIgSXRlcmF0b3JQcm90b3R5cGUsIFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZSwgYXJyYXlJdGVyYXRvcjtcblxuaWYgKFtdLmtleXMpIHtcbiAgYXJyYXlJdGVyYXRvciA9IFtdLmtleXMoKTtcbiAgLy8gU2FmYXJpIDggaGFzIGJ1Z2d5IGl0ZXJhdG9ycyB3L28gYG5leHRgXG4gIGlmICghKCduZXh0JyBpbiBhcnJheUl0ZXJhdG9yKSkgQlVHR1lfU0FGQVJJX0lURVJBVE9SUyA9IHRydWU7XG4gIGVsc2Uge1xuICAgIFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZSA9IGdldFByb3RvdHlwZU9mKGdldFByb3RvdHlwZU9mKGFycmF5SXRlcmF0b3IpKTtcbiAgICBpZiAoUHJvdG90eXBlT2ZBcnJheUl0ZXJhdG9yUHJvdG90eXBlICE9PSBPYmplY3QucHJvdG90eXBlKSBJdGVyYXRvclByb3RvdHlwZSA9IFByb3RvdHlwZU9mQXJyYXlJdGVyYXRvclByb3RvdHlwZTtcbiAgfVxufVxuXG5pZiAoSXRlcmF0b3JQcm90b3R5cGUgPT0gdW5kZWZpbmVkKSBJdGVyYXRvclByb3RvdHlwZSA9IHt9O1xuXG4vLyAyNS4xLjIuMS4xICVJdGVyYXRvclByb3RvdHlwZSVbQEBpdGVyYXRvcl0oKVxuaWYgKCFJU19QVVJFICYmICFoYXMoSXRlcmF0b3JQcm90b3R5cGUsIElURVJBVE9SKSkge1xuICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoSXRlcmF0b3JQcm90b3R5cGUsIElURVJBVE9SLCByZXR1cm5UaGlzKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIEl0ZXJhdG9yUHJvdG90eXBlOiBJdGVyYXRvclByb3RvdHlwZSxcbiAgQlVHR1lfU0FGQVJJX0lURVJBVE9SUzogQlVHR1lfU0FGQVJJX0lURVJBVE9SU1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgSXRlcmF0b3JQcm90b3R5cGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXRlcmF0b3JzLWNvcmUnKS5JdGVyYXRvclByb3RvdHlwZTtcbnZhciBjcmVhdGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LWNyZWF0ZScpO1xudmFyIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIHNldFRvU3RyaW5nVGFnID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3NldC10by1zdHJpbmctdGFnJyk7XG52YXIgSXRlcmF0b3JzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2l0ZXJhdG9ycycpO1xuXG52YXIgcmV0dXJuVGhpcyA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHRoaXM7IH07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKEl0ZXJhdG9yQ29uc3RydWN0b3IsIE5BTUUsIG5leHQpIHtcbiAgdmFyIFRPX1NUUklOR19UQUcgPSBOQU1FICsgJyBJdGVyYXRvcic7XG4gIEl0ZXJhdG9yQ29uc3RydWN0b3IucHJvdG90eXBlID0gY3JlYXRlKEl0ZXJhdG9yUHJvdG90eXBlLCB7IG5leHQ6IGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvcigxLCBuZXh0KSB9KTtcbiAgc2V0VG9TdHJpbmdUYWcoSXRlcmF0b3JDb25zdHJ1Y3RvciwgVE9fU1RSSU5HX1RBRywgZmFsc2UsIHRydWUpO1xuICBJdGVyYXRvcnNbVE9fU1RSSU5HX1RBR10gPSByZXR1cm5UaGlzO1xuICByZXR1cm4gSXRlcmF0b3JDb25zdHJ1Y3Rvcjtcbn07XG4iLCAidmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZi1yYXcnKTtcbnZhciB3ZWxsS25vd25TeW1ib2wgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2VsbC1rbm93bi1zeW1ib2wnKTtcblxudmFyIE1BVENIID0gd2VsbEtub3duU3ltYm9sKCdtYXRjaCcpO1xuXG4vLyBgSXNSZWdFeHBgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtaXNyZWdleHBcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0KSB7XG4gIHZhciBpc1JlZ0V4cDtcbiAgcmV0dXJuIGlzT2JqZWN0KGl0KSAmJiAoKGlzUmVnRXhwID0gaXRbTUFUQ0hdKSAhPT0gdW5kZWZpbmVkID8gISFpc1JlZ0V4cCA6IGNsYXNzb2YoaXQpID09ICdSZWdFeHAnKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGFuT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FuLW9iamVjdCcpO1xuXG4vLyBgUmVnRXhwLnByb3RvdHlwZS5mbGFnc2AgZ2V0dGVyIGltcGxlbWVudGF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1nZXQtcmVnZXhwLnByb3RvdHlwZS5mbGFnc1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciB0aGF0ID0gYW5PYmplY3QodGhpcyk7XG4gIHZhciByZXN1bHQgPSAnJztcbiAgaWYgKHRoYXQuZ2xvYmFsKSByZXN1bHQgKz0gJ2cnO1xuICBpZiAodGhhdC5pZ25vcmVDYXNlKSByZXN1bHQgKz0gJ2knO1xuICBpZiAodGhhdC5tdWx0aWxpbmUpIHJlc3VsdCArPSAnbSc7XG4gIGlmICh0aGF0LmRvdEFsbCkgcmVzdWx0ICs9ICdzJztcbiAgaWYgKHRoYXQudW5pY29kZSkgcmVzdWx0ICs9ICd1JztcbiAgaWYgKHRoYXQuc3RpY2t5KSByZXN1bHQgKz0gJ3knO1xuICByZXR1cm4gcmVzdWx0O1xufTtcbiIsICJ2YXIgdG9JbnRlZ2VyID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWludGVnZXInKTtcbnZhciByZXF1aXJlT2JqZWN0Q29lcmNpYmxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlcXVpcmUtb2JqZWN0LWNvZXJjaWJsZScpO1xuXG4vLyBgU3RyaW5nLnByb3RvdHlwZS57IGNvZGVQb2ludEF0LCBhdCB9YCBtZXRob2RzIGltcGxlbWVudGF0aW9uXG52YXIgY3JlYXRlTWV0aG9kID0gZnVuY3Rpb24gKENPTlZFUlRfVE9fU1RSSU5HKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoJHRoaXMsIHBvcykge1xuICAgIHZhciBTID0gU3RyaW5nKHJlcXVpcmVPYmplY3RDb2VyY2libGUoJHRoaXMpKTtcbiAgICB2YXIgcG9zaXRpb24gPSB0b0ludGVnZXIocG9zKTtcbiAgICB2YXIgc2l6ZSA9IFMubGVuZ3RoO1xuICAgIHZhciBmaXJzdCwgc2Vjb25kO1xuICAgIGlmIChwb3NpdGlvbiA8IDAgfHwgcG9zaXRpb24gPj0gc2l6ZSkgcmV0dXJuIENPTlZFUlRfVE9fU1RSSU5HID8gJycgOiB1bmRlZmluZWQ7XG4gICAgZmlyc3QgPSBTLmNoYXJDb2RlQXQocG9zaXRpb24pO1xuICAgIHJldHVybiBmaXJzdCA8IDB4RDgwMCB8fCBmaXJzdCA+IDB4REJGRiB8fCBwb3NpdGlvbiArIDEgPT09IHNpemVcbiAgICAgIHx8IChzZWNvbmQgPSBTLmNoYXJDb2RlQXQocG9zaXRpb24gKyAxKSkgPCAweERDMDAgfHwgc2Vjb25kID4gMHhERkZGXG4gICAgICAgID8gQ09OVkVSVF9UT19TVFJJTkcgPyBTLmNoYXJBdChwb3NpdGlvbikgOiBmaXJzdFxuICAgICAgICA6IENPTlZFUlRfVE9fU1RSSU5HID8gUy5zbGljZShwb3NpdGlvbiwgcG9zaXRpb24gKyAyKSA6IChmaXJzdCAtIDB4RDgwMCA8PCAxMCkgKyAoc2Vjb25kIC0gMHhEQzAwKSArIDB4MTAwMDA7XG4gIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUuY29kZVBvaW50QXRgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLmNvZGVwb2ludGF0XG4gIGNvZGVBdDogY3JlYXRlTWV0aG9kKGZhbHNlKSxcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUuYXRgIG1ldGhvZFxuICAvLyBodHRwczovL2dpdGh1Yi5jb20vbWF0aGlhc2J5bmVucy9TdHJpbmcucHJvdG90eXBlLmF0XG4gIGNoYXJBdDogY3JlYXRlTWV0aG9kKHRydWUpXG59O1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBjaGFyQXQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc3RyaW5nLW11bHRpYnl0ZScpLmNoYXJBdDtcblxuLy8gYEFkdmFuY2VTdHJpbmdJbmRleGAgYWJzdHJhY3Qgb3BlcmF0aW9uXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hZHZhbmNlc3RyaW5naW5kZXhcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKFMsIGluZGV4LCB1bmljb2RlKSB7XG4gIHJldHVybiBpbmRleCArICh1bmljb2RlID8gY2hhckF0KFMsIGluZGV4KS5sZW5ndGggOiAxKTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgY3JlYXRlSXRlcmF0b3JDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtaXRlcmF0b3ItY29uc3RydWN0b3InKTtcbnZhciByZXF1aXJlT2JqZWN0Q29lcmNpYmxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlcXVpcmUtb2JqZWN0LWNvZXJjaWJsZScpO1xudmFyIHRvTGVuZ3RoID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWxlbmd0aCcpO1xudmFyIGFGdW5jdGlvbiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hLWZ1bmN0aW9uJyk7XG52YXIgYW5PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYW4tb2JqZWN0Jyk7XG52YXIgY2xhc3NvZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jbGFzc29mLXJhdycpO1xudmFyIGlzUmVnRXhwID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLXJlZ2V4cCcpO1xudmFyIGdldFJlZ0V4cEZsYWdzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZ2V4cC1mbGFncycpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIHNwZWNpZXNDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zcGVjaWVzLWNvbnN0cnVjdG9yJyk7XG52YXIgYWR2YW5jZVN0cmluZ0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkdmFuY2Utc3RyaW5nLWluZGV4Jyk7XG52YXIgSW50ZXJuYWxTdGF0ZU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pbnRlcm5hbC1zdGF0ZScpO1xudmFyIElTX1BVUkUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtcHVyZScpO1xuXG52YXIgTUFUQ0hfQUxMID0gd2VsbEtub3duU3ltYm9sKCdtYXRjaEFsbCcpO1xudmFyIFJFR0VYUF9TVFJJTkcgPSAnUmVnRXhwIFN0cmluZyc7XG52YXIgUkVHRVhQX1NUUklOR19JVEVSQVRPUiA9IFJFR0VYUF9TVFJJTkcgKyAnIEl0ZXJhdG9yJztcbnZhciBzZXRJbnRlcm5hbFN0YXRlID0gSW50ZXJuYWxTdGF0ZU1vZHVsZS5zZXQ7XG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0dGVyRm9yKFJFR0VYUF9TVFJJTkdfSVRFUkFUT1IpO1xudmFyIFJlZ0V4cFByb3RvdHlwZSA9IFJlZ0V4cC5wcm90b3R5cGU7XG52YXIgcmVnRXhwQnVpbHRpbkV4ZWMgPSBSZWdFeHBQcm90b3R5cGUuZXhlYztcbnZhciBuYXRpdmVNYXRjaEFsbCA9ICcnLm1hdGNoQWxsO1xuXG52YXIgV09SS1NfV0lUSF9OT05fR0xPQkFMX1JFR0VYID0gISFuYXRpdmVNYXRjaEFsbCAmJiAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICAnYScubWF0Y2hBbGwoLy4vKTtcbn0pO1xuXG52YXIgcmVnRXhwRXhlYyA9IGZ1bmN0aW9uIChSLCBTKSB7XG4gIHZhciBleGVjID0gUi5leGVjO1xuICB2YXIgcmVzdWx0O1xuICBpZiAodHlwZW9mIGV4ZWMgPT0gJ2Z1bmN0aW9uJykge1xuICAgIHJlc3VsdCA9IGV4ZWMuY2FsbChSLCBTKTtcbiAgICBpZiAodHlwZW9mIHJlc3VsdCAhPSAnb2JqZWN0JykgdGhyb3cgVHlwZUVycm9yKCdJbmNvcnJlY3QgZXhlYyByZXN1bHQnKTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9IHJldHVybiByZWdFeHBCdWlsdGluRXhlYy5jYWxsKFIsIFMpO1xufTtcblxuLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG1heC1sZW5cbnZhciAkUmVnRXhwU3RyaW5nSXRlcmF0b3IgPSBjcmVhdGVJdGVyYXRvckNvbnN0cnVjdG9yKGZ1bmN0aW9uIFJlZ0V4cFN0cmluZ0l0ZXJhdG9yKHJlZ2V4cCwgc3RyaW5nLCBnbG9iYWwsIGZ1bGxVbmljb2RlKSB7XG4gIHNldEludGVybmFsU3RhdGUodGhpcywge1xuICAgIHR5cGU6IFJFR0VYUF9TVFJJTkdfSVRFUkFUT1IsXG4gICAgcmVnZXhwOiByZWdleHAsXG4gICAgc3RyaW5nOiBzdHJpbmcsXG4gICAgZ2xvYmFsOiBnbG9iYWwsXG4gICAgdW5pY29kZTogZnVsbFVuaWNvZGUsXG4gICAgZG9uZTogZmFsc2VcbiAgfSk7XG59LCBSRUdFWFBfU1RSSU5HLCBmdW5jdGlvbiBuZXh0KCkge1xuICB2YXIgc3RhdGUgPSBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpO1xuICBpZiAoc3RhdGUuZG9uZSkgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogdHJ1ZSB9O1xuICB2YXIgUiA9IHN0YXRlLnJlZ2V4cDtcbiAgdmFyIFMgPSBzdGF0ZS5zdHJpbmc7XG4gIHZhciBtYXRjaCA9IHJlZ0V4cEV4ZWMoUiwgUyk7XG4gIGlmIChtYXRjaCA9PT0gbnVsbCkgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogc3RhdGUuZG9uZSA9IHRydWUgfTtcbiAgaWYgKHN0YXRlLmdsb2JhbCkge1xuICAgIGlmIChTdHJpbmcobWF0Y2hbMF0pID09ICcnKSBSLmxhc3RJbmRleCA9IGFkdmFuY2VTdHJpbmdJbmRleChTLCB0b0xlbmd0aChSLmxhc3RJbmRleCksIHN0YXRlLnVuaWNvZGUpO1xuICAgIHJldHVybiB7IHZhbHVlOiBtYXRjaCwgZG9uZTogZmFsc2UgfTtcbiAgfVxuICBzdGF0ZS5kb25lID0gdHJ1ZTtcbiAgcmV0dXJuIHsgdmFsdWU6IG1hdGNoLCBkb25lOiBmYWxzZSB9O1xufSk7XG5cbnZhciAkbWF0Y2hBbGwgPSBmdW5jdGlvbiAoc3RyaW5nKSB7XG4gIHZhciBSID0gYW5PYmplY3QodGhpcyk7XG4gIHZhciBTID0gU3RyaW5nKHN0cmluZyk7XG4gIHZhciBDLCBmbGFnc1ZhbHVlLCBmbGFncywgbWF0Y2hlciwgZ2xvYmFsLCBmdWxsVW5pY29kZTtcbiAgQyA9IHNwZWNpZXNDb25zdHJ1Y3RvcihSLCBSZWdFeHApO1xuICBmbGFnc1ZhbHVlID0gUi5mbGFncztcbiAgaWYgKGZsYWdzVmFsdWUgPT09IHVuZGVmaW5lZCAmJiBSIGluc3RhbmNlb2YgUmVnRXhwICYmICEoJ2ZsYWdzJyBpbiBSZWdFeHBQcm90b3R5cGUpKSB7XG4gICAgZmxhZ3NWYWx1ZSA9IGdldFJlZ0V4cEZsYWdzLmNhbGwoUik7XG4gIH1cbiAgZmxhZ3MgPSBmbGFnc1ZhbHVlID09PSB1bmRlZmluZWQgPyAnJyA6IFN0cmluZyhmbGFnc1ZhbHVlKTtcbiAgbWF0Y2hlciA9IG5ldyBDKEMgPT09IFJlZ0V4cCA/IFIuc291cmNlIDogUiwgZmxhZ3MpO1xuICBnbG9iYWwgPSAhIX5mbGFncy5pbmRleE9mKCdnJyk7XG4gIGZ1bGxVbmljb2RlID0gISF+ZmxhZ3MuaW5kZXhPZigndScpO1xuICBtYXRjaGVyLmxhc3RJbmRleCA9IHRvTGVuZ3RoKFIubGFzdEluZGV4KTtcbiAgcmV0dXJuIG5ldyAkUmVnRXhwU3RyaW5nSXRlcmF0b3IobWF0Y2hlciwgUywgZ2xvYmFsLCBmdWxsVW5pY29kZSk7XG59O1xuXG4vLyBgU3RyaW5nLnByb3RvdHlwZS5tYXRjaEFsbGAgbWV0aG9kXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9wcm9wb3NhbC1zdHJpbmctbWF0Y2hhbGxcbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBXT1JLU19XSVRIX05PTl9HTE9CQUxfUkVHRVggfSwge1xuICBtYXRjaEFsbDogZnVuY3Rpb24gbWF0Y2hBbGwocmVnZXhwKSB7XG4gICAgdmFyIE8gPSByZXF1aXJlT2JqZWN0Q29lcmNpYmxlKHRoaXMpO1xuICAgIHZhciBmbGFncywgUywgbWF0Y2hlciwgcng7XG4gICAgaWYgKHJlZ2V4cCAhPSBudWxsKSB7XG4gICAgICBpZiAoaXNSZWdFeHAocmVnZXhwKSkge1xuICAgICAgICBmbGFncyA9IFN0cmluZyhyZXF1aXJlT2JqZWN0Q29lcmNpYmxlKCdmbGFncycgaW4gUmVnRXhwUHJvdG90eXBlXG4gICAgICAgICAgPyByZWdleHAuZmxhZ3NcbiAgICAgICAgICA6IGdldFJlZ0V4cEZsYWdzLmNhbGwocmVnZXhwKVxuICAgICAgICApKTtcbiAgICAgICAgaWYgKCF+ZmxhZ3MuaW5kZXhPZignZycpKSB0aHJvdyBUeXBlRXJyb3IoJ2AubWF0Y2hBbGxgIGRvZXMgbm90IGFsbG93IG5vbi1nbG9iYWwgcmVnZXhlcycpO1xuICAgICAgfVxuICAgICAgaWYgKFdPUktTX1dJVEhfTk9OX0dMT0JBTF9SRUdFWCkgcmV0dXJuIG5hdGl2ZU1hdGNoQWxsLmFwcGx5KE8sIGFyZ3VtZW50cyk7XG4gICAgICBtYXRjaGVyID0gcmVnZXhwW01BVENIX0FMTF07XG4gICAgICBpZiAobWF0Y2hlciA9PT0gdW5kZWZpbmVkICYmIElTX1BVUkUgJiYgY2xhc3NvZihyZWdleHApID09ICdSZWdFeHAnKSBtYXRjaGVyID0gJG1hdGNoQWxsO1xuICAgICAgaWYgKG1hdGNoZXIgIT0gbnVsbCkgcmV0dXJuIGFGdW5jdGlvbihtYXRjaGVyKS5jYWxsKHJlZ2V4cCwgTyk7XG4gICAgfSBlbHNlIGlmIChXT1JLU19XSVRIX05PTl9HTE9CQUxfUkVHRVgpIHJldHVybiBuYXRpdmVNYXRjaEFsbC5hcHBseShPLCBhcmd1bWVudHMpO1xuICAgIFMgPSBTdHJpbmcoTyk7XG4gICAgcnggPSBuZXcgUmVnRXhwKHJlZ2V4cCwgJ2cnKTtcbiAgICByZXR1cm4gSVNfUFVSRSA/ICRtYXRjaEFsbC5jYWxsKHJ4LCBTKSA6IHJ4W01BVENIX0FMTF0oUyk7XG4gIH1cbn0pO1xuXG5JU19QVVJFIHx8IE1BVENIX0FMTCBpbiBSZWdFeHBQcm90b3R5cGUgfHwgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFJlZ0V4cFByb3RvdHlwZSwgTUFUQ0hfQUxMLCAkbWF0Y2hBbGwpO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGZhaWxzID0gcmVxdWlyZSgnLi9mYWlscycpO1xuXG4vLyBiYWJlbC1taW5pZnkgdHJhbnNwaWxlcyBSZWdFeHAoJ2EnLCAneScpIC0+IC9hL3kgYW5kIGl0IGNhdXNlcyBTeW50YXhFcnJvcixcbi8vIHNvIHdlIHVzZSBhbiBpbnRlcm1lZGlhdGUgZnVuY3Rpb24uXG5mdW5jdGlvbiBSRShzLCBmKSB7XG4gIHJldHVybiBSZWdFeHAocywgZik7XG59XG5cbmV4cG9ydHMuVU5TVVBQT1JURURfWSA9IGZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgLy8gYmFiZWwtbWluaWZ5IHRyYW5zcGlsZXMgUmVnRXhwKCdhJywgJ3knKSAtPiAvYS95IGFuZCBpdCBjYXVzZXMgU3ludGF4RXJyb3JcbiAgdmFyIHJlID0gUkUoJ2EnLCAneScpO1xuICByZS5sYXN0SW5kZXggPSAyO1xuICByZXR1cm4gcmUuZXhlYygnYWJjZCcpICE9IG51bGw7XG59KTtcblxuZXhwb3J0cy5CUk9LRU5fQ0FSRVQgPSBmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vIGh0dHBzOi8vYnVnemlsbGEubW96aWxsYS5vcmcvc2hvd19idWcuY2dpP2lkPTc3MzY4N1xuICB2YXIgcmUgPSBSRSgnXnInLCAnZ3knKTtcbiAgcmUubGFzdEluZGV4ID0gMjtcbiAgcmV0dXJuIHJlLmV4ZWMoJ3N0cicpICE9IG51bGw7XG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgcmVnZXhwRmxhZ3MgPSByZXF1aXJlKCcuL3JlZ2V4cC1mbGFncycpO1xudmFyIHN0aWNreUhlbHBlcnMgPSByZXF1aXJlKCcuL3JlZ2V4cC1zdGlja3ktaGVscGVycycpO1xuXG52YXIgbmF0aXZlRXhlYyA9IFJlZ0V4cC5wcm90b3R5cGUuZXhlYztcbi8vIFRoaXMgYWx3YXlzIHJlZmVycyB0byB0aGUgbmF0aXZlIGltcGxlbWVudGF0aW9uLCBiZWNhdXNlIHRoZVxuLy8gU3RyaW5nI3JlcGxhY2UgcG9seWZpbGwgdXNlcyAuL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMuanMsXG4vLyB3aGljaCBsb2FkcyB0aGlzIGZpbGUgYmVmb3JlIHBhdGNoaW5nIHRoZSBtZXRob2QuXG52YXIgbmF0aXZlUmVwbGFjZSA9IFN0cmluZy5wcm90b3R5cGUucmVwbGFjZTtcblxudmFyIHBhdGNoZWRFeGVjID0gbmF0aXZlRXhlYztcblxudmFyIFVQREFURVNfTEFTVF9JTkRFWF9XUk9ORyA9IChmdW5jdGlvbiAoKSB7XG4gIHZhciByZTEgPSAvYS87XG4gIHZhciByZTIgPSAvYiovZztcbiAgbmF0aXZlRXhlYy5jYWxsKHJlMSwgJ2EnKTtcbiAgbmF0aXZlRXhlYy5jYWxsKHJlMiwgJ2EnKTtcbiAgcmV0dXJuIHJlMS5sYXN0SW5kZXggIT09IDAgfHwgcmUyLmxhc3RJbmRleCAhPT0gMDtcbn0pKCk7XG5cbnZhciBVTlNVUFBPUlRFRF9ZID0gc3RpY2t5SGVscGVycy5VTlNVUFBPUlRFRF9ZIHx8IHN0aWNreUhlbHBlcnMuQlJPS0VOX0NBUkVUO1xuXG4vLyBub25wYXJ0aWNpcGF0aW5nIGNhcHR1cmluZyBncm91cCwgY29waWVkIGZyb20gZXM1LXNoaW0ncyBTdHJpbmcjc3BsaXQgcGF0Y2guXG52YXIgTlBDR19JTkNMVURFRCA9IC8oKT8/Ly5leGVjKCcnKVsxXSAhPT0gdW5kZWZpbmVkO1xuXG52YXIgUEFUQ0ggPSBVUERBVEVTX0xBU1RfSU5ERVhfV1JPTkcgfHwgTlBDR19JTkNMVURFRCB8fCBVTlNVUFBPUlRFRF9ZO1xuXG5pZiAoUEFUQ0gpIHtcbiAgcGF0Y2hlZEV4ZWMgPSBmdW5jdGlvbiBleGVjKHN0cikge1xuICAgIHZhciByZSA9IHRoaXM7XG4gICAgdmFyIGxhc3RJbmRleCwgcmVDb3B5LCBtYXRjaCwgaTtcbiAgICB2YXIgc3RpY2t5ID0gVU5TVVBQT1JURURfWSAmJiByZS5zdGlja3k7XG4gICAgdmFyIGZsYWdzID0gcmVnZXhwRmxhZ3MuY2FsbChyZSk7XG4gICAgdmFyIHNvdXJjZSA9IHJlLnNvdXJjZTtcbiAgICB2YXIgY2hhcnNBZGRlZCA9IDA7XG4gICAgdmFyIHN0ckNvcHkgPSBzdHI7XG5cbiAgICBpZiAoc3RpY2t5KSB7XG4gICAgICBmbGFncyA9IGZsYWdzLnJlcGxhY2UoJ3knLCAnJyk7XG4gICAgICBpZiAoZmxhZ3MuaW5kZXhPZignZycpID09PSAtMSkge1xuICAgICAgICBmbGFncyArPSAnZyc7XG4gICAgICB9XG5cbiAgICAgIHN0ckNvcHkgPSBTdHJpbmcoc3RyKS5zbGljZShyZS5sYXN0SW5kZXgpO1xuICAgICAgLy8gU3VwcG9ydCBhbmNob3JlZCBzdGlja3kgYmVoYXZpb3IuXG4gICAgICBpZiAocmUubGFzdEluZGV4ID4gMCAmJiAoIXJlLm11bHRpbGluZSB8fCByZS5tdWx0aWxpbmUgJiYgc3RyW3JlLmxhc3RJbmRleCAtIDFdICE9PSAnXFxuJykpIHtcbiAgICAgICAgc291cmNlID0gJyg/OiAnICsgc291cmNlICsgJyknO1xuICAgICAgICBzdHJDb3B5ID0gJyAnICsgc3RyQ29weTtcbiAgICAgICAgY2hhcnNBZGRlZCsrO1xuICAgICAgfVxuICAgICAgLy8gXig/ICsgcnggKyApIGlzIG5lZWRlZCwgaW4gY29tYmluYXRpb24gd2l0aCBzb21lIHN0ciBzbGljaW5nLCB0b1xuICAgICAgLy8gc2ltdWxhdGUgdGhlICd5JyBmbGFnLlxuICAgICAgcmVDb3B5ID0gbmV3IFJlZ0V4cCgnXig/OicgKyBzb3VyY2UgKyAnKScsIGZsYWdzKTtcbiAgICB9XG5cbiAgICBpZiAoTlBDR19JTkNMVURFRCkge1xuICAgICAgcmVDb3B5ID0gbmV3IFJlZ0V4cCgnXicgKyBzb3VyY2UgKyAnJCg/IVxcXFxzKScsIGZsYWdzKTtcbiAgICB9XG4gICAgaWYgKFVQREFURVNfTEFTVF9JTkRFWF9XUk9ORykgbGFzdEluZGV4ID0gcmUubGFzdEluZGV4O1xuXG4gICAgbWF0Y2ggPSBuYXRpdmVFeGVjLmNhbGwoc3RpY2t5ID8gcmVDb3B5IDogcmUsIHN0ckNvcHkpO1xuXG4gICAgaWYgKHN0aWNreSkge1xuICAgICAgaWYgKG1hdGNoKSB7XG4gICAgICAgIG1hdGNoLmlucHV0ID0gbWF0Y2guaW5wdXQuc2xpY2UoY2hhcnNBZGRlZCk7XG4gICAgICAgIG1hdGNoWzBdID0gbWF0Y2hbMF0uc2xpY2UoY2hhcnNBZGRlZCk7XG4gICAgICAgIG1hdGNoLmluZGV4ID0gcmUubGFzdEluZGV4O1xuICAgICAgICByZS5sYXN0SW5kZXggKz0gbWF0Y2hbMF0ubGVuZ3RoO1xuICAgICAgfSBlbHNlIHJlLmxhc3RJbmRleCA9IDA7XG4gICAgfSBlbHNlIGlmIChVUERBVEVTX0xBU1RfSU5ERVhfV1JPTkcgJiYgbWF0Y2gpIHtcbiAgICAgIHJlLmxhc3RJbmRleCA9IHJlLmdsb2JhbCA/IG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoIDogbGFzdEluZGV4O1xuICAgIH1cbiAgICBpZiAoTlBDR19JTkNMVURFRCAmJiBtYXRjaCAmJiBtYXRjaC5sZW5ndGggPiAxKSB7XG4gICAgICAvLyBGaXggYnJvd3NlcnMgd2hvc2UgYGV4ZWNgIG1ldGhvZHMgZG9uJ3QgY29uc2lzdGVudGx5IHJldHVybiBgdW5kZWZpbmVkYFxuICAgICAgLy8gZm9yIE5QQ0csIGxpa2UgSUU4LiBOT1RFOiBUaGlzIGRvZXNuJyB3b3JrIGZvciAvKC4/KT8vXG4gICAgICBuYXRpdmVSZXBsYWNlLmNhbGwobWF0Y2hbMF0sIHJlQ29weSwgZnVuY3Rpb24gKCkge1xuICAgICAgICBmb3IgKGkgPSAxOyBpIDwgYXJndW1lbnRzLmxlbmd0aCAtIDI7IGkrKykge1xuICAgICAgICAgIGlmIChhcmd1bWVudHNbaV0gPT09IHVuZGVmaW5lZCkgbWF0Y2hbaV0gPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHJldHVybiBtYXRjaDtcbiAgfTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSBwYXRjaGVkRXhlYztcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBleGVjID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3JlZ2V4cC1leGVjJyk7XG5cbiQoeyB0YXJnZXQ6ICdSZWdFeHAnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiAvLi8uZXhlYyAhPT0gZXhlYyB9LCB7XG4gIGV4ZWM6IGV4ZWNcbn0pO1xuIiwgIid1c2Ugc3RyaWN0Jztcbi8vIFRPRE86IFJlbW92ZSBmcm9tIGBjb3JlLWpzQDRgIHNpbmNlIGl0J3MgbW92ZWQgdG8gZW50cnkgcG9pbnRzXG5yZXF1aXJlKCcuLi9tb2R1bGVzL2VzLnJlZ2V4cC5leGVjJyk7XG52YXIgcmVkZWZpbmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUnKTtcbnZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xudmFyIHJlZ2V4cEV4ZWMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVnZXhwLWV4ZWMnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG5cbnZhciBTUEVDSUVTID0gd2VsbEtub3duU3ltYm9sKCdzcGVjaWVzJyk7XG5cbnZhciBSRVBMQUNFX1NVUFBPUlRTX05BTUVEX0dST1VQUyA9ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIC8vICNyZXBsYWNlIG5lZWRzIGJ1aWx0LWluIHN1cHBvcnQgZm9yIG5hbWVkIGdyb3Vwcy5cbiAgLy8gI21hdGNoIHdvcmtzIGZpbmUgYmVjYXVzZSBpdCBqdXN0IHJldHVybiB0aGUgZXhlYyByZXN1bHRzLCBldmVuIGlmIGl0IGhhc1xuICAvLyBhIFwiZ3JvcHNcIiBwcm9wZXJ0eS5cbiAgdmFyIHJlID0gLy4vO1xuICByZS5leGVjID0gZnVuY3Rpb24gKCkge1xuICAgIHZhciByZXN1bHQgPSBbXTtcbiAgICByZXN1bHQuZ3JvdXBzID0geyBhOiAnNycgfTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9O1xuICByZXR1cm4gJycucmVwbGFjZShyZSwgJyQ8YT4nKSAhPT0gJzcnO1xufSk7XG5cbi8vIElFIDw9IDExIHJlcGxhY2VzICQwIHdpdGggdGhlIHdob2xlIG1hdGNoLCBhcyBpZiBpdCB3YXMgJCZcbi8vIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzYwMjQ2NjYvZ2V0dGluZy1pZS10by1yZXBsYWNlLWEtcmVnZXgtd2l0aC10aGUtbGl0ZXJhbC1zdHJpbmctMFxudmFyIFJFUExBQ0VfS0VFUFNfJDAgPSAoZnVuY3Rpb24gKCkge1xuICByZXR1cm4gJ2EnLnJlcGxhY2UoLy4vLCAnJDAnKSA9PT0gJyQwJztcbn0pKCk7XG5cbnZhciBSRVBMQUNFID0gd2VsbEtub3duU3ltYm9sKCdyZXBsYWNlJyk7XG4vLyBTYWZhcmkgPD0gMTMuMC4zKD8pIHN1YnN0aXR1dGVzIG50aCBjYXB0dXJlIHdoZXJlIG4+bSB3aXRoIGFuIGVtcHR5IHN0cmluZ1xudmFyIFJFR0VYUF9SRVBMQUNFX1NVQlNUSVRVVEVTX1VOREVGSU5FRF9DQVBUVVJFID0gKGZ1bmN0aW9uICgpIHtcbiAgaWYgKC8uL1tSRVBMQUNFXSkge1xuICAgIHJldHVybiAvLi9bUkVQTEFDRV0oJ2EnLCAnJDAnKSA9PT0gJyc7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufSkoKTtcblxuLy8gQ2hyb21lIDUxIGhhcyBhIGJ1Z2d5IFwic3BsaXRcIiBpbXBsZW1lbnRhdGlvbiB3aGVuIFJlZ0V4cCNleGVjICE9PSBuYXRpdmVFeGVjXG4vLyBXZWV4IEpTIGhhcyBmcm96ZW4gYnVpbHQtaW4gcHJvdG90eXBlcywgc28gdXNlIHRyeSAvIGNhdGNoIHdyYXBwZXJcbnZhciBTUExJVF9XT1JLU19XSVRIX09WRVJXUklUVEVOX0VYRUMgPSAhZmFpbHMoZnVuY3Rpb24gKCkge1xuICB2YXIgcmUgPSAvKD86KS87XG4gIHZhciBvcmlnaW5hbEV4ZWMgPSByZS5leGVjO1xuICByZS5leGVjID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gb3JpZ2luYWxFeGVjLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7IH07XG4gIHZhciByZXN1bHQgPSAnYWInLnNwbGl0KHJlKTtcbiAgcmV0dXJuIHJlc3VsdC5sZW5ndGggIT09IDIgfHwgcmVzdWx0WzBdICE9PSAnYScgfHwgcmVzdWx0WzFdICE9PSAnYic7XG59KTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoS0VZLCBsZW5ndGgsIGV4ZWMsIHNoYW0pIHtcbiAgdmFyIFNZTUJPTCA9IHdlbGxLbm93blN5bWJvbChLRVkpO1xuXG4gIHZhciBERUxFR0FURVNfVE9fU1lNQk9MID0gIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICAvLyBTdHJpbmcgbWV0aG9kcyBjYWxsIHN5bWJvbC1uYW1lZCBSZWdFcCBtZXRob2RzXG4gICAgdmFyIE8gPSB7fTtcbiAgICBPW1NZTUJPTF0gPSBmdW5jdGlvbiAoKSB7IHJldHVybiA3OyB9O1xuICAgIHJldHVybiAnJ1tLRVldKE8pICE9IDc7XG4gIH0pO1xuXG4gIHZhciBERUxFR0FURVNfVE9fRVhFQyA9IERFTEVHQVRFU19UT19TWU1CT0wgJiYgIWZhaWxzKGZ1bmN0aW9uICgpIHtcbiAgICAvLyBTeW1ib2wtbmFtZWQgUmVnRXhwIG1ldGhvZHMgY2FsbCAuZXhlY1xuICAgIHZhciBleGVjQ2FsbGVkID0gZmFsc2U7XG4gICAgdmFyIHJlID0gL2EvO1xuXG4gICAgaWYgKEtFWSA9PT0gJ3NwbGl0Jykge1xuICAgICAgLy8gV2UgY2FuJ3QgdXNlIHJlYWwgcmVnZXggaGVyZSBzaW5jZSBpdCBjYXVzZXMgZGVvcHRpbWl6YXRpb25cbiAgICAgIC8vIGFuZCBzZXJpb3VzIHBlcmZvcm1hbmNlIGRlZ3JhZGF0aW9uIGluIFY4XG4gICAgICAvLyBodHRwczovL2dpdGh1Yi5jb20vemxvaXJvY2svY29yZS1qcy9pc3N1ZXMvMzA2XG4gICAgICByZSA9IHt9O1xuICAgICAgLy8gUmVnRXhwW0BAc3BsaXRdIGRvZXNuJ3QgY2FsbCB0aGUgcmVnZXgncyBleGVjIG1ldGhvZCwgYnV0IGZpcnN0IGNyZWF0ZXNcbiAgICAgIC8vIGEgbmV3IG9uZS4gV2UgbmVlZCB0byByZXR1cm4gdGhlIHBhdGNoZWQgcmVnZXggd2hlbiBjcmVhdGluZyB0aGUgbmV3IG9uZS5cbiAgICAgIHJlLmNvbnN0cnVjdG9yID0ge307XG4gICAgICByZS5jb25zdHJ1Y3RvcltTUEVDSUVTXSA9IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHJlOyB9O1xuICAgICAgcmUuZmxhZ3MgPSAnJztcbiAgICAgIHJlW1NZTUJPTF0gPSAvLi9bU1lNQk9MXTtcbiAgICB9XG5cbiAgICByZS5leGVjID0gZnVuY3Rpb24gKCkgeyBleGVjQ2FsbGVkID0gdHJ1ZTsgcmV0dXJuIG51bGw7IH07XG5cbiAgICByZVtTWU1CT0xdKCcnKTtcbiAgICByZXR1cm4gIWV4ZWNDYWxsZWQ7XG4gIH0pO1xuXG4gIGlmIChcbiAgICAhREVMRUdBVEVTX1RPX1NZTUJPTCB8fFxuICAgICFERUxFR0FURVNfVE9fRVhFQyB8fFxuICAgIChLRVkgPT09ICdyZXBsYWNlJyAmJiAhKFxuICAgICAgUkVQTEFDRV9TVVBQT1JUU19OQU1FRF9HUk9VUFMgJiZcbiAgICAgIFJFUExBQ0VfS0VFUFNfJDAgJiZcbiAgICAgICFSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRVxuICAgICkpIHx8XG4gICAgKEtFWSA9PT0gJ3NwbGl0JyAmJiAhU1BMSVRfV09SS1NfV0lUSF9PVkVSV1JJVFRFTl9FWEVDKVxuICApIHtcbiAgICB2YXIgbmF0aXZlUmVnRXhwTWV0aG9kID0gLy4vW1NZTUJPTF07XG4gICAgdmFyIG1ldGhvZHMgPSBleGVjKFNZTUJPTCwgJydbS0VZXSwgZnVuY3Rpb24gKG5hdGl2ZU1ldGhvZCwgcmVnZXhwLCBzdHIsIGFyZzIsIGZvcmNlU3RyaW5nTWV0aG9kKSB7XG4gICAgICBpZiAocmVnZXhwLmV4ZWMgPT09IHJlZ2V4cEV4ZWMpIHtcbiAgICAgICAgaWYgKERFTEVHQVRFU19UT19TWU1CT0wgJiYgIWZvcmNlU3RyaW5nTWV0aG9kKSB7XG4gICAgICAgICAgLy8gVGhlIG5hdGl2ZSBTdHJpbmcgbWV0aG9kIGFscmVhZHkgZGVsZWdhdGVzIHRvIEBAbWV0aG9kICh0aGlzXG4gICAgICAgICAgLy8gcG9seWZpbGxlZCBmdW5jdGlvbiksIGxlYXNpbmcgdG8gaW5maW5pdGUgcmVjdXJzaW9uLlxuICAgICAgICAgIC8vIFdlIGF2b2lkIGl0IGJ5IGRpcmVjdGx5IGNhbGxpbmcgdGhlIG5hdGl2ZSBAQG1ldGhvZCBtZXRob2QuXG4gICAgICAgICAgcmV0dXJuIHsgZG9uZTogdHJ1ZSwgdmFsdWU6IG5hdGl2ZVJlZ0V4cE1ldGhvZC5jYWxsKHJlZ2V4cCwgc3RyLCBhcmcyKSB9O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IGRvbmU6IHRydWUsIHZhbHVlOiBuYXRpdmVNZXRob2QuY2FsbChzdHIsIHJlZ2V4cCwgYXJnMikgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7IGRvbmU6IGZhbHNlIH07XG4gICAgfSwge1xuICAgICAgUkVQTEFDRV9LRUVQU18kMDogUkVQTEFDRV9LRUVQU18kMCxcbiAgICAgIFJFR0VYUF9SRVBMQUNFX1NVQlNUSVRVVEVTX1VOREVGSU5FRF9DQVBUVVJFOiBSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRVxuICAgIH0pO1xuICAgIHZhciBzdHJpbmdNZXRob2QgPSBtZXRob2RzWzBdO1xuICAgIHZhciByZWdleE1ldGhvZCA9IG1ldGhvZHNbMV07XG5cbiAgICByZWRlZmluZShTdHJpbmcucHJvdG90eXBlLCBLRVksIHN0cmluZ01ldGhvZCk7XG4gICAgcmVkZWZpbmUoUmVnRXhwLnByb3RvdHlwZSwgU1lNQk9MLCBsZW5ndGggPT0gMlxuICAgICAgLy8gMjEuMi41LjggUmVnRXhwLnByb3RvdHlwZVtAQHJlcGxhY2VdKHN0cmluZywgcmVwbGFjZVZhbHVlKVxuICAgICAgLy8gMjEuMi41LjExIFJlZ0V4cC5wcm90b3R5cGVbQEBzcGxpdF0oc3RyaW5nLCBsaW1pdClcbiAgICAgID8gZnVuY3Rpb24gKHN0cmluZywgYXJnKSB7IHJldHVybiByZWdleE1ldGhvZC5jYWxsKHN0cmluZywgdGhpcywgYXJnKTsgfVxuICAgICAgLy8gMjEuMi41LjYgUmVnRXhwLnByb3RvdHlwZVtAQG1hdGNoXShzdHJpbmcpXG4gICAgICAvLyAyMS4yLjUuOSBSZWdFeHAucHJvdG90eXBlW0BAc2VhcmNoXShzdHJpbmcpXG4gICAgICA6IGZ1bmN0aW9uIChzdHJpbmcpIHsgcmV0dXJuIHJlZ2V4TWV0aG9kLmNhbGwoc3RyaW5nLCB0aGlzKTsgfVxuICAgICk7XG4gIH1cblxuICBpZiAoc2hhbSkgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFJlZ0V4cC5wcm90b3R5cGVbU1lNQk9MXSwgJ3NoYW0nLCB0cnVlKTtcbn07XG4iLCAidmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuL2NsYXNzb2YtcmF3Jyk7XG52YXIgcmVnZXhwRXhlYyA9IHJlcXVpcmUoJy4vcmVnZXhwLWV4ZWMnKTtcblxuLy8gYFJlZ0V4cEV4ZWNgIGFic3RyYWN0IG9wZXJhdGlvblxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVnZXhwZXhlY1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoUiwgUykge1xuICB2YXIgZXhlYyA9IFIuZXhlYztcbiAgaWYgKHR5cGVvZiBleGVjID09PSAnZnVuY3Rpb24nKSB7XG4gICAgdmFyIHJlc3VsdCA9IGV4ZWMuY2FsbChSLCBTKTtcbiAgICBpZiAodHlwZW9mIHJlc3VsdCAhPT0gJ29iamVjdCcpIHtcbiAgICAgIHRocm93IFR5cGVFcnJvcignUmVnRXhwIGV4ZWMgbWV0aG9kIHJldHVybmVkIHNvbWV0aGluZyBvdGhlciB0aGFuIGFuIE9iamVjdCBvciBudWxsJyk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG4gIH1cblxuICBpZiAoY2xhc3NvZihSKSAhPT0gJ1JlZ0V4cCcpIHtcbiAgICB0aHJvdyBUeXBlRXJyb3IoJ1JlZ0V4cCNleGVjIGNhbGxlZCBvbiBpbmNvbXBhdGlibGUgcmVjZWl2ZXInKTtcbiAgfVxuXG4gIHJldHVybiByZWdleHBFeGVjLmNhbGwoUiwgUyk7XG59O1xuXG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIGZpeFJlZ0V4cFdlbGxLbm93blN5bWJvbExvZ2ljID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZpeC1yZWdleHAtd2VsbC1rbm93bi1zeW1ib2wtbG9naWMnKTtcbnZhciBhbk9iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1vYmplY3QnKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xudmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG52YXIgYWR2YW5jZVN0cmluZ0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2FkdmFuY2Utc3RyaW5nLWluZGV4Jyk7XG52YXIgcmVnRXhwRXhlYyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9yZWdleHAtZXhlYy1hYnN0cmFjdCcpO1xuXG52YXIgbWF4ID0gTWF0aC5tYXg7XG52YXIgbWluID0gTWF0aC5taW47XG52YXIgZmxvb3IgPSBNYXRoLmZsb29yO1xudmFyIFNVQlNUSVRVVElPTl9TWU1CT0xTID0gL1xcJChbJCYnYF18XFxkXFxkP3w8W14+XSo+KS9nO1xudmFyIFNVQlNUSVRVVElPTl9TWU1CT0xTX05PX05BTUVEID0gL1xcJChbJCYnYF18XFxkXFxkPykvZztcblxudmFyIG1heWJlVG9TdHJpbmcgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGl0ID09PSB1bmRlZmluZWQgPyBpdCA6IFN0cmluZyhpdCk7XG59O1xuXG4vLyBAQHJlcGxhY2UgbG9naWNcbmZpeFJlZ0V4cFdlbGxLbm93blN5bWJvbExvZ2ljKCdyZXBsYWNlJywgMiwgZnVuY3Rpb24gKFJFUExBQ0UsIG5hdGl2ZVJlcGxhY2UsIG1heWJlQ2FsbE5hdGl2ZSwgcmVhc29uKSB7XG4gIHZhciBSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRSA9IHJlYXNvbi5SRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRTtcbiAgdmFyIFJFUExBQ0VfS0VFUFNfJDAgPSByZWFzb24uUkVQTEFDRV9LRUVQU18kMDtcbiAgdmFyIFVOU0FGRV9TVUJTVElUVVRFID0gUkVHRVhQX1JFUExBQ0VfU1VCU1RJVFVURVNfVU5ERUZJTkVEX0NBUFRVUkUgPyAnJCcgOiAnJDAnO1xuXG4gIHJldHVybiBbXG4gICAgLy8gYFN0cmluZy5wcm90b3R5cGUucmVwbGFjZWAgbWV0aG9kXG4gICAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlXG4gICAgZnVuY3Rpb24gcmVwbGFjZShzZWFyY2hWYWx1ZSwgcmVwbGFjZVZhbHVlKSB7XG4gICAgICB2YXIgTyA9IHJlcXVpcmVPYmplY3RDb2VyY2libGUodGhpcyk7XG4gICAgICB2YXIgcmVwbGFjZXIgPSBzZWFyY2hWYWx1ZSA9PSB1bmRlZmluZWQgPyB1bmRlZmluZWQgOiBzZWFyY2hWYWx1ZVtSRVBMQUNFXTtcbiAgICAgIHJldHVybiByZXBsYWNlciAhPT0gdW5kZWZpbmVkXG4gICAgICAgID8gcmVwbGFjZXIuY2FsbChzZWFyY2hWYWx1ZSwgTywgcmVwbGFjZVZhbHVlKVxuICAgICAgICA6IG5hdGl2ZVJlcGxhY2UuY2FsbChTdHJpbmcoTyksIHNlYXJjaFZhbHVlLCByZXBsYWNlVmFsdWUpO1xuICAgIH0sXG4gICAgLy8gYFJlZ0V4cC5wcm90b3R5cGVbQEByZXBsYWNlXWAgbWV0aG9kXG4gICAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtcmVnZXhwLnByb3RvdHlwZS1AQHJlcGxhY2VcbiAgICBmdW5jdGlvbiAocmVnZXhwLCByZXBsYWNlVmFsdWUpIHtcbiAgICAgIGlmIChcbiAgICAgICAgKCFSRUdFWFBfUkVQTEFDRV9TVUJTVElUVVRFU19VTkRFRklORURfQ0FQVFVSRSAmJiBSRVBMQUNFX0tFRVBTXyQwKSB8fFxuICAgICAgICAodHlwZW9mIHJlcGxhY2VWYWx1ZSA9PT0gJ3N0cmluZycgJiYgcmVwbGFjZVZhbHVlLmluZGV4T2YoVU5TQUZFX1NVQlNUSVRVVEUpID09PSAtMSlcbiAgICAgICkge1xuICAgICAgICB2YXIgcmVzID0gbWF5YmVDYWxsTmF0aXZlKG5hdGl2ZVJlcGxhY2UsIHJlZ2V4cCwgdGhpcywgcmVwbGFjZVZhbHVlKTtcbiAgICAgICAgaWYgKHJlcy5kb25lKSByZXR1cm4gcmVzLnZhbHVlO1xuICAgICAgfVxuXG4gICAgICB2YXIgcnggPSBhbk9iamVjdChyZWdleHApO1xuICAgICAgdmFyIFMgPSBTdHJpbmcodGhpcyk7XG5cbiAgICAgIHZhciBmdW5jdGlvbmFsUmVwbGFjZSA9IHR5cGVvZiByZXBsYWNlVmFsdWUgPT09ICdmdW5jdGlvbic7XG4gICAgICBpZiAoIWZ1bmN0aW9uYWxSZXBsYWNlKSByZXBsYWNlVmFsdWUgPSBTdHJpbmcocmVwbGFjZVZhbHVlKTtcblxuICAgICAgdmFyIGdsb2JhbCA9IHJ4Lmdsb2JhbDtcbiAgICAgIGlmIChnbG9iYWwpIHtcbiAgICAgICAgdmFyIGZ1bGxVbmljb2RlID0gcngudW5pY29kZTtcbiAgICAgICAgcngubGFzdEluZGV4ID0gMDtcbiAgICAgIH1cbiAgICAgIHZhciByZXN1bHRzID0gW107XG4gICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICB2YXIgcmVzdWx0ID0gcmVnRXhwRXhlYyhyeCwgUyk7XG4gICAgICAgIGlmIChyZXN1bHQgPT09IG51bGwpIGJyZWFrO1xuXG4gICAgICAgIHJlc3VsdHMucHVzaChyZXN1bHQpO1xuICAgICAgICBpZiAoIWdsb2JhbCkgYnJlYWs7XG5cbiAgICAgICAgdmFyIG1hdGNoU3RyID0gU3RyaW5nKHJlc3VsdFswXSk7XG4gICAgICAgIGlmIChtYXRjaFN0ciA9PT0gJycpIHJ4Lmxhc3RJbmRleCA9IGFkdmFuY2VTdHJpbmdJbmRleChTLCB0b0xlbmd0aChyeC5sYXN0SW5kZXgpLCBmdWxsVW5pY29kZSk7XG4gICAgICB9XG5cbiAgICAgIHZhciBhY2N1bXVsYXRlZFJlc3VsdCA9ICcnO1xuICAgICAgdmFyIG5leHRTb3VyY2VQb3NpdGlvbiA9IDA7XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHJlc3VsdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzdWx0ID0gcmVzdWx0c1tpXTtcblxuICAgICAgICB2YXIgbWF0Y2hlZCA9IFN0cmluZyhyZXN1bHRbMF0pO1xuICAgICAgICB2YXIgcG9zaXRpb24gPSBtYXgobWluKHRvSW50ZWdlcihyZXN1bHQuaW5kZXgpLCBTLmxlbmd0aCksIDApO1xuICAgICAgICB2YXIgY2FwdHVyZXMgPSBbXTtcbiAgICAgICAgLy8gTk9URTogVGhpcyBpcyBlcXVpdmFsZW50IHRvXG4gICAgICAgIC8vICAgY2FwdHVyZXMgPSByZXN1bHQuc2xpY2UoMSkubWFwKG1heWJlVG9TdHJpbmcpXG4gICAgICAgIC8vIGJ1dCBmb3Igc29tZSByZWFzb24gYG5hdGl2ZVNsaWNlLmNhbGwocmVzdWx0LCAxLCByZXN1bHQubGVuZ3RoKWAgKGNhbGxlZCBpblxuICAgICAgICAvLyB0aGUgc2xpY2UgcG9seWZpbGwgd2hlbiBzbGljaW5nIG5hdGl2ZSBhcnJheXMpIFwiZG9lc24ndCB3b3JrXCIgaW4gc2FmYXJpIDkgYW5kXG4gICAgICAgIC8vIGNhdXNlcyBhIGNyYXNoIChodHRwczovL3Bhc3RlYmluLmNvbS9OMjFRemVRQSkgd2hlbiB0cnlpbmcgdG8gZGVidWcgaXQuXG4gICAgICAgIGZvciAodmFyIGogPSAxOyBqIDwgcmVzdWx0Lmxlbmd0aDsgaisrKSBjYXB0dXJlcy5wdXNoKG1heWJlVG9TdHJpbmcocmVzdWx0W2pdKSk7XG4gICAgICAgIHZhciBuYW1lZENhcHR1cmVzID0gcmVzdWx0Lmdyb3VwcztcbiAgICAgICAgaWYgKGZ1bmN0aW9uYWxSZXBsYWNlKSB7XG4gICAgICAgICAgdmFyIHJlcGxhY2VyQXJncyA9IFttYXRjaGVkXS5jb25jYXQoY2FwdHVyZXMsIHBvc2l0aW9uLCBTKTtcbiAgICAgICAgICBpZiAobmFtZWRDYXB0dXJlcyAhPT0gdW5kZWZpbmVkKSByZXBsYWNlckFyZ3MucHVzaChuYW1lZENhcHR1cmVzKTtcbiAgICAgICAgICB2YXIgcmVwbGFjZW1lbnQgPSBTdHJpbmcocmVwbGFjZVZhbHVlLmFwcGx5KHVuZGVmaW5lZCwgcmVwbGFjZXJBcmdzKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmVwbGFjZW1lbnQgPSBnZXRTdWJzdGl0dXRpb24obWF0Y2hlZCwgUywgcG9zaXRpb24sIGNhcHR1cmVzLCBuYW1lZENhcHR1cmVzLCByZXBsYWNlVmFsdWUpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwb3NpdGlvbiA+PSBuZXh0U291cmNlUG9zaXRpb24pIHtcbiAgICAgICAgICBhY2N1bXVsYXRlZFJlc3VsdCArPSBTLnNsaWNlKG5leHRTb3VyY2VQb3NpdGlvbiwgcG9zaXRpb24pICsgcmVwbGFjZW1lbnQ7XG4gICAgICAgICAgbmV4dFNvdXJjZVBvc2l0aW9uID0gcG9zaXRpb24gKyBtYXRjaGVkLmxlbmd0aDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIGFjY3VtdWxhdGVkUmVzdWx0ICsgUy5zbGljZShuZXh0U291cmNlUG9zaXRpb24pO1xuICAgIH1cbiAgXTtcblxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1nZXRzdWJzdGl0dXRpb25cbiAgZnVuY3Rpb24gZ2V0U3Vic3RpdHV0aW9uKG1hdGNoZWQsIHN0ciwgcG9zaXRpb24sIGNhcHR1cmVzLCBuYW1lZENhcHR1cmVzLCByZXBsYWNlbWVudCkge1xuICAgIHZhciB0YWlsUG9zID0gcG9zaXRpb24gKyBtYXRjaGVkLmxlbmd0aDtcbiAgICB2YXIgbSA9IGNhcHR1cmVzLmxlbmd0aDtcbiAgICB2YXIgc3ltYm9scyA9IFNVQlNUSVRVVElPTl9TWU1CT0xTX05PX05BTUVEO1xuICAgIGlmIChuYW1lZENhcHR1cmVzICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIG5hbWVkQ2FwdHVyZXMgPSB0b09iamVjdChuYW1lZENhcHR1cmVzKTtcbiAgICAgIHN5bWJvbHMgPSBTVUJTVElUVVRJT05fU1lNQk9MUztcbiAgICB9XG4gICAgcmV0dXJuIG5hdGl2ZVJlcGxhY2UuY2FsbChyZXBsYWNlbWVudCwgc3ltYm9scywgZnVuY3Rpb24gKG1hdGNoLCBjaCkge1xuICAgICAgdmFyIGNhcHR1cmU7XG4gICAgICBzd2l0Y2ggKGNoLmNoYXJBdCgwKSkge1xuICAgICAgICBjYXNlICckJzogcmV0dXJuICckJztcbiAgICAgICAgY2FzZSAnJic6IHJldHVybiBtYXRjaGVkO1xuICAgICAgICBjYXNlICdgJzogcmV0dXJuIHN0ci5zbGljZSgwLCBwb3NpdGlvbik7XG4gICAgICAgIGNhc2UgXCInXCI6IHJldHVybiBzdHIuc2xpY2UodGFpbFBvcyk7XG4gICAgICAgIGNhc2UgJzwnOlxuICAgICAgICAgIGNhcHR1cmUgPSBuYW1lZENhcHR1cmVzW2NoLnNsaWNlKDEsIC0xKV07XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6IC8vIFxcZFxcZD9cbiAgICAgICAgICB2YXIgbiA9ICtjaDtcbiAgICAgICAgICBpZiAobiA9PT0gMCkgcmV0dXJuIG1hdGNoO1xuICAgICAgICAgIGlmIChuID4gbSkge1xuICAgICAgICAgICAgdmFyIGYgPSBmbG9vcihuIC8gMTApO1xuICAgICAgICAgICAgaWYgKGYgPT09IDApIHJldHVybiBtYXRjaDtcbiAgICAgICAgICAgIGlmIChmIDw9IG0pIHJldHVybiBjYXB0dXJlc1tmIC0gMV0gPT09IHVuZGVmaW5lZCA/IGNoLmNoYXJBdCgxKSA6IGNhcHR1cmVzW2YgLSAxXSArIGNoLmNoYXJBdCgxKTtcbiAgICAgICAgICAgIHJldHVybiBtYXRjaDtcbiAgICAgICAgICB9XG4gICAgICAgICAgY2FwdHVyZSA9IGNhcHR1cmVzW24gLSAxXTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjYXB0dXJlID09PSB1bmRlZmluZWQgPyAnJyA6IGNhcHR1cmU7XG4gICAgfSk7XG4gIH1cbn0pO1xuIiwgIi8vIGEgc3RyaW5nIG9mIGFsbCB2YWxpZCB1bmljb2RlIHdoaXRlc3BhY2VzXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbWF4LWxlblxubW9kdWxlLmV4cG9ydHMgPSAnXFx1MDAwOVxcdTAwMEFcXHUwMDBCXFx1MDAwQ1xcdTAwMERcXHUwMDIwXFx1MDBBMFxcdTE2ODBcXHUyMDAwXFx1MjAwMVxcdTIwMDJcXHUyMDAzXFx1MjAwNFxcdTIwMDVcXHUyMDA2XFx1MjAwN1xcdTIwMDhcXHUyMDA5XFx1MjAwQVxcdTIwMkZcXHUyMDVGXFx1MzAwMFxcdTIwMjhcXHUyMDI5XFx1RkVGRic7XG4iLCAidmFyIHJlcXVpcmVPYmplY3RDb2VyY2libGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVxdWlyZS1vYmplY3QtY29lcmNpYmxlJyk7XG52YXIgd2hpdGVzcGFjZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvd2hpdGVzcGFjZXMnKTtcblxudmFyIHdoaXRlc3BhY2UgPSAnWycgKyB3aGl0ZXNwYWNlcyArICddJztcbnZhciBsdHJpbSA9IFJlZ0V4cCgnXicgKyB3aGl0ZXNwYWNlICsgd2hpdGVzcGFjZSArICcqJyk7XG52YXIgcnRyaW0gPSBSZWdFeHAod2hpdGVzcGFjZSArIHdoaXRlc3BhY2UgKyAnKiQnKTtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltLCB0cmltU3RhcnQsIHRyaW1FbmQsIHRyaW1MZWZ0LCB0cmltUmlnaHQgfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoJHRoaXMpIHtcbiAgICB2YXIgc3RyaW5nID0gU3RyaW5nKHJlcXVpcmVPYmplY3RDb2VyY2libGUoJHRoaXMpKTtcbiAgICBpZiAoVFlQRSAmIDEpIHN0cmluZyA9IHN0cmluZy5yZXBsYWNlKGx0cmltLCAnJyk7XG4gICAgaWYgKFRZUEUgJiAyKSBzdHJpbmcgPSBzdHJpbmcucmVwbGFjZShydHJpbSwgJycpO1xuICAgIHJldHVybiBzdHJpbmc7XG4gIH07XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltTGVmdCwgdHJpbVN0YXJ0IH1gIG1ldGhvZHNcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtc3RyaW5nLnByb3RvdHlwZS50cmltc3RhcnRcbiAgc3RhcnQ6IGNyZWF0ZU1ldGhvZCgxKSxcbiAgLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltUmlnaHQsIHRyaW1FbmQgfWAgbWV0aG9kc1xuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1lbmRcbiAgZW5kOiBjcmVhdGVNZXRob2QoMiksXG4gIC8vIGBTdHJpbmcucHJvdG90eXBlLnRyaW1gIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1cbiAgdHJpbTogY3JlYXRlTWV0aG9kKDMpXG59O1xuIiwgInZhciBmYWlscyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9mYWlscycpO1xudmFyIHdoaXRlc3BhY2VzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3doaXRlc3BhY2VzJyk7XG5cbnZhciBub24gPSAnXFx1MjAwQlxcdTAwODVcXHUxODBFJztcblxuLy8gY2hlY2sgdGhhdCBhIG1ldGhvZCB3b3JrcyB3aXRoIHRoZSBjb3JyZWN0IGxpc3Rcbi8vIG9mIHdoaXRlc3BhY2VzIGFuZCBoYXMgYSBjb3JyZWN0IG5hbWVcbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKE1FVEhPRF9OQU1FKSB7XG4gIHJldHVybiBmYWlscyhmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuICEhd2hpdGVzcGFjZXNbTUVUSE9EX05BTUVdKCkgfHwgbm9uW01FVEhPRF9OQU1FXSgpICE9IG5vbiB8fCB3aGl0ZXNwYWNlc1tNRVRIT0RfTkFNRV0ubmFtZSAhPT0gTUVUSE9EX05BTUU7XG4gIH0pO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciAkdHJpbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbScpLnRyaW07XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUudHJpbWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1zdHJpbmcucHJvdG90eXBlLnRyaW1cbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBmb3JjZWRTdHJpbmdUcmltTWV0aG9kKCd0cmltJykgfSwge1xuICB0cmltOiBmdW5jdGlvbiB0cmltKCkge1xuICAgIHJldHVybiAkdHJpbSh0aGlzKTtcbiAgfVxufSk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyICQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZXhwb3J0Jyk7XG52YXIgJHRyaW1FbmQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc3RyaW5nLXRyaW0nKS5lbmQ7XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxudmFyIEZPUkNFRCA9IGZvcmNlZFN0cmluZ1RyaW1NZXRob2QoJ3RyaW1FbmQnKTtcblxudmFyIHRyaW1FbmQgPSBGT1JDRUQgPyBmdW5jdGlvbiB0cmltRW5kKCkge1xuICByZXR1cm4gJHRyaW1FbmQodGhpcyk7XG59IDogJycudHJpbUVuZDtcblxuLy8gYFN0cmluZy5wcm90b3R5cGUueyB0cmltRW5kLCB0cmltUmlnaHQgfWAgbWV0aG9kc1xuLy8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvZWNtYXNjcmlwdC1zdHJpbmctbGVmdC1yaWdodC10cmltXG4kKHsgdGFyZ2V0OiAnU3RyaW5nJywgcHJvdG86IHRydWUsIGZvcmNlZDogRk9SQ0VEIH0sIHtcbiAgdHJpbUVuZDogdHJpbUVuZCxcbiAgdHJpbVJpZ2h0OiB0cmltRW5kXG59KTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciAkdHJpbVN0YXJ0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3N0cmluZy10cmltJykuc3RhcnQ7XG52YXIgZm9yY2VkU3RyaW5nVHJpbU1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9zdHJpbmctdHJpbS1mb3JjZWQnKTtcblxudmFyIEZPUkNFRCA9IGZvcmNlZFN0cmluZ1RyaW1NZXRob2QoJ3RyaW1TdGFydCcpO1xuXG52YXIgdHJpbVN0YXJ0ID0gRk9SQ0VEID8gZnVuY3Rpb24gdHJpbVN0YXJ0KCkge1xuICByZXR1cm4gJHRyaW1TdGFydCh0aGlzKTtcbn0gOiAnJy50cmltU3RhcnQ7XG5cbi8vIGBTdHJpbmcucHJvdG90eXBlLnsgdHJpbVN0YXJ0LCB0cmltTGVmdCB9YCBtZXRob2RzXG4vLyBodHRwczovL2dpdGh1Yi5jb20vdGMzOS9lY21hc2NyaXB0LXN0cmluZy1sZWZ0LXJpZ2h0LXRyaW1cbiQoeyB0YXJnZXQ6ICdTdHJpbmcnLCBwcm90bzogdHJ1ZSwgZm9yY2VkOiBGT1JDRUQgfSwge1xuICB0cmltU3RhcnQ6IHRyaW1TdGFydCxcbiAgdHJpbUxlZnQ6IHRyaW1TdGFydFxufSk7XG4iLCAidmFyIHdlbGxLbm93blN5bWJvbCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy93ZWxsLWtub3duLXN5bWJvbCcpO1xuXG52YXIgSVRFUkFUT1IgPSB3ZWxsS25vd25TeW1ib2woJ2l0ZXJhdG9yJyk7XG52YXIgU0FGRV9DTE9TSU5HID0gZmFsc2U7XG5cbnRyeSB7XG4gIHZhciBjYWxsZWQgPSAwO1xuICB2YXIgaXRlcmF0b3JXaXRoUmV0dXJuID0ge1xuICAgIG5leHQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgIHJldHVybiB7IGRvbmU6ICEhY2FsbGVkKysgfTtcbiAgICB9LFxuICAgICdyZXR1cm4nOiBmdW5jdGlvbiAoKSB7XG4gICAgICBTQUZFX0NMT1NJTkcgPSB0cnVlO1xuICAgIH1cbiAgfTtcbiAgaXRlcmF0b3JXaXRoUmV0dXJuW0lURVJBVE9SXSA9IGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXRocm93LWxpdGVyYWxcbiAgQXJyYXkuZnJvbShpdGVyYXRvcldpdGhSZXR1cm4sIGZ1bmN0aW9uICgpIHsgdGhyb3cgMjsgfSk7XG59IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGV4ZWMsIFNLSVBfQ0xPU0lORykge1xuICBpZiAoIVNLSVBfQ0xPU0lORyAmJiAhU0FGRV9DTE9TSU5HKSByZXR1cm4gZmFsc2U7XG4gIHZhciBJVEVSQVRJT05fU1VQUE9SVCA9IGZhbHNlO1xuICB0cnkge1xuICAgIHZhciBvYmplY3QgPSB7fTtcbiAgICBvYmplY3RbSVRFUkFUT1JdID0gZnVuY3Rpb24gKCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbmV4dDogZnVuY3Rpb24gKCkge1xuICAgICAgICAgIHJldHVybiB7IGRvbmU6IElURVJBVElPTl9TVVBQT1JUID0gdHJ1ZSB9O1xuICAgICAgICB9XG4gICAgICB9O1xuICAgIH07XG4gICAgZXhlYyhvYmplY3QpO1xuICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gIHJldHVybiBJVEVSQVRJT05fU1VQUE9SVDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xudmFyIE5BVElWRV9BUlJBWV9CVUZGRVIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLW5hdGl2ZScpO1xudmFyIERFU0NSSVBUT1JTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Rlc2NyaXB0b3JzJyk7XG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGhhcyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9oYXMnKTtcbnZhciBjbGFzc29mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NsYXNzb2YnKTtcbnZhciBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY3JlYXRlLW5vbi1lbnVtZXJhYmxlLXByb3BlcnR5Jyk7XG52YXIgcmVkZWZpbmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvcmVkZWZpbmUnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5JykuZjtcbnZhciBnZXRQcm90b3R5cGVPZiA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZ2V0LXByb3RvdHlwZS1vZicpO1xudmFyIHNldFByb3RvdHlwZU9mID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1zZXQtcHJvdG90eXBlLW9mJyk7XG52YXIgd2VsbEtub3duU3ltYm9sID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3dlbGwta25vd24tc3ltYm9sJyk7XG52YXIgdWlkID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3VpZCcpO1xuXG52YXIgSW50OEFycmF5ID0gZ2xvYmFsLkludDhBcnJheTtcbnZhciBJbnQ4QXJyYXlQcm90b3R5cGUgPSBJbnQ4QXJyYXkgJiYgSW50OEFycmF5LnByb3RvdHlwZTtcbnZhciBVaW50OENsYW1wZWRBcnJheSA9IGdsb2JhbC5VaW50OENsYW1wZWRBcnJheTtcbnZhciBVaW50OENsYW1wZWRBcnJheVByb3RvdHlwZSA9IFVpbnQ4Q2xhbXBlZEFycmF5ICYmIFVpbnQ4Q2xhbXBlZEFycmF5LnByb3RvdHlwZTtcbnZhciBUeXBlZEFycmF5ID0gSW50OEFycmF5ICYmIGdldFByb3RvdHlwZU9mKEludDhBcnJheSk7XG52YXIgVHlwZWRBcnJheVByb3RvdHlwZSA9IEludDhBcnJheVByb3RvdHlwZSAmJiBnZXRQcm90b3R5cGVPZihJbnQ4QXJyYXlQcm90b3R5cGUpO1xudmFyIE9iamVjdFByb3RvdHlwZSA9IE9iamVjdC5wcm90b3R5cGU7XG52YXIgaXNQcm90b3R5cGVPZiA9IE9iamVjdFByb3RvdHlwZS5pc1Byb3RvdHlwZU9mO1xuXG52YXIgVE9fU1RSSU5HX1RBRyA9IHdlbGxLbm93blN5bWJvbCgndG9TdHJpbmdUYWcnKTtcbnZhciBUWVBFRF9BUlJBWV9UQUcgPSB1aWQoJ1RZUEVEX0FSUkFZX1RBRycpO1xuLy8gRml4aW5nIG5hdGl2ZSB0eXBlZCBhcnJheXMgaW4gT3BlcmEgUHJlc3RvIGNyYXNoZXMgdGhlIGJyb3dzZXIsIHNlZSAjNTk1XG52YXIgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IE5BVElWRV9BUlJBWV9CVUZGRVIgJiYgISFzZXRQcm90b3R5cGVPZiAmJiBjbGFzc29mKGdsb2JhbC5vcGVyYSkgIT09ICdPcGVyYSc7XG52YXIgVFlQRURfQVJSQVlfVEFHX1JFUUlSRUQgPSBmYWxzZTtcbnZhciBOQU1FO1xuXG52YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QgPSB7XG4gIEludDhBcnJheTogMSxcbiAgVWludDhBcnJheTogMSxcbiAgVWludDhDbGFtcGVkQXJyYXk6IDEsXG4gIEludDE2QXJyYXk6IDIsXG4gIFVpbnQxNkFycmF5OiAyLFxuICBJbnQzMkFycmF5OiA0LFxuICBVaW50MzJBcnJheTogNCxcbiAgRmxvYXQzMkFycmF5OiA0LFxuICBGbG9hdDY0QXJyYXk6IDhcbn07XG5cbnZhciBpc1ZpZXcgPSBmdW5jdGlvbiBpc1ZpZXcoaXQpIHtcbiAgdmFyIGtsYXNzID0gY2xhc3NvZihpdCk7XG4gIHJldHVybiBrbGFzcyA9PT0gJ0RhdGFWaWV3JyB8fCBoYXMoVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QsIGtsYXNzKTtcbn07XG5cbnZhciBpc1R5cGVkQXJyYXkgPSBmdW5jdGlvbiAoaXQpIHtcbiAgcmV0dXJuIGlzT2JqZWN0KGl0KSAmJiBoYXMoVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QsIGNsYXNzb2YoaXQpKTtcbn07XG5cbnZhciBhVHlwZWRBcnJheSA9IGZ1bmN0aW9uIChpdCkge1xuICBpZiAoaXNUeXBlZEFycmF5KGl0KSkgcmV0dXJuIGl0O1xuICB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgYSB0eXBlZCBhcnJheScpO1xufTtcblxudmFyIGFUeXBlZEFycmF5Q29uc3RydWN0b3IgPSBmdW5jdGlvbiAoQykge1xuICBpZiAoc2V0UHJvdG90eXBlT2YpIHtcbiAgICBpZiAoaXNQcm90b3R5cGVPZi5jYWxsKFR5cGVkQXJyYXksIEMpKSByZXR1cm4gQztcbiAgfSBlbHNlIGZvciAodmFyIEFSUkFZIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSBpZiAoaGFzKFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0LCBOQU1FKSkge1xuICAgIHZhciBUeXBlZEFycmF5Q29uc3RydWN0b3IgPSBnbG9iYWxbQVJSQVldO1xuICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgKEMgPT09IFR5cGVkQXJyYXlDb25zdHJ1Y3RvciB8fCBpc1Byb3RvdHlwZU9mLmNhbGwoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBDKSkpIHtcbiAgICAgIHJldHVybiBDO1xuICAgIH1cbiAgfSB0aHJvdyBUeXBlRXJyb3IoJ1RhcmdldCBpcyBub3QgYSB0eXBlZCBhcnJheSBjb25zdHJ1Y3RvcicpO1xufTtcblxudmFyIGV4cG9ydFR5cGVkQXJyYXlNZXRob2QgPSBmdW5jdGlvbiAoS0VZLCBwcm9wZXJ0eSwgZm9yY2VkKSB7XG4gIGlmICghREVTQ1JJUFRPUlMpIHJldHVybjtcbiAgaWYgKGZvcmNlZCkgZm9yICh2YXIgQVJSQVkgaW4gVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QpIHtcbiAgICB2YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICBpZiAoVHlwZWRBcnJheUNvbnN0cnVjdG9yICYmIGhhcyhUeXBlZEFycmF5Q29uc3RydWN0b3IucHJvdG90eXBlLCBLRVkpKSB7XG4gICAgICBkZWxldGUgVHlwZWRBcnJheUNvbnN0cnVjdG9yLnByb3RvdHlwZVtLRVldO1xuICAgIH1cbiAgfVxuICBpZiAoIVR5cGVkQXJyYXlQcm90b3R5cGVbS0VZXSB8fCBmb3JjZWQpIHtcbiAgICByZWRlZmluZShUeXBlZEFycmF5UHJvdG90eXBlLCBLRVksIGZvcmNlZCA/IHByb3BlcnR5XG4gICAgICA6IE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgJiYgSW50OEFycmF5UHJvdG90eXBlW0tFWV0gfHwgcHJvcGVydHkpO1xuICB9XG59O1xuXG52YXIgZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCA9IGZ1bmN0aW9uIChLRVksIHByb3BlcnR5LCBmb3JjZWQpIHtcbiAgdmFyIEFSUkFZLCBUeXBlZEFycmF5Q29uc3RydWN0b3I7XG4gIGlmICghREVTQ1JJUFRPUlMpIHJldHVybjtcbiAgaWYgKHNldFByb3RvdHlwZU9mKSB7XG4gICAgaWYgKGZvcmNlZCkgZm9yIChBUlJBWSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICAgICAgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgaGFzKFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgS0VZKSkge1xuICAgICAgICBkZWxldGUgVHlwZWRBcnJheUNvbnN0cnVjdG9yW0tFWV07XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghVHlwZWRBcnJheVtLRVldIHx8IGZvcmNlZCkge1xuICAgICAgLy8gVjggfiBDaHJvbWUgNDktNTAgYCVUeXBlZEFycmF5JWAgbWV0aG9kcyBhcmUgbm9uLXdyaXRhYmxlIG5vbi1jb25maWd1cmFibGVcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiByZWRlZmluZShUeXBlZEFycmF5LCBLRVksIGZvcmNlZCA/IHByb3BlcnR5IDogTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyAmJiBJbnQ4QXJyYXlbS0VZXSB8fCBwcm9wZXJ0eSk7XG4gICAgICB9IGNhdGNoIChlcnJvcikgeyAvKiBlbXB0eSAqLyB9XG4gICAgfSBlbHNlIHJldHVybjtcbiAgfVxuICBmb3IgKEFSUkFZIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSB7XG4gICAgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gZ2xvYmFsW0FSUkFZXTtcbiAgICBpZiAoVHlwZWRBcnJheUNvbnN0cnVjdG9yICYmICghVHlwZWRBcnJheUNvbnN0cnVjdG9yW0tFWV0gfHwgZm9yY2VkKSkge1xuICAgICAgcmVkZWZpbmUoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBLRVksIHByb3BlcnR5KTtcbiAgICB9XG4gIH1cbn07XG5cbmZvciAoTkFNRSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICBpZiAoIWdsb2JhbFtOQU1FXSkgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IGZhbHNlO1xufVxuXG4vLyBXZWJLaXQgYnVnIC0gdHlwZWQgYXJyYXlzIGNvbnN0cnVjdG9ycyBwcm90b3R5cGUgaXMgT2JqZWN0LnByb3RvdHlwZVxuaWYgKCFOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTIHx8IHR5cGVvZiBUeXBlZEFycmF5ICE9ICdmdW5jdGlvbicgfHwgVHlwZWRBcnJheSA9PT0gRnVuY3Rpb24ucHJvdG90eXBlKSB7XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1zaGFkb3dcbiAgVHlwZWRBcnJheSA9IGZ1bmN0aW9uIFR5cGVkQXJyYXkoKSB7XG4gICAgdGhyb3cgVHlwZUVycm9yKCdJbmNvcnJlY3QgaW52b2NhdGlvbicpO1xuICB9O1xuICBpZiAoTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUykgZm9yIChOQU1FIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcnNMaXN0KSB7XG4gICAgaWYgKGdsb2JhbFtOQU1FXSkgc2V0UHJvdG90eXBlT2YoZ2xvYmFsW05BTUVdLCBUeXBlZEFycmF5KTtcbiAgfVxufVxuXG5pZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgfHwgIVR5cGVkQXJyYXlQcm90b3R5cGUgfHwgVHlwZWRBcnJheVByb3RvdHlwZSA9PT0gT2JqZWN0UHJvdG90eXBlKSB7XG4gIFR5cGVkQXJyYXlQcm90b3R5cGUgPSBUeXBlZEFycmF5LnByb3RvdHlwZTtcbiAgaWYgKE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIGZvciAoTkFNRSBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3JzTGlzdCkge1xuICAgIGlmIChnbG9iYWxbTkFNRV0pIHNldFByb3RvdHlwZU9mKGdsb2JhbFtOQU1FXS5wcm90b3R5cGUsIFR5cGVkQXJyYXlQcm90b3R5cGUpO1xuICB9XG59XG5cbi8vIFdlYktpdCBidWcgLSBvbmUgbW9yZSBvYmplY3QgaW4gVWludDhDbGFtcGVkQXJyYXkgcHJvdG90eXBlIGNoYWluXG5pZiAoTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyAmJiBnZXRQcm90b3R5cGVPZihVaW50OENsYW1wZWRBcnJheVByb3RvdHlwZSkgIT09IFR5cGVkQXJyYXlQcm90b3R5cGUpIHtcbiAgc2V0UHJvdG90eXBlT2YoVWludDhDbGFtcGVkQXJyYXlQcm90b3R5cGUsIFR5cGVkQXJyYXlQcm90b3R5cGUpO1xufVxuXG5pZiAoREVTQ1JJUFRPUlMgJiYgIWhhcyhUeXBlZEFycmF5UHJvdG90eXBlLCBUT19TVFJJTkdfVEFHKSkge1xuICBUWVBFRF9BUlJBWV9UQUdfUkVRSVJFRCA9IHRydWU7XG4gIGRlZmluZVByb3BlcnR5KFR5cGVkQXJyYXlQcm90b3R5cGUsIFRPX1NUUklOR19UQUcsIHsgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuIGlzT2JqZWN0KHRoaXMpID8gdGhpc1tUWVBFRF9BUlJBWV9UQUddIDogdW5kZWZpbmVkO1xuICB9IH0pO1xuICBmb3IgKE5BTUUgaW4gVHlwZWRBcnJheUNvbnN0cnVjdG9yc0xpc3QpIGlmIChnbG9iYWxbTkFNRV0pIHtcbiAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoZ2xvYmFsW05BTUVdLCBUWVBFRF9BUlJBWV9UQUcsIE5BTUUpO1xuICB9XG59XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICBOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTOiBOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTLFxuICBUWVBFRF9BUlJBWV9UQUc6IFRZUEVEX0FSUkFZX1RBR19SRVFJUkVEICYmIFRZUEVEX0FSUkFZX1RBRyxcbiAgYVR5cGVkQXJyYXk6IGFUeXBlZEFycmF5LFxuICBhVHlwZWRBcnJheUNvbnN0cnVjdG9yOiBhVHlwZWRBcnJheUNvbnN0cnVjdG9yLFxuICBleHBvcnRUeXBlZEFycmF5TWV0aG9kOiBleHBvcnRUeXBlZEFycmF5TWV0aG9kLFxuICBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kOiBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kLFxuICBpc1ZpZXc6IGlzVmlldyxcbiAgaXNUeXBlZEFycmF5OiBpc1R5cGVkQXJyYXksXG4gIFR5cGVkQXJyYXk6IFR5cGVkQXJyYXksXG4gIFR5cGVkQXJyYXlQcm90b3R5cGU6IFR5cGVkQXJyYXlQcm90b3R5cGVcbn07XG4iLCAiLyogZXNsaW50LWRpc2FibGUgbm8tbmV3ICovXG52YXIgZ2xvYmFsID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2dsb2JhbCcpO1xudmFyIGZhaWxzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ZhaWxzJyk7XG52YXIgY2hlY2tDb3JyZWN0bmVzc09mSXRlcmF0aW9uID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2NoZWNrLWNvcnJlY3RuZXNzLW9mLWl0ZXJhdGlvbicpO1xudmFyIE5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLXZpZXctY29yZScpLk5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1M7XG5cbnZhciBBcnJheUJ1ZmZlciA9IGdsb2JhbC5BcnJheUJ1ZmZlcjtcbnZhciBJbnQ4QXJyYXkgPSBnbG9iYWwuSW50OEFycmF5O1xuXG5tb2R1bGUuZXhwb3J0cyA9ICFOQVRJVkVfQVJSQVlfQlVGRkVSX1ZJRVdTIHx8ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIEludDhBcnJheSgxKTtcbn0pIHx8ICFmYWlscyhmdW5jdGlvbiAoKSB7XG4gIG5ldyBJbnQ4QXJyYXkoLTEpO1xufSkgfHwgIWNoZWNrQ29ycmVjdG5lc3NPZkl0ZXJhdGlvbihmdW5jdGlvbiAoaXRlcmFibGUpIHtcbiAgbmV3IEludDhBcnJheSgpO1xuICBuZXcgSW50OEFycmF5KG51bGwpO1xuICBuZXcgSW50OEFycmF5KDEuNSk7XG4gIG5ldyBJbnQ4QXJyYXkoaXRlcmFibGUpO1xufSwgdHJ1ZSkgfHwgZmFpbHMoZnVuY3Rpb24gKCkge1xuICAvLyBTYWZhcmkgKDExKykgYnVnIC0gYSByZWFzb24gd2h5IGV2ZW4gU2FmYXJpIDEzIHNob3VsZCBsb2FkIGEgdHlwZWQgYXJyYXkgcG9seWZpbGxcbiAgcmV0dXJuIG5ldyBJbnQ4QXJyYXkobmV3IEFycmF5QnVmZmVyKDIpLCAxLCB1bmRlZmluZWQpLmxlbmd0aCAhPT0gMTtcbn0pO1xuIiwgInZhciB0b0ludGVnZXIgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8taW50ZWdlcicpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIChpdCkge1xuICB2YXIgcmVzdWx0ID0gdG9JbnRlZ2VyKGl0KTtcbiAgaWYgKHJlc3VsdCA8IDApIHRocm93IFJhbmdlRXJyb3IoXCJUaGUgYXJndW1lbnQgY2FuJ3QgYmUgbGVzcyB0aGFuIDBcIik7XG4gIHJldHVybiByZXN1bHQ7XG59O1xuIiwgInZhciB0b1Bvc2l0aXZlSW50ZWdlciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1wb3NpdGl2ZS1pbnRlZ2VyJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0LCBCWVRFUykge1xuICB2YXIgb2Zmc2V0ID0gdG9Qb3NpdGl2ZUludGVnZXIoaXQpO1xuICBpZiAob2Zmc2V0ICUgQllURVMpIHRocm93IFJhbmdlRXJyb3IoJ1dyb25nIG9mZnNldCcpO1xuICByZXR1cm4gb2Zmc2V0O1xufTtcbiIsICJ2YXIgdG9PYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2JqZWN0Jyk7XG52YXIgdG9MZW5ndGggPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tbGVuZ3RoJyk7XG52YXIgZ2V0SXRlcmF0b3JNZXRob2QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2V0LWl0ZXJhdG9yLW1ldGhvZCcpO1xudmFyIGlzQXJyYXlJdGVyYXRvck1ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9pcy1hcnJheS1pdGVyYXRvci1tZXRob2QnKTtcbnZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIGFUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyLXZpZXctY29yZScpLmFUeXBlZEFycmF5Q29uc3RydWN0b3I7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gZnJvbShzb3VyY2UgLyogLCBtYXBmbiwgdGhpc0FyZyAqLykge1xuICB2YXIgTyA9IHRvT2JqZWN0KHNvdXJjZSk7XG4gIHZhciBhcmd1bWVudHNMZW5ndGggPSBhcmd1bWVudHMubGVuZ3RoO1xuICB2YXIgbWFwZm4gPSBhcmd1bWVudHNMZW5ndGggPiAxID8gYXJndW1lbnRzWzFdIDogdW5kZWZpbmVkO1xuICB2YXIgbWFwcGluZyA9IG1hcGZuICE9PSB1bmRlZmluZWQ7XG4gIHZhciBpdGVyYXRvck1ldGhvZCA9IGdldEl0ZXJhdG9yTWV0aG9kKE8pO1xuICB2YXIgaSwgbGVuZ3RoLCByZXN1bHQsIHN0ZXAsIGl0ZXJhdG9yLCBuZXh0O1xuICBpZiAoaXRlcmF0b3JNZXRob2QgIT0gdW5kZWZpbmVkICYmICFpc0FycmF5SXRlcmF0b3JNZXRob2QoaXRlcmF0b3JNZXRob2QpKSB7XG4gICAgaXRlcmF0b3IgPSBpdGVyYXRvck1ldGhvZC5jYWxsKE8pO1xuICAgIG5leHQgPSBpdGVyYXRvci5uZXh0O1xuICAgIE8gPSBbXTtcbiAgICB3aGlsZSAoIShzdGVwID0gbmV4dC5jYWxsKGl0ZXJhdG9yKSkuZG9uZSkge1xuICAgICAgTy5wdXNoKHN0ZXAudmFsdWUpO1xuICAgIH1cbiAgfVxuICBpZiAobWFwcGluZyAmJiBhcmd1bWVudHNMZW5ndGggPiAyKSB7XG4gICAgbWFwZm4gPSBiaW5kKG1hcGZuLCBhcmd1bWVudHNbMl0sIDIpO1xuICB9XG4gIGxlbmd0aCA9IHRvTGVuZ3RoKE8ubGVuZ3RoKTtcbiAgcmVzdWx0ID0gbmV3IChhVHlwZWRBcnJheUNvbnN0cnVjdG9yKHRoaXMpKShsZW5ndGgpO1xuICBmb3IgKGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIHtcbiAgICByZXN1bHRbaV0gPSBtYXBwaW5nID8gbWFwZm4oT1tpXSwgaSkgOiBPW2ldO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59O1xuIiwgInZhciBiaW5kID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2Z1bmN0aW9uLWJpbmQtY29udGV4dCcpO1xudmFyIEluZGV4ZWRPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaW5kZXhlZC1vYmplY3QnKTtcbnZhciB0b09iamVjdCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1vYmplY3QnKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciBhcnJheVNwZWNpZXNDcmVhdGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktc3BlY2llcy1jcmVhdGUnKTtcblxudmFyIHB1c2ggPSBbXS5wdXNoO1xuXG4vLyBgQXJyYXkucHJvdG90eXBlLnsgZm9yRWFjaCwgbWFwLCBmaWx0ZXIsIHNvbWUsIGV2ZXJ5LCBmaW5kLCBmaW5kSW5kZXggfWAgbWV0aG9kcyBpbXBsZW1lbnRhdGlvblxudmFyIGNyZWF0ZU1ldGhvZCA9IGZ1bmN0aW9uIChUWVBFKSB7XG4gIHZhciBJU19NQVAgPSBUWVBFID09IDE7XG4gIHZhciBJU19GSUxURVIgPSBUWVBFID09IDI7XG4gIHZhciBJU19TT01FID0gVFlQRSA9PSAzO1xuICB2YXIgSVNfRVZFUlkgPSBUWVBFID09IDQ7XG4gIHZhciBJU19GSU5EX0lOREVYID0gVFlQRSA9PSA2O1xuICB2YXIgTk9fSE9MRVMgPSBUWVBFID09IDUgfHwgSVNfRklORF9JTkRFWDtcbiAgcmV0dXJuIGZ1bmN0aW9uICgkdGhpcywgY2FsbGJhY2tmbiwgdGhhdCwgc3BlY2lmaWNDcmVhdGUpIHtcbiAgICB2YXIgTyA9IHRvT2JqZWN0KCR0aGlzKTtcbiAgICB2YXIgc2VsZiA9IEluZGV4ZWRPYmplY3QoTyk7XG4gICAgdmFyIGJvdW5kRnVuY3Rpb24gPSBiaW5kKGNhbGxiYWNrZm4sIHRoYXQsIDMpO1xuICAgIHZhciBsZW5ndGggPSB0b0xlbmd0aChzZWxmLmxlbmd0aCk7XG4gICAgdmFyIGluZGV4ID0gMDtcbiAgICB2YXIgY3JlYXRlID0gc3BlY2lmaWNDcmVhdGUgfHwgYXJyYXlTcGVjaWVzQ3JlYXRlO1xuICAgIHZhciB0YXJnZXQgPSBJU19NQVAgPyBjcmVhdGUoJHRoaXMsIGxlbmd0aCkgOiBJU19GSUxURVIgPyBjcmVhdGUoJHRoaXMsIDApIDogdW5kZWZpbmVkO1xuICAgIHZhciB2YWx1ZSwgcmVzdWx0O1xuICAgIGZvciAoO2xlbmd0aCA+IGluZGV4OyBpbmRleCsrKSBpZiAoTk9fSE9MRVMgfHwgaW5kZXggaW4gc2VsZikge1xuICAgICAgdmFsdWUgPSBzZWxmW2luZGV4XTtcbiAgICAgIHJlc3VsdCA9IGJvdW5kRnVuY3Rpb24odmFsdWUsIGluZGV4LCBPKTtcbiAgICAgIGlmIChUWVBFKSB7XG4gICAgICAgIGlmIChJU19NQVApIHRhcmdldFtpbmRleF0gPSByZXN1bHQ7IC8vIG1hcFxuICAgICAgICBlbHNlIGlmIChyZXN1bHQpIHN3aXRjaCAoVFlQRSkge1xuICAgICAgICAgIGNhc2UgMzogcmV0dXJuIHRydWU7ICAgICAgICAgICAgICAvLyBzb21lXG4gICAgICAgICAgY2FzZSA1OiByZXR1cm4gdmFsdWU7ICAgICAgICAgICAgIC8vIGZpbmRcbiAgICAgICAgICBjYXNlIDY6IHJldHVybiBpbmRleDsgICAgICAgICAgICAgLy8gZmluZEluZGV4XG4gICAgICAgICAgY2FzZSAyOiBwdXNoLmNhbGwodGFyZ2V0LCB2YWx1ZSk7IC8vIGZpbHRlclxuICAgICAgICB9IGVsc2UgaWYgKElTX0VWRVJZKSByZXR1cm4gZmFsc2U7ICAvLyBldmVyeVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gSVNfRklORF9JTkRFWCA/IC0xIDogSVNfU09NRSB8fCBJU19FVkVSWSA/IElTX0VWRVJZIDogdGFyZ2V0O1xuICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSB7XG4gIC8vIGBBcnJheS5wcm90b3R5cGUuZm9yRWFjaGAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5mb3JlYWNoXG4gIGZvckVhY2g6IGNyZWF0ZU1ldGhvZCgwKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5tYXBgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUubWFwXG4gIG1hcDogY3JlYXRlTWV0aG9kKDEpLFxuICAvLyBgQXJyYXkucHJvdG90eXBlLmZpbHRlcmAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5maWx0ZXJcbiAgZmlsdGVyOiBjcmVhdGVNZXRob2QoMiksXG4gIC8vIGBBcnJheS5wcm90b3R5cGUuc29tZWAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5zb21lXG4gIHNvbWU6IGNyZWF0ZU1ldGhvZCgzKSxcbiAgLy8gYEFycmF5LnByb3RvdHlwZS5ldmVyeWAgbWV0aG9kXG4gIC8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLWFycmF5LnByb3RvdHlwZS5ldmVyeVxuICBldmVyeTogY3JlYXRlTWV0aG9kKDQpLFxuICAvLyBgQXJyYXkucHJvdG90eXBlLmZpbmRgIG1ldGhvZFxuICAvLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy1hcnJheS5wcm90b3R5cGUuZmluZFxuICBmaW5kOiBjcmVhdGVNZXRob2QoNSksXG4gIC8vIGBBcnJheS5wcm90b3R5cGUuZmluZEluZGV4YCBtZXRob2RcbiAgLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtYXJyYXkucHJvdG90eXBlLmZpbmRJbmRleFxuICBmaW5kSW5kZXg6IGNyZWF0ZU1ldGhvZCg2KVxufTtcbiIsICJ2YXIgaXNPYmplY3QgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaXMtb2JqZWN0Jyk7XG52YXIgc2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXNldC1wcm90b3R5cGUtb2YnKTtcblxuLy8gbWFrZXMgc3ViY2xhc3Npbmcgd29yayBjb3JyZWN0IGZvciB3cmFwcGVkIGJ1aWx0LWluc1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoJHRoaXMsIGR1bW15LCBXcmFwcGVyKSB7XG4gIHZhciBOZXdUYXJnZXQsIE5ld1RhcmdldFByb3RvdHlwZTtcbiAgaWYgKFxuICAgIC8vIGl0IGNhbiB3b3JrIG9ubHkgd2l0aCBuYXRpdmUgYHNldFByb3RvdHlwZU9mYFxuICAgIHNldFByb3RvdHlwZU9mICYmXG4gICAgLy8gd2UgaGF2ZW4ndCBjb21wbGV0ZWx5IGNvcnJlY3QgcHJlLUVTNiB3YXkgZm9yIGdldHRpbmcgYG5ldy50YXJnZXRgLCBzbyB1c2UgdGhpc1xuICAgIHR5cGVvZiAoTmV3VGFyZ2V0ID0gZHVtbXkuY29uc3RydWN0b3IpID09ICdmdW5jdGlvbicgJiZcbiAgICBOZXdUYXJnZXQgIT09IFdyYXBwZXIgJiZcbiAgICBpc09iamVjdChOZXdUYXJnZXRQcm90b3R5cGUgPSBOZXdUYXJnZXQucHJvdG90eXBlKSAmJlxuICAgIE5ld1RhcmdldFByb3RvdHlwZSAhPT0gV3JhcHBlci5wcm90b3R5cGVcbiAgKSBzZXRQcm90b3R5cGVPZigkdGhpcywgTmV3VGFyZ2V0UHJvdG90eXBlKTtcbiAgcmV0dXJuICR0aGlzO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgJCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9leHBvcnQnKTtcbnZhciBnbG9iYWwgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZ2xvYmFsJyk7XG52YXIgREVTQ1JJUFRPUlMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvZGVzY3JpcHRvcnMnKTtcbnZhciBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9ycy1yZXF1aXJlLXdyYXBwZXJzJyk7XG52YXIgQXJyYXlCdWZmZXJWaWV3Q29yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJyk7XG52YXIgQXJyYXlCdWZmZXJNb2R1bGUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvYXJyYXktYnVmZmVyJyk7XG52YXIgYW5JbnN0YW5jZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hbi1pbnN0YW5jZScpO1xudmFyIGNyZWF0ZVByb3BlcnR5RGVzY3JpcHRvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtcHJvcGVydHktZGVzY3JpcHRvcicpO1xudmFyIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9jcmVhdGUtbm9uLWVudW1lcmFibGUtcHJvcGVydHknKTtcbnZhciB0b0xlbmd0aCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90by1sZW5ndGgnKTtcbnZhciB0b0luZGV4ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3RvLWluZGV4Jyk7XG52YXIgdG9PZmZzZXQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tb2Zmc2V0Jyk7XG52YXIgdG9QcmltaXRpdmUgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdG8tcHJpbWl0aXZlJyk7XG52YXIgaGFzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2hhcycpO1xudmFyIGNsYXNzb2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvY2xhc3NvZicpO1xudmFyIGlzT2JqZWN0ID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2lzLW9iamVjdCcpO1xudmFyIGNyZWF0ZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtY3JlYXRlJyk7XG52YXIgc2V0UHJvdG90eXBlT2YgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvb2JqZWN0LXNldC1wcm90b3R5cGUtb2YnKTtcbnZhciBnZXRPd25Qcm9wZXJ0eU5hbWVzID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LW5hbWVzJykuZjtcbnZhciB0eXBlZEFycmF5RnJvbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tJyk7XG52YXIgZm9yRWFjaCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1pdGVyYXRpb24nKS5mb3JFYWNoO1xudmFyIHNldFNwZWNpZXMgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvc2V0LXNwZWNpZXMnKTtcbnZhciBkZWZpbmVQcm9wZXJ0eU1vZHVsZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9vYmplY3QtZGVmaW5lLXByb3BlcnR5Jyk7XG52YXIgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL29iamVjdC1nZXQtb3duLXByb3BlcnR5LWRlc2NyaXB0b3InKTtcbnZhciBJbnRlcm5hbFN0YXRlTW9kdWxlID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL2ludGVybmFsLXN0YXRlJyk7XG52YXIgaW5oZXJpdElmUmVxdWlyZWQgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvaW5oZXJpdC1pZi1yZXF1aXJlZCcpO1xuXG52YXIgZ2V0SW50ZXJuYWxTdGF0ZSA9IEludGVybmFsU3RhdGVNb2R1bGUuZ2V0O1xudmFyIHNldEludGVybmFsU3RhdGUgPSBJbnRlcm5hbFN0YXRlTW9kdWxlLnNldDtcbnZhciBuYXRpdmVEZWZpbmVQcm9wZXJ0eSA9IGRlZmluZVByb3BlcnR5TW9kdWxlLmY7XG52YXIgbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yID0gZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yTW9kdWxlLmY7XG52YXIgcm91bmQgPSBNYXRoLnJvdW5kO1xudmFyIFJhbmdlRXJyb3IgPSBnbG9iYWwuUmFuZ2VFcnJvcjtcbnZhciBBcnJheUJ1ZmZlciA9IEFycmF5QnVmZmVyTW9kdWxlLkFycmF5QnVmZmVyO1xudmFyIERhdGFWaWV3ID0gQXJyYXlCdWZmZXJNb2R1bGUuRGF0YVZpZXc7XG52YXIgTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyA9IEFycmF5QnVmZmVyVmlld0NvcmUuTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUztcbnZhciBUWVBFRF9BUlJBWV9UQUcgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLlRZUEVEX0FSUkFZX1RBRztcbnZhciBUeXBlZEFycmF5ID0gQXJyYXlCdWZmZXJWaWV3Q29yZS5UeXBlZEFycmF5O1xudmFyIFR5cGVkQXJyYXlQcm90b3R5cGUgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLlR5cGVkQXJyYXlQcm90b3R5cGU7XG52YXIgYVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IEFycmF5QnVmZmVyVmlld0NvcmUuYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcjtcbnZhciBpc1R5cGVkQXJyYXkgPSBBcnJheUJ1ZmZlclZpZXdDb3JlLmlzVHlwZWRBcnJheTtcbnZhciBCWVRFU19QRVJfRUxFTUVOVCA9ICdCWVRFU19QRVJfRUxFTUVOVCc7XG52YXIgV1JPTkdfTEVOR1RIID0gJ1dyb25nIGxlbmd0aCc7XG5cbnZhciBmcm9tTGlzdCA9IGZ1bmN0aW9uIChDLCBsaXN0KSB7XG4gIHZhciBpbmRleCA9IDA7XG4gIHZhciBsZW5ndGggPSBsaXN0Lmxlbmd0aDtcbiAgdmFyIHJlc3VsdCA9IG5ldyAoYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcihDKSkobGVuZ3RoKTtcbiAgd2hpbGUgKGxlbmd0aCA+IGluZGV4KSByZXN1bHRbaW5kZXhdID0gbGlzdFtpbmRleCsrXTtcbiAgcmV0dXJuIHJlc3VsdDtcbn07XG5cbnZhciBhZGRHZXR0ZXIgPSBmdW5jdGlvbiAoaXQsIGtleSkge1xuICBuYXRpdmVEZWZpbmVQcm9wZXJ0eShpdCwga2V5LCB7IGdldDogZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiBnZXRJbnRlcm5hbFN0YXRlKHRoaXMpW2tleV07XG4gIH0gfSk7XG59O1xuXG52YXIgaXNBcnJheUJ1ZmZlciA9IGZ1bmN0aW9uIChpdCkge1xuICB2YXIga2xhc3M7XG4gIHJldHVybiBpdCBpbnN0YW5jZW9mIEFycmF5QnVmZmVyIHx8IChrbGFzcyA9IGNsYXNzb2YoaXQpKSA9PSAnQXJyYXlCdWZmZXInIHx8IGtsYXNzID09ICdTaGFyZWRBcnJheUJ1ZmZlcic7XG59O1xuXG52YXIgaXNUeXBlZEFycmF5SW5kZXggPSBmdW5jdGlvbiAodGFyZ2V0LCBrZXkpIHtcbiAgcmV0dXJuIGlzVHlwZWRBcnJheSh0YXJnZXQpXG4gICAgJiYgdHlwZW9mIGtleSAhPSAnc3ltYm9sJ1xuICAgICYmIGtleSBpbiB0YXJnZXRcbiAgICAmJiBTdHJpbmcoK2tleSkgPT0gU3RyaW5nKGtleSk7XG59O1xuXG52YXIgd3JhcHBlZEdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IGZ1bmN0aW9uIGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIGtleSkge1xuICByZXR1cm4gaXNUeXBlZEFycmF5SW5kZXgodGFyZ2V0LCBrZXkgPSB0b1ByaW1pdGl2ZShrZXksIHRydWUpKVxuICAgID8gY3JlYXRlUHJvcGVydHlEZXNjcmlwdG9yKDIsIHRhcmdldFtrZXldKVxuICAgIDogbmF0aXZlR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRhcmdldCwga2V5KTtcbn07XG5cbnZhciB3cmFwcGVkRGVmaW5lUHJvcGVydHkgPSBmdW5jdGlvbiBkZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIGtleSwgZGVzY3JpcHRvcikge1xuICBpZiAoaXNUeXBlZEFycmF5SW5kZXgodGFyZ2V0LCBrZXkgPSB0b1ByaW1pdGl2ZShrZXksIHRydWUpKVxuICAgICYmIGlzT2JqZWN0KGRlc2NyaXB0b3IpXG4gICAgJiYgaGFzKGRlc2NyaXB0b3IsICd2YWx1ZScpXG4gICAgJiYgIWhhcyhkZXNjcmlwdG9yLCAnZ2V0JylcbiAgICAmJiAhaGFzKGRlc2NyaXB0b3IsICdzZXQnKVxuICAgIC8vIFRPRE86IGFkZCB2YWxpZGF0aW9uIGRlc2NyaXB0b3Igdy9vIGNhbGxpbmcgYWNjZXNzb3JzXG4gICAgJiYgIWRlc2NyaXB0b3IuY29uZmlndXJhYmxlXG4gICAgJiYgKCFoYXMoZGVzY3JpcHRvciwgJ3dyaXRhYmxlJykgfHwgZGVzY3JpcHRvci53cml0YWJsZSlcbiAgICAmJiAoIWhhcyhkZXNjcmlwdG9yLCAnZW51bWVyYWJsZScpIHx8IGRlc2NyaXB0b3IuZW51bWVyYWJsZSlcbiAgKSB7XG4gICAgdGFyZ2V0W2tleV0gPSBkZXNjcmlwdG9yLnZhbHVlO1xuICAgIHJldHVybiB0YXJnZXQ7XG4gIH0gcmV0dXJuIG5hdGl2ZURlZmluZVByb3BlcnR5KHRhcmdldCwga2V5LCBkZXNjcmlwdG9yKTtcbn07XG5cbmlmIChERVNDUklQVE9SUykge1xuICBpZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIHtcbiAgICBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JNb2R1bGUuZiA9IHdyYXBwZWRHZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG4gICAgZGVmaW5lUHJvcGVydHlNb2R1bGUuZiA9IHdyYXBwZWREZWZpbmVQcm9wZXJ0eTtcbiAgICBhZGRHZXR0ZXIoVHlwZWRBcnJheVByb3RvdHlwZSwgJ2J1ZmZlcicpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnYnl0ZU9mZnNldCcpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnYnl0ZUxlbmd0aCcpO1xuICAgIGFkZEdldHRlcihUeXBlZEFycmF5UHJvdG90eXBlLCAnbGVuZ3RoJyk7XG4gIH1cblxuICAkKHsgdGFyZ2V0OiAnT2JqZWN0Jywgc3RhdDogdHJ1ZSwgZm9yY2VkOiAhTkFUSVZFX0FSUkFZX0JVRkZFUl9WSUVXUyB9LCB7XG4gICAgZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yOiB3cmFwcGVkR2V0T3duUHJvcGVydHlEZXNjcmlwdG9yLFxuICAgIGRlZmluZVByb3BlcnR5OiB3cmFwcGVkRGVmaW5lUHJvcGVydHlcbiAgfSk7XG5cbiAgbW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoVFlQRSwgd3JhcHBlciwgQ0xBTVBFRCkge1xuICAgIHZhciBCWVRFUyA9IFRZUEUubWF0Y2goL1xcZCskLylbMF0gLyA4O1xuICAgIHZhciBDT05TVFJVQ1RPUl9OQU1FID0gVFlQRSArIChDTEFNUEVEID8gJ0NsYW1wZWQnIDogJycpICsgJ0FycmF5JztcbiAgICB2YXIgR0VUVEVSID0gJ2dldCcgKyBUWVBFO1xuICAgIHZhciBTRVRURVIgPSAnc2V0JyArIFRZUEU7XG4gICAgdmFyIE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IGdsb2JhbFtDT05TVFJVQ1RPUl9OQU1FXTtcbiAgICB2YXIgVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yO1xuICAgIHZhciBUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUgPSBUeXBlZEFycmF5Q29uc3RydWN0b3IgJiYgVHlwZWRBcnJheUNvbnN0cnVjdG9yLnByb3RvdHlwZTtcbiAgICB2YXIgZXhwb3J0ZWQgPSB7fTtcblxuICAgIHZhciBnZXR0ZXIgPSBmdW5jdGlvbiAodGhhdCwgaW5kZXgpIHtcbiAgICAgIHZhciBkYXRhID0gZ2V0SW50ZXJuYWxTdGF0ZSh0aGF0KTtcbiAgICAgIHJldHVybiBkYXRhLnZpZXdbR0VUVEVSXShpbmRleCAqIEJZVEVTICsgZGF0YS5ieXRlT2Zmc2V0LCB0cnVlKTtcbiAgICB9O1xuXG4gICAgdmFyIHNldHRlciA9IGZ1bmN0aW9uICh0aGF0LCBpbmRleCwgdmFsdWUpIHtcbiAgICAgIHZhciBkYXRhID0gZ2V0SW50ZXJuYWxTdGF0ZSh0aGF0KTtcbiAgICAgIGlmIChDTEFNUEVEKSB2YWx1ZSA9ICh2YWx1ZSA9IHJvdW5kKHZhbHVlKSkgPCAwID8gMCA6IHZhbHVlID4gMHhGRiA/IDB4RkYgOiB2YWx1ZSAmIDB4RkY7XG4gICAgICBkYXRhLnZpZXdbU0VUVEVSXShpbmRleCAqIEJZVEVTICsgZGF0YS5ieXRlT2Zmc2V0LCB2YWx1ZSwgdHJ1ZSk7XG4gICAgfTtcblxuICAgIHZhciBhZGRFbGVtZW50ID0gZnVuY3Rpb24gKHRoYXQsIGluZGV4KSB7XG4gICAgICBuYXRpdmVEZWZpbmVQcm9wZXJ0eSh0aGF0LCBpbmRleCwge1xuICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2V0dGVyKHRoaXMsIGluZGV4KTtcbiAgICAgICAgfSxcbiAgICAgICAgc2V0OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gc2V0dGVyKHRoaXMsIGluZGV4LCB2YWx1ZSk7XG4gICAgICAgIH0sXG4gICAgICAgIGVudW1lcmFibGU6IHRydWVcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICBpZiAoIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1MpIHtcbiAgICAgIFR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHdyYXBwZXIoZnVuY3Rpb24gKHRoYXQsIGRhdGEsIG9mZnNldCwgJGxlbmd0aCkge1xuICAgICAgICBhbkluc3RhbmNlKHRoYXQsIFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgQ09OU1RSVUNUT1JfTkFNRSk7XG4gICAgICAgIHZhciBpbmRleCA9IDA7XG4gICAgICAgIHZhciBieXRlT2Zmc2V0ID0gMDtcbiAgICAgICAgdmFyIGJ1ZmZlciwgYnl0ZUxlbmd0aCwgbGVuZ3RoO1xuICAgICAgICBpZiAoIWlzT2JqZWN0KGRhdGEpKSB7XG4gICAgICAgICAgbGVuZ3RoID0gdG9JbmRleChkYXRhKTtcbiAgICAgICAgICBieXRlTGVuZ3RoID0gbGVuZ3RoICogQllURVM7XG4gICAgICAgICAgYnVmZmVyID0gbmV3IEFycmF5QnVmZmVyKGJ5dGVMZW5ndGgpO1xuICAgICAgICB9IGVsc2UgaWYgKGlzQXJyYXlCdWZmZXIoZGF0YSkpIHtcbiAgICAgICAgICBidWZmZXIgPSBkYXRhO1xuICAgICAgICAgIGJ5dGVPZmZzZXQgPSB0b09mZnNldChvZmZzZXQsIEJZVEVTKTtcbiAgICAgICAgICB2YXIgJGxlbiA9IGRhdGEuYnl0ZUxlbmd0aDtcbiAgICAgICAgICBpZiAoJGxlbmd0aCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoJGxlbiAlIEJZVEVTKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgICAgICAgICBieXRlTGVuZ3RoID0gJGxlbiAtIGJ5dGVPZmZzZXQ7XG4gICAgICAgICAgICBpZiAoYnl0ZUxlbmd0aCA8IDApIHRocm93IFJhbmdlRXJyb3IoV1JPTkdfTEVOR1RIKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYnl0ZUxlbmd0aCA9IHRvTGVuZ3RoKCRsZW5ndGgpICogQllURVM7XG4gICAgICAgICAgICBpZiAoYnl0ZUxlbmd0aCArIGJ5dGVPZmZzZXQgPiAkbGVuKSB0aHJvdyBSYW5nZUVycm9yKFdST05HX0xFTkdUSCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGxlbmd0aCA9IGJ5dGVMZW5ndGggLyBCWVRFUztcbiAgICAgICAgfSBlbHNlIGlmIChpc1R5cGVkQXJyYXkoZGF0YSkpIHtcbiAgICAgICAgICByZXR1cm4gZnJvbUxpc3QoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBkYXRhKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gdHlwZWRBcnJheUZyb20uY2FsbChUeXBlZEFycmF5Q29uc3RydWN0b3IsIGRhdGEpO1xuICAgICAgICB9XG4gICAgICAgIHNldEludGVybmFsU3RhdGUodGhhdCwge1xuICAgICAgICAgIGJ1ZmZlcjogYnVmZmVyLFxuICAgICAgICAgIGJ5dGVPZmZzZXQ6IGJ5dGVPZmZzZXQsXG4gICAgICAgICAgYnl0ZUxlbmd0aDogYnl0ZUxlbmd0aCxcbiAgICAgICAgICBsZW5ndGg6IGxlbmd0aCxcbiAgICAgICAgICB2aWV3OiBuZXcgRGF0YVZpZXcoYnVmZmVyKVxuICAgICAgICB9KTtcbiAgICAgICAgd2hpbGUgKGluZGV4IDwgbGVuZ3RoKSBhZGRFbGVtZW50KHRoYXQsIGluZGV4KyspO1xuICAgICAgfSk7XG5cbiAgICAgIGlmIChzZXRQcm90b3R5cGVPZikgc2V0UHJvdG90eXBlT2YoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBUeXBlZEFycmF5KTtcbiAgICAgIFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSA9IFR5cGVkQXJyYXlDb25zdHJ1Y3Rvci5wcm90b3R5cGUgPSBjcmVhdGUoVHlwZWRBcnJheVByb3RvdHlwZSk7XG4gICAgfSBlbHNlIGlmIChUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTKSB7XG4gICAgICBUeXBlZEFycmF5Q29uc3RydWN0b3IgPSB3cmFwcGVyKGZ1bmN0aW9uIChkdW1teSwgZGF0YSwgdHlwZWRBcnJheU9mZnNldCwgJGxlbmd0aCkge1xuICAgICAgICBhbkluc3RhbmNlKGR1bW15LCBUeXBlZEFycmF5Q29uc3RydWN0b3IsIENPTlNUUlVDVE9SX05BTUUpO1xuICAgICAgICByZXR1cm4gaW5oZXJpdElmUmVxdWlyZWQoZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGlmICghaXNPYmplY3QoZGF0YSkpIHJldHVybiBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKHRvSW5kZXgoZGF0YSkpO1xuICAgICAgICAgIGlmIChpc0FycmF5QnVmZmVyKGRhdGEpKSByZXR1cm4gJGxlbmd0aCAhPT0gdW5kZWZpbmVkXG4gICAgICAgICAgICA/IG5ldyBOYXRpdmVUeXBlZEFycmF5Q29uc3RydWN0b3IoZGF0YSwgdG9PZmZzZXQodHlwZWRBcnJheU9mZnNldCwgQllURVMpLCAkbGVuZ3RoKVxuICAgICAgICAgICAgOiB0eXBlZEFycmF5T2Zmc2V0ICE9PSB1bmRlZmluZWRcbiAgICAgICAgICAgICAgPyBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKGRhdGEsIHRvT2Zmc2V0KHR5cGVkQXJyYXlPZmZzZXQsIEJZVEVTKSlcbiAgICAgICAgICAgICAgOiBuZXcgTmF0aXZlVHlwZWRBcnJheUNvbnN0cnVjdG9yKGRhdGEpO1xuICAgICAgICAgIGlmIChpc1R5cGVkQXJyYXkoZGF0YSkpIHJldHVybiBmcm9tTGlzdChUeXBlZEFycmF5Q29uc3RydWN0b3IsIGRhdGEpO1xuICAgICAgICAgIHJldHVybiB0eXBlZEFycmF5RnJvbS5jYWxsKFR5cGVkQXJyYXlDb25zdHJ1Y3RvciwgZGF0YSk7XG4gICAgICAgIH0oKSwgZHVtbXksIFR5cGVkQXJyYXlDb25zdHJ1Y3Rvcik7XG4gICAgICB9KTtcblxuICAgICAgaWYgKHNldFByb3RvdHlwZU9mKSBzZXRQcm90b3R5cGVPZihUeXBlZEFycmF5Q29uc3RydWN0b3IsIFR5cGVkQXJyYXkpO1xuICAgICAgZm9yRWFjaChnZXRPd25Qcm9wZXJ0eU5hbWVzKE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciksIGZ1bmN0aW9uIChrZXkpIHtcbiAgICAgICAgaWYgKCEoa2V5IGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvcikpIHtcbiAgICAgICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBrZXksIE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcltrZXldKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBUeXBlZEFycmF5Q29uc3RydWN0b3IucHJvdG90eXBlID0gVHlwZWRBcnJheUNvbnN0cnVjdG9yUHJvdG90eXBlO1xuICAgIH1cblxuICAgIGlmIChUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUuY29uc3RydWN0b3IgIT09IFR5cGVkQXJyYXlDb25zdHJ1Y3Rvcikge1xuICAgICAgY3JlYXRlTm9uRW51bWVyYWJsZVByb3BlcnR5KFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSwgJ2NvbnN0cnVjdG9yJywgVHlwZWRBcnJheUNvbnN0cnVjdG9yKTtcbiAgICB9XG5cbiAgICBpZiAoVFlQRURfQVJSQVlfVEFHKSB7XG4gICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yUHJvdG90eXBlLCBUWVBFRF9BUlJBWV9UQUcsIENPTlNUUlVDVE9SX05BTUUpO1xuICAgIH1cblxuICAgIGV4cG9ydGVkW0NPTlNUUlVDVE9SX05BTUVdID0gVHlwZWRBcnJheUNvbnN0cnVjdG9yO1xuXG4gICAgJCh7XG4gICAgICBnbG9iYWw6IHRydWUsIGZvcmNlZDogVHlwZWRBcnJheUNvbnN0cnVjdG9yICE9IE5hdGl2ZVR5cGVkQXJyYXlDb25zdHJ1Y3Rvciwgc2hhbTogIU5BVElWRV9BUlJBWV9CVUZGRVJfVklFV1NcbiAgICB9LCBleHBvcnRlZCk7XG5cbiAgICBpZiAoIShCWVRFU19QRVJfRUxFTUVOVCBpbiBUeXBlZEFycmF5Q29uc3RydWN0b3IpKSB7XG4gICAgICBjcmVhdGVOb25FbnVtZXJhYmxlUHJvcGVydHkoVHlwZWRBcnJheUNvbnN0cnVjdG9yLCBCWVRFU19QRVJfRUxFTUVOVCwgQllURVMpO1xuICAgIH1cblxuICAgIGlmICghKEJZVEVTX1BFUl9FTEVNRU5UIGluIFR5cGVkQXJyYXlDb25zdHJ1Y3RvclByb3RvdHlwZSkpIHtcbiAgICAgIGNyZWF0ZU5vbkVudW1lcmFibGVQcm9wZXJ0eShUeXBlZEFycmF5Q29uc3RydWN0b3JQcm90b3R5cGUsIEJZVEVTX1BFUl9FTEVNRU5ULCBCWVRFUyk7XG4gICAgfVxuXG4gICAgc2V0U3BlY2llcyhDT05TVFJVQ1RPUl9OQU1FKTtcbiAgfTtcbn0gZWxzZSBtb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uICgpIHsgLyogZW1wdHkgKi8gfTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBGbG9hdDMyQXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignRmxvYXQzMicsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBGbG9hdDMyQXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgInZhciBjcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdHlwZWQtYXJyYXktY29uc3RydWN0b3InKTtcblxuLy8gYEZsb2F0NjRBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdGbG9hdDY0JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIEZsb2F0NjRBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgSW50OEFycmF5YCBjb25zdHJ1Y3RvclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdHlwZWRhcnJheS1vYmplY3RzXG5jcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IoJ0ludDgnLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gSW50OEFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBJbnQxNkFycmF5YCBjb25zdHJ1Y3RvclxuLy8gaHR0cHM6Ly90YzM5LmdpdGh1Yi5pby9lY21hMjYyLyNzZWMtdHlwZWRhcnJheS1vYmplY3RzXG5jcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IoJ0ludDE2JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIEludDE2QXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgInZhciBjcmVhdGVUeXBlZEFycmF5Q29uc3RydWN0b3IgPSByZXF1aXJlKCcuLi9pbnRlcm5hbHMvdHlwZWQtYXJyYXktY29uc3RydWN0b3InKTtcblxuLy8gYEludDMyQXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignSW50MzInLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gSW50MzJBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgVWludDhBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50OCcsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBVaW50OEFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBVaW50OENsYW1wZWRBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50OCcsIGZ1bmN0aW9uIChpbml0KSB7XG4gIHJldHVybiBmdW5jdGlvbiBVaW50OENsYW1wZWRBcnJheShkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpIHtcbiAgICByZXR1cm4gaW5pdCh0aGlzLCBkYXRhLCBieXRlT2Zmc2V0LCBsZW5ndGgpO1xuICB9O1xufSwgdHJ1ZSk7XG4iLCAidmFyIGNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcicpO1xuXG4vLyBgVWludDE2QXJyYXlgIGNvbnN0cnVjdG9yXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy10eXBlZGFycmF5LW9iamVjdHNcbmNyZWF0ZVR5cGVkQXJyYXlDb25zdHJ1Y3RvcignVWludDE2JywgZnVuY3Rpb24gKGluaXQpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIFVpbnQxNkFycmF5KGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCkge1xuICAgIHJldHVybiBpbml0KHRoaXMsIGRhdGEsIGJ5dGVPZmZzZXQsIGxlbmd0aCk7XG4gIH07XG59KTtcbiIsICJ2YXIgY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9yJyk7XG5cbi8vIGBVaW50MzJBcnJheWAgY29uc3RydWN0b3Jcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLXR5cGVkYXJyYXktb2JqZWN0c1xuY3JlYXRlVHlwZWRBcnJheUNvbnN0cnVjdG9yKCdVaW50MzInLCBmdW5jdGlvbiAoaW5pdCkge1xuICByZXR1cm4gZnVuY3Rpb24gVWludDMyQXJyYXkoZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKSB7XG4gICAgcmV0dXJuIGluaXQodGhpcywgZGF0YSwgYnl0ZU9mZnNldCwgbGVuZ3RoKTtcbiAgfTtcbn0pO1xuIiwgIid1c2Ugc3RyaWN0JztcbnZhciBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTID0gcmVxdWlyZSgnLi4vaW50ZXJuYWxzL3R5cGVkLWFycmF5LWNvbnN0cnVjdG9ycy1yZXF1aXJlLXdyYXBwZXJzJyk7XG52YXIgZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJykuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZDtcbnZhciB0eXBlZEFycmF5RnJvbSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1mcm9tJyk7XG5cbi8vIGAlVHlwZWRBcnJheSUuZnJvbWAgbWV0aG9kXG4vLyBodHRwczovL3RjMzkuZ2l0aHViLmlvL2VjbWEyNjIvI3NlYy0ldHlwZWRhcnJheSUuZnJvbVxuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCgnZnJvbScsIHR5cGVkQXJyYXlGcm9tLCBUWVBFRF9BUlJBWVNfQ09OU1RSVUNUT1JTX1JFUVVJUkVTX1dSQVBQRVJTKTtcbiIsICIndXNlIHN0cmljdCc7XG52YXIgQXJyYXlCdWZmZXJWaWV3Q29yZSA9IHJlcXVpcmUoJy4uL2ludGVybmFscy9hcnJheS1idWZmZXItdmlldy1jb3JlJyk7XG52YXIgVFlQRURfQVJSQVlTX0NPTlNUUlVDVE9SU19SRVFVSVJFU19XUkFQUEVSUyA9IHJlcXVpcmUoJy4uL2ludGVybmFscy90eXBlZC1hcnJheS1jb25zdHJ1Y3RvcnMtcmVxdWlyZS13cmFwcGVycycpO1xuXG52YXIgYVR5cGVkQXJyYXlDb25zdHJ1Y3RvciA9IEFycmF5QnVmZmVyVmlld0NvcmUuYVR5cGVkQXJyYXlDb25zdHJ1Y3RvcjtcbnZhciBleHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kID0gQXJyYXlCdWZmZXJWaWV3Q29yZS5leHBvcnRUeXBlZEFycmF5U3RhdGljTWV0aG9kO1xuXG4vLyBgJVR5cGVkQXJyYXklLm9mYCBtZXRob2Rcbi8vIGh0dHBzOi8vdGMzOS5naXRodWIuaW8vZWNtYTI2Mi8jc2VjLSV0eXBlZGFycmF5JS5vZlxuZXhwb3J0VHlwZWRBcnJheVN0YXRpY01ldGhvZCgnb2YnLCBmdW5jdGlvbiBvZigvKiAuLi5pdGVtcyAqLykge1xuICB2YXIgaW5kZXggPSAwO1xuICB2YXIgbGVuZ3RoID0gYXJndW1lbnRzLmxlbmd0aDtcbiAgdmFyIHJlc3VsdCA9IG5ldyAoYVR5cGVkQXJyYXlDb25zdHJ1Y3Rvcih0aGlzKSkobGVuZ3RoKTtcbiAgd2hpbGUgKGxlbmd0aCA+IGluZGV4KSByZXN1bHRbaW5kZXhdID0gYXJndW1lbnRzW2luZGV4KytdO1xuICByZXR1cm4gcmVzdWx0O1xufSwgVFlQRURfQVJSQVlTX0NPTlNUUlVDVE9SU19SRVFVSVJFU19XUkFQUEVSUyk7XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0IEZvcmJlcyBMaW5kZXNheVxuXG5QZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG5vZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG5pbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG50byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG5jb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbmZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cblRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluXG5hbGwgY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG5GSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbkFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbkxJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG5PVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOXG5USEUgU09GVFdBUkUuXG4gKi9cbid1c2Ugc3RyaWN0JztcblxuZnVuY3Rpb24gbm9vcCgpIHt9XG5cbi8vIFN0YXRlczpcbi8vXG4vLyAwIC0gcGVuZGluZ1xuLy8gMSAtIGZ1bGZpbGxlZCB3aXRoIF92YWx1ZVxuLy8gMiAtIHJlamVjdGVkIHdpdGggX3ZhbHVlXG4vLyAzIC0gYWRvcHRlZCB0aGUgc3RhdGUgb2YgYW5vdGhlciBwcm9taXNlLCBfdmFsdWVcbi8vXG4vLyBvbmNlIHRoZSBzdGF0ZSBpcyBubyBsb25nZXIgcGVuZGluZyAoMCkgaXQgaXMgaW1tdXRhYmxlXG5cbi8vIEFsbCBgX2AgcHJlZml4ZWQgcHJvcGVydGllcyB3aWxsIGJlIHJlZHVjZWQgdG8gYF97cmFuZG9tIG51bWJlcn1gXG4vLyBhdCBidWlsZCB0aW1lIHRvIG9iZnVzY2F0ZSB0aGVtIGFuZCBkaXNjb3VyYWdlIHRoZWlyIHVzZS5cbi8vIFdlIGRvbid0IHVzZSBzeW1ib2xzIG9yIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB0byBmdWxseSBoaWRlIHRoZW1cbi8vIGJlY2F1c2UgdGhlIHBlcmZvcm1hbmNlIGlzbid0IGdvb2QgZW5vdWdoLlxuXG4vLyB0byBhdm9pZCB1c2luZyB0cnkvY2F0Y2ggaW5zaWRlIGNyaXRpY2FsIGZ1bmN0aW9ucywgd2Vcbi8vIGV4dHJhY3QgdGhlbSB0byBoZXJlLlxudmFyIExBU1RfRVJST1IgPSBudWxsO1xudmFyIElTX0VSUk9SID0ge307XG5mdW5jdGlvbiBnZXRUaGVuKG9iaikge1xuICB0cnkge1xuICAgIHJldHVybiBvYmoudGhlbjtcbiAgfSBjYXRjaCAoZXgpIHtcbiAgICBMQVNUX0VSUk9SID0gZXg7XG4gICAgcmV0dXJuIElTX0VSUk9SO1xuICB9XG59XG5cbmZ1bmN0aW9uIHRyeUNhbGxPbmUoZm4sIGEpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZm4oYSk7XG4gIH0gY2F0Y2ggKGV4KSB7XG4gICAgTEFTVF9FUlJPUiA9IGV4O1xuICAgIHJldHVybiBJU19FUlJPUjtcbiAgfVxufVxuZnVuY3Rpb24gdHJ5Q2FsbFR3byhmbiwgYSwgYikge1xuICB0cnkge1xuICAgIGZuKGEsIGIpO1xuICB9IGNhdGNoIChleCkge1xuICAgIExBU1RfRVJST1IgPSBleDtcbiAgICByZXR1cm4gSVNfRVJST1I7XG4gIH1cbn1cblxuZnVuY3Rpb24gdHJpbVN0YWNrKHN0YWNrKSB7XG4gICAgaWYgKCFzdGFjaykge1xuICAgICAgICByZXR1cm4gJyc7XG4gICAgfVxuICAgIGNvbnN0IGluZGV4ID0gc3RhY2suaW5kZXhPZignXFxuJyk7XG4gICAgaWYgKGluZGV4ID09PSAtMSkge1xuICAgICAgICByZXR1cm4gc3RhY2s7XG4gICAgfVxuICAgIC8vIHJlbW92ZSBcImF0IFByb21pc2UyXCIgc3RhY2suXG4gICAgcmV0dXJuIHN0YWNrLnN1YnN0cmluZyhpbmRleCArIDEpO1xufVxuXG5tb2R1bGUuZXhwb3J0cyA9IChvcHQpID0+IHtcbiAgdmFyIG5leHRUaWNrID0gb3B0Lm5leHRUaWNrO1xuICBmdW5jdGlvbiBQcm9taXNlKGZuKSB7XG4gICAgLy8gS2VlcCBfX2NyZWF0ZVN0YWNrIG5vbi1lbnVtZXJhYmxlIHNvIGl0IGlzIHNraXBwZWQgd2hlbiB0aGUgcHJvbWlzZVxuICAgIC8vIG9iamVjdCBpcyBpdGVyYXRlZCAoZm9yLi4uaW4gLyBPYmplY3Qua2V5cyAvIHNwcmVhZCkuIEl0IGlzIG9ubHkgdXNlZFxuICAgIC8vIGludGVybmFsbHkgYnkgcmVqZWN0aW9uLXRyYWNraW5nIHRvIGF0dGFjaCBhIGNyZWF0aW9uIHN0YWNrLlxuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSh0aGlzLCAnX19jcmVhdGVTdGFjaycsIHtcbiAgICAgIHZhbHVlOiB0cmltU3RhY2sobmV3IEVycm9yKCdQcm9taXNlIGNyZWF0aW9uIHN0YWNrJykuc3RhY2spLFxuICAgICAgZW51bWVyYWJsZTogZmFsc2UsXG4gICAgICB3cml0YWJsZTogdHJ1ZSxcbiAgICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgICB9KTtcbiAgICBpZiAodHlwZW9mIHRoaXMgIT09ICdvYmplY3QnKSB7XG4gICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdQcm9taXNlcyBtdXN0IGJlIGNvbnN0cnVjdGVkIHZpYSBuZXcnKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlByb21pc2UgY29uc3RydWN0b3IncyBhcmd1bWVudCBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICB9XG4gICAgdGhpcy5fZGVmZXJyZWRTdGF0ZSA9IDA7XG4gICAgdGhpcy5fc3RhdGUgPSAwO1xuICAgIHRoaXMuX3ZhbHVlID0gbnVsbDtcbiAgICB0aGlzLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIGlmIChmbiA9PT0gbm9vcCkgcmV0dXJuO1xuICAgIGRvUmVzb2x2ZShmbiwgdGhpcyk7XG4gIH1cbiAgUHJvbWlzZS5fb25IYW5kbGUgPSBudWxsO1xuICBQcm9taXNlLl9vblJlamVjdCA9IG51bGw7XG4gIFByb21pc2UuX25vb3AgPSBub29wO1xuXG4gIFByb21pc2UucHJvdG90eXBlLnRoZW4gPSBmdW5jdGlvbihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgIGlmICh0aGlzLmNvbnN0cnVjdG9yICE9PSBQcm9taXNlKSB7XG4gICAgICByZXR1cm4gc2FmZVRoZW4odGhpcywgb25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQpO1xuICAgIH1cbiAgICB2YXIgcmVzID0gbmV3IFByb21pc2Uobm9vcCk7XG4gICAgaGFuZGxlKHRoaXMsIG5ldyBIYW5kbGVyKG9uRnVsZmlsbGVkLCBvblJlamVjdGVkLCByZXMpKTtcbiAgICByZXR1cm4gcmVzO1xuICB9O1xuXG4gIGZ1bmN0aW9uIHNhZmVUaGVuKHNlbGYsIG9uRnVsZmlsbGVkLCBvblJlamVjdGVkKSB7XG4gICAgcmV0dXJuIG5ldyBzZWxmLmNvbnN0cnVjdG9yKGZ1bmN0aW9uKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgdmFyIHJlcyA9IG5ldyBQcm9taXNlKG5vb3ApO1xuICAgICAgcmVzLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KTtcbiAgICAgIGhhbmRsZShzZWxmLCBuZXcgSGFuZGxlcihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCwgcmVzKSk7XG4gICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gaGFuZGxlKHNlbGYsIGRlZmVycmVkKSB7XG4gICAgd2hpbGUgKHNlbGYuX3N0YXRlID09PSAzKSB7XG4gICAgICBzZWxmID0gc2VsZi5fdmFsdWU7XG4gICAgfVxuICAgIGlmIChQcm9taXNlLl9vbkhhbmRsZSkge1xuICAgICAgUHJvbWlzZS5fb25IYW5kbGUoc2VsZik7XG4gICAgfVxuICAgIGlmIChzZWxmLl9zdGF0ZSA9PT0gMCkge1xuICAgICAgaWYgKHNlbGYuX2RlZmVycmVkU3RhdGUgPT09IDApIHtcbiAgICAgICAgc2VsZi5fZGVmZXJyZWRTdGF0ZSA9IDE7XG4gICAgICAgIHNlbGYuX2RlZmVycmVkcyA9IGRlZmVycmVkO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMSkge1xuICAgICAgICBzZWxmLl9kZWZlcnJlZFN0YXRlID0gMjtcbiAgICAgICAgc2VsZi5fZGVmZXJyZWRzID0gW3NlbGYuX2RlZmVycmVkcywgZGVmZXJyZWRdO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBzZWxmLl9kZWZlcnJlZHMucHVzaChkZWZlcnJlZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGhhbmRsZVJlc29sdmVkKHNlbGYsIGRlZmVycmVkKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGhhbmRsZVJlc29sdmVkKHNlbGYsIGRlZmVycmVkKSB7XG4gICAgbmV4dFRpY2soZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgY2IgPSBzZWxmLl9zdGF0ZSA9PT0gMSA/IGRlZmVycmVkLm9uRnVsZmlsbGVkIDogZGVmZXJyZWQub25SZWplY3RlZDtcbiAgICAgIGlmIChjYiA9PT0gbnVsbCkge1xuICAgICAgICBpZiAoc2VsZi5fc3RhdGUgPT09IDEpIHtcbiAgICAgICAgICByZXNvbHZlKGRlZmVycmVkLnByb21pc2UsIHNlbGYuX3ZhbHVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZWplY3QoZGVmZXJyZWQucHJvbWlzZSwgc2VsZi5fdmFsdWUpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHZhciByZXQgPSB0cnlDYWxsT25lKGNiLCBzZWxmLl92YWx1ZSk7XG4gICAgICBpZiAocmV0ID09PSBJU19FUlJPUikge1xuICAgICAgICByZWplY3QoZGVmZXJyZWQucHJvbWlzZSwgTEFTVF9FUlJPUik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXNvbHZlKGRlZmVycmVkLnByb21pc2UsIHJldCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gcmVzb2x2ZShzZWxmLCBuZXdWYWx1ZSkge1xuICAgIC8vIFByb21pc2UgUmVzb2x1dGlvbiBQcm9jZWR1cmU6IGh0dHBzOi8vZ2l0aHViLmNvbS9wcm9taXNlcy1hcGx1cy9wcm9taXNlcy1zcGVjI3RoZS1wcm9taXNlLXJlc29sdXRpb24tcHJvY2VkdXJlXG4gICAgaWYgKG5ld1ZhbHVlID09PSBzZWxmKSB7XG4gICAgICByZXR1cm4gcmVqZWN0KHNlbGYsIG5ldyBUeXBlRXJyb3IoJ0EgcHJvbWlzZSBjYW5ub3QgYmUgcmVzb2x2ZWQgd2l0aCBpdHNlbGYuJykpO1xuICAgIH1cbiAgICBpZiAobmV3VmFsdWUgJiYgKHR5cGVvZiBuZXdWYWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIG5ld1ZhbHVlID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgdmFyIHRoZW4gPSBnZXRUaGVuKG5ld1ZhbHVlKTtcbiAgICAgIGlmICh0aGVuID09PSBJU19FUlJPUikge1xuICAgICAgICByZXR1cm4gcmVqZWN0KHNlbGYsIExBU1RfRVJST1IpO1xuICAgICAgfVxuICAgICAgaWYgKHRoZW4gPT09IHNlbGYudGhlbiAmJiBuZXdWYWx1ZSBpbnN0YW5jZW9mIFByb21pc2UpIHtcbiAgICAgICAgc2VsZi5fc3RhdGUgPSAzO1xuICAgICAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgICAgICBmaW5hbGUoc2VsZik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoZW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZG9SZXNvbHZlKHRoZW4uYmluZChuZXdWYWx1ZSksIHNlbGYpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIHNlbGYuX3N0YXRlID0gMTtcbiAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgIGZpbmFsZShzZWxmKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHJlamVjdChzZWxmLCBuZXdWYWx1ZSkge1xuICAgIHNlbGYuX3N0YXRlID0gMjtcbiAgICBzZWxmLl92YWx1ZSA9IG5ld1ZhbHVlO1xuICAgIGlmIChQcm9taXNlLl9vblJlamVjdCkge1xuICAgICAgUHJvbWlzZS5fb25SZWplY3Qoc2VsZiwgbmV3VmFsdWUpO1xuICAgIH1cbiAgICBmaW5hbGUoc2VsZik7XG4gIH1cbiAgZnVuY3Rpb24gZmluYWxlKHNlbGYpIHtcbiAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMSkge1xuICAgICAgaGFuZGxlKHNlbGYsIHNlbGYuX2RlZmVycmVkcyk7XG4gICAgICBzZWxmLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIH1cbiAgICBpZiAoc2VsZi5fZGVmZXJyZWRTdGF0ZSA9PT0gMikge1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzZWxmLl9kZWZlcnJlZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaGFuZGxlKHNlbGYsIHNlbGYuX2RlZmVycmVkc1tpXSk7XG4gICAgICB9XG4gICAgICBzZWxmLl9kZWZlcnJlZHMgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIEhhbmRsZXIob25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQsIHByb21pc2UpIHtcbiAgICB0aGlzLm9uRnVsZmlsbGVkID0gdHlwZW9mIG9uRnVsZmlsbGVkID09PSAnZnVuY3Rpb24nID8gb25GdWxmaWxsZWQgOiBudWxsO1xuICAgIHRoaXMub25SZWplY3RlZCA9IHR5cGVvZiBvblJlamVjdGVkID09PSAnZnVuY3Rpb24nID8gb25SZWplY3RlZCA6IG51bGw7XG4gICAgdGhpcy5wcm9taXNlID0gcHJvbWlzZTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUYWtlIGEgcG90ZW50aWFsbHkgbWlzYmVoYXZpbmcgcmVzb2x2ZXIgZnVuY3Rpb24gYW5kIG1ha2Ugc3VyZVxuICAgKiBvbkZ1bGZpbGxlZCBhbmQgb25SZWplY3RlZCBhcmUgb25seSBjYWxsZWQgb25jZS5cbiAgICpcbiAgICogTWFrZXMgbm8gZ3VhcmFudGVlcyBhYm91dCBhc3luY2hyb255LlxuICAgKi9cbiAgZnVuY3Rpb24gZG9SZXNvbHZlKGZuLCBwcm9taXNlKSB7XG4gICAgdmFyIGRvbmUgPSBmYWxzZTtcbiAgICB2YXIgcmVzID0gdHJ5Q2FsbFR3byhcbiAgICAgIGZuLFxuICAgICAgZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgaWYgKGRvbmUpIHJldHVybjtcbiAgICAgICAgZG9uZSA9IHRydWU7XG4gICAgICAgIHJlc29sdmUocHJvbWlzZSwgdmFsdWUpO1xuICAgICAgfSxcbiAgICAgIGZ1bmN0aW9uKHJlYXNvbikge1xuICAgICAgICBpZiAoZG9uZSkgcmV0dXJuO1xuICAgICAgICBkb25lID0gdHJ1ZTtcbiAgICAgICAgcmVqZWN0KHByb21pc2UsIHJlYXNvbik7XG4gICAgICB9XG4gICAgKTtcbiAgICBpZiAoIWRvbmUgJiYgcmVzID09PSBJU19FUlJPUikge1xuICAgICAgZG9uZSA9IHRydWU7XG4gICAgICByZWplY3QocHJvbWlzZSwgTEFTVF9FUlJPUik7XG4gICAgfVxuICB9XG4gIHJldHVybiBQcm9taXNlO1xufTtcbiIsICIvKipcbiAqIEBsaWNlbnNlXG5Db3B5cmlnaHQgKGMpIDIwMTQgRm9yYmVzIExpbmRlc2F5XG5cblBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbm9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbmluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbnRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbmNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW5cbmFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG5USEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG5JTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbkZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbk9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU5cblRIRSBTT0ZUV0FSRS5cbiAqL1xuJ3VzZSBzdHJpY3QnO1xuXG4vL1RoaXMgZmlsZSBjb250YWlucyB0aGUgRVM2IGV4dGVuc2lvbnMgdG8gdGhlIGNvcmUgUHJvbWlzZXMvQSsgQVBJXG5cbm1vZHVsZS5leHBvcnRzID0gUHJvbWlzZSA9PiB7XG4gIC8qIFN0YXRpYyBGdW5jdGlvbnMgKi9cblxuICB2YXIgVFJVRSA9IHZhbHVlUHJvbWlzZSh0cnVlKTtcbiAgdmFyIEZBTFNFID0gdmFsdWVQcm9taXNlKGZhbHNlKTtcbiAgdmFyIE5VTEwgPSB2YWx1ZVByb21pc2UobnVsbCk7XG4gIHZhciBVTkRFRklORUQgPSB2YWx1ZVByb21pc2UodW5kZWZpbmVkKTtcbiAgdmFyIFpFUk8gPSB2YWx1ZVByb21pc2UoMCk7XG4gIHZhciBFTVBUWVNUUklORyA9IHZhbHVlUHJvbWlzZSgnJyk7XG5cbiAgZnVuY3Rpb24gdmFsdWVQcm9taXNlKHZhbHVlKSB7XG4gICAgdmFyIHAgPSBuZXcgUHJvbWlzZShQcm9taXNlLl9ub29wKTtcbiAgICBwLl9zdGF0ZSA9IDE7XG4gICAgcC5fdmFsdWUgPSB2YWx1ZTtcbiAgICByZXR1cm4gcDtcbiAgfVxuICBQcm9taXNlLnJlc29sdmUgPSBmdW5jdGlvbih2YWx1ZSkge1xuICAgIGlmICh2YWx1ZSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiB2YWx1ZTtcblxuICAgIGlmICh2YWx1ZSA9PT0gbnVsbCkgcmV0dXJuIE5VTEw7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHJldHVybiBVTkRFRklORUQ7XG4gICAgaWYgKHZhbHVlID09PSB0cnVlKSByZXR1cm4gVFJVRTtcbiAgICBpZiAodmFsdWUgPT09IGZhbHNlKSByZXR1cm4gRkFMU0U7XG4gICAgaWYgKHZhbHVlID09PSAwKSByZXR1cm4gWkVSTztcbiAgICBpZiAodmFsdWUgPT09ICcnKSByZXR1cm4gRU1QVFlTVFJJTkc7XG5cbiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyB8fCB0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIHZhciB0aGVuID0gdmFsdWUudGhlbjtcbiAgICAgICAgaWYgKHR5cGVvZiB0aGVuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHRoZW4uYmluZCh2YWx1ZSkpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChleCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgcmVqZWN0KGV4KTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZVByb21pc2UodmFsdWUpO1xuICB9O1xuXG4gIHZhciBpdGVyYWJsZVRvQXJyYXkgPSBmdW5jdGlvbihpdGVyYWJsZSkge1xuICAgIGlmICh0eXBlb2YgQXJyYXkuZnJvbSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgLy8gRVMyMDE1KywgaXRlcmFibGVzIGV4aXN0XG4gICAgICBpdGVyYWJsZVRvQXJyYXkgPSBBcnJheS5mcm9tO1xuICAgICAgcmV0dXJuIEFycmF5LmZyb20oaXRlcmFibGUpO1xuICAgIH1cblxuICAgIC8vIEVTNSwgb25seSBhcnJheXMgYW5kIGFycmF5LWxpa2VzIGV4aXN0XG4gICAgaXRlcmFibGVUb0FycmF5ID0gZnVuY3Rpb24oeCkge1xuICAgICAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKHgpO1xuICAgIH07XG4gICAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGl0ZXJhYmxlKTtcbiAgfTtcblxuICBQcm9taXNlLmFsbCA9IGZ1bmN0aW9uKGFycikge1xuICAgIHZhciBhcmdzID0gaXRlcmFibGVUb0FycmF5KGFycik7XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHJldHVybiByZXNvbHZlKFtdKTtcbiAgICAgIHZhciByZW1haW5pbmcgPSBhcmdzLmxlbmd0aDtcbiAgICAgIGZ1bmN0aW9uIHJlcyhpLCB2YWwpIHtcbiAgICAgICAgaWYgKHZhbCAmJiAodHlwZW9mIHZhbCA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbCA9PT0gJ2Z1bmN0aW9uJykpIHtcbiAgICAgICAgICBpZiAodmFsIGluc3RhbmNlb2YgUHJvbWlzZSAmJiB2YWwudGhlbiA9PT0gUHJvbWlzZS5wcm90b3R5cGUudGhlbikge1xuICAgICAgICAgICAgd2hpbGUgKHZhbC5fc3RhdGUgPT09IDMpIHtcbiAgICAgICAgICAgICAgdmFsID0gdmFsLl92YWx1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh2YWwuX3N0YXRlID09PSAxKSByZXR1cm4gcmVzKGksIHZhbC5fdmFsdWUpO1xuICAgICAgICAgICAgaWYgKHZhbC5fc3RhdGUgPT09IDIpIHJlamVjdCh2YWwuX3ZhbHVlKTtcbiAgICAgICAgICAgIHZhbC50aGVuKGZ1bmN0aW9uKHZhbCkge1xuICAgICAgICAgICAgICByZXMoaSwgdmFsKTtcbiAgICAgICAgICAgIH0sIHJlamVjdCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZhciB0aGVuID0gdmFsLnRoZW47XG4gICAgICAgICAgICBpZiAodHlwZW9mIHRoZW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgdmFyIHAgPSBuZXcgUHJvbWlzZSh0aGVuLmJpbmQodmFsKSk7XG4gICAgICAgICAgICAgIHAudGhlbihmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgICAgICByZXMoaSwgdmFsKTtcbiAgICAgICAgICAgICAgfSwgcmVqZWN0KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBhcmdzW2ldID0gdmFsO1xuICAgICAgICBpZiAoLS1yZW1haW5pbmcgPT09IDApIHtcbiAgICAgICAgICByZXNvbHZlKGFyZ3MpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyZ3MubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzKGksIGFyZ3NbaV0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UuYWxsU2V0dGxlZCA9IGZ1bmN0aW9uKGFycikge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlKSB7XG4gICAgICAvLyBDb25zdW1lIHRoZSBpdGVyYWJsZSBpbnNpZGUgdGhlIGV4ZWN1dG9yIHNvIGEgbm9uLWl0ZXJhYmxlIGlucHV0IG9yIGFcbiAgICAgIC8vIHRocm93aW5nIGl0ZXJhdG9yIHN1cmZhY2VzIGFzIGEgcmVqZWN0ZWQgcHJvbWlzZSAobWF0Y2hpbmcgdGhlIHNwZWMpXG4gICAgICAvLyBpbnN0ZWFkIG9mIGVzY2FwaW5nIHN5bmNocm9ub3VzbHkgYXQgdGhlIGNhbGwgc2l0ZS5cbiAgICAgIHZhciBhcmdzID0gaXRlcmFibGVUb0FycmF5KGFycik7XG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHJldHVybiByZXNvbHZlKFtdKTtcbiAgICAgIHZhciByZW1haW5pbmcgPSBhcmdzLmxlbmd0aDtcblxuICAgICAgZnVuY3Rpb24gc2V0dGxlKGksIHN0YXR1cywgdmFsdWVPclJlYXNvbikge1xuICAgICAgICBhcmdzW2ldID1cbiAgICAgICAgICBzdGF0dXMgPT09ICdmdWxmaWxsZWQnXG4gICAgICAgICAgICA/IHsgc3RhdHVzOiBzdGF0dXMsIHZhbHVlOiB2YWx1ZU9yUmVhc29uIH1cbiAgICAgICAgICAgIDogeyBzdGF0dXM6IHN0YXR1cywgcmVhc29uOiB2YWx1ZU9yUmVhc29uIH07XG4gICAgICAgIGlmICgtLXJlbWFpbmluZyA9PT0gMCkge1xuICAgICAgICAgIHJlc29sdmUoYXJncyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZnVuY3Rpb24gcmVzKGksIHZhbHVlKSB7XG4gICAgICAgIFByb21pc2UucmVzb2x2ZSh2YWx1ZSkudGhlbihcbiAgICAgICAgICBmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgIHNldHRsZShpLCAnZnVsZmlsbGVkJywgdmFsKTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIGZ1bmN0aW9uKHJlYXNvbikge1xuICAgICAgICAgICAgc2V0dGxlKGksICdyZWplY3RlZCcsIHJlYXNvbik7XG4gICAgICAgICAgfVxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyZ3MubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgcmVzKGksIGFyZ3NbaV0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UucmVqZWN0ID0gZnVuY3Rpb24odmFsdWUpIHtcbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICByZWplY3QodmFsdWUpO1xuICAgIH0pO1xuICB9O1xuXG4gIFByb21pc2UucmFjZSA9IGZ1bmN0aW9uKHZhbHVlcykge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIGl0ZXJhYmxlVG9BcnJheSh2YWx1ZXMpLmZvckVhY2goZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgUHJvbWlzZS5yZXNvbHZlKHZhbHVlKS50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfTtcblxuICAvKiBQcm90b3R5cGUgTWV0aG9kcyAqL1xuXG4gIFByb21pc2UucHJvdG90eXBlWydjYXRjaCddID0gZnVuY3Rpb24ob25SZWplY3RlZCkge1xuICAgIHJldHVybiB0aGlzLnRoZW4obnVsbCwgb25SZWplY3RlZCk7XG4gIH07XG4gIFByb21pc2UucHJvdG90eXBlLmRvbmUgPSBmdW5jdGlvbihvbkZ1bGZpbGxlZCwgb25SZWplY3RlZCkge1xuICAgIHZhciBzZWxmID0gYXJndW1lbnRzLmxlbmd0aCA/IHRoaXMudGhlbi5hcHBseSh0aGlzLCBhcmd1bWVudHMpIDogdGhpcztcbiAgICBzZWxmLnRoZW4obnVsbCwgZnVuY3Rpb24oZXJyKSB7XG4gICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICB0aHJvdyBlcnI7XG4gICAgICB9LCAwKTtcbiAgICB9KTtcbiAgfTtcbiAgUHJvbWlzZS5wcm90b3R5cGUuZmluYWxseSA9IGZ1bmN0aW9uKGYpIHtcbiAgICByZXR1cm4gdGhpcy50aGVuKFxuICAgICAgZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmKCkpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgICBmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmKCkpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICApO1xuICB9O1xuICByZXR1cm4gUHJvbWlzZTtcbn07XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0IEZvcmJlcyBMaW5kZXNheVxuXG5QZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG5vZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG5pbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG50byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG5jb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbmZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cblRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluXG5hbGwgY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG5GSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbkFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbkxJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG5PVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOXG5USEUgU09GVFdBUkUuXG4gKi9cbid1c2Ugc3RyaWN0JztcblxubW9kdWxlLmV4cG9ydHMgPSAoUHJvbWlzZSwgc2V0VGltZW91dCwgY2xlYXJUaW1lb3V0KSA9PiB7XG4gIHZhciBERUZBVUxUX1dISVRFTElTVCA9IFtSZWZlcmVuY2VFcnJvciwgVHlwZUVycm9yLCBSYW5nZUVycm9yXTtcblxuICB2YXIgZW5hYmxlZCA9IGZhbHNlO1xuXG4gIGZ1bmN0aW9uIGRpc2FibGUoKSB7XG4gICAgZW5hYmxlZCA9IGZhbHNlO1xuICAgIFByb21pc2UuX29uSGFuZGxlID0gbnVsbDtcbiAgICBQcm9taXNlLl9vblJlamVjdCA9IG51bGw7XG4gIH1cblxuICBmdW5jdGlvbiBlbmFibGUob3B0aW9ucykge1xuICAgIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuICAgIGlmIChlbmFibGVkKSBkaXNhYmxlKCk7XG4gICAgZW5hYmxlZCA9IHRydWU7XG4gICAgdmFyIGlkID0gMDtcbiAgICB2YXIgZGlzcGxheUlkID0gMDtcbiAgICB2YXIgcmVqZWN0aW9ucyA9IHt9O1xuICAgIFByb21pc2UuX29uSGFuZGxlID0gZnVuY3Rpb24ocHJvbWlzZSkge1xuICAgICAgaWYgKFxuICAgICAgICBwcm9taXNlLl9zdGF0ZSA9PT0gMiAmJiAvLyBJUyBSRUpFQ1RFRFxuICAgICAgICByZWplY3Rpb25zW3Byb21pc2UuX3JlamVjdGlvbklkXVxuICAgICAgKSB7XG4gICAgICAgIGlmIChyZWplY3Rpb25zW3Byb21pc2UuX3JlamVjdGlvbklkXS5sb2dnZWQpIHtcbiAgICAgICAgICBvbkhhbmRsZWQocHJvbWlzZS5fcmVqZWN0aW9uSWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNsZWFyVGltZW91dCAmJiBjbGVhclRpbWVvdXQocmVqZWN0aW9uc1twcm9taXNlLl9yZWplY3Rpb25JZF0udGltZW91dCk7XG4gICAgICAgIH1cbiAgICAgICAgZGVsZXRlIHJlamVjdGlvbnNbcHJvbWlzZS5fcmVqZWN0aW9uSWRdO1xuICAgICAgfVxuICAgIH07XG4gICAgUHJvbWlzZS5fb25SZWplY3QgPSBmdW5jdGlvbihwcm9taXNlLCBlcnIpIHtcbiAgICAgIGlmIChwcm9taXNlLl9kZWZlcnJlZFN0YXRlID09PSAwKSB7XG4gICAgICAgIC8vIG5vdCB5ZXQgaGFuZGxlZFxuICAgICAgICBwcm9taXNlLl9yZWplY3Rpb25JZCA9IGlkKys7XG4gICAgICAgIHJlamVjdGlvbnNbcHJvbWlzZS5fcmVqZWN0aW9uSWRdID0ge1xuICAgICAgICAgIGRpc3BsYXlJZDogbnVsbCxcbiAgICAgICAgICBlcnJvcjogZXJyLFxuICAgICAgICAgIHRpbWVvdXQ6IHNldFRpbWVvdXQoXG4gICAgICAgICAgICBvblVuaGFuZGxlZC5iaW5kKG51bGwsIHByb21pc2UpLCAwKSxcbiAgICAgICAgICBsb2dnZWQ6IGZhbHNlLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgIH07XG4gICAgZnVuY3Rpb24gb25VbmhhbmRsZWQocHJvbWlzZSkge1xuICAgICAgY29uc3QgaWQgPSBwcm9taXNlLl9yZWplY3Rpb25JZDtcbiAgICAgIGlmIChvcHRpb25zLmFsbFJlamVjdGlvbnMgfHwgbWF0Y2hXaGl0ZWxpc3QocmVqZWN0aW9uc1tpZF0uZXJyb3IsIG9wdGlvbnMud2hpdGVsaXN0IHx8IERFRkFVTFRfV0hJVEVMSVNUKSkge1xuICAgICAgICByZWplY3Rpb25zW2lkXS5kaXNwbGF5SWQgPSBkaXNwbGF5SWQrKztcbiAgICAgICAgaWYgKG9wdGlvbnMub25VbmhhbmRsZWQpIHtcbiAgICAgICAgICByZWplY3Rpb25zW2lkXS5sb2dnZWQgPSB0cnVlO1xuICAgICAgICAgIGlmIChyZWplY3Rpb25zW2lkXS5lcnJvciAmJiAhKHJlamVjdGlvbnNbaWRdLmVycm9yIGluc3RhbmNlb2YgRXJyb3IpKSB7XG4gICAgICAgICAgICBjb25zdCBlcnJvciA9IG5ldyBFcnJvcihKU09OLnN0cmluZ2lmeShyZWplY3Rpb25zW2lkXS5lcnJvcikpO1xuICAgICAgICAgICAgZXJyb3Iuc3RhY2sgPSBwcm9taXNlLl9fY3JlYXRlU3RhY2s7XG4gICAgICAgICAgICByZWplY3Rpb25zW2lkXS5lcnJvciA9IGVycm9yO1xuICAgICAgICAgIH1cbiAgICAgICAgICBvcHRpb25zLm9uVW5oYW5kbGVkKHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCwgcmVqZWN0aW9uc1tpZF0uZXJyb3IpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJlamVjdGlvbnNbaWRdLmxvZ2dlZCA9IHRydWU7XG4gICAgICAgICAgbG9nRXJyb3IocmVqZWN0aW9uc1tpZF0uZGlzcGxheUlkLCByZWplY3Rpb25zW2lkXS5lcnJvcik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZnVuY3Rpb24gb25IYW5kbGVkKGlkKSB7XG4gICAgICBpZiAocmVqZWN0aW9uc1tpZF0ubG9nZ2VkKSB7XG4gICAgICAgIGlmIChvcHRpb25zLm9uSGFuZGxlZCkge1xuICAgICAgICAgIG9wdGlvbnMub25IYW5kbGVkKHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCwgcmVqZWN0aW9uc1tpZF0uZXJyb3IpO1xuICAgICAgICB9IGVsc2UgaWYgKCFyZWplY3Rpb25zW2lkXS5vblVuaGFuZGxlZCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignUHJvbWlzZSBSZWplY3Rpb24gSGFuZGxlZCAoaWQ6ICcgKyByZWplY3Rpb25zW2lkXS5kaXNwbGF5SWQgKyAnKTonKTtcbiAgICAgICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICAgICAnICBUaGlzIG1lYW5zIHlvdSBjYW4gaWdub3JlIGFueSBwcmV2aW91cyBtZXNzYWdlcyBvZiB0aGUgZm9ybSBcIlBvc3NpYmxlIFVuaGFuZGxlZCBQcm9taXNlIFJlamVjdGlvblwiIHdpdGggaWQgJyArXG4gICAgICAgICAgICAgIHJlamVjdGlvbnNbaWRdLmRpc3BsYXlJZCArXG4gICAgICAgICAgICAgICcuJ1xuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIFByb21pc2U7XG4gIH1cblxuICBmdW5jdGlvbiBsb2dFcnJvcihpZCwgZXJyb3IpIHtcbiAgICBjb25zb2xlLndhcm4oJ1Bvc3NpYmxlIFVuaGFuZGxlZCBQcm9taXNlIFJlamVjdGlvbiAoaWQ6ICcgKyBpZCArICcpOicpO1xuICAgIHZhciBlcnJTdHIgPSAoZXJyb3IgJiYgKGVycm9yLnN0YWNrIHx8IGVycm9yKSkgKyAnJztcbiAgICBlcnJTdHIuc3BsaXQoJ1xcbicpLmZvckVhY2goZnVuY3Rpb24obGluZSkge1xuICAgICAgY29uc29sZS53YXJuKCcgICcgKyBsaW5lKTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIG1hdGNoV2hpdGVsaXN0KGVycm9yLCBsaXN0KSB7XG4gICAgcmV0dXJuIGxpc3Quc29tZShmdW5jdGlvbihjbHMpIHtcbiAgICAgIHJldHVybiBlcnJvciBpbnN0YW5jZW9mIGNscztcbiAgICB9KTtcbiAgfVxuICByZXR1cm4ge1xuICAgIGVuYWJsZSxcbiAgICBkaXNhYmxlLFxuICB9O1xufTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG52YXIgcHJvbWlzZUZhY3RvciA9IHJlcXVpcmUoJy4vY29yZScpO1xudmFyIGVzNiA9IHJlcXVpcmUoJy4vZXM2LWV4dGVuc2lvbnMnKTtcbnZhciByZWplY3Rpb25IYW5kbGUgPSByZXF1aXJlKCcuL3JlamVjdGlvbi10cmFja2luZycpO1xudmFyIGdnID0gbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tbXVsdGktYXNzaWduXG5nZy5nZXRQcm9taXNlID0gbW9kdWxlLmV4cG9ydHMuZ2V0UHJvbWlzZSA9IChvcHQpID0+IHtcbiAgdmFyIHNldFRpbWVvdXQgPSBvcHQuc2V0VGltZW91dDtcbiAgdmFyIG9uVW5oYW5kbGVkID0gb3B0Lm9uVW5oYW5kbGVkO1xuICB2YXIgY2xlYXJUaW1lb3V0ID0gb3B0LmNsZWFyVGltZW91dDtcbiAgdmFyIG5leHRUaWNrID0gb3B0Lm5leHRUaWNrIHx8IChmbiA9PiB7IHNldFRpbWVvdXQoZm4sIDApOyB9KTtcbiAgdmFyIFByb21pc2UgPSBwcm9taXNlRmFjdG9yKHsgbmV4dFRpY2s6IG5leHRUaWNrIH0pO1xuICBQcm9taXNlID0gZXM2KFByb21pc2UpO1xuICBQcm9taXNlID0gcmVqZWN0aW9uSGFuZGxlKFByb21pc2UsIHNldFRpbWVvdXQsIGNsZWFyVGltZW91dCkuZW5hYmxlKHtcbiAgICBhbGxSZWplY3Rpb25zOiB0cnVlLFxuICAgIG9uVW5oYW5kbGVkLFxuICB9KTtcblxuICByZXR1cm4gUHJvbWlzZTtcbn07XG4iLCAiLyoqXG4gKiBDb3B5cmlnaHQgKGMpIDIwMTQtcHJlc2VudCwgRmFjZWJvb2ssIEluYy5cbiAqXG4gKiBUaGlzIHNvdXJjZSBjb2RlIGlzIGxpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZSBmb3VuZCBpbiB0aGVcbiAqIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbiAqL1xuXG52YXIgcnVudGltZSA9IChmdW5jdGlvbiAoZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcblxuICB2YXIgT3AgPSBPYmplY3QucHJvdG90eXBlO1xuICB2YXIgaGFzT3duID0gT3AuaGFzT3duUHJvcGVydHk7XG4gIHZhciB1bmRlZmluZWQ7IC8vIE1vcmUgY29tcHJlc3NpYmxlIHRoYW4gdm9pZCAwLlxuICB2YXIgJFN5bWJvbCA9IHR5cGVvZiBTeW1ib2wgPT09IFwiZnVuY3Rpb25cIiA/IFN5bWJvbCA6IHt9O1xuICB2YXIgaXRlcmF0b3JTeW1ib2wgPSAkU3ltYm9sLml0ZXJhdG9yIHx8IFwiQEBpdGVyYXRvclwiO1xuICB2YXIgYXN5bmNJdGVyYXRvclN5bWJvbCA9ICRTeW1ib2wuYXN5bmNJdGVyYXRvciB8fCBcIkBAYXN5bmNJdGVyYXRvclwiO1xuICB2YXIgdG9TdHJpbmdUYWdTeW1ib2wgPSAkU3ltYm9sLnRvU3RyaW5nVGFnIHx8IFwiQEB0b1N0cmluZ1RhZ1wiO1xuXG4gIGZ1bmN0aW9uIGRlZmluZShvYmosIGtleSwgdmFsdWUpIHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkob2JqLCBrZXksIHtcbiAgICAgIHZhbHVlOiB2YWx1ZSxcbiAgICAgIGVudW1lcmFibGU6IHRydWUsXG4gICAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgICB3cml0YWJsZTogdHJ1ZVxuICAgIH0pO1xuICAgIHJldHVybiBvYmpba2V5XTtcbiAgfVxuICB0cnkge1xuICAgIC8vIElFIDggaGFzIGEgYnJva2VuIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSB0aGF0IG9ubHkgd29ya3Mgb24gRE9NIG9iamVjdHMuXG4gICAgZGVmaW5lKHt9LCBcIlwiKTtcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgZGVmaW5lID0gZnVuY3Rpb24ob2JqLCBrZXksIHZhbHVlKSB7XG4gICAgICByZXR1cm4gb2JqW2tleV0gPSB2YWx1ZTtcbiAgICB9O1xuICB9XG5cbiAgZnVuY3Rpb24gd3JhcChpbm5lckZuLCBvdXRlckZuLCBzZWxmLCB0cnlMb2NzTGlzdCkge1xuICAgIC8vIElmIG91dGVyRm4gcHJvdmlkZWQgYW5kIG91dGVyRm4ucHJvdG90eXBlIGlzIGEgR2VuZXJhdG9yLCB0aGVuIG91dGVyRm4ucHJvdG90eXBlIGluc3RhbmNlb2YgR2VuZXJhdG9yLlxuICAgIHZhciBwcm90b0dlbmVyYXRvciA9IG91dGVyRm4gJiYgb3V0ZXJGbi5wcm90b3R5cGUgaW5zdGFuY2VvZiBHZW5lcmF0b3IgPyBvdXRlckZuIDogR2VuZXJhdG9yO1xuICAgIHZhciBnZW5lcmF0b3IgPSBPYmplY3QuY3JlYXRlKHByb3RvR2VuZXJhdG9yLnByb3RvdHlwZSk7XG4gICAgdmFyIGNvbnRleHQgPSBuZXcgQ29udGV4dCh0cnlMb2NzTGlzdCB8fCBbXSk7XG5cbiAgICAvLyBUaGUgLl9pbnZva2UgbWV0aG9kIHVuaWZpZXMgdGhlIGltcGxlbWVudGF0aW9ucyBvZiB0aGUgLm5leHQsXG4gICAgLy8gLnRocm93LCBhbmQgLnJldHVybiBtZXRob2RzLlxuICAgIGdlbmVyYXRvci5faW52b2tlID0gbWFrZUludm9rZU1ldGhvZChpbm5lckZuLCBzZWxmLCBjb250ZXh0KTtcblxuICAgIHJldHVybiBnZW5lcmF0b3I7XG4gIH1cbiAgZXhwb3J0cy53cmFwID0gd3JhcDtcblxuICAvLyBUcnkvY2F0Y2ggaGVscGVyIHRvIG1pbmltaXplIGRlb3B0aW1pemF0aW9ucy4gUmV0dXJucyBhIGNvbXBsZXRpb25cbiAgLy8gcmVjb3JkIGxpa2UgY29udGV4dC50cnlFbnRyaWVzW2ldLmNvbXBsZXRpb24uIFRoaXMgaW50ZXJmYWNlIGNvdWxkXG4gIC8vIGhhdmUgYmVlbiAoYW5kIHdhcyBwcmV2aW91c2x5KSBkZXNpZ25lZCB0byB0YWtlIGEgY2xvc3VyZSB0byBiZVxuICAvLyBpbnZva2VkIHdpdGhvdXQgYXJndW1lbnRzLCBidXQgaW4gYWxsIHRoZSBjYXNlcyB3ZSBjYXJlIGFib3V0IHdlXG4gIC8vIGFscmVhZHkgaGF2ZSBhbiBleGlzdGluZyBtZXRob2Qgd2Ugd2FudCB0byBjYWxsLCBzbyB0aGVyZSdzIG5vIG5lZWRcbiAgLy8gdG8gY3JlYXRlIGEgbmV3IGZ1bmN0aW9uIG9iamVjdC4gV2UgY2FuIGV2ZW4gZ2V0IGF3YXkgd2l0aCBhc3N1bWluZ1xuICAvLyB0aGUgbWV0aG9kIHRha2VzIGV4YWN0bHkgb25lIGFyZ3VtZW50LCBzaW5jZSB0aGF0IGhhcHBlbnMgdG8gYmUgdHJ1ZVxuICAvLyBpbiBldmVyeSBjYXNlLCBzbyB3ZSBkb24ndCBoYXZlIHRvIHRvdWNoIHRoZSBhcmd1bWVudHMgb2JqZWN0LiBUaGVcbiAgLy8gb25seSBhZGRpdGlvbmFsIGFsbG9jYXRpb24gcmVxdWlyZWQgaXMgdGhlIGNvbXBsZXRpb24gcmVjb3JkLCB3aGljaFxuICAvLyBoYXMgYSBzdGFibGUgc2hhcGUgYW5kIHNvIGhvcGVmdWxseSBzaG91bGQgYmUgY2hlYXAgdG8gYWxsb2NhdGUuXG4gIGZ1bmN0aW9uIHRyeUNhdGNoKGZuLCBvYmosIGFyZykge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4geyB0eXBlOiBcIm5vcm1hbFwiLCBhcmc6IGZuLmNhbGwob2JqLCBhcmcpIH07XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZXR1cm4geyB0eXBlOiBcInRocm93XCIsIGFyZzogZXJyIH07XG4gICAgfVxuICB9XG5cbiAgdmFyIEdlblN0YXRlU3VzcGVuZGVkU3RhcnQgPSBcInN1c3BlbmRlZFN0YXJ0XCI7XG4gIHZhciBHZW5TdGF0ZVN1c3BlbmRlZFlpZWxkID0gXCJzdXNwZW5kZWRZaWVsZFwiO1xuICB2YXIgR2VuU3RhdGVFeGVjdXRpbmcgPSBcImV4ZWN1dGluZ1wiO1xuICB2YXIgR2VuU3RhdGVDb21wbGV0ZWQgPSBcImNvbXBsZXRlZFwiO1xuXG4gIC8vIFJldHVybmluZyB0aGlzIG9iamVjdCBmcm9tIHRoZSBpbm5lckZuIGhhcyB0aGUgc2FtZSBlZmZlY3QgYXNcbiAgLy8gYnJlYWtpbmcgb3V0IG9mIHRoZSBkaXNwYXRjaCBzd2l0Y2ggc3RhdGVtZW50LlxuICB2YXIgQ29udGludWVTZW50aW5lbCA9IHt9O1xuXG4gIC8vIER1bW15IGNvbnN0cnVjdG9yIGZ1bmN0aW9ucyB0aGF0IHdlIHVzZSBhcyB0aGUgLmNvbnN0cnVjdG9yIGFuZFxuICAvLyAuY29uc3RydWN0b3IucHJvdG90eXBlIHByb3BlcnRpZXMgZm9yIGZ1bmN0aW9ucyB0aGF0IHJldHVybiBHZW5lcmF0b3JcbiAgLy8gb2JqZWN0cy4gRm9yIGZ1bGwgc3BlYyBjb21wbGlhbmNlLCB5b3UgbWF5IHdpc2ggdG8gY29uZmlndXJlIHlvdXJcbiAgLy8gbWluaWZpZXIgbm90IHRvIG1hbmdsZSB0aGUgbmFtZXMgb2YgdGhlc2UgdHdvIGZ1bmN0aW9ucy5cbiAgZnVuY3Rpb24gR2VuZXJhdG9yKCkge31cbiAgZnVuY3Rpb24gR2VuZXJhdG9yRnVuY3Rpb24oKSB7fVxuICBmdW5jdGlvbiBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZSgpIHt9XG5cbiAgLy8gVGhpcyBpcyBhIHBvbHlmaWxsIGZvciAlSXRlcmF0b3JQcm90b3R5cGUlIGZvciBlbnZpcm9ubWVudHMgdGhhdFxuICAvLyBkb24ndCBuYXRpdmVseSBzdXBwb3J0IGl0LlxuICB2YXIgSXRlcmF0b3JQcm90b3R5cGUgPSB7fTtcbiAgSXRlcmF0b3JQcm90b3R5cGVbaXRlcmF0b3JTeW1ib2xdID0gZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiB0aGlzO1xuICB9O1xuXG4gIHZhciBnZXRQcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZjtcbiAgdmFyIE5hdGl2ZUl0ZXJhdG9yUHJvdG90eXBlID0gZ2V0UHJvdG8gJiYgZ2V0UHJvdG8oZ2V0UHJvdG8odmFsdWVzKFtdKSkpO1xuICBpZiAoTmF0aXZlSXRlcmF0b3JQcm90b3R5cGUgJiZcbiAgICAgIE5hdGl2ZUl0ZXJhdG9yUHJvdG90eXBlICE9PSBPcCAmJlxuICAgICAgaGFzT3duLmNhbGwoTmF0aXZlSXRlcmF0b3JQcm90b3R5cGUsIGl0ZXJhdG9yU3ltYm9sKSkge1xuICAgIC8vIFRoaXMgZW52aXJvbm1lbnQgaGFzIGEgbmF0aXZlICVJdGVyYXRvclByb3RvdHlwZSU7IHVzZSBpdCBpbnN0ZWFkXG4gICAgLy8gb2YgdGhlIHBvbHlmaWxsLlxuICAgIEl0ZXJhdG9yUHJvdG90eXBlID0gTmF0aXZlSXRlcmF0b3JQcm90b3R5cGU7XG4gIH1cblxuICB2YXIgR3AgPSBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZS5wcm90b3R5cGUgPVxuICAgIEdlbmVyYXRvci5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKEl0ZXJhdG9yUHJvdG90eXBlKTtcbiAgR2VuZXJhdG9yRnVuY3Rpb24ucHJvdG90eXBlID0gR3AuY29uc3RydWN0b3IgPSBHZW5lcmF0b3JGdW5jdGlvblByb3RvdHlwZTtcbiAgR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUuY29uc3RydWN0b3IgPSBHZW5lcmF0b3JGdW5jdGlvbjtcbiAgR2VuZXJhdG9yRnVuY3Rpb24uZGlzcGxheU5hbWUgPSBkZWZpbmUoXG4gICAgR2VuZXJhdG9yRnVuY3Rpb25Qcm90b3R5cGUsXG4gICAgdG9TdHJpbmdUYWdTeW1ib2wsXG4gICAgXCJHZW5lcmF0b3JGdW5jdGlvblwiXG4gICk7XG5cbiAgLy8gSGVscGVyIGZvciBkZWZpbmluZyB0aGUgLm5leHQsIC50aHJvdywgYW5kIC5yZXR1cm4gbWV0aG9kcyBvZiB0aGVcbiAgLy8gSXRlcmF0b3IgaW50ZXJmYWNlIGluIHRlcm1zIG9mIGEgc2luZ2xlIC5faW52b2tlIG1ldGhvZC5cbiAgZnVuY3Rpb24gZGVmaW5lSXRlcmF0b3JNZXRob2RzKHByb3RvdHlwZSkge1xuICAgIFtcIm5leHRcIiwgXCJ0aHJvd1wiLCBcInJldHVyblwiXS5mb3JFYWNoKGZ1bmN0aW9uKG1ldGhvZCkge1xuICAgICAgZGVmaW5lKHByb3RvdHlwZSwgbWV0aG9kLCBmdW5jdGlvbihhcmcpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2ludm9rZShtZXRob2QsIGFyZyk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIGV4cG9ydHMuaXNHZW5lcmF0b3JGdW5jdGlvbiA9IGZ1bmN0aW9uKGdlbkZ1bikge1xuICAgIHZhciBjdG9yID0gdHlwZW9mIGdlbkZ1biA9PT0gXCJmdW5jdGlvblwiICYmIGdlbkZ1bi5jb25zdHJ1Y3RvcjtcbiAgICByZXR1cm4gY3RvclxuICAgICAgPyBjdG9yID09PSBHZW5lcmF0b3JGdW5jdGlvbiB8fFxuICAgICAgICAvLyBGb3IgdGhlIG5hdGl2ZSBHZW5lcmF0b3JGdW5jdGlvbiBjb25zdHJ1Y3RvciwgdGhlIGJlc3Qgd2UgY2FuXG4gICAgICAgIC8vIGRvIGlzIHRvIGNoZWNrIGl0cyAubmFtZSBwcm9wZXJ0eS5cbiAgICAgICAgKGN0b3IuZGlzcGxheU5hbWUgfHwgY3Rvci5uYW1lKSA9PT0gXCJHZW5lcmF0b3JGdW5jdGlvblwiXG4gICAgICA6IGZhbHNlO1xuICB9O1xuXG4gIGV4cG9ydHMubWFyayA9IGZ1bmN0aW9uKGdlbkZ1bikge1xuICAgIGlmIChPYmplY3Quc2V0UHJvdG90eXBlT2YpIHtcbiAgICAgIE9iamVjdC5zZXRQcm90b3R5cGVPZihnZW5GdW4sIEdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZ2VuRnVuLl9fcHJvdG9fXyA9IEdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlO1xuICAgICAgZGVmaW5lKGdlbkZ1biwgdG9TdHJpbmdUYWdTeW1ib2wsIFwiR2VuZXJhdG9yRnVuY3Rpb25cIik7XG4gICAgfVxuICAgIGdlbkZ1bi5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKEdwKTtcbiAgICByZXR1cm4gZ2VuRnVuO1xuICB9O1xuXG4gIC8vIFdpdGhpbiB0aGUgYm9keSBvZiBhbnkgYXN5bmMgZnVuY3Rpb24sIGBhd2FpdCB4YCBpcyB0cmFuc2Zvcm1lZCB0b1xuICAvLyBgeWllbGQgcmVnZW5lcmF0b3JSdW50aW1lLmF3cmFwKHgpYCwgc28gdGhhdCB0aGUgcnVudGltZSBjYW4gdGVzdFxuICAvLyBgaGFzT3duLmNhbGwodmFsdWUsIFwiX19hd2FpdFwiKWAgdG8gZGV0ZXJtaW5lIGlmIHRoZSB5aWVsZGVkIHZhbHVlIGlzXG4gIC8vIG1lYW50IHRvIGJlIGF3YWl0ZWQuXG4gIGV4cG9ydHMuYXdyYXAgPSBmdW5jdGlvbihhcmcpIHtcbiAgICByZXR1cm4geyBfX2F3YWl0OiBhcmcgfTtcbiAgfTtcblxuICBmdW5jdGlvbiBBc3luY0l0ZXJhdG9yKGdlbmVyYXRvciwgUHJvbWlzZUltcGwpIHtcbiAgICBmdW5jdGlvbiBpbnZva2UobWV0aG9kLCBhcmcsIHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgdmFyIHJlY29yZCA9IHRyeUNhdGNoKGdlbmVyYXRvclttZXRob2RdLCBnZW5lcmF0b3IsIGFyZyk7XG4gICAgICBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgICByZWplY3QocmVjb3JkLmFyZyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2YXIgcmVzdWx0ID0gcmVjb3JkLmFyZztcbiAgICAgICAgdmFyIHZhbHVlID0gcmVzdWx0LnZhbHVlO1xuICAgICAgICBpZiAodmFsdWUgJiZcbiAgICAgICAgICAgIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJlxuICAgICAgICAgICAgaGFzT3duLmNhbGwodmFsdWUsIFwiX19hd2FpdFwiKSkge1xuICAgICAgICAgIHJldHVybiBQcm9taXNlSW1wbC5yZXNvbHZlKHZhbHVlLl9fYXdhaXQpLnRoZW4oZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgICAgIGludm9rZShcIm5leHRcIiwgdmFsdWUsIHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgfSwgZnVuY3Rpb24oZXJyKSB7XG4gICAgICAgICAgICBpbnZva2UoXCJ0aHJvd1wiLCBlcnIsIHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gUHJvbWlzZUltcGwucmVzb2x2ZSh2YWx1ZSkudGhlbihmdW5jdGlvbih1bndyYXBwZWQpIHtcbiAgICAgICAgICAvLyBXaGVuIGEgeWllbGRlZCBQcm9taXNlIGlzIHJlc29sdmVkLCBpdHMgZmluYWwgdmFsdWUgYmVjb21lc1xuICAgICAgICAgIC8vIHRoZSAudmFsdWUgb2YgdGhlIFByb21pc2U8e3ZhbHVlLGRvbmV9PiByZXN1bHQgZm9yIHRoZVxuICAgICAgICAgIC8vIGN1cnJlbnQgaXRlcmF0aW9uLlxuICAgICAgICAgIHJlc3VsdC52YWx1ZSA9IHVud3JhcHBlZDtcbiAgICAgICAgICByZXNvbHZlKHJlc3VsdCk7XG4gICAgICAgIH0sIGZ1bmN0aW9uKGVycm9yKSB7XG4gICAgICAgICAgLy8gSWYgYSByZWplY3RlZCBQcm9taXNlIHdhcyB5aWVsZGVkLCB0aHJvdyB0aGUgcmVqZWN0aW9uIGJhY2tcbiAgICAgICAgICAvLyBpbnRvIHRoZSBhc3luYyBnZW5lcmF0b3IgZnVuY3Rpb24gc28gaXQgY2FuIGJlIGhhbmRsZWQgdGhlcmUuXG4gICAgICAgICAgcmV0dXJuIGludm9rZShcInRocm93XCIsIGVycm9yLCByZXNvbHZlLCByZWplY3QpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB2YXIgcHJldmlvdXNQcm9taXNlO1xuXG4gICAgZnVuY3Rpb24gZW5xdWV1ZShtZXRob2QsIGFyZykge1xuICAgICAgZnVuY3Rpb24gY2FsbEludm9rZVdpdGhNZXRob2RBbmRBcmcoKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZUltcGwoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgICAgICAgaW52b2tlKG1ldGhvZCwgYXJnLCByZXNvbHZlLCByZWplY3QpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHByZXZpb3VzUHJvbWlzZSA9XG4gICAgICAgIC8vIElmIGVucXVldWUgaGFzIGJlZW4gY2FsbGVkIGJlZm9yZSwgdGhlbiB3ZSB3YW50IHRvIHdhaXQgdW50aWxcbiAgICAgICAgLy8gYWxsIHByZXZpb3VzIFByb21pc2VzIGhhdmUgYmVlbiByZXNvbHZlZCBiZWZvcmUgY2FsbGluZyBpbnZva2UsXG4gICAgICAgIC8vIHNvIHRoYXQgcmVzdWx0cyBhcmUgYWx3YXlzIGRlbGl2ZXJlZCBpbiB0aGUgY29ycmVjdCBvcmRlci4gSWZcbiAgICAgICAgLy8gZW5xdWV1ZSBoYXMgbm90IGJlZW4gY2FsbGVkIGJlZm9yZSwgdGhlbiBpdCBpcyBpbXBvcnRhbnQgdG9cbiAgICAgICAgLy8gY2FsbCBpbnZva2UgaW1tZWRpYXRlbHksIHdpdGhvdXQgd2FpdGluZyBvbiBhIGNhbGxiYWNrIHRvIGZpcmUsXG4gICAgICAgIC8vIHNvIHRoYXQgdGhlIGFzeW5jIGdlbmVyYXRvciBmdW5jdGlvbiBoYXMgdGhlIG9wcG9ydHVuaXR5IHRvIGRvXG4gICAgICAgIC8vIGFueSBuZWNlc3Nhcnkgc2V0dXAgaW4gYSBwcmVkaWN0YWJsZSB3YXkuIFRoaXMgcHJlZGljdGFiaWxpdHlcbiAgICAgICAgLy8gaXMgd2h5IHRoZSBQcm9taXNlIGNvbnN0cnVjdG9yIHN5bmNocm9ub3VzbHkgaW52b2tlcyBpdHNcbiAgICAgICAgLy8gZXhlY3V0b3IgY2FsbGJhY2ssIGFuZCB3aHkgYXN5bmMgZnVuY3Rpb25zIHN5bmNocm9ub3VzbHlcbiAgICAgICAgLy8gZXhlY3V0ZSBjb2RlIGJlZm9yZSB0aGUgZmlyc3QgYXdhaXQuIFNpbmNlIHdlIGltcGxlbWVudCBzaW1wbGVcbiAgICAgICAgLy8gYXN5bmMgZnVuY3Rpb25zIGluIHRlcm1zIG9mIGFzeW5jIGdlbmVyYXRvcnMsIGl0IGlzIGVzcGVjaWFsbHlcbiAgICAgICAgLy8gaW1wb3J0YW50IHRvIGdldCB0aGlzIHJpZ2h0LCBldmVuIHRob3VnaCBpdCByZXF1aXJlcyBjYXJlLlxuICAgICAgICBwcmV2aW91c1Byb21pc2UgPyBwcmV2aW91c1Byb21pc2UudGhlbihcbiAgICAgICAgICBjYWxsSW52b2tlV2l0aE1ldGhvZEFuZEFyZyxcbiAgICAgICAgICAvLyBBdm9pZCBwcm9wYWdhdGluZyBmYWlsdXJlcyB0byBQcm9taXNlcyByZXR1cm5lZCBieSBsYXRlclxuICAgICAgICAgIC8vIGludm9jYXRpb25zIG9mIHRoZSBpdGVyYXRvci5cbiAgICAgICAgICBjYWxsSW52b2tlV2l0aE1ldGhvZEFuZEFyZ1xuICAgICAgICApIDogY2FsbEludm9rZVdpdGhNZXRob2RBbmRBcmcoKTtcbiAgICB9XG5cbiAgICAvLyBEZWZpbmUgdGhlIHVuaWZpZWQgaGVscGVyIG1ldGhvZCB0aGF0IGlzIHVzZWQgdG8gaW1wbGVtZW50IC5uZXh0LFxuICAgIC8vIC50aHJvdywgYW5kIC5yZXR1cm4gKHNlZSBkZWZpbmVJdGVyYXRvck1ldGhvZHMpLlxuICAgIHRoaXMuX2ludm9rZSA9IGVucXVldWU7XG4gIH1cblxuICBkZWZpbmVJdGVyYXRvck1ldGhvZHMoQXN5bmNJdGVyYXRvci5wcm90b3R5cGUpO1xuICBBc3luY0l0ZXJhdG9yLnByb3RvdHlwZVthc3luY0l0ZXJhdG9yU3ltYm9sXSA9IGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcbiAgZXhwb3J0cy5Bc3luY0l0ZXJhdG9yID0gQXN5bmNJdGVyYXRvcjtcblxuICAvLyBOb3RlIHRoYXQgc2ltcGxlIGFzeW5jIGZ1bmN0aW9ucyBhcmUgaW1wbGVtZW50ZWQgb24gdG9wIG9mXG4gIC8vIEFzeW5jSXRlcmF0b3Igb2JqZWN0czsgdGhleSBqdXN0IHJldHVybiBhIFByb21pc2UgZm9yIHRoZSB2YWx1ZSBvZlxuICAvLyB0aGUgZmluYWwgcmVzdWx0IHByb2R1Y2VkIGJ5IHRoZSBpdGVyYXRvci5cbiAgZXhwb3J0cy5hc3luYyA9IGZ1bmN0aW9uKGlubmVyRm4sIG91dGVyRm4sIHNlbGYsIHRyeUxvY3NMaXN0LCBQcm9taXNlSW1wbCkge1xuICAgIGlmIChQcm9taXNlSW1wbCA9PT0gdm9pZCAwKSBQcm9taXNlSW1wbCA9IFByb21pc2U7XG5cbiAgICB2YXIgaXRlciA9IG5ldyBBc3luY0l0ZXJhdG9yKFxuICAgICAgd3JhcChpbm5lckZuLCBvdXRlckZuLCBzZWxmLCB0cnlMb2NzTGlzdCksXG4gICAgICBQcm9taXNlSW1wbFxuICAgICk7XG5cbiAgICByZXR1cm4gZXhwb3J0cy5pc0dlbmVyYXRvckZ1bmN0aW9uKG91dGVyRm4pXG4gICAgICA/IGl0ZXIgLy8gSWYgb3V0ZXJGbiBpcyBhIGdlbmVyYXRvciwgcmV0dXJuIHRoZSBmdWxsIGl0ZXJhdG9yLlxuICAgICAgOiBpdGVyLm5leHQoKS50aGVuKGZ1bmN0aW9uKHJlc3VsdCkge1xuICAgICAgICAgIHJldHVybiByZXN1bHQuZG9uZSA/IHJlc3VsdC52YWx1ZSA6IGl0ZXIubmV4dCgpO1xuICAgICAgICB9KTtcbiAgfTtcblxuICBmdW5jdGlvbiBtYWtlSW52b2tlTWV0aG9kKGlubmVyRm4sIHNlbGYsIGNvbnRleHQpIHtcbiAgICB2YXIgc3RhdGUgPSBHZW5TdGF0ZVN1c3BlbmRlZFN0YXJ0O1xuXG4gICAgcmV0dXJuIGZ1bmN0aW9uIGludm9rZShtZXRob2QsIGFyZykge1xuICAgICAgaWYgKHN0YXRlID09PSBHZW5TdGF0ZUV4ZWN1dGluZykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJHZW5lcmF0b3IgaXMgYWxyZWFkeSBydW5uaW5nXCIpO1xuICAgICAgfVxuXG4gICAgICBpZiAoc3RhdGUgPT09IEdlblN0YXRlQ29tcGxldGVkKSB7XG4gICAgICAgIGlmIChtZXRob2QgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgIHRocm93IGFyZztcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEJlIGZvcmdpdmluZywgcGVyIDI1LjMuMy4zLjMgb2YgdGhlIHNwZWM6XG4gICAgICAgIC8vIGh0dHBzOi8vcGVvcGxlLm1vemlsbGEub3JnL35qb3JlbmRvcmZmL2VzNi1kcmFmdC5odG1sI3NlYy1nZW5lcmF0b3JyZXN1bWVcbiAgICAgICAgcmV0dXJuIGRvbmVSZXN1bHQoKTtcbiAgICAgIH1cblxuICAgICAgY29udGV4dC5tZXRob2QgPSBtZXRob2Q7XG4gICAgICBjb250ZXh0LmFyZyA9IGFyZztcblxuICAgICAgd2hpbGUgKHRydWUpIHtcbiAgICAgICAgdmFyIGRlbGVnYXRlID0gY29udGV4dC5kZWxlZ2F0ZTtcbiAgICAgICAgaWYgKGRlbGVnYXRlKSB7XG4gICAgICAgICAgdmFyIGRlbGVnYXRlUmVzdWx0ID0gbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCk7XG4gICAgICAgICAgaWYgKGRlbGVnYXRlUmVzdWx0KSB7XG4gICAgICAgICAgICBpZiAoZGVsZWdhdGVSZXN1bHQgPT09IENvbnRpbnVlU2VudGluZWwpIGNvbnRpbnVlO1xuICAgICAgICAgICAgcmV0dXJuIGRlbGVnYXRlUmVzdWx0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjb250ZXh0Lm1ldGhvZCA9PT0gXCJuZXh0XCIpIHtcbiAgICAgICAgICAvLyBTZXR0aW5nIGNvbnRleHQuX3NlbnQgZm9yIGxlZ2FjeSBzdXBwb3J0IG9mIEJhYmVsJ3NcbiAgICAgICAgICAvLyBmdW5jdGlvbi5zZW50IGltcGxlbWVudGF0aW9uLlxuICAgICAgICAgIGNvbnRleHQuc2VudCA9IGNvbnRleHQuX3NlbnQgPSBjb250ZXh0LmFyZztcblxuICAgICAgICB9IGVsc2UgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInRocm93XCIpIHtcbiAgICAgICAgICBpZiAoc3RhdGUgPT09IEdlblN0YXRlU3VzcGVuZGVkU3RhcnQpIHtcbiAgICAgICAgICAgIHN0YXRlID0gR2VuU3RhdGVDb21wbGV0ZWQ7XG4gICAgICAgICAgICB0aHJvdyBjb250ZXh0LmFyZztcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb250ZXh0LmRpc3BhdGNoRXhjZXB0aW9uKGNvbnRleHQuYXJnKTtcblxuICAgICAgICB9IGVsc2UgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInJldHVyblwiKSB7XG4gICAgICAgICAgY29udGV4dC5hYnJ1cHQoXCJyZXR1cm5cIiwgY29udGV4dC5hcmcpO1xuICAgICAgICB9XG5cbiAgICAgICAgc3RhdGUgPSBHZW5TdGF0ZUV4ZWN1dGluZztcblxuICAgICAgICB2YXIgcmVjb3JkID0gdHJ5Q2F0Y2goaW5uZXJGbiwgc2VsZiwgY29udGV4dCk7XG4gICAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJub3JtYWxcIikge1xuICAgICAgICAgIC8vIElmIGFuIGV4Y2VwdGlvbiBpcyB0aHJvd24gZnJvbSBpbm5lckZuLCB3ZSBsZWF2ZSBzdGF0ZSA9PT1cbiAgICAgICAgICAvLyBHZW5TdGF0ZUV4ZWN1dGluZyBhbmQgbG9vcCBiYWNrIGZvciBhbm90aGVyIGludm9jYXRpb24uXG4gICAgICAgICAgc3RhdGUgPSBjb250ZXh0LmRvbmVcbiAgICAgICAgICAgID8gR2VuU3RhdGVDb21wbGV0ZWRcbiAgICAgICAgICAgIDogR2VuU3RhdGVTdXNwZW5kZWRZaWVsZDtcblxuICAgICAgICAgIGlmIChyZWNvcmQuYXJnID09PSBDb250aW51ZVNlbnRpbmVsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgdmFsdWU6IHJlY29yZC5hcmcsXG4gICAgICAgICAgICBkb25lOiBjb250ZXh0LmRvbmVcbiAgICAgICAgICB9O1xuXG4gICAgICAgIH0gZWxzZSBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgIHN0YXRlID0gR2VuU3RhdGVDb21wbGV0ZWQ7XG4gICAgICAgICAgLy8gRGlzcGF0Y2ggdGhlIGV4Y2VwdGlvbiBieSBsb29waW5nIGJhY2sgYXJvdW5kIHRvIHRoZVxuICAgICAgICAgIC8vIGNvbnRleHQuZGlzcGF0Y2hFeGNlcHRpb24oY29udGV4dC5hcmcpIGNhbGwgYWJvdmUuXG4gICAgICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSByZWNvcmQuYXJnO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgfVxuXG4gIC8vIENhbGwgZGVsZWdhdGUuaXRlcmF0b3JbY29udGV4dC5tZXRob2RdKGNvbnRleHQuYXJnKSBhbmQgaGFuZGxlIHRoZVxuICAvLyByZXN1bHQsIGVpdGhlciBieSByZXR1cm5pbmcgYSB7IHZhbHVlLCBkb25lIH0gcmVzdWx0IGZyb20gdGhlXG4gIC8vIGRlbGVnYXRlIGl0ZXJhdG9yLCBvciBieSBtb2RpZnlpbmcgY29udGV4dC5tZXRob2QgYW5kIGNvbnRleHQuYXJnLFxuICAvLyBzZXR0aW5nIGNvbnRleHQuZGVsZWdhdGUgdG8gbnVsbCwgYW5kIHJldHVybmluZyB0aGUgQ29udGludWVTZW50aW5lbC5cbiAgZnVuY3Rpb24gbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCkge1xuICAgIHZhciBtZXRob2QgPSBkZWxlZ2F0ZS5pdGVyYXRvcltjb250ZXh0Lm1ldGhvZF07XG4gICAgaWYgKG1ldGhvZCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAvLyBBIC50aHJvdyBvciAucmV0dXJuIHdoZW4gdGhlIGRlbGVnYXRlIGl0ZXJhdG9yIGhhcyBubyAudGhyb3dcbiAgICAgIC8vIG1ldGhvZCBhbHdheXMgdGVybWluYXRlcyB0aGUgeWllbGQqIGxvb3AuXG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcblxuICAgICAgaWYgKGNvbnRleHQubWV0aG9kID09PSBcInRocm93XCIpIHtcbiAgICAgICAgLy8gTm90ZTogW1wicmV0dXJuXCJdIG11c3QgYmUgdXNlZCBmb3IgRVMzIHBhcnNpbmcgY29tcGF0aWJpbGl0eS5cbiAgICAgICAgaWYgKGRlbGVnYXRlLml0ZXJhdG9yW1wicmV0dXJuXCJdKSB7XG4gICAgICAgICAgLy8gSWYgdGhlIGRlbGVnYXRlIGl0ZXJhdG9yIGhhcyBhIHJldHVybiBtZXRob2QsIGdpdmUgaXQgYVxuICAgICAgICAgIC8vIGNoYW5jZSB0byBjbGVhbiB1cC5cbiAgICAgICAgICBjb250ZXh0Lm1ldGhvZCA9IFwicmV0dXJuXCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgbWF5YmVJbnZva2VEZWxlZ2F0ZShkZWxlZ2F0ZSwgY29udGV4dCk7XG5cbiAgICAgICAgICBpZiAoY29udGV4dC5tZXRob2QgPT09IFwidGhyb3dcIikge1xuICAgICAgICAgICAgLy8gSWYgbWF5YmVJbnZva2VEZWxlZ2F0ZShjb250ZXh0KSBjaGFuZ2VkIGNvbnRleHQubWV0aG9kIGZyb21cbiAgICAgICAgICAgIC8vIFwicmV0dXJuXCIgdG8gXCJ0aHJvd1wiLCBsZXQgdGhhdCBvdmVycmlkZSB0aGUgVHlwZUVycm9yIGJlbG93LlxuICAgICAgICAgICAgcmV0dXJuIENvbnRpbnVlU2VudGluZWw7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICAgIGNvbnRleHQuYXJnID0gbmV3IFR5cGVFcnJvcihcbiAgICAgICAgICBcIlRoZSBpdGVyYXRvciBkb2VzIG5vdCBwcm92aWRlIGEgJ3Rocm93JyBtZXRob2RcIik7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIHZhciByZWNvcmQgPSB0cnlDYXRjaChtZXRob2QsIGRlbGVnYXRlLml0ZXJhdG9yLCBjb250ZXh0LmFyZyk7XG5cbiAgICBpZiAocmVjb3JkLnR5cGUgPT09IFwidGhyb3dcIikge1xuICAgICAgY29udGV4dC5tZXRob2QgPSBcInRocm93XCI7XG4gICAgICBjb250ZXh0LmFyZyA9IHJlY29yZC5hcmc7XG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIHZhciBpbmZvID0gcmVjb3JkLmFyZztcblxuICAgIGlmICghIGluZm8pIHtcbiAgICAgIGNvbnRleHQubWV0aG9kID0gXCJ0aHJvd1wiO1xuICAgICAgY29udGV4dC5hcmcgPSBuZXcgVHlwZUVycm9yKFwiaXRlcmF0b3IgcmVzdWx0IGlzIG5vdCBhbiBvYmplY3RcIik7XG4gICAgICBjb250ZXh0LmRlbGVnYXRlID0gbnVsbDtcbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH1cblxuICAgIGlmIChpbmZvLmRvbmUpIHtcbiAgICAgIC8vIEFzc2lnbiB0aGUgcmVzdWx0IG9mIHRoZSBmaW5pc2hlZCBkZWxlZ2F0ZSB0byB0aGUgdGVtcG9yYXJ5XG4gICAgICAvLyB2YXJpYWJsZSBzcGVjaWZpZWQgYnkgZGVsZWdhdGUucmVzdWx0TmFtZSAoc2VlIGRlbGVnYXRlWWllbGQpLlxuICAgICAgY29udGV4dFtkZWxlZ2F0ZS5yZXN1bHROYW1lXSA9IGluZm8udmFsdWU7XG5cbiAgICAgIC8vIFJlc3VtZSBleGVjdXRpb24gYXQgdGhlIGRlc2lyZWQgbG9jYXRpb24gKHNlZSBkZWxlZ2F0ZVlpZWxkKS5cbiAgICAgIGNvbnRleHQubmV4dCA9IGRlbGVnYXRlLm5leHRMb2M7XG5cbiAgICAgIC8vIElmIGNvbnRleHQubWV0aG9kIHdhcyBcInRocm93XCIgYnV0IHRoZSBkZWxlZ2F0ZSBoYW5kbGVkIHRoZVxuICAgICAgLy8gZXhjZXB0aW9uLCBsZXQgdGhlIG91dGVyIGdlbmVyYXRvciBwcm9jZWVkIG5vcm1hbGx5LiBJZlxuICAgICAgLy8gY29udGV4dC5tZXRob2Qgd2FzIFwibmV4dFwiLCBmb3JnZXQgY29udGV4dC5hcmcgc2luY2UgaXQgaGFzIGJlZW5cbiAgICAgIC8vIFwiY29uc3VtZWRcIiBieSB0aGUgZGVsZWdhdGUgaXRlcmF0b3IuIElmIGNvbnRleHQubWV0aG9kIHdhc1xuICAgICAgLy8gXCJyZXR1cm5cIiwgYWxsb3cgdGhlIG9yaWdpbmFsIC5yZXR1cm4gY2FsbCB0byBjb250aW51ZSBpbiB0aGVcbiAgICAgIC8vIG91dGVyIGdlbmVyYXRvci5cbiAgICAgIGlmIChjb250ZXh0Lm1ldGhvZCAhPT0gXCJyZXR1cm5cIikge1xuICAgICAgICBjb250ZXh0Lm1ldGhvZCA9IFwibmV4dFwiO1xuICAgICAgICBjb250ZXh0LmFyZyA9IHVuZGVmaW5lZDtcbiAgICAgIH1cblxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBSZS15aWVsZCB0aGUgcmVzdWx0IHJldHVybmVkIGJ5IHRoZSBkZWxlZ2F0ZSBtZXRob2QuXG4gICAgICByZXR1cm4gaW5mbztcbiAgICB9XG5cbiAgICAvLyBUaGUgZGVsZWdhdGUgaXRlcmF0b3IgaXMgZmluaXNoZWQsIHNvIGZvcmdldCBpdCBhbmQgY29udGludWUgd2l0aFxuICAgIC8vIHRoZSBvdXRlciBnZW5lcmF0b3IuXG4gICAgY29udGV4dC5kZWxlZ2F0ZSA9IG51bGw7XG4gICAgcmV0dXJuIENvbnRpbnVlU2VudGluZWw7XG4gIH1cblxuICAvLyBEZWZpbmUgR2VuZXJhdG9yLnByb3RvdHlwZS57bmV4dCx0aHJvdyxyZXR1cm59IGluIHRlcm1zIG9mIHRoZVxuICAvLyB1bmlmaWVkIC5faW52b2tlIGhlbHBlciBtZXRob2QuXG4gIGRlZmluZUl0ZXJhdG9yTWV0aG9kcyhHcCk7XG5cbiAgZGVmaW5lKEdwLCB0b1N0cmluZ1RhZ1N5bWJvbCwgXCJHZW5lcmF0b3JcIik7XG5cbiAgLy8gQSBHZW5lcmF0b3Igc2hvdWxkIGFsd2F5cyByZXR1cm4gaXRzZWxmIGFzIHRoZSBpdGVyYXRvciBvYmplY3Qgd2hlbiB0aGVcbiAgLy8gQEBpdGVyYXRvciBmdW5jdGlvbiBpcyBjYWxsZWQgb24gaXQuIFNvbWUgYnJvd3NlcnMnIGltcGxlbWVudGF0aW9ucyBvZiB0aGVcbiAgLy8gaXRlcmF0b3IgcHJvdG90eXBlIGNoYWluIGluY29ycmVjdGx5IGltcGxlbWVudCB0aGlzLCBjYXVzaW5nIHRoZSBHZW5lcmF0b3JcbiAgLy8gb2JqZWN0IHRvIG5vdCBiZSByZXR1cm5lZCBmcm9tIHRoaXMgY2FsbC4gVGhpcyBlbnN1cmVzIHRoYXQgZG9lc24ndCBoYXBwZW4uXG4gIC8vIFNlZSBodHRwczovL2dpdGh1Yi5jb20vZmFjZWJvb2svcmVnZW5lcmF0b3IvaXNzdWVzLzI3NCBmb3IgbW9yZSBkZXRhaWxzLlxuICBHcFtpdGVyYXRvclN5bWJvbF0gPSBmdW5jdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcztcbiAgfTtcblxuICBHcC50b1N0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgIHJldHVybiBcIltvYmplY3QgR2VuZXJhdG9yXVwiO1xuICB9O1xuXG4gIGZ1bmN0aW9uIHB1c2hUcnlFbnRyeShsb2NzKSB7XG4gICAgdmFyIGVudHJ5ID0geyB0cnlMb2M6IGxvY3NbMF0gfTtcblxuICAgIGlmICgxIGluIGxvY3MpIHtcbiAgICAgIGVudHJ5LmNhdGNoTG9jID0gbG9jc1sxXTtcbiAgICB9XG5cbiAgICBpZiAoMiBpbiBsb2NzKSB7XG4gICAgICBlbnRyeS5maW5hbGx5TG9jID0gbG9jc1syXTtcbiAgICAgIGVudHJ5LmFmdGVyTG9jID0gbG9jc1szXTtcbiAgICB9XG5cbiAgICB0aGlzLnRyeUVudHJpZXMucHVzaChlbnRyeSk7XG4gIH1cblxuICBmdW5jdGlvbiByZXNldFRyeUVudHJ5KGVudHJ5KSB7XG4gICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb24gfHwge307XG4gICAgcmVjb3JkLnR5cGUgPSBcIm5vcm1hbFwiO1xuICAgIGRlbGV0ZSByZWNvcmQuYXJnO1xuICAgIGVudHJ5LmNvbXBsZXRpb24gPSByZWNvcmQ7XG4gIH1cblxuICBmdW5jdGlvbiBDb250ZXh0KHRyeUxvY3NMaXN0KSB7XG4gICAgLy8gVGhlIHJvb3QgZW50cnkgb2JqZWN0IChlZmZlY3RpdmVseSBhIHRyeSBzdGF0ZW1lbnQgd2l0aG91dCBhIGNhdGNoXG4gICAgLy8gb3IgYSBmaW5hbGx5IGJsb2NrKSBnaXZlcyB1cyBhIHBsYWNlIHRvIHN0b3JlIHZhbHVlcyB0aHJvd24gZnJvbVxuICAgIC8vIGxvY2F0aW9ucyB3aGVyZSB0aGVyZSBpcyBubyBlbmNsb3NpbmcgdHJ5IHN0YXRlbWVudC5cbiAgICB0aGlzLnRyeUVudHJpZXMgPSBbeyB0cnlMb2M6IFwicm9vdFwiIH1dO1xuICAgIHRyeUxvY3NMaXN0LmZvckVhY2gocHVzaFRyeUVudHJ5LCB0aGlzKTtcbiAgICB0aGlzLnJlc2V0KHRydWUpO1xuICB9XG5cbiAgZXhwb3J0cy5rZXlzID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgdmFyIGtleXMgPSBbXTtcbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqZWN0KSB7XG4gICAgICBrZXlzLnB1c2goa2V5KTtcbiAgICB9XG4gICAga2V5cy5yZXZlcnNlKCk7XG5cbiAgICAvLyBSYXRoZXIgdGhhbiByZXR1cm5pbmcgYW4gb2JqZWN0IHdpdGggYSBuZXh0IG1ldGhvZCwgd2Uga2VlcFxuICAgIC8vIHRoaW5ncyBzaW1wbGUgYW5kIHJldHVybiB0aGUgbmV4dCBmdW5jdGlvbiBpdHNlbGYuXG4gICAgcmV0dXJuIGZ1bmN0aW9uIG5leHQoKSB7XG4gICAgICB3aGlsZSAoa2V5cy5sZW5ndGgpIHtcbiAgICAgICAgdmFyIGtleSA9IGtleXMucG9wKCk7XG4gICAgICAgIGlmIChrZXkgaW4gb2JqZWN0KSB7XG4gICAgICAgICAgbmV4dC52YWx1ZSA9IGtleTtcbiAgICAgICAgICBuZXh0LmRvbmUgPSBmYWxzZTtcbiAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBUbyBhdm9pZCBjcmVhdGluZyBhbiBhZGRpdGlvbmFsIG9iamVjdCwgd2UganVzdCBoYW5nIHRoZSAudmFsdWVcbiAgICAgIC8vIGFuZCAuZG9uZSBwcm9wZXJ0aWVzIG9mZiB0aGUgbmV4dCBmdW5jdGlvbiBvYmplY3QgaXRzZWxmLiBUaGlzXG4gICAgICAvLyBhbHNvIGVuc3VyZXMgdGhhdCB0aGUgbWluaWZpZXIgd2lsbCBub3QgYW5vbnltaXplIHRoZSBmdW5jdGlvbi5cbiAgICAgIG5leHQuZG9uZSA9IHRydWU7XG4gICAgICByZXR1cm4gbmV4dDtcbiAgICB9O1xuICB9O1xuXG4gIGZ1bmN0aW9uIHZhbHVlcyhpdGVyYWJsZSkge1xuICAgIGlmIChpdGVyYWJsZSkge1xuICAgICAgdmFyIGl0ZXJhdG9yTWV0aG9kID0gaXRlcmFibGVbaXRlcmF0b3JTeW1ib2xdO1xuICAgICAgaWYgKGl0ZXJhdG9yTWV0aG9kKSB7XG4gICAgICAgIHJldHVybiBpdGVyYXRvck1ldGhvZC5jYWxsKGl0ZXJhYmxlKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiBpdGVyYWJsZS5uZXh0ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgcmV0dXJuIGl0ZXJhYmxlO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWlzTmFOKGl0ZXJhYmxlLmxlbmd0aCkpIHtcbiAgICAgICAgdmFyIGkgPSAtMSwgbmV4dCA9IGZ1bmN0aW9uIG5leHQoKSB7XG4gICAgICAgICAgd2hpbGUgKCsraSA8IGl0ZXJhYmxlLmxlbmd0aCkge1xuICAgICAgICAgICAgaWYgKGhhc093bi5jYWxsKGl0ZXJhYmxlLCBpKSkge1xuICAgICAgICAgICAgICBuZXh0LnZhbHVlID0gaXRlcmFibGVbaV07XG4gICAgICAgICAgICAgIG5leHQuZG9uZSA9IGZhbHNlO1xuICAgICAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBuZXh0LnZhbHVlID0gdW5kZWZpbmVkO1xuICAgICAgICAgIG5leHQuZG9uZSA9IHRydWU7XG5cbiAgICAgICAgICByZXR1cm4gbmV4dDtcbiAgICAgICAgfTtcblxuICAgICAgICByZXR1cm4gbmV4dC5uZXh0ID0gbmV4dDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZXR1cm4gYW4gaXRlcmF0b3Igd2l0aCBubyB2YWx1ZXMuXG4gICAgcmV0dXJuIHsgbmV4dDogZG9uZVJlc3VsdCB9O1xuICB9XG4gIGV4cG9ydHMudmFsdWVzID0gdmFsdWVzO1xuXG4gIGZ1bmN0aW9uIGRvbmVSZXN1bHQoKSB7XG4gICAgcmV0dXJuIHsgdmFsdWU6IHVuZGVmaW5lZCwgZG9uZTogdHJ1ZSB9O1xuICB9XG5cbiAgQ29udGV4dC5wcm90b3R5cGUgPSB7XG4gICAgY29uc3RydWN0b3I6IENvbnRleHQsXG5cbiAgICByZXNldDogZnVuY3Rpb24oc2tpcFRlbXBSZXNldCkge1xuICAgICAgdGhpcy5wcmV2ID0gMDtcbiAgICAgIHRoaXMubmV4dCA9IDA7XG4gICAgICAvLyBSZXNldHRpbmcgY29udGV4dC5fc2VudCBmb3IgbGVnYWN5IHN1cHBvcnQgb2YgQmFiZWwnc1xuICAgICAgLy8gZnVuY3Rpb24uc2VudCBpbXBsZW1lbnRhdGlvbi5cbiAgICAgIHRoaXMuc2VudCA9IHRoaXMuX3NlbnQgPSB1bmRlZmluZWQ7XG4gICAgICB0aGlzLmRvbmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuZGVsZWdhdGUgPSBudWxsO1xuXG4gICAgICB0aGlzLm1ldGhvZCA9IFwibmV4dFwiO1xuICAgICAgdGhpcy5hcmcgPSB1bmRlZmluZWQ7XG5cbiAgICAgIHRoaXMudHJ5RW50cmllcy5mb3JFYWNoKHJlc2V0VHJ5RW50cnkpO1xuXG4gICAgICBpZiAoIXNraXBUZW1wUmVzZXQpIHtcbiAgICAgICAgZm9yICh2YXIgbmFtZSBpbiB0aGlzKSB7XG4gICAgICAgICAgLy8gTm90IHN1cmUgYWJvdXQgdGhlIG9wdGltYWwgb3JkZXIgb2YgdGhlc2UgY29uZGl0aW9uczpcbiAgICAgICAgICBpZiAobmFtZS5jaGFyQXQoMCkgPT09IFwidFwiICYmXG4gICAgICAgICAgICAgIGhhc093bi5jYWxsKHRoaXMsIG5hbWUpICYmXG4gICAgICAgICAgICAgICFpc05hTigrbmFtZS5zbGljZSgxKSkpIHtcbiAgICAgICAgICAgIHRoaXNbbmFtZV0gPSB1bmRlZmluZWQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcblxuICAgIHN0b3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kb25lID0gdHJ1ZTtcblxuICAgICAgdmFyIHJvb3RFbnRyeSA9IHRoaXMudHJ5RW50cmllc1swXTtcbiAgICAgIHZhciByb290UmVjb3JkID0gcm9vdEVudHJ5LmNvbXBsZXRpb247XG4gICAgICBpZiAocm9vdFJlY29yZC50eXBlID09PSBcInRocm93XCIpIHtcbiAgICAgICAgdGhyb3cgcm9vdFJlY29yZC5hcmc7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiB0aGlzLnJ2YWw7XG4gICAgfSxcblxuICAgIGRpc3BhdGNoRXhjZXB0aW9uOiBmdW5jdGlvbihleGNlcHRpb24pIHtcbiAgICAgIGlmICh0aGlzLmRvbmUpIHtcbiAgICAgICAgdGhyb3cgZXhjZXB0aW9uO1xuICAgICAgfVxuXG4gICAgICB2YXIgY29udGV4dCA9IHRoaXM7XG4gICAgICBmdW5jdGlvbiBoYW5kbGUobG9jLCBjYXVnaHQpIHtcbiAgICAgICAgcmVjb3JkLnR5cGUgPSBcInRocm93XCI7XG4gICAgICAgIHJlY29yZC5hcmcgPSBleGNlcHRpb247XG4gICAgICAgIGNvbnRleHQubmV4dCA9IGxvYztcblxuICAgICAgICBpZiAoY2F1Z2h0KSB7XG4gICAgICAgICAgLy8gSWYgdGhlIGRpc3BhdGNoZWQgZXhjZXB0aW9uIHdhcyBjYXVnaHQgYnkgYSBjYXRjaCBibG9jayxcbiAgICAgICAgICAvLyB0aGVuIGxldCB0aGF0IGNhdGNoIGJsb2NrIGhhbmRsZSB0aGUgZXhjZXB0aW9uIG5vcm1hbGx5LlxuICAgICAgICAgIGNvbnRleHQubWV0aG9kID0gXCJuZXh0XCI7XG4gICAgICAgICAgY29udGV4dC5hcmcgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gISEgY2F1Z2h0O1xuICAgICAgfVxuXG4gICAgICBmb3IgKHZhciBpID0gdGhpcy50cnlFbnRyaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBlbnRyeSA9IHRoaXMudHJ5RW50cmllc1tpXTtcbiAgICAgICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb247XG5cbiAgICAgICAgaWYgKGVudHJ5LnRyeUxvYyA9PT0gXCJyb290XCIpIHtcbiAgICAgICAgICAvLyBFeGNlcHRpb24gdGhyb3duIG91dHNpZGUgb2YgYW55IHRyeSBibG9jayB0aGF0IGNvdWxkIGhhbmRsZVxuICAgICAgICAgIC8vIGl0LCBzbyBzZXQgdGhlIGNvbXBsZXRpb24gdmFsdWUgb2YgdGhlIGVudGlyZSBmdW5jdGlvbiB0b1xuICAgICAgICAgIC8vIHRocm93IHRoZSBleGNlcHRpb24uXG4gICAgICAgICAgcmV0dXJuIGhhbmRsZShcImVuZFwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChlbnRyeS50cnlMb2MgPD0gdGhpcy5wcmV2KSB7XG4gICAgICAgICAgdmFyIGhhc0NhdGNoID0gaGFzT3duLmNhbGwoZW50cnksIFwiY2F0Y2hMb2NcIik7XG4gICAgICAgICAgdmFyIGhhc0ZpbmFsbHkgPSBoYXNPd24uY2FsbChlbnRyeSwgXCJmaW5hbGx5TG9jXCIpO1xuXG4gICAgICAgICAgaWYgKGhhc0NhdGNoICYmIGhhc0ZpbmFsbHkpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnByZXYgPCBlbnRyeS5jYXRjaExvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmNhdGNoTG9jLCB0cnVlKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5wcmV2IDwgZW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmZpbmFsbHlMb2MpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIGlmIChoYXNDYXRjaCkge1xuICAgICAgICAgICAgaWYgKHRoaXMucHJldiA8IGVudHJ5LmNhdGNoTG9jKSB7XG4gICAgICAgICAgICAgIHJldHVybiBoYW5kbGUoZW50cnkuY2F0Y2hMb2MsIHRydWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIGlmIChoYXNGaW5hbGx5KSB7XG4gICAgICAgICAgICBpZiAodGhpcy5wcmV2IDwgZW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAgICAgICByZXR1cm4gaGFuZGxlKGVudHJ5LmZpbmFsbHlMb2MpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcInRyeSBzdGF0ZW1lbnQgd2l0aG91dCBjYXRjaCBvciBmaW5hbGx5XCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG5cbiAgICBhYnJ1cHQ6IGZ1bmN0aW9uKHR5cGUsIGFyZykge1xuICAgICAgZm9yICh2YXIgaSA9IHRoaXMudHJ5RW50cmllcy5sZW5ndGggLSAxOyBpID49IDA7IC0taSkge1xuICAgICAgICB2YXIgZW50cnkgPSB0aGlzLnRyeUVudHJpZXNbaV07XG4gICAgICAgIGlmIChlbnRyeS50cnlMb2MgPD0gdGhpcy5wcmV2ICYmXG4gICAgICAgICAgICBoYXNPd24uY2FsbChlbnRyeSwgXCJmaW5hbGx5TG9jXCIpICYmXG4gICAgICAgICAgICB0aGlzLnByZXYgPCBlbnRyeS5maW5hbGx5TG9jKSB7XG4gICAgICAgICAgdmFyIGZpbmFsbHlFbnRyeSA9IGVudHJ5O1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChmaW5hbGx5RW50cnkgJiZcbiAgICAgICAgICAodHlwZSA9PT0gXCJicmVha1wiIHx8XG4gICAgICAgICAgIHR5cGUgPT09IFwiY29udGludWVcIikgJiZcbiAgICAgICAgICBmaW5hbGx5RW50cnkudHJ5TG9jIDw9IGFyZyAmJlxuICAgICAgICAgIGFyZyA8PSBmaW5hbGx5RW50cnkuZmluYWxseUxvYykge1xuICAgICAgICAvLyBJZ25vcmUgdGhlIGZpbmFsbHkgZW50cnkgaWYgY29udHJvbCBpcyBub3QganVtcGluZyB0byBhXG4gICAgICAgIC8vIGxvY2F0aW9uIG91dHNpZGUgdGhlIHRyeS9jYXRjaCBibG9jay5cbiAgICAgICAgZmluYWxseUVudHJ5ID0gbnVsbDtcbiAgICAgIH1cblxuICAgICAgdmFyIHJlY29yZCA9IGZpbmFsbHlFbnRyeSA/IGZpbmFsbHlFbnRyeS5jb21wbGV0aW9uIDoge307XG4gICAgICByZWNvcmQudHlwZSA9IHR5cGU7XG4gICAgICByZWNvcmQuYXJnID0gYXJnO1xuXG4gICAgICBpZiAoZmluYWxseUVudHJ5KSB7XG4gICAgICAgIHRoaXMubWV0aG9kID0gXCJuZXh0XCI7XG4gICAgICAgIHRoaXMubmV4dCA9IGZpbmFsbHlFbnRyeS5maW5hbGx5TG9jO1xuICAgICAgICByZXR1cm4gQ29udGludWVTZW50aW5lbDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHRoaXMuY29tcGxldGUocmVjb3JkKTtcbiAgICB9LFxuXG4gICAgY29tcGxldGU6IGZ1bmN0aW9uKHJlY29yZCwgYWZ0ZXJMb2MpIHtcbiAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJ0aHJvd1wiKSB7XG4gICAgICAgIHRocm93IHJlY29yZC5hcmc7XG4gICAgICB9XG5cbiAgICAgIGlmIChyZWNvcmQudHlwZSA9PT0gXCJicmVha1wiIHx8XG4gICAgICAgICAgcmVjb3JkLnR5cGUgPT09IFwiY29udGludWVcIikge1xuICAgICAgICB0aGlzLm5leHQgPSByZWNvcmQuYXJnO1xuICAgICAgfSBlbHNlIGlmIChyZWNvcmQudHlwZSA9PT0gXCJyZXR1cm5cIikge1xuICAgICAgICB0aGlzLnJ2YWwgPSB0aGlzLmFyZyA9IHJlY29yZC5hcmc7XG4gICAgICAgIHRoaXMubWV0aG9kID0gXCJyZXR1cm5cIjtcbiAgICAgICAgdGhpcy5uZXh0ID0gXCJlbmRcIjtcbiAgICAgIH0gZWxzZSBpZiAocmVjb3JkLnR5cGUgPT09IFwibm9ybWFsXCIgJiYgYWZ0ZXJMb2MpIHtcbiAgICAgICAgdGhpcy5uZXh0ID0gYWZ0ZXJMb2M7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgIH0sXG5cbiAgICBmaW5pc2g6IGZ1bmN0aW9uKGZpbmFsbHlMb2MpIHtcbiAgICAgIGZvciAodmFyIGkgPSB0aGlzLnRyeUVudHJpZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyAtLWkpIHtcbiAgICAgICAgdmFyIGVudHJ5ID0gdGhpcy50cnlFbnRyaWVzW2ldO1xuICAgICAgICBpZiAoZW50cnkuZmluYWxseUxvYyA9PT0gZmluYWxseUxvYykge1xuICAgICAgICAgIHRoaXMuY29tcGxldGUoZW50cnkuY29tcGxldGlvbiwgZW50cnkuYWZ0ZXJMb2MpO1xuICAgICAgICAgIHJlc2V0VHJ5RW50cnkoZW50cnkpO1xuICAgICAgICAgIHJldHVybiBDb250aW51ZVNlbnRpbmVsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcblxuICAgIFwiY2F0Y2hcIjogZnVuY3Rpb24odHJ5TG9jKSB7XG4gICAgICBmb3IgKHZhciBpID0gdGhpcy50cnlFbnRyaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBlbnRyeSA9IHRoaXMudHJ5RW50cmllc1tpXTtcbiAgICAgICAgaWYgKGVudHJ5LnRyeUxvYyA9PT0gdHJ5TG9jKSB7XG4gICAgICAgICAgdmFyIHJlY29yZCA9IGVudHJ5LmNvbXBsZXRpb247XG4gICAgICAgICAgaWYgKHJlY29yZC50eXBlID09PSBcInRocm93XCIpIHtcbiAgICAgICAgICAgIHZhciB0aHJvd24gPSByZWNvcmQuYXJnO1xuICAgICAgICAgICAgcmVzZXRUcnlFbnRyeShlbnRyeSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB0aHJvd247XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gVGhlIGNvbnRleHQuY2F0Y2ggbWV0aG9kIG11c3Qgb25seSBiZSBjYWxsZWQgd2l0aCBhIGxvY2F0aW9uXG4gICAgICAvLyBhcmd1bWVudCB0aGF0IGNvcnJlc3BvbmRzIHRvIGEga25vd24gY2F0Y2ggYmxvY2suXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJpbGxlZ2FsIGNhdGNoIGF0dGVtcHRcIik7XG4gICAgfSxcblxuICAgIGRlbGVnYXRlWWllbGQ6IGZ1bmN0aW9uKGl0ZXJhYmxlLCByZXN1bHROYW1lLCBuZXh0TG9jKSB7XG4gICAgICB0aGlzLmRlbGVnYXRlID0ge1xuICAgICAgICBpdGVyYXRvcjogdmFsdWVzKGl0ZXJhYmxlKSxcbiAgICAgICAgcmVzdWx0TmFtZTogcmVzdWx0TmFtZSxcbiAgICAgICAgbmV4dExvYzogbmV4dExvY1xuICAgICAgfTtcblxuICAgICAgaWYgKHRoaXMubWV0aG9kID09PSBcIm5leHRcIikge1xuICAgICAgICAvLyBEZWxpYmVyYXRlbHkgZm9yZ2V0IHRoZSBsYXN0IHNlbnQgdmFsdWUgc28gdGhhdCB3ZSBkb24ndFxuICAgICAgICAvLyBhY2NpZGVudGFsbHkgcGFzcyBpdCBvbiB0byB0aGUgZGVsZWdhdGUuXG4gICAgICAgIHRoaXMuYXJnID0gdW5kZWZpbmVkO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gQ29udGludWVTZW50aW5lbDtcbiAgICB9XG4gIH07XG5cbiAgLy8gUmVnYXJkbGVzcyBvZiB3aGV0aGVyIHRoaXMgc2NyaXB0IGlzIGV4ZWN1dGluZyBhcyBhIENvbW1vbkpTIG1vZHVsZVxuICAvLyBvciBub3QsIHJldHVybiB0aGUgcnVudGltZSBvYmplY3Qgc28gdGhhdCB3ZSBjYW4gZGVjbGFyZSB0aGUgdmFyaWFibGVcbiAgLy8gcmVnZW5lcmF0b3JSdW50aW1lIGluIHRoZSBvdXRlciBzY29wZSwgd2hpY2ggYWxsb3dzIHRoaXMgbW9kdWxlIHRvIGJlXG4gIC8vIGluamVjdGVkIGVhc2lseSBieSBgYmluL3JlZ2VuZXJhdG9yIC0taW5jbHVkZS1ydW50aW1lIHNjcmlwdC5qc2AuXG4gIHJldHVybiBleHBvcnRzO1xuXG59KFxuICAvLyBJZiB0aGlzIHNjcmlwdCBpcyBleGVjdXRpbmcgYXMgYSBDb21tb25KUyBtb2R1bGUsIHVzZSBtb2R1bGUuZXhwb3J0c1xuICAvLyBhcyB0aGUgcmVnZW5lcmF0b3JSdW50aW1lIG5hbWVzcGFjZS4gT3RoZXJ3aXNlIGNyZWF0ZSBhIG5ldyBlbXB0eVxuICAvLyBvYmplY3QuIEVpdGhlciB3YXksIHRoZSByZXN1bHRpbmcgb2JqZWN0IHdpbGwgYmUgdXNlZCB0byBpbml0aWFsaXplXG4gIC8vIHRoZSByZWdlbmVyYXRvclJ1bnRpbWUgdmFyaWFibGUgYXQgdGhlIHRvcCBvZiB0aGlzIGZpbGUuXG4gIHR5cGVvZiBtb2R1bGUgPT09IFwib2JqZWN0XCIgPyBtb2R1bGUuZXhwb3J0cyA6IHt9XG4pKTtcblxudHJ5IHtcbiAgcmVnZW5lcmF0b3JSdW50aW1lID0gcnVudGltZTtcbn0gY2F0Y2ggKGFjY2lkZW50YWxTdHJpY3RNb2RlKSB7XG4gIC8vIFRoaXMgbW9kdWxlIHNob3VsZCBub3QgYmUgcnVubmluZyBpbiBzdHJpY3QgbW9kZSwgc28gdGhlIGFib3ZlXG4gIC8vIGFzc2lnbm1lbnQgc2hvdWxkIGFsd2F5cyB3b3JrIHVubGVzcyBzb21ldGhpbmcgaXMgbWlzY29uZmlndXJlZC4gSnVzdFxuICAvLyBpbiBjYXNlIHJ1bnRpbWUuanMgYWNjaWRlbnRhbGx5IHJ1bnMgaW4gc3RyaWN0IG1vZGUsIHdlIGNhbiBlc2NhcGVcbiAgLy8gc3RyaWN0IG1vZGUgdXNpbmcgYSBnbG9iYWwgRnVuY3Rpb24gY2FsbC4gVGhpcyBjb3VsZCBjb25jZWl2YWJseSBmYWlsXG4gIC8vIGlmIGEgQ29udGVudCBTZWN1cml0eSBQb2xpY3kgZm9yYmlkcyB1c2luZyBGdW5jdGlvbiwgYnV0IGluIHRoYXQgY2FzZVxuICAvLyB0aGUgcHJvcGVyIHNvbHV0aW9uIGlzIHRvIGZpeCB0aGUgYWNjaWRlbnRhbCBzdHJpY3QgbW9kZSBwcm9ibGVtLiBJZlxuICAvLyB5b3UndmUgbWlzY29uZmlndXJlZCB5b3VyIGJ1bmRsZXIgdG8gZm9yY2Ugc3RyaWN0IG1vZGUgYW5kIGFwcGxpZWQgYVxuICAvLyBDU1AgdG8gZm9yYmlkIEZ1bmN0aW9uLCBhbmQgeW91J3JlIG5vdCB3aWxsaW5nIHRvIGZpeCBlaXRoZXIgb2YgdGhvc2VcbiAgLy8gcHJvYmxlbXMsIHBsZWFzZSBkZXRhaWwgeW91ciB1bmlxdWUgcHJlZGljYW1lbnQgaW4gYSBHaXRIdWIgaXNzdWUuXG4gIEZ1bmN0aW9uKFwiclwiLCBcInJlZ2VuZXJhdG9yUnVudGltZSA9IHJcIikocnVudGltZSk7XG59XG4iLCAiLyoqXG4gKiBAbGljZW5zZVxuQ29weXJpZ2h0IChjKSAyMDE0LTIwMjMgRGVuaXMgUHVzaGthcmV2XG5cblBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbm9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbmluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbnRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbmNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW5cbmFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG5USEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG5JTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbkZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbk9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU5cblRIRSBTT0ZUV0FSRS5cbiAqLztcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuZGVzY3JpcHRpb24nKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wuYXN5bmMtaXRlcmF0b3InKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zeW1ib2wubWF0Y2gtYWxsJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkuZmxhdCcpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LmZsYXQtbWFwJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkucmV2ZXJzZScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmFycmF5LnNvcnQnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS51bnNjb3BhYmxlcy5mbGF0Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuYXJyYXkudW5zY29wYWJsZXMuZmxhdC1tYXAnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS1idWZmZXIuY29uc3RydWN0b3InKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5hcnJheS1idWZmZXIuc2xpY2UnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5nbG9iYWwtdGhpcycpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLmpzb24uc3RyaW5naWZ5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMub2JqZWN0LmZyb20tZW50cmllcycpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnN0cmluZy5tYXRjaC1hbGwnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy5zdHJpbmcucmVwbGFjZScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnN0cmluZy50cmltJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0tZW5kJyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMuc3RyaW5nLnRyaW0tc3RhcnQnKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5mbG9hdDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZmxvYXQ2NC1hcnJheScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmludDgtYXJyYXknKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS5pbnQxNi1hcnJheScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5LmludDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDgtYXJyYXknKTtcbnJlcXVpcmUoJ2NvcmUtanMvbW9kdWxlcy9lcy50eXBlZC1hcnJheS51aW50OC1jbGFtcGVkLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDE2LWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkudWludDMyLWFycmF5Jyk7XG5yZXF1aXJlKCdjb3JlLWpzL21vZHVsZXMvZXMudHlwZWQtYXJyYXkuZnJvbScpO1xucmVxdWlyZSgnY29yZS1qcy9tb2R1bGVzL2VzLnR5cGVkLWFycmF5Lm9mJyk7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbmltcG9ydCAnQGx5bngtanMvaW9zLXBvbHlmaWxsJztcbmltcG9ydCAnQGx5bngtanMvaW9zLXBvbHlmaWxsLXByb21pc2UnO1xuaW1wb3J0ICdyZWdlbmVyYXRvci1ydW50aW1lL3J1bnRpbWUnO1xuaW1wb3J0ICcuL2luZGV4LmNhcmQnO1xuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbi8vIEdldCB0aGUgZ2xvYmFsIHZhcmlhYmxlIG9mIHRoZSBjdXJyZW50IEpTIHJ1bnRpbWUuXG5jb25zdCBfZ2xvYmFsID0gKGZ1bmN0aW9uICgpIHtcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWV2YWxcbiAgcmV0dXJuIHRoaXMgfHwgKDAsIGV2YWwpKCd0aGlzJyk7XG59KSgpO1xuZXhwb3J0IGRlZmF1bHQgX2dsb2JhbDtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5leHBvcnQgZnVuY3Rpb24gaGFzUHJvcGVydHkob2JqZWN0LCBwcm9wZXJ0eSk6IGJvb2xlYW4ge1xuICAvLyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKE9iamVjdC5nZXRQcm90b3R5cGVPZihvYmplY3QpLCBwcm9wZXJ0eSlcbiAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QgfHwge30sIHByb3BlcnR5KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldERhdGFUeXBlKGRhdGE6IGFueSk6IHN0cmluZyB7XG4gIGNvbnN0IHR5cGUgPSB0eXBlb2YgZGF0YTtcbiAgaWYgKHR5cGUgIT09ICdvYmplY3QnKSByZXR1cm4gdHlwZTtcbiAgaWYgKEFycmF5LmlzQXJyYXkoZGF0YSkpIHJldHVybiAnYXJyYXknO1xuICBpZiAoZGF0YSA9PSBudWxsKSByZXR1cm4gJ251bGwnO1xuICBpZiAoZGF0YSBpbnN0YW5jZW9mIERhdGUpIHJldHVybiAnZGF0ZSc7XG4gIGlmIChkYXRhIGluc3RhbmNlb2YgUmVnRXhwKSByZXR1cm4gJ3JlZ0V4cCc7XG4gIHJldHVybiAnb2JqZWN0Jztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzU3RyaW5nKHZhbDogdW5rbm93bik6IHZhbCBpcyBzdHJpbmcge1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ3N0cmluZyc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc09iamVjdCh2YWw6IHVua25vd24pOiBib29sZWFuIHtcbiAgcmV0dXJuIGdldERhdGFUeXBlKHZhbCkgPT09ICdvYmplY3QnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNGdW5jdGlvbihvYmo6IHVua25vd24pOiBvYmogaXMgQW55RnVuY3Rpb24ge1xuICBjb25zdCBkYXRhVHlwZSA9IGdldERhdGFUeXBlKG9iaik7XG4gIHJldHVybiBkYXRhVHlwZSA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQXJyYXkoYXJyYXk6IHVua25vd24pOiBhcnJheSBpcyBBcnJheTx1bmtub3duPiB7XG4gIHJldHVybiBnZXREYXRhVHlwZShhcnJheSkgPT09ICdhcnJheSc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc051bGwobzogdW5rbm93bik6IG8gaXMgbnVsbCB7XG4gIHJldHVybiBvID09PSBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNVbmRlZmluZWQobzogdW5rbm93bik6IG8gaXMgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIG8gPT09IHZvaWQgMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTnVsbE9yVW5kZWYobzogdW5rbm93bik6IG8gaXMgbnVsbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBpc1VuZGVmaW5lZChvKSB8fCBpc051bGwobyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0Vycm9yKG86IHVua25vd24pOiBvIGlzIEVycm9yIHtcbiAgc3dpdGNoIChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwobykpIHtcbiAgICBjYXNlICdbb2JqZWN0IEVycm9yXSc6XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICBjYXNlICdbb2JqZWN0IEV4Y2VwdGlvbl0nOlxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgY2FzZSAnW29iamVjdCBET01FeGNlcHRpb25dJzpcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gaXNJbnN0YW5jZU9mKG8sIEVycm9yKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNJbnN0YW5jZU9mPFQgZXh0ZW5kcyBGdW5jdGlvbj4obzogdW5rbm93biwgYmFzZTogVCk6IG8gaXMgVCB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIG8gaW5zdGFuY2VvZiBiYXNlO1xuICB9IGNhdGNoIChfZSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgVGhpcmRTY3JpcHRFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgdHlwZTogc3RyaW5nO1xuICBjb25zdHJ1Y3Rvcihtc2c6IGFueSkge1xuICAgIHN1cGVyKGAke21zZ31gKTtcbiAgICB0aGlzLnR5cGUgPSAnVGhpcmRTY3JpcHRFcnJvcic7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEFwcFNlcnZpY2VTZGtLbm93bkVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICB0eXBlOiBzdHJpbmc7XG4gIGNvbnN0cnVjdG9yKG1zZykge1xuICAgIHN1cGVyKGBBUFAtU0VSVklDRS1TREs6ICsgJHttc2d9YCk7XG4gICAgdGhpcy50eXBlID0gJ0FwcFNlcnZpY2VTZGtLbm93bkVycm9yJztcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3VpZCgpOiBzdHJpbmcge1xuICByZXR1cm4gJ3h4eHh4eHh4LXh4eHgtNHh4eC15eHh4LXh4eHh4eHh4eHh4eCcucmVwbGFjZSgvW3h5XS9nLCAoY2hhcikgPT4ge1xuICAgIGNvbnN0IHJhbmQgPSAoMTYgKiBNYXRoLnJhbmRvbSgpKSB8IDA7XG4gICAgcmV0dXJuIChjaGFyID09PSAneCcgPyByYW5kIDogKDMgJiByYW5kKSB8IDgpLnRvU3RyaW5nKDE2KTtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub29wKCk6IHZvaWQge31cblxuZXhwb3J0IGZ1bmN0aW9uIGZvckVhY2hSaWdodDxUPihhcnI6IEFycmF5PFQ+LCBjYjogKHZhbHVlOiBUKSA9PiB2b2lkKTogdm9pZCB7XG4gIGlmIChBcnJheS5pc0FycmF5KGFycikpIHtcbiAgICBsZXQgbGVuID0gYXJyLmxlbmd0aDtcbiAgICBmb3IgKGxldCBpbmRleCA9IGxlbiAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICAgIGNiKGFycltpbmRleF0pO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ2ZvckVhY2hSaWdodCBFUlJPUjogZmlyc3QgcGFyYW1zIG11c3QgYmUgYXJyYXkuJyk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGxiYWNrTWVyZ2UoX2Nicyk6IHZvaWQge1xuICBpZiAoQXJyYXkuaXNBcnJheShfY2JzKSkge1xuICAgIGZvciAobGV0IGkgPSAwLCBsZW4gPSBfY2JzLmxlbmd0aDsgaSA8IGxlbjsgKytpKSB7XG4gICAgICBfY2JzW2ldKCk7XG4gICAgfVxuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IHR5cGUgRXJyb3JOYW1lID1cbiAgfCAnSU5URVJOQUxfUEFSU0VfRVJST1InXG4gIHwgJ0lOVEVSTkFMX1JVTlRJTUVfRVJST1InXG4gIHwgJ1VTRVJfVkFMSURBVEVfRVJST1InXG4gIHwgJ1VTRVJfUlVOVElNRV9FUlJPUidcbiAgfCAnREFUQV9DSEFOR0VfSEFORExFX0VSUk9SJ1xuICB8ICdJTlZPS0VfRVJST1InO1xuXG5leHBvcnQgdHlwZSBFcnJvcktpbmQgPSAnSU5URVJOQUxfRVJST1InIHwgJ1VTRVJfRVJST1InO1xuZXhwb3J0IHR5cGUgRXJyb3JFbnYgPSAnU0VSVklDRSc7XG5cbi8qKlxuICogVGhlIGVudW0gdmFsdWVzIHNob3VsZCBiZSBzeW5jIHdpdGggYGx5bnhfZXJyb3IuaGAuXG4gKi9cbmV4cG9ydCBjb25zdCBlbnVtIEx5bnhFcnJvckxldmVsIHtcbiAgRmF0YWwgPSAwLFxuICBFcnJvcixcbiAgV2Fybixcbn1cblxuZXhwb3J0IGFic3RyYWN0IGNsYXNzIEJhc2VFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgYWJzdHJhY3Qga2luZDogRXJyb3JLaW5kO1xuICBhYnN0cmFjdCBuYW1lOiBFcnJvck5hbWU7XG4gIGVudj86IEVycm9yRW52O1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlOiBzdHJpbmcsIHN0YWNrPzogc3RyaW5nKSB7XG4gICAgc3VwZXIobWVzc2FnZSk7XG4gICAgaWYgKHN0YWNrKSB7XG4gICAgICB0aGlzLnN0YWNrID0gc3RhY2s7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBJbnRlcm5hbEVycm9yIGV4dGVuZHMgQmFzZUVycm9yIHtcbiAga2luZCA9ICdJTlRFUk5BTF9FUlJPUicgYXMgY29uc3Q7XG59XG5cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBVc2VyRXJyb3IgZXh0ZW5kcyBCYXNlRXJyb3Ige1xuICBraW5kID0gJ1VTRVJfRVJST1InIGFzIGNvbnN0O1xufVxuXG5leHBvcnQgY2xhc3MgVXNlclZhbGlkYXRlRXJyb3IgZXh0ZW5kcyBVc2VyRXJyb3Ige1xuICBuYW1lID0gJ1VTRVJfVkFMSURBVEVfRVJST1InIGFzIGNvbnN0O1xufVxuXG4vKiogZXJyb3IgY29tZXMgZm9ybSB1c2UgY29kZSAqL1xuZXhwb3J0IGNsYXNzIFVzZXJSdW50aW1lRXJyb3IgZXh0ZW5kcyBVc2VyRXJyb3Ige1xuICBuYW1lID0gJ1VTRVJfUlVOVElNRV9FUlJPUicgYXMgY29uc3Q7XG59XG5cbi8qKlxuICogZXJyb3IgZnJvbSBpbnRlcm5hbCBmcmFtZXdvcmtcbiAqL1xuZXhwb3J0IGNsYXNzIEludGVybmFsUnVudGltZUVycm9yIGV4dGVuZHMgSW50ZXJuYWxFcnJvciB7XG4gIG5hbWUgPSAnSU5URVJOQUxfUlVOVElNRV9FUlJPUicgYXMgY29uc3Q7XG59XG5cbi8qKlxuICogZXJyb3IgZnJvbSBsZXB1c05HXG4gKi9cbmV4cG9ydCBjbGFzcyBJbnRlcm5hbExlcHVzTmdFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgbmFtZTogc3RyaW5nO1xuICBzdGFjazogc3RyaW5nO1xuICBjb25zdHJ1Y3RvcihtZXNzYWdlOiBzdHJpbmcsIHN0YWNrPzogc3RyaW5nKSB7XG4gICAgc3VwZXIobWVzc2FnZSk7XG4gICAgaWYgKHN0YWNrKSB7XG4gICAgICB0aGlzLnN0YWNrID0gc3RhY2s7XG4gICAgfVxuICB9XG59XG5cbi8qKiBlcnJvciBjb21lcyBmcm9tIGpzYiBpbnZva2UgICovXG5leHBvcnQgY2xhc3MgSW52b2tlRXJyb3IgZXh0ZW5kcyBJbnRlcm5hbEVycm9yIHtcbiAgbmFtZSA9ICdJTlZPS0VfRVJST1InIGFzIGNvbnN0O1xufVxuXG5leHBvcnQgY2xhc3MgQXBwU2VydmljZUVuZ2luZUtub3duRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG4gIHR5cGU6IHN0cmluZztcbiAgY29uc3RydWN0b3IobXNnKSB7XG4gICAgc3VwZXIoYEFQUC1TRVJWSUNFLUVuZ2luZTogJHttc2d9YCk7XG4gICAgdGhpcy50eXBlID0gJ0FwcFNlcnZpY2VFbmdpbmVLbm93bkVycm9yJztcbiAgfVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIHNvdXJjZU1hcFJlbGVhc2VPYmoge1xuICBuYW1lOiBzdHJpbmc7XG4gIHN0YWNrOiBzdHJpbmc7IC8vIGRldGFpbCBzdGFjayBvZiBlcnJvclxuICBtZXNzYWdlOiBzdHJpbmc7IC8vIHRoZSBzb3VyY2VNYXBSZWxlYXNlSWQsIHN1Y2ggYXMgXCJkNzMxNjAxMTllZjdlNzc3NzYyNDZjYWNhMmE3Yjk4ZVwiXG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfRU5UUlkgPSAnX19DYXJkX18nO1xuZXhwb3J0IGNvbnN0IEFQUF9TRVJWSUNFX05BTUUgPSAnYXBwLXNlcnZpY2UuanMnO1xuZXhwb3J0IGNvbnN0IFNPVVJDRV9NQVBfUkVMRUFTRV9FUlJPUl9OQU1FID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuZXhwb3J0IGludGVyZmFjZSBSVU5fVFlQRSB7XG4gIGZpbGVuYW1lOiBzdHJpbmc7XG4gIC8qKiBSZXBsYWNlIHRoZSBjb2RlIHdpdGggdGhlIGNvcnJlc3BvbmRpbmcgY29tbWl0SGFzaCBhZnRlciBjb21waWxhdGlvbiAqL1xuICBzbG90OiBzdHJpbmc7XG5cbiAgLyoqIHNvdXJjZW1hcCByZWxlYXNlIGZvciBrZXJuZWwgKi9cbiAgcmVsZWFzZTogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgTFlOWF9DT1JFOiBSVU5fVFlQRSA9IHtcbiAgZmlsZW5hbWU6ICdseW54X2NvcmUnLFxuICBzbG90OiBfX0NPTU1JVF9IQVNIX18sXG4gIHJlbGVhc2U6IF9fQlVJTERfVkVSU0lPTl9fLFxufTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG4vKipcbiAqIFRoZSBTdWJqZWN0IGludGVyZmFjZSBkZWNsYXJlcyBhIHNldCBvZiBtZXRob2RzIGZvciBtYW5hZ2luZyBzdWJzY3JpYmVycy5cbiAqL1xuaW50ZXJmYWNlIFN1YmplY3Qge1xuICByZWdpc3Rlck9ic2VydmVyKG9ic2VydmVyOiBGdW5jdGlvbik6IHZvaWQ7XG4gIHJlbW92ZU9ic2VydmVyKG9ic2VydmVyOiBGdW5jdGlvbik6IHZvaWQ7XG4gIG5vdGlmeURhdGFDaGFuZ2UodmFsdWU6IGFueSk6IHZvaWQ7XG59XG5cbi8qKlxuICogVGhlIFN1YmplY3Qgb3ducyBzb21lIGltcG9ydGFudCBzdGF0ZSBhbmQgbm90aWZpZXMgb2JzZXJ2ZXJzIHdoZW4gdGhlIHN0YXRlXG4gKiBjaGFuZ2VzLlxuICovXG5jbGFzcyBTaGFyZURhdGFTdWJqZWN0IGltcGxlbWVudHMgU3ViamVjdCB7XG4gIC8qKlxuICAgKiBAdHlwZSB7bnVtYmVyfSBGb3IgdGhlIHNha2Ugb2Ygc2ltcGxpY2l0eSwgdGhlIFN1YmplY3QncyBzdGF0ZSwgZXNzZW50aWFsXG4gICAqIHRvIGFsbCBzdWJzY3JpYmVycywgaXMgc3RvcmVkIGluIHRoaXMgdmFyaWFibGUuXG4gICAqL1xuICBwdWJsaWMgc3RhdGU6IG51bWJlcjtcblxuICAvKipcbiAgICogQHR5cGUge09ic2VydmVyW119IExpc3Qgb2Ygc3Vic2NyaWJlcnMuXG4gICAqXG4gICAqL1xuICBwcml2YXRlIG9ic2VydmVyc0Z1bmM6IEZ1bmN0aW9uW10gPSBbXTtcblxuICAvKipcbiAgICogVGhlIHN1YnNjcmlwdGlvbiBtYW5hZ2VtZW50IG1ldGhvZHMuXG4gICAqL1xuICBwdWJsaWMgcmVnaXN0ZXJPYnNlcnZlcihvYnNlcnZlcjogRnVuY3Rpb24pOiB2b2lkIHtcbiAgICBjb25zdCBpc0V4aXN0ID0gdGhpcy5vYnNlcnZlcnNGdW5jLmluY2x1ZGVzKG9ic2VydmVyKTtcbiAgICBpZiAoaXNFeGlzdCkge1xuICAgICAgcmV0dXJuIG5hdGl2ZUNvbnNvbGUubG9nKCdTdWJqZWN0OiBPYnNlcnZlciBoYXMgYmVlbiBhdHRhY2hlZCBhbHJlYWR5LicpO1xuICAgIH1cbiAgICB0aGlzLm9ic2VydmVyc0Z1bmMucHVzaChvYnNlcnZlcik7XG4gIH1cblxuICBwdWJsaWMgcmVtb3ZlT2JzZXJ2ZXIob2JzZXJ2ZXI6IEZ1bmN0aW9uKTogdm9pZCB7XG4gICAgLy8gbmF0aXZlQ29uc29sZS5sb2coJ1N1YmplY3Q6IE5vbmV4aXN0ZW50IG9ic2VydmVyLicpO1xuICAgIGNvbnN0IG9ic2VydmVySW5kZXggPSB0aGlzLm9ic2VydmVyc0Z1bmMuaW5kZXhPZihvYnNlcnZlcik7XG4gICAgaWYgKG9ic2VydmVySW5kZXggPT09IC0xKSB7XG4gICAgICByZXR1cm4gbmF0aXZlQ29uc29sZS5sb2coJ1N1YmplY3Q6IE5vbmV4aXN0ZW50IG9ic2VydmVyLicpO1xuICAgIH1cblxuICAgIHRoaXMub2JzZXJ2ZXJzRnVuYy5zcGxpY2Uob2JzZXJ2ZXJJbmRleCwgMSk7XG4gICAgLy8gICBuYXRpdmVDb25zb2xlLmxvZygnU3ViamVjdDogRGV0YWNoZWQgYW4gb2JzZXJ2ZXIuJyk7XG4gIH1cblxuICBwdWJsaWMgbm90aWZ5RGF0YUNoYW5nZSh2YWx1ZTogYW55KTogdm9pZCB7XG4gICAgdGhpcy5vYnNlcnZlcnNGdW5jLmZvckVhY2goKHRvT2JzZXJ2ZXIpID0+IHtcbiAgICAgIGlmICh0eXBlb2YgdG9PYnNlcnZlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHRvT2JzZXJ2ZXIodmFsdWUpO1xuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgIG5hdGl2ZUNvbnNvbGUubG9nKFxuICAgICAgICAgICAgJ1NoYXJlZERhdGEgY2hhbmdlIGFuZCBub3RpZnlEYXRhQ2hhbmdlIGVycm9yIGluZm86JyArIGVycm9yXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG5cbmV4cG9ydCB7IFNoYXJlRGF0YVN1YmplY3QgfTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBERUZBVUxUX0VOVFJZIH0gZnJvbSAnLi9jb25zdGFudHMnO1xuaW1wb3J0IHsgU2hhcmVEYXRhU3ViamVjdCB9IGZyb20gJy4uL21vZHVsZXMvc2hhcmVkRGF0YS9TaGFyZURhdGFTdWJqZWN0JztcbmltcG9ydCB7IG5hdGl2ZUdsb2JhbCBhcyBfZ2xvYmFsIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgTHlueE5hcGlMb2FkZXIgfSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5cbi8vIGZvciBjYXJkLlxuX2dsb2JhbC5tdWx0aUFwcHMgPSB7fTtcbl9nbG9iYWwuY3VycmVudEFwcElkID0gJyc7XG5fZ2xvYmFsLmdsb2JDb21wb25lbnRSZWdpc3RQYXRoID0gJyc7XG5fZ2xvYmFsLnNoYXJlZERhdGEgPSB7fTtcbl9nbG9iYWwuZ2xvYkR5bmFtaWNDb21wb25lbnRFbnRyeSA9IERFRkFVTFRfRU5UUlk7XG5cbl9nbG9iYWwuc2hhcmVEYXRhU3ViamVjdCA9IG5ldyBTaGFyZURhdGFTdWJqZWN0KCk7XG5cbl9nbG9iYWwuVGFyb0x5bnggPSB7fTtcbi8vIGJ1bmRsZSBydW4gd2l0aCBubyBldmFsXG5fZ2xvYmFsLmJ1bmRsZVN1cHBvcnRMb2FkU2NyaXB0ID0gdHJ1ZTtcbi8vIGZvciBuYXBpXG5fZ2xvYmFsLmdldE5hcGlMb2FkZXIgPSAoKTogTHlueE5hcGlMb2FkZXIgfCB1bmRlZmluZWQgPT4ge1xuICByZXR1cm4gX2dsb2JhbC5fX2x5bnhOYXBpTG9hZGVyO1xufTtcblxuZXhwb3J0IGNvbnN0IHsgbG9hZFNjcmlwdCB9ID0gX2dsb2JhbDtcbmV4cG9ydCBkZWZhdWx0IF9nbG9iYWw7XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxubGV0IGlzTmF0aXZlQ29uc29sZUhhc0FMb2c6IGJvb2xlYW4gfCB1bmRlZmluZWQ7XG5cbmV4cG9ydCBmdW5jdGlvbiBhbG9nKHN0cjogc3RyaW5nKSB7XG4gIGlmICghX19PUEVOX0lOVEVSTkFMX0xPR19fKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChpc05hdGl2ZUNvbnNvbGVIYXNBTG9nID09PSB1bmRlZmluZWQpIHtcbiAgICBpc05hdGl2ZUNvbnNvbGVIYXNBTG9nID0gdHlwZW9mIG5hdGl2ZUNvbnNvbGUuYWxvZyA9PT0gJ2Z1bmN0aW9uJztcbiAgfVxuICBpZiAoaXNOYXRpdmVDb25zb2xlSGFzQUxvZykge1xuICAgIG5hdGl2ZUNvbnNvbGUuYWxvZygnW0x5bnhKU1NES10nICsgc3RyKTtcbiAgfVxufVxuXG5sZXQgaXNOYXRpdmVDb25zb2xlSGFzUmVwb3J0OiBib29sZWFuIHwgdW5kZWZpbmVkO1xuXG5leHBvcnQgZnVuY3Rpb24gcmVwb3J0KHN0cjogc3RyaW5nKSB7XG4gIGlmICghX19PUEVOX0lOVEVSTkFMX0xPR19fKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChpc05hdGl2ZUNvbnNvbGVIYXNSZXBvcnQgPT09IHVuZGVmaW5lZCkge1xuICAgIGlzTmF0aXZlQ29uc29sZUhhc1JlcG9ydCA9IHR5cGVvZiBuYXRpdmVDb25zb2xlLnJlcG9ydCA9PT0gJ2Z1bmN0aW9uJztcbiAgfVxuICBpZiAoaXNOYXRpdmVDb25zb2xlSGFzUmVwb3J0KSB7XG4gICAgbmF0aXZlQ29uc29sZS5yZXBvcnQoJ1tMeW54SlNTREtdJyArIHN0cik7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5jb25zdCBudW1iZXJSZWdFeHAgPSAvXFxkKy87XG5jbGFzcyBWZXJzaW9uIHtcbiAgbWFqb3I6IG51bWJlciA9IDA7XG4gIG1pbm9yOiBudW1iZXIgPSAwO1xuICByZXZpc2lvbjogbnVtYmVyID0gMDtcbiAgYnVpbGQ6IG51bWJlciA9IDA7XG5cbiAgLy8gdmVyc2lvbjogbWFqb3IubWlub3IucmV2aXNpb24uYnVpbGRcbiAgY29uc3RydWN0b3IodmVyc2lvbjogc3RyaW5nKSB7XG4gICAgdmVyc2lvbiA9IFN0cmluZyh2ZXJzaW9uKTtcbiAgICBbXG4gICAgICB0aGlzLm1ham9yID0gMCxcbiAgICAgIHRoaXMubWlub3IgPSAwLFxuICAgICAgdGhpcy5yZXZpc2lvbiA9IDAsXG4gICAgICB0aGlzLmJ1aWxkID0gMCxcbiAgICBdID0gdmVyc2lvbi5zcGxpdCgnLicpLm1hcCgodikgPT4ge1xuICAgICAgY29uc3QgcmVzdWx0ID0gbnVtYmVyUmVnRXhwLmV4ZWModik7XG4gICAgICBpZiAocmVzdWx0ICYmIHJlc3VsdC5sZW5ndGggPiAwKSB7XG4gICAgICAgIHJldHVybiArcmVzdWx0WzBdO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gMDtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBHcmVhdGVyIFRoYW5cbiAgICogQHBhcmFtIHZlcnNpb24gdGhlIHZlcnNpb24gdG8gYmUgY29tcGFyZWRcbiAgICogQHJldHVybnMgdGhpcyA+IHZlcnNpb25cbiAgICovXG4gIGd0KHZlcnNpb246IHN0cmluZyB8IFZlcnNpb24pOiBib29sZWFuIHtcbiAgICBpZiAodHlwZW9mIHZlcnNpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICB2ZXJzaW9uID0gbmV3IFZlcnNpb24odmVyc2lvbik7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWFqb3IgPiB2ZXJzaW9uLm1ham9yKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWFqb3IgPCB2ZXJzaW9uLm1ham9yKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubWlub3IgPiB2ZXJzaW9uLm1pbm9yKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubWlub3IgPCB2ZXJzaW9uLm1pbm9yKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucmV2aXNpb24gPiB2ZXJzaW9uLnJldmlzaW9uKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucmV2aXNpb24gPCB2ZXJzaW9uLnJldmlzaW9uKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYnVpbGQgPiB2ZXJzaW9uLmJ1aWxkKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYnVpbGQgPCB2ZXJzaW9uLmJ1aWxkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gZXF1YWxzXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgLyoqXG4gICAqIEVRdWFsXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPT0gdmVyc2lvblxuICAgKi9cbiAgZXEodmVyc2lvbjogc3RyaW5nIHwgVmVyc2lvbik6IGJvb2xlYW4ge1xuICAgIGlmICh0eXBlb2YgdmVyc2lvbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHZlcnNpb24gPSBuZXcgVmVyc2lvbih2ZXJzaW9uKTtcbiAgICB9XG5cbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5tYWpvciA9PT0gdmVyc2lvbi5tYWpvciAmJlxuICAgICAgdGhpcy5taW5vciA9PT0gdmVyc2lvbi5taW5vciAmJlxuICAgICAgdGhpcy5yZXZpc2lvbiA9PT0gdmVyc2lvbi5yZXZpc2lvbiAmJlxuICAgICAgdGhpcy5idWlsZCA9PT0gdmVyc2lvbi5idWlsZFxuICAgICk7XG4gIH1cblxuICAvKipcbiAgICogTGVzcyBUaGFuXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPCB2ZXJzaW9uXG4gICAqL1xuICBsdCh2ZXJzaW9uOiBzdHJpbmcgfCBWZXJzaW9uKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuZXEodmVyc2lvbikpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICByZXR1cm4gIXRoaXMuZ3QodmVyc2lvbik7XG4gIH1cblxuICAvKipcbiAgICogR3JlYXRlciBUaGFuIG9yIEVxdWFsXG4gICAqIEBwYXJhbSB2ZXJzaW9uIHRoZSB2ZXJzaW9uIHRvIGJlIGNvbXBhcmVkXG4gICAqIEByZXR1cm5zIHRoaXMgPj0gdmVyc2lvblxuICAgKi9cbiAgZ3RlKHZlcnNpb246IHN0cmluZyB8IFZlcnNpb24pOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5lcSh2ZXJzaW9uKSB8fCB0aGlzLmd0KHZlcnNpb24pO1xuICB9XG5cbiAgLyoqXG4gICAqIExlc3MgVGhhbiBvciBFcXVhbFxuICAgKiBAcGFyYW0gdmVyc2lvbiB0aGUgdmVyc2lvbiB0byBiZSBjb21wYXJlZFxuICAgKiBAcmV0dXJucyB0aGlzIDw9IHZlcnNpb25cbiAgICovXG4gIGx0ZSh2ZXJzaW9uOiBzdHJpbmcgfCBWZXJzaW9uKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuZXEodmVyc2lvbikgfHwgdGhpcy5sdCh2ZXJzaW9uKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBWZXJzaW9uO1xuXG5leHBvcnQgY29uc3QgdmVyc2lvbjJfNCA9IG5ldyBWZXJzaW9uKCcyLjQnKTtcbmV4cG9ydCBjb25zdCB2ZXJzaW9uMl83ID0gbmV3IFZlcnNpb24oJzIuNycpO1xuZXhwb3J0IGNvbnN0IHZlcnNpb24yXzkgPSBuZXcgVmVyc2lvbignMi45Jyk7XG5leHBvcnQgY29uc3QgdmVyc2lvbjJfMTIgPSBuZXcgVmVyc2lvbignMi4xMicpO1xuZXhwb3J0IGNvbnN0IHZlcnNpb24yXzE0ID0gbmV3IFZlcnNpb24oJzIuMTQnKTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBMWU5YX0NPUkUsIFJVTl9UWVBFIH0gZnJvbSAnLi4vLi4vY29tbW9uJztcbmltcG9ydCB7IEFwcCwgTmF0aXZlQXBwIH0gZnJvbSAnLi4vLi4vYXBwJztcbmltcG9ydCB7IGlzT2JqZWN0IH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgQmFzZUVycm9yLCBMeW54RXJyb3JMZXZlbCB9IGZyb20gJy4vZXJyb3JzJztcblxuZXhwb3J0IGZ1bmN0aW9uIHJlcG9ydEVycm9yKFxuICBlcnJvcjogQmFzZUVycm9yLFxuICBuYXRpdmVBcHA6IE5hdGl2ZUFwcCxcbiAgb3B0aW9ucz86IHtcbiAgICBydW5UeXBlPzogUlVOX1RZUEU7XG4gICAgb3JpZ2luRXJyb3I/OiBhbnk7XG4gICAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgICBnZXRTb3VyY2VNYXBSZWxlYXNlPzogKHVybDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgZXJyb3JDb2RlPzogbnVtYmVyO1xuICAgIGVycm9yTGV2ZWw/OiBMeW54RXJyb3JMZXZlbDtcbiAgfVxuKTogdm9pZCB7XG4gIGNvbnN0IHsgb3JpZ2luRXJyb3IsIGVycm9yQ29kZSwgZXJyb3JMZXZlbCwgcnVuVHlwZSA9IExZTlhfQ09SRSB9ID1cbiAgICBvcHRpb25zID8/IHt9O1xuICBuYXRpdmVDb25zb2xlLmVycm9yKCdUaGUgZm9sbG93aW5nIGVycm9yIG9jY3VycmVkIGluIHRoZSBKU1J1bnRpbWU6Jyk7XG4gIG5hdGl2ZUNvbnNvbGUuZXJyb3IoYCR7ZXJyb3I/Lm1lc3NhZ2V9XFxuJHtlcnJvcj8uc3RhY2t9YCk7XG4gIGVycm9yLmNhdXNlID0gaXNPYmplY3QoZXJyb3IuY2F1c2UpXG4gICAgPyBKU09OLnN0cmluZ2lmeShlcnJvci5jYXVzZSlcbiAgICA6IGVycm9yLmNhdXNlO1xuICB0cnkge1xuICAgIG5hdGl2ZUFwcC5yZXBvcnRFeGNlcHRpb24oZXJyb3IsIHtcbiAgICAgIC4uLnJ1blR5cGUsXG4gICAgICBidWlsZFZlcnNpb246IF9fQlVJTERfVkVSU0lPTl9fLFxuICAgICAgdmVyc2lvbkNvZGU6IF9fVkVSU0lPTl9fLFxuICAgICAgZXJyb3JDb2RlLFxuICAgICAgZXJyb3JMZXZlbCxcbiAgICB9KTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBuYXRpdmVDb25zb2xlLmVycm9yKCdyZXBvcnRFcnJvciBlcnI6XFxuJywgZXJyb3IpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsZWdhY3lSZXBvcnRFcnJvcihcbiAgZXJyb3I6IEJhc2VFcnJvcixcbiAgbmF0aXZlQXBwOiBOYXRpdmVBcHAsXG4gIHJ1blR5cGUgPSBMWU5YX0NPUkUsXG4gIG9yaWdpbkVycm9yPzogYW55LFxuICBwcm94eT86IEFwcFxuKSB7XG4gIHJldHVybiByZXBvcnRFcnJvcihlcnJvciwgbmF0aXZlQXBwLCB7XG4gICAgcnVuVHlwZSxcbiAgICBvcmlnaW5FcnJvcixcbiAgICBfX3NvdXJjZW1hcF9fcmVsZWFzZV9fOiBwcm94eS5fX3NvdXJjZW1hcF9fcmVsZWFzZV9fLFxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlcG9ydFRocm93RXJyb3Ioe1xuICBlcnJvcixcbiAgbmF0aXZlQXBwLFxuICBydW5UeXBlID0gTFlOWF9DT1JFLFxuICByYXdFcnJvcixcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXyxcbiAgZ2V0U291cmNlTWFwUmVsZWFzZSxcbn06IHtcbiAgZXJyb3I6IEJhc2VFcnJvcjtcbiAgbmF0aXZlQXBwOiBOYXRpdmVBcHA7XG4gIHJ1blR5cGU/OiBSVU5fVFlQRTtcbiAgcmF3RXJyb3I6IG9iamVjdDtcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgZ2V0U291cmNlTWFwUmVsZWFzZT86ICh1cmw6IHN0cmluZykgPT4gc3RyaW5nO1xufSk6IHZvaWQge1xuICByZXBvcnRFcnJvcihlcnJvciwgbmF0aXZlQXBwLCB7XG4gICAgb3JpZ2luRXJyb3I6IHJhd0Vycm9yLFxuICAgIHJ1blR5cGUsXG4gICAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXyxcbiAgICBnZXRTb3VyY2VNYXBSZWxlYXNlLFxuICB9KTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBpc0Z1bmN0aW9uLCBub29wIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgRXJyb3JLaW5kLCBVc2VyUnVudGltZUVycm9yLCBJbnRlcm5hbFJ1bnRpbWVFcnJvciB9IGZyb20gJy4vZXJyb3JzJztcbmltcG9ydCB7IHJlcG9ydEVycm9yIH0gZnJvbSAnLi9yZXBvcnQtZXJyb3InO1xuaW1wb3J0IHsgUlVOX1RZUEUsIExZTlhfQ09SRSB9IGZyb20gJy4uLy4uL2NvbW1vbic7XG5pbXBvcnQgeyBOYXRpdmVBcHAgfSBmcm9tICcuLi8uLi9hcHAnO1xuXG50eXBlIEluc3RhbmNlID0ge1xuICBfbmF0aXZlQXBwOiBOYXRpdmVBcHA7XG4gIG9uRXJyb3I/OiAoZXJyb3I6IHN0cmluZywgZXJyb3JPYmo6IGFueSkgPT4gdm9pZDtcbiAgX19zb3VyY2VtYXBfX3JlbGVhc2VfXz86IHN0cmluZztcbiAgZ2V0U291cmNlTWFwUmVsZWFzZT86ICh1cmw6IHN0cmluZykgPT4gc3RyaW5nO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHdyYXBVc2VyRnVuY3Rpb248VCBleHRlbmRzIEFueUZ1bmN0aW9uPihcbiAgZGVzYzogc3RyaW5nLFxuICBpbnN0YW5jZTogSW5zdGFuY2UsXG4gIGNhbGxiYWNrOiBULFxuICBydW5UeXBlOiBSVU5fVFlQRSA9IExZTlhfQ09SRVxuKTogVCB7XG4gIGlmICghaXNGdW5jdGlvbihjYWxsYmFjaykpIHJldHVybiBub29wIGFzIFQ7XG4gIHJldHVybiB3cmFwRnVuY3Rpb24oJ1VTRVJfRVJST1InLCBkZXNjLCBjYWxsYmFjaywgaW5zdGFuY2UsIHJ1blR5cGUpIGFzIFQ7XG59XG5mdW5jdGlvbiB3cmFwRnVuY3Rpb24oXG4gIGVycm9yS2luZDogRXJyb3JLaW5kID0gJ0lOVEVSTkFMX0VSUk9SJyxcbiAgZGVzYzogc3RyaW5nLFxuICBjYWxsYmFjazogQW55RnVuY3Rpb24sXG4gIGluc3RhbmNlOiBJbnN0YW5jZSxcbiAgcnVuVHlwZTogUlVOX1RZUEVcbikge1xuICByZXR1cm4gZnVuY3Rpb24gd3JhcEZ1bmN0aW9uSW5uZXIoLi4uYXJncykge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gY2FsbGJhY2suYXBwbHkodGhpcywgYXJncyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBgJHtkZXNjfSBcXG4ke2Vycm9yLm1lc3NhZ2V9YDtcbiAgICAgIGlmIChcbiAgICAgICAgY2FsbGJhY2submFtZSAhPT0gJ29uRXJyb3InICYmXG4gICAgICAgIHR5cGVvZiBpbnN0YW5jZS5vbkVycm9yID09PSAnZnVuY3Rpb24nXG4gICAgICApIHtcbiAgICAgICAgaW5zdGFuY2Uub25FcnJvcihcbiAgICAgICAgICBgQ2FyZCAke2NhbGxiYWNrLm5hbWV9IGV4ZWMgZXJyb3I6JHttZXNzYWdlfVxcbiR7ZXJyb3Iuc3RhY2t9YCxcbiAgICAgICAgICBlcnJvclxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgY29uc3QgZXJyID1cbiAgICAgICAgZXJyb3JLaW5kID09PSAnSU5URVJOQUxfRVJST1InXG4gICAgICAgICAgPyBuZXcgSW50ZXJuYWxSdW50aW1lRXJyb3IobWVzc2FnZSwgZXJyb3Iuc3RhY2spXG4gICAgICAgICAgOiBuZXcgVXNlclJ1bnRpbWVFcnJvcihtZXNzYWdlLCBlcnJvci5zdGFjayk7XG4gICAgICBuYXRpdmVDb25zb2xlLmxvZyhgd3JhcEVycm9yLSR7ZGVzY31gLCBlcnIpO1xuICAgICAgcmVwb3J0RXJyb3IoZXJyLCBpbnN0YW5jZS5fbmF0aXZlQXBwLCB7XG4gICAgICAgIHJ1blR5cGUsXG4gICAgICAgIF9fc291cmNlbWFwX19yZWxlYXNlX186IGluc3RhbmNlLl9fc291cmNlbWFwX19yZWxlYXNlX18sXG4gICAgICAgIGdldFNvdXJjZU1hcFJlbGVhc2U6IGluc3RhbmNlLmdldFNvdXJjZU1hcFJlbGVhc2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH07XG59XG5leHBvcnQgZnVuY3Rpb24gd3JhcElubmVyRnVuY3Rpb248VCBleHRlbmRzIEFueUZ1bmN0aW9uPihcbiAgZGVzYzogc3RyaW5nLFxuICBpbnN0YW5jZTogSW5zdGFuY2UsXG4gIGNhbGxiYWNrOiBULFxuICBydW5UeXBlOiBSVU5fVFlQRSA9IExZTlhfQ09SRVxuKTogVCB7XG4gIGlmICghaXNGdW5jdGlvbihjYWxsYmFjaykpIHJldHVybiBub29wIGFzIFQ7XG4gIHJldHVybiB3cmFwRnVuY3Rpb24oJ0lOVEVSTkFMX0VSUk9SJywgZGVzYywgY2FsbGJhY2ssIGluc3RhbmNlLCBydW5UeXBlKSBhcyBUO1xufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IGlzRXJyb3IsIGlzU3RyaW5nIH0gZnJvbSAnQGx5bngtanMvcnVudGltZS1zaGFyZWQnO1xuaW1wb3J0IHsgQmFzZUFwcCwgTmF0aXZlQXBwIH0gZnJvbSAnLi4vLi4vYXBwJztcbmltcG9ydCB7IGFsb2cgfSBmcm9tICcuLi8uLi9jb21tb24vbG9nJztcblxuZXhwb3J0IGNsYXNzIFJlcG9ydGVyIHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJpdmF0ZSBnZXRBcHA6ICgpID0+IEJhc2VBcHAsXG4gICAgcHJpdmF0ZSByZWFkb25seSBnZXROYXRpdmVBcHA6ICgpID0+IE5hdGl2ZUFwcFxuICApIHtcbiAgICB0aGlzLmdldEFwcCA9IGdldEFwcDtcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCA9IGdldE5hdGl2ZUFwcDtcbiAgfVxuXG4gIHB1YmxpYyByZWJpbmQoZ2V0QXBwOiAoKSA9PiBCYXNlQXBwKSB7XG4gICAgdGhpcy5nZXRBcHAgPSBnZXRBcHA7XG4gIH1cblxuICAvLyAvKipcbiAgLy8gICoga2V5IHVybCAtPiB2YWx1ZSBzb3VyY2VtYXBcbiAgLy8gICogc3VwcG9ydCBkaWZmZXJlbnQgc291cmNlbWFwIGZvciBleHRlcm5hbCBqc1xuICAvLyAgKi9cbiAgLy8gc291cmNlbWFwczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHt9O1xuXG4gIC8qKlxuICAgKiBTZXQgc291cmNlbWFwIHJlbGVhc2Ugd2l0aCBhIG5ld2x5IHRocm93biBlcnJvclxuICAgKiBAcGFyYW0ge0Vycm9yfSBlcnJvclxuICAgKiBUaGUgZXJyb3IgdGhyb3duIGZyb20gdGhlIGZpbGUgdGhhdCB3YW50cyB0byBzZXQgc291cmNlbWFwIHJlbGVhc2UuXG4gICAqIFRoZSB0b3AgZnJhbWUgb2YgYGVycm9yLnN0YWNrYCAqKm11c3QgYmUqKiB0aGUgZmlsZW5hbWUuXG4gICAqIFRoZSBgZXJyb3IubmFtZWAgKiptdXN0IGJlKiogYCdMeW54R2V0U291cmNlTWFwUmVsZWFzZUVycm9yJ2AuXG4gICAqIFRoZSBgZXJyb3IubWVzc2FnZWAgKiptdXN0IGJlKiogdGhlIHNvdXJjZW1hcCByZWxlYXNlLlxuICAgKlxuICAgKiBAZXhhbXBsZVxuICAgKiAoZnVuY3Rpb24gKCkge1xuICAgKiAgIHRyeSB7XG4gICAqICAgICB0aHJvdyBuZXcgRXJyb3Ioc291cmNlbWFwUmVsZWFzZSk7XG4gICAqICAgfSBjYXRjaCAoZSkge1xuICAgKiAgICAgZS5uYW1lID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuICAgKiAgICAgdHQuc2V0U291cmNlTWFwUmVsZWFzZShlKTtcbiAgICogICB9XG4gICAqIH0pKClcbiAgICovXG4gIHNldFNvdXJjZU1hcFJlbGVhc2UgPSAoZXJyb3I6IEVycm9yKSA9PiB7XG4gICAgaWYgKFxuICAgICAgaXNFcnJvcihlcnJvcikgJiZcbiAgICAgIGVycm9yLm5hbWUgPT09IEJhc2VBcHAua0dldFNvdXJjZU1hcFJlbGVhc2VFcnJvck5hbWUgJiZcbiAgICAgIGlzU3RyaW5nKGVycm9yLm1lc3NhZ2UpICYmXG4gICAgICBpc1N0cmluZyhlcnJvci5zdGFjaylcbiAgICApIHtcbiAgICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkuX19TZXRTb3VyY2VNYXBSZWxlYXNlKHtcbiAgICAgICAgbmFtZTogZXJyb3IubmFtZSxcbiAgICAgICAgbWVzc2FnZTogZXJyb3IubWVzc2FnZSxcbiAgICAgICAgc3RhY2s6IGVycm9yLnN0YWNrLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGFsb2coYHNldFNvdXJjZU1hcFJlbGVhc2UgZmFpbGVkIHdpdGggZXJyb3I6ICR7SlNPTi5zdHJpbmdpZnkoZXJyb3IpfWApO1xuICB9O1xuXG4gIGdldFNvdXJjZU1hcFJlbGVhc2UgPSAodXJsOiBzdHJpbmcpOiBzdHJpbmcgPT4ge1xuICAgIGxldCByZXQgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fR2V0U291cmNlTWFwUmVsZWFzZSh1cmwpO1xuICAgIGlmICghcmV0KSB7XG4gICAgICByZXQgPSB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fR2V0U291cmNlTWFwUmVsZWFzZShcbiAgICAgICAgQmFzZUFwcC5rRGVmYXVsdFNvdXJjZU1hcFVSTFxuICAgICAgKTtcbiAgICB9XG4gICAgcmV0dXJuIHJldDtcbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBBbmltYXRpb24gYXMgSUFuaW1hdGlvbiB9IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCB7IEtleWZyYW1lRWZmZWN0IH0gZnJvbSAnLi9lZmZlY3QnO1xuXG5leHBvcnQgY29uc3QgZW51bSBBbmltYXRpb25PcGVyYXRpb24ge1xuICBTVEFSVCA9IDAsXG4gIFBMQVksXG4gIFBBVVNFLFxuICBDQU5DRUwsXG4gIEZJTklTSCxcbn1cblxuZXhwb3J0IGNsYXNzIEFuaW1hdGlvbiBpbXBsZW1lbnRzIElBbmltYXRpb24ge1xuICBzdGF0aWMgY291bnQ6IG51bWJlciA9IDA7XG4gIHB1YmxpYyByZWFkb25seSBlZmZlY3Q6IEtleWZyYW1lRWZmZWN0O1xuICBwdWJsaWMgcmVhZG9ubHkgaWQ6IHN0cmluZztcblxuICBjb25zdHJ1Y3RvcihlZmZlY3Q6IEtleWZyYW1lRWZmZWN0KSB7XG4gICAgdGhpcy5lZmZlY3QgPSBlZmZlY3Q7XG4gICAgdGhpcy5pZCA9ICdfX2x5bngtaW5uZXItanMtYW5pbWF0aW9uLScgKyBBbmltYXRpb24uY291bnQrKztcbiAgfVxuXG4gIGNhbmNlbCgpOiB2b2lkIHtcbiAgICB0aGlzLmVmZmVjdC50YXJnZXQuY2FuY2VsQW5pbWF0ZSh0aGlzKTtcbiAgfVxuXG4gIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuZWZmZWN0LnRhcmdldC5wYXVzZUFuaW1hdGUodGhpcyk7XG4gIH1cblxuICBwbGF5KCk6IHZvaWQge1xuICAgIHRoaXMuZWZmZWN0LnRhcmdldC5wbGF5QW5pbWF0ZSh0aGlzKTtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7XG4gIEtleWZyYW1lRWZmZWN0IGFzIElLZXlmcmFtZUVmZmVjdCxcbiAgS2V5ZnJhbWVFZmZlY3RWMiBhcyBJS2V5ZnJhbWVFZmZlY3RWMixcbn0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IEVsZW1lbnQgZnJvbSAnLi4vZWxlbWVudCc7XG5cbmV4cG9ydCBjbGFzcyBLZXlmcmFtZUVmZmVjdCBpbXBsZW1lbnRzIElLZXlmcmFtZUVmZmVjdCB7XG4gIHB1YmxpYyByZWFkb25seSB0YXJnZXQ6IEVsZW1lbnQ7XG4gIHB1YmxpYyByZWFkb25seSBrZXlmcmFtZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+O1xuICBwdWJsaWMgcmVhZG9ubHkgb3B0aW9uczogUmVjb3JkPHN0cmluZywgYW55PjtcblxuICBjb25zdHJ1Y3RvcihcbiAgICB0YXJnZXQ6IEVsZW1lbnQsXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMudGFyZ2V0ID0gdGFyZ2V0O1xuICAgIHRoaXMua2V5ZnJhbWVzID0ga2V5ZnJhbWVzO1xuICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEtleWZyYW1lRWZmZWN0VjIgaW1wbGVtZW50cyBJS2V5ZnJhbWVFZmZlY3RWMiB7XG4gIHB1YmxpYyByZWFkb25seSB0YXJnZXQ/OiBFbGVtZW50O1xuICBwdWJsaWMgcmVhZG9ubHkga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PjtcbiAgcHVibGljIHJlYWRvbmx5IG9wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT47XG5cbiAgY29uc3RydWN0b3IoXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMua2V5ZnJhbWVzID0ga2V5ZnJhbWVzO1xuICAgIHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNSBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBBbmltYXRpb25WMiBhcyBJQW5pbWF0aW9uIH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHsgS2V5ZnJhbWVFZmZlY3RWMiB9IGZyb20gJy4vZWZmZWN0JztcblxuZXhwb3J0IGNsYXNzIEFuaW1hdGlvblYyIGltcGxlbWVudHMgSUFuaW1hdGlvbiB7XG4gIHB1YmxpYyByZWFkb25seSBlZmZlY3Q6IEtleWZyYW1lRWZmZWN0VjI7XG4gIHB1YmxpYyByZWFkb25seSBpZDogc3RyaW5nO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGlkOiBzdHJpbmcsXG4gICAga2V5ZnJhbWVzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCBhbnk+PixcbiAgICBvcHRpb25zOiBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4gICkge1xuICAgIHRoaXMuaWQgPSBpZDtcbiAgICB0aGlzLmVmZmVjdCA9IG5ldyBLZXlmcmFtZUVmZmVjdFYyKGtleWZyYW1lcywgb3B0aW9ucyk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBbmltYXRpb24sIEFuaW1hdGlvbk9wZXJhdGlvbiwgS2V5ZnJhbWVFZmZlY3QgfSBmcm9tICcuLi9hbmltYXRpb24nO1xuaW1wb3J0IHsgTHlueCB9IGZyb20gJy4uLy4uL2x5bngnO1xuXG4vKipcbiAqIE5hdGl2ZSBFbGVtZW50LCBIZWxkIGJ5IHtAbGluayBFbGVtZW50fSBhbmQgaW50ZXJhY3Rpbmcgd2l0aCBuYXRpdmUuXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgTmF0aXZlRWxlbWVudFByb3h5IHtcbiAgYW5pbWF0ZShcbiAgICBvcGVyYXRpb246IEFuaW1hdGlvbk9wZXJhdGlvbixcbiAgICBpZDogc3RyaW5nLFxuICAgIGtleWZyYW1lcz86IFJlY29yZDxzdHJpbmcsIGFueT5bXSxcbiAgICB0aW1pbmdPcHRpb25zPzogUmVjb3JkPHN0cmluZywgYW55PlxuICApOiB2b2lkO1xuICBzZXRQcm9wZXJ0eShwcm9wc05hbWU6IHN0cmluZywgcHJvcHNWYWx1ZTogc3RyaW5nKTogdm9pZDtcbiAgc2V0UHJvcGVydHkocHJvcHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiB2b2lkO1xufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFbGVtZW50IHtcbiAgcHJpdmF0ZSByZWFkb25seSBfcm9vdDogc3RyaW5nO1xuICBwcml2YXRlIHJlYWRvbmx5IF9pZFNlbGVjdG9yOiBzdHJpbmc7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2x5bng6IEx5bng7XG4gIHByaXZhdGUgX2VsZW1lbnQ6IE5hdGl2ZUVsZW1lbnRQcm94eTtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBzdHJpbmcsIGlkOiBzdHJpbmcsIGx5bnhQcm94eTogTHlueCkge1xuICAgIHRoaXMuX3Jvb3QgPSByb290O1xuICAgIHRoaXMuX2lkU2VsZWN0b3IgPSAnIycgKyBpZDtcbiAgICB0aGlzLl9seW54ID0gbHlueFByb3h5O1xuICAgIHRoaXMuX2VsZW1lbnQgPSB1bmRlZmluZWQ7XG4gIH1cblxuICBwcml2YXRlIGVuc3VyZUVsZW1lbnQoKSB7XG4gICAgaWYgKCF0aGlzLl9lbGVtZW50KSB7XG4gICAgICB0aGlzLl9lbGVtZW50ID0gdGhpcy5fbHlueC5jcmVhdGVFbGVtZW50KHRoaXMuX3Jvb3QsIHRoaXMuX2lkU2VsZWN0b3IpO1xuICAgIH1cbiAgfVxuXG4gIC8vIGtleWZyYW1lczogc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9XZWJfQW5pbWF0aW9uc19BUEkvS2V5ZnJhbWVfRm9ybWF0c1xuICAvLyAgRWl0aGVyIGFuIGFycmF5IG9mIGtleWZyYW1lIG9iamVjdHMsIG9yIGEga2V5ZnJhbWUgb2JqZWN0IHdob3NlIHByb3BlcnR5IGFyZSBhcnJheXMgb2YgdmFsdWVzIHRvIGl0ZXJhdGUgb3Zlci4gU2VlIEtleWZyYW1lIEZvcm1hdHMgZm9yIG1vcmUgZGV0YWlscy5cbiAgLy9cbiAgLy8gdGltaW5nT3B0aW9uczogc2VlIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9FbGVtZW50L2FuaW1hdGVcbiAgLy8gIGlkIE9wdGlvbmFsOiBBIHByb3BlcnR5IHVuaXF1ZSB0byBhbmltYXRlKCk6IGEgRE9NU3RyaW5nIHdpdGggd2hpY2ggdG8gcmVmZXJlbmNlIHRoZSBhbmltYXRpb24uXG4gIC8vICBkZWxheSBPcHRpb25hbDogVGhlIG51bWJlciBvZiBtaWxsaXNlY29uZHMgdG8gZGVsYXkgdGhlIHN0YXJ0IG9mIHRoZSBhbmltYXRpb24uIERlZmF1bHRzIHRvIDAuXG4gIC8vICBkaXJlY3Rpb24gT3B0aW9uYWw6IFdoZXRoZXIgdGhlIGFuaW1hdGlvbiBydW5zIGZvcndhcmRzIChub3JtYWwpLCBiYWNrd2FyZHMgKHJldmVyc2UpLCBzd2l0Y2hlcyBkaXJlY3Rpb24gYWZ0ZXIgZWFjaCBpdGVyYXRpb24gKGFsdGVybmF0ZSksIG9yIHJ1bnMgYmFja3dhcmRzIGFuZCBzd2l0Y2hlcyBkaXJlY3Rpb24gYWZ0ZXIgZWFjaCBpdGVyYXRpb24gKGFsdGVybmF0ZS1yZXZlcnNlKS4gRGVmYXVsdHMgdG8gXCJub3JtYWxcIi5cbiAgLy8gIGR1cmF0aW9uIE9wdGlvbmFsOiBUaGUgbnVtYmVyIG9mIG1pbGxpc2Vjb25kcyBlYWNoIGl0ZXJhdGlvbiBvZiB0aGUgYW5pbWF0aW9uIHRha2VzIHRvIGNvbXBsZXRlLiBEZWZhdWx0cyB0byAwLiBBbHRob3VnaCB0aGlzIGlzIHRlY2huaWNhbGx5IG9wdGlvbmFsLCBrZWVwIGluIG1pbmQgdGhhdCB5b3VyIGFuaW1hdGlvbiB3aWxsIG5vdCBydW4gaWYgdGhpcyB2YWx1ZSBpcyAwLlxuICAvLyAgZWFzaW5nIE9wdGlvbmFsOiBUaGUgcmF0ZSBvZiB0aGUgYW5pbWF0aW9uJ3MgY2hhbmdlIG92ZXIgdGltZS4gQWNjZXB0cyB0aGUgcHJlLWRlZmluZWQgdmFsdWVzIFwibGluZWFyXCIsIFwiZWFzZVwiLCBcImVhc2UtaW5cIiwgXCJlYXNlLW91dFwiLCBhbmQgXCJlYXNlLWluLW91dFwiLCBvciBhIGN1c3RvbSBcImN1YmljLWJlemllclwiIHZhbHVlIGxpa2UgXCJjdWJpYy1iZXppZXIoMC40MiwgMCwgMC41OCwgMSlcIi4gRGVmYXVsdHMgdG8gXCJsaW5lYXJcIi5cbiAgLy8gIGVuZERlbGF5IE9wdGlvbmFsOiBUaGUgbnVtYmVyIG9mIG1pbGxpc2Vjb25kcyB0byBkZWxheSBhZnRlciB0aGUgZW5kIG9mIGFuIGFuaW1hdGlvbi4gVGhpcyBpcyBwcmltYXJpbHkgb2YgdXNlIHdoZW4gc2VxdWVuY2luZyBhbmltYXRpb25zIGJhc2VkIG9uIHRoZSBlbmQgdGltZSBvZiBhbm90aGVyIGFuaW1hdGlvbi4gRGVmYXVsdHMgdG8gMC5cbiAgLy8gIGZpbGwgT3B0aW9uYWw6IERpY3RhdGVzIHdoZXRoZXIgdGhlIGFuaW1hdGlvbidzIGVmZmVjdHMgc2hvdWxkIGJlIHJlZmxlY3RlZCBieSB0aGUgZWxlbWVudChzKSBwcmlvciB0byBwbGF5aW5nIChcImJhY2t3YXJkc1wiKSwgcmV0YWluZWQgYWZ0ZXIgdGhlIGFuaW1hdGlvbiBoYXMgY29tcGxldGVkIHBsYXlpbmcgKFwiZm9yd2FyZHNcIiksIG9yIGJvdGguIERlZmF1bHRzIHRvIFwibm9uZVwiLlxuICAvLyAgaXRlcmF0aW9uU3RhcnQgT3B0aW9uYWw6IERlc2NyaWJlcyBhdCB3aGF0IHBvaW50IGluIHRoZSBpdGVyYXRpb24gdGhlIGFuaW1hdGlvbiBzaG91bGQgc3RhcnQuIDAuNSB3b3VsZCBpbmRpY2F0ZSBzdGFydGluZyBoYWxmd2F5IHRocm91Z2ggdGhlIGZpcnN0IGl0ZXJhdGlvbiBmb3IgZXhhbXBsZSwgYW5kIHdpdGggdGhpcyB2YWx1ZSBzZXQsIGFuIGFuaW1hdGlvbiB3aXRoIDIgaXRlcmF0aW9ucyB3b3VsZCBlbmQgaGFsZndheSB0aHJvdWdoIGEgdGhpcmQgaXRlcmF0aW9uLiBEZWZhdWx0cyB0byAwLjAuXG4gIC8vIGl0ZXJhdGlvbnMgT3B0aW9uYWw6IFRoZSBudW1iZXIgb2YgdGltZXMgdGhlIGFuaW1hdGlvbiBzaG91bGQgcmVwZWF0LiBEZWZhdWx0cyB0byAxLCBhbmQgY2FuIGFsc28gdGFrZSBhIHZhbHVlIG9mIEluZmluaXR5IHRvIG1ha2UgaXQgcmVwZWF0IGZvciBhcyBsb25nIGFzIHRoZSBlbGVtZW50IGV4aXN0cy5cbiAgYW5pbWF0ZShcbiAgICBrZXlmcmFtZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+LFxuICAgIHRpbWluZ09wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT5cbiAgKTogQW5pbWF0aW9uIHtcbiAgICB0aGlzLmVuc3VyZUVsZW1lbnQoKTtcbiAgICBsZXQgYW5pID0gbmV3IEFuaW1hdGlvbihuZXcgS2V5ZnJhbWVFZmZlY3QodGhpcywga2V5ZnJhbWVzLCB0aW1pbmdPcHRpb25zKSk7XG4gICAgdGhpcy5fZWxlbWVudC5hbmltYXRlKDAsIGFuaS5pZCwga2V5ZnJhbWVzLCB0aW1pbmdPcHRpb25zKTtcbiAgICByZXR1cm4gYW5pO1xuICB9XG5cbiAgcGxheUFuaW1hdGUoYW5pOiBBbmltYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLl9lbGVtZW50LmFuaW1hdGUoMSwgYW5pLmlkLCB1bmRlZmluZWQsIHVuZGVmaW5lZCk7XG4gIH1cblxuICBwYXVzZUFuaW1hdGUoYW5pOiBBbmltYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLl9lbGVtZW50LmFuaW1hdGUoMiwgYW5pLmlkLCB1bmRlZmluZWQsIHVuZGVmaW5lZCk7XG4gIH1cblxuICBjYW5jZWxBbmltYXRlKGFuaTogQW5pbWF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5fZWxlbWVudC5hbmltYXRlKDMsIGFuaS5pZCwgdW5kZWZpbmVkLCB1bmRlZmluZWQpO1xuICB9XG5cbiAgZmluaXNoQW5pbWF0ZShhbmk6IEFuaW1hdGlvbik6IHZvaWQge1xuICAgIHRoaXMuX2VsZW1lbnQuYW5pbWF0ZSg0LCBhbmkuaWQsIHVuZGVmaW5lZCwgdW5kZWZpbmVkKTtcbiAgfVxuXG4gIHNldFByb3BlcnR5KFxuICAgIHByb3BzT2JqOiBzdHJpbmcgfCBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+LFxuICAgIHByb3BzVmFsPzogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIHRoaXMuZW5zdXJlRWxlbWVudCgpO1xuICAgIGlmICh0eXBlb2YgcHJvcHNPYmogPT09ICdzdHJpbmcnICYmIHR5cGVvZiBwcm9wc1ZhbCA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHRoaXMuX2VsZW1lbnQuc2V0UHJvcGVydHkoe1xuICAgICAgICBbcHJvcHNPYmpdOiBwcm9wc1ZhbCxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHByb3BzT2JqID09PSAnb2JqZWN0Jykge1xuICAgICAgdGhpcy5fZWxlbWVudC5zZXRQcm9wZXJ0eShwcm9wc09iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgYHNldFByb3BlcnR5J3MgcGFyYW0gbXVzdCBiZSBzdHJpbmcgb3Igb2JqZWN0LiBXaGlsZSBjdXJyZW50IHR5cGUgaXMgJHt0eXBlb2YgcHJvcHNPYmp9IGFuZCAke3R5cGVvZiBwcm9wc1ZhbH0uYFxuICAgICAgKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRWxlbWVudCBmcm9tICcuL2VsZW1lbnQnO1xuZXhwb3J0IGRlZmF1bHQgRWxlbWVudDtcblxuZXhwb3J0IHR5cGUgeyBOYXRpdmVFbGVtZW50UHJveHkgfSBmcm9tICcuL2VsZW1lbnQnO1xuIiwgInR5cGUgVHlwZWRBcnJheSA9XG4gIHwgSW50OEFycmF5XG4gIHwgVWludDhBcnJheVxuICB8IFVpbnQ4Q2xhbXBlZEFycmF5XG4gIHwgSW50MTZBcnJheVxuICB8IFVpbnQxNkFycmF5XG4gIHwgSW50MzJBcnJheVxuICB8IFVpbnQzMkFycmF5XG4gIHwgRmxvYXQzMkFycmF5XG4gIHwgRmxvYXQ2NEFycmF5O1xuXG5leHBvcnQgY2xhc3MgVGV4dERlY29kZXIge1xuICBjb25zdHJ1Y3RvcigpIHt9XG5cbiAgZGVjb2RlKGJ1ZmZlcjogQXJyYXlCdWZmZXIgfCBUeXBlZEFycmF5IHwgRGF0YVZpZXcpOiBzdHJpbmcge1xuICAgIGlmIChidWZmZXIuYnl0ZUxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuICcnO1xuICAgIH1cblxuICAgIGlmIChidWZmZXIgaW5zdGFuY2VvZiBEYXRhVmlldykge1xuICAgICAgYnVmZmVyID0gYnVmZmVyLmJ1ZmZlci5zbGljZShcbiAgICAgICAgYnVmZmVyLmJ5dGVPZmZzZXQsXG4gICAgICAgIGJ1ZmZlci5ieXRlT2Zmc2V0ICsgYnVmZmVyLmJ5dGVMZW5ndGhcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChBcnJheUJ1ZmZlci5pc1ZpZXcoYnVmZmVyKSkge1xuICAgICAgYnVmZmVyID0gYnVmZmVyLmJ1ZmZlcjtcbiAgICB9XG5cbiAgICByZXR1cm4gZ2xvYmFsVGhpcy5UZXh0Q29kZWNIZWxwZXIuZGVjb2RlKGJ1ZmZlcik7XG4gIH1cblxuICBlbmNvZGVJbnRvKCkge1xuICAgIHRocm93IFR5cGVFcnJvcignVGV4dEVuY29kZXIoKS5lbmNvZGVJbnRvIG5vdCBzdXBwb3J0ZWQnKTtcbiAgfVxuXG4gIGdldCBlbmNvZGluZygpIHtcbiAgICByZXR1cm4gJ3V0Zi04JztcbiAgfVxuXG4gIGdldCBmYXRhbCgpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBnZXQgaWdub3JlQk9NKCkge1xuICAgIHJldHVybiB0cnVlO1xuICB9XG59XG4iLCAiZXhwb3J0IGNsYXNzIFRleHRFbmNvZGVyIHtcbiAgY29uc3RydWN0b3IoKSB7fVxuXG4gIGVuY29kZShzdHI6IHN0cmluZyk6IFVpbnQ4QXJyYXkge1xuICAgIHJldHVybiBuZXcgVWludDhBcnJheShnbG9iYWxUaGlzLlRleHRDb2RlY0hlbHBlci5lbmNvZGUoc3RyKSk7XG4gIH1cblxuICBlbmNvZGVJbnRvKCkge1xuICAgIHRocm93IFR5cGVFcnJvcignVGV4dEVuY29kZXIoKS5lbmNvZGVJbnRvIG5vdCBzdXBwb3J0ZWQnKTtcbiAgfVxuXG4gIGdldCBlbmNvZGluZygpIHtcbiAgICByZXR1cm4gJ3V0Zi04JztcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEV2ZW50RW1pdHRlciBhcyBJRXZlbnRFbWl0dGVyIH0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuaW1wb3J0IHsgQ2FsbEx5bnhTZXRNb2R1bGUgfSBmcm9tICcuLi9uYXRpdmVNb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXZlbnRFbWl0dGVyIGltcGxlbWVudHMgSUV2ZW50RW1pdHRlciB7XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvcHJlZmVyLXJlYWRvbmx5XG4gIHByaXZhdGUgX2V2ZW50czogTWFwPFxuICAgIHN0cmluZyxcbiAgICB7IGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkOyBjb250ZXh0Pzogb2JqZWN0IH1bXVxuICA+O1xuICBwcml2YXRlIF9pbnRlcm5hbF9jYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlO1xuICBjb25zdHJ1Y3RvcihjYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUgPSBjYWxsTHlueFNldE1vZHVsZTtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgTWFwKCk7XG4gIH1cblxuICBnZXRFdmVudHNTaXplKGV2ZW50VHlwZTogc3RyaW5nKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5fZXZlbnRzLmdldChldmVudFR5cGUpPy5sZW5ndGg7XG4gIH1cblxuICBzZXRDYWxsTHlueFNldE1vZHVsZShjYWxsTHlueFNldE1vZHVsZT86IENhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUgPSBjYWxsTHlueFNldE1vZHVsZTtcbiAgfVxuXG4gIGFkZExpc3RlbmVyKFxuICAgIGV2ZW50TmFtZTogc3RyaW5nLFxuICAgIGxpc3RlbmVyOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkLFxuICAgIGNvbnRleHQ/OiBvYmplY3RcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZXZlbnQgPSB0aGlzLl9ldmVudHMuZ2V0KGV2ZW50TmFtZSk7XG4gICAgLy8gVE9ETzogcmVtb3ZlZCB0aGlzIGFwaSBkZXNpZ24gYWZ0ZXIgc3ByaW5nXG4gICAgaWYgKGV2ZW50TmFtZSA9PSAna2V5Ym9hcmRzdGF0dXNjaGFuZ2VkJykge1xuICAgICAgaWYgKHRoaXMuX2ludGVybmFsX2NhbGxMeW54U2V0TW9kdWxlKSB7XG4gICAgICAgIHRoaXMuX2ludGVybmFsX2NhbGxMeW54U2V0TW9kdWxlKCdzd2l0Y2hLZXlCb2FyZERldGVjdCcsIFt0cnVlXSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChldmVudCkge1xuICAgICAgZXZlbnQucHVzaCh7XG4gICAgICAgIGxpc3RlbmVyLFxuICAgICAgICBjb250ZXh0LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuX2V2ZW50cy5zZXQoZXZlbnROYW1lLCBbXG4gICAgICAgIHtcbiAgICAgICAgICBsaXN0ZW5lcixcbiAgICAgICAgICBjb250ZXh0LFxuICAgICAgICB9LFxuICAgICAgXSk7XG4gICAgfVxuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXIoXG4gICAgZXZlbnROYW1lOiBzdHJpbmcsXG4gICAgbGlzdGVuZXI6ICguLi5hcmdzOiB1bmtub3duW10pID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgaWYgKHR5cGVvZiBsaXN0ZW5lciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdyZW1vdmVMaXN0ZW5lciBvbmx5IHRha2VzIGluc3RhbmNlcyBvZiBGdW5jdGlvbicpO1xuICAgIH1cbiAgICBjb25zdCBldmVudHMgPSB0aGlzLl9ldmVudHMuZ2V0KGV2ZW50TmFtZSk7XG4gICAgbGV0IGluZGV4ID0gMDtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShldmVudHMpKSB7XG4gICAgICBjb25zdCBmbGFnID0gZXZlbnRzLnNvbWUoKGl0ZW0pID0+IHtcbiAgICAgICAgaWYgKGxpc3RlbmVyID09PSBpdGVtLmxpc3RlbmVyKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaW5kZXgrKztcbiAgICAgIH0pO1xuICAgICAgZmxhZyAmJiBldmVudHMuc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG5cbiAgICAvLyBUT0RPOiByZW1vdmVkIHRoaXMgYXBpIGRlc2lnbiBhZnRlciBzcHJpbmdcbiAgICBpZiAoZXZlbnROYW1lID09ICdrZXlib2FyZHN0YXR1c2NoYW5nZWQnKSB7XG4gICAgICBpZiAodGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUpIHtcbiAgICAgICAgdGhpcy5faW50ZXJuYWxfY2FsbEx5bnhTZXRNb2R1bGUoJ3N3aXRjaEtleUJvYXJkRGV0ZWN0JywgW2ZhbHNlXSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZW1pdChldmVudE5hbWU6IHN0cmluZywgZGF0YTogdW5rbm93bik6IHZvaWQge1xuICAgIGNvbnN0IGV2ZW50cyA9IHRoaXMuX2V2ZW50cy5nZXQoZXZlbnROYW1lKTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShldmVudHMpKSB7XG4gICAgICBldmVudHMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCB7IGxpc3RlbmVyLCBjb250ZXh0IH0gPSBpdGVtO1xuICAgICAgICBpZiAodHlwZW9mIGxpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgbGlzdGVuZXIuYXBwbHkoY29udGV4dCB8fCB0aGlzLCBkYXRhKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50TmFtZT86IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0eXBlb2YgZXZlbnROYW1lID09PSAnc3RyaW5nJykge1xuICAgICAgdGhpcy5fZXZlbnRzLmRlbGV0ZShldmVudE5hbWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIGNsZWFyIGFsbFxuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBNYXAoKTtcbiAgfVxuXG4gIHRyaWdnZXIoZXZlbnROYW1lOiBzdHJpbmcsIHBhcmFtczogc3RyaW5nIHwgUmVjb3JkPGFueSwgYW55Pik6IHZvaWQge1xuICAgIC8vIGZvciBhcGkgdXNhZ2U7XG4gICAgY29uc3QgZXZlbnRzID0gdGhpcy5fZXZlbnRzLmdldChldmVudE5hbWUpO1xuICAgIGlmIChBcnJheS5pc0FycmF5KGV2ZW50cykpIHtcbiAgICAgIGlmICh0eXBlb2YgcGFyYW1zID09PSAnc3RyaW5nJykge1xuICAgICAgICBwYXJhbXMgPSBKU09OLnBhcnNlKHBhcmFtcyk7XG4gICAgICB9XG4gICAgICBldmVudHMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCB7IGxpc3RlbmVyLCBjb250ZXh0IH0gPSBpdGVtO1xuICAgICAgICBpZiAodHlwZW9mIGxpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgbGlzdGVuZXIuY2FsbChjb250ZXh0IHx8IHRoaXMsIHBhcmFtcyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZShldmVudE5hbWU6IHN0cmluZywgLi4uZGF0YTogdW5rbm93bltdKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KGV2ZW50TmFtZSwgZGF0YSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUV2ZW50RW1pdHRlcigpIHtcbiAgcmV0dXJuIG5ldyBFdmVudEVtaXR0ZXIoKTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBCZWZvcmVQdWJsaXNoRXZlbnQgYXMgSUJlZm9yZVB1Ymxpc2hFdmVudCB9IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9ldmVudEVtaXR0ZXInO1xuXG5leHBvcnQgY2xhc3MgQW9wTWFuYWdlciB7XG4gIHB1YmxpYyBfYmVmb3JlUHVibGlzaEV2ZW50OiBCZWZvcmVQdWJsaXNoRXZlbnQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5fYmVmb3JlUHVibGlzaEV2ZW50ID0gbmV3IEJlZm9yZVB1Ymxpc2hFdmVudCgpO1xuICB9XG59XG5cbmV4cG9ydCBjbGFzcyBCZWZvcmVQdWJsaXNoRXZlbnRcbiAgZXh0ZW5kcyBFdmVudEVtaXR0ZXJcbiAgaW1wbGVtZW50cyBJQmVmb3JlUHVibGlzaEV2ZW50IHtcbiAgYWRkKFxuICAgIGV2ZW50TmFtZTogc3RyaW5nLFxuICAgIGNhbGxiYWNrOiAoLi4uYXJnczogdW5rbm93bltdKSA9PiB2b2lkLFxuICAgIGNvbnRleHQ/OiBvYmplY3RcbiAgKTogQmVmb3JlUHVibGlzaEV2ZW50IHtcbiAgICBzdXBlci5hZGRMaXN0ZW5lcihldmVudE5hbWUsIGNhbGxiYWNrLCBjb250ZXh0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZShcbiAgICBldmVudE5hbWU6IHN0cmluZyxcbiAgICBjYWxsYmFjazogKC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdm9pZFxuICApOiBCZWZvcmVQdWJsaXNoRXZlbnQge1xuICAgIHN1cGVyLnJlbW92ZUxpc3RlbmVyKGV2ZW50TmFtZSwgY2FsbGJhY2spO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2V2ZW50RW1pdHRlcic7XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXI7XG5leHBvcnQgeyBjcmVhdGVFdmVudEVtaXR0ZXIgfSBmcm9tICcuL2V2ZW50RW1pdHRlcic7XG5cbmV4cG9ydCAqIGZyb20gJy4vYW9wJztcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4uL2V2ZW50JztcblxuaW50ZXJmYWNlIFN0cmVhbURlbGVnYXRlIHtcbiAgb25EYXRhKGRhdGE6IEFycmF5QnVmZmVyKTogdm9pZDtcbiAgb25FbmQoKTogdm9pZDtcbiAgb25FcnJvcihlcnJvcjogc3RyaW5nKTogdm9pZDtcbn1cblxudHlwZSBQcm9taXNlUHJvdmlkZXIgPVxuICB8IFByb21pc2VDb25zdHJ1Y3RvclxuICB8IHtcbiAgICAgIGdldFByb21pc2U6ICgpID0+IFByb21pc2VDb25zdHJ1Y3RvcjtcbiAgICB9O1xuLyoqXG4gKiBTZXJ2ZXMgYXMgYSBzdGFibGUgdHlwZSBpZGVudGlmaWVyIGFjcm9zcyBkaWZmZXJlbnQgUHJvbWlzZSBjb25zdHJ1Y3RvciBlbnZpcm9ubWVudHNcbiAqXG4gKiBUaGlzIGNsYXNzIGlzIHVzZWQgdG8gZW5zdXJlIHR5cGUgcmVjb2duaXRpb24gd29ya3Mgd2hlbiBzYW1lLWNsYXNzIGluc3RhbmNlcyBjb21lIGZyb21cbiAqIGRpZmZlcmVudCBQcm9taXNlIGNvbnN0cnVjdG9yIGVudmlyb25tZW50cyAoZS5nLiBkaWZmZXJlbnQgbHlueCBpbnN0YW5jZXMpXG4gKi9cbmV4cG9ydCBhYnN0cmFjdCBjbGFzcyBMeW54UmVhZGFibGVTdHJlYW0ge31cblxuZnVuY3Rpb24gcmVzb2x2ZVByb21pc2VDdG9yKHByb3ZpZGVyOiBQcm9taXNlUHJvdmlkZXIpOiBQcm9taXNlQ29uc3RydWN0b3Ige1xuICBpZiAodHlwZW9mIHByb3ZpZGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgcmV0dXJuIHByb3ZpZGVyO1xuICB9XG4gIHJldHVybiBwcm92aWRlci5nZXRQcm9taXNlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzKHByb3ZpZGVyOiBQcm9taXNlUHJvdmlkZXIpOiBhbnkge1xuICByZXR1cm4gY2xhc3MgUmVhZGFibGVTdHJlYW1cbiAgICBleHRlbmRzIEx5bnhSZWFkYWJsZVN0cmVhbVxuICAgIGltcGxlbWVudHMgU3RyZWFtRGVsZWdhdGUge1xuICAgIHByaXZhdGUgX19Qcm9taXNlOiBQcm9taXNlQ29uc3RydWN0b3I7XG4gICAgcHJpdmF0ZSBfX2V2ZW50Q2VudGVyOiBFdmVudEVtaXR0ZXI7XG4gICAgcHJpdmF0ZSBfX2RhdGFSZWNlaXZlZDogQXJyYXlCdWZmZXJbXTtcbiAgICBwcml2YXRlIF9fZG9uZTogYm9vbGVhbjtcbiAgICBwcml2YXRlIF9fY2FuY2VsbGVkOiBib29sZWFuO1xuICAgIHByaXZhdGUgX19sb2NrZWQ6IGJvb2xlYW47XG4gICAgcHJpdmF0ZSBfX2Vycm9yOiBFcnJvcjtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgIHN1cGVyKCk7XG4gICAgICB0aGlzLl9fUHJvbWlzZSA9IHJlc29sdmVQcm9taXNlQ3Rvcihwcm92aWRlcik7XG4gICAgICB0aGlzLl9fZGF0YVJlY2VpdmVkID0gW107XG4gICAgICB0aGlzLl9fZG9uZSA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2NhbmNlbGxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2xvY2tlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICAgIH1cbiAgICBvbkRhdGEoZGF0YTogQXJyYXlCdWZmZXIpOiB2b2lkIHtcbiAgICAgIGlmICh0aGlzLl9fY2FuY2VsbGVkKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuX19kYXRhUmVjZWl2ZWQucHVzaChkYXRhKTtcbiAgICAgIHRoaXMuX19ldmVudENlbnRlci5lbWl0KCd3YWl0U2lnbmFsJywgbnVsbCk7XG4gICAgfVxuICAgIG9uRW5kKCk6IHZvaWQge1xuICAgICAgdGhpcy5fX2RvbmUgPSB0cnVlO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyLmVtaXQoJ3dhaXRTaWduYWwnLCBudWxsKTtcbiAgICB9XG4gICAgb25FcnJvcihlcnJvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgICB0aGlzLl9fZXJyb3IgPSBuZXcgRXJyb3IoZXJyb3IpO1xuICAgICAgdGhpcy5fX2V2ZW50Q2VudGVyLmVtaXQoJ3dhaXRTaWduYWwnLCBudWxsKTtcbiAgICB9XG4gICAgcHJpdmF0ZSBwcm9jZXNzUmVhZChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIGlmICh0aGlzLl9fZXJyb3IpIHtcbiAgICAgICAgcmV0dXJuIHJlamVjdCh0aGlzLl9fZXJyb3IpO1xuICAgICAgfVxuICAgICAgaWYgKFxuICAgICAgICB0aGlzLl9fY2FuY2VsbGVkIHx8XG4gICAgICAgICh0aGlzLl9fZG9uZSAmJiB0aGlzLl9fZGF0YVJlY2VpdmVkLmxlbmd0aCA9PSAwKVxuICAgICAgKSB7XG4gICAgICAgIHJldHVybiByZXNvbHZlKHsgZG9uZTogdHJ1ZSwgdmFsdWU6IHVuZGVmaW5lZCB9KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLl9fZGF0YVJlY2VpdmVkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgY3VyckRhdGEgPSB0aGlzLl9fZGF0YVJlY2VpdmVkLnNoaWZ0KCk7XG4gICAgICAgIHJldHVybiByZXNvbHZlKHsgZG9uZTogZmFsc2UsIHZhbHVlOiBjdXJyRGF0YSB9KTtcbiAgICAgIH1cbiAgICAgIC8vIHdhaXQgZm9yIHNpZ25hbHNcbiAgICAgIGNvbnN0IHdhaXRTaWduYWwgPSAoKSA9PiB7XG4gICAgICAgIHRoaXMuX19ldmVudENlbnRlci5yZW1vdmVMaXN0ZW5lcignd2FpdFNpZ25hbCcsIHdhaXRTaWduYWwpO1xuICAgICAgICB0aGlzLnByb2Nlc3NSZWFkKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9O1xuXG4gICAgICB0aGlzLl9fZXZlbnRDZW50ZXIuYWRkTGlzdGVuZXIoJ3dhaXRTaWduYWwnLCB3YWl0U2lnbmFsLCB0aGlzKTtcbiAgICB9XG4gICAgcHVibGljIF9fcmVhZCgpIHtcbiAgICAgIHJldHVybiBuZXcgdGhpcy5fX1Byb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICB0aGlzLnByb2Nlc3NSZWFkKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgcHVibGljIGdldCBsb2NrZWQoKSB7XG4gICAgICByZXR1cm4gdGhpcy5fX2xvY2tlZDtcbiAgICB9XG4gICAgcHVibGljIGNhbmNlbChyZWFzb24/OiBhbnkpIHtcbiAgICAgIHRoaXMuX19jYW5jZWxsZWQgPSB0cnVlO1xuICAgICAgdGhpcy5fX2RhdGFSZWNlaXZlZCA9IG51bGw7XG4gICAgICB0aGlzLl9fZXZlbnRDZW50ZXIuZW1pdCgnd2FpdFNpZ25hbCcsIG51bGwpO1xuICAgICAgcmV0dXJuIHRoaXMuX19Qcm9taXNlLnJlc29sdmUocmVhc29uKTtcbiAgICB9XG4gICAgcHVibGljIGdldFJlYWRlcigpIHtcbiAgICAgIGlmICh0aGlzLl9fbG9ja2VkKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfVxuICAgICAgdGhpcy5fX2xvY2tlZCA9IHRydWU7XG4gICAgICByZXR1cm4gbmV3IFJlYWRhYmxlU3RyZWFtRGVmYXVsdFJlYWRlcih0aGlzIGFzIGFueSk7XG4gICAgfVxuICB9O1xufVxuY2xhc3MgUmVhZGFibGVTdHJlYW1EZWZhdWx0UmVhZGVyIHtcbiAgcHJpdmF0ZSBfX3N0cmVhbTtcbiAgY29uc3RydWN0b3Ioc3RyZWFtOiBSZWFkYWJsZVN0cmVhbSkge1xuICAgIHRoaXMuX19zdHJlYW0gPSBzdHJlYW07XG4gIH1cbiAgcHVibGljIGNhbmNlbChyZWFzb24/OiBhbnkpIHtcbiAgICByZXR1cm4gdGhpcy5fX3N0cmVhbS5jYW5jZWwocmVhc29uKTtcbiAgfVxuICBwdWJsaWMgcmVhZCgpIHtcbiAgICByZXR1cm4gdGhpcy5fX3N0cmVhbS5fX3JlYWQoKTtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IFRleHREZWNvZGVyIH0gZnJvbSAnLi9UZXh0RGVjb2Rlcic7XG5pbXBvcnQgeyBUZXh0RW5jb2RlciB9IGZyb20gJy4vVGV4dEVuY29kZXInO1xuaW1wb3J0IHsgTHlueFJlYWRhYmxlU3RyZWFtIH0gZnJvbSAnLi9SZWFkYWJsZVN0cmVhbSc7XG5leHBvcnQgY2xhc3MgQm9keU1peGluIHtcbiAgX2FycmF5QnVmZmVyOiBBcnJheUJ1ZmZlcjtcbiAgX2JvZHlTdHJlYW06IEx5bnhSZWFkYWJsZVN0cmVhbTtcbiAgX2JvZHlVc2VkOiBib29sZWFuO1xuICBfZW5hYmxlRmV0Y2hBUElTdGFuZGFyZFN0cmVhbWluZzogYm9vbGVhbjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IG5ldyBBcnJheUJ1ZmZlcigwKTtcbiAgICB0aGlzLl9ib2R5U3RyZWFtID0gbnVsbDtcbiAgICB0aGlzLl9ib2R5VXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgPSBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgc2FmZVVzZUJvZHk8VD4odXNlOiAoYm9keTogQXJyYXlCdWZmZXIpID0+IFQpOiBUIHtcbiAgICBpZiAodGhpcy5fYm9keVVzZWQpIHtcbiAgICAgIC8vIFRPRE8oaHV6aGFuYm8ubHVjKTogdGhyb3cgYSBlcnJvciBpZiB0aGUgYnJlYWsgY2hhbmdlIGlzIG9rLlxuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICBjb25zdCByZXQgPSB1c2UodGhpcy5fYXJyYXlCdWZmZXIpO1xuICAgIHRoaXMuX2JvZHlVc2VkID0gdHJ1ZTtcbiAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IG51bGw7XG4gICAgcmV0dXJuIHJldDtcbiAgfVxuXG4gIHByaXZhdGUgY2xvbmVBcnJheUJ1ZmZlcihzcmM6IEFycmF5QnVmZmVyKSB7XG4gICAgcmV0dXJuIHNyYy5zbGljZSgwKTtcbiAgfVxuXG4gIHByb3RlY3RlZCBzZXRCb2R5KFxuICAgIGJvZHk/OiBCb2R5SW5pdCB8IEJvZHlNaXhpbiB8IFJlYWRhYmxlU3RyZWFtLFxuICAgIGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmc/OiBib29sZWFuXG4gICkge1xuICAgIGlmIChib2R5IGluc3RhbmNlb2YgQm9keU1peGluKSB7XG4gICAgICBpZiAoYm9keS5fYm9keVVzZWQgfHwgYm9keS5fYm9keVN0cmVhbSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2JvZHkgdXNlZCwgb3IgdHJ5IHRvIGNvcHkgYm9keSBzdHJlYW0nKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gdGhpcy5jbG9uZUFycmF5QnVmZmVyKGJvZHkuX2FycmF5QnVmZmVyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKGJvZHkgaW5zdGFuY2VvZiBBcnJheUJ1ZmZlcikge1xuICAgICAgICB0aGlzLl9hcnJheUJ1ZmZlciA9IHRoaXMuY2xvbmVBcnJheUJ1ZmZlcihib2R5KTtcbiAgICAgIH0gZWxzZSBpZiAoYm9keSBpbnN0YW5jZW9mIERhdGFWaWV3KSB7XG4gICAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gdGhpcy5jbG9uZUFycmF5QnVmZmVyKFxuICAgICAgICAgIGJvZHkuYnVmZmVyLnNsaWNlKGJvZHkuYnl0ZU9mZnNldCwgYm9keS5ieXRlT2Zmc2V0ICsgYm9keS5ieXRlTGVuZ3RoKVxuICAgICAgICApO1xuICAgICAgfSBlbHNlIGlmIChBcnJheUJ1ZmZlci5pc1ZpZXcoYm9keSkpIHtcbiAgICAgICAgdGhpcy5fYXJyYXlCdWZmZXIgPSB0aGlzLmNsb25lQXJyYXlCdWZmZXIoYm9keS5idWZmZXIpO1xuICAgICAgfSBlbHNlIGlmIChib2R5KSB7XG4gICAgICAgIHRoaXMuX2FycmF5QnVmZmVyID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKGJvZHkudG9TdHJpbmcoKSkuYnVmZmVyO1xuICAgICAgfVxuICAgICAgaWYgKGJvZHkgaW5zdGFuY2VvZiBMeW54UmVhZGFibGVTdHJlYW0pIHtcbiAgICAgICAgdGhpcy5fYm9keVN0cmVhbSA9IGJvZHk7XG4gICAgICAgIHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgPSBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBhcnJheUJ1ZmZlcigpOiBQcm9taXNlPEFycmF5QnVmZmVyPiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBBcnJheUJ1ZmZlcigwKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBidWZmZXI7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUodGhpcy5zYWZlVXNlQm9keSgoYm9keSkgPT4gYm9keSkpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXQgYm9keSgpIHtcbiAgICBpZiAodGhpcy5fYm9keVVzZWQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignYm9keSB1c2VkJyk7XG4gICAgfVxuICAgIHRoaXMuX2JvZHlVc2VkID0gdHJ1ZTtcbiAgICByZXR1cm4gdGhpcy5fYm9keVN0cmVhbTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB0ZXh0KCk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICcnO1xuICAgICAgfVxuICAgICAgcmV0dXJuIG5ldyBUZXh0RGVjb2RlcigpLmRlY29kZShidWZmZXIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0aGlzLnNhZmVVc2VCb2R5KChib2R5KSA9PlxuICAgICAgICBuZXcgVGV4dERlY29kZXIoKS5kZWNvZGUoYm9keSlcbiAgICAgICk7XG4gICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBqc29uKCk6IFByb21pc2U8YW55PiB7XG4gICAgaWYgKHRoaXMuX2VuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgJiYgdGhpcy5fYm9keVN0cmVhbSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCB0aGlzLmNvbnN1bWVTdHJlYW0oKTtcbiAgICAgIGlmIChidWZmZXIgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9XG4gICAgICBjb25zdCB0ZXh0ID0gbmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJ1ZmZlcik7XG4gICAgICByZXR1cm4gSlNPTi5wYXJzZSh0ZXh0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcmVzdWx0ID0gdGhpcy5zYWZlVXNlQm9keSgoYm9keSkgPT4gbmV3IFRleHREZWNvZGVyKCkuZGVjb2RlKGJvZHkpKTtcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzdWx0KS50aGVuKCh0ZXh0KSA9PiBKU09OLnBhcnNlKHRleHQpKTtcbiAgICB9XG4gIH1cblxuICAvLyBUT0RPKGh1emhhbmJvLmx1Yyk6IHRoZXNlIEFQSXMgcmVseSBvbiBmb3VuZGFtZW50YWwgdHlwZXNcbiAgLy8gd2hpY2ggcmVxdWlyZSBleHRyYSB3b3JrcyB0byBzdXBwb3J0LCB3ZSB3aWxsIHN1cHBvcnQgdGhlc2VcbiAgLy8gbGF0ZXIgd2hlbiB3ZSBoYXZlIGltcGxlbWVudGVkIHRoZXNlIHR5cGVzLlxuXG4gIC8vIGJsb2IoKTogQmxvYjtcbiAgLy8gZm9ybURhdGEoKTogRm9ybURhdGE7XG4gIC8vIGNsb25lU3RyZWFtKCk6IFJlYWRhYmxlU3RyZWFtO1xuXG4gIHB1YmxpYyBnZXQgYm9keVVzZWQoKSB7XG4gICAgcmV0dXJuIHRoaXMuX2JvZHlVc2VkO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBnZXRBcnJheUJ1ZmZlck9mU3RyZWFtaW5nKCk6IFByb21pc2U8QXJyYXlCdWZmZXI+IHtcbiAgICBjb25zdCBjaHVua3M6IFVpbnQ4QXJyYXlbXSA9IFtdO1xuICAgIGxldCB0b3RhbExlbmd0aCA9IDA7XG4gICAgY29uc3QgcmVhZGVyID0gKCh0aGlzXG4gICAgICAuX2JvZHlTdHJlYW0gYXMgdW5rbm93bikgYXMgUmVhZGFibGVTdHJlYW0pLmdldFJlYWRlcigpO1xuICAgIHtcbiAgICAgIC8vIDEuIHJlYWQgYWxsIGRhdGEgY2h1bmtzXG4gICAgICB3aGlsZSAodHJ1ZSkge1xuICAgICAgICBjb25zdCB7IGRvbmUsIHZhbHVlIH0gPSBhd2FpdCByZWFkZXIucmVhZCgpO1xuICAgICAgICBpZiAoZG9uZSkge1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNodW5rcy5wdXNoKG5ldyBVaW50OEFycmF5KHZhbHVlKSk7XG4gICAgICAgIHRvdGFsTGVuZ3RoICs9IHZhbHVlLmJ5dGVMZW5ndGg7XG4gICAgICB9XG4gICAgICAvLyAyLiBjcmVhdGUgZmluYWxCdWZmZXIgYW5kIG1lcmdlIGRhdGFzXG4gICAgICBjb25zdCBmaW5hbEJ1ZmZlciA9IG5ldyBVaW50OEFycmF5KHRvdGFsTGVuZ3RoKTtcbiAgICAgIGxldCBvZmZzZXQgPSAwO1xuICAgICAgZm9yIChjb25zdCBjaHVuayBvZiBjaHVua3MpIHtcbiAgICAgICAgZmluYWxCdWZmZXIuc2V0KGNodW5rLCBvZmZzZXQpO1xuICAgICAgICBvZmZzZXQgKz0gY2h1bmsuYnl0ZUxlbmd0aDtcbiAgICAgIH1cbiAgICAgIHJldHVybiBmaW5hbEJ1ZmZlci5idWZmZXI7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBjb25zdW1lU3RyZWFtKCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKHRoaXMuX2JvZHlVc2VkKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICB0aGlzLl9ib2R5VXNlZCA9IHRydWU7XG4gICAgcmV0dXJuIGF3YWl0IHRoaXMuZ2V0QXJyYXlCdWZmZXJPZlN0cmVhbWluZygpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAbGljZW5zZSBNSVRcbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9tc3dqcy9oZWFkZXJzLXBvbHlmaWxsL2Jsb2IvbWFpbi9MSUNFTlNFXG4gKlxuQ29weXJpZ2h0IChjKSAyMDIw4oCTcHJlc2VudCBBcnRlbSBaYWtoYXJjaGVua29cblxuUGVybWlzc2lvbiBpcyBoZXJlYnkgZ3JhbnRlZCwgZnJlZSBvZiBjaGFyZ2UsIHRvIGFueSBwZXJzb24gb2J0YWluaW5nIGEgY29weSBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHMgdG8gdXNlLCBjb3B5LCBtb2RpZnksIG1lcmdlLCBwdWJsaXNoLCBkaXN0cmlidXRlLCBzdWJsaWNlbnNlLCBhbmQvb3Igc2VsbCBjb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXMgZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW4gYWxsIGNvcGllcyBvciBzdWJzdGFudGlhbCBwb3J0aW9ucyBvZiB0aGUgU29mdHdhcmUuXG5cblRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCBcIkFTIElTXCIsIFdJVEhPVVQgV0FSUkFOVFkgT0YgQU5ZIEtJTkQsIEVYUFJFU1MgT1IgSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRSBBVVRIT1JTIE9SIENPUFlSSUdIVCBIT0xERVJTIEJFIExJQUJMRSBGT1IgQU5ZIENMQUlNLCBEQU1BR0VTIE9SIE9USEVSIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU4gVEhFIFNPRlRXQVJFLlxuICovXG5leHBvcnQgY2xhc3MgSGVhZGVycyB7XG4gIHByaXZhdGUgX2hlYWRlcnNfbWFwOiBNYXA8c3RyaW5nLCBzdHJpbmc+ID0gbmV3IE1hcCgpO1xuXG4gIGNvbnN0cnVjdG9yKGluaXQ/OiBIZWFkZXJzSW5pdCkge1xuICAgIGlmIChpbml0ID09PSBudWxsIHx8IHR5cGVvZiBpbml0ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSGVhZGVycyBpbml0IHdpdGggbnVsbC9udW1iZXJgKTtcbiAgICB9XG4gICAgaWYgKGluaXQgaW5zdGFuY2VvZiBIZWFkZXJzKSB7XG4gICAgICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBpbml0KSB7XG4gICAgICAgIHRoaXMuYXBwZW5kKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShpbml0KSkge1xuICAgICAgaW5pdC5mb3JFYWNoKChbbmFtZSwgdmFsdWVdKSA9PiB7XG4gICAgICAgIHRoaXMuYXBwZW5kKG5hbWUsIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUuam9pbignICcpIDogdmFsdWUpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChpbml0KSB7XG4gICAgICBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhpbml0KS5mb3JFYWNoKChuYW1lKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbHVlID0gaW5pdFtuYW1lXTtcbiAgICAgICAgdGhpcy5hcHBlbmQobmFtZSwgQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZS5qb2luKCcgJykgOiB2YWx1ZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBbU3ltYm9sLnRvU3RyaW5nVGFnXSA9ICdIZWFkZXJzJztcblxuICBbU3ltYm9sLml0ZXJhdG9yXSgpIHtcbiAgICByZXR1cm4gdGhpcy5lbnRyaWVzKCk7XG4gIH1cblxuICAqa2V5cygpOiBJdGVyYWJsZUl0ZXJhdG9yPHN0cmluZz4ge1xuICAgIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIHRoaXMuX2hlYWRlcnNfbWFwKSB7XG4gICAgICB5aWVsZCBrZXk7XG4gICAgfVxuICB9XG5cbiAgKnZhbHVlcygpOiBJdGVyYWJsZUl0ZXJhdG9yPHN0cmluZz4ge1xuICAgIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIHRoaXMuX2hlYWRlcnNfbWFwKSB7XG4gICAgICB5aWVsZCB2YWx1ZTtcbiAgICB9XG4gIH1cblxuICAqZW50cmllcygpOiBJdGVyYWJsZUl0ZXJhdG9yPFtzdHJpbmcsIHN0cmluZ10+IHtcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMuX2hlYWRlcnNfbWFwKSB7XG4gICAgICB5aWVsZCBlbnRyeTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogUmV0dXJucyBhIGJvb2xlYW4gc3RhdGluZyB3aGV0aGVyIGEgYEhlYWRlcnNgIG9iamVjdCBjb250YWlucyBhIGNlcnRhaW4gaGVhZGVyLlxuICAgKi9cbiAgaGFzKG5hbWU6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLl9oZWFkZXJzX21hcC5oYXMobmFtZSk7XG4gIH1cblxuICAvKipcbiAgICogUmV0dXJucyBhIGBCeXRlU3RyaW5nYCBzZXF1ZW5jZSBvZiBhbGwgdGhlIHZhbHVlcyBvZiBhIGhlYWRlciB3aXRoIGEgZ2l2ZW4gbmFtZS5cbiAgICovXG4gIGdldChuYW1lOiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5faGVhZGVyc19tYXAuZ2V0KG5hbWUpID8/IG51bGw7XG4gIH1cblxuICAvKipcbiAgICogU2V0cyBhIG5ldyB2YWx1ZSBmb3IgYW4gZXhpc3RpbmcgaGVhZGVyIGluc2lkZSBhIGBIZWFkZXJzYCBvYmplY3QsIG9yIGFkZHMgdGhlIGhlYWRlciBpZiBpdCBkb2VzIG5vdCBhbHJlYWR5IGV4aXN0LlxuICAgKi9cbiAgc2V0KG5hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuX2hlYWRlcnNfbWFwLnNldChuYW1lLCBTdHJpbmcodmFsdWUpKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBBcHBlbmRzIGEgbmV3IHZhbHVlIG9udG8gYW4gZXhpc3RpbmcgaGVhZGVyIGluc2lkZSBhIGBIZWFkZXJzYCBvYmplY3QsIG9yIGFkZHMgdGhlIGhlYWRlciBpZiBpdCBkb2VzIG5vdCBhbHJlYWR5IGV4aXN0LlxuICAgKi9cbiAgYXBwZW5kKG5hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICAgIGxldCByZXNvbHZlZFZhbHVlID0gdGhpcy5oYXMobmFtZSkgPyBgJHt0aGlzLmdldChuYW1lKX0sICR7dmFsdWV9YCA6IHZhbHVlO1xuXG4gICAgdGhpcy5zZXQobmFtZSwgcmVzb2x2ZWRWYWx1ZSk7XG4gIH1cblxuICAvKipcbiAgICogRGVsZXRlcyBhIGhlYWRlciBmcm9tIHRoZSBgSGVhZGVyc2Agb2JqZWN0LlxuICAgKi9cbiAgZGVsZXRlKG5hbWU6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5oYXMobmFtZSkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLl9oZWFkZXJzX21hcC5kZWxldGUobmFtZSk7XG4gIH1cblxuICAvKipcbiAgICogVHJhdmVyc2VzIHRoZSBgSGVhZGVyc2Agb2JqZWN0LFxuICAgKiBjYWxsaW5nIHRoZSBnaXZlbiBjYWxsYmFjayBmb3IgZWFjaCBoZWFkZXIuXG4gICAqL1xuICBmb3JFYWNoPFRoaXNBcmcgPSB0aGlzPihcbiAgICBjYWxsYmFjazogKFxuICAgICAgdGhpczogVGhpc0FyZyxcbiAgICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgICBuYW1lOiBzdHJpbmcsXG4gICAgICBwYXJlbnQ6IHRoaXNcbiAgICApID0+IHZvaWQsXG4gICAgdGhpc0FyZz86IFRoaXNBcmdcbiAgKSB7XG4gICAgZm9yIChjb25zdCBbbmFtZSwgdmFsdWVdIG9mIHRoaXMuZW50cmllcygpKSB7XG4gICAgICBjYWxsYmFjay5jYWxsKHRoaXNBcmcsIHZhbHVlLCBuYW1lLCB0aGlzKTtcbiAgICB9XG4gIH1cbn1cbiIsICIvLyBNSVQgTGljZW5zZVxuXG4vLyBDb3B5cmlnaHQgKGMpIDIwMTcgbW9sc3NvblxuXG4vLyBQZXJtaXNzaW9uIGlzIGhlcmVieSBncmFudGVkLCBmcmVlIG9mIGNoYXJnZSwgdG8gYW55IHBlcnNvbiBvYnRhaW5pbmcgYSBjb3B5XG4vLyBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsXG4vLyBpbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzXG4vLyB0byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsXG4vLyBjb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGUgU29mdHdhcmUgaXNcbi8vIGZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6XG5cbi8vIFRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluIGFsbFxuLy8gY29waWVzIG9yIHN1YnN0YW50aWFsIHBvcnRpb25zIG9mIHRoZSBTb2Z0d2FyZS5cblxuLy8gVEhFIFNPRlRXQVJFIElTIFBST1ZJREVEIFwiQVMgSVNcIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUlxuLy8gSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG4vLyBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBTkQgTk9OSU5GUklOR0VNRU5ULiBJTiBOTyBFVkVOVCBTSEFMTCBUSEVcbi8vIEFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVJcbi8vIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG4vLyBPVVQgT0YgT1IgSU4gQ09OTkVDVElPTiBXSVRIIFRIRSBTT0ZUV0FSRSBPUiBUSEUgVVNFIE9SIE9USEVSIERFQUxJTkdTIElOIFRIRVxuLy8gU09GVFdBUkUuXG5cbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi4vZXZlbnQnO1xuXG5pbnRlcmZhY2UgQWJvcnRFdmVudCB7XG4gIHR5cGU6ICdhYm9ydCc7XG4gIHJlYXNvbj86IGFueTtcbn1cblxuZXhwb3J0IGNsYXNzIEFib3J0U2lnbmFsIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHJpdmF0ZSBfYWJvcnRlZDogYm9vbGVhbjtcbiAgcHJpdmF0ZSBfcmVhc29uOiBhbnk7XG5cbiAgcHVibGljIG9uYWJvcnQ6ICguLi5hcmdzOiB1bmtub3duW10pID0+IHZvaWQ7XG5cbiAgZ2V0IGFib3J0ZWQoKSB7XG4gICAgcmV0dXJuIHRoaXMuX2Fib3J0ZWQ7XG4gIH1cblxuICBnZXQgcmVhc29uKCkge1xuICAgIHJldHVybiB0aGlzLl9yZWFzb247XG4gIH1cblxuICBwcml2YXRlIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5fYWJvcnRlZCA9IGZhbHNlO1xuICB9XG5cbiAgZ2V0IFtTeW1ib2wudG9TdHJpbmdUYWddKCkge1xuICAgIHJldHVybiAnW29iamVjdCBBYm9ydFNpZ25hbF0nO1xuICB9XG5cbiAgZGlzcGF0Y2hFdmVudChldmVudDogQWJvcnRFdmVudCkge1xuICAgIGlmIChldmVudC50eXBlID09PSAnYWJvcnQnKSB7XG4gICAgICB0aGlzLl9hYm9ydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuX3JlYXNvbiA9IGV2ZW50LnJlYXNvbjtcbiAgICAgIGlmICh0eXBlb2YgdGhpcy5vbmFib3J0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRoaXMub25hYm9ydC5jYWxsKHRoaXMsIGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBzdXBlci5lbWl0KGV2ZW50LnR5cGUsIGV2ZW50KTtcbiAgfVxuXG4gIGFkZEV2ZW50TGlzdGVuZXIodHlwZTogc3RyaW5nLCBsaXN0ZW5lcjogKC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdm9pZCkge1xuICAgIHN1cGVyLmFkZExpc3RlbmVyKHR5cGUsIGxpc3RlbmVyKTtcbiAgfVxuXG4gIHJlbW92ZUV2ZW50TGlzdGVuZXIodHlwZTogc3RyaW5nLCBsaXN0ZW5lcjogKC4uLmFyZ3M6IHVua25vd25bXSkgPT4gdm9pZCkge1xuICAgIHN1cGVyLnJlbW92ZUxpc3RlbmVyKHR5cGUsIGxpc3RlbmVyKTtcbiAgfVxuXG4gIHN0YXRpYyBfX2NyZWF0ZSgpIHtcbiAgICByZXR1cm4gbmV3IEFib3J0U2lnbmFsKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEFib3J0Q29udHJvbGxlciB7XG4gIHByaXZhdGUgX3NpZ25hbDogQWJvcnRTaWduYWw7XG4gIGdldCBzaWduYWwoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3NpZ25hbDtcbiAgfVxuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuX3NpZ25hbCA9IEFib3J0U2lnbmFsLl9fY3JlYXRlKCk7XG4gIH1cblxuICBhYm9ydChyZWFzb24/OiBhbnkpIHtcbiAgICBsZXQgc2lnbmFsUmVhc29uID0gcmVhc29uO1xuICAgIGlmIChzaWduYWxSZWFzb24gPT09IHVuZGVmaW5lZCkge1xuICAgICAgc2lnbmFsUmVhc29uID0gbmV3IEVycm9yKCdUaGlzIG9wZXJhdGlvbiB3YXMgYWJvcnRlZCcpO1xuICAgICAgc2lnbmFsUmVhc29uLm5hbWUgPSAnQWJvcnRFcnJvcic7XG4gICAgfVxuXG4gICAgY29uc3QgZXZlbnQ6IEFib3J0RXZlbnQgPSB7XG4gICAgICB0eXBlOiAnYWJvcnQnLFxuICAgICAgcmVhc29uOiBzaWduYWxSZWFzb24sXG4gICAgfTtcblxuICAgIHRoaXMuc2lnbmFsLmRpc3BhdGNoRXZlbnQoZXZlbnQpO1xuICB9XG5cbiAgZ2V0IFtTeW1ib2wudG9TdHJpbmdUYWddKCkge1xuICAgIHJldHVybiAnW29iamVjdCBBYm9ydENvbnRyb2xsZXJdJztcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEJvZHlNaXhpbiB9IGZyb20gJy4vQm9keU1peGluJztcbmltcG9ydCB7IEhlYWRlcnMgfSBmcm9tICcuL0hlYWRlcnMnO1xuaW1wb3J0IHsgQWJvcnRDb250cm9sbGVyLCBBYm9ydFNpZ25hbCB9IGZyb20gJy4vQWJvcnRDb250cm9sbGVyJztcblxudHlwZSBSZXF1ZXN0THlueEV4dGVuc2lvbiA9IFJlY29yZDxzdHJpbmcsIGFueT47XG5cbmludGVyZmFjZSBSZXF1ZXN0SW5pdElubmVyIGV4dGVuZHMgUmVxdWVzdEluaXQge1xuICBseW54RXh0ZW5zaW9uPzogUmVxdWVzdEx5bnhFeHRlbnNpb247XG59XG5cbmV4cG9ydCBjbGFzcyBSZXF1ZXN0IGV4dGVuZHMgQm9keU1peGluIHtcbiAgcHJpdmF0ZSBfdXJsOiBzdHJpbmc7XG4gIHByaXZhdGUgX2hlYWRlcnM6IEhlYWRlcnM7XG4gIHByaXZhdGUgX21ldGhvZDogc3RyaW5nO1xuICBwcml2YXRlIF9zaWduYWw6IEFib3J0U2lnbmFsO1xuICBwcml2YXRlIF9seW54RXh0ZW5zaW9uOiBSZXF1ZXN0THlueEV4dGVuc2lvbjtcblxuICBnZXQgdXJsKCkge1xuICAgIHJldHVybiB0aGlzLl91cmw7XG4gIH1cblxuICBnZXQgaGVhZGVycygpIHtcbiAgICByZXR1cm4gdGhpcy5faGVhZGVycztcbiAgfVxuXG4gIGdldCBtZXRob2QoKSB7XG4gICAgcmV0dXJuIHRoaXMuX21ldGhvZDtcbiAgfVxuXG4gIGdldCBzaWduYWwoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3NpZ25hbDtcbiAgfVxuXG4gIGdldCBseW54RXh0ZW5zaW9uKCkge1xuICAgIHJldHVybiB0aGlzLl9seW54RXh0ZW5zaW9uO1xuICB9XG5cbiAgY29uc3RydWN0b3IoaW5wdXQ6IFJlcXVlc3RJbmZvLCBvcHRpb25zPzogUmVxdWVzdEluaXRJbm5lcikge1xuICAgIHN1cGVyKCk7XG4gICAgb3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG5cbiAgICBpZiAoaW5wdXQgaW5zdGFuY2VvZiBSZXF1ZXN0KSB7XG4gICAgICBpZiAoaW5wdXQuYm9keVVzZWQpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignQWxyZWFkeSByZWFkJyk7XG4gICAgICB9XG4gICAgICB0aGlzLl91cmwgPSBpbnB1dC51cmw7XG4gICAgICBpZiAoIW9wdGlvbnMuaGVhZGVycykge1xuICAgICAgICB0aGlzLl9oZWFkZXJzID0gbmV3IEhlYWRlcnMoaW5wdXQuaGVhZGVycyBhcyBnbG9iYWxUaGlzLkhlYWRlcnMpO1xuICAgICAgfVxuICAgICAgdGhpcy5fbWV0aG9kID0gaW5wdXQubWV0aG9kO1xuICAgICAgdGhpcy5fc2lnbmFsID0gKGlucHV0LnNpZ25hbCBhcyBhbnkpIGFzIEFib3J0U2lnbmFsO1xuICAgICAgdGhpcy5zZXRCb2R5KGlucHV0Ll9hcnJheUJ1ZmZlcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuX3VybCA9IFN0cmluZyhpbnB1dCk7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuaGVhZGVycyB8fCAhdGhpcy5oZWFkZXJzKSB7XG4gICAgICB0aGlzLl9oZWFkZXJzID0gbmV3IEhlYWRlcnMob3B0aW9ucy5oZWFkZXJzKTtcbiAgICB9XG4gICAgdGhpcy5fbWV0aG9kID0gb3B0aW9ucy5tZXRob2QgfHwgdGhpcy5tZXRob2QgfHwgJ0dFVCc7XG4gICAgdGhpcy5fbWV0aG9kID0gdGhpcy5fbWV0aG9kLnRvVXBwZXJDYXNlKCk7XG5cbiAgICBpZiAoKHRoaXMubWV0aG9kID09PSAnR0VUJyB8fCB0aGlzLm1ldGhvZCA9PT0gJ0hFQUQnKSAmJiBvcHRpb25zLmJvZHkpIHtcbiAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0JvZHkgbm90IGFsbG93ZWQgZm9yIEdFVCBvciBIRUFEIHJlcXVlc3RzJyk7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvcHRpb25zLnNpZ25hbCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIHRoaXMuX3NpZ25hbCA9IChvcHRpb25zLnNpZ25hbCBhcyBhbnkpIGFzIEFib3J0U2lnbmFsO1xuICAgIH1cbiAgICB0aGlzLl9zaWduYWwgPSB0aGlzLl9zaWduYWwgfHwgQWJvcnRTaWduYWwuX19jcmVhdGUoKTtcblxuICAgIHRoaXMuX2x5bnhFeHRlbnNpb24gPSBvcHRpb25zLmx5bnhFeHRlbnNpb24gfHwge307XG5cbiAgICBpZiAoIXRoaXMuX2hlYWRlcnMuZ2V0KCdDb250ZW50LVR5cGUnKSkge1xuICAgICAgaWYgKHR5cGVvZiBvcHRpb25zLmJvZHkgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHRoaXMuX2hlYWRlcnMuc2V0KCdDb250ZW50LVR5cGUnLCAndGV4dC9wbGFpbjtjaGFyc2V0PVVURi04Jyk7XG4gICAgICB9IGVsc2UgaWYgKFxuICAgICAgICBnbG9iYWxUaGlzLlVSTFNlYXJjaFBhcmFtcyAmJlxuICAgICAgICBvcHRpb25zLmJvZHkgaW5zdGFuY2VvZiBVUkxTZWFyY2hQYXJhbXNcbiAgICAgICkge1xuICAgICAgICB0aGlzLl9oZWFkZXJzLnNldChcbiAgICAgICAgICAnQ29udGVudC1UeXBlJyxcbiAgICAgICAgICAnYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkO2NoYXJzZXQ9VVRGLTgnXG4gICAgICAgICk7XG4gICAgICB9IGVsc2UgaWYgKG9wdGlvbnMuYm9keSBpbnN0YW5jZW9mIEFycmF5QnVmZmVyKSB7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLl9oZWFkZXJzLnNldCgnQ29udGVudC1UeXBlJywgJ3RleHQvcGxhaW47Y2hhcnNldD1VVEYtOCcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc2V0Qm9keShvcHRpb25zLmJvZHkpO1xuICB9XG5cbiAgcHVibGljIGNsb25lKCk6IFJlcXVlc3Qge1xuICAgIGNvbnN0IGNsb25lZCA9IG5ldyBSZXF1ZXN0KHRoaXMgYXMgYW55LCB7XG4gICAgICBtZXRob2Q6IHRoaXMubWV0aG9kLFxuICAgIH0pO1xuXG4gICAgY2xvbmVkLnNldEJvZHkodGhpcyk7XG4gICAgcmV0dXJuIGNsb25lZDtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IEJvZHlNaXhpbiB9IGZyb20gJy4vQm9keU1peGluJztcblxudHlwZSBSZXNwb25zZUx5bnhFeHRlbnNpb24gPSBSZWNvcmQ8c3RyaW5nLCBhbnk+O1xuXG5pbnRlcmZhY2UgUmVzcG9uc2VJbml0SW5uZXIgZXh0ZW5kcyBSZXNwb25zZUluaXQge1xuICB1cmw/OiBzdHJpbmc7XG4gIGx5bnhFeHRlbnNpb24/OiBSZXNwb25zZUx5bnhFeHRlbnNpb247XG59XG5cbmV4cG9ydCBjbGFzcyBSZXNwb25zZSBleHRlbmRzIEJvZHlNaXhpbiB7XG4gIHByaXZhdGUgX3VybDogc3RyaW5nO1xuICBwcml2YXRlIF9zdGF0dXM6IG51bWJlcjtcbiAgcHJpdmF0ZSBfc3RhdHVzVGV4dDogc3RyaW5nO1xuICBwcml2YXRlIF9vazogYm9vbGVhbjtcbiAgcHJpdmF0ZSBfaGVhZGVyczogSGVhZGVycztcbiAgcHJpdmF0ZSBfbHlueEV4dGVuc2lvbjogUmVzcG9uc2VMeW54RXh0ZW5zaW9uO1xuXG4gIGdldCB1cmwoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3VybDtcbiAgfVxuXG4gIGdldCBzdGF0dXMoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3N0YXR1cztcbiAgfVxuXG4gIGdldCBzdGF0dXNUZXh0KCkge1xuICAgIHJldHVybiB0aGlzLl9zdGF0dXNUZXh0O1xuICB9XG5cbiAgZ2V0IG9rKCkge1xuICAgIHJldHVybiB0aGlzLl9vaztcbiAgfVxuXG4gIGdldCBoZWFkZXJzKCkge1xuICAgIHJldHVybiB0aGlzLl9oZWFkZXJzO1xuICB9XG5cbiAgZ2V0IGx5bnhFeHRlbnNpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMuX2x5bnhFeHRlbnNpb247XG4gIH1cblxuICBjb25zdHJ1Y3RvcihcbiAgICBib2R5SW5pdD86IEJvZHlJbml0LFxuICAgIG9wdGlvbnM/OiBSZXNwb25zZUluaXRJbm5lcixcbiAgICBlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nPzogYm9vbGVhblxuICApIHtcbiAgICBzdXBlcigpO1xuICAgIG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXG4gICAgdGhpcy5fc3RhdHVzID0gb3B0aW9ucy5zdGF0dXMgPT09IHVuZGVmaW5lZCA/IDIwMCA6IG9wdGlvbnMuc3RhdHVzO1xuICAgIGlmICh0aGlzLl9zdGF0dXMgPCAyMDAgfHwgdGhpcy5fc3RhdHVzID4gNTk5KSB7XG4gICAgICB0aHJvdyBuZXcgUmFuZ2VFcnJvcihcbiAgICAgICAgXCJGYWlsZWQgdG8gY29uc3RydWN0ICdSZXNwb25zZSc6IFRoZSBzdGF0dXMgcHJvdmlkZWQgKDApIGlzIG91dHNpZGUgdGhlIHJhbmdlIFsyMDAsIDU5OV0uXCJcbiAgICAgICk7XG4gICAgfVxuICAgIHRoaXMuX29rID0gdGhpcy5fc3RhdHVzID49IDIwMCAmJiB0aGlzLl9zdGF0dXMgPCAzMDA7XG4gICAgdGhpcy5fc3RhdHVzVGV4dCA9XG4gICAgICBvcHRpb25zLnN0YXR1c1RleHQgPT09IHVuZGVmaW5lZCA/ICcnIDogJycgKyBvcHRpb25zLnN0YXR1c1RleHQ7XG4gICAgdGhpcy5faGVhZGVycyA9IG5ldyBIZWFkZXJzKG9wdGlvbnMuaGVhZGVycyk7XG4gICAgdGhpcy5fdXJsID0gb3B0aW9ucy51cmwgfHwgJyc7XG4gICAgdGhpcy5fbHlueEV4dGVuc2lvbiA9IG9wdGlvbnMubHlueEV4dGVuc2lvbiB8fCB7fTtcbiAgICB0aGlzLnNldEJvZHkoYm9keUluaXQsIGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcpO1xuICB9XG5cbiAgcHVibGljIGNsb25lKCk6IFJlc3BvbnNlIHtcbiAgICBjb25zdCBjbG9uZWQgPSBuZXcgUmVzcG9uc2UobnVsbCwge1xuICAgICAgc3RhdHVzOiB0aGlzLl9zdGF0dXMsXG4gICAgICBzdGF0dXNUZXh0OiB0aGlzLl9zdGF0dXNUZXh0LFxuICAgICAgaGVhZGVyczogbmV3IEhlYWRlcnModGhpcy5faGVhZGVycyksXG4gICAgICB1cmw6IHRoaXMuX3VybCxcbiAgICB9KTtcblxuICAgIGNsb25lZC5zZXRCb2R5KHRoaXMpO1xuXG4gICAgcmV0dXJuIGNsb25lZDtcbiAgfVxufVxuIiwgIi8qKlxuICogQ29weXJpZ2h0IChjKSBNZXRhIFBsYXRmb3JtcywgSW5jLiBhbmQgYWZmaWxpYXRlcy5cbiAqXG4gKiBUaGlzIHNvdXJjZSBjb2RlIGlzIGxpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZSBmb3VuZCBpbiB0aGVcbiAqIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cbiAqXG4gKi9cblxuZnVuY3Rpb24gdmFsaWRhdGVCYXNlVXJsKHVybCkge1xuICAgIC8vIGZyb20gdGhpcyBNSVQtbGljZW5zZWQgZ2lzdDogaHR0cHM6Ly9naXN0LmdpdGh1Yi5jb20vZHBlcmluaS83MjkyOTRcbiAgICByZXR1cm4gL14oPzooPzooPzpodHRwcz98ZnRwKTopP1xcL1xcLykoPzooPzpbMS05XVxcZD98MVxcZFxcZHwyWzAxXVxcZHwyMlswLTNdKSg/OlxcLig/OjE/XFxkezEsMn18MlswLTRdXFxkfDI1WzAtNV0pKXsyfSg/OlxcLig/OlsxLTldXFxkP3wxXFxkXFxkfDJbMC00XVxcZHwyNVswLTRdKSl8KD86KD86W2EtejAtOVxcdTAwYTEtXFx1ZmZmZl1bYS16MC05XFx1MDBhMS1cXHVmZmZmXy1dezAsNjJ9KT9bYS16MC05XFx1MDBhMS1cXHVmZmZmXVxcLikqKD86W2EtelxcdTAwYTEtXFx1ZmZmZl17Mix9XFwuPykpKD86OlxcZHsyLDV9KT8oPzpbLz8jXVxcUyopPyQvLnRlc3QoXG4gICAgICB1cmwsXG4gICAgKTtcbiAgfVxuICBcbmV4cG9ydCBjbGFzcyBVUkwge1xuICAgIF91cmw7XG4gICAgX3NlYXJjaFBhcmFtc0luc3RhbmNlID0gbnVsbDtcbiAgXG4gICAgY29uc3RydWN0b3IodXJsLCBiYXNlKSB7XG4gICAgICBsZXQgYmFzZVVybCA9IG51bGw7XG4gICAgICBpZiAoIWJhc2UgfHwgdmFsaWRhdGVCYXNlVXJsKHVybCkpIHtcbiAgICAgICAgdGhpcy5fdXJsID0gdXJsO1xuICAgICAgICBpZiAoIXRoaXMuX3VybC5lbmRzV2l0aCgnLycpKSB7XG4gICAgICAgICAgdGhpcy5fdXJsICs9ICcvJztcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKHR5cGVvZiBiYXNlID09PSAnc3RyaW5nJykge1xuICAgICAgICAgIGJhc2VVcmwgPSBiYXNlO1xuICAgICAgICAgIGlmICghdmFsaWRhdGVCYXNlVXJsKGJhc2VVcmwpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGBJbnZhbGlkIGJhc2UgVVJMOiAke2Jhc2VVcmx9YCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGJhc2VVcmwgPSBiYXNlLnRvU3RyaW5nKCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJhc2VVcmwuZW5kc1dpdGgoJy8nKSkge1xuICAgICAgICAgIGJhc2VVcmwgPSBiYXNlVXJsLnNsaWNlKDAsIGJhc2VVcmwubGVuZ3RoIC0gMSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF1cmwuc3RhcnRzV2l0aCgnLycpKSB7XG4gICAgICAgICAgdXJsID0gYC8ke3VybH1gO1xuICAgICAgICB9XG4gICAgICAgIGlmIChiYXNlVXJsLmVuZHNXaXRoKHVybCkpIHtcbiAgICAgICAgICB1cmwgPSAnJztcbiAgICAgICAgfVxuICAgICAgICB0aGlzLl91cmwgPSBgJHtiYXNlVXJsfSR7dXJsfWA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZ2V0IGhyZWYoKSB7XG4gICAgICByZXR1cm4gdGhpcy50b1N0cmluZygpO1xuICAgIH1cbiAgXG4gICAgZ2V0IHNlYXJjaFBhcmFtcygpIHtcbiAgICAgIGlmICh0aGlzLl9zZWFyY2hQYXJhbXNJbnN0YW5jZSA9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuX3NlYXJjaFBhcmFtc0luc3RhbmNlID0gbmV3IFVSTFNlYXJjaFBhcmFtcygpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHRoaXMuX3NlYXJjaFBhcmFtc0luc3RhbmNlO1xuICAgIH1cbiAgXG4gICAgdG9KU09OKCkge1xuICAgICAgcmV0dXJuIHRoaXMudG9TdHJpbmcoKTtcbiAgICB9XG4gIFxuICAgIHRvU3RyaW5nKCkge1xuICAgICAgaWYgKHRoaXMuX3NlYXJjaFBhcmFtc0luc3RhbmNlID09PSBudWxsKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl91cmw7XG4gICAgICB9XG4gIFxuICAgICAgY29uc3QgaW5zdGFuY2VTdHJpbmcgPSB0aGlzLl9zZWFyY2hQYXJhbXNJbnN0YW5jZS50b1N0cmluZygpO1xuICAgICAgY29uc3Qgc2VwYXJhdG9yID0gdGhpcy5fdXJsLmluZGV4T2YoJz8nKSA+IC0xID8gJyYnIDogJz8nO1xuICAgICAgcmV0dXJuIHRoaXMuX3VybCArIHNlcGFyYXRvciArIGluc3RhbmNlU3RyaW5nO1xuICAgIH1cbiAgfVxuICAiLCAiLy8gTUlUIExpY2Vuc2VcblxuLy8gQ29weXJpZ2h0IChjKSAyMDE2IEplcnJ5IEJlbmR5XG5cbi8vIFBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZyBhIGNvcHlcbi8vIG9mIHRoaXMgc29mdHdhcmUgYW5kIGFzc29jaWF0ZWQgZG9jdW1lbnRhdGlvbiBmaWxlcyAodGhlIFwiU29mdHdhcmVcIiksIHRvIGRlYWxcbi8vIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0IHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHNcbi8vIHRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGxcbi8vIGNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0byBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpc1xuLy8gZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczpcblxuLy8gVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUgaW5jbHVkZWQgaW4gYWxsXG4vLyBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLlxuXG4vLyBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiLCBXSVRIT1VUIFdBUlJBTlRZIE9GIEFOWSBLSU5ELCBFWFBSRVNTIE9SXG4vLyBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSxcbi8vIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuLy8gQVVUSE9SUyBPUiBDT1BZUklHSFQgSE9MREVSUyBCRSBMSUFCTEUgRk9SIEFOWSBDTEFJTSwgREFNQUdFUyBPUiBPVEhFUlxuLy8gTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSxcbi8vIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU4gVEhFXG4vLyBTT0ZUV0FSRS5cblxuLyoqIVxuICogdXJsLXNlYXJjaC1wYXJhbXMtcG9seWZpbGxcbiAqXG4gKiBAYXV0aG9yIEplcnJ5IEJlbmR5IChodHRwczovL2dpdGh1Yi5jb20vamVycnliZW5keSlcbiAqIEBsaWNlbmNlIE1JVFxuICovXG5cbmV4cG9ydCBmdW5jdGlvbiBVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbChzZWxmKSB7XG4gICAgJ3VzZSBzdHJpY3QnO1xuICAgIGNvbnN0IF9fVVJMU2VhcmNoUGFyYW1zX18gPSBcIl9fVVJMU2VhcmNoUGFyYW1zX19cIjtcbi8qKlxuICogTWFrZSBhIFVSTFNlYXJjaFBhcmFtcyBpbnN0YW5jZVxuICpcbiAqIEBwYXJhbSB7b2JqZWN0fHN0cmluZ3xVUkxTZWFyY2hQYXJhbXN9IHNlYXJjaFxuICogQGNvbnN0cnVjdG9yXG4gKi9cbmZ1bmN0aW9uIFVSTFNlYXJjaFBhcmFtc1BvbHlmaWxsKHNlYXJjaCkge1xuICAgIHNlYXJjaCA9IHNlYXJjaCB8fCBcIlwiO1xuXG4gICAgLy8gc3VwcG9ydCBjb25zdHJ1Y3Qgb2JqZWN0IHdpdGggYW5vdGhlciBVUkxTZWFyY2hQYXJhbXMgaW5zdGFuY2VcbiAgICBpZiAoc2VhcmNoIGluc3RhbmNlb2YgVVJMU2VhcmNoUGFyYW1zKSB7XG4gICAgICAgIHNlYXJjaCA9IHNlYXJjaC50b1N0cmluZygpO1xuICAgIH1cbiAgICB0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXSA9IHBhcnNlVG9EaWN0KHNlYXJjaCk7XG59XG5cbmNvbnN0IHByb3RvdHlwZSA9IFVSTFNlYXJjaFBhcmFtc1BvbHlmaWxsLnByb3RvdHlwZTtcblxuLyoqXG4gKiBBcHBlbmRzIGEgc3BlY2lmaWVkIGtleS92YWx1ZSBwYWlyIGFzIGEgbmV3IHNlYXJjaCBwYXJhbWV0ZXIuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IG5hbWVcbiAqIEBwYXJhbSB7c3RyaW5nfSB2YWx1ZVxuICovXG5wcm90b3R5cGUuYXBwZW5kID0gZnVuY3Rpb24obmFtZSwgdmFsdWUpIHtcbiAgICBhcHBlbmRUbyh0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXSwgbmFtZSwgdmFsdWUpO1xufTtcblxuLyoqXG4gKiBEZWxldGVzIHRoZSBnaXZlbiBzZWFyY2ggcGFyYW1ldGVyLCBhbmQgaXRzIGFzc29jaWF0ZWQgdmFsdWUsXG4gKiBmcm9tIHRoZSBsaXN0IG9mIGFsbCBzZWFyY2ggcGFyYW1ldGVycy5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZVxuICovXG5wcm90b3R5cGVbJ2RlbGV0ZSddID0gZnVuY3Rpb24obmFtZSkge1xuICAgIGRlbGV0ZSB0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXSBbbmFtZV07XG59O1xuXG4vKipcbiAqIFJldHVybnMgdGhlIGZpcnN0IHZhbHVlIGFzc29jaWF0ZWQgdG8gdGhlIGdpdmVuIHNlYXJjaCBwYXJhbWV0ZXIuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IG5hbWVcbiAqIEByZXR1cm5zIHtzdHJpbmd8bnVsbH1cbiAqL1xucHJvdG90eXBlLmdldCA9IGZ1bmN0aW9uKG5hbWUpIHtcbiAgICB2YXIgZGljdCA9IHRoaXMgW19fVVJMU2VhcmNoUGFyYW1zX19dO1xuICAgIHJldHVybiB0aGlzLmhhcyhuYW1lKSA/IGRpY3RbbmFtZV1bMF0gOiBudWxsO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIGFsbCB0aGUgdmFsdWVzIGFzc29jaWF0aW9uIHdpdGggYSBnaXZlbiBzZWFyY2ggcGFyYW1ldGVyLlxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKi9cbnByb3RvdHlwZS5nZXRBbGwgPSBmdW5jdGlvbihuYW1lKSB7XG4gICAgdmFyIGRpY3QgPSB0aGlzIFtfX1VSTFNlYXJjaFBhcmFtc19fXTtcbiAgICByZXR1cm4gdGhpcy5oYXMobmFtZSkgPyBkaWN0IFtuYW1lXS5zbGljZSgwKSA6IFtdO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIGEgQm9vbGVhbiBpbmRpY2F0aW5nIGlmIHN1Y2ggYSBzZWFyY2ggcGFyYW1ldGVyIGV4aXN0cy5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZVxuICogQHJldHVybnMge2Jvb2xlYW59XG4gKi9cbnByb3RvdHlwZS5oYXMgPSBmdW5jdGlvbihuYW1lKSB7XG4gICAgcmV0dXJuIGhhc093blByb3BlcnR5KHRoaXMgW19fVVJMU2VhcmNoUGFyYW1zX19dLCBuYW1lKTtcbn07XG5cbi8qKlxuICogU2V0cyB0aGUgdmFsdWUgYXNzb2NpYXRlZCB0byBhIGdpdmVuIHNlYXJjaCBwYXJhbWV0ZXIgdG9cbiAqIHRoZSBnaXZlbiB2YWx1ZS4gSWYgdGhlcmUgd2VyZSBzZXZlcmFsIHZhbHVlcywgZGVsZXRlIHRoZVxuICogb3RoZXJzLlxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcGFyYW0ge3N0cmluZ30gdmFsdWVcbiAqL1xucHJvdG90eXBlLnNldCA9IGZ1bmN0aW9uIHNldChuYW1lLCB2YWx1ZSkge1xuICAgIHRoaXMgW19fVVJMU2VhcmNoUGFyYW1zX19dW25hbWVdID0gWycnICsgdmFsdWVdO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIGEgc3RyaW5nIGNvbnRhaW5pbmcgYSBxdWVyeSBzdHJpbmcgc3VpdGFibGUgZm9yIHVzZSBpbiBhIFVSTC5cbiAqXG4gKiBAcmV0dXJucyB7c3RyaW5nfVxuICovXG5wcm90b3R5cGUudG9TdHJpbmcgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgZGljdCA9IHRoaXNbX19VUkxTZWFyY2hQYXJhbXNfX10sIHF1ZXJ5ID0gW10sIGksIGtleSwgbmFtZSwgdmFsdWU7XG4gICAgZm9yIChrZXkgaW4gZGljdCkge1xuICAgICAgICBuYW1lID0gZW5jb2RlKGtleSk7XG4gICAgICAgIGZvciAoaSA9IDAsIHZhbHVlID0gZGljdFtrZXldOyBpIDwgdmFsdWUubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHF1ZXJ5LnB1c2gobmFtZSArICc9JyArIGVuY29kZSh2YWx1ZVtpXSkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBxdWVyeS5qb2luKCcmJyk7XG59O1xuXG5wcm90b3R5cGUucG9seWZpbGwgPSB0cnVlO1xucHJvdG90eXBlW1N5bWJvbC50b1N0cmluZ1RhZ10gPSAnVVJMU2VhcmNoUGFyYW1zJztcblxuLyoqXG4gKlxuICogQHBhcmFtIHtmdW5jdGlvbn0gY2FsbGJhY2tcbiAqIEBwYXJhbSB7b2JqZWN0fSB0aGlzQXJnXG4gKi9cbnByb3RvdHlwZS5mb3JFYWNoID0gZnVuY3Rpb24oY2FsbGJhY2ssIHRoaXNBcmcpIHtcbiAgICB2YXIgZGljdCA9IHBhcnNlVG9EaWN0KHRoaXMudG9TdHJpbmcoKSk7XG4gICAgT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMoZGljdCkuZm9yRWFjaChmdW5jdGlvbihuYW1lKSB7XG4gICAgICAgIGRpY3RbbmFtZV0uZm9yRWFjaChmdW5jdGlvbih2YWx1ZSkge1xuICAgICAgICAgICAgY2FsbGJhY2suY2FsbCh0aGlzQXJnLCB2YWx1ZSwgbmFtZSwgdGhpcyk7XG4gICAgICAgIH0sIHRoaXMpO1xuICAgIH0sIHRoaXMpO1xufTtcblxuLyoqXG4gKiBTb3J0IGFsbCBuYW1lLXZhbHVlIHBhaXJzXG4gKi9cbnByb3RvdHlwZS5zb3J0ID0gZnVuY3Rpb24oKSB7XG4gICAgdmFyIGRpY3QgPSBwYXJzZVRvRGljdCh0aGlzLnRvU3RyaW5nKCkpLCBrZXlzID0gW10sIGssIGksIGo7XG4gICAgZm9yIChrIGluIGRpY3QpIHtcbiAgICAgICAga2V5cy5wdXNoKGspO1xuICAgIH1cbiAgICBrZXlzLnNvcnQoKTtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHRoaXNbJ2RlbGV0ZSddKGtleXNbaV0pO1xuICAgIH1cbiAgICBmb3IgKGkgPSAwOyBpIDwga2V5cy5sZW5ndGg7IGkrKykge1xuICAgICAgICB2YXIga2V5ID0ga2V5c1tpXSwgdmFsdWVzID0gZGljdFtrZXldO1xuICAgICAgICBmb3IgKGogPSAwOyBqIDwgdmFsdWVzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICB0aGlzLmFwcGVuZChrZXksIHZhbHVlc1tqXSk7XG4gICAgICAgIH1cbiAgICB9XG59O1xuXG4vKipcbiAqIFJldHVybnMgYW4gaXRlcmF0b3IgYWxsb3dpbmcgdG8gZ28gdGhyb3VnaCBhbGwga2V5cyBvZlxuICogdGhlIGtleS92YWx1ZSBwYWlycyBjb250YWluZWQgaW4gdGhpcyBvYmplY3QuXG4gKlxuICogQHJldHVybnMge2Z1bmN0aW9ufVxuICovXG5wcm90b3R5cGUua2V5cyA9IGZ1bmN0aW9uKCkge1xuICAgIHZhciBpdGVtcyA9IFtdO1xuICAgIHRoaXMuZm9yRWFjaChmdW5jdGlvbihpdGVtLCBuYW1lKSB7XG4gICAgICAgIGl0ZW1zLnB1c2gobmFtZSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1ha2VJdGVyYXRvcihpdGVtcyk7XG59O1xuXG4vKipcbiAqIFJldHVybnMgYW4gaXRlcmF0b3IgYWxsb3dpbmcgdG8gZ28gdGhyb3VnaCBhbGwgdmFsdWVzIG9mXG4gKiB0aGUga2V5L3ZhbHVlIHBhaXJzIGNvbnRhaW5lZCBpbiB0aGlzIG9iamVjdC5cbiAqXG4gKiBAcmV0dXJucyB7ZnVuY3Rpb259XG4gKi9cbnByb3RvdHlwZS52YWx1ZXMgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgaXRlbXMgPSBbXTtcbiAgICB0aGlzLmZvckVhY2goZnVuY3Rpb24oaXRlbSkge1xuICAgICAgICBpdGVtcy5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuICAgIHJldHVybiBtYWtlSXRlcmF0b3IoaXRlbXMpO1xufTtcblxuLyoqXG4gKiBSZXR1cm5zIGFuIGl0ZXJhdG9yIGFsbG93aW5nIHRvIGdvIHRocm91Z2ggYWxsIGtleS92YWx1ZVxuICogcGFpcnMgY29udGFpbmVkIGluIHRoaXMgb2JqZWN0LlxuICpcbiAqIEByZXR1cm5zIHtmdW5jdGlvbn1cbiAqL1xucHJvdG90eXBlLmVudHJpZXMgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgaXRlbXMgPSBbXTtcbiAgICB0aGlzLmZvckVhY2goZnVuY3Rpb24oaXRlbSwgbmFtZSkge1xuICAgICAgICBpdGVtcy5wdXNoKFtuYW1lLCBpdGVtXSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIG1ha2VJdGVyYXRvcihpdGVtcyk7XG59O1xuXG5wcm90b3R5cGVbU3ltYm9sLml0ZXJhdG9yXSA9IHByb3RvdHlwZS5lbnRyaWVzO1xuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG90eXBlLCAnc2l6ZScsIHtcbiAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIGRpY3QgPSBwYXJzZVRvRGljdCh0aGlzLnRvU3RyaW5nKCkpXG4gICAgICAgIGlmIChwcm90b3R5cGUgPT09IHRoaXMpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0lsbGVnYWwgaW52b2NhdGlvbiBhdCBVUkxTZWFyY2hQYXJhbXMuaW52b2tlR2V0dGVyJylcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gT2JqZWN0LmtleXMoZGljdCkucmVkdWNlKGZ1bmN0aW9uIChwcmV2LCBjdXIpIHtcbiAgICAgICAgICAgIHJldHVybiBwcmV2ICsgZGljdFtjdXJdLmxlbmd0aDtcbiAgICAgICAgfSwgMCk7XG4gICAgfVxufSk7XG5cbmZ1bmN0aW9uIGVuY29kZShzdHIpIHtcbiAgICB2YXIgcmVwbGFjZSA9IHtcbiAgICAgICAgJyEnOiAnJTIxJyxcbiAgICAgICAgXCInXCI6ICclMjcnLFxuICAgICAgICAnKCc6ICclMjgnLFxuICAgICAgICAnKSc6ICclMjknLFxuICAgICAgICAnfic6ICclN0UnLFxuICAgICAgICAnJTIwJzogJysnLFxuICAgICAgICAnJTAwJzogJ1xceDAwJ1xuICAgIH07XG4gICAgcmV0dXJuIGVuY29kZVVSSUNvbXBvbmVudChzdHIpLnJlcGxhY2UoL1shJ1xcKFxcKX5dfCUyMHwlMDAvZywgZnVuY3Rpb24obWF0Y2gpIHtcbiAgICAgICAgcmV0dXJuIHJlcGxhY2VbbWF0Y2hdO1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBkZWNvZGUoc3RyKSB7XG4gICAgcmV0dXJuIHN0clxuICAgICAgICAucmVwbGFjZSgvWyArXS9nLCAnJTIwJylcbiAgICAgICAgLnJlcGxhY2UoLyglW2EtZjAtOV17Mn0pKy9pZywgZnVuY3Rpb24obWF0Y2gpIHtcbiAgICAgICAgICAgIHJldHVybiBkZWNvZGVVUklDb21wb25lbnQobWF0Y2gpO1xuICAgICAgICB9KTtcbn1cblxuZnVuY3Rpb24gbWFrZUl0ZXJhdG9yKGFycikge1xuICAgIHZhciBpdGVyYXRvciA9IHtcbiAgICAgICAgbmV4dDogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICB2YXIgdmFsdWUgPSBhcnIuc2hpZnQoKTtcbiAgICAgICAgICAgIHJldHVybiB7ZG9uZTogdmFsdWUgPT09IHVuZGVmaW5lZCwgdmFsdWU6IHZhbHVlfTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBpdGVyYXRvcltTeW1ib2wuaXRlcmF0b3JdID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHJldHVybiBpdGVyYXRvcjtcbiAgICB9O1xuXG4gICAgcmV0dXJuIGl0ZXJhdG9yO1xufVxuXG5mdW5jdGlvbiBwYXJzZVRvRGljdChzZWFyY2gpIHtcbiAgICB2YXIgZGljdCA9IHt9O1xuXG4gICAgaWYgKHR5cGVvZiBzZWFyY2ggPT09IFwib2JqZWN0XCIpIHtcbiAgICAgICAgLy8gaWYgYHNlYXJjaGAgaXMgYW4gYXJyYXksIHRyZWF0IGl0IGFzIGEgc2VxdWVuY2VcbiAgICAgICAgaWYgKGlzQXJyYXkoc2VhcmNoKSkge1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzZWFyY2gubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICB2YXIgaXRlbSA9IHNlYXJjaFtpXTtcbiAgICAgICAgICAgICAgICBpZiAoaXNBcnJheShpdGVtKSAmJiBpdGVtLmxlbmd0aCA9PT0gMikge1xuICAgICAgICAgICAgICAgICAgICBhcHBlbmRUbyhkaWN0LCBpdGVtWzBdLCBpdGVtWzFdKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRmFpbGVkIHRvIGNvbnN0cnVjdCAnVVJMU2VhcmNoUGFyYW1zJzogU2VxdWVuY2UgaW5pdGlhbGl6ZXIgbXVzdCBvbmx5IGNvbnRhaW4gcGFpciBlbGVtZW50c1wiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGZvciAodmFyIGtleSBpbiBzZWFyY2gpIHtcbiAgICAgICAgICAgICAgICBpZiAoc2VhcmNoLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgICAgICAgICAgYXBwZW5kVG8oZGljdCwga2V5LCBzZWFyY2hba2V5XSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9IGVsc2Uge1xuICAgICAgICAvLyByZW1vdmUgZmlyc3QgJz8nXG4gICAgICAgIGlmIChzZWFyY2guaW5kZXhPZihcIj9cIikgPT09IDApIHtcbiAgICAgICAgICAgIHNlYXJjaCA9IHNlYXJjaC5zbGljZSgxKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBwYWlycyA9IHNlYXJjaC5zcGxpdChcIiZcIik7XG4gICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgcGFpcnMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIHZhciB2YWx1ZSA9IHBhaXJzIFtqXSxcbiAgICAgICAgICAgICAgICBpbmRleCA9IHZhbHVlLmluZGV4T2YoJz0nKTtcblxuICAgICAgICAgICAgaWYgKC0xIDwgaW5kZXgpIHtcbiAgICAgICAgICAgICAgICBhcHBlbmRUbyhkaWN0LCBkZWNvZGUodmFsdWUuc2xpY2UoMCwgaW5kZXgpKSwgZGVjb2RlKHZhbHVlLnNsaWNlKGluZGV4ICsgMSkpKTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAodmFsdWUpIHtcbiAgICAgICAgICAgICAgICAgICAgYXBwZW5kVG8oZGljdCwgZGVjb2RlKHZhbHVlKSwgJycpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBkaWN0O1xufVxuXG5mdW5jdGlvbiBhcHBlbmRUbyhkaWN0LCBuYW1lLCB2YWx1ZSkge1xuICAgIHZhciB2YWwgPSB0eXBlb2YgdmFsdWUgPT09ICdzdHJpbmcnID8gdmFsdWUgOiAoXG4gICAgICAgIHZhbHVlICE9PSBudWxsICYmIHZhbHVlICE9PSB1bmRlZmluZWQgJiYgdHlwZW9mIHZhbHVlLnRvU3RyaW5nID09PSAnZnVuY3Rpb24nID8gdmFsdWUudG9TdHJpbmcoKSA6IEpTT04uc3RyaW5naWZ5KHZhbHVlKVxuICAgICk7XG5cbiAgICAvLyAjNDcgUHJldmVudCB1c2luZyBgaGFzT3duUHJvcGVydHlgIGFzIGEgcHJvcGVydHkgbmFtZVxuICAgIGlmIChoYXNPd25Qcm9wZXJ0eShkaWN0LCBuYW1lKSkge1xuICAgICAgICBkaWN0W25hbWVdLnB1c2godmFsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICBkaWN0W25hbWVdID0gW3ZhbF07XG4gICAgfVxufVxuXG5mdW5jdGlvbiBpc0FycmF5KHZhbCkge1xuICAgIHJldHVybiAhIXZhbCAmJiAnW29iamVjdCBBcnJheV0nID09PSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwodmFsKTtcbn1cblxuZnVuY3Rpb24gaGFzT3duUHJvcGVydHkob2JqLCBwcm9wKSB7XG4gICAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApO1xufVxuXG5zZWxmLlVSTFNlYXJjaFBhcmFtcyA9IHNlbGYuVVJMU2VhcmNoUGFyYW1zID8/IFVSTFNlYXJjaFBhcmFtc1BvbHlmaWxsO1xuXG59IiwgImltcG9ydCB7IEx5bnggfSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQgeyBCYXNlRXZlbnRPcmlnLCBUYXJnZXQgfSBmcm9tICcuLi8uLi8uLi8uLi90eXBlcy90eXBlcy9jb21tb24vZXZlbnRzJztcblxudHlwZSBFdmVudFNvdXJjZUV2ZW50ID0ge1xuICBkYXRhOiBzdHJpbmc7XG4gIGV2ZW50Pzogc3RyaW5nO1xuICBpZD86IHN0cmluZztcbiAgW2tleTogc3RyaW5nXTogYW55O1xufTtcbnR5cGUgRXZlbnQgPSBCYXNlRXZlbnRPcmlnPGFueT47XG5cbmludGVyZmFjZSBGZXRjaEV2ZW50U291cmNlT3B0aW9ucyBleHRlbmRzIFJlcXVlc3RJbml0IHt9XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVFdmVudFNvdXJjZShmZXRjaDogTHlueFsnZmV0Y2gnXSk6IGFueSB7XG4gIHJldHVybiBjbGFzcyBFdmVudFNvdXJjZSB7XG4gICAgcHJpdmF0ZSB1cmw6IHN0cmluZztcbiAgICBwcml2YXRlIG9wdGlvbnM6IEZldGNoRXZlbnRTb3VyY2VPcHRpb25zO1xuICAgIHByaXZhdGUgbGlzdGVuZXJzOiBSZWNvcmQ8c3RyaW5nLCBFdmVudExpc3RlbmVyW10+ID0ge307XG4gICAgcHJpdmF0ZSBfY2xvc2VkOiBib29sZWFuO1xuICAgIG9ubWVzc2FnZTogKGV2ZW50OiBFdmVudFNvdXJjZUV2ZW50KSA9PiB2b2lkO1xuICAgIG9uZXJyb3I6IChldmVudDogRXZlbnQpID0+IHZvaWQ7XG4gICAgb25vcGVuOiAoZXZlbnQ6IEV2ZW50KSA9PiB2b2lkO1xuXG4gICAgY29uc3RydWN0b3IodXJsOiBzdHJpbmcsIG9wdGlvbnM6IEZldGNoRXZlbnRTb3VyY2VPcHRpb25zID0ge30pIHtcbiAgICAgIHRoaXMudXJsID0gdXJsO1xuICAgICAgdGhpcy5vcHRpb25zID0gb3B0aW9ucztcbiAgICAgIHRoaXMuX2Nsb3NlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5fY29ubmVjdCgpO1xuICAgIH1cblxuICAgIHB1YmxpYyBjbG9zZSgpOiB2b2lkIHtcbiAgICAgIHRoaXMuX2Nsb3NlZCA9IHRydWU7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfZGlzcGF0Y2hFdmVudCh0eXBlOiBzdHJpbmcsIGV2ZW50OiBFdmVudFNvdXJjZUV2ZW50KTogdm9pZCB7XG4gICAgICBjb25zdCBldmVudFRvRGlzcGF0Y2g6IEV2ZW50ID0ge1xuICAgICAgICB0eXBlOiB0eXBlLFxuICAgICAgICBkZXRhaWw6IGV2ZW50LFxuICAgICAgICB0aW1lc3RhbXA6IERhdGUubm93KCksXG4gICAgICAgIHRhcmdldDoge30gYXMgVGFyZ2V0LFxuICAgICAgICBjdXJyZW50VGFyZ2V0OiB7fSBhcyBUYXJnZXQsXG4gICAgICAgIHByZXZlbnREZWZhdWx0OiAoKSA9PiB7fSxcbiAgICAgICAgc3RvcFByb3BhZ2F0aW9uOiAoKSA9PiB7fSxcbiAgICAgIH07XG5cbiAgICAgIGlmICh0eXBlID09PSAnbWVzc2FnZScgJiYgdGhpcy5vbm1lc3NhZ2UpIHtcbiAgICAgICAgdGhpcy5vbm1lc3NhZ2UoZXZlbnQpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlID09PSAnZXJyb3InICYmIHRoaXMub25lcnJvcikge1xuICAgICAgICB0aGlzLm9uZXJyb3IoZXZlbnRUb0Rpc3BhdGNoKTtcbiAgICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ29wZW4nICYmIHRoaXMub25vcGVuKSB7XG4gICAgICAgIHRoaXMub25vcGVuKGV2ZW50VG9EaXNwYXRjaCk7XG4gICAgICB9XG4gICAgICBjb25zdCBsaXN0ZW5lcnMgPSB0aGlzLmxpc3RlbmVyc1t0eXBlXSB8fCBbXTtcbiAgICAgIGxpc3RlbmVycy5mb3JFYWNoKChsaXN0ZW5lcikgPT4gbGlzdGVuZXIoZXZlbnQgYXMgYW55KSk7XG4gICAgfVxuXG4gICAgcHVibGljIGFkZEV2ZW50TGlzdGVuZXIodHlwZTogc3RyaW5nLCBsaXN0ZW5lcjogRXZlbnRMaXN0ZW5lcik6IHZvaWQge1xuICAgICAgdGhpcy5saXN0ZW5lcnNbdHlwZV0gPSB0aGlzLmxpc3RlbmVyc1t0eXBlXSB8fCBbXTtcbiAgICAgIHRoaXMubGlzdGVuZXJzW3R5cGVdLnB1c2gobGlzdGVuZXIpO1xuICAgIH1cblxuICAgIHB1YmxpYyByZW1vdmVFdmVudExpc3RlbmVyKHR5cGU6IHN0cmluZywgbGlzdGVuZXI6IEV2ZW50TGlzdGVuZXIpOiB2b2lkIHtcbiAgICAgIHRoaXMubGlzdGVuZXJzW3R5cGVdID0gdGhpcy5saXN0ZW5lcnNbdHlwZV0gfHwgW107XG4gICAgICB0aGlzLmxpc3RlbmVyc1t0eXBlXSA9IHRoaXMubGlzdGVuZXJzW3R5cGVdLmZpbHRlcigobCkgPT4gbCAhPT0gbGlzdGVuZXIpO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgX2Nvbm5lY3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHRoaXMudXJsLCB7XG4gICAgICAgICAgLi4udGhpcy5vcHRpb25zLFxuICAgICAgICAgIGx5bnhFeHRlbnNpb246IHtcbiAgICAgICAgICAgIHVzZVN0cmVhbWluZzogdHJ1ZSxcbiAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5fZGlzcGF0Y2hFdmVudCgnb3BlbicsIHsgZGF0YTogJycgfSk7XG4gICAgICAgIGNvbnN0IHJlYWRlciA9IHJlc3BvbnNlLmJvZHkuZ2V0UmVhZGVyKCk7XG4gICAgICAgIHdoaWxlICh0cnVlKSB7XG4gICAgICAgICAgY29uc3QgeyBkb25lLCB2YWx1ZSB9ID0gYXdhaXQgcmVhZGVyLnJlYWQoKTtcbiAgICAgICAgICBpZiAoZG9uZSkgYnJlYWs7XG4gICAgICAgICAgY29uc3QgcmF3RXZlbnQgPSBnbG9iYWxUaGlzLlRleHRDb2RlY0hlbHBlci5kZWNvZGUodmFsdWUpO1xuICAgICAgICAgIGNvbnN0IGV2ZW50ID0gdGhpcy5fcGFyc2VFdmVudChyYXdFdmVudCk7XG4gICAgICAgICAgaWYgKGV2ZW50KSB7XG4gICAgICAgICAgICB0aGlzLl9kaXNwYXRjaEV2ZW50KGV2ZW50LmV2ZW50IHx8ICdtZXNzYWdlJywgZXZlbnQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICAgICAgdGhpcy5fZGlzcGF0Y2hFdmVudCgnZXJyb3InLCB7IGRhdGE6ICcnLCBlcnJvcjogZXJyIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgX3BhcnNlRXZlbnQocmF3OiBzdHJpbmcpOiBFdmVudFNvdXJjZUV2ZW50IHwgbnVsbCB7XG4gICAgICBjb25zdCBsaW5lcyA9IHJhdy5zcGxpdCgnXFxuJyk7XG4gICAgICBsZXQgZXZlbnQ6IEV2ZW50U291cmNlRXZlbnQgPSB7IGRhdGE6ICcnIH07XG4gICAgICBmb3IgKGNvbnN0IGxpbmUgb2YgbGluZXMpIHtcbiAgICAgICAgaWYgKGxpbmUuc3RhcnRzV2l0aCgnZGF0YTonKSkge1xuICAgICAgICAgIGV2ZW50LmRhdGEgKz0gbGluZS5zbGljZSg1KS50cmltKCkgKyAnXFxuJztcbiAgICAgICAgfSBlbHNlIGlmIChsaW5lLnN0YXJ0c1dpdGgoJ2V2ZW50OicpKSB7XG4gICAgICAgICAgZXZlbnQuZXZlbnQgPSBsaW5lLnNsaWNlKDYpLnRyaW0oKTtcbiAgICAgICAgfSBlbHNlIGlmIChsaW5lLnN0YXJ0c1dpdGgoJ2lkOicpKSB7XG4gICAgICAgICAgZXZlbnQuaWQgPSBsaW5lLnNsaWNlKDMpLnRyaW0oKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gcmVtb3ZlIGxhc3QgbmV3bGluZVxuICAgICAgaWYgKGV2ZW50LmRhdGEpIGV2ZW50LmRhdGEgPSBldmVudC5kYXRhLnNsaWNlKDAsIC0xKTtcbiAgICAgIHJldHVybiBldmVudC5kYXRhID8gZXZlbnQgOiBudWxsO1xuICAgIH1cbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQge1xuICBOb2Rlc1JlZiBhcyBJTm9kZXNSZWYsXG4gIE11bHRpTm9kZXNSZWYgYXMgSU11bHRpTm9kZXNSZWYsXG4gIFNlbGVjdG9yUXVlcnkgYXMgSVNlbGVjdG9yUXVlcnksXG4gIHVpRmllbGRzT3B0aW9ucyxcbiAgdWlNZXRob2RPcHRpb25zLFxufSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQge1xuICBFcnJvckNvZGUsXG4gIElkZW50aWZpZXJUeXBlLFxuICBOb2RlU2VsZWN0VG9rZW4sXG4gIFNlbGVjdG9yUXVlcnlOYXRpdmVQcm94eSxcbn0gZnJvbSAnLi9pbnRlcmZhY2UnO1xuaW1wb3J0IHsgSW52b2tlRXJyb3IsIHJlcG9ydEVycm9yIH0gZnJvbSAnLi4vcmVwb3J0JztcbmltcG9ydCB7IEFuaW1hdGlvbk9wZXJhdGlvbiwgQW5pbWF0aW9uVjIgfSBmcm9tICcuLi9hbmltYXRpb24nO1xuXG4vKipcbiAqIFNlbGVjdG9yUXVlcnkgaXMgYSBxdWVyeSBvYmplY3QgdGhhdCBjYW4gYmUgdXNlZCB0byBzZWxlY3Qgbm9kZXMgaW4gdGhlIFZpcnR1YWwgRE9NIHRyZWUuXG4gKlxuICogRXhhbXBsZTpcbiAqIHRoaXMuY3JlYXRlU2VsZWN0b3JRdWVyeSgpXG4gKiAgIC5zZWxlY3QoJyN2aWRlbycpXG4gKiAgIC5pbnZva2Uoe1xuICogICAgIG1ldGhvZDogJ3NlZWtUbycsXG4gKiAgICAgcGFyYW1zOiB7XG4gKiAgICAgICBkdXJhdGlvbjogMTAwMCxcbiAqICAgICB9LFxuICogICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChyZXMpIHtcbiAqICAgICAgIGNvbnNvbGUubG9nKHJlcyk7XG4gKiAgICAgfSxcbiAqICAgICBmYWlsOiBmdW5jdGlvbiAocmVzKSB7XG4gKiAgICAgICBjb25zb2xlLmxvZyhyZXMuY29kZSwgcmVzLmRhdGEpO1xuICogICAgIH0sXG4gKiAgIH0pXG4gKiAgIC5leGVjKCk7XG4gKi9cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNlbGVjdG9yUXVlcnkgaW1wbGVtZW50cyBJU2VsZWN0b3JRdWVyeSB7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2NvbXBvbmVudDogc3RyaW5nO1xuICBwcml2YXRlIHJlYWRvbmx5IF90YXNrUXVldWU6IEZ1bmN0aW9uW107XG4gIHByaXZhdGUgcmVhZG9ubHkgX25hdGl2ZV9wcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5O1xuICBwcml2YXRlIF9yb290X3VuaXF1ZV9pZD86IG51bWJlcjtcblxuICAvKipcbiAgICogTm9ybWFsbHksIGEgcXVlcnkgaXMgZXhlY3V0ZWQgYWZ0ZXIgY2FsbGluZyBleGVjKCkuXG4gICAqIEhvd2V2ZXIsIHdoZW4gYF9maXJlX2ltbWVkaWF0ZWx5YCBpcyBzZXQgdG8gdHJ1ZSxcbiAgICogdGhlIHF1ZXJ5IHdpbGwgYmUgZXhlY3V0ZWQgaW1tZWRpYXRlbHkgYWZ0ZXIgdGFzayBjb21taXR0ZWQgKHdoZW4gY2FsbGluZyBgaW52b2tlKClgLCBldGMuKVxuICAgKiB3aXRob3V0IHRoZSBuZWVkIG9mIGNhbGxpbmcgYGV4ZWMoKWAgZXhwbGljaXRseS5cbiAgICpcbiAgICogVGhpcyBpcyB1c2VkIHdoZW4gU2VsZWN0b3JRdWVyeSBpcyB1c2VkIGFzIFJlYWN0UmVmLlxuICAgKi9cbiAgcHJpdmF0ZSBfZmlyZV9pbW1lZGlhdGVseTogYm9vbGVhbjtcblxuICBwcml2YXRlIGNvbnN0cnVjdG9yKFxuICAgIGNvbXBvbmVudDogc3RyaW5nLFxuICAgIHRhc2tRdWV1ZTogRnVuY3Rpb25bXSxcbiAgICBwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5XG4gICkge1xuICAgIHRoaXMuX2NvbXBvbmVudCA9IGNvbXBvbmVudDtcbiAgICB0aGlzLl90YXNrUXVldWUgPSB0YXNrUXVldWU7XG4gICAgdGhpcy5fbmF0aXZlX3Byb3h5ID0gcHJveHk7XG4gICAgdGhpcy5fZmlyZV9pbW1lZGlhdGVseSA9IGZhbHNlO1xuICAgIHRoaXMuX3Jvb3RfdW5pcXVlX2lkID0gdW5kZWZpbmVkO1xuICB9XG5cbiAgc3RhdGljIGZyb21RdWVyeShcbiAgICBwcmV2UXVlcnk6IFNlbGVjdG9yUXVlcnksXG4gICAgY29tcG9uZW50Pzogc3RyaW5nXG4gICk6IFNlbGVjdG9yUXVlcnkge1xuICAgIHJldHVybiBuZXcgU2VsZWN0b3JRdWVyeShcbiAgICAgIGNvbXBvbmVudCA/PyBwcmV2UXVlcnkuX2NvbXBvbmVudCxcbiAgICAgIHByZXZRdWVyeS5fdGFza1F1ZXVlLnNsaWNlKCksXG4gICAgICBwcmV2UXVlcnkuX25hdGl2ZV9wcm94eVxuICAgICk7XG4gIH1cblxuICBzdGF0aWMgbmV3RW1wdHlRdWVyeShcbiAgICBwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5LFxuICAgIGNvbXBvbmVudD86IHN0cmluZ1xuICApOiBTZWxlY3RvclF1ZXJ5IHtcbiAgICByZXR1cm4gbmV3IFNlbGVjdG9yUXVlcnkoY29tcG9uZW50ID8/ICcnLCBbXSwgcHJveHkpO1xuICB9XG5cbiAgLyoqXG4gICAqIEFjY29yZGluZyB0byBgdGhpcy5fZmlyZV9pbW1lZGlhdGVseWAsXG4gICAqIGVpdGhlciBleGVjdXRlIHRoZSBxdWVyeSBpbW1lZGlhdGVseSBvciBhZGQgaXQgdG8gdGhlIHRhc2sgcXVldWUgb2YgdGhlIFNlbGVjdG9yUXVlcnkuXG4gICAqIEluIHRoZSBsYXR0ZXIgY2FzZSwgYSBuZXcgcXVlcnkgaXMgcmV0dXJuZWQsIGFuZCBgdGhpc2AgaXMgbm90IG1vZGlmaWVkLlxuICAgKiBAcGFyYW0gdGFzayB0aGUgdGFzayB0byBjb21taXRcbiAgICovXG4gIGNvbW1pdFRhc2sodGFzazogRnVuY3Rpb24pOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgbGV0IG5ld19xdWVyeSA9IFNlbGVjdG9yUXVlcnkuZnJvbVF1ZXJ5KHRoaXMsIHRoaXMuX2NvbXBvbmVudCk7XG4gICAgbmV3X3F1ZXJ5Ll90YXNrUXVldWUucHVzaCh0YXNrKTtcblxuICAgIGlmICh0aGlzLl9maXJlX2ltbWVkaWF0ZWx5KSB7XG4gICAgICBuZXdfcXVlcnkuZXhlYygpO1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgcmV0dXJuIG5ld19xdWVyeTtcbiAgfVxuXG4gIGluKGNvbXBvbmVudDogeyBjcmVhdGVTZWxlY3RvclF1ZXJ5OiBGdW5jdGlvbiB9KTogSVNlbGVjdG9yUXVlcnkge1xuICAgIHJldHVybiBjb21wb25lbnQuY3JlYXRlU2VsZWN0b3JRdWVyeSh0aGlzKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZWxlY3RzIGEgc2luZ2xlIG5vZGUgYnkgQ1NTIHNlbGVjdG9yLlxuICAgKiBAcGFyYW0gc2VsZWN0b3IgQ1NTIHNlbGVjdG9yXG4gICAqL1xuICBzZWxlY3Qoc2VsZWN0b3I6IHN0cmluZyk6IElOb2Rlc1JlZiB7XG4gICAgcmV0dXJuIG5ldyBOb2Rlc1JlZih0aGlzLCB7XG4gICAgICB0eXBlOiBJZGVudGlmaWVyVHlwZS5JRF9TRUxFQ1RPUixcbiAgICAgIGlkZW50aWZpZXI6IHNlbGVjdG9yLFxuICAgICAgY29tcG9uZW50X2lkOiB0aGlzLl9jb21wb25lbnQsXG4gICAgICByb290X3VuaXF1ZV9pZDogdGhpcy5fcm9vdF91bmlxdWVfaWQsXG4gICAgICBmaXJzdF9vbmx5OiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIFNlbGVjdHMgYWxsIG5vZGVzIHNhdGlzZnlpbmcgQ1NTIHNlbGVjdG9yLlxuICAgKiBAcGFyYW0gc2VsZWN0b3IgQ1NTIHNlbGVjdG9yXG4gICAqL1xuICBzZWxlY3RBbGwoc2VsZWN0b3I6IHN0cmluZyk6IElNdWx0aU5vZGVzUmVmIHtcbiAgICByZXR1cm4gbmV3IE5vZGVzUmVmKHRoaXMsIHtcbiAgICAgIHR5cGU6IElkZW50aWZpZXJUeXBlLklEX1NFTEVDVE9SLFxuICAgICAgaWRlbnRpZmllcjogc2VsZWN0b3IsXG4gICAgICBjb21wb25lbnRfaWQ6IHRoaXMuX2NvbXBvbmVudCxcbiAgICAgIHJvb3RfdW5pcXVlX2lkOiB0aGlzLl9yb290X3VuaXF1ZV9pZCxcbiAgICAgIGZpcnN0X29ubHk6IGZhbHNlLFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIFNlbGVjdHMgYSBzaW5nbGUgbm9kZSBhcyBSZWFjdCByZWYuXG4gICAqIFdoZW4gd29ya3MgYXMgUmVhY3RSZWYsIFNlbGVjdG9yUXVlcnkgc2hvdWxkIGFjdCBsaWtlIGdldE5vZGVSZWYsIHdoaWNoIG1lYW5zOlxuICAgKiAxLiBjYXNjYWRlIHF1ZXJ5IGlzIGRpc2FibGVkLlxuICAgKiAyLiB0YXNrcyBhcmUgZXhlY3V0ZWQgaW1tZWRpYXRlbHkgd2l0aG91dCBjYWxsaW5nIGV4ZWMoKS5cbiAgICovXG4gIHNlbGVjdFJlYWN0UmVmKHJlZl9zdHJpbmc6IHN0cmluZyk6IElOb2Rlc1JlZiB7XG4gICAgaWYgKHRoaXMuX3Rhc2tRdWV1ZS5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IGVycm9yTWVzc2FnZSA9XG4gICAgICAgICdzZWxlY3RSZWFjdFJlZigpIHNob3VsZCBiZSBjYWxsZWQgYmVmb3JlIGFueSBvdGhlciBzZWxlY3RvciBxdWVyeSBtZXRob2RzJztcbiAgICAgIG5hdGl2ZUNvbnNvbGUud2FybihlcnJvck1lc3NhZ2UpO1xuICAgICAgY29uc3QgZXJyb3IgPSBuZXcgRXJyb3IoZXJyb3JNZXNzYWdlKTtcbiAgICAgIHJlcG9ydEVycm9yKFxuICAgICAgICBuZXcgSW52b2tlRXJyb3IoZXJyb3JNZXNzYWdlLCBlcnJvci5zdGFjayksXG4gICAgICAgIHRoaXMuX25hdGl2ZV9wcm94eS5uYXRpdmVBcHBcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5fZmlyZV9pbW1lZGlhdGVseSA9IHRydWU7XG4gICAgcmV0dXJuIG5ldyBOb2Rlc1JlZih0aGlzLCB7XG4gICAgICB0eXBlOiBJZGVudGlmaWVyVHlwZS5SRUZfSUQsXG4gICAgICBpZGVudGlmaWVyOiByZWZfc3RyaW5nLFxuICAgICAgY29tcG9uZW50X2lkOiB0aGlzLl9jb21wb25lbnQsXG4gICAgICByb290X3VuaXF1ZV9pZDogdGhpcy5fcm9vdF91bmlxdWVfaWQsXG4gICAgICBmaXJzdF9vbmx5OiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIFNlbGVjdCByb290IG5vZGUgb2YgdGhlIGNvbXBvbmVudC5cbiAgICovXG4gIHNlbGVjdFJvb3QoKTogSU5vZGVzUmVmIHtcbiAgICByZXR1cm4gdGhpcy5zZWxlY3QoJycpO1xuICB9XG5cbiAgLyoqXG4gICAqIFNlbGVjdHMgYSBzaW5nbGUgbm9kZSBieSBlbGVtZW50IGlkLlxuICAgKiBXaGVuIGEgdG91Y2ggZXZlbnQgaXMgdHJpZ2dlcmVkLCB0aGUgZWxlbWVudCBpZCBvZiB0aGUgbm9kZSBpcyBwYXNzZWQgdG8gdGhlIGV2ZW50IGhhbmRsZXIgYXMgJ3VpZCcsXG4gICAqIGJ5IHdoaWNoIGNhbiBhIG5vZGUgYmUgc2VsZWN0ZWQgaW4gaXRzIGV2ZW50IGhhbmRsZXIuXG4gICAqL1xuICBzZWxlY3RVbmlxdWVJRCh1bmlxdWVJZDogc3RyaW5nIHwgbnVtYmVyKTogSU5vZGVzUmVmIHtcbiAgICByZXR1cm4gbmV3IE5vZGVzUmVmKHRoaXMsIHtcbiAgICAgIHR5cGU6IElkZW50aWZpZXJUeXBlLlVOSVFVRV9JRCxcbiAgICAgIGlkZW50aWZpZXI6IHVuaXF1ZUlkLnRvU3RyaW5nKCksXG4gICAgICBjb21wb25lbnRfaWQ6IHRoaXMuX2NvbXBvbmVudCxcbiAgICAgIHJvb3RfdW5pcXVlX2lkOiB0aGlzLl9yb290X3VuaXF1ZV9pZCxcbiAgICAgIGZpcnN0X29ubHk6IHRydWUsXG4gICAgfSk7XG4gIH1cblxuICAvKipcbiAgICogRXhlY3V0ZSBhbGwgdGFza3MgaW4gdGhlIHRhc2sgcXVldWUuXG4gICAqIFdoZW4gYHRoaXMuX2ZpcmVfaW1tZWRpYXRlbHlgIGlzIHNldCB0byB0cnVlLCB0aGlzIG1ldGhvZCBpcyBjYWxsZWQgYXV0b21hdGljYWxseS5cbiAgICovXG4gIGV4ZWMoKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLl90YXNrUXVldWUubGVuZ3RoOyArK2kpIHtcbiAgICAgIHRoaXMuX3Rhc2tRdWV1ZVtpXSh0aGlzLl9uYXRpdmVfcHJveHkpO1xuICAgIH1cbiAgfVxuXG4gIHNldFJvb3QodW5pcXVlSWQ6IHN0cmluZyB8IG51bWJlcik6IFNlbGVjdG9yUXVlcnkge1xuICAgIHRoaXMuX3Jvb3RfdW5pcXVlX2lkID0gTnVtYmVyKHVuaXF1ZUlkKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgTm9kZXNSZWYgaW1wbGVtZW50cyBJTm9kZXNSZWYge1xuICBwcml2YXRlIHN0YXRpYyBub2RlUG9vbCA9IHt9O1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgX25vZGVTZWxlY3RUb2tlbjogTm9kZVNlbGVjdFRva2VuO1xuICBwcml2YXRlIHJlYWRvbmx5IF9zZWxlY3RvclF1ZXJ5OiBTZWxlY3RvclF1ZXJ5O1xuXG4gIGNvbnN0cnVjdG9yKHNlbGVjdG9yUXVlcnk6IFNlbGVjdG9yUXVlcnksIG5vZGVTZWxlY3RUb2tlbjogTm9kZVNlbGVjdFRva2VuKSB7XG4gICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuID0gbm9kZVNlbGVjdFRva2VuO1xuICAgIHRoaXMuX3NlbGVjdG9yUXVlcnkgPSBzZWxlY3RvclF1ZXJ5O1xuICB9XG4gIGludm9rZShvcHRpb25zOiB1aU1ldGhvZE9wdGlvbnMpOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgbGV0IGVycm9yU3RhY2s7XG4gICAgaWYgKE5PREVfRU5WID09PSAnZGV2ZWxvcG1lbnQnIHx8IE5PREVfRU5WID09PSAndGVzdCcpIHtcbiAgICAgIGVycm9yU3RhY2sgPSBuZXcgRXJyb3IoJycpO1xuICAgIH1cblxuICAgIGxldCB0YXNrID0gKHByb3h5OiBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHkpID0+IHtcbiAgICAgIGxldCBjYWxsYmFjayA9IChyZXMpID0+IHtcbiAgICAgICAgaWYgKHJlcy5jb2RlID09PSBFcnJvckNvZGUuU1VDQ0VTUykge1xuICAgICAgICAgIG9wdGlvbnMuc3VjY2VzcyAmJiBvcHRpb25zLnN1Y2Nlc3MocmVzLmRhdGEpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGlmIChvcHRpb25zLmZhaWwpIHtcbiAgICAgICAgICAgIG9wdGlvbnMuZmFpbChyZXMpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBlbmFibGUgd2FybmluZyBpbiBkZXZlbG9wbWVudCBhbmQgdGVzdFxuICAgICAgICAgICAgaWYgKE5PREVfRU5WID09PSAnZGV2ZWxvcG1lbnQnIHx8IE5PREVfRU5WID09PSAndGVzdCcpIHtcbiAgICAgICAgICAgICAgaWYgKCFwcm94eS5seW54Ll9zd2l0Y2hlcy5kaXNhYmxlU2VsZWN0b3JRdWVyeVdhcm5pbmdXaGVuRmFpbGVkKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gYEZhaWxlZCB0byBleGVjIGNyZWF0ZVNlbGVjdG9yUXVlcnkoKS5pbnZva2UoKSBvbiBOb2Rlc1JlZiAke0pTT04uc3RyaW5naWZ5KFxuICAgICAgICAgICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuXG4gICAgICAgICAgICAgICAgKX0uIEFkZCBhIGZhaWwgY2FsbGJhY2sgdG8gc3VwcHJlc3MgdGhpcyB3YXJuaW5nLiBNc2c6ICR7SlNPTi5zdHJpbmdpZnkoXG4gICAgICAgICAgICAgICAgICByZXNcbiAgICAgICAgICAgICAgICApfWA7XG4gICAgICAgICAgICAgICAgbmF0aXZlQ29uc29sZS53YXJuKGVycm9yTWVzc2FnZSk7XG4gICAgICAgICAgICAgICAgcmVwb3J0RXJyb3IoXG4gICAgICAgICAgICAgICAgICBuZXcgSW52b2tlRXJyb3IoZXJyb3JNZXNzYWdlLCBlcnJvclN0YWNrLnN0YWNrKSxcbiAgICAgICAgICAgICAgICAgIHByb3h5Lm5hdGl2ZUFwcFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBpZiAoIXRoaXMuX25vZGVTZWxlY3RUb2tlbi5maXJzdF9vbmx5KSB7XG4gICAgICAgIGNhbGxiYWNrKHtcbiAgICAgICAgICBjb2RlOiBFcnJvckNvZGUuU0VMRUNUT1JfTk9UX1NVUFBPUlRFRCxcbiAgICAgICAgICBkYXRhOiAnc2VsZWN0QWxsIG5vdCBzdXBwb3J0ZWQgZm9yIGludm9rZSBtZXRob2QnLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgcHJveHkubmF0aXZlQXBwLmludm9rZVVJTWV0aG9kKFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4udHlwZSxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmlkZW50aWZpZXIsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5jb21wb25lbnRfaWQsXG4gICAgICAgIG9wdGlvbnMubWV0aG9kLFxuICAgICAgICBvcHRpb25zLnBhcmFtcyA/PyB7fSxcbiAgICAgICAgY2FsbGJhY2ssXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5yb290X3VuaXF1ZV9pZFxuICAgICAgKTtcbiAgICB9O1xuICAgIHJldHVybiB0aGlzLl9zZWxlY3RvclF1ZXJ5LmNvbW1pdFRhc2sodGFzayk7XG4gIH1cblxuICBwYXRoKGNiOiBGdW5jdGlvbikge1xuICAgIGxldCB0YXNrID0gKHByb3h5OiBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHkpID0+IHtcbiAgICAgIGxldCBjYWxsYmFjayA9IChyZXMpID0+IHtcbiAgICAgICAgY2IgJiYgY2IocmVzLmRhdGEsIHJlcy5zdGF0dXMpO1xuICAgICAgfTtcbiAgICAgIHByb3h5Lm5hdGl2ZUFwcC5nZXRQYXRoSW5mbyhcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnR5cGUsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5pZGVudGlmaWVyLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uY29tcG9uZW50X2lkLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uZmlyc3Rfb25seSxcbiAgICAgICAgY2FsbGJhY2ssXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5yb290X3VuaXF1ZV9pZFxuICAgICAgKTtcbiAgICB9O1xuICAgIHJldHVybiB0aGlzLl9zZWxlY3RvclF1ZXJ5LmNvbW1pdFRhc2sodGFzayk7XG4gIH1cblxuICBmaWVsZHMoZmllbGRzOiB1aUZpZWxkc09wdGlvbnMsIGNiOiBGdW5jdGlvbikge1xuICAgIGxldCB0YXNrID0gKHByb3h5OiBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHkpID0+IHtcbiAgICAgIGxldCBjYWxsYmFjayA9IChyZXM6IHsgZGF0YTogYW55OyBzdGF0dXM6IGFueSB9KSA9PiB7XG4gICAgICAgIC8vIHdoZW4gJ3F1ZXJ5JyBpcyBwYXNzZWQsICd1bmlxdWVfaWQnIGlzIGFjdHVhbGx5IHJldHVybmVkLlxuICAgICAgICAvLyBzaG91bGQgY3JlYXRlIFNlbGVjdG9yUXVlcnkgdXNpbmcgJ3VuaXF1ZV9pZCcgYXMgcm9vdCBoZXJlLlxuICAgICAgICBpZiAoZmllbGRzLnF1ZXJ5KSB7XG4gICAgICAgICAgY29uc3QgYWRkUXVlcnlPYmplY3QgPSAocmVzdWx0KSA9PiB7XG4gICAgICAgICAgICByZXN1bHQucXVlcnkgPSBTZWxlY3RvclF1ZXJ5Lm5ld0VtcHR5UXVlcnkocHJveHkpO1xuICAgICAgICAgICAgcmVzdWx0LnF1ZXJ5LnNldFJvb3QocmVzdWx0LnVuaXF1ZV9pZC50b1N0cmluZygpKTtcbiAgICAgICAgICAgIGlmICghZmllbGRzLnVuaXF1ZV9pZCkge1xuICAgICAgICAgICAgICBkZWxldGUgcmVzdWx0LnVuaXF1ZV9pZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9O1xuICAgICAgICAgIGlmICh0aGlzLl9ub2RlU2VsZWN0VG9rZW4uZmlyc3Rfb25seSkge1xuICAgICAgICAgICAgbGV0IHJlc3VsdCA9IHJlcy5kYXRhO1xuICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xuICAgICAgICAgICAgICBhZGRRdWVyeU9iamVjdChyZXN1bHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBmb3IgKGxldCByZXN1bHQgb2YgcmVzLmRhdGEpIHtcbiAgICAgICAgICAgICAgYWRkUXVlcnlPYmplY3QocmVzdWx0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY2IgJiYgY2IocmVzLmRhdGEsIHJlcy5zdGF0dXMpO1xuICAgICAgfTtcbiAgICAgIGxldCBmaWVsZHNfYXJyYXk6IHN0cmluZ1tdID0gW107XG4gICAgICBmb3IgKGxldCBrZXkgaW4gZmllbGRzKSB7XG4gICAgICAgIC8vIGZpbHRlciAncXVlcnknLiB1c2UgJ3VuaXF1ZV9pZCcgaW5zdGVhZC5cbiAgICAgICAgaWYgKGtleSA9PSAncXVlcnknICYmIGZpZWxkc1trZXldID09IHRydWUgJiYgIWZpZWxkcy51bmlxdWVfaWQpIHtcbiAgICAgICAgICBmaWVsZHNfYXJyYXkucHVzaCgndW5pcXVlX2lkJyk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGZpZWxkc1trZXldKSB7XG4gICAgICAgICAgZmllbGRzX2FycmF5LnB1c2goa2V5KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcHJveHkubmF0aXZlQXBwLmdldEZpZWxkcyhcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnR5cGUsXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi5pZGVudGlmaWVyLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uY29tcG9uZW50X2lkLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uZmlyc3Rfb25seSxcbiAgICAgICAgZmllbGRzX2FycmF5LFxuICAgICAgICBjYWxsYmFjayxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnJvb3RfdW5pcXVlX2lkXG4gICAgICApO1xuICAgIH07XG4gICAgcmV0dXJuIHRoaXMuX3NlbGVjdG9yUXVlcnkuY29tbWl0VGFzayh0YXNrKTtcbiAgfVxuXG4gIGFuaW1hdGUoYW5pbWF0aW9uczogQW5pbWF0aW9uVjJbXSB8IEFuaW1hdGlvblYyKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIGxldCBhbmltYXRpb25zQXJyYXkgPSBbXTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShhbmltYXRpb25zKSkge1xuICAgICAgYW5pbWF0aW9uc0FycmF5ID0gYW5pbWF0aW9ucztcbiAgICB9IGVsc2Uge1xuICAgICAgYW5pbWF0aW9uc0FycmF5LnB1c2goYW5pbWF0aW9ucyk7XG4gICAgfVxuICAgIGxldCB0YXNrID0gKHByb3h5OiBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHkpID0+IHtcbiAgICAgIGFuaW1hdGlvbnNBcnJheS5mb3JFYWNoKChhbmltYXRpb24pID0+IHtcbiAgICAgICAgcHJveHkubmF0aXZlQXBwLmFuaW1hdGUoXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnR5cGUsXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmlkZW50aWZpZXIsXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmNvbXBvbmVudF9pZCxcbiAgICAgICAgICBBbmltYXRpb25PcGVyYXRpb24uU1RBUlQsXG4gICAgICAgICAgYW5pbWF0aW9uPy5pZCxcbiAgICAgICAgICBhbmltYXRpb24/LmVmZmVjdD8ua2V5ZnJhbWVzLFxuICAgICAgICAgIGFuaW1hdGlvbj8uZWZmZWN0Py5vcHRpb25zXG4gICAgICAgICk7XG4gICAgICB9KTtcbiAgICB9O1xuICAgIHJldHVybiB0aGlzLl9zZWxlY3RvclF1ZXJ5LmNvbW1pdFRhc2sodGFzayk7XG4gIH1cblxuICBhbmltYXRpb25PcGVyYXRlKFxuICAgIG9wZXJhdGlvbjogQW5pbWF0aW9uT3BlcmF0aW9uLFxuICAgIGlkczogc3RyaW5nW10gfCBzdHJpbmdcbiAgKTogSVNlbGVjdG9yUXVlcnkge1xuICAgIGxldCBpZEFycmF5ID0gW107XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoaWRzKSkge1xuICAgICAgaWRBcnJheSA9IGlkcztcbiAgICB9IGVsc2Uge1xuICAgICAgaWRBcnJheS5wdXNoKGlkcyk7XG4gICAgfVxuICAgIGxldCB0YXNrID0gKHByb3h5OiBTZWxlY3RvclF1ZXJ5TmF0aXZlUHJveHkpID0+IHtcbiAgICAgIGlkQXJyYXkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgICAgcHJveHkubmF0aXZlQXBwLmFuaW1hdGUoXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLnR5cGUsXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmlkZW50aWZpZXIsXG4gICAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmNvbXBvbmVudF9pZCxcbiAgICAgICAgICBvcGVyYXRpb24sXG4gICAgICAgICAgaWQsXG4gICAgICAgICAgbnVsbCxcbiAgICAgICAgICBudWxsXG4gICAgICAgICk7XG4gICAgICB9KTtcbiAgICB9O1xuICAgIHJldHVybiB0aGlzLl9zZWxlY3RvclF1ZXJ5LmNvbW1pdFRhc2sodGFzayk7XG4gIH1cblxuICBwbGF5QW5pbWF0aW9uKGlkczogc3RyaW5nW10gfCBzdHJpbmcpOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgcmV0dXJuIHRoaXMuYW5pbWF0aW9uT3BlcmF0ZShBbmltYXRpb25PcGVyYXRpb24uUExBWSwgaWRzKTtcbiAgfVxuXG4gIHBhdXNlQW5pbWF0aW9uKGlkczogc3RyaW5nW10pOiBJU2VsZWN0b3JRdWVyeSB7XG4gICAgcmV0dXJuIHRoaXMuYW5pbWF0aW9uT3BlcmF0ZShBbmltYXRpb25PcGVyYXRpb24uUEFVU0UsIGlkcyk7XG4gIH1cblxuICBjYW5jZWxBbmltYXRpb24oaWRzOiBzdHJpbmdbXSk6IElTZWxlY3RvclF1ZXJ5IHtcbiAgICByZXR1cm4gdGhpcy5hbmltYXRpb25PcGVyYXRlKEFuaW1hdGlvbk9wZXJhdGlvbi5DQU5DRUwsIGlkcyk7XG4gIH1cblxuICBmaW5pc2hBbmltYXRpb24oaWRzOiBzdHJpbmdbXSk6IElTZWxlY3RvclF1ZXJ5IHtcbiAgICByZXR1cm4gdGhpcy5hbmltYXRpb25PcGVyYXRlKEFuaW1hdGlvbk9wZXJhdGlvbi5GSU5JU0gsIGlkcyk7XG4gIH1cblxuICBzZXROYXRpdmVQcm9wcyhuYXRpdmVQcm9wczogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pIHtcbiAgICBsZXQgdGFzayA9IChwcm94eTogU2VsZWN0b3JRdWVyeU5hdGl2ZVByb3h5KSA9PiB7XG4gICAgICBwcm94eS5uYXRpdmVBcHAuc2V0TmF0aXZlUHJvcHMoXG4gICAgICAgIHRoaXMuX25vZGVTZWxlY3RUb2tlbi50eXBlLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4uaWRlbnRpZmllcixcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmNvbXBvbmVudF9pZCxcbiAgICAgICAgdGhpcy5fbm9kZVNlbGVjdFRva2VuLmZpcnN0X29ubHksXG4gICAgICAgIG5hdGl2ZVByb3BzLFxuICAgICAgICB0aGlzLl9ub2RlU2VsZWN0VG9rZW4ucm9vdF91bmlxdWVfaWRcbiAgICAgICk7XG4gICAgfTtcbiAgICByZXR1cm4gdGhpcy5fc2VsZWN0b3JRdWVyeS5jb21taXRUYXNrKHRhc2spO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgaXNFcnJvcixcbiAgaXNGdW5jdGlvbixcbiAgaXNPYmplY3QsXG4gIGlzU3RyaW5nLFxufSBmcm9tICdAbHlueC1qcy9ydW50aW1lLXNoYXJlZCc7XG5pbXBvcnQge1xuICBDcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlckZ1bmMsXG4gIEdsb2JhbFByb3BzLFxuICBMb2FkRHluYW1pY0NvbXBvbmVudEZhaWxlZFJlc3VsdCxcbiAgTG9hZER5bmFtaWNDb21wb25lbnRGdW5jLFxuICBMb2FkRHluYW1pY0NvbXBvbmVudFN1Y2Nlc3NSZXN1bHQsXG4gIEx5bnhTZXRUaW1lb3V0LFxuICBNZXNzYWdlRXZlbnQsXG4gIFJlc291cmNlUHJlZmV0Y2hEYXRhLFxuICBSZXNvdXJjZVByZWZldGNoUmVzdWx0LFxuICBSZXNvdXJjZVByZWZldGNoQ29uZmlnLFxufSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQge1xuICBSZXF1aXJlTW9kdWxlLFxuICBSZXF1aXJlTW9kdWxlQXN5bmMsXG4gIE5hdGl2ZUx5bnhQcm94eSxcbiAgTWVzc2FnZUV2ZW50VHlwZSxcbiAgTG9hZFNjcmlwdCxcbn0gZnJvbSAnLi9pbnRlcmZhY2UnO1xuaW1wb3J0IHsgQmFzZUFwcCwgTmF0aXZlQXBwIH0gZnJvbSAnLi4vYXBwJztcbmltcG9ydCB7IFRleHRJbmZvLCBUZXh0TWV0cmljcyB9IGZyb20gJy4uL21vZHVsZXMvbmF0aXZlTW9kdWxlcyc7XG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4uL2NvbW1vbi9uYXRpdmVHbG9iYWwnO1xuaW1wb3J0IEVsZW1lbnQgZnJvbSAnLi4vbW9kdWxlcy9lbGVtZW50JztcbmltcG9ydCB7IEx5bnhFcnJvckxldmVsIH0gZnJvbSAnLi4vbW9kdWxlcy9yZXBvcnQnO1xuaW1wb3J0IHsgY3JlYXRlRXZlbnRTb3VyY2UgfSBmcm9tICcuLi9tb2R1bGVzL2ZldGNoJztcbmltcG9ydCBQZXJmb3JtYW5jZSBmcm9tICcuLi9tb2R1bGVzL3BlcmZvcm1hbmNlJztcbmltcG9ydCBTZWxlY3RvclF1ZXJ5IGZyb20gJy4uL21vZHVsZXMvc2VsZWN0b3JRdWVyeS9TZWxlY3RvclF1ZXJ5JztcbmltcG9ydCB7IEFuaW1hdGlvblYyIH0gZnJvbSAnLi4vbW9kdWxlcy9hbmltYXRpb24vYW5pbWF0aW9uVjInO1xuaW1wb3J0IHsgREVGQVVMVF9FTlRSWSB9IGZyb20gJy4uL2NvbW1vbi9jb25zdGFudHMnO1xuXG5pbnRlcmZhY2UgTHlueE1vZHVsZUxvYWRlciB7XG4gIGxvYWQobW9kdWxlTmFtZTogc3RyaW5nKTogYW55O1xufVxuXG5leHBvcnQgY2xhc3MgTHlueCB7XG4gIHN0YXRpYyBfX3JlZ2lzdGVyU2hhcmVkRGF0YUNvdW50ZXI6IG51bWJlciA9IDA7XG4gIF9fZ2xvYmFsUHJvcHM6IEdsb2JhbFByb3BzO1xuICBfX3ByZXNldERhdGE6IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBfc3dpdGNoZXM6IFJlY29yZDxzdHJpbmcsIGJvb2xlYW4+O1xuICB0YXJnZXRTZGtWZXJzaW9uPzogc3RyaW5nO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIC8vIHNob3VsZCB1c2UgZnVuY3Rpb24gdG8gZ2V0IG5hdGl2ZSBhcHAgdG8gYXZvaWQgY3ljbGVcbiAgICBwdWJsaWMgZ2V0TmF0aXZlQXBwOiAoKSA9PiBOYXRpdmVBcHAsXG4gICAgcHVibGljIGdldEFwcDogKCkgPT4gQmFzZUFwcCxcbiAgICBwdWJsaWMgUHJvbWlzZTogUHJvbWlzZUNvbnN0cnVjdG9yLFxuICAgIHB1YmxpYyBnZXROYXRpdmVMeW54OiAoKSA9PiBOYXRpdmVMeW54UHJveHlcbiAgKSB7XG4gICAgdGhpcy5pbml0KHVuZGVmaW5lZCk7XG4gIH1cblxuICBzZXRUaW1lb3V0OiBMeW54U2V0VGltZW91dCA9IHRoaXMuZ2V0QXBwKCkud3JhcFJlcG9ydChcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLnNldFRpbWVvdXQsXG4gICAgJ3NldFRpbWVvdXQgRXJyb3InXG4gICk7XG5cbiAgcHVibGljIHJlYmluZChnZXRBcHA6ICgpID0+IEJhc2VBcHApIHtcbiAgICB0aGlzLmluaXQoZ2V0QXBwKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdChnZXRBcHA/OiAoKSA9PiBCYXNlQXBwKSB7XG4gICAgaWYgKGdldEFwcCkge1xuICAgICAgdGhpcy5nZXRBcHAgPSBnZXRBcHA7XG4gICAgICAvLyBSZWxvYWQga2VlcHMgdGhlIGxhdGVzdCBKUyBwcm9wczsgbmF0aXZlIG9ubHkgZXhwb3NlcyBpbml0aWFsIHByb3BzLlxuICAgICAgaWYgKCFnZXRBcHAoKS5wYXJhbXMuaXNSZWxvYWQpIHtcbiAgICAgICAgdGhpcy5fX2dsb2JhbFByb3BzID0gdGhpcy5nZXROYXRpdmVMeW54KCkuX19nbG9iYWxQcm9wcyB8fCB7fTtcbiAgICAgIH1cbiAgICAgIHRoaXMuX19wcmVzZXREYXRhID0gdGhpcy5nZXROYXRpdmVMeW54KCkuX19wcmVzZXREYXRhIHx8IHt9O1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjYWNoZSA9IHt9O1xuICAgICAgdGhpcy5yZXF1aXJlTW9kdWxlLmNhY2hlID0gY2FjaGU7XG4gICAgICB0aGlzLnJlcXVpcmVNb2R1bGVBc3luYy5jYWNoZSA9IGNhY2hlO1xuICAgICAgdGhpcy5sb2FkU2NyaXB0LmNhY2hlID0ge307XG4gICAgICB0aGlzLl9fZ2xvYmFsUHJvcHMgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5fX2dsb2JhbFByb3BzIHx8IHt9O1xuICAgICAgdGhpcy5fX3ByZXNldERhdGEgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5fX3ByZXNldERhdGEgfHwge307XG4gICAgICB0aGlzLl9zd2l0Y2hlcyA9IHt9O1xuICAgIH1cbiAgfVxuXG4gIHNldEludGVydmFsOiBMeW54U2V0VGltZW91dCA9IHRoaXMuZ2V0QXBwKCkud3JhcFJlcG9ydChcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLnNldEludGVydmFsLFxuICAgICdzZXRJbnRlcnZhbCBFcnJvcidcbiAgKTtcbiAgY2xlYXJJbnRlcnZhbCA9IHRoaXMuZ2V0TmF0aXZlQXBwKCkuY2xlYXJJbnRlcnZhbDtcbiAgY2xlYXJUaW1lb3V0ID0gdGhpcy5nZXROYXRpdmVBcHAoKS5jbGVhclRpbWVvdXQ7XG5cbiAgcmVzdW1lRXhwb3N1cmUgPSB0aGlzLmdldEFwcCgpLl9hcGlMaXN0WydyZXN1bWVFeHBvc3VyZSddIGFzICgpID0+IHZvaWQ7XG5cbiAgcmVxdWlyZU1vZHVsZSA9IDxSZXF1aXJlTW9kdWxlPig8VD4oXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIGVudHJ5TmFtZT86IHN0cmluZyxcbiAgICBvcHRpb25zPzogeyB0aW1lb3V0OiBudW1iZXIgfVxuICApOiBUID0+IHtcbiAgICBpZiAodGhpcy5yZXF1aXJlTW9kdWxlLmNhY2hlW3BhdGhdKSB7XG4gICAgICByZXR1cm4gdGhpcy5yZXF1aXJlTW9kdWxlLmNhY2hlW3BhdGhdIGFzIFQ7XG4gICAgfVxuICAgIC8vIFRPRE8od2FuZ3Fpbmd5dSk6IGRlYWwgd2l0aCBjeWNsaWMgcmVxdWlyZU1vZHVsZVxuICAgIGNvbnN0IGV4cG9ydHMgPSB0aGlzLmdldEFwcCgpLnJlcXVpcmVNb2R1bGU8VD4ocGF0aCwgZW50cnlOYW1lLCBvcHRpb25zKTtcblxuICAgIC8vIFdoZW4gZXJyb3IgaGFwcGVucyBpbiBsb2FkaW5nIG9yIGV4ZWN1dGluZywgYSBKUyBlcnJvciB3aWxsIGJlIHRocm93bi5cbiAgICAvLyBTbyB3aGVuIHdlIGFyZSBoZXJlLCB0aGUgbW9kdWxlIGlzIGxvYWRlZCBhbmQgZXhlY3V0ZWQgc3VjY2Vzc2Z1bGx5LlxuICAgIHRoaXMucmVxdWlyZU1vZHVsZS5jYWNoZVtwYXRoXSA9IGV4cG9ydHM7XG4gICAgcmV0dXJuIGV4cG9ydHM7XG4gIH0pO1xuXG4gIHJlcXVpcmVNb2R1bGVBc3luYyA9IDxSZXF1aXJlTW9kdWxlQXN5bmM+KDxUPihcbiAgICBwYXRoOiBzdHJpbmcsXG4gICAgY2FsbGJhY2s/OiAoZXJyb3I/OiBFcnJvciwgcmV0PzogVCkgPT4gdm9pZFxuICApOiB2b2lkID0+IHtcbiAgICBjYWxsYmFjayA/Pz0gKGVycm9yPzogRXJyb3IpID0+IHtcbiAgICAgIGlmICghZXJyb3IpIHtcbiAgICAgICAgLy8gYHVuZGVmaW5lZCB8IG51bGxgIG1lYW5zIG5vIGVycm9yIG9jY3VycmVkXG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ2V0QXBwKCkuaGFuZGxlVXNlckVycm9yKGVycm9yKTtcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMucmVxdWlyZU1vZHVsZUFzeW5jLmNhY2hlW3BhdGhdKSB7XG4gICAgICBjYWxsYmFjayhudWxsLCB0aGlzLnJlcXVpcmVNb2R1bGVBc3luYy5jYWNoZVtwYXRoXSBhcyBUKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgLy8gVE9ETyh3YW5ncWluZ3l1KTogZGVhbCB3aXRoIGN5Y2xpYyByZXF1aXJlTW9kdWxlXG4gICAgY29uc3Qgb3duZXJBcHAgPSB0aGlzLmdldEFwcCgpO1xuICAgIG93bmVyQXBwLnJlcXVpcmVNb2R1bGVBc3luYzxUPihwYXRoLCAoZXJyb3IsIGV4cG9ydHMpID0+IHtcbiAgICAgIGlmICghZXJyb3IgJiYgdGhpcy5nZXRBcHAoKSA9PT0gb3duZXJBcHApIHtcbiAgICAgICAgLy8gT25seSBjYWNoZSB0aGUgZXhwb3J0cyB3aGVuIG5vIGVycm9yIGhhcHBlbmRzLlxuICAgICAgICB0aGlzLnJlcXVpcmVNb2R1bGVBc3luYy5jYWNoZVtwYXRoXSA9IGV4cG9ydHM7XG4gICAgICB9XG4gICAgICBjYWxsYmFjayhlcnJvciwgZXhwb3J0cyk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGNyZWF0ZUVsZW1lbnQgPSAocm9vdElkOiBzdHJpbmcsIGlkOiBzdHJpbmcpID0+XG4gICAgdGhpcy5nZXROYXRpdmVMeW54KCkuY3JlYXRlRWxlbWVudChyb290SWQsIGlkKTtcblxuICBnZXRFbGVtZW50QnlJZCA9IChpZDogc3RyaW5nKTogRWxlbWVudCA9PiB7XG4gICAgcmV0dXJuIG5ldyBFbGVtZW50KCcnLCBpZCwgdGhpcyk7XG4gIH07XG5cbiAgcmVwb3J0RXJyb3IgPSAoZXJyb3I6IEVycm9yIHwgc3RyaW5nLCBvcHRpb25zPzogeyBsZXZlbD86IHN0cmluZyB9KTogdm9pZCA9PiB7XG4gICAgbGV0IGVycm9yT2JqOiBFcnJvcjtcbiAgICBpZiAoaXNFcnJvcihlcnJvcikpIHtcbiAgICAgIGVycm9yT2JqID0gZXJyb3I7XG4gICAgfSBlbHNlIHtcbiAgICAgIGxldCBtZXNzYWdlOiBzdHJpbmc7XG4gICAgICBpZiAodHlwZW9mIGVycm9yICE9PSAnc3RyaW5nJykge1xuICAgICAgICBtZXNzYWdlID0gSlNPTi5zdHJpbmdpZnkoZXJyb3IpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbWVzc2FnZSA9IGVycm9yO1xuICAgICAgfVxuICAgICAgZXJyb3JPYmogPSBuZXcgRXJyb3IobWVzc2FnZSk7XG4gICAgfVxuICAgIGNvbnN0IHsgbGV2ZWwgPSAnZXJyb3InIH0gPSBvcHRpb25zIHx8IHt9O1xuICAgIGxldCBlcnJvckxldmVsOiBMeW54RXJyb3JMZXZlbDtcbiAgICBzd2l0Y2ggKGxldmVsKSB7XG4gICAgICBjYXNlICdlcnJvcic6XG4gICAgICAgIGVycm9yTGV2ZWwgPSBMeW54RXJyb3JMZXZlbC5FcnJvcjtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd3YXJuaW5nJzpcbiAgICAgICAgZXJyb3JMZXZlbCA9IEx5bnhFcnJvckxldmVsLldhcm47XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmF0YWwnOlxuICAgICAgICBlcnJvckxldmVsID0gTHlueEVycm9yTGV2ZWwuRmF0YWw7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgZXJyb3JMZXZlbCA9IEx5bnhFcnJvckxldmVsLkVycm9yO1xuICAgIH1cbiAgICB0aGlzLmdldEFwcCgpLmhhbmRsZVVzZXJFcnJvcihlcnJvck9iaiwgZXJyb3JPYmouY2F1c2UsIGVycm9yTGV2ZWwpO1xuICB9O1xuXG4gIHJlZ2lzdGVyTW9kdWxlID0gPE1vZHVsZSBleHRlbmRzIG9iamVjdD4oXG4gICAgbmFtZTogc3RyaW5nLFxuICAgIG1vZHVsZTogTW9kdWxlXG4gICk6IHZvaWQgPT4gdGhpcy5nZXRBcHAoKS5yZWdpc3Rlck1vZHVsZShuYW1lLCBtb2R1bGUpO1xuXG4gIGdldEpTTW9kdWxlID0gPE1vZHVsZSA9IHVua25vd24+KG5hbWU6IHN0cmluZyk6IE1vZHVsZSA9PiB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0QXBwKCkuZ2V0SlNNb2R1bGU8TW9kdWxlPihuYW1lKTtcbiAgfTtcblxuICBnZXRUZXh0SW5mbyA9IHRoaXMuZ2V0QXBwKCkuX2FwaUxpc3RbJ2dldFRleHRJbmZvJ10gYXMgKFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICBpbmZvOiBUZXh0SW5mb1xuICApID0+IFRleHRNZXRyaWNzO1xuXG4gIGFkZEZvbnQgPSAoXG4gICAgZm9udDogeyBzcmM6IHN0cmluZzsgJ2ZvbnQtZmFtaWx5Jzogc3RyaW5nIH0sXG4gICAgY2FsbGJhY2s6IChlPzogRXJyb3IpID0+IHZvaWRcbiAgKSA9PiB7XG4gICAgaWYgKCFpc09iamVjdChmb250KSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdUaGUgZmlyc3QgYXJndW1lbnQgbXVzdCBiZSBvYmplY3QgdHlwZScpO1xuICAgIH1cbiAgICBpZiAoIWlzU3RyaW5nKGZvbnRbJ2ZvbnQtZmFtaWx5J10pIHx8ICFpc1N0cmluZyhmb250WydzcmMnXSkpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignVGhlIGZvbnQgdmFsdWUgbXVzdCBoYXZlIGZvbnQtZmFtaWx5IGFuZCBzcmMnKTtcbiAgICB9XG4gICAgaWYgKCFpc0Z1bmN0aW9uKGNhbGxiYWNrKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdUaGUgc2Vjb25kIGFyZ3VtZW50IG11c3QgYmUgZnVuY3Rpb24gdHlwZScpO1xuICAgIH1cblxuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLmFkZEZvbnQoZm9udCwgY2FsbGJhY2spO1xuICB9O1xuXG4gIHN0b3BFeHBvc3VyZSA9IHRoaXMuZ2V0QXBwKCkuX2FwaUxpc3RbJ3N0b3BFeHBvc3VyZSddIGFzIChvcHRpb25zPzoge1xuICAgIHNlbmRFdmVudDogYm9vbGVhbjtcbiAgfSkgPT4gdm9pZDtcblxuICBzZXRPYnNlcnZlckZyYW1lUmF0ZSA9IHRoaXMuZ2V0QXBwKCkuX2FwaUxpc3RbXG4gICAgJ3NldE9ic2VydmVyRnJhbWVSYXRlJ1xuICBdIGFzIChvcHRpb25zPzogeyBmb3JQYWdlUmVjdD86IG51bWJlcjsgZm9yRXhwb3N1cmVDaGVjaz86IG51bWJlciB9KSA9PiB2b2lkO1xuXG4gIHBlcmZvcm1hbmNlOiBQZXJmb3JtYW5jZSA9IHRoaXMuZ2V0QXBwKCkucGVyZm9ybWFuY2U7XG5cbiAgYmVmb3JlUHVibGlzaEV2ZW50ID0gdGhpcy5nZXRBcHAoKS5fYW9wTWFuYWdlci5fYmVmb3JlUHVibGlzaEV2ZW50O1xuXG4gIGRpc3BhdGNoU2Vzc2lvblN0b3JhZ2VFdmVudChldmVudDogTWVzc2FnZUV2ZW50KTogdm9pZCB7XG4gICAgdmFyIGV2ZW50UmVzdWx0ID0gdGhpcy5nZXRDb3JlQ29udGV4dCgpLmRpc3BhdGNoRXZlbnQoZXZlbnQpO1xuXG4gICAgLy8gSW4gTHlueFZpZXcsIHRoZSBldmVudCBoYXMgYmVlbiBzdWNlc3NmdWxseSBoYW5kbGVkIGJ5IGBDb3JlQ29udGV4dGAuXG4gICAgaWYgKGV2ZW50UmVzdWx0ID09IDApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBJbiBydW50aW1lIHN0YW5kYWxvbmUgbW9kZSwgcnVudGltZSBjYW5ub3QgZGlzcGF0Y2ggZXZlbnQgdG8gYENvcmVDb250ZXh0YCxcbiAgICAvLyBmYWxsYmFjayB0byBgSlNDb250ZXh0YCBzbyB0aGF0IHJ1bnRpbWUgY2FuIGhhbmRsZSBzZXNzaW9uIHN0b3JhZ2UgZXZlbnRzXG4gICAgLy8gYnkgaXRzZWxmLlxuICAgIHRoaXMuZ2V0SlNDb250ZXh0KCkuZGlzcGF0Y2hFdmVudChldmVudCk7XG4gIH1cblxuICAvLyBzZXNzaW9uU3RvcmFnZSBBcGlcbiAgc2V0U2Vzc2lvblN0b3JhZ2VJdGVtID0gPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuZGlzcGF0Y2hTZXNzaW9uU3RvcmFnZUV2ZW50KHtcbiAgICAgIHR5cGU6IE1lc3NhZ2VFdmVudFR5cGUuRVZFTlRfU0VUX1NFU1NJT05fU1RPUkFHRSxcbiAgICAgIGRhdGE6IHtcbiAgICAgICAga2V5LFxuICAgICAgICB2YWx1ZSxcbiAgICAgIH0sXG4gICAgfSk7XG4gIH07XG5cbiAgZ2V0U2Vzc2lvblN0b3JhZ2VJdGVtID0gPFQ+KFxuICAgIGtleTogc3RyaW5nLFxuICAgIGNhbGxiYWNrOiAodmFsdWU6IFQpID0+IHZvaWRcbiAgKTogdm9pZCA9PiB7XG4gICAgLy8gVE9ETyhuaWhhby5yb3lhbCk6IHJlZmFjdG9yIHRvIGRpc3BhdGNoRXZlbnQgYWZ0ZXIgQXBpQ2FsbGJhY2sgc3VwcG9ydGVkLlxuICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkuZ2V0U2Vzc2lvblN0b3JhZ2VJdGVtKGtleSwgY2FsbGJhY2spO1xuICB9O1xuXG4gIHN1YnNjcmliZVNlc3Npb25TdG9yYWdlID0gPFQ+KFxuICAgIGtleTogc3RyaW5nLFxuICAgIGNhbGxiYWNrOiAodmFsdWU6IFQpID0+IHZvaWRcbiAgKTogbnVtYmVyID0+IHtcbiAgICAvLyBUT0RPKG5paGFvLnJveWFsKTogcmVmYWN0b3IgdG8gZGlzcGF0Y2hFdmVudCBhZnRlciBBcGlDYWxsYmFjayBzdXBwb3J0ZWQuXG4gICAgbGV0IGxpc3RlbmVySWQgPSBMeW54Ll9fcmVnaXN0ZXJTaGFyZWREYXRhQ291bnRlcisrO1xuICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkuc3Vic2NyaWJlU2Vzc2lvblN0b3JhZ2Uoa2V5LCBsaXN0ZW5lcklkLCBjYWxsYmFjayk7XG4gICAgcmV0dXJuIGxpc3RlbmVySWQ7XG4gIH07XG5cbiAgdW5zdWJzY3JpYmVTZXNzaW9uU3RvcmFnZSA9IChrZXk6IHN0cmluZywgbGlzdGVuZXJJZDogbnVtYmVyKSA9PiB7XG4gICAgdGhpcy5kaXNwYXRjaFNlc3Npb25TdG9yYWdlRXZlbnQoe1xuICAgICAgdHlwZTogTWVzc2FnZUV2ZW50VHlwZS5FVkVOVF9VTlNVQlNDUklCRV9TRVNTSU9OX1NUT1JBR0UsXG4gICAgICBkYXRhOiB7XG4gICAgICAgIGtleSxcbiAgICAgICAgbGlzdGVuZXJJZCxcbiAgICAgIH0sXG4gICAgfSk7XG4gIH07XG5cbiAgZ2V0RGV2dG9vbCA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldERldnRvb2w7XG4gIGdldENvcmVDb250ZXh0ID0gdGhpcy5nZXROYXRpdmVMeW54KCkuZ2V0Q29yZUNvbnRleHQ7XG4gIGdldEpTQ29udGV4dCA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldEpTQ29udGV4dDtcbiAgZ2V0VUlDb250ZXh0ID0gdGhpcy5nZXROYXRpdmVMeW54KCkuZ2V0VUlDb250ZXh0O1xuICBnZXROYXRpdmUgPSB0aGlzLmdldE5hdGl2ZUx5bngoKS5nZXROYXRpdmU7XG4gIGdldEVuZ2luZSA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldEVuZ2luZTtcblxuICBnZXRDdXN0b21TZWN0aW9uU3luYyA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmdldEN1c3RvbVNlY3Rpb25TeW5jO1xuXG4gIGFjY2Vzc2liaWxpdHlBbm5vdW5jZSA9IHRoaXMuZ2V0TmF0aXZlQXBwKCkubmF0aXZlTW9kdWxlUHJveHlcbiAgICAuTHlueEFjY2Vzc2liaWxpdHlNb2R1bGU/LmFjY2Vzc2liaWxpdHlBbm5vdW5jZTtcblxuICByZXF1ZXN0UmVzb3VyY2VQcmVmZXRjaCA9IChcbiAgICBkYXRhOiBSZXNvdXJjZVByZWZldGNoRGF0YSxcbiAgICBjYWxsYmFjazogKHJlczogUmVzb3VyY2VQcmVmZXRjaFJlc3VsdCkgPT4gdm9pZCxcbiAgICBjb25maWc/OiBSZXNvdXJjZVByZWZldGNoQ29uZmlnXG4gICk6IHZvaWQgPT4ge1xuICAgIGlmICghaXNPYmplY3QoZGF0YSkgfHwgIUFycmF5LmlzQXJyYXkoZGF0YS5kYXRhKSkge1xuICAgICAgY29uc3QgcmVzID0ge1xuICAgICAgICBjb2RlOiAzMjEwMSxcbiAgICAgICAgbXNnOlxuICAgICAgICAgIFwiUGFyYW1ldGVycyBlcnJvciBpbiBMeW54IHJlc291cmNlIHByZWZldGNoIG1vZHVsZSEgVmFsdWUgb2YgJ2RhdGEnIHNob3VsZCBiZSBhbiBhcnJheS5cIixcbiAgICAgICAgZGV0YWlsczogW10sXG4gICAgICB9O1xuICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgIGNhbGxiYWNrKHJlcyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChcbiAgICAgIGNvbmZpZyAmJlxuICAgICAgKCFOdW1iZXIuaXNJbnRlZ2VyKGNvbmZpZy5hd2FpdFRpbWVvdXQpIHx8IGNvbmZpZy5hd2FpdFRpbWVvdXQgPD0gMClcbiAgICApIHtcbiAgICAgIGNvbmZpZyA9IHsgLi4uY29uZmlnLCBhd2FpdFRpbWVvdXQ6IDYwMDAwIH07XG4gICAgfVxuICAgIGNvbnN0IG5hdGl2ZU1ldGhvZCA9IHRoaXMuZ2V0TmF0aXZlQXBwKCkubmF0aXZlTW9kdWxlUHJveHlcbiAgICAgIC5MeW54UmVzb3VyY2VNb2R1bGU/LnJlcXVlc3RSZXNvdXJjZVByZWZldGNoO1xuICAgIGlmIChuYXRpdmVNZXRob2QpIHtcbiAgICAgIG5hdGl2ZU1ldGhvZChkYXRhLCBjYWxsYmFjaywgY29uZmlnID8/IHt9KTtcbiAgICB9XG4gIH07XG5cbiAgY2FuY2VsUmVzb3VyY2VQcmVmZXRjaCA9IHRoaXMuZ2V0TmF0aXZlQXBwKCkubmF0aXZlTW9kdWxlUHJveHlcbiAgICAuTHlueFJlc291cmNlTW9kdWxlPy5jYW5jZWxSZXNvdXJjZVByZWZldGNoO1xuXG4gIHNldFNoYXJlZERhdGEgPSAoZGF0YUtleTogc3RyaW5nLCBkYXRhVmFsOiB1bmtub3duKTogdm9pZCA9PiB7XG4gICAgbmF0aXZlR2xvYmFsLnNoYXJlZERhdGFbZGF0YUtleV0gPSBkYXRhVmFsO1xuICAgIGxldCB2YXJpYWJsZSA9IHt9O1xuICAgIHZhcmlhYmxlW2RhdGFLZXldID0gZGF0YVZhbDtcbiAgICBuYXRpdmVHbG9iYWwuc2hhcmVEYXRhU3ViamVjdC5ub3RpZnlEYXRhQ2hhbmdlKHZhcmlhYmxlKTtcbiAgfTtcblxuICBnZXRTaGFyZWREYXRhID0gPFQgPSB1bmtub3duPihkYXRhS2V5OiBzdHJpbmcpOiBUID0+IHtcbiAgICBsZXQgZGF0YSA9IG5hdGl2ZUdsb2JhbC5zaGFyZWREYXRhW2RhdGFLZXldO1xuICAgIGlmIChOT0RFX0VOViA9PT0gJ2RldmVsb3BtZW50Jykge1xuICAgICAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICBkYXRhID0gdGhpcy5nZXRBcHAoKS5OYXRpdmVNb2R1bGVzLkx5bnhSZWNvcmRlclJlcGxheURhdGFNb2R1bGU/LmdldFNoYXJlZERhdGEoXG4gICAgICAgICAgZGF0YUtleVxuICAgICAgICApLnZhbHVlO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5nZXROYXRpdmVBcHAoKS5yZWNvcmRTaGFyZWREYXRhKGRhdGFLZXksIGRhdGEpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZGF0YTtcbiAgfTtcblxuICByZWdpc3RlclNoYXJlZERhdGFPYnNlcnZlciA9IDxUPihjYWxsYmFjazogKGRhdGE6IFQpID0+IHZvaWQpOiB2b2lkID0+XG4gICAgbmF0aXZlR2xvYmFsLnNoYXJlRGF0YVN1YmplY3QucmVnaXN0ZXJPYnNlcnZlcihjYWxsYmFjayk7XG5cbiAgcmVtb3ZlU2hhcmVkRGF0YU9ic2VydmVyID0gPFQ+KGNhbGxiYWNrOiAoZGF0YTogVCkgPT4gdm9pZCk6IHZvaWQgPT5cbiAgICBuYXRpdmVHbG9iYWwuc2hhcmVEYXRhU3ViamVjdC5yZW1vdmVPYnNlcnZlcihjYWxsYmFjayk7XG5cbiAgdHJpZ2dlckxlcHVzR2xvYmFsRXZlbnQgPSAoZXZlbnQ6IHN0cmluZywgcGFyYW1zOiBSZWNvcmQ8YW55LCBhbnk+KTogdm9pZCA9PlxuICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkudHJpZ2dlckxlcHVzR2xvYmFsRXZlbnQoZXZlbnQsIHBhcmFtcyk7XG5cbiAgLy8gZm9yIHJlbG9hZFxuICByZWxvYWQgPSAodmFsdWU6IG9iamVjdCwgY2FsbGJhY2s6ICgpID0+IHZvaWQpID0+IHtcbiAgICB0aGlzLmdldE5hdGl2ZUx5bngoKS5yZWxvYWQodmFsdWUsIGNhbGxiYWNrKTtcbiAgfTtcblxuICBzdGFydFJlY29yZGluZyA9ICh2YWx1ZTogb2JqZWN0KSA9PiB7XG4gICAgdGhpcy5nZXROYXRpdmVMeW54KCkuc3RhcnRSZWNvcmRpbmcodmFsdWUpO1xuICB9O1xuXG4gIHN0b3BSZWNvcmRpbmcgPSAodmFsdWU6IG9iamVjdCkgPT4ge1xuICAgIHRoaXMuZ2V0TmF0aXZlTHlueCgpLnN0b3BSZWNvcmRpbmcodmFsdWUpO1xuICB9O1xuXG4gIGNyZWF0ZUludGVyc2VjdGlvbk9ic2VydmVyOiBDcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlckZ1bmM7XG5cbiAgZmV0Y2hEeW5hbWljQ29tcG9uZW50ID0gKFxuICAgIHVybDogc3RyaW5nLFxuICAgIG9wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT4sXG4gICAgY2FsbGJhY2s6IChyZXM6IHsgY29kZTogbnVtYmVyIH0pID0+IHZvaWQsXG4gICAgaWQ6IHN0cmluZ1tdXG4gICkgPT4gdGhpcy5nZXROYXRpdmVMeW54KCkuZmV0Y2hEeW5hbWljQ29tcG9uZW50KHVybCwgb3B0aW9ucywgY2FsbGJhY2ssIGlkKTtcblxuICAvLyBXcmFwcGVyIFF1ZXJ5Q29tcG9uZW50IHRvIGRlY2lkZSBpZiBjb21wb25lbnQgaGFzIGxvYWRlZC5cbiAgUXVlcnlDb21wb25lbnQgPSAoc291cmNlOiBzdHJpbmcsIGNhbGxiYWNrOiAocmVzdWx0OiBhbnkpID0+IHZvaWQpID0+IHtcbiAgICBjb25zdCBpbm5lckludm9rZUNhbGxiYWNrID0gKCkgPT4ge1xuICAgICAgY2FsbGJhY2soe1xuICAgICAgICBjb2RlOiAwLFxuICAgICAgICBkYXRhOiB7IHVybDogc291cmNlLCBzeW5jOiB0cnVlLCBlcnJvcl9tZXNzYWdlOiAnJywgbW9kZTogJ2NhY2hlJyB9LFxuICAgICAgICBkZXRhaWw6IHsgc2NoZW1hOiBzb3VyY2UsIGNhY2hlOiBmYWxzZSwgZXJyTXNnOiAnJyB9LFxuICAgICAgfSk7XG4gICAgfTtcbiAgICAvLyBpZiBkeW5hbWljIGNvbXBvbmV0IGhhcyBiZWVuIHJlYWR5IGluIGJhY2tncm91bmQgdGhyZWFkLCBjYWxsYmFjayBkaXJlY3RseVxuICAgIGlmICh0aGlzLmdldEFwcCgpLmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0Lmhhcyhzb3VyY2UpKSB7XG4gICAgICBpbm5lckludm9rZUNhbGxiYWNrKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIGlmIGR5bmFtaWMgY29tcG9uZXQgaGFzIGJlZW4gcmVhZHkgaW4gbWFpbiB0aHJlYWQsIGxvYWREeW5hbWljQ29tcG9uZW50IGFuZCBjYWxsYmFjayBkaXJlY3RseVxuICAgIGNvbnN0IGlubmVyQ2FsbGJhY2sgPSAocmVzdWx0OiBhbnkpID0+IHtcbiAgICAgIGlmIChyZXN1bHQuX19oYXNSZWFkeSA9PT0gdHJ1ZSkge1xuICAgICAgICBuYXRpdmVHbG9iYWwubG9hZER5bmFtaWNDb21wb25lbnQodGhpcy5nZXRBcHAoKSwgc291cmNlKTtcbiAgICAgICAgaW5uZXJJbnZva2VDYWxsYmFjaygpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FsbGJhY2socmVzdWx0KTtcbiAgICAgIH1cbiAgICB9O1xuICAgIC8vIHF1ZXJ5IGNvbXBvbmV0XG4gICAgdGhpcy5nZXROYXRpdmVMeW54KCkuUXVlcnlDb21wb25lbnQoc291cmNlLCBpbm5lckNhbGxiYWNrKTtcbiAgfTtcblxuICBsb2FkRHluYW1pY0NvbXBvbmVudDogTG9hZER5bmFtaWNDb21wb25lbnRGdW5jID0gKFxuICAgIGlkT3JVcmw6IHN0cmluZyB8IHN0cmluZ1tdLFxuICAgIHVybE9yT3B0aW9ucz86IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIGFueT4sXG4gICAgb3B0aW9uczogUmVjb3JkPHN0cmluZywgYW55PiA9IHt9XG4gICk6IFByb21pc2U8XG4gICAgTG9hZER5bmFtaWNDb21wb25lbnRTdWNjZXNzUmVzdWx0IHwgTG9hZER5bmFtaWNDb21wb25lbnRGYWlsZWRSZXN1bHRcbiAgPiA9PiB7XG4gICAgcmV0dXJuIG5ldyB0aGlzLlByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgLy8gbGVnYWwgcGFyYW0gdHlwZXM6XG4gICAgICAvLyAwLiAodXJsOiBzdHJpbmcsID9vcHRpb25zKVxuICAgICAgLy8gMS4gKGlkOiBzdHJpbmcsIHVybDogc3RyaW5nLCA/b3B0aW9ucylcbiAgICAgIC8vIDIuIChpZHM6IHN0cmluZ1tdLCB1cmw6IHN0cmluZywgP29wdGlvbnMpXG4gICAgICBsZXQgaWRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgbGV0IHVybDogc3RyaW5nO1xuICAgICAgaWYgKEFycmF5LmlzQXJyYXkoaWRPclVybCkpIHtcbiAgICAgICAgaWRzID0gaWRPclVybDtcbiAgICAgICAgdXJsID0gdXJsT3JPcHRpb25zIGFzIHN0cmluZztcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHVybE9yT3B0aW9ucyA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgaWRzID0gW2lkT3JVcmxdO1xuICAgICAgICB1cmwgPSB1cmxPck9wdGlvbnM7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmwgPSBpZE9yVXJsO1xuICAgICAgICBvcHRpb25zID0gdXJsT3JPcHRpb25zO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZ2V0QXBwKCkubG9hZGVkRHluYW1pY0NvbXBvbmVudHNTZXQuaGFzKHVybCkpIHtcbiAgICAgICAgLy8gaW52b2tlIGRpcmVjdGx5XG4gICAgICAgIHJlc29sdmUoe1xuICAgICAgICAgIGNvZGU6IDAsXG4gICAgICAgICAgZGF0YTogeyB1cmw6IHVybCwgc3luYzogZmFsc2UsIGVycm9yX21lc3NhZ2U6ICcnLCBtb2RlOiAnbm9ybWFsJyB9LFxuICAgICAgICAgIGRldGFpbDogeyBzY2hlbWE6IHVybCwgY2FjaGU6IGZhbHNlLCBlcnJNc2c6ICcnIH0sXG4gICAgICAgIH0gYXMgTG9hZER5bmFtaWNDb21wb25lbnRTdWNjZXNzUmVzdWx0KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmdldE5hdGl2ZUx5bngoKS5mZXRjaER5bmFtaWNDb21wb25lbnQoXG4gICAgICAgIHVybCxcbiAgICAgICAgb3B0aW9ucyxcbiAgICAgICAgKHJlcykgPT4ge1xuICAgICAgICAgIGlmIChyZXMgJiYgcmVzLmNvZGUgPT0gMCkge1xuICAgICAgICAgICAgcmVzb2x2ZShyZXMgYXMgTG9hZER5bmFtaWNDb21wb25lbnRTdWNjZXNzUmVzdWx0KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmVqZWN0KHJlcyk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBpZHNcbiAgICAgICk7XG4gICAgfSk7XG4gIH07XG5cbiAgZmV0Y2ggPSAoaW5wdXQ6IFJlcXVlc3RJbmZvLCBpbml0PzogUmVxdWVzdEluaXQpOiBQcm9taXNlPFJlc3BvbnNlPiA9PiB7XG4gICAgcmV0dXJuIG5ldyB0aGlzLlByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgY29uc3QgcmVxdWVzdCA9IG5ldyBuYXRpdmVHbG9iYWwuUmVxdWVzdChpbnB1dCwgaW5pdCk7XG4gICAgICBjb25zdCBzaWduYWwgPSByZXF1ZXN0LnNpZ25hbDtcbiAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkge1xuICAgICAgICByZXR1cm4gcmVqZWN0KHNpZ25hbC5yZWFzb24pO1xuICAgICAgfVxuXG4gICAgICBzaWduYWwuYWRkRXZlbnRMaXN0ZW5lcignYWJvcnQnLCAoZXZlbnQpID0+IHtcbiAgICAgICAgcmVqZWN0KHNpZ25hbC5yZWFzb24pO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmcgPSB0aGlzLmdldEFwcCgpLnBhcmFtc1xuICAgICAgICA/LnBhZ2VDb25maWdTdWJzZXQ/LmVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmc7XG4gICAgICByZXF1ZXN0Lmx5bnhFeHRlbnNpb25bXG4gICAgICAgICdlbmFibGVGZXRjaEFQSVN0YW5kYXJkU3RyZWFtaW5nJ1xuICAgICAgXSA9IGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmc7XG4gICAgICBjb25zdCBmZXRjaEFyZyA9IHtcbiAgICAgICAgbWV0aG9kOiByZXF1ZXN0Lm1ldGhvZCxcbiAgICAgICAgdXJsOiByZXF1ZXN0LnVybCxcbiAgICAgICAgb3JpZ2luOiB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fcGFnZVVybCxcbiAgICAgICAgaGVhZGVyczogT2JqZWN0LmZyb21FbnRyaWVzKHJlcXVlc3QuaGVhZGVycy5lbnRyaWVzKCkpLFxuICAgICAgICBib2R5OiByZXF1ZXN0Ll9hcnJheUJ1ZmZlcixcbiAgICAgICAgbHlueEV4dGVuc2lvbjogcmVxdWVzdC5seW54RXh0ZW5zaW9uLFxuICAgICAgfTtcbiAgICAgIGNvbnN0IHVzZVN0cmVhbWluZyA9XG4gICAgICAgIHJlcXVlc3QubHlueEV4dGVuc2lvblsndXNlU3RyZWFtaW5nJ10gfHxcbiAgICAgICAgZW5hYmxlRmV0Y2hBUElTdGFuZGFyZFN0cmVhbWluZztcbiAgICAgIHRoaXMuZ2V0QXBwKCkuTmF0aXZlTW9kdWxlcy5MeW54RmV0Y2hNb2R1bGUuZmV0Y2goXG4gICAgICAgIGZldGNoQXJnLFxuICAgICAgICAocmVzcG9uc2U6IGFueSkgPT4ge1xuICAgICAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3Qgc3RyZWFtaW5nQm9keVJlY2VpdmVyID0gbmV3ICh0aGlzLmdldEFwcCgpLl9SZWFkYWJsZVN0cmVhbUNsYXNzKSgpO1xuXG4gICAgICAgICAgICBjb25zdCByZXNwID0gbmV3IG5hdGl2ZUdsb2JhbC5SZXNwb25zZShcbiAgICAgICAgICAgICAgdXNlU3RyZWFtaW5nID8gc3RyZWFtaW5nQm9keVJlY2VpdmVyIDogcmVzcG9uc2UuYm9keSxcbiAgICAgICAgICAgICAgcmVzcG9uc2UsXG4gICAgICAgICAgICAgIGVuYWJsZUZldGNoQVBJU3RhbmRhcmRTdHJlYW1pbmdcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGlmICh1c2VTdHJlYW1pbmcpIHtcbiAgICAgICAgICAgICAgY29uc3QgaWQgPSByZXNwLmx5bnhFeHRlbnNpb25bJ3N0cmVhbWluZ0lkJ107XG4gICAgICAgICAgICAgIHRoaXMuZ2V0QXBwKCkuR2xvYmFsRXZlbnRFbWl0dGVyLmFkZExpc3RlbmVyKFxuICAgICAgICAgICAgICAgIGlkLFxuICAgICAgICAgICAgICAgIChyZXN1bHQ6IGFueSkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgZXZlbnQgPSByZXN1bHQuZXZlbnQ7XG4gICAgICAgICAgICAgICAgICBpZiAoZXZlbnQgPT09ICdvbkRhdGEnKSB7XG4gICAgICAgICAgICAgICAgICAgIHN0cmVhbWluZ0JvZHlSZWNlaXZlci5vbkRhdGEocmVzdWx0LmRhdGEpO1xuICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudCA9PT0gJ29uRW5kJykge1xuICAgICAgICAgICAgICAgICAgICBzdHJlYW1pbmdCb2R5UmVjZWl2ZXIub25FbmQoKTtcbiAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQgPT09ICdvbkVycm9yJykge1xuICAgICAgICAgICAgICAgICAgICBzdHJlYW1pbmdCb2R5UmVjZWl2ZXIub25FcnJvcihyZXN1bHQuZXJyb3IpO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlc29sdmUocmVzcCk7XG4gICAgICAgICAgfSBjYXRjaCAoXykge1xuICAgICAgICAgICAgLy8gQ2F0Y2hlcyBhbnkgZXhjZXB0aW9uIHRoYXQgbWlnaHQgbGVhZCB0byBhIGZhaWx1cmUgaW5cbiAgICAgICAgICAgIC8vIGNyZWF0aW5nIGEgUmVzcG9uc2UgYW5kIHRocm93cyB0aGUgZXJyb3IgdXNpbmcgYHJlamVjdGAsXG4gICAgICAgICAgICAvLyBlbmFibGluZyB0aGUgZnJvbnRlbmQgdG8gaGFuZGxlIHRoZSBlcnJvci5cbiAgICAgICAgICAgIHJlamVjdChuZXcgVHlwZUVycm9yKHJlc3BvbnNlLnN0YXR1c1RleHQpKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnJvcjogYW55KSA9PiB7XG4gICAgICAgICAgaWYgKHNpZ25hbC5hYm9ydGVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIHJlamVjdChuZXcgVHlwZUVycm9yKGVycm9yLm1lc3NhZ2UpKTtcbiAgICAgICAgfVxuICAgICAgKTtcbiAgICB9KTtcbiAgfTtcblxuICBFdmVudFNvdXJjZSA9IGNyZWF0ZUV2ZW50U291cmNlKHRoaXMuZmV0Y2gpO1xuXG4gIGdldCBSZWFkYWJsZVN0cmVhbSgpIHtcbiAgICByZXR1cm4gdGhpcy5nZXRBcHAoKS5fUmVhZGFibGVTdHJlYW1DbGFzcztcbiAgfVxuXG4gIGNyZWF0ZVNlbGVjdG9yUXVlcnkgPSAoY29tcG9uZW50Pzogc3RyaW5nKTogU2VsZWN0b3JRdWVyeSA9PiB7XG4gICAgcmV0dXJuIFNlbGVjdG9yUXVlcnkubmV3RW1wdHlRdWVyeShcbiAgICAgIHtcbiAgICAgICAgbmF0aXZlQXBwOiB0aGlzLmdldE5hdGl2ZUFwcCgpLFxuICAgICAgICBseW54OiB0aGlzLFxuICAgICAgfSxcbiAgICAgIGNvbXBvbmVudFxuICAgICk7XG4gIH07XG5cbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lID0gKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PlxuICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkucmVxdWVzdEFuaW1hdGlvbkZyYW1lKGNhbGxiYWNrKTtcblxuICBjYW5jZWxBbmltYXRpb25GcmFtZSA9IChhbmltYXRpb25JZDogbnVtYmVyKSA9PlxuICAgIHRoaXMuZ2V0TmF0aXZlQXBwKCkuY2FuY2VsQW5pbWF0aW9uRnJhbWUoYW5pbWF0aW9uSWQpO1xuXG4gIHF1ZXVlTWljcm90YXNrKGNhbGxiYWNrOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5nZXROYXRpdmVMeW54KCkucXVldWVNaWNyb3Rhc2soY2FsbGJhY2spO1xuICB9XG5cbiAgbG9hZFNjcmlwdCA9IDxMb2FkU2NyaXB0Pig8VD4oXG4gICAgdXJsOiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IHsgYnVuZGxlTmFtZT86IHN0cmluZzsgdXNlTW9kdWxlV3JhcHBlcj86IGJvb2xlYW4gfVxuICApOiBUID0+IHtcbiAgICBjb25zdCB7IGJ1bmRsZU5hbWUgPSBERUZBVUxUX0VOVFJZIH0gPSBvcHRpb25zO1xuICAgIGNvbnN0IGNhY2hlS2V5ID0gYnVuZGxlTmFtZSArICc6JyArIHVybDtcbiAgICBpZiAodGhpcy5sb2FkU2NyaXB0LmNhY2hlW2NhY2hlS2V5XSkge1xuICAgICAgcmV0dXJuIHRoaXMubG9hZFNjcmlwdC5jYWNoZVtjYWNoZUtleV0gYXMgVDtcbiAgICB9XG4gICAgY29uc3QgZXhwb3J0cyA9IHRoaXMuZ2V0QXBwKCkubG9hZFNjcmlwdDxUPih1cmwsIG9wdGlvbnMpO1xuICAgIHRoaXMubG9hZFNjcmlwdC5jYWNoZVtjYWNoZUtleV0gPSBleHBvcnRzO1xuICAgIHJldHVybiBleHBvcnRzO1xuICB9KTtcblxuICBmZXRjaEJ1bmRsZSA9IHRoaXMuZ2V0TmF0aXZlTHlueCgpLmZldGNoQnVuZGxlO1xuXG4gIF9fYWRkUmVwb3J0ZXJDdXN0b21JbmZvID0gKGluZm86IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiB2b2lkID0+IHtcbiAgICB0aGlzLmdldE5hdGl2ZUFwcCgpLl9fYWRkUmVwb3J0ZXJDdXN0b21JbmZvKGluZm8pO1xuICB9O1xuXG4gIGdldE1vZHVsZUxvYWRlciA9ICgpOiBMeW54TW9kdWxlTG9hZGVyID0+IHtcbiAgICByZXR1cm4gbmF0aXZlR2xvYmFsWyduYXBpTG9hZGVyT25SVCcgKyB0aGlzLmdldEFwcCgpLm5hdGl2ZUFwcElkXTtcbiAgfTtcblxuICBjcmVhdGVBbmltYXRpb24gPSAoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBrZXlmcmFtZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+LFxuICAgIG9wdGlvbnM6IFJlY29yZDxzdHJpbmcsIGFueT5cbiAgKSA9PiB7XG4gICAgcmV0dXJuIG5ldyBBbmltYXRpb25WMihpZCwga2V5ZnJhbWVzLCBvcHRpb25zKTtcbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5leHBvcnQgaW50ZXJmYWNlIFRleHRJbmZvIHtcbiAgZm9udFNpemU6IHN0cmluZztcbiAgZm9udEZhbWlseT86IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBUZXh0TWV0cmljcyB7XG4gIHdpZHRoOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBUZXh0SW5mb01hbmFnZXIge1xuICBwcml2YXRlIHJlYWRvbmx5IF9uYXRpdmVNb2R1bGVzOiBhbnk7XG4gIHByaXZhdGUgX3RleHRJbmZvTW9kdWxlOiBhbnkgPSB1bmRlZmluZWQ7XG5cbiAgY29uc3RydWN0b3IobmF0aXZlTW9kdWxlczogb2JqZWN0KSB7XG4gICAgdGhpcy5fbmF0aXZlTW9kdWxlcyA9IG5hdGl2ZU1vZHVsZXM7XG4gIH1cblxuICBnZXRUZXh0SW5mbyA9IChwYXJhbTogYW55LCBvcHRpb25zPzogVGV4dEluZm8pOiBUZXh0TWV0cmljcyA9PiB7XG4gICAgaWYgKHRoaXMuX3RleHRJbmZvTW9kdWxlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHRoaXMuX3RleHRJbmZvTW9kdWxlID0gdGhpcy5fbmF0aXZlTW9kdWxlcy5MeW54VGV4dEluZm9Nb2R1bGU7XG4gICAgfVxuICAgIGlmICh0aGlzLl90ZXh0SW5mb01vZHVsZSAmJiB0aGlzLl90ZXh0SW5mb01vZHVsZS5nZXRUZXh0SW5mbykge1xuICAgICAgcmV0dXJuIHRoaXMuX3RleHRJbmZvTW9kdWxlLmdldFRleHRJbmZvKHBhcmFtLCBvcHRpb25zKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgd2lkdGg6IHBhcmFtLmxlbmd0aCxcbiAgICAgIH07XG4gICAgfVxuICB9O1xufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmV4cG9ydCBjbGFzcyBFeHBvc3VyZU1hbmFnZXIge1xuICBwcml2YXRlIHJlYWRvbmx5IF9uYXRpdmVNb2R1bGVzOiBhbnk7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2V4cG9zdXJlTW9kdWxlOiBhbnk7XG5cbiAgY29uc3RydWN0b3IobmF0aXZlTW9kdWxlczogb2JqZWN0KSB7XG4gICAgdGhpcy5fbmF0aXZlTW9kdWxlcyA9IG5hdGl2ZU1vZHVsZXM7XG4gICAgdGhpcy5fZXhwb3N1cmVNb2R1bGUgPSB0aGlzLl9uYXRpdmVNb2R1bGVzLkx5bnhFeHBvc3VyZU1vZHVsZTtcbiAgfVxuXG4gIHJlc3VtZUV4cG9zdXJlID0gKCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX2V4cG9zdXJlTW9kdWxlLnJlc3VtZUV4cG9zdXJlKCk7XG4gIH07XG5cbiAgc3RvcEV4cG9zdXJlID0gKG9wdGlvbnM/OiB7IHNlbmRFdmVudD86IGJvb2xlYW4gfSk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX2V4cG9zdXJlTW9kdWxlLnN0b3BFeHBvc3VyZShvcHRpb25zKTtcbiAgfTtcblxuICBzZXRPYnNlcnZlckZyYW1lUmF0ZSA9IChvcHRpb25zPzoge1xuICAgIGZvclBhZ2VSZWN0PzogbnVtYmVyO1xuICAgIGZvckV4cG9zdXJlQ2hlY2s/OiBudW1iZXI7XG4gIH0pOiB2b2lkID0+IHtcbiAgICB0aGlzLl9leHBvc3VyZU1vZHVsZS5zZXRPYnNlcnZlckZyYW1lUmF0ZShvcHRpb25zKTtcbiAgfTtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgeyBJbnRlcnNlY3Rpb25PYnNlcnZlciBhcyBJSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgfSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUge1xuICBjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlcjogRnVuY3Rpb247XG4gIHJlbGF0aXZlVG86IEZ1bmN0aW9uO1xuICByZWxhdGl2ZVRvVmlld3BvcnQ6IEZ1bmN0aW9uO1xuICByZWxhdGl2ZVRvU2NyZWVuOiBGdW5jdGlvbjtcbiAgb2JzZXJ2ZTogRnVuY3Rpb247XG4gIGRpc2Nvbm5lY3Q6IEZ1bmN0aW9uO1xufVxuXG5jbGFzcyBJbnRlcnNlY3Rpb25PYnNlcnZhdGlvblRhcmdldCB7XG4gIHByaXZhdGUgcmVhZG9ubHkgX3NlbGVjdG9yOiBzdHJpbmc7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2NhbGxiYWNrOiBGdW5jdGlvbjtcblxuICBjb25zdHJ1Y3RvcihzZWxlY3Rvcjogc3RyaW5nLCBjYWxsYmFjazogRnVuY3Rpb24pIHtcbiAgICB0aGlzLl9zZWxlY3RvciA9IHNlbGVjdG9yO1xuICAgIHRoaXMuX2NhbGxiYWNrID0gY2FsbGJhY2s7XG4gIH1cblxuICBpbnZva2VDYWxsYmFjayhkYXRhOiBvYmplY3QpOiB2b2lkIHtcbiAgICB0aGlzLl9jYWxsYmFjayhkYXRhKTtcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgaW1wbGVtZW50cyBJSW50ZXJzZWN0aW9uT2JzZXJ2ZXIge1xuICBwcml2YXRlIHJlYWRvbmx5IF9pZDogbnVtYmVyO1xuICBwcml2YXRlIHJlYWRvbmx5IF9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZTogSW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGU7XG4gIHByaXZhdGUgcmVhZG9ubHkgX21hbmFnZXI6IEludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlcjtcbiAgcHJpdmF0ZSByZWFkb25seSBfb2JzZXJ2YXRpb25UYXJnZXRzOiBJbnRlcnNlY3Rpb25PYnNlcnZhdGlvblRhcmdldFtdO1xuICBwcml2YXRlIHJlYWRvbmx5IF9kZWZhdWx0TWFyZ2luczogb2JqZWN0O1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGlkOiBudW1iZXIsXG4gICAgaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGU6IEludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLFxuICAgIG1hbmFnZXI6IEludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlclxuICApIHtcbiAgICB0aGlzLl9pZCA9IGlkO1xuICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlID0gaW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGU7XG4gICAgdGhpcy5fbWFuYWdlciA9IG1hbmFnZXI7XG4gICAgdGhpcy5fb2JzZXJ2YXRpb25UYXJnZXRzID0gW107XG4gICAgdGhpcy5fZGVmYXVsdE1hcmdpbnMgPSB7XG4gICAgICBsZWZ0OiAwLFxuICAgICAgcmlnaHQ6IDAsXG4gICAgICB0b3A6IDAsXG4gICAgICBib3R0b206IDAsXG4gICAgfTtcbiAgfVxuXG4gIHJlbGF0aXZlVG8oc2VsZWN0b3I6IHN0cmluZywgbWFyZ2lucz86IHt9KTogSW50ZXJzZWN0aW9uT2JzZXJ2ZXIge1xuICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLnJlbGF0aXZlVG8oXG4gICAgICB0aGlzLl9pZCxcbiAgICAgIHNlbGVjdG9yLFxuICAgICAgbWFyZ2lucyB8fCB0aGlzLl9kZWZhdWx0TWFyZ2luc1xuICAgICk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZWxhdGl2ZVRvVmlld3BvcnQobWFyZ2lucz86IHt9KTogSW50ZXJzZWN0aW9uT2JzZXJ2ZXIge1xuICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLnJlbGF0aXZlVG9WaWV3cG9ydChcbiAgICAgIHRoaXMuX2lkLFxuICAgICAgbWFyZ2lucyB8fCB0aGlzLl9kZWZhdWx0TWFyZ2luc1xuICAgICk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZWxhdGl2ZVRvU2NyZWVuKG1hcmdpbnM/OiB7fSk6IEludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZS5yZWxhdGl2ZVRvU2NyZWVuKFxuICAgICAgdGhpcy5faWQsXG4gICAgICBtYXJnaW5zIHx8IHRoaXMuX2RlZmF1bHRNYXJnaW5zXG4gICAgKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIG9ic2VydmUoc2VsZWN0b3I6IHN0cmluZywgY2FsbGJhY2s6IEZ1bmN0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5fb2JzZXJ2YXRpb25UYXJnZXRzLnB1c2goXG4gICAgICBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2YXRpb25UYXJnZXQoc2VsZWN0b3IsIGNhbGxiYWNrKVxuICAgICk7XG4gICAgdGhpcy5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUub2JzZXJ2ZShcbiAgICAgIHRoaXMuX2lkLFxuICAgICAgc2VsZWN0b3IsXG4gICAgICB0aGlzLl9vYnNlcnZhdGlvblRhcmdldHMubGVuZ3RoIC0gMVxuICAgICk7XG4gIH1cblxuICBkaXNjb25uZWN0KCk6IHZvaWQge1xuICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLmRpc2Nvbm5lY3QodGhpcy5faWQpO1xuICAgIHRoaXMuX21hbmFnZXIucmVtb3ZlT2JzZXJ2ZXIodGhpcy5faWQpO1xuICB9XG5cbiAgaW52b2tlQ2FsbGJhY2soY2FsbGJhY2tJZDogbnVtYmVyLCBkYXRhOiBvYmplY3QpOiB2b2lkIHtcbiAgICBpZiAoY2FsbGJhY2tJZCA8IHRoaXMuX29ic2VydmF0aW9uVGFyZ2V0cy5sZW5ndGgpIHtcbiAgICAgIHRoaXMuX29ic2VydmF0aW9uVGFyZ2V0c1tjYWxsYmFja0lkXS5pbnZva2VDYWxsYmFjayhkYXRhKTtcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlciB7XG4gIHByaXZhdGUgcmVhZG9ubHkgX25hdGl2ZU1vZHVsZXM6IG9iamVjdDtcbiAgcHJpdmF0ZSBfb2JzZXJ2ZXJJZDogbnVtYmVyO1xuICBwcml2YXRlIF9vYnNlcnZlcnM6IG9iamVjdDtcbiAgcHJpdmF0ZSByZWFkb25seSBfZGVmYXVsdE9wdGlvbnM6IG9iamVjdDtcblxuICBjb25zdHJ1Y3RvcihuYXRpdmVNb2R1bGVzOiBvYmplY3QpIHtcbiAgICB0aGlzLl9uYXRpdmVNb2R1bGVzID0gbmF0aXZlTW9kdWxlcztcbiAgICB0aGlzLl9vYnNlcnZlcklkID0gMDtcbiAgICB0aGlzLl9vYnNlcnZlcnMgPSB7fTtcbiAgICB0aGlzLl9kZWZhdWx0T3B0aW9ucyA9IHtcbiAgICAgIHRocmVzaG9sZHM6IFswXSxcbiAgICAgIGluaXRpYWxSYXRpbzogMCxcbiAgICAgIG9ic2VydmVBbGw6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICBjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlcihcbiAgICBjb21wb25lbnRJZDogc3RyaW5nLFxuICAgIG9wdGlvbnM/OiBvYmplY3RcbiAgKTogSW50ZXJzZWN0aW9uT2JzZXJ2ZXIge1xuICAgIGxldCBpbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZSA9IHRoaXMuX25hdGl2ZU1vZHVsZXNbXG4gICAgICAnSW50ZXJzZWN0aW9uT2JzZXJ2ZXJNb2R1bGUnXG4gICAgXTtcbiAgICBjb25zdCBvYnNlcnZlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcihcbiAgICAgIHRoaXMuX29ic2VydmVySWQsXG4gICAgICBpbnRlcnNlY3Rpb25PYnNlcnZlck1vZHVsZSxcbiAgICAgIHRoaXNcbiAgICApO1xuICAgIHRoaXMuX29ic2VydmVyc1t0aGlzLl9vYnNlcnZlcklkXSA9IG9ic2VydmVyO1xuICAgIGludGVyc2VjdGlvbk9ic2VydmVyTW9kdWxlLmNyZWF0ZUludGVyc2VjdGlvbk9ic2VydmVyKFxuICAgICAgdGhpcy5fb2JzZXJ2ZXJJZCxcbiAgICAgIGNvbXBvbmVudElkLFxuICAgICAgb3B0aW9ucyB8fCB0aGlzLl9kZWZhdWx0T3B0aW9uc1xuICAgICk7XG4gICAgdGhpcy5fb2JzZXJ2ZXJJZCsrO1xuICAgIHJldHVybiBvYnNlcnZlcjtcbiAgfVxuXG4gIGdldE9ic2VydmVyKG9ic2VydmVySWQ6IG51bWJlcik6IEludGVyc2VjdGlvbk9ic2VydmVyIHtcbiAgICByZXR1cm4gdGhpcy5fb2JzZXJ2ZXJzW29ic2VydmVySWRdO1xuICB9XG5cbiAgcmVtb3ZlT2JzZXJ2ZXIob2JzZXJ2ZXJJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5fb2JzZXJ2ZXJzW29ic2VydmVySWRdID0gbnVsbDtcbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi4vZXZlbnQnO1xuaW1wb3J0IHtcbiAgUGVyZm9ybWFuY2VPYnNlcnZlciBhcyBJUGVyZm9ybWFuY2VPYnNlcnZlcixcbiAgUGVyZm9ybWFuY2VDYWxsYmFjayxcbiAgUGVyZm9ybWFuY2VFbnRyeSxcbn0gZnJvbSAnQGx5bngtanMvdHlwZXMnO1xuXG5jb25zdCBMaXN0ZW5lcktleXMgPSB7XG4gIG9uUGVyZm9ybWFuY2U6ICdseW54LnBlcmZvcm1hbmNlLm9uUGVyZm9ybWFuY2VFdmVudCcsXG59O1xuXG5leHBvcnQgY2xhc3MgUGVyZm9ybWFuY2VPYnNlcnZlciBpbXBsZW1lbnRzIElQZXJmb3JtYW5jZU9ic2VydmVyIHtcbiAgX2VtaXR0ZXI6IEV2ZW50RW1pdHRlcjtcbiAgX29ic2VydmVkTmFtZXM6IHN0cmluZ1tdO1xuICBfb25QZXJmb3JtYW5jZTogUGVyZm9ybWFuY2VDYWxsYmFjaztcbiAgY29uc3RydWN0b3IoZW1pdHRlcjogRXZlbnRFbWl0dGVyLCBjYWxsYmFjazogUGVyZm9ybWFuY2VDYWxsYmFjaykge1xuICAgIHRoaXMuX2VtaXR0ZXIgPSBlbWl0dGVyO1xuICAgIHRoaXMuX29uUGVyZm9ybWFuY2UgPSBjYWxsYmFjaztcbiAgICB0aGlzLl9vYnNlcnZlZE5hbWVzID0gW107XG4gIH1cblxuICBvYnNlcnZlKG5hbWVzOiBzdHJpbmdbXSk6IHZvaWQge1xuICAgIC8vIFRoZSBwcmV2aW91cyBvYnNlcnZlIG11c3QgYmUgY2xvc2VkIHVzaW5nIHRoZSBkaXNjb25uZWN0IG1ldGhvZCBiZWZvcmUgcmUtb2JzZXJ2aW5nLlxuICAgIGlmICh0aGlzLl9vYnNlcnZlZE5hbWVzLmxlbmd0aCA+IDApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLl9vYnNlcnZlZE5hbWVzID0gbmFtZXM7XG4gICAgdGhpcy5fZW1pdHRlci5hZGRMaXN0ZW5lcihcbiAgICAgIExpc3RlbmVyS2V5cy5vblBlcmZvcm1hbmNlLFxuICAgICAgdGhpcy5vblBlcmZvcm1hbmNlRXZlbnQuYmluZCh0aGlzKVxuICAgICk7XG4gIH1cblxuICBkaXNjb25uZWN0KCk6IHZvaWQge1xuICAgIHRoaXMuX29ic2VydmVkTmFtZXMgPSBbXTtcbiAgICB0aGlzLl9lbWl0dGVyLnJlbW92ZUxpc3RlbmVyKFxuICAgICAgTGlzdGVuZXJLZXlzLm9uUGVyZm9ybWFuY2UsXG4gICAgICB0aGlzLm9uUGVyZm9ybWFuY2VFdmVudC5iaW5kKHRoaXMpXG4gICAgKTtcbiAgfVxuXG4gIG9uUGVyZm9ybWFuY2VFdmVudChlbnRyeTogUGVyZm9ybWFuY2VFbnRyeSk6IHZvaWQge1xuICAgIGlmICh0aGlzLl9vYnNlcnZlZE5hbWVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGxldCBlbnRyeU5hbWUgPSBlbnRyeS5lbnRyeVR5cGUgKyAnLicgKyBlbnRyeS5uYW1lO1xuICAgIGlmIChcbiAgICAgIHRoaXMuX29ic2VydmVkTmFtZXMuaW5jbHVkZXMoZW50cnlOYW1lKSB8fFxuICAgICAgdGhpcy5fb2JzZXJ2ZWROYW1lcy5pbmNsdWRlcyhlbnRyeS5lbnRyeVR5cGUpXG4gICAgKSB7XG4gICAgICB0aGlzLl9vblBlcmZvcm1hbmNlKGVudHJ5KTtcbiAgICB9XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4uL2V2ZW50JztcbmltcG9ydCB7XG4gIFBlcmZvcm1hbmNlIGFzIElQZXJmb3JtYW5jZSxcbiAgVGltaW5nTGlzdGVuZXIsXG4gIFBlcmZvcm1hbmNlQ2FsbGJhY2ssXG59IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCB7IE5hdGl2ZUFwcCB9IGZyb20gJy4uLy4uL2FwcCc7XG5pbXBvcnQgeyBUcmFjZU9wdGlvbiB9IGZyb20gJ0BseW54LWpzL3R5cGVzL3R5cGVzL2NvbW1vbi9wZXJmb3JtYW5jZSc7XG5pbXBvcnQgeyBQZXJmb3JtYW5jZU9ic2VydmVyIH0gZnJvbSAnLi9wZXJmb3JtYW5jZU9ic2VydmVyJztcblxuY29uc3QgTGlzdGVuZXJLZXlzID0ge1xuICBvblNldHVwOiAnbHlueC5wZXJmb3JtYW5jZS50aW1pbmcub25TZXR1cCcsXG4gIG9uVXBkYXRlOiAnbHlueC5wZXJmb3JtYW5jZS50aW1pbmcub25VcGRhdGUnLFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBQaXBlbGluZU9wdGlvbnMge1xuICBwaXBlbGluZUlEOiBzdHJpbmc7XG4gIHBpcGVsaW5lT3JpZ2luOiBzdHJpbmc7IC8vIFRoZSBvcmlnaW4gb2YgdGhlIHBpcGVsaW5lXG4gIG5lZWRUaW1lc3RhbXBzOiBib29sZWFuO1xuICBkc2w6IHN0cmluZztcbiAgc3RhZ2U6IHN0cmluZztcbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGVyZm9ybWFuY2UgaW1wbGVtZW50cyBJUGVyZm9ybWFuY2Uge1xuICBfZW1pdHRlcjogRXZlbnRFbWl0dGVyO1xuICBfZ2VuZXJhdGVQaXBlbGluZU9wdGlvbnM6ICgpID0+IFBpcGVsaW5lT3B0aW9ucztcbiAgX29uUGlwZWxpbmVTdGFydDogKFxuICAgIHBpcGVsaW5lX2lkOiBzdHJpbmcsXG4gICAgcGlwZWxpbmVfb3B0aW9ucz86IFBpcGVsaW5lT3B0aW9uc1xuICApID0+IHZvaWQ7XG4gIF9tYXJrVGltaW5nOiAocGlwZWxpbmVfaWQ6IHN0cmluZywgdGltaW5nX2tleTogc3RyaW5nKSA9PiB2b2lkO1xuICBfcHJvZmlsZVN0YXJ0OiAodHJhY2VOYW1lOiBzdHJpbmcsIG9wdGlvbj86IFRyYWNlT3B0aW9uKSA9PiB2b2lkO1xuICBfcHJvZmlsZUVuZDogKG9wdGlvbj86IFRyYWNlT3B0aW9uKSA9PiB2b2lkO1xuICBfcHJvZmlsZU1hcms6ICh0cmFjZU5hbWU6IHN0cmluZywgb3B0aW9uPzogVHJhY2VPcHRpb24pID0+IHZvaWQ7XG4gIF9wcm9maWxlRmxvd0lkOiAoKSA9PiBudW1iZXI7XG4gIF9pc1Byb2ZpbGVSZWNvcmRpbmc6ICgpID0+IGJvb2xlYW47XG4gIF9iaW5kUGlwZWxpbmVJZFdpdGhUaW1pbmdGbGFnOiAoXG4gICAgcGlwZWxpbmVfaWQ6IHN0cmluZyxcbiAgICB0aW1pbmdfZmxhZzogc3RyaW5nXG4gICkgPT4gdm9pZDtcbiAgY29uc3RydWN0b3IoZW1pdHRlcjogRXZlbnRFbWl0dGVyLCBuYXRpdmVBcHA6IE5hdGl2ZUFwcCkge1xuICAgIHRoaXMuX2VtaXR0ZXIgPSBlbWl0dGVyO1xuICAgIHRoaXMuX2dlbmVyYXRlUGlwZWxpbmVPcHRpb25zID0gbmF0aXZlQXBwLmdlbmVyYXRlUGlwZWxpbmVPcHRpb25zO1xuICAgIHRoaXMuX29uUGlwZWxpbmVTdGFydCA9IG5hdGl2ZUFwcC5vblBpcGVsaW5lU3RhcnQ7XG4gICAgdGhpcy5fbWFya1RpbWluZyA9IG5hdGl2ZUFwcC5tYXJrUGlwZWxpbmVUaW1pbmc7XG4gICAgdGhpcy5fcHJvZmlsZVN0YXJ0ID0gbmF0aXZlQXBwLnByb2ZpbGVTdGFydDtcbiAgICB0aGlzLl9wcm9maWxlRW5kID0gbmF0aXZlQXBwLnByb2ZpbGVFbmQ7XG4gICAgdGhpcy5fcHJvZmlsZU1hcmsgPSBuYXRpdmVBcHAucHJvZmlsZU1hcms7XG4gICAgdGhpcy5fcHJvZmlsZUZsb3dJZCA9IG5hdGl2ZUFwcC5wcm9maWxlRmxvd0lkO1xuICAgIHRoaXMuX2lzUHJvZmlsZVJlY29yZGluZyA9IG5hdGl2ZUFwcC5pc1Byb2ZpbGVSZWNvcmRpbmc7XG4gICAgdGhpcy5fYmluZFBpcGVsaW5lSWRXaXRoVGltaW5nRmxhZyA9IG5hdGl2ZUFwcC5iaW5kUGlwZWxpbmVJZFdpdGhUaW1pbmdGbGFnO1xuICB9XG5cbiAgcHJvZmlsZVN0YXJ0KHRyYWNlTmFtZTogc3RyaW5nLCBvcHRpb24/OiBUcmFjZU9wdGlvbikge1xuICAgIHRoaXMuX3Byb2ZpbGVTdGFydCh0cmFjZU5hbWUsIG9wdGlvbik7XG4gIH1cblxuICBwcm9maWxlRW5kKCkge1xuICAgIHRoaXMuX3Byb2ZpbGVFbmQoKTtcbiAgfVxuXG4gIHByb2ZpbGVNYXJrKHRyYWNlTmFtZTogc3RyaW5nLCBvcHRpb24/OiBUcmFjZU9wdGlvbikge1xuICAgIHRoaXMuX3Byb2ZpbGVNYXJrKHRyYWNlTmFtZSwgb3B0aW9uKTtcbiAgfVxuXG4gIHByb2ZpbGVGbG93SWQoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3Byb2ZpbGVGbG93SWQoKTtcbiAgfVxuXG4gIGNyZWF0ZU9ic2VydmVyKGNhbGxiYWNrOiBQZXJmb3JtYW5jZUNhbGxiYWNrKTogUGVyZm9ybWFuY2VPYnNlcnZlciB7XG4gICAgcmV0dXJuIG5ldyBQZXJmb3JtYW5jZU9ic2VydmVyKHRoaXMuX2VtaXR0ZXIsIGNhbGxiYWNrKTtcbiAgfVxuXG4gIGlzUHJvZmlsZVJlY29yZGluZygpIHtcbiAgICByZXR1cm4gdGhpcy5faXNQcm9maWxlUmVjb3JkaW5nKCk7XG4gIH1cblxuICBhZGRUaW1pbmdMaXN0ZW5lcihsaXN0ZW5lcjogVGltaW5nTGlzdGVuZXIpOiB2b2lkIHtcbiAgICB0aGlzLl9lbWl0dGVyLmFkZExpc3RlbmVyKExpc3RlbmVyS2V5cy5vblNldHVwLCBsaXN0ZW5lci5vblNldHVwLCBsaXN0ZW5lcik7XG4gICAgdGhpcy5fZW1pdHRlci5hZGRMaXN0ZW5lcihcbiAgICAgIExpc3RlbmVyS2V5cy5vblVwZGF0ZSxcbiAgICAgIGxpc3RlbmVyLm9uVXBkYXRlLFxuICAgICAgbGlzdGVuZXJcbiAgICApO1xuICB9XG5cbiAgcmVtb3ZlVGltaW5nTGlzdGVuZXIobGlzdGVuZXI6IFRpbWluZ0xpc3RlbmVyKSB7XG4gICAgdGhpcy5fZW1pdHRlci5yZW1vdmVMaXN0ZW5lcihMaXN0ZW5lcktleXMub25TZXR1cCwgbGlzdGVuZXIub25TZXR1cCk7XG4gICAgdGhpcy5fZW1pdHRlci5yZW1vdmVMaXN0ZW5lcihMaXN0ZW5lcktleXMub25VcGRhdGUsIGxpc3RlbmVyLm9uVXBkYXRlKTtcbiAgfVxuXG4gIHJlbW92ZUFsbFRpbWluZ0xpc3RlbmVyKCkge1xuICAgIHRoaXMuX2VtaXR0ZXIucmVtb3ZlQWxsTGlzdGVuZXJzKExpc3RlbmVyS2V5cy5vblNldHVwKTtcbiAgICB0aGlzLl9lbWl0dGVyLnJlbW92ZUFsbExpc3RlbmVycyhMaXN0ZW5lcktleXMub25VcGRhdGUpO1xuICB9XG4gIF9pbml0aWFsaXplQW5kU3RhcnRQaXBlbGluZSgpOiBQaXBlbGluZU9wdGlvbnMge1xuICAgIGNvbnN0IHBpcGVsaW5lT3B0aW9ucyA9IHRoaXMuX2dlbmVyYXRlUGlwZWxpbmVPcHRpb25zKCk7XG4gICAgaWYgKHBpcGVsaW5lT3B0aW9ucykge1xuICAgICAgdGhpcy5fb25QaXBlbGluZVN0YXJ0KHBpcGVsaW5lT3B0aW9ucy5waXBlbGluZUlEKTtcbiAgICB9XG4gICAgcmV0dXJuIHBpcGVsaW5lT3B0aW9ucztcbiAgfVxuICBfY2hlY2tBbmRCaW5kVGltaW5nRmxhZyhcbiAgICBwaXBlbGluZU9wdGlvbnM6IFBpcGVsaW5lT3B0aW9ucyxcbiAgICBkYXRhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICApIHtcbiAgICBpZiAoIXBpcGVsaW5lT3B0aW9ucykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBQZXJmb3JtYW5jZVRpbWluZ0ZsYWcgPSAnX19seW54X3RpbWluZ19mbGFnJztcbiAgICBpZiAoZGF0YVtQZXJmb3JtYW5jZVRpbWluZ0ZsYWddKSB7XG4gICAgICB0aGlzLl9iaW5kUGlwZWxpbmVJZFdpdGhUaW1pbmdGbGFnKFxuICAgICAgICBwaXBlbGluZU9wdGlvbnMucGlwZWxpbmVJRCxcbiAgICAgICAgZGF0YVtQZXJmb3JtYW5jZVRpbWluZ0ZsYWddIGFzIHN0cmluZ1xuICAgICAgKTtcbiAgICAgIHRoaXMuX21hcmtUaW1pbmcocGlwZWxpbmVPcHRpb25zLnBpcGVsaW5lSUQsICd1cGRhdGVfc2V0X3N0YXRlX3RyaWdnZXInKTtcbiAgICAgIHBpcGVsaW5lT3B0aW9ucy5uZWVkVGltZXN0YW1wcyA9IHRydWU7XG4gICAgfVxuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IFBlcmZvcm1hbmNlIGZyb20gJy4vcGVyZm9ybWFuY2UnO1xuZXhwb3J0IGRlZmF1bHQgUGVyZm9ybWFuY2U7XG5leHBvcnQgKiBmcm9tICcuL3BlcmZvcm1hbmNlJztcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4vbmF0aXZlR2xvYmFsJztcbmV4cG9ydCBkZWZhdWx0IG5hdGl2ZUdsb2JhbC5MeW54SlNCSTtcbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG4vLyBDYWNoZSBhY2Nlc3MgdG8gZnVuY3Rpb25zIG9mIHRoZSB0YXJnZXQgb2JqZWN0LlxuLy9cbi8vIFdoZW4gYSBmdW5jdGlvbiBvbiB0YXJnZXQgb2JqIGlzIGFjY2Vzc2VkIGZvciB0aGUgZmlyc3QgdGltZSxcbi8vIHRoZSBwcm94eSBvYnRhaW5zIHRoZSBmdW5jdGlvbiBvYmplY3QgYW5kIHNhdmVzIGl0LFxuLy8gYW5kIHJldHVybnMgdGhlIGNhY2hlZCBmdW5jdGlvbiBvYmplY3QgZGlyZWN0bHkgZHVyaW5nIHN1YnNlcXVlbnQgYWNjZXNzXG4vLyB3aXRob3V0IGFjY2Vzc2luZyBhZ2Fpbi5cbmV4cG9ydCBjbGFzcyBDYWNoZWRGdW5jdGlvblByb3h5PFQ+IHtcbiAgcHJpdmF0ZSBfY2FjaGVkRnVuY3Rpb25zOiBSZWNvcmQ8c3RyaW5nLCBGdW5jdGlvbj4gPSB7fTtcblxuICBzdGF0aWMgY3JlYXRlPFQ+KG9iajogVCk6IFQge1xuICAgIHJldHVybiBuZXcgQ2FjaGVkRnVuY3Rpb25Qcm94eShvYmopIGFzIGFueTtcbiAgfVxuXG4gIGNvbnN0cnVjdG9yKG9iajogVCkge1xuICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KHRoaXMsIGtleSwge1xuICAgICAgICBnZXQoKSB7XG4gICAgICAgICAgaWYgKHRoaXMuX2NhY2hlZEZ1bmN0aW9uc1trZXldKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5fY2FjaGVkRnVuY3Rpb25zW2tleV07XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHZhbHVlID0gb2JqW2tleV07XG4gICAgICAgICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgdGhpcy5fY2FjaGVkRnVuY3Rpb25zW2tleV0gPSB2YWx1ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHsgTHlueENsZWFyVGltZW91dCwgTHlueFNldFRpbWVvdXQgfSBmcm9tICdAbHlueC1qcy90eXBlcyc7XG5pbXBvcnQgbmF0aXZlR2xvYmFsIGZyb20gJy4uL2NvbW1vbi9uYXRpdmVHbG9iYWwnO1xuXG50eXBlIG5leHRUaWNrID0gKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB2b2lkO1xuZXhwb3J0IGZ1bmN0aW9uIGdldFByb21pc2VNYXliZVBvbHlmaWxsKFxuICBzZXRUaW1lb3V0OiBMeW54U2V0VGltZW91dCxcbiAgb25VbmhhbmRsZWQsXG4gIGNsZWFyVGltZW91dDogTHlueENsZWFyVGltZW91dCxcbiAgcXVldWVNaWNyb3Rhc2s6IG5leHRUaWNrID0gdW5kZWZpbmVkLFxuICBlbmFibGVNaWNyb3Rhc2tQcm9taXNlUG9seWZpbGw6IGJvb2xlYW4gPSBmYWxzZVxuKSB7XG4gIGNvbnN0IHsgZ2V0UHJvbWlzZSB9ID0gbmF0aXZlR2xvYmFsO1xuICBpZiAodHlwZW9mIGdldFByb21pc2UgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjb25zdCBuZXh0VGljayA9IGVuYWJsZU1pY3JvdGFza1Byb21pc2VQb2x5ZmlsbFxuICAgICAgPyBxdWV1ZU1pY3JvdGFza1xuICAgICAgOiAoZm46ICgpID0+IHZvaWQpID0+IHNldFRpbWVvdXQoZm4sIDApO1xuICAgIHJldHVybiBnZXRQcm9taXNlKHsgbmV4dFRpY2ssIHNldFRpbWVvdXQsIG9uVW5oYW5kbGVkLCBjbGVhclRpbWVvdXQgfSk7XG4gIH0gZWxzZSB7XG4gICAgLy8gVE9ETzogc2hvdWxkIHJlcG9ydCBlcnJvcjtcbiAgICByZXR1cm4gbmF0aXZlR2xvYmFsLlByb21pc2U7XG4gIH1cbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNSBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuXG5leHBvcnQgY2xhc3MgVHJhY2VFdmVudERlZiB7XG4gIHN0YXRpYyByZWFkb25seSBFWEVDVVRFX0xPQURFRF9TQ1JJUFQgPSAnZXhlY3V0ZUxvYWRlZFNjcmlwdCc7XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHtcbiAgQXBwUHJveHlQYXJhbXMsXG4gIEJ1bmRsZUluaXRSZXR1cm5PYmosXG4gIEVudktleSxcbiAgTGlmZUV2ZW50LFxuICBsb2FkQ2FyZFBhcmFtcyxcbiAgTmF0aXZlQXBwLFxuICByZXF1aXJlUGFyYW1PYmosXG59IGZyb20gJy4vaW50ZXJmYWNlJztcbmltcG9ydCB7IEFNREZhY3RvcnksIEFNRE1vZHVsZSB9IGZyb20gJy4uL2NvbW1vbic7XG5pbXBvcnQge1xuICBSZXBvcnRlcixcbiAgQmFzZUVycm9yLFxuICBJbnRlcm5hbFJ1bnRpbWVFcnJvcixcbiAgTHlueEVycm9yTGV2ZWwsXG4gIFVzZXJSdW50aW1lRXJyb3IsXG59IGZyb20gJy4uL21vZHVsZXMvcmVwb3J0JztcbmltcG9ydCB7IENvbnRleHRQcm94eVR5cGUsIEx5bngsIE5hdGl2ZUx5bnhQcm94eSB9IGZyb20gJy4uL2x5bngnO1xuaW1wb3J0IEV2ZW50RW1pdHRlciwgeyBBb3BNYW5hZ2VyLCBCZWZvcmVQdWJsaXNoRXZlbnQgfSBmcm9tICcuLi9tb2R1bGVzL2V2ZW50JztcbmltcG9ydCB7XG4gIEV4cG9zdXJlTWFuYWdlcixcbiAgSW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyLFxuICBOYXRpdmVMeW54VUlNb2R1bGUsXG4gIE5hdGl2ZU1vZHVsZSxcbiAgVGV4dEluZm8sXG4gIFRleHRJbmZvTWFuYWdlcixcbiAgVGV4dE1ldHJpY3MsXG59IGZyb20gJy4uL21vZHVsZXMvbmF0aXZlTW9kdWxlcyc7XG5pbXBvcnQge1xuICBBUFBfU0VSVklDRV9OQU1FLFxuICBERUZBVUxUX0VOVFJZLFxuICBTT1VSQ0VfTUFQX1JFTEVBU0VfRVJST1JfTkFNRSxcbn0gZnJvbSAnLi4vY29tbW9uJztcbmltcG9ydCBuYXRpdmVHbG9iYWwgZnJvbSAnLi4vY29tbW9uL25hdGl2ZUdsb2JhbCc7XG5pbXBvcnQge1xuICBDcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlckZ1bmMsXG4gIEx5bnhDbGVhclRpbWVvdXQsXG4gIEx5bnhTZXRUaW1lb3V0LFxuICBNZXNzYWdlRXZlbnQsXG59IGZyb20gJ0BseW54LWpzL3R5cGVzJztcbmltcG9ydCBQZXJmb3JtYW5jZSBmcm9tICcuLi9tb2R1bGVzL3BlcmZvcm1hbmNlJztcbmltcG9ydCB7IHJlcG9ydEVycm9yIH0gZnJvbSAnLi4vbW9kdWxlcy9yZXBvcnQnO1xuaW1wb3J0IEx5bnhKU0JJIGZyb20gJy4uL2NvbW1vbi9qc2JpJztcbmltcG9ydCB7IENhY2hlZEZ1bmN0aW9uUHJveHkgfSBmcm9tICcuLi91dGlsL2NhY2hlZEZ1bmN0aW9uUHJveHknO1xuaW1wb3J0IHsgZ2V0UHJvbWlzZU1heWJlUG9seWZpbGwgfSBmcm9tICcuLi91dGlsL3NldHVwLXByb21pc2UnO1xuaW1wb3J0IHsgY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcywgUmVxdWVzdCwgUmVzcG9uc2UgfSBmcm9tICcuLi9tb2R1bGVzL2ZldGNoJztcbmltcG9ydCB7IE1lc3NhZ2VFdmVudFR5cGUgfSBmcm9tICcuLi9seW54JztcbmltcG9ydCB7IFRyYWNlRXZlbnREZWYgfSBmcm9tICcuLi91dGlsL1RyYWNlRXZlbnREZWYnO1xuXG5leHBvcnQgYWJzdHJhY3QgY2xhc3MgQmFzZUFwcDxcbiAgTmF0aXZlQXBwUHJveHkgZXh0ZW5kcyBOYXRpdmVBcHAgPSBOYXRpdmVBcHAsXG4gIEx5bnhJbXBsIGV4dGVuZHMgTHlueCA9IEx5bnhcbj4ge1xuICBfbmF0aXZlQXBwOiBOYXRpdmVBcHBQcm94eTtcbiAgbmF0aXZlQXBwSWQ6IHN0cmluZztcbiAgX3BhcmFtczogbG9hZENhcmRQYXJhbXM7XG4gIGx5bng6IEx5bnhJbXBsO1xuICBtb2R1bGVzOiBSZWNvcmQ8c3RyaW5nLCBSZWNvcmQ8c3RyaW5nLCBBTURNb2R1bGU+PjtcbiAgc2hhcmVkQ29uc29sZTogdHlwZW9mIG5hdGl2ZUNvbnNvbGU7XG4gIGR5bmFtaWNDb21wb25lbnRFeHBvcnRzOiBvYmplY3Q7XG4gIGxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0OiBTZXQ8c3RyaW5nPjtcbiAgcmVzb2x2ZWRQcm9taXNlOiBQcm9taXNlPHZvaWQ+O1xuXG4gIFJlcG9ydGVyOiBSZXBvcnRlcjtcbiAgX2xhenlDYWxsYWJsZU1vZHVsZXM6IE1hcDxzdHJpbmcsIHVua25vd24+O1xuICBHbG9iYWxFdmVudEVtaXR0ZXI6IEV2ZW50RW1pdHRlcjtcbiAgTmF0aXZlTW9kdWxlczogTmF0aXZlTW9kdWxlO1xuICBMeW54VUlNZXRob2RNb2R1bGU6IE5hdGl2ZUx5bnhVSU1vZHVsZTtcbiAgTHlueFRlc3RNb2R1bGU6IG9iamVjdDtcbiAgTHlueFJlc291cmNlTW9kdWxlOiBvYmplY3Q7XG4gIEx5bnhBY2Nlc3NpYmlsaXR5TW9kdWxlOiBvYmplY3Q7XG4gIEx5bnhTZXRNb2R1bGU6IG9iamVjdDtcblxuICBfYXBpTGlzdDogUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIF9pbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXI6IEludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlcjtcbiAgX2V4cG9zdXJlTWFuYWdlcjogRXhwb3N1cmVNYW5hZ2VyO1xuICBfdGV4dEluZm9NYW5hZ2VyOiBUZXh0SW5mb01hbmFnZXI7XG4gIF9hb3BNYW5hZ2VyOiBBb3BNYW5hZ2VyO1xuICBiZWZvcmVQdWJsaXNoRXZlbnQ6IEJlZm9yZVB1Ymxpc2hFdmVudDtcblxuICBwZXJmb3JtYW5jZTogUGVyZm9ybWFuY2U7XG5cbiAgc2V0VGltZW91dDogTHlueFNldFRpbWVvdXQ7XG4gIHNldEludGVydmFsOiBMeW54U2V0VGltZW91dDtcbiAgY2xlYXJJbnRlcnZhbDogKGludGVydmFsSWQ6IG51bWJlcikgPT4gdm9pZDtcbiAgY2xlYXJUaW1lb3V0OiAodGltZW91dElkOiBudW1iZXIpID0+IHZvaWQ7XG5cbiAgX2NyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3M6IChcbiAgICBwcm92aWRlcjogUHJvbWlzZUNvbnN0cnVjdG9yIHwgeyBnZXRQcm9taXNlOiAoKSA9PiBQcm9taXNlQ29uc3RydWN0b3IgfVxuICApID0+IFJldHVyblR5cGU8dHlwZW9mIGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3M+O1xuICBfUmVhZGFibGVTdHJlYW1DbGFzczogUmV0dXJuVHlwZTx0eXBlb2YgY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcz47XG5cbiAgZGF0YVR5cGVTZXQgPSBuZXcgU2V0KFtcbiAgICAnc3RyaW5nJyxcbiAgICAnbnVtYmVyJyxcbiAgICAnYXJyYXknLFxuICAgICdvYmplY3QnLFxuICAgICdib29sZWFuJyxcbiAgICAnbnVsbCcsXG4gICAgJ2Z1bmN0aW9uJyxcbiAgXSk7XG5cbiAgLyoqXG4gICAqIEludGVybmFsIEV2ZW50IExpc3RlbmVyXG4gICAqIEBwcml2YXRlXG4gICAqL1xuICBwcml2YXRlIGNvbnRleHRQcm94eVR5cGVUb01ldGhvZDoge307XG4gIHByaXZhdGUgcmVtb3ZlSW50ZXJuYWxFdmVudExpc3RlbmVyc0NhbGxiYWNrczogKCgpID0+IHZvaWQpW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBvcHRpb25zOiBBcHBQcm94eVBhcmFtczxOYXRpdmVBcHBQcm94eT4sXG4gICAgb3RoZXJBcHA/OiBCYXNlQXBwIC8qKiBTdGFuZGFsb25lQXBwICoqL1xuICApIHtcbiAgICB0aGlzLmluaXRCYXNlKG9wdGlvbnMpO1xuICAgIHRoaXMuaW5pdFdpdGhSZXVzZWRBcHAob3B0aW9ucywgb3RoZXJBcHApO1xuICAgIHRoaXMuYWRkSW50ZXJuYWxFdmVudExpc3RlbmVycygpO1xuXG4gICAgbmF0aXZlR2xvYmFsWydub3RpZnlSdW50aW1lUmVhZHlPblJUJyArIHRoaXMubmF0aXZlQXBwSWRdICYmXG4gICAgICBuYXRpdmVHbG9iYWxbJ25vdGlmeVJ1bnRpbWVSZWFkeU9uUlQnICsgdGhpcy5uYXRpdmVBcHBJZF0odGhpcy5seW54KTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdFdpdGhSZXVzZWRBcHAoXG4gICAgb3B0aW9uczogQXBwUHJveHlQYXJhbXM8TmF0aXZlQXBwUHJveHk+LFxuICAgIG90aGVyQXBwPzogQmFzZUFwcFxuICApIHtcbiAgICBpZiAob3RoZXJBcHApIHtcbiAgICAgIHRoaXMuX25hdGl2ZUFwcCA9IG90aGVyQXBwLm5hdGl2ZUFwcCBhcyBOYXRpdmVBcHBQcm94eTtcbiAgICAgIHRoaXMuc2hhcmVkQ29uc29sZSA9IG90aGVyQXBwLnNoYXJlZENvbnNvbGU7XG4gICAgICB0aGlzLmR5bmFtaWNDb21wb25lbnRFeHBvcnRzID0gb3RoZXJBcHAuZHluYW1pY0NvbXBvbmVudEV4cG9ydHM7XG4gICAgICB0aGlzLmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0ID0gb3RoZXJBcHAubG9hZGVkRHluYW1pY0NvbXBvbmVudHNTZXQ7XG4gICAgICB0aGlzLl9hcGlMaXN0ID0gb3RoZXJBcHAuX2FwaUxpc3Q7XG4gICAgICB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIgPSBvdGhlckFwcC5faW50ZXJzZWN0aW9uT2JzZXJ2ZXJNYW5hZ2VyO1xuICAgICAgdGhpcy5fZXhwb3N1cmVNYW5hZ2VyID0gb3RoZXJBcHAuX2V4cG9zdXJlTWFuYWdlcjtcbiAgICAgIHRoaXMuX3RleHRJbmZvTWFuYWdlciA9IG90aGVyQXBwLl90ZXh0SW5mb01hbmFnZXI7XG4gICAgICBvdGhlckFwcC5HbG9iYWxFdmVudEVtaXR0ZXIuc2V0Q2FsbEx5bnhTZXRNb2R1bGUoXG4gICAgICAgIHRoaXMuX19pbnRlcm5hbF9fY2FsbEx5bnhTZXRNb2R1bGUuYmluZCh0aGlzKVxuICAgICAgKTtcbiAgICAgIHRoaXMuR2xvYmFsRXZlbnRFbWl0dGVyID0gb3RoZXJBcHAuR2xvYmFsRXZlbnRFbWl0dGVyO1xuICAgICAgdGhpcy5fYW9wTWFuYWdlciA9IG90aGVyQXBwLl9hb3BNYW5hZ2VyO1xuICAgICAgdGhpcy5wZXJmb3JtYW5jZSA9IG90aGVyQXBwLnBlcmZvcm1hbmNlO1xuICAgICAgdGhpcy5tb2R1bGVzID0gb3RoZXJBcHAubW9kdWxlcztcbiAgICAgIHRoaXMuX2xhenlDYWxsYWJsZU1vZHVsZXMgPSBvdGhlckFwcC5fbGF6eUNhbGxhYmxlTW9kdWxlcztcbiAgICAgIG90aGVyQXBwLmx5bngucmViaW5kKCgpID0+IHRoaXMpO1xuICAgICAgdGhpcy5seW54ID0gb3RoZXJBcHAubHlueCBhcyBMeW54SW1wbDtcbiAgICAgIG90aGVyQXBwLlJlcG9ydGVyLnJlYmluZCgoKSA9PiB0aGlzKTtcbiAgICAgIHRoaXMuUmVwb3J0ZXIgPSBvdGhlckFwcC5SZXBvcnRlcjtcbiAgICAgIHRoaXMuc2V0VGltZW91dCA9IG90aGVyQXBwLnNldFRpbWVvdXQ7XG4gICAgICB0aGlzLnNldEludGVydmFsID0gb3RoZXJBcHAuc2V0SW50ZXJ2YWw7XG4gICAgICB0aGlzLmNsZWFySW50ZXJ2YWwgPSBvdGhlckFwcC5jbGVhckludGVydmFsO1xuICAgICAgdGhpcy5jbGVhclRpbWVvdXQgPSBvdGhlckFwcC5jbGVhclRpbWVvdXQ7XG4gICAgICB0aGlzLnJlc29sdmVkUHJvbWlzZSA9IG90aGVyQXBwLnJlc29sdmVkUHJvbWlzZTtcbiAgICAgIC8vIGZldGNoIGFwaSByZWxhdGVkXG4gICAgICB0aGlzLl9jcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzID0gb3RoZXJBcHAuX2NyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3M7XG4gICAgICB0aGlzLl9SZWFkYWJsZVN0cmVhbUNsYXNzID0gb3RoZXJBcHAuX1JlYWRhYmxlU3RyZWFtQ2xhc3M7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHsgbHlueCB9ID0gb3B0aW9ucztcblxuICAgICAgdGhpcy5zZXRUaW1lb3V0ID0gdGhpcy5uYXRpdmVBcHAuc2V0VGltZW91dDtcbiAgICAgIHRoaXMuc2V0SW50ZXJ2YWwgPSB0aGlzLm5hdGl2ZUFwcC5zZXRJbnRlcnZhbDtcbiAgICAgIHRoaXMuY2xlYXJJbnRlcnZhbCA9IHRoaXMubmF0aXZlQXBwLmNsZWFySW50ZXJ2YWw7XG4gICAgICB0aGlzLmNsZWFyVGltZW91dCA9IHRoaXMubmF0aXZlQXBwLmNsZWFyVGltZW91dDtcblxuICAgICAgdGhpcy5tb2R1bGVzID0ge307XG4gICAgICB0aGlzLl9hcGlMaXN0ID0ge307XG4gICAgICB0aGlzLl90ZXh0SW5mb01hbmFnZXIgPSBuZXcgVGV4dEluZm9NYW5hZ2VyKHRoaXMuTmF0aXZlTW9kdWxlcyk7XG4gICAgICB0aGlzLnNldHVwR2V0VGV4dEluZm9BcGkoKTtcbiAgICAgIHRoaXMuX2xhenlDYWxsYWJsZU1vZHVsZXMgPSBuZXcgTWFwKCk7XG4gICAgICB0aGlzLl9uYXRpdmVBcHAgPSBDYWNoZWRGdW5jdGlvblByb3h5LmNyZWF0ZTxOYXRpdmVBcHBQcm94eT4oXG4gICAgICAgIHRoaXMuX25hdGl2ZUFwcFxuICAgICAgKTtcbiAgICAgIHRoaXMuc2hhcmVkQ29uc29sZSA9IG5hdGl2ZUNvbnNvbGU7XG4gICAgICB0aGlzLmR5bmFtaWNDb21wb25lbnRFeHBvcnRzID0ge307XG4gICAgICB0aGlzLmxvYWRlZER5bmFtaWNDb21wb25lbnRzU2V0ID0gbmV3IFNldCgpO1xuICAgICAgdGhpcy5fbGF6eUNhbGxhYmxlTW9kdWxlcyA9IG5ldyBNYXAoKTtcblxuICAgICAgdGhpcy5SZXBvcnRlciA9IG5ldyBSZXBvcnRlcihcbiAgICAgICAgKCkgPT4gdGhpcyxcbiAgICAgICAgKCkgPT4gdGhpcy5uYXRpdmVBcHBcbiAgICAgICk7XG5cbiAgICAgIC8vIGluaXQgZXZlbnRFbWl0dGVyXG4gICAgICB0aGlzLkdsb2JhbEV2ZW50RW1pdHRlciA9IG5ldyBFdmVudEVtaXR0ZXIoXG4gICAgICAgIHRoaXMuX19pbnRlcm5hbF9fY2FsbEx5bnhTZXRNb2R1bGUuYmluZCh0aGlzKVxuICAgICAgKTtcbiAgICAgIHRoaXMuX2ludGVyc2VjdGlvbk9ic2VydmVyTWFuYWdlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIoXG4gICAgICAgIHRoaXMuTmF0aXZlTW9kdWxlc1xuICAgICAgKTtcblxuICAgICAgdGhpcy5fZXhwb3N1cmVNYW5hZ2VyID0gbmV3IEV4cG9zdXJlTWFuYWdlcih0aGlzLk5hdGl2ZU1vZHVsZXMpO1xuICAgICAgdGhpcy5zZXR1cEV4cG9zdXJlQXBpKCk7XG4gICAgICB0aGlzLl9hb3BNYW5hZ2VyID0gbmV3IEFvcE1hbmFnZXIoKTtcbiAgICAgIHRoaXMuYmVmb3JlUHVibGlzaEV2ZW50ID0gdGhpcy5fYW9wTWFuYWdlci5fYmVmb3JlUHVibGlzaEV2ZW50O1xuXG4gICAgICB0aGlzLnBlcmZvcm1hbmNlID0gbmV3IFBlcmZvcm1hbmNlKFxuICAgICAgICB0aGlzLkdsb2JhbEV2ZW50RW1pdHRlcixcbiAgICAgICAgdGhpcy5uYXRpdmVBcHBcbiAgICAgICk7XG5cbiAgICAgIGNvbnN0IHByb21pc2VDdG9yID0gdGhpcy5zZXR1cFByb21pc2UoXG4gICAgICAgIHRoaXMubmF0aXZlQXBwLnNldFRpbWVvdXQsXG4gICAgICAgIHRoaXMubmF0aXZlQXBwLmNsZWFyVGltZW91dCxcbiAgICAgICAgbHlueFxuICAgICAgKTtcblxuICAgICAgdGhpcy5seW54ID0gdGhpcy5jcmVhdGVMeW54KGx5bngsIHByb21pc2VDdG9yKTtcbiAgICAgIHRoaXMuc2V0dXBKU01vZHVsZSgpO1xuICAgICAgdGhpcy5zZXR1cEludGVyc2VjdGlvbkFwaSgpO1xuICAgICAgdGhpcy5zZXR1cEZldGNoQVBJKHByb21pc2VDdG9yKTtcbiAgICB9XG4gIH1cblxuICBwcm90ZWN0ZWQgaW5pdEJhc2Uob3B0aW9uczogQXBwUHJveHlQYXJhbXM8TmF0aXZlQXBwUHJveHk+KSB7XG4gICAgY29uc3QgeyBuYXRpdmVBcHAsIHBhcmFtcyB9ID0gb3B0aW9ucztcblxuICAgIC8vIGluaXQgaWQgJiBsb2FkQ2FyZFBhcmFtXG4gICAgdGhpcy5uYXRpdmVBcHBJZCA9IG5hdGl2ZUFwcC5pZDtcbiAgICB0aGlzLl9wYXJhbXMgPSBwYXJhbXM7XG4gICAgdGhpcy5fbmF0aXZlQXBwID0gbmF0aXZlQXBwO1xuXG4gICAgLy8gaW5pdCBuYXRpdmUgTmF0aXZlTW9kdWxlc1xuICAgIHRoaXMuTmF0aXZlTW9kdWxlcyA9IG5hdGl2ZUFwcC5uYXRpdmVNb2R1bGVQcm94eTtcbiAgICB0aGlzLkx5bnhVSU1ldGhvZE1vZHVsZSA9IG5hdGl2ZUFwcC5uYXRpdmVNb2R1bGVQcm94eS5MeW54VUlNZXRob2RNb2R1bGU7XG4gICAgdGhpcy5MeW54VGVzdE1vZHVsZSA9IG5hdGl2ZUFwcC5uYXRpdmVNb2R1bGVQcm94eS5MeW54VGVzdE1vZHVsZTtcbiAgICB0aGlzLkx5bnhSZXNvdXJjZU1vZHVsZSA9IG5hdGl2ZUFwcC5uYXRpdmVNb2R1bGVQcm94eS5MeW54UmVzb3VyY2VNb2R1bGU7XG4gICAgdGhpcy5MeW54QWNjZXNzaWJpbGl0eU1vZHVsZSA9XG4gICAgICBuYXRpdmVBcHAubmF0aXZlTW9kdWxlUHJveHkuTHlueEFjY2Vzc2liaWxpdHlNb2R1bGU7XG4gICAgdGhpcy5MeW54U2V0TW9kdWxlID0gbmF0aXZlQXBwLm5hdGl2ZU1vZHVsZVByb3h5Lkx5bnhTZXRNb2R1bGU7XG4gIH1cblxuICBzdGF0aWMga0RlZmF1bHRTb3VyY2VNYXBVUkwgPSAnZGVmYXVsdCc7XG4gIHN0YXRpYyBrR2V0U291cmNlTWFwUmVsZWFzZUVycm9yTmFtZSA9IFNPVVJDRV9NQVBfUkVMRUFTRV9FUlJPUl9OQU1FO1xuICAvKipcbiAgICogbGVnYWN5IHNvdXJjZW1hcCByZWxlYXNlIHVzZSB1cmwgZGVmYXVsdFxuICAgKiB1c2VkIGZvciBiYWNrd2FyZCBjb21wYXRpYmlsaXR5XG4gICAqXG4gICAqIG5ldyB0ZW1wbGF0ZSBzaG91bGQgdXNlIHNldFNvdXJjZU1hcFJlbGVhc2VcbiAgICovXG4gIHNldCBfX3NvdXJjZW1hcF9fcmVsZWFzZV9fKHJlbGVhc2U6IHN0cmluZykge1xuICAgIGxldCBlcnJvciA9IG5ldyBFcnJvcigpO1xuICAgIGVycm9yLm5hbWUgPSAnTHlueEdldFNvdXJjZU1hcFJlbGVhc2VFcnJvcic7XG4gICAgZXJyb3IubWVzc2FnZSA9IHJlbGVhc2U7XG4gICAgZXJyb3Iuc3RhY2sgPSBgYXQgPGFub255bW91cz4gKCR7QmFzZUFwcC5rRGVmYXVsdFNvdXJjZU1hcFVSTH06MToxKWA7XG4gICAgdGhpcy5zZXRTb3VyY2VNYXBSZWxlYXNlKGVycm9yKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBTZXQgc291cmNlbWFwIHJlbGVhc2Ugd2l0aCBhIG5ld2x5IHRocm93biBlcnJvclxuICAgKiBAcGFyYW0ge0Vycm9yfSBlcnJvclxuICAgKiBUaGUgZXJyb3IgdGhyb3duIGZyb20gdGhlIGZpbGUgdGhhdCB3YW50cyB0byBzZXQgc291cmNlbWFwIHJlbGVhc2UuXG4gICAqIFRoZSB0b3AgZnJhbWUgb2YgYGVycm9yLnN0YWNrYCAqKm11c3QgYmUqKiB0aGUgZmlsZW5hbWUuXG4gICAqIFRoZSBgZXJyb3IubmFtZWAgKiptdXN0IGJlKiogYCdMeW54R2V0U291cmNlTWFwUmVsZWFzZUVycm9yJ2AuXG4gICAqIFRoZSBgZXJyb3IubWVzc2FnZWAgKiptdXN0IGJlKiogdGhlIHNvdXJjZW1hcCByZWxlYXNlLlxuICAgKlxuICAgKiBAZXhhbXBsZVxuICAgKiAoZnVuY3Rpb24gKCkge1xuICAgKiAgIHRyeSB7XG4gICAqICAgICB0aHJvdyBuZXcgRXJyb3Ioc291cmNlbWFwUmVsZWFzZSk7XG4gICAqICAgfSBjYXRjaCAoZSkge1xuICAgKiAgICAgZS5uYW1lID0gJ0x5bnhHZXRTb3VyY2VNYXBSZWxlYXNlRXJyb3InO1xuICAgKiAgICAgdHQuc2V0U291cmNlTWFwUmVsZWFzZShlKTtcbiAgICogICB9XG4gICAqIH0pKClcbiAgICovXG4gIHNldFNvdXJjZU1hcFJlbGVhc2UgPSAoZXJyb3I6IEVycm9yKSA9PiB7XG4gICAgdGhpcy5SZXBvcnRlci5zZXRTb3VyY2VNYXBSZWxlYXNlKGVycm9yKTtcbiAgfTtcblxuICBnZXRTb3VyY2VNYXBSZWxlYXNlID0gKHVybDogc3RyaW5nKTogc3RyaW5nID0+IHtcbiAgICByZXR1cm4gdGhpcy5SZXBvcnRlci5nZXRTb3VyY2VNYXBSZWxlYXNlKHVybCk7XG4gIH07XG5cbiAgZGVzdHJveSgpIHtcbiAgICB0aGlzLl9fcmVtb3ZlSW50ZXJuYWxFdmVudExpc3RlbmVycygpO1xuICAgIHRoaXMuX25hdGl2ZUFwcCA9IG51bGw7XG4gICAgdGhpcy5fcGFyYW1zID0gbnVsbDtcbiAgICB0aGlzLl9sYXp5Q2FsbGFibGVNb2R1bGVzID0gbnVsbDtcbiAgICB0aGlzLkdsb2JhbEV2ZW50RW1pdHRlciA9IG51bGw7XG4gIH1cblxuICByZWdpc3Rlck1vZHVsZShuYW1lOiBzdHJpbmcsIG1vZHVsZTogb2JqZWN0KTogdm9pZCB7XG4gICAgdGhpcy5fbGF6eUNhbGxhYmxlTW9kdWxlc1tuYW1lXSA9IG1vZHVsZTtcbiAgfVxuXG4gIGdldEpTTW9kdWxlPE1vZHVsZSA9IHVua25vd24+KG5hbWU6IHN0cmluZyk6IE1vZHVsZSB7XG4gICAgcmV0dXJuIHRoaXMuX2xhenlDYWxsYWJsZU1vZHVsZXNbbmFtZV07XG4gIH1cblxuICBzZXR1cEpTTW9kdWxlKCkge1xuICAgIHRoaXMucmVnaXN0ZXJNb2R1bGUoJ0dsb2JhbEV2ZW50RW1pdHRlcicsIHRoaXMuR2xvYmFsRXZlbnRFbWl0dGVyKTtcbiAgICB0aGlzLnJlZ2lzdGVyTW9kdWxlKCdSZXBvcnRlcicsIHRoaXMuUmVwb3J0ZXIpO1xuICB9XG5cbiAgc2V0dXBGZXRjaEFQSShQcm9taXNlOiBQcm9taXNlQ29uc3RydWN0b3IpIHtcbiAgICB0aGlzLl9jcmVhdGVSZWFkYWJsZVN0cmVhbUNsYXNzID0gY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcztcbiAgICB0aGlzLl9SZWFkYWJsZVN0cmVhbUNsYXNzID0gY3JlYXRlUmVhZGFibGVTdHJlYW1DbGFzcyhQcm9taXNlKTtcbiAgICBjb25zdCBlbmFibGVSZWFkYWJsZVN0cmVhbU1lbW9yeUZpeCA9XG4gICAgICB0aGlzLnBhcmFtcz8ucGFnZUNvbmZpZ1N1YnNldD8uZW5hYmxlUmVhZGFibGVTdHJlYW1NZW1vcnlGaXggPz8gdHJ1ZTtcbiAgICBpZiAoIW5hdGl2ZUdsb2JhbC5SZXF1ZXN0KSB7XG4gICAgICBuYXRpdmVHbG9iYWwuUmVxdWVzdCA9IFJlcXVlc3Q7XG4gICAgfVxuICAgIGlmICghbmF0aXZlR2xvYmFsLlJlc3BvbnNlKSB7XG4gICAgICBuYXRpdmVHbG9iYWwuUmVzcG9uc2UgPSBSZXNwb25zZTtcbiAgICB9XG4gICAgaWYgKCFuYXRpdmVHbG9iYWwuUmVhZGFibGVTdHJlYW0pIHtcbiAgICAgIGlmICghZW5hYmxlUmVhZGFibGVTdHJlYW1NZW1vcnlGaXgpIHtcbiAgICAgICAgbmF0aXZlR2xvYmFsLlJlYWRhYmxlU3RyZWFtID0gdGhpcy5fUmVhZGFibGVTdHJlYW1DbGFzcztcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgLy8gR2xvYmFsIFJlYWRhYmxlU3RyZWFtIHN0aWxsIGNhY2hlc1xuICAgICAgLy8gT2JqZWN0LnZhbHVlcyhuYXRpdmVHbG9iYWwubXVsdGlBcHBzKVswXS5seW54LlByb21pc2Ugb24gdGhlIGZpcnN0XG4gICAgICAvLyBgbmV3IFJlYWRhYmxlU3RyZWFtKClgIGNhbGwuIFRoaXMgaXMgYSBzaG9ydC10ZXJtIG1pdGlnYXRpb24gYW5kIGRvZXNcbiAgICAgIC8vIG5vdCBndWFyYW50ZWUgYmluZGluZyB0byB0aGUgY3VycmVudCBjYWxsZXIgYXBwLiBXaGVuIG11bHRpcGxlIGFwcHNcbiAgICAgIC8vIHNoYXJlIG9uZSBjb250ZXh0LCB0aGUgZ2xvYmFsIEFQSSBtYXkgc3RpbGwgYmluZCB0byB0aGUgZmlyc3QgYXBwLlxuICAgICAgLy8gVGhlIGxvbmctdGVybSBtaWdyYXRpb24gdGFyZ2V0IGlzIGBseW54LlJlYWRhYmxlU3RyZWFtYC5cbiAgICAgIGxldCBmaXhlZFByb21pc2U6IFByb21pc2VDb25zdHJ1Y3RvciB8IHVuZGVmaW5lZDtcbiAgICAgIG5hdGl2ZUdsb2JhbC5SZWFkYWJsZVN0cmVhbSA9IGNyZWF0ZVJlYWRhYmxlU3RyZWFtQ2xhc3Moe1xuICAgICAgICBnZXRQcm9taXNlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKGZpeGVkUHJvbWlzZSkge1xuICAgICAgICAgICAgcmV0dXJuIGZpeGVkUHJvbWlzZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgYXBwID0gT2JqZWN0LnZhbHVlcyhuYXRpdmVHbG9iYWwubXVsdGlBcHBzKVswXSBhc1xuICAgICAgICAgICAgfCBCYXNlQXBwXG4gICAgICAgICAgICB8IHVuZGVmaW5lZDtcbiAgICAgICAgICBpZiAoIWFwcD8ubHlueD8uUHJvbWlzZSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdSZWFkYWJsZVN0cmVhbSBQcm9taXNlIGlzIHVuYXZhaWxhYmxlJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGZpeGVkUHJvbWlzZSA9IGFwcC5seW54LlByb21pc2U7XG4gICAgICAgICAgcmV0dXJuIGZpeGVkUHJvbWlzZTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgX19pbnRlcm5hbF9fY2FsbEx5bnhTZXRNb2R1bGUoZnVuY3Rpb25OYW1lOiBzdHJpbmcsIHBheWxvYWQ6IGFueVtdKSB7XG4gICAgY29uc3QgbmF0aXZlRnVuY3Rpb24gPSB0aGlzLkx5bnhTZXRNb2R1bGVbZnVuY3Rpb25OYW1lXTtcbiAgICBpZiAobmF0aXZlRnVuY3Rpb24pIHtcbiAgICAgIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5jYWxsKG5hdGl2ZUZ1bmN0aW9uLCB1bmRlZmluZWQsIHBheWxvYWQpO1xuICAgIH1cbiAgfVxuXG4gIGdldCBuYXRpdmVBcHAoKTogTmF0aXZlQXBwUHJveHkge1xuICAgIHJldHVybiB0aGlzLl9uYXRpdmVBcHA7XG4gIH1cblxuICBzZXQgbmF0aXZlQXBwKG5hdGl2ZUFwcDogTmF0aXZlQXBwUHJveHkpIHtcbiAgICB0aGlzLl9uYXRpdmVBcHAgPSBuYXRpdmVBcHA7XG4gIH1cblxuICAvKipcbiAgICogUmUtZXZhbHVhdGUgdGhpcyBjYXJkJ3MgZW50cnkgdXNpbmcgaXRzIGV4aXN0aW5nIG5hdGl2ZSBsb2FkaW5nIGNvbnRleHQuXG4gICAqIFRoZSBmcmFtZXdvcmsgbXVzdCByZXRpcmUgaXRzIHByZXZpb3VzIGxpZmV0aW1lIGJlZm9yZSBjYWxsaW5nIHRoaXMgbWV0aG9kLlxuICAgKiBNb2R1bGUgcmVzdWx0IGNhY2hlcyBhcmUgY2xlYXJlZDsgY29tcGlsZWQgZmFjdG9yaWVzIHJlbWFpbiByZXVzYWJsZS5cbiAgICogQHBhcmFtIHVwZGF0ZURhdGEgLSBEYXRhIHBhc3NlZCB0byB0aGUgbmV3IGNhcmQncyByZWxvYWQgaW5pdGlhbGl6YXRpb24uXG4gICAqIEBwYXJhbSBvcHRpb25zIC0gT3B0aW9ucyByZWNlaXZlZCBmcm9tIHRoZSBuYXRpdmUgcmVsb2FkIGNhbGxiYWNrLlxuICAgKiBAcmV0dXJucyBXaGV0aGVyIHRoZSBuZXcgY2FyZCBsb2FkZWQgc3VjY2Vzc2Z1bGx5LlxuICAgKi9cbiAgcmVsb2FkQ2FyZCh1cGRhdGVEYXRhPzogb2JqZWN0LCBvcHRpb25zPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pOiBib29sZWFuIHtcbiAgICB0aGlzLl9fcmVtb3ZlSW50ZXJuYWxFdmVudExpc3RlbmVycygpO1xuICAgIGNvbnN0IGNhY2hlID0gdGhpcy5seW54LnJlcXVpcmVNb2R1bGUuY2FjaGU7XG4gICAgZm9yIChjb25zdCBwYXRoIG9mIE9iamVjdC5rZXlzKGNhY2hlKSkge1xuICAgICAgZGVsZXRlIGNhY2hlW3BhdGhdO1xuICAgIH1cbiAgICB0aGlzLmx5bngubG9hZFNjcmlwdC5jYWNoZSA9IHt9O1xuICAgIHJldHVybiBuYXRpdmVHbG9iYWwubG9hZENhcmQoXG4gICAgICB0aGlzLm5hdGl2ZUFwcCxcbiAgICAgIHtcbiAgICAgICAgLi4udGhpcy5wYXJhbXMsXG4gICAgICAgIHVwZGF0ZURhdGEsXG4gICAgICAgIHByb2Nlc3Nvck5hbWU6IG9wdGlvbnM/LnByb2Nlc3Nvck5hbWUgYXMgbG9hZENhcmRQYXJhbXNbJ3Byb2Nlc3Nvck5hbWUnXSxcbiAgICAgICAgaXNSZWxvYWQ6IHRydWUsXG4gICAgICB9LFxuICAgICAgdGhpcy5seW54LmdldE5hdGl2ZUx5bngoKVxuICAgICk7XG4gIH1cblxuICBnZXQgcGFyYW1zKCk6IGxvYWRDYXJkUGFyYW1zIHtcbiAgICByZXR1cm4gdGhpcy5fcGFyYW1zO1xuICB9XG5cbiAgc2V0IGFwaUxpc3QoYXBpOiBvYmplY3QpIHtcbiAgICB0aGlzLl9hcGlMaXN0ID0geyAuLi50aGlzLl9hcGlMaXN0LCAuLi5hcGkgfTtcbiAgfVxuXG4gIHNldHVwSW50ZXJzZWN0aW9uQXBpKCkge1xuICAgIGxldCBzZWxmID0gdGhpcztcbiAgICB0aGlzLl9hcGlMaXN0WydjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlciddID0gZnVuY3Rpb24gKFxuICAgICAgY29tcG9uZW50OiB7IGNvbXBvbmVudElkOiBzdHJpbmcgfSAmIHsgW2tleTogc3RyaW5nXTogYW55IH0sXG4gICAgICBvcHRpb25zPzoge1xuICAgICAgICB0aHJlc2hvbGRzPzogW107XG4gICAgICAgIGluaXRpYWxSYXRpbz86IG51bWJlcjtcbiAgICAgICAgb2JzZXJ2ZUFsbD86IGJvb2xlYW47XG4gICAgICB9XG4gICAgKSB7XG4gICAgICBjb25zdCB7IGNvbXBvbmVudElkID0gJycgfSA9IGNvbXBvbmVudDtcbiAgICAgIHJldHVybiBzZWxmLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIuY3JlYXRlSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoXG4gICAgICAgIGNvbXBvbmVudElkLFxuICAgICAgICBvcHRpb25zXG4gICAgICApO1xuICAgIH07XG4gICAgdGhpcy5seW54WydjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlciddID0gdGhpcy5fYXBpTGlzdFtcbiAgICAgICdjcmVhdGVJbnRlcnNlY3Rpb25PYnNlcnZlcidcbiAgICBdIGFzIENyZWF0ZUludGVyc2VjdGlvbk9ic2VydmVyRnVuYztcbiAgfVxuXG4gIG9uSW50ZXJzZWN0aW9uT2JzZXJ2ZXJFdmVudChcbiAgICBvYnNlcnZlcklkOiBudW1iZXIsXG4gICAgY2FsbGJhY2tJZDogbnVtYmVyLFxuICAgIGRhdGE6IFJlY29yZDxhbnksIGFueT5cbiAgKTogdm9pZCB7XG4gICAgY29uc3Qgb2JzZXJ2ZXIgPSB0aGlzLl9pbnRlcnNlY3Rpb25PYnNlcnZlck1hbmFnZXIuZ2V0T2JzZXJ2ZXIob2JzZXJ2ZXJJZCk7XG4gICAgaWYgKG9ic2VydmVyKSB7XG4gICAgICBvYnNlcnZlci5pbnZva2VDYWxsYmFjayhjYWxsYmFja0lkLCBkYXRhKTtcbiAgICB9XG4gIH1cblxuICBzZXR1cEdldFRleHRJbmZvQXBpID0gKCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuX2FwaUxpc3RbJ2dldFRleHRJbmZvJ10gPSAoXG4gICAgICB0ZXh0OiBTdHJpbmcsXG4gICAgICBvcHRpb25zPzogVGV4dEluZm9cbiAgICApOiBUZXh0TWV0cmljcyA9PiB7XG4gICAgICByZXR1cm4gdGhpcy5fdGV4dEluZm9NYW5hZ2VyLmdldFRleHRJbmZvKHRleHQsIG9wdGlvbnMpO1xuICAgIH07XG4gIH07XG5cbiAgc2V0dXBFeHBvc3VyZUFwaSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLl9hcGlMaXN0WydyZXN1bWVFeHBvc3VyZSddID0gKCk6IHZvaWQgPT4ge1xuICAgICAgdGhpcy5fZXhwb3N1cmVNYW5hZ2VyLnJlc3VtZUV4cG9zdXJlKCk7XG4gICAgfTtcbiAgICB0aGlzLl9hcGlMaXN0WydzdG9wRXhwb3N1cmUnXSA9IChvcHRpb25zPzoge1xuICAgICAgc2VuZEV2ZW50PzogYm9vbGVhbjtcbiAgICB9KTogdm9pZCA9PiB7XG4gICAgICB0aGlzLl9leHBvc3VyZU1hbmFnZXIuc3RvcEV4cG9zdXJlKFxuICAgICAgICBvcHRpb25zID8gb3B0aW9ucyA6IHsgc2VuZEV2ZW50OiB0cnVlIH1cbiAgICAgICk7XG4gICAgfTtcbiAgICB0aGlzLl9hcGlMaXN0WydzZXRPYnNlcnZlckZyYW1lUmF0ZSddID0gKG9wdGlvbnM/OiB7XG4gICAgICBmb3JQYWdlUmVjdD86IG51bWJlcjtcbiAgICAgIGZvckV4cG9zdXJlQ2hlY2s/OiBudW1iZXI7XG4gICAgfSk6IHZvaWQgPT4ge1xuICAgICAgdGhpcy5fZXhwb3N1cmVNYW5hZ2VyLnNldE9ic2VydmVyRnJhbWVSYXRlKFxuICAgICAgICBvcHRpb25zID8gb3B0aW9ucyA6IHsgZm9yUGFnZVJlY3Q6IDIwLCBmb3JFeHBvc3VyZUNoZWNrOiAyMCB9XG4gICAgICApO1xuICAgIH07XG4gIH07XG5cbiAgcmVwb3J0RXJyb3IoZXJyb3I6IEVycm9yKSB7XG4gICAgcmV0dXJuIHRoaXMubHlueC5yZXBvcnRFcnJvcihlcnJvcik7XG4gIH1cblxuICBoYW5kbGVFcnJvcihcbiAgICBlcnJvcjogQmFzZUVycm9yLFxuICAgIG9yaWdpbkVycm9yPzogRXJyb3IsXG4gICAgZXJyb3JMZXZlbD86IEx5bnhFcnJvckxldmVsXG4gICkge1xuICAgIHJlcG9ydEVycm9yKGVycm9yLCB0aGlzLm5hdGl2ZUFwcCwge1xuICAgICAgb3JpZ2luRXJyb3IsXG4gICAgICBnZXRTb3VyY2VNYXBSZWxlYXNlOiB0aGlzLmdldFNvdXJjZU1hcFJlbGVhc2UsXG4gICAgICBlcnJvckxldmVsOiBlcnJvckxldmVsLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlVXNlckVycm9yKFxuICAgIGVycm9yPzogRXJyb3IsXG4gICAgb3V0ZXJDYXVzZT86IHVua25vd24sXG4gICAgZXJyb3JMZXZlbD86IEx5bnhFcnJvckxldmVsLFxuICAgIHByZWZpeD86IHN0cmluZ1xuICApOiB2b2lkIHtcbiAgICBsZXQgeyBtZXNzYWdlLCBuYW1lLCBzdGFjaywgY2F1c2UgfSA9IGVycm9yIHx8IHt9O1xuICAgIGlmICghbWVzc2FnZSkge1xuICAgICAgLy8gSWYgdGhlcmUgaXMgbm8gZXJyb3IgbWVzc2FnZSBpbiBlcnJvciwgbWVhbnMgdGhhdCBpdCBpcyBub3QgYW4gZXJyb3ItbGlrZSBvYmplY3QuXG4gICAgICAvLyBXZSBjb25zdHJ1Y3QgYSBuZXcgRXJyb3IgdXNpbmcgSlNPTi5zdHJpbmdpZnlcbiAgICAgICh7IG1lc3NhZ2UsIG5hbWUsIHN0YWNrIH0gPSBuZXcgRXJyb3IoSlNPTi5zdHJpbmdpZnkoZXJyb3IpKSk7XG4gICAgfVxuICAgIGNhdXNlID0gY2F1c2UgPz8gb3V0ZXJDYXVzZTtcbiAgICBjb25zdCB1c2VyRXJyb3IgPSBuZXcgVXNlclJ1bnRpbWVFcnJvcihcbiAgICAgIHByZWZpeCA/IGAke3ByZWZpeH0gJHtuYW1lfTogJHttZXNzYWdlfWAgOiBgJHtuYW1lfTogJHttZXNzYWdlfWAsXG4gICAgICBzdGFja1xuICAgICk7XG4gICAgdXNlckVycm9yLmNhdXNlID0gY2F1c2U7XG4gICAgdGhpcy5oYW5kbGVFcnJvcih1c2VyRXJyb3IsIGVycm9yLCBlcnJvckxldmVsKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICovXG4gIGhhbmRsZUludGVybmFsRXJyb3IoZXJyb3I/OiBFcnJvciwgY2F1c2U/OiB1bmtub3duKTogdm9pZCB7XG4gICAgbGV0IHsgbWVzc2FnZSwgbmFtZSwgc3RhY2sgfSA9IGVycm9yIHx8IHt9O1xuICAgIGlmICghbWVzc2FnZSkge1xuICAgICAgLy8gSWYgdGhlcmUgaXMgbm8gZXJyb3IgbWVzc2FnZSBpbiBlcnJvciwgbWVhbnMgdGhhdCBpdCBpcyBub3QgYW4gZXJyb3ItbGlrZSBvYmplY3QuXG4gICAgICAvLyBXZSBjb25zdHJ1Y3QgYSBuZXcgRXJyb3IgdXNpbmcgSlNPTi5zdHJpbmdpZnlcbiAgICAgICh7IG1lc3NhZ2UsIG5hbWUsIHN0YWNrIH0gPSBuZXcgRXJyb3IoSlNPTi5zdHJpbmdpZnkoZXJyb3IpKSk7XG4gICAgfVxuICAgIGNvbnN0IGludGVybmFsRXJyb3IgPSBuZXcgSW50ZXJuYWxSdW50aW1lRXJyb3IoXG4gICAgICBgJHtuYW1lfTogJHttZXNzYWdlfWAsXG4gICAgICBzdGFja1xuICAgICk7XG4gICAgaW50ZXJuYWxFcnJvci5jYXVzZSA9IGNhdXNlO1xuICAgIHRoaXMuaGFuZGxlRXJyb3IoaW50ZXJuYWxFcnJvciwgZXJyb3IpO1xuICB9XG5cbiAgLyoqXG4gICAqIEdldCBhIGV4dGVybmFsIGVudiB3aXRoIGJvb2xlYW4gdmFsdWUuXG4gICAqIFRoZSBzYW1lIGFzIGBiYXNlOjpMeW54RW52OjpHZXRJbnN0YW5jZSgpLkdldEJvb2xFbnZgXG4gICAqXG4gICAqIEBwYXJhbSB7RW52S2V5fSBrZXkgVGhlIHtAbGluayBFbnZLZXl9LCBzaG91bGQgYmUgcGxhY2VkIGluIGBseW54X2Vudi5oYFxuICAgKi9cbiAgZ2V0Qm9vbEVudihrZXk6IEVudktleSk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGVudiA9IHRoaXMubmF0aXZlQXBwLmdldEVudihrZXkpO1xuICAgIHJldHVybiBlbnY/LnRvTG93ZXJDYXNlKCkgPT09ICd0cnVlJztcbiAgfVxuXG4gIC8qKlxuICAgKiBAaW50ZXJuYWxcbiAgICogQHN0YXRpY1xuICAgKiBUaGUgTHlueEdyb3VwIGxldmVsIGNhY2hlIGZvciByZXF1aXJlTW9kdWxlICwge0BsaW5rIHJlZ2lzdGVyTW9kdWxlfVxuICAgKi9cbiAgc3RhdGljIF8kZmFjdG9yeUNhY2hlOiBSZWNvcmQ8XG4gICAgc3RyaW5nLFxuICAgIDxUPihpbmplY3RlZDogeyB0dDogQmFzZUFwcCB9KSA9PiBUXG4gID4gPSB7fTtcblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqIEBzdGF0aWNcbiAgICogVGhlIEx5bnhHcm91cCBsZXZlbCBjYWNoZSBmb3IgbG9hZFNjcmlwdFxuICAgKi9cbiAgc3RhdGljIF8kbG9hZFNjcmlwdENhY2hlOiBSZWNvcmQ8c3RyaW5nLCBCdW5kbGVJbml0UmV0dXJuT2JqIHwgRnVuY3Rpb24+ID0ge307XG5cbiAgLyoqXG4gICAqIEBpbnRlcm5hbFxuICAgKiBFeGVjdXRlIHRoZSBsb2FkZWQgSlMgbW9kdWxlICwgIENhbGxlZCBieSB7QGxpbmsgcmVxdWlyZU1vZHVsZX0gJiB7QGxpbmsgcmVxdWlyZU1vZHVsZUFzeW5jfVxuICAgKiBAdGhyb3dzIHtVc2VyUnVudGltZUVycm9yfSB3aGVuIGxvYWRpbmcgb3IgZXZhbHVhdGluZyBmYWlsZWRcbiAgICogQHRocm93cyB7RXJyb3J9IHdoZW4gZXhlY3V0aW5nIGZhaWxlZFxuICAgKi9cbiAgcHJpdmF0ZSBfJGV4ZWN1dGVJbml0PFQ+KFxuICAgIGV4cG9ydHM6IFJldHVyblR5cGU8TmF0aXZlQXBwWydsb2FkU2NyaXB0J10+LFxuICAgIHtcbiAgICAgIHBhdGgsXG4gICAgICBlbnRyeU5hbWUsXG4gICAgICBzaG91bGRDYWNoZUZhY3RvcnkgPSB0cnVlLFxuICAgICAgY2FjaGVLZXksXG4gICAgfToge1xuICAgICAgcGF0aDogc3RyaW5nO1xuICAgICAgZW50cnlOYW1lPzogc3RyaW5nO1xuICAgICAgc2hvdWxkQ2FjaGVGYWN0b3J5PzogYm9vbGVhbjtcbiAgICAgIGNhY2hlS2V5Pzogc3RyaW5nO1xuICAgIH1cbiAgKTogVCB7XG4gICAgbGV0IGZhY3Rvcnk6IDxUPihpbmplY3RlZDogeyB0dDogQmFzZUFwcCB9KSA9PiBUO1xuICAgIGlmIChleHBvcnRzICYmIGV4cG9ydHMuaW5pdCkge1xuICAgICAgLy8gYXBwLXNlcnZpY2UuanMgYW5kIGNvbW1vbi1jaHVuay5qcyB3aXRoIG5ldyBmb3JtYXQgd2lsbCBoYXZlIGluaXQgZnVuY3Rpb25cbiAgICAgIGZhY3RvcnkgPSBleHBvcnRzLmluaXQuYmluZChleHBvcnRzKTtcbiAgICB9IGVsc2UgaWYgKG5hdGl2ZUdsb2JhbC5pbml0QnVuZGxlKSB7XG4gICAgICAvLyBjb21tb24tY2h1bmsuanMgd2l0aCBvbGQgZm9ybWF0IHdpbGwgc2V0IGdsb2JhbC5pbml0QnVuZGxlIGR1cmluZyBsb2FkU2NyaXB0XG4gICAgICBmYWN0b3J5ID0gbmF0aXZlR2xvYmFsLmluaXRCdW5kbGUuYmluZChuYXRpdmVHbG9iYWwuaW5pdEJ1bmRsZSk7XG4gICAgICBkZWxldGUgbmF0aXZlR2xvYmFsLmluaXRCdW5kbGU7IC8vIHNob3VsZCBkZWxldGUgaW5pdEJ1bmRsZSBhZnRlciB1c2VkXG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIG5vIGZhY3RvcnkgZnVuY3Rpb24gZm91bmQsIHByb2JhYmx5IGxvYWRTY3JpcHQgZmFpbGVkLlxuICAgICAgLy8gVE9ETyh3YW5ncWluZ3l1KTogZG8gbm90IHRocm93IHRoaXMgd2hlbiBgbmF0aXZlQXBwLmxvYWRTY3JpcHRgIHN1cHBvcnQgZXhjZXB0aW9uc1xuICAgICAgdGhyb3cgbmV3IFVzZXJSdW50aW1lRXJyb3IoXG4gICAgICAgIGBsb2FkIGZhaWxlZC4gcGF0aDoke3BhdGh9LGVudHJ5TmFtZToke2VudHJ5TmFtZX1gXG4gICAgICApO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgdGhpcy5seW54LnBlcmZvcm1hbmNlLnByb2ZpbGVTdGFydChUcmFjZUV2ZW50RGVmLkVYRUNVVEVfTE9BREVEX1NDUklQVCwge1xuICAgICAgICBhcmdzOiB7IHBhdGggfSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgcmV0ID0gZmFjdG9yeTxUPih7IHR0OiB0aGlzIH0pO1xuXG4gICAgICAvLyBIZXJlIG1lYW5zIHRoYXQgbm8gZXJyb3Igb2NjdXJyZWQgd2hlbiBleGVjdXRpbmcuXG4gICAgICAvLyBPbmx5IHRoZW4gd2UgY2FjaGUgdGhlIGZhY3RvcnkuXG4gICAgICBpZiAoc2hvdWxkQ2FjaGVGYWN0b3J5KSB7XG4gICAgICAgIEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbcGF0aF0gPSBmYWN0b3J5O1xuICAgICAgfVxuICAgICAgYWRkTG9hZFNjcmlwdENhY2hlKGNhY2hlS2V5LCBleHBvcnRzKTtcblxuICAgICAgcmV0dXJuIHJldDtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgdGhpcy5seW54LnBlcmZvcm1hbmNlLnByb2ZpbGVFbmQoKTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogQGludGVybmFsXG4gICAqIFVzZWQgdG8gbG9hZCB0aGUganNvbiBtb2R1bGUuIENhbGxlZCBieSB7QGxpbmsgcmVxdWlyZU1vZHVsZX0gJiB7QGxpbmsgcmVxdWlyZU1vZHVsZUFzeW5jfVxuICAgKiBAcGFyYW0gY29udGVudFxuICAgKiBAcGFyYW0gcGF0aFxuICAgKiBAcHJpdmF0ZVxuICAgKi9cbiAgcHJpdmF0ZSBfJGV4ZWN1dGVKU09OPFQ+KFxuICAgIGNvbnRlbnQ6IFJldHVyblR5cGU8TmF0aXZlQXBwWydyZWFkU2NyaXB0J10+LFxuICAgIHsgcGF0aCB9OiB7IHBhdGg6IHN0cmluZzsgZW50cnlOYW1lPzogc3RyaW5nIH1cbiAgKTogVCB7XG4gICAgY29uc3QgcmV0ID0gSlNPTi5wYXJzZShjb250ZW50KTtcbiAgICBjb25zdCBpbml0ID0gKCkgPT4gcmV0O1xuICAgIEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbcGF0aF0gPSBpbml0O1xuICAgIHJldHVybiByZXQ7XG4gIH1cblxuICByZXF1aXJlTW9kdWxlPFQ+KFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBlbnRyeU5hbWU/OiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IHsgdGltZW91dDogbnVtYmVyIH1cbiAgKTogVCB7XG4gICAgY29uc3QgaW5pdCA9IEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbcGF0aF07XG4gICAgaWYgKHRoaXMuc2hvdWxkVXNlTW9kdWxlQ2FjaGUoKSAmJiBpbml0KSB7XG4gICAgICAvLyBjYWNoZSBoaXRcbiAgICAgIHJldHVybiB0aGlzLl8kZXhlY3V0ZUluaXQ8VD4oeyBpbml0IH0sIHsgcGF0aCwgZW50cnlOYW1lIH0pO1xuICAgIH1cblxuICAgIC8vIGNhY2hlIG1pc3NcbiAgICBpZiAocGF0aC5zcGxpdCgnPycpWzBdLmVuZHNXaXRoKCcuanNvbicpKSB7XG4gICAgICBjb25zdCBjb250ZW50ID0gdGhpcy5uYXRpdmVBcHAucmVhZFNjcmlwdChwYXRoLCB7XG4gICAgICAgIGR5bmFtaWNDb21wb25lbnRFbnRyeTogZW50cnlOYW1lID8/IERFRkFVTFRfRU5UUlksXG4gICAgICAgIC4uLm9wdGlvbnMsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiB0aGlzLl8kZXhlY3V0ZUpTT04oY29udGVudCwgeyBwYXRoLCBlbnRyeU5hbWUgfSk7XG4gICAgfVxuICAgIGNvbnN0IGNhY2hlS2V5ID0gdGhpcy5nZXRMb2FkU2NyaXB0Q2FjaGVLZXkoXG4gICAgICBwYXRoLFxuICAgICAgZW50cnlOYW1lLFxuICAgICAgdGhpcy5wYXJhbXMuc3JjTmFtZVxuICAgICk7XG4gICAgY29uc3QgY2FjaGUgPSB0cnlHZXRMb2FkU2NyaXB0Q2FjaGUoY2FjaGVLZXkpO1xuICAgIGlmIChjYWNoZSkge1xuICAgICAgLy8gY2FjaGUgaGl0XG4gICAgICByZXR1cm4gdGhpcy5fJGV4ZWN1dGVJbml0PFQ+KGNhY2hlIGFzIEJ1bmRsZUluaXRSZXR1cm5PYmosIHtcbiAgICAgICAgcGF0aCxcbiAgICAgICAgZW50cnlOYW1lLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGV4cG9ydHMgPSB0aGlzLm5hdGl2ZUFwcC5sb2FkU2NyaXB0KHBhdGgsIGVudHJ5TmFtZSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gdGhpcy5fJGV4ZWN1dGVJbml0PFQ+KGV4cG9ydHMsIHsgcGF0aCwgZW50cnlOYW1lLCBjYWNoZUtleSB9KTtcbiAgICB9XG4gIH1cblxuICByZXF1aXJlTW9kdWxlQXN5bmM8VD4oXG4gICAgcGF0aDogc3RyaW5nLFxuICAgIGNhbGxiYWNrOiAoZXJyb3I/OiBFcnJvciwgZXhwb3J0cz86IFQpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgaW5pdCA9IEJhc2VBcHAuXyRmYWN0b3J5Q2FjaGVbcGF0aF07XG4gICAgaWYgKHRoaXMuc2hvdWxkVXNlTW9kdWxlQ2FjaGUoKSAmJiBpbml0KSB7XG4gICAgICAvLyBjYWNoZSBoaXRcbiAgICAgIGNhbGxiYWNrKG51bGwsIHRoaXMuXyRleGVjdXRlSW5pdDxUPih7IGluaXQgfSwgeyBwYXRoIH0pKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgLy8gY2FjaGUgbWlzc1xuICAgIGlmIChwYXRoLnNwbGl0KCc/JylbMF0uZW5kc1dpdGgoJy5qc29uJykpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSB0aGlzLm5hdGl2ZUFwcC5yZWFkU2NyaXB0KHBhdGgpO1xuICAgICAgICBjb25zdCByZXQgPSB0aGlzLl8kZXhlY3V0ZUpTT048VD4oY29udGVudCwgeyBwYXRoIH0pO1xuICAgICAgICBjYWxsYmFjayhudWxsLCByZXQpO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjYWxsYmFjayhlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBnZXQgY2FjaGUgZmlyc3RcbiAgICBjb25zdCBjYWNoZUtleSA9IHRoaXMuZ2V0TG9hZFNjcmlwdENhY2hlS2V5KFxuICAgICAgcGF0aCxcbiAgICAgIHVuZGVmaW5lZCxcbiAgICAgIHRoaXMucGFyYW1zLnNyY05hbWVcbiAgICApO1xuICAgIGNvbnN0IGNhY2hlID0gdHJ5R2V0TG9hZFNjcmlwdENhY2hlKGNhY2hlS2V5KTtcbiAgICBpZiAoY2FjaGUpIHtcbiAgICAgIC8vIGNhY2hlIGhpdFxuICAgICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGNhbGxiYWNrKFxuICAgICAgICAgIG51bGwsXG4gICAgICAgICAgdGhpcy5fJGV4ZWN1dGVJbml0KGNhY2hlIGFzIEJ1bmRsZUluaXRSZXR1cm5PYmosIHsgcGF0aCB9KVxuICAgICAgICApO1xuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjYWxsYmFjayhlKTtcbiAgICAgIH1cbiAgICB9XG4gICAgLy8gQ3JlYXRlIGFuIGVycm9yIGhlcmUgdG8gbWFrZSBzdXJlIHRoZSBzdGFjayBjb250YWluc1xuICAgIC8vIGx5bngucmVxdWlyZU1vZHVsZUFzeW5jIGFuZCBpdCdzIGNhbGxlci5cbiAgICBjb25zdCBlcnJvciA9IG5ldyBFcnJvcigpO1xuICAgIHRoaXMubmF0aXZlQXBwLmxvYWRTY3JpcHRBc3luYyhwYXRoLCAobWVzc2FnZSwgZXhwb3J0cyk6IHZvaWQgPT4ge1xuICAgICAgaWYgKG1lc3NhZ2UpIHtcbiAgICAgICAgZXJyb3IubWVzc2FnZSA9IG1lc3NhZ2U7XG4gICAgICAgIC8vIE9ubHkgb3ZlcnJpZGUgZXJyb3IubWVzc2FnZSBzbyB0aGF0IHdlIGNvdWxkIHByaXZpZGUgc3RhY2sgd2l0aFxuICAgICAgICAvLyBseW54LnJlcXVpcmVNb2R1bGVBc3luYyBhbmQgaXQncyBjYWxsZXIuXG4gICAgICAgIHJldHVybiBjYWxsYmFjayhlcnJvcik7XG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBjYWxsYmFjayhudWxsLCB0aGlzLl8kZXhlY3V0ZUluaXQoZXhwb3J0cywgeyBwYXRoLCBjYWNoZUtleSB9KSk7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHJldHVybiBjYWxsYmFjayhlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHJlcXVpcmUocGF0aDogc3RyaW5nLCBwYXJhbXM/OiByZXF1aXJlUGFyYW1PYmopIHtcbiAgICBjb25zdCB0aGF0ID0gdGhpcztcbiAgICBpZiAodHlwZW9mIHBhdGggIT09ICdzdHJpbmcnKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ3JlcXVpcmUgYXJncyBtdXN0IGJlIGEgc3RyaW5nJyk7XG4gICAgfVxuICAgIGNvbnN0IGVudHJ5TmFtZSA9XG4gICAgICBwYXJhbXMgJiYgcGFyYW1zLmR5bmFtaWNDb21wb25lbnRFbnRyeVxuICAgICAgICA/IHBhcmFtcy5keW5hbWljQ29tcG9uZW50RW50cnlcbiAgICAgICAgOiBERUZBVUxUX0VOVFJZO1xuICAgIGlmICghdGhhdC5tb2R1bGVzW2VudHJ5TmFtZV0pIHtcbiAgICAgIHRoYXQubW9kdWxlc1tlbnRyeU5hbWVdID0ge307XG4gICAgfVxuICAgIGxldCBtb2R1bGUgPSB0aGF0Lm1vZHVsZXNbZW50cnlOYW1lXVtwYXRoXTtcbiAgICBpZiAoIW1vZHVsZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby11bnVzZWQtdmFyc1xuICAgICAgICBjb25zdCB0dCA9IHRoYXQ7XG4gICAgICAgIGNvbnN0IGpzQ29udGVudCA9IHRoYXQuX25hdGl2ZUFwcC5yZWFkU2NyaXB0KHBhdGgsIHtcbiAgICAgICAgICBkeW5hbWljQ29tcG9uZW50RW50cnk6IGVudHJ5TmFtZSxcbiAgICAgICAgfSk7XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1ldmFsXG4gICAgICAgIGV2YWwoanNDb250ZW50KTtcbiAgICAgICAgbW9kdWxlID0gdGhhdC5tb2R1bGVzW2VudHJ5TmFtZV1bcGF0aF07XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHRoaXMuaGFuZGxlRXJyb3IoXG4gICAgICAgICAgbmV3IFVzZXJSdW50aW1lRXJyb3IoXG4gICAgICAgICAgICBgZXZhbCB1c2VyOiAke3RoYXQuX25hdGl2ZUFwcC5pZH0gZXJyb3I6ICR7ZS5tZXNzYWdlfWAsXG4gICAgICAgICAgICBlLnN0YWNrXG4gICAgICAgICAgKSxcbiAgICAgICAgICBlXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGlmICghdGhhdC5tb2R1bGVzW2VudHJ5TmFtZV1bcGF0aF0pIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICAgIGBtb2R1bGUgJHtwYXRofSBpbiAke2VudHJ5TmFtZX0gaXMgbm90IGRlZmluZWQgaW4gY2FyZDogJHt0aGF0Ll9uYXRpdmVBcHAuaWR9YFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghbW9kdWxlLmhhc1J1bikge1xuICAgICAgY29uc3QgeyBmYWN0b3J5IH0gPSBtb2R1bGU7XG4gICAgICBjb25zdCBfbW9kdWxlID0ge1xuICAgICAgICBleHBvcnRzOiB7fSxcbiAgICAgIH07XG4gICAgICBsZXQgcmVzO1xuXG4gICAgICBtb2R1bGUuaGFzUnVuID0gdHJ1ZTtcbiAgICAgIG1vZHVsZS5leHBvcnRzID0gX21vZHVsZS5leHBvcnRzO1xuICAgICAgaWYgKHR5cGVvZiBmYWN0b3J5ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGNvbnN0IGluUmVxdWlyZUNvcHkgPSBpblJlcXVpcmUuY2FsbCh0aGF0LCBwYXRoKTtcbiAgICAgICAgY29uc3QgdHQgPSB0aGF0O1xuICAgICAgICByZXMgPSBmYWN0b3J5KFxuICAgICAgICAgIGluUmVxdWlyZUNvcHksXG4gICAgICAgICAgX21vZHVsZSxcbiAgICAgICAgICBfbW9kdWxlLmV4cG9ydHMsXG4gICAgICAgICAgdGhhdC5DYXJkLmJpbmQodHQpLFxuICAgICAgICAgIHRoYXQuc2V0VGltZW91dCxcbiAgICAgICAgICB0aGF0LnNldEludGVydmFsLFxuICAgICAgICAgIHRoYXQuY2xlYXJJbnRlcnZhbCxcbiAgICAgICAgICB0aGF0LmNsZWFyVGltZW91dCxcbiAgICAgICAgICB0aGF0Lk5hdGl2ZU1vZHVsZXMsXG4gICAgICAgICAgdGhhdC5fYXBpTGlzdCxcbiAgICAgICAgICB0aGF0LnNoYXJlZENvbnNvbGUsXG4gICAgICAgICAgdGhhdC5Db21wb25lbnQuYmluZCh0dCksXG4gICAgICAgICAgcGFyYW1zPy5SZWFjdEx5bngsXG4gICAgICAgICAgdGhhdC5uYXRpdmVBcHBJZCxcbiAgICAgICAgICB0aGF0LkJlaGF2aW9yLmJpbmQodHQpLFxuICAgICAgICAgIEx5bnhKU0JJLFxuICAgICAgICAgIHRoYXQubHlueCxcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHdpbmRvd1xuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gZG9jdW1lbnRcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGZyYW1lc1xuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gc2VsZlxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gbG9jYXRpb25cbiAgICAgICAgICB1bmRlZmluZWQsIC8vIG5hdmlnYXRvclxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gbG9jYWxTdG9yYWdlXG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBoaXN0b3J5XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBDYWNoZXNcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHNjcmVlblxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gYWxlcnRcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIGNvbmZpcm1cbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHByb21wdFxuICAgICAgICAgIHRoYXQubHlueC5mZXRjaCwgLy8gZmV0Y2hcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIFhNTEh0dHBSZXF1ZXN0XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBXZWJTb2NrZXRcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHdlYmtpdFxuICAgICAgICAgIHVuZGVmaW5lZCwgLy8gUmVwb3J0ZXJcbiAgICAgICAgICB1bmRlZmluZWQsIC8vIHByaW50XG4gICAgICAgICAgdW5kZWZpbmVkLCAvLyBnbG9iYWxcbiAgICAgICAgICB0aGF0LnJlcXVlc3RBbmltYXRpb25GcmFtZSxcbiAgICAgICAgICB0aGF0LmNhbmNlbEFuaW1hdGlvbkZyYW1lXG4gICAgICAgICk7XG4gICAgICAgIG1vZHVsZS5leHBvcnRzID0gX21vZHVsZS5leHBvcnRzIHx8IHJlcztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuICB9XG5cbiAgZGVmaW5lKHBhdGg6IHN0cmluZywgZmFjdG9yeTogQU1ERmFjdG9yeSwgZW50cnlOYW1lPzogc3RyaW5nKSB7XG4gICAgZW50cnlOYW1lID0gZW50cnlOYW1lID8gZW50cnlOYW1lIDogREVGQVVMVF9FTlRSWTtcbiAgICBpZiAoIXRoaXMubW9kdWxlc1tlbnRyeU5hbWVdKSB7XG4gICAgICB0aGlzLm1vZHVsZXNbZW50cnlOYW1lXSA9IHt9O1xuICAgIH1cbiAgICB0aGlzLm1vZHVsZXNbZW50cnlOYW1lXVtwYXRoXSA9IHtcbiAgICAgIGhhc1J1bjogZmFsc2UsXG4gICAgICBmYWN0b3J5OiBmYWN0b3J5LmJpbmQodGhpcyksXG4gICAgfTtcbiAgfVxuXG4gIGxvYWRTY3JpcHQ8VD4oXG4gICAgdXJsOiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IHsgYnVuZGxlTmFtZT86IHN0cmluZzsgdXNlTW9kdWxlV3JhcHBlcj86IGJvb2xlYW4gfVxuICApOiBUIHtcbiAgICBjb25zdCB7IGJ1bmRsZU5hbWUgPSBERUZBVUxUX0VOVFJZLCB1c2VNb2R1bGVXcmFwcGVyID0gZmFsc2UgfSA9XG4gICAgICBvcHRpb25zIHx8IHt9O1xuICAgIGNvbnN0IGNhY2hlS2V5ID0gdGhpcy5nZXRMb2FkU2NyaXB0Q2FjaGVLZXkoXG4gICAgICB1cmwsXG4gICAgICBidW5kbGVOYW1lLFxuICAgICAgdGhpcy5wYXJhbXMuc3JjTmFtZSxcbiAgICAgIHRydWVcbiAgICApO1xuICAgIGxldCBleHBvcnRzOiBCdW5kbGVJbml0UmV0dXJuT2JqIHwgb2JqZWN0ID0gdHJ5R2V0TG9hZFNjcmlwdENhY2hlKGNhY2hlS2V5KTtcbiAgICBpZiAoIXRoaXMuc2hvdWxkVXNlTW9kdWxlQ2FjaGUoKSB8fCAhZXhwb3J0cykge1xuICAgICAgbGV0IG1heWJlRXhwb3J0cyA9IHRoaXMubHlueC5nZXROYXRpdmVMeW54KCkubG9hZFNjcmlwdCh1cmwsIG9wdGlvbnMpO1xuICAgICAgaWYgKG1heWJlRXhwb3J0cyAmJiB0eXBlb2YgKG1heWJlRXhwb3J0cyBhcyBhbnkpLmluaXQgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZXhwb3J0cyA9IG1heWJlRXhwb3J0cyBhcyBCdW5kbGVJbml0UmV0dXJuT2JqO1xuICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgdXNlTW9kdWxlV3JhcHBlciAmJlxuICAgICAgICBtYXliZUV4cG9ydHMgJiZcbiAgICAgICAgdHlwZW9mIG1heWJlRXhwb3J0cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgKSB7XG4gICAgICAgIGV4cG9ydHMgPSBtYXliZUV4cG9ydHM7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm4gbWF5YmVFeHBvcnRzIGFzIFQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHVzZU1vZHVsZVdyYXBwZXIpIHtcbiAgICAgIGNvbnN0IG1vZHVsZSA9IHsgZXhwb3J0czoge30gfTtcbiAgICAgIGxldCB0aGF0ID0gdGhpcztcbiAgICAgIGNvbnN0IGluUmVxdWlyZUNvcHkgPSBpblJlcXVpcmUuY2FsbCh0aGF0LCB1cmwpO1xuICAgICAgY29uc3QgYXJncyA9IFtcbiAgICAgICAgaW5SZXF1aXJlQ29weSxcbiAgICAgICAgbW9kdWxlLFxuICAgICAgICBtb2R1bGUuZXhwb3J0cyxcbiAgICAgICAgdGhhdC5zZXRUaW1lb3V0LFxuICAgICAgICB0aGF0LnNldEludGVydmFsLFxuICAgICAgICB0aGF0LmNsZWFySW50ZXJ2YWwsXG4gICAgICAgIHRoYXQuY2xlYXJUaW1lb3V0LFxuICAgICAgICB0aGF0Lk5hdGl2ZU1vZHVsZXMsXG4gICAgICAgIHRoYXQuc2hhcmVkQ29uc29sZSxcbiAgICAgICAgdGhhdC5uYXRpdmVBcHBJZCxcbiAgICAgICAgTHlueEpTQkksXG4gICAgICAgIHRoYXQubHlueCxcbiAgICAgICAgdGhhdC5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUsXG4gICAgICAgIHRoYXQuY2FuY2VsQW5pbWF0aW9uRnJhbWUsXG4gICAgICAgIHRoYXQubHlueC5mZXRjaCxcbiAgICAgIF07XG4gICAgICAoZXhwb3J0cyBhcyBGdW5jdGlvbikuYXBwbHkobW9kdWxlLmV4cG9ydHMsIGFyZ3MpO1xuICAgICAgYWRkTG9hZFNjcmlwdENhY2hlKGNhY2hlS2V5LCBleHBvcnRzIGFzIEZ1bmN0aW9uKTtcbiAgICAgIHJldHVybiBtb2R1bGUuZXhwb3J0cyBhcyBUO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm4gdGhpcy5fJGV4ZWN1dGVJbml0PFQ+KGV4cG9ydHMgYXMgQnVuZGxlSW5pdFJldHVybk9iaiwge1xuICAgICAgICBwYXRoOiB1cmwsXG4gICAgICAgIGVudHJ5TmFtZTogb3B0aW9ucz8uYnVuZGxlTmFtZSxcbiAgICAgICAgc2hvdWxkQ2FjaGVGYWN0b3J5OiBmYWxzZSxcbiAgICAgICAgY2FjaGVLZXk6IGNhY2hlS2V5LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIENhbGwgQnkgTmF0aXZlIGpzX2FwcFxuICAgKiBAaW50ZXJuYWxcbiAgICogQHBhcmFtIG1vZHVsZVxuICAgKiBAcGFyYW0gbWV0aG9kXG4gICAqIEBwYXJhbSBhcmdzXG4gICAqL1xuICBjYWxsRnVuY3Rpb24obW9kdWxlOiBzdHJpbmcsIG1ldGhvZDogc3RyaW5nLCBhcmdzPzogdW5rbm93bltdKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG1vZHVsZU1ldGhvZHMgPSB0aGlzLmdldEpTTW9kdWxlKG1vZHVsZSk7XG4gICAgICBpZiAodHlwZW9mIG1vZHVsZU1ldGhvZHNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBtb2R1bGVNZXRob2RzW21ldGhvZF0uYXBwbHkobW9kdWxlTWV0aG9kcywgYXJncyk7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgdGhpcy5oYW5kbGVVc2VyRXJyb3IoZSwgeyBieTogYCR7bW9kdWxlfS4ke21ldGhvZH1gIH0pO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBDYWxsIEJ5IE5hdGl2ZSBqc19hcHBcbiAgICogQGludGVybmFsXG4gICAqIEBwYXJhbSB7bmV2ZXJ9IF8gVXNlZCBmb3IgYmFja3dhcmQgY29tcGF0aWJsaXR5LCBETyBOT1QgVVNFLlxuICAgKiBAcGFyYW0ge0Vycm9yfSBlcnJvciB0aGUgRXJyb3Igb2JqZWN0IGVtaXQgYnkgbmF0aXZlLlxuICAgKi9cbiAgb25BcHBFcnJvcihfOiBuZXZlciwgZXJyb3I6IEVycm9yKTogdm9pZCB7XG4gICAgdGhpcy5oYW5kbGVJbnRlcm5hbEVycm9yKGVycm9yKTtcbiAgfVxuXG4gIHNhdmVEeW5hbWljQ29tcG9uZW50RXhwb3J0cyhjb21wb25lbnRVcmwsIG1vZHVsZUV4cG9ydHMpIHtcbiAgICB0aGlzLmR5bmFtaWNDb21wb25lbnRFeHBvcnRzW2NvbXBvbmVudFVybF0gPSBtb2R1bGVFeHBvcnRzO1xuICB9XG5cbiAgZ2V0RHluYW1pY0NvbXBvbmVudEV4cG9ydHMoY29tcG9uZW50VXJsKSB7XG4gICAgcmV0dXJuIHRoaXMuZHluYW1pY0NvbXBvbmVudEV4cG9ydHNbY29tcG9uZW50VXJsXTtcbiAgfVxuXG4gIENvbXBvbmVudCguLi5hcmdzOiB1bmtub3duW10pOiB2b2lkIHt9XG5cbiAgQ2FyZCguLi5hcmdzOiB1bmtub3duW10pOiB2b2lkIHt9XG5cbiAgQmVoYXZpb3I/KC4uLmFyZ3M6IHVua25vd25bXSk6IHZvaWQge31cblxuICAvKipcbiAgICogQHBhcmFtIHNldFRpbWVvdXRcbiAgICovXG4gIHdyYXBSZXBvcnQoc2V0VGltZW91dDogRnVuY3Rpb24sIGRlc2M6IHN0cmluZykge1xuICAgIGNvbnN0IHRoYXQgPSB0aGlzO1xuXG4gICAgZnVuY3Rpb24gd3JhcFJlcG9ydChmbjogRnVuY3Rpb24pIHtcbiAgICAgIHJldHVybiBmdW5jdGlvbiB3cmFwUmVwb3J0SW5uZXIoLi4uYXJnczogYW55W10pIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXR1cm4gZm4uYXBwbHkodGhpcywgYXJncyk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICB0aGF0LmhhbmRsZVVzZXJFcnJvcihlLCB7IGJ5OiBkZXNjIH0pO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiBmdW5jdGlvbiBXcmFwVGltZW91dChmbjogRnVuY3Rpb24sIC4uLmFyZ3M6IGFueVtdKSB7XG4gICAgICByZXR1cm4gRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5LmNhbGwoc2V0VGltZW91dCwgdW5kZWZpbmVkLCBbXG4gICAgICAgIHdyYXBSZXBvcnQoZm4pLFxuICAgICAgICAuLi5hcmdzLFxuICAgICAgXSk7XG4gICAgfTtcbiAgfVxuXG4gIHNldHVwUHJvbWlzZShcbiAgICBzZXRUaW1lb3V0OiBMeW54U2V0VGltZW91dCxcbiAgICBjbGVhclRpbWVvdXQ6IEx5bnhDbGVhclRpbWVvdXQsXG4gICAgbHlueDogTmF0aXZlTHlueFByb3h5XG4gICkge1xuICAgIGNvbnN0IGVuYWJsZVByb21pc2VNZW1vcnlGaXggPVxuICAgICAgdGhpcy5wYXJhbXMucGFnZUNvbmZpZ1N1YnNldD8uZW5hYmxlUHJvbWlzZU1lbW9yeUZpeCA/PyB0cnVlO1xuICAgIGNvbnN0IG5hdGl2ZUFwcElkID0gdGhpcy5uYXRpdmVBcHBJZDtcbiAgICBjb25zdCBvblVuaGFuZGxlZCA9IGVuYWJsZVByb21pc2VNZW1vcnlGaXhcbiAgICAgID8gKGlkLCByZWFzb246IEVycm9yKSA9PiB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGlmIChyZWFzb24pIHtcbiAgICAgICAgICAgICAgaWYgKCFyZWFzb24uc3RhY2spIHtcbiAgICAgICAgICAgICAgICByZWFzb24gPSBuZXcgRXJyb3IoSlNPTi5zdHJpbmdpZnkocmVhc29uKSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgcmVhc29uLm5hbWUgPSAndW5oYW5kbGVkIHJlamVjdGlvbic7XG5cbiAgICAgICAgICAgICAgY29uc3QgYXBwID0gbmF0aXZlR2xvYmFsLm11bHRpQXBwc1tuYXRpdmVBcHBJZF0gYXNcbiAgICAgICAgICAgICAgICB8IEJhc2VBcHBcbiAgICAgICAgICAgICAgICB8IHVuZGVmaW5lZDtcbiAgICAgICAgICAgICAgaWYgKGFwcCkge1xuICAgICAgICAgICAgICAgIGFwcC5oYW5kbGVVc2VyRXJyb3IocmVhc29uKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgLy8ganVzdCBpZ25vcmVcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIDogKGlkLCByZWFzb246IEVycm9yKSA9PiB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGlmIChyZWFzb24pIHtcbiAgICAgICAgICAgICAgaWYgKCFyZWFzb24uc3RhY2spIHtcbiAgICAgICAgICAgICAgICByZWFzb24gPSBuZXcgRXJyb3IoSlNPTi5zdHJpbmdpZnkocmVhc29uKSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgcmVhc29uLm5hbWUgPSAndW5oYW5kbGVkIHJlamVjdGlvbic7XG4gICAgICAgICAgICAgIHRoaXMuaGFuZGxlVXNlckVycm9yKHJlYXNvbik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAvLyBqdXN0IGlnbm9yZVxuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgIGNvbnN0IFByb21pc2VDb25zdHJ1Y3RvciA9IGdldFByb21pc2VNYXliZVBvbHlmaWxsKFxuICAgICAgc2V0VGltZW91dCxcbiAgICAgIG9uVW5oYW5kbGVkLFxuICAgICAgY2xlYXJUaW1lb3V0LFxuICAgICAgbHlueC5xdWV1ZU1pY3JvdGFzayxcbiAgICAgIHRoaXMuX3BhcmFtcz8ucGFnZUNvbmZpZ1N1YnNldD8uZW5hYmxlTWljcm90YXNrUHJvbWlzZVBvbHlmaWxsID8/IGZhbHNlXG4gICAgKTtcbiAgICB0aGlzLnJlc29sdmVkUHJvbWlzZSA9IFByb21pc2VDb25zdHJ1Y3Rvci5yZXNvbHZlKCk7XG4gICAgcmV0dXJuIFByb21pc2VDb25zdHJ1Y3RvcjtcbiAgfVxuXG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZSA9IChjYWxsYmFjazogKCkgPT4gdm9pZCkgPT5cbiAgICB0aGlzLl9uYXRpdmVBcHAucmVxdWVzdEFuaW1hdGlvbkZyYW1lKGNhbGxiYWNrKTtcblxuICBjYW5jZWxBbmltYXRpb25GcmFtZSA9IChhbmltYXRpb25JZDogbnVtYmVyKSA9PlxuICAgIHRoaXMuX25hdGl2ZUFwcC5jYW5jZWxBbmltYXRpb25GcmFtZShhbmltYXRpb25JZCk7XG5cbiAgcHJvdGVjdGVkIGFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICBjb250ZXh0UHJveHlUeXBlOiBDb250ZXh0UHJveHlUeXBlLFxuICAgIHR5cGU6IHN0cmluZyxcbiAgICBsaXN0ZW5lcjogKGV2ZW50OiBNZXNzYWdlRXZlbnQpID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5jb250ZXh0UHJveHlUeXBlVG9NZXRob2RbY29udGV4dFByb3h5VHlwZV0oKS5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgdHlwZSxcbiAgICAgIGxpc3RlbmVyXG4gICAgKTtcbiAgICB0aGlzLnJlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnNDYWxsYmFja3MucHVzaCgoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRleHRQcm94eVR5cGVUb01ldGhvZFtjb250ZXh0UHJveHlUeXBlXSgpLnJlbW92ZUV2ZW50TGlzdGVuZXIoXG4gICAgICAgIHR5cGUsXG4gICAgICAgIGxpc3RlbmVyXG4gICAgICApO1xuICAgIH0pO1xuICB9XG5cbiAgcHJvdGVjdGVkIGFkZEludGVybmFsRXZlbnRMaXN0ZW5lcnMoKSB7XG4gICAgaWYgKCF0aGlzLmNvbnRleHRQcm94eVR5cGVUb01ldGhvZCkge1xuICAgICAgdGhpcy5jb250ZXh0UHJveHlUeXBlVG9NZXRob2QgPSB7XG4gICAgICAgIFtDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0XTogKCkgPT4gdGhpcy5seW54LmdldENvcmVDb250ZXh0KCksXG4gICAgICAgIFtDb250ZXh0UHJveHlUeXBlLkRldlRvb2xdOiAoKSA9PiB0aGlzLmx5bnguZ2V0RGV2dG9vbCgpLFxuICAgICAgICBbQ29udGV4dFByb3h5VHlwZS5KU0NvbnRleHRdOiAoKSA9PiB0aGlzLmx5bnguZ2V0SlNDb250ZXh0KCksXG4gICAgICAgIFtDb250ZXh0UHJveHlUeXBlLlVJQ29udGV4dF06ICgpID0+IHRoaXMubHlueC5nZXRVSUNvbnRleHQoKSxcbiAgICAgICAgW0NvbnRleHRQcm94eVR5cGUuTmF0aXZlXTogKCkgPT4gdGhpcy5seW54LmdldE5hdGl2ZSgpLFxuICAgICAgICBbQ29udGV4dFByb3h5VHlwZS5FbmdpbmVdOiAoKSA9PiB0aGlzLmx5bnguZ2V0RW5naW5lKCksXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMuYWRkSW50ZXJuYWxFdmVudExpc3RlbmVyKFxuICAgICAgQ29udGV4dFByb3h5VHlwZS5Db3JlQ29udGV4dCxcbiAgICAgIE1lc3NhZ2VFdmVudFR5cGUuT05fTkFUSVZFX0FQUF9SRUFEWSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5vbk5hdGl2ZUFwcFJlYWR5KCk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICAgIENvbnRleHRQcm94eVR5cGUuQ29yZUNvbnRleHQsXG4gICAgICBNZXNzYWdlRXZlbnRUeXBlLk5PVElGWV9HTE9CQUxfUFJPUFNfVVBEQVRFRCxcbiAgICAgIChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICAgIHRoaXMudXBkYXRlR2xvYmFsUHJvcHMoZXZlbnQuZGF0YSk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICAgIENvbnRleHRQcm94eVR5cGUuQ29yZUNvbnRleHQsXG4gICAgICBNZXNzYWdlRXZlbnRUeXBlLk9OX0xJRkVDWUNMRV9FVkVOVCxcbiAgICAgIChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICAgIHRoaXMuT25MaWZlY3ljbGVFdmVudChldmVudC5kYXRhKTtcbiAgICAgIH1cbiAgICApO1xuICAgIHRoaXMuYWRkSW50ZXJuYWxFdmVudExpc3RlbmVyKFxuICAgICAgQ29udGV4dFByb3h5VHlwZS5Db3JlQ29udGV4dCxcbiAgICAgIE1lc3NhZ2VFdmVudFR5cGUuT05fQVBQX0ZJUlNUX1NDUkVFTixcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5vbkFwcEZpcnN0U2NyZWVuKCk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLmFkZEludGVybmFsRXZlbnRMaXN0ZW5lcihcbiAgICAgIENvbnRleHRQcm94eVR5cGUuQ29yZUNvbnRleHQsXG4gICAgICBNZXNzYWdlRXZlbnRUeXBlLk9OX0RZTkFNSUNfSlNfU09VUkNFX1BSRVBBUkVELFxuICAgICAgKGV2ZW50OiBNZXNzYWdlRXZlbnQpID0+IHtcbiAgICAgICAgbmF0aXZlR2xvYmFsLmxvYWREeW5hbWljQ29tcG9uZW50KHRoaXMsIGV2ZW50LmRhdGEpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgICBDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0LFxuICAgICAgTWVzc2FnZUV2ZW50VHlwZS5PTl9BUFBfRU5URVJfRk9SRUdST1VORCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5vbkFwcEVudGVyRm9yZWdyb3VuZCgpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5hZGRJbnRlcm5hbEV2ZW50TGlzdGVuZXIoXG4gICAgICBDb250ZXh0UHJveHlUeXBlLkNvcmVDb250ZXh0LFxuICAgICAgTWVzc2FnZUV2ZW50VHlwZS5PTl9BUFBfRU5URVJfQkFDS0dST1VORCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5vbkFwcEVudGVyQmFja2dyb3VuZCgpO1xuICAgICAgfVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIF9fcmVtb3ZlSW50ZXJuYWxFdmVudExpc3RlbmVycyA9ICgpID0+IHtcbiAgICB0aGlzLnJlbW92ZUludGVybmFsRXZlbnRMaXN0ZW5lcnNDYWxsYmFja3MuZm9yRWFjaCgoZikgPT4ge1xuICAgICAgZigpO1xuICAgIH0pO1xuICB9O1xuXG4gIHByaXZhdGUgZ2V0TG9hZFNjcmlwdENhY2hlS2V5KFxuICAgIHBhdGg6IHN0cmluZyxcbiAgICBlbnRyeU5hbWU/OiBzdHJpbmcsXG4gICAgdGVtcGxhdGVVcmw/OiBzdHJpbmcsXG4gICAgaWdub3JlQ29uZmlnOiBib29sZWFuID0gZmFsc2VcbiAgKTogc3RyaW5nIHwgdW5kZWZpbmVkIHtcbiAgICBpZiAoXG4gICAgICAhdGVtcGxhdGVVcmwgfHxcbiAgICAgICF0aGlzLnNob3VsZFVzZU1vZHVsZUNhY2hlKCkgfHxcbiAgICAgICghdGhpcy5wYXJhbXM/LnBhZ2VDb25maWdTdWJzZXQ/LmVuYWJsZVJldXNlTG9hZFNjcmlwdEV4cG9ydHMgJiZcbiAgICAgICAgIWlnbm9yZUNvbmZpZylcbiAgICApIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGxldCBjYWNoZUtleSA9IChlbnRyeU5hbWUgPyBlbnRyeU5hbWUgOiBERUZBVUxUX0VOVFJZKSArIHBhdGg7XG4gICAgaWYgKFxuICAgICAgcGF0aCA9PT0gQVBQX1NFUlZJQ0VfTkFNRSB8fFxuICAgICAgcGF0aC5zdGFydHNXaXRoKCcvJykgfHxcbiAgICAgIHBhdGguc3RhcnRzV2l0aCgnbHlueF9hc3NldHMnKVxuICAgICkge1xuICAgICAgY2FjaGVLZXkgPSB0ZW1wbGF0ZVVybCArIGNhY2hlS2V5O1xuICAgIH1cbiAgICByZXR1cm4gY2FjaGVLZXk7XG4gIH1cblxuICBwcml2YXRlIHNob3VsZFVzZU1vZHVsZUNhY2hlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiBOT0RFX0VOViAhPT0gJ2RldmVsb3BtZW50JyAmJiAhdGhpcy5pc01vZHVsZUNhY2hlRGlzYWJsZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgaXNNb2R1bGVDYWNoZURpc2FibGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICB0eXBlb2YgX19seW54RGlzYWJsZU1vZHVsZUNhY2hlICE9PSAndW5kZWZpbmVkJyAmJlxuICAgICAgX19seW54RGlzYWJsZU1vZHVsZUNhY2hlID09PSB0cnVlXG4gICAgKTtcbiAgfVxuXG4gIC8qKlxuICAgKiAgb3ZlcnJpZGUgYnkgc3ViY2xhc3NcbiAgICogQHBhcmFtIG5ld0RhdGFcbiAgICovXG4gIHVwZGF0ZUdsb2JhbFByb3BzKG5ld0RhdGE6IG9iamVjdCk6IHZvaWQge31cblxuICAvKipcbiAgICogIG92ZXJyaWRlIGJ5IHN1YmNsYXNzXG4gICAqIEBwYXJhbSBuZXdEYXRhXG4gICAqL1xuICBPbkxpZmVjeWNsZUV2ZW50KFxuICAgIGFyZ3M6IFtcbiAgICAgIHN0cmluZyxcbiAgICAgIExpZmVFdmVudCB8IExpZmVFdmVudFtdLFxuICAgICAge1xuICAgICAgICBwcm9wcz86IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICAgICAgICBpbml0RGF0YT86IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICAgICAgICBkYXRhc2V0PzogUmVjb3JkPHN0cmluZywgc3RyaW5nPjtcbiAgICAgICAgaWQ/OiBzdHJpbmc7XG4gICAgICAgIGNsYXNzTmFtZT86IHN0cmluZztcbiAgICAgICAgcGFyZW50SWQ/OiBzdHJpbmc7XG4gICAgICAgIHBhdGg/OiBzdHJpbmc7XG4gICAgICAgIGVudHJ5TmFtZT86IHN0cmluZztcbiAgICAgICAgLyoqXG4gICAgICAgICAqIGFkZGl0aW9uYWwgYXJndW1lbnRzIGxpa2UgZm9yY2VGbHVzaCBmb3IgU1NSIGNhbiBiZSBwdXQgaGVyZVxuICAgICAgICAgKi9cbiAgICAgICAgW2tleTogc3RyaW5nXTogdW5rbm93bjtcbiAgICAgIH1cbiAgICBdXG4gICk6IHZvaWQge31cblxuICAvKipcbiAgICogIG92ZXJyaWRlIGJ5IHN1YmNsYXNzXG4gICAqIEBwYXJhbSBuZXdEYXRhXG4gICAqL1xuICBvbk5hdGl2ZUFwcFJlYWR5KCk6IHZvaWQge31cblxuICAvKipcbiAgICogIG92ZXJyaWRlIGJ5IHN1YmNsYXNzXG4gICAqIEBwYXJhbSBuZXdEYXRhXG4gICAqL1xuICBvbkFwcEZpcnN0U2NyZWVuKCk6IHZvaWQge31cblxuICAvKipcbiAgICogIG92ZXJyaWRlIGJ5IHN1YmNsYXNzXG4gICAqIEBwYXJhbSBuZXdEYXRhXG4gICAqL1xuICBvbkFwcEVudGVyQmFja2dyb3VuZCgpOiB2b2lkIHt9XG5cbiAgLyoqXG4gICAqICBvdmVycmlkZSBieSBzdWJjbGFzc1xuICAgKiBAcGFyYW0gbmV3RGF0YVxuICAgKi9cbiAgb25BcHBFbnRlckZvcmVncm91bmQoKTogdm9pZCB7fVxuXG4gIGFic3RyYWN0IGNyZWF0ZUx5bngoXG4gICAgbmF0aXZlTHlueDogTmF0aXZlTHlueFByb3h5LFxuICAgIHByb21pc2VDdG9yOiBQcm9taXNlQ29uc3RydWN0b3JcbiAgKTogTHlueEltcGw7XG59XG5cbmZ1bmN0aW9uIHBhdGhQcm9jZXNzKHBhdGg6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IG1hdGNoID0gcGF0aC5tYXRjaCgvKC4qKVxcLyhbXi9dKyk/JC8pO1xuICByZXR1cm4gbWF0Y2g/LlsxXSA/IG1hdGNoWzFdIDogJy4vJztcbn1cblxuZnVuY3Rpb24gaW5SZXF1aXJlKHBhdGg6IHN0cmluZyk6IEZ1bmN0aW9uIHtcbiAgY29uc3QgdGhhdCA9IHRoaXM7XG4gIGNvbnN0IHB3ZCA9IHBhdGhQcm9jZXNzKHBhdGgpO1xuXG4gIHJldHVybiBmdW5jdGlvbiAocGF0aCkge1xuICAgIGNvbnN0IHQgPSBbXTtcbiAgICBjb25zdCByID0gYCR7cHdkfS8ke3BhdGh9YC5zcGxpdCgnLycpO1xuICAgIGNvbnN0IGkgPSByLmxlbmd0aDtcblxuICAgIGlmICh0eXBlb2YgcGF0aCAhPT0gJ3N0cmluZycpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigncmVxdWlyZSBhcmdzIG11c3QgYmUgYSBzdHJpbmcnKTtcbiAgICB9XG4gICAgZm9yIChsZXQgbyA9IDA7IG8gPCBpOyArK28pIHtcbiAgICAgIGNvbnN0IGEgPSByW29dO1xuICAgICAgaWYgKGEgIT09ICcnICYmIGEgIT09ICcuJykge1xuICAgICAgICBpZiAoYSA9PT0gJy4uJykge1xuICAgICAgICAgIGlmICh0Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICAgICAgICBgY2FuJ3QgZmluZCBtb2R1bGUgJHtwYXRofSBpbiBhcHA6ICR7dGhhdC5fbmF0aXZlQXBwLmlkfWBcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHQucG9wKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbyArIDEgPCBpICYmIHJbbyArIDFdID09PSAnLi4nID8gbysrIDogdC5wdXNoKGEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGxldCBjID0gdC5qb2luKCcvJyk7XG4gICAgLyogZXNsaW50LWRpc2FibGUgbm8tcmV0dXJuLWFzc2lnbiAqL1xuICAgIC8qIGVzbGludC1kaXNhYmxlIG5vLXNlcXVlbmNlcyAqL1xuICAgIHJldHVybiBjLmVuZHNXaXRoKCcuanMnKSB8fCAoYyArPSAnLmpzJyksIHRoYXQucmVxdWlyZShjKTtcbiAgfTtcbn1cblxuZnVuY3Rpb24gdHJ5R2V0TG9hZFNjcmlwdENhY2hlKFxuICBjYWNoZUtleTogc3RyaW5nIHwgdW5kZWZpbmVkXG4pOiBCdW5kbGVJbml0UmV0dXJuT2JqIHwgdW5kZWZpbmVkIHwgRnVuY3Rpb24ge1xuICBpZiAoIWNhY2hlS2V5KSB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuICByZXR1cm4gQmFzZUFwcC5fJGxvYWRTY3JpcHRDYWNoZVtjYWNoZUtleV07XG59XG5cbmZ1bmN0aW9uIGFkZExvYWRTY3JpcHRDYWNoZShcbiAgY2FjaGVLZXk6IHN0cmluZyB8IHVuZGVmaW5lZCxcbiAgZXhwb3J0czogQnVuZGxlSW5pdFJldHVybk9iaiB8IHVuZGVmaW5lZCB8IEZ1bmN0aW9uXG4pIHtcbiAgaWYgKCFjYWNoZUtleSB8fCAhZXhwb3J0cykge1xuICAgIHJldHVybjtcbiAgfVxuICBCYXNlQXBwLl8kbG9hZFNjcmlwdENhY2hlW2NhY2hlS2V5XSA9IGV4cG9ydHM7XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuaW1wb3J0IHsgQmFzZUFwcCB9IGZyb20gJy4uL2FwcCc7XG5pbXBvcnQgeyBMeW54LCBOYXRpdmVMeW54UHJveHkgfSBmcm9tICcuLi9seW54JztcbmltcG9ydCB7IENhY2hlZEZ1bmN0aW9uUHJveHkgfSBmcm9tICcuLi91dGlsJztcblxuZXhwb3J0IGNsYXNzIFJlYWN0QXBwIGV4dGVuZHMgQmFzZUFwcCB7XG4gIGNyZWF0ZUx5bngoXG4gICAgbmF0aXZlTHlueDogTmF0aXZlTHlueFByb3h5LFxuICAgIHByb21pc2VDdG9yOiBQcm9taXNlQ29uc3RydWN0b3JcbiAgKTogTHlueCB7XG4gICAgY29uc3QgbHlueF9wcm94eSA9IENhY2hlZEZ1bmN0aW9uUHJveHkuY3JlYXRlKG5hdGl2ZUx5bngpO1xuICAgIHJldHVybiBuZXcgTHlueChcbiAgICAgICgpID0+IHRoaXMubmF0aXZlQXBwLFxuICAgICAgKCkgPT4gdGhpcyxcbiAgICAgIHByb21pc2VDdG9yLFxuICAgICAgKCkgPT4gbHlueF9wcm94eVxuICAgICk7XG4gIH1cblxuICBjYWxsQmVmb3JlUHVibGlzaEV2ZW50KGV2ZW50RGF0YT86IGFueSk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgIHRoaXMuX2FvcE1hbmFnZXIuX2JlZm9yZVB1Ymxpc2hFdmVudC5nZXRFdmVudHNTaXplKGV2ZW50RGF0YS50eXBlKSAhPT0gMFxuICAgICkge1xuICAgICAgY29uc3QgY29weURhdGEgPSB7IC4uLmV2ZW50RGF0YSB9O1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy5fYW9wTWFuYWdlci5fYmVmb3JlUHVibGlzaEV2ZW50LmVtaXQoY29weURhdGEudHlwZSwgW2NvcHlEYXRhXSk7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHRoaXMuaGFuZGxlVXNlckVycm9yKGUsIHtcbiAgICAgICAgICBieTogJ2NhbGxCZWZvcmVQdWJsaXNoRXZlbnQnLFxuICAgICAgICAgIHR5cGU6IChjb3B5RGF0YSBhcyBhbnkpLnR5cGUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgIi8vIENvcHlyaWdodCAyMDI0IFRoZSBMeW54IEF1dGhvcnMuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UgVmVyc2lvbiAyLjAgdGhhdCBjYW4gYmUgZm91bmQgaW4gdGhlXG4vLyBMSUNFTlNFIGZpbGUgaW4gdGhlIHJvb3QgZGlyZWN0b3J5IG9mIHRoaXMgc291cmNlIHRyZWUuXG5cbmltcG9ydCB7IERFRkFVTFRfRU5UUlkgfSBmcm9tICcuLi9jb21tb24nO1xuaW1wb3J0IHsgQXBwUHJveHlQYXJhbXMsIEJhc2VBcHAsIGxvYWRDYXJkUGFyYW1zLCBOYXRpdmVBcHAgfSBmcm9tICcuLi9hcHAnO1xuaW1wb3J0IHsgTHlueCwgTmF0aXZlTHlueFByb3h5IH0gZnJvbSAnLi4vbHlueCc7XG5pbXBvcnQgeyBDYWNoZWRGdW5jdGlvblByb3h5IH0gZnJvbSAnLi4vdXRpbCc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0YW5kYWxvbmVBcHAgZXh0ZW5kcyBCYXNlQXBwIHtcbiAgY29uc3RydWN0b3Iob3B0aW9uczogQXBwUHJveHlQYXJhbXM8TmF0aXZlQXBwPiwgcGFyYW1zOiBsb2FkQ2FyZFBhcmFtcykge1xuICAgIHN1cGVyKG9wdGlvbnMsIHVuZGVmaW5lZCk7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChwYXJhbXMuc3JjTmFtZSkge1xuICAgICAgICBkZWxldGUgdGhpcy5seW54LnJlcXVpcmVNb2R1bGUuY2FjaGVbcGFyYW1zLnNyY05hbWVdO1xuICAgICAgICBkZWxldGUgQmFzZUFwcC5fJGZhY3RvcnlDYWNoZVtwYXJhbXMuc3JjTmFtZV07XG4gICAgICAgIHRoaXMubHlueC5yZXF1aXJlTW9kdWxlKHBhcmFtcy5zcmNOYW1lLCBERUZBVUxUX0VOVFJZKTtcbiAgICAgICAgdGhpcy5kYXRhVHlwZVNldC5hZGQoJ3VuZGVmaW5lZCcpO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHRoaXMuaGFuZGxlVXNlckVycm9yKGUpO1xuICAgIH1cbiAgfVxuXG4gIGNyZWF0ZUx5bngobmF0aXZlTHlueDogTmF0aXZlTHlueFByb3h5LCBwcm9taXNlOiBQcm9taXNlQ29uc3RydWN0b3IpOiBMeW54IHtcbiAgICBjb25zdCBseW54X3Byb3h5ID0gQ2FjaGVkRnVuY3Rpb25Qcm94eS5jcmVhdGUobmF0aXZlTHlueCk7XG4gICAgcmV0dXJuIG5ldyBMeW54KFxuICAgICAgKCkgPT4gdGhpcy5uYXRpdmVBcHAsXG4gICAgICAoKSA9PiB0aGlzLFxuICAgICAgcHJvbWlzZSxcbiAgICAgICgpID0+IGx5bnhfcHJveHlcbiAgICApO1xuICB9XG59XG4iLCAiLy8gQ29weXJpZ2h0IDIwMjQgVGhlIEx5bnggQXV0aG9ycy4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSBWZXJzaW9uIDIuMCB0aGF0IGNhbiBiZSBmb3VuZCBpbiB0aGVcbi8vIExJQ0VOU0UgZmlsZSBpbiB0aGUgcm9vdCBkaXJlY3Rvcnkgb2YgdGhpcyBzb3VyY2UgdHJlZS5cblxuLy8gc3RhcnQganMgYXBwLCBuYXRpdmUgaGFzIGRlY29kZSBqcyBjb2RlO1xuLy8gcmV0dXJuIG1lYW5zIGxvYWRDYXJkIHN1Y2Nlc3Mgb3IgZmFpbGVkLlxuaW1wb3J0IHsgQmFzZUFwcCwgbG9hZENhcmRQYXJhbXMsIE5hdGl2ZUFwcCB9IGZyb20gJy4vYXBwJztcbmltcG9ydCB7IEx5bngsIE5hdGl2ZUx5bnhQcm94eSB9IGZyb20gJy4vbHlueCc7XG5pbXBvcnQgeyBhbG9nIH0gZnJvbSAnLi9jb21tb24vbG9nJztcbmltcG9ydCBuYXRpdmVHbG9iYWwgZnJvbSAnLi9jb21tb24vbmF0aXZlR2xvYmFsJztcbmltcG9ydCB7IEFQUF9TRVJWSUNFX05BTUUsIERFRkFVTFRfRU5UUlksIEx5bnhGZWF0dXJlIH0gZnJvbSAnLi9jb21tb24nO1xuaW1wb3J0IHsgUmVhY3RBcHAgfSBmcm9tICcuL3JlYWN0L3JlYWN0QXBwJztcbmltcG9ydCB7IEludGVybmFsUnVudGltZUVycm9yLCByZXBvcnRFcnJvciB9IGZyb20gJy4vbW9kdWxlcy9yZXBvcnQnO1xuaW1wb3J0IFN0YW5kYWxvbmVBcHAgZnJvbSAnLi9zdGFuZGFsb25lL1N0YW5kYWxvbmVBcHAnO1xuXG5leHBvcnQgZnVuY3Rpb24gbG9hZENhcmQoXG4gIG5hdGl2ZUFwcDogTmF0aXZlQXBwLFxuICBwYXJhbXM6IGxvYWRDYXJkUGFyYW1zLFxuICBseW54PzogTmF0aXZlTHlueFByb3h5XG4pOiBib29sZWFuIHtcbiAgY29uc3QgeyBpZCB9ID0gbmF0aXZlQXBwO1xuICBjb25zdCB7IGNhcmRUeXBlIH0gPSBwYXJhbXM7XG4gIGFsb2coYGxvYWQgY2FyZCBuYXRpdmUgYXBwIGlkOiAke2lkfWApO1xuICBsZXQgbG9hZFN1Y2Nlc3M6IGJvb2xlYW4gPSB0cnVlO1xuICBsZXQgdHQ6IFJlYWN0QXBwIHwgU3RhbmRhbG9uZUFwcDtcbiAgdHJ5IHtcbiAgICBpZiAoY2FyZFR5cGUgPT0gJ3N0YW5kYWxvbmUnKSB7XG4gICAgICB0dCA9IG5ldyBTdGFuZGFsb25lQXBwKHsgbmF0aXZlQXBwLCBwYXJhbXMsIGx5bnggfSwgcGFyYW1zKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdHQgPSBuZXcgUmVhY3RBcHAoXG4gICAgICAgIHtcbiAgICAgICAgICBuYXRpdmVBcHAsXG4gICAgICAgICAgcGFyYW1zLFxuICAgICAgICAgIGx5bngsXG4gICAgICAgIH0sXG4gICAgICAgIG5hdGl2ZUdsb2JhbD8ubXVsdGlBcHBzW2lkXVxuICAgICAgKTtcbiAgICB9XG4gICAgbmF0aXZlR2xvYmFsLmN1cnJlbnRBcHBJZCA9IGlkO1xuICAgIG5hdGl2ZUdsb2JhbC5tdWx0aUFwcHNbaWRdID0gdHQ7XG5cbiAgICBpZiAoY2FyZFR5cGUgPT09ICdzdGFuZGFsb25lJykge1xuICAgICAgbmF0aXZlQXBwLnNldENhcmQodHQpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgYWxvZyhcbiAgICAgIGBsb2FkIGNhcmQgbmF0aXZlIGFwcCBsb2FkIGFwcC1zZXJ2aWNlLmpzIHBhcmFtcy5idW5kbGVTdXBwb3J0TG9hZFNjcmlwdCAke3BhcmFtcy5idW5kbGVTdXBwb3J0TG9hZFNjcmlwdH1gXG4gICAgKTtcbiAgICBsb2FkU3VjY2VzcyA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGRlbGV0ZSB0dC5seW54LnJlcXVpcmVNb2R1bGUuY2FjaGVbQVBQX1NFUlZJQ0VfTkFNRV07XG4gICAgICBkZWxldGUgQmFzZUFwcC5fJGZhY3RvcnlDYWNoZVtBUFBfU0VSVklDRV9OQU1FXTtcbiAgICAgIHR0Lmx5bngucmVxdWlyZU1vZHVsZShBUFBfU0VSVklDRV9OQU1FLCBERUZBVUxUX0VOVFJZKTtcbiAgICAgIGlmICh0dC5seW54Ll9zd2l0Y2hlc1snYWxsb3dVbmRlZmluZWRJbk5hdGl2ZURhdGFUeXBlU2V0J10pIHtcbiAgICAgICAgdHQuZGF0YVR5cGVTZXQuYWRkKCd1bmRlZmluZWQnKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBsb2FkU3VjY2VzcyA9IGZhbHNlO1xuICAgICAgdHQuaGFuZGxlVXNlckVycm9yKGUsIHVuZGVmaW5lZCwgdW5kZWZpbmVkLCAnbG9hZENhcmQgZmFpbGVkJyk7XG4gICAgfVxuICAgIG5hdGl2ZUFwcC5zZXRDYXJkKHR0KTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGhhbmRsZUxvYWRDYXJkRXJyb3IobmF0aXZlQXBwLCBlKTtcbiAgICBsb2FkU3VjY2VzcyA9IGZhbHNlO1xuICB9XG4gIHJldHVybiBsb2FkU3VjY2Vzcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlc3Ryb3lDYXJkKGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgYWxvZyhgZGVzdHJveSAke2lkfWApO1xuICBjb25zdCBhcHBJbnN0YW5jZSA9IG5hdGl2ZUdsb2JhbC5tdWx0aUFwcHNbaWRdO1xuICBhcHBJbnN0YW5jZS5kZXN0cm95KCk7XG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZHluYW1pYy1kZWxldGVcbiAgZGVsZXRlIG5hdGl2ZUdsb2JhbC5tdWx0aUFwcHNbaWRdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsbERlc3Ryb3lMaWZldGltZUZ1bihpZDogc3RyaW5nKTogdm9pZCB7XG4gIGFsb2coYGNhbGxEZXN0cm95TGlmZXRpbWVGdW4gJHtpZH1gKTtcbiAgY29uc3QgYXBwSW5zdGFuY2UgPSBuYXRpdmVHbG9iYWwubXVsdGlBcHBzW2lkXTtcbiAgYXBwSW5zdGFuY2UuY2FsbERlc3Ryb3lMaWZldGltZUZ1bigpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZER5bmFtaWNDb21wb25lbnQ8VD4odHQ6IEJhc2VBcHAsIGNvbXBvbmVudFVybDogc3RyaW5nKTogVCB7XG4gIGlmICh0dC5sb2FkZWREeW5hbWljQ29tcG9uZW50c1NldC5oYXMoY29tcG9uZW50VXJsKSkge1xuICAgIHJldHVybiB0dC5nZXREeW5hbWljQ29tcG9uZW50RXhwb3J0cyhjb21wb25lbnRVcmwpO1xuICB9XG5cbiAgY29uc3QgcHJlRW50cnkgPSBuYXRpdmVHbG9iYWwuZ2xvYkR5bmFtaWNDb21wb25lbnRFbnRyeTtcbiAgbmF0aXZlR2xvYmFsLmdsb2JEeW5hbWljQ29tcG9uZW50RW50cnkgPSBjb21wb25lbnRVcmw7XG5cbiAgdHJ5IHtcbiAgICBkZWxldGUgdHQubHlueC5yZXF1aXJlTW9kdWxlLmNhY2hlW0FQUF9TRVJWSUNFX05BTUVdO1xuICAgIGRlbGV0ZSBCYXNlQXBwLl8kZmFjdG9yeUNhY2hlW0FQUF9TRVJWSUNFX05BTUVdO1xuICAgIGNvbnN0IHJldCA9IHR0Lmx5bngucmVxdWlyZU1vZHVsZTxUPihBUFBfU0VSVklDRV9OQU1FLCBjb21wb25lbnRVcmwpO1xuICAgIHR0LnNhdmVEeW5hbWljQ29tcG9uZW50RXhwb3J0cyhjb21wb25lbnRVcmwsIHJldCk7XG4gICAgdHQubG9hZGVkRHluYW1pY0NvbXBvbmVudHNTZXQuYWRkKGNvbXBvbmVudFVybCk7XG4gICAgcmV0dXJuIHJldDtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0dC5oYW5kbGVVc2VyRXJyb3IoZXJyb3IpO1xuICB9IGZpbmFsbHkge1xuICAgIC8vIEhlcmUgcmVzZXQgZ2xvYkR5bmFtaWNDb21wb25lbnRFbnRyeSB0byBhdm9pZCBhZmZlY3Qgb3RoZXIgTHlueFZpZXcgaW4gdGhlIHNhbWUgTHlueEdyb3VwXG4gICAgLy8gZGV0YWlsIHNlZTogIzg3MjBcbiAgICBuYXRpdmVHbG9iYWwuZ2xvYkR5bmFtaWNDb21wb25lbnRFbnRyeSA9IHByZUVudHJ5O1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYW5kbGVMb2FkQ2FyZEVycm9yKFxuICBuYXRpdmVBcHA6IE5hdGl2ZUFwcCxcbiAgZXJyb3I/OiBFcnJvcixcbiAgY2F1c2U/OiB1bmtub3duXG4pIHtcbiAgbGV0IHsgbWVzc2FnZSwgbmFtZSwgc3RhY2sgfSA9IGVycm9yIHx8IHt9O1xuICBpZiAoIW1lc3NhZ2UpIHtcbiAgICAvLyBJZiB0aGVyZSBpcyBubyBlcnJvciBtZXNzYWdlIGluIGVycm9yLCBtZWFucyB0aGF0IGl0IGlzIG5vdCBhbiBlcnJvci1saWtlIG9iamVjdC5cbiAgICAvLyBXZSBjb25zdHJ1Y3QgYSBuZXcgRXJyb3IgdXNpbmcgSlNPTi5zdHJpbmdpZnlcbiAgICAoeyBtZXNzYWdlLCBuYW1lLCBzdGFjayB9ID0gbmV3IEVycm9yKEpTT04uc3RyaW5naWZ5KGVycm9yKSkpO1xuICB9XG4gIGNvbnN0IGludGVybmFsRXJyb3IgPSBuZXcgSW50ZXJuYWxSdW50aW1lRXJyb3IoXG4gICAgYGxvYWRDYXJkIGZhaWxlZCAke25hbWV9OiAke21lc3NhZ2V9YCxcbiAgICBzdGFja1xuICApO1xuICBpbnRlcm5hbEVycm9yLmNhdXNlID0gY2F1c2U7XG4gIHJlcG9ydEVycm9yKGludGVybmFsRXJyb3IsIG5hdGl2ZUFwcCwge1xuICAgIG9yaWdpbkVycm9yOiBlcnJvcixcbiAgICBnZXRTb3VyY2VNYXBSZWxlYXNlOiAodXJsOiBzdHJpbmcpOiBzdHJpbmcgPT4ge1xuICAgICAgbGV0IHJldCA9IG5hdGl2ZUFwcC5fX0dldFNvdXJjZU1hcFJlbGVhc2UodXJsKTtcbiAgICAgIGlmICghcmV0KSB7XG4gICAgICAgIHJldHVybiBuYXRpdmVBcHAuX19HZXRTb3VyY2VNYXBSZWxlYXNlKEJhc2VBcHAua0RlZmF1bHRTb3VyY2VNYXBVUkwpO1xuICAgICAgfVxuICAgIH0sXG4gIH0pO1xufVxuIiwgIi8qKlxuICogQHNlZTogaHR0cHM6Ly9kZXZlbG9wZXIuYXBwbGUuY29tL2RvY3VtZW50YXRpb24vamF2YXNjcmlwdGNvcmUvMTY0NDU5OC1qc29iamVjdG1ha2V0eXBlZGFycmF5d2l0aGFycmF5YlxuICogQGRlc2NyaXB0aW9uOiBKYXZhU2NyaXB0IENvcmUgcHJvdmlkZSBBcnJheUJ1ZmZlciBBUEkgSW4gSlNSdW50aW1lLiBCdXQgZGlkIG5vdCBleHBvcnQgc29tZSBjLWFwaSBvbiBpT1M5LlxuICovXG5cbi8vIGJhc2U2NCBjaGFyYWN0ZXIgc2V0LCBwbHVzIHBhZGRpbmcgY2hhcmFjdGVyICg9KVxuY29uc3QgY2hhcnMgPVxuICAnQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkrLyc7XG4vLyBSZWd1bGFyIGV4cHJlc3Npb24gdG8gY2hlY2sgZm9ybWFsIGNvcnJlY3RuZXNzIG9mIGJhc2U2NCBlbmNvZGVkIHN0cmluZ3NcbmNvbnN0IGxvb2t1cCA9IG5ldyBVaW50OEFycmF5KDI1Nik7XG5mb3IgKGxldCBpID0gMDsgaSA8IGNoYXJzLmxlbmd0aDsgaSsrKSB7XG4gIGxvb2t1cFtjaGFycy5jaGFyQ29kZUF0KGkpXSA9IGk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhcnJheUJ1ZmZlclRvQmFzZTY0KGJ1ZmZlcjogQXJyYXlCdWZmZXIpOiBzdHJpbmcge1xuICB2YXIgYnl0ZXMgPSBuZXcgVWludDhBcnJheShidWZmZXIpO1xuICB2YXIgaTogbnVtYmVyO1xuICB2YXIgbGVuOiBudW1iZXIgPSBieXRlcy5sZW5ndGg7XG4gIHZhciBiYXNlNjQgPSAnJztcblxuICBmb3IgKGkgPSAwOyBpIDwgbGVuOyBpICs9IDMpIHtcbiAgICBiYXNlNjQgKz0gY2hhcnNbYnl0ZXNbaV0gPj4gMl07XG4gICAgYmFzZTY0ICs9IGNoYXJzWygoYnl0ZXNbaV0gJiAzKSA8PCA0KSB8IChieXRlc1tpICsgMV0gPj4gNCldO1xuICAgIGJhc2U2NCArPSBjaGFyc1soKGJ5dGVzW2kgKyAxXSAmIDE1KSA8PCAyKSB8IChieXRlc1tpICsgMl0gPj4gNildO1xuICAgIGJhc2U2NCArPSBjaGFyc1tieXRlc1tpICsgMl0gJiA2M107XG4gIH1cblxuICBpZiAobGVuICUgMyA9PT0gMikge1xuICAgIGJhc2U2NCA9IGJhc2U2NC5zdWJzdHJpbmcoMCwgYmFzZTY0Lmxlbmd0aCAtIDEpICsgJz0nO1xuICB9IGVsc2UgaWYgKGxlbiAlIDMgPT09IDEpIHtcbiAgICBiYXNlNjQgPSBiYXNlNjQuc3Vic3RyaW5nKDAsIGJhc2U2NC5sZW5ndGggLSAyKSArICc9PSc7XG4gIH1cblxuICByZXR1cm4gYmFzZTY0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFzZTY0VG9BcnJheUJ1ZmZlcihiYXNlNjQ6IHN0cmluZyk6IEFycmF5QnVmZmVyIHtcbiAgbGV0IGJ1ZmZlckxlbmd0aDogbnVtYmVyID0gYmFzZTY0Lmxlbmd0aCAqIDAuNzU7XG4gIGNvbnN0IGxlbjogbnVtYmVyID0gYmFzZTY0Lmxlbmd0aDtcbiAgbGV0IGk7XG4gIGxldCBwID0gMDtcbiAgbGV0IGVuY29kZWQxO1xuICBsZXQgZW5jb2RlZDI7XG4gIGxldCBlbmNvZGVkMztcbiAgbGV0IGVuY29kZWQ0O1xuXG4gIGlmIChiYXNlNjRbYmFzZTY0Lmxlbmd0aCAtIDFdID09PSAnPScpIHtcbiAgICBidWZmZXJMZW5ndGgtLTtcbiAgICBpZiAoYmFzZTY0W2Jhc2U2NC5sZW5ndGggLSAyXSA9PT0gJz0nKSB7XG4gICAgICBidWZmZXJMZW5ndGgtLTtcbiAgICB9XG4gIH1cblxuICBsZXQgYXJyYXlidWZmZXIgPSBuZXcgQXJyYXlCdWZmZXIoYnVmZmVyTGVuZ3RoKTtcbiAgbGV0IGJ5dGVzID0gbmV3IFVpbnQ4QXJyYXkoYXJyYXlidWZmZXIpO1xuXG4gIGZvciAoaSA9IDA7IGkgPCBsZW47IGkgKz0gNCkge1xuICAgIGVuY29kZWQxID0gbG9va3VwW2Jhc2U2NC5jaGFyQ29kZUF0KGkpXTtcbiAgICBlbmNvZGVkMiA9IGxvb2t1cFtiYXNlNjQuY2hhckNvZGVBdChpICsgMSldO1xuICAgIGVuY29kZWQzID0gbG9va3VwW2Jhc2U2NC5jaGFyQ29kZUF0KGkgKyAyKV07XG4gICAgZW5jb2RlZDQgPSBsb29rdXBbYmFzZTY0LmNoYXJDb2RlQXQoaSArIDMpXTtcblxuICAgIGJ5dGVzW3ArK10gPSAoZW5jb2RlZDEgPDwgMikgfCAoZW5jb2RlZDIgPj4gNCk7XG4gICAgYnl0ZXNbcCsrXSA9ICgoZW5jb2RlZDIgJiAxNSkgPDwgNCkgfCAoZW5jb2RlZDMgPj4gMik7XG4gICAgYnl0ZXNbcCsrXSA9ICgoZW5jb2RlZDMgJiAzKSA8PCA2KSB8IChlbmNvZGVkNCAmIDYzKTtcbiAgfVxuXG4gIHJldHVybiBhcnJheWJ1ZmZlcjtcbn1cbiIsICIvLyBDb3B5cmlnaHQgMjAyNCBUaGUgTHlueCBBdXRob3JzLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wIHRoYXQgY2FuIGJlIGZvdW5kIGluIHRoZVxuLy8gTElDRU5TRSBmaWxlIGluIHRoZSByb290IGRpcmVjdG9yeSBvZiB0aGlzIHNvdXJjZSB0cmVlLlxuaW1wb3J0IHtcbiAgbG9hZENhcmQsXG4gIGRlc3Ryb3lDYXJkLFxuICBjYWxsRGVzdHJveUxpZmV0aW1lRnVuLFxuICBsb2FkRHluYW1pY0NvbXBvbmVudCxcbn0gZnJvbSAnLi9hcHBNYW5hZ2VyJztcbmltcG9ydCB7IGFycmF5QnVmZmVyVG9CYXNlNjQsIGJhc2U2NFRvQXJyYXlCdWZmZXIgfSBmcm9tICcuL3BvbHlmaWxsJztcbmltcG9ydCBuYXRpdmVHbG9iYWwgZnJvbSAnLi9jb21tb24vbmF0aXZlR2xvYmFsJztcbmltcG9ydCB7XG4gIGNyZWF0ZUV2ZW50RW1pdHRlcixcbiAgbGVnYWN5UmVwb3J0RXJyb3IsXG4gIHdyYXBJbm5lckZ1bmN0aW9uLFxuICB3cmFwVXNlckZ1bmN0aW9uLFxufSBmcm9tICcuL21vZHVsZXMnO1xuaW1wb3J0IHtcbiAgSGVhZGVycyxcbiAgVVJMLFxuICBVUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbCxcbiAgQWJvcnRDb250cm9sbGVyLFxuICBBYm9ydFNpZ25hbCxcbiAgVGV4dEVuY29kZXIsXG4gIFRleHREZWNvZGVyLFxufSBmcm9tICcuL21vZHVsZXMvZmV0Y2gnO1xuXG5leHBvcnQgeyBsb2FkQ2FyZCwgZGVzdHJveUNhcmQsIGNhbGxEZXN0cm95TGlmZXRpbWVGdW4sIGxvYWREeW5hbWljQ29tcG9uZW50IH07XG5cbm5hdGl2ZUdsb2JhbC5sb2FkQ2FyZCA9IGxvYWRDYXJkO1xubmF0aXZlR2xvYmFsLmRlc3Ryb3lDYXJkID0gZGVzdHJveUNhcmQ7XG5uYXRpdmVHbG9iYWwuY2FsbERlc3Ryb3lMaWZldGltZUZ1biA9IGNhbGxEZXN0cm95TGlmZXRpbWVGdW47XG5uYXRpdmVHbG9iYWwubG9hZER5bmFtaWNDb21wb25lbnQgPSBsb2FkRHluYW1pY0NvbXBvbmVudDtcbi8qKlxuICogb25seSBmb3IgbHlueCBuYXRpdmUgcnVudGltZVxuICovXG5uYXRpdmVHbG9iYWwuX19jcmVhdGVFdmVudEVtaXR0ZXIgPSBjcmVhdGVFdmVudEVtaXR0ZXI7XG5uYXRpdmVHbG9iYWwuX19seW54QXJyYXlCdWZmZXJUb0Jhc2U2NCA9IGFycmF5QnVmZmVyVG9CYXNlNjQ7XG5uYXRpdmVHbG9iYWwuX19seW54QmFzZTY0VG9BcnJheUJ1ZmZlciA9IGJhc2U2NFRvQXJyYXlCdWZmZXI7XG5uYXRpdmVHbG9iYWwuTHlueFNES0NvcmUgPSB7XG4gIHJlcG9ydDogbGVnYWN5UmVwb3J0RXJyb3IsXG4gIHJlcG9ydElubmVyOiB3cmFwSW5uZXJGdW5jdGlvbixcbiAgcmVwb3J0VXNlcjogd3JhcFVzZXJGdW5jdGlvbixcbn07XG5cbm5hdGl2ZUdsb2JhbC5IZWFkZXJzID0gSGVhZGVycztcbm5hdGl2ZUdsb2JhbC5BYm9ydENvbnRyb2xsZXIgPSBBYm9ydENvbnRyb2xsZXI7XG5uYXRpdmVHbG9iYWwuQWJvcnRTaWduYWwgPSBBYm9ydFNpZ25hbDtcbm5hdGl2ZUdsb2JhbC5VUkwgPSBVUkw7XG5VUkxTZWFyY2hQYXJhbXNQb2x5ZmlsbChuYXRpdmVHbG9iYWwpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxlQUFBQSxTQUFBO0FBQUEsVUFBSSxRQUFRLFNBQVUsSUFBSTtBQUN4QixlQUFPLE1BQU0sR0FBRyxRQUFRLFFBQVE7QUFBQSxNQUNsQztBQUdBLE1BQUFBLFFBQU87QUFBQSxNQUVMLE1BQU0sT0FBTyxjQUFjLFlBQVksVUFBVSxLQUNqRCxNQUFNLE9BQU87QUFBQSxNQUFVLFlBQVksTUFBTSxLQUN6QyxNQUFNLE9BQU8sUUFBUSxZQUFZLElBQUksS0FDckMsTUFBTSxPQUFPO0FBQUEsTUFBVSxZQUFZLE1BQU07QUFBQSxNQUV6QyxTQUFTLGFBQWEsRUFBRTtBQUFBO0FBQUE7OztBQ1oxQjtBQUFBO0FBQUEsY0FBQUMsU0FBQTtBQUFBLE1BQUFBLFFBQU8sVUFBVSxTQUFVLE1BQU07QUFDL0IsWUFBSTtBQUNGLGlCQUFPLENBQUMsQ0FBQyxLQUFLO0FBQUEsUUFDaEIsU0FBUyxPQUFPO0FBQ2QsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUFBO0FBQUE7OztBQ05BO0FBQUE7QUFBQSxvQkFBQUMsU0FBQTtBQUFBLFVBQUksUUFBUTtBQUdaLE1BQUFBLFFBQU8sVUFBVSxDQUFDLE1BQU0sV0FBWTtBQUNsQyxlQUFPLE9BQU8sZUFBZSxDQUFDLEdBQUcsR0FBRyxFQUFFLEtBQUssV0FBWTtBQUFFLGlCQUFPO0FBQUEsUUFBRyxFQUFFLENBQUMsRUFBRSxDQUFDLEtBQUs7QUFBQSxNQUNoRixDQUFDO0FBQUE7QUFBQTs7O0FDTEQ7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLDZCQUE2QixDQUFDLEVBQUU7QUFDcEMsVUFBSSwyQkFBMkIsT0FBTztBQUd0QyxVQUFJLGNBQWMsNEJBQTRCLENBQUM7QUFBQSxNQUEyQixLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztBQUkxRixjQUFRLElBQUksY0FBYyxTQUFTLHFCQUFxQixHQUFHO0FBQ3pELFlBQUksYUFBYSx5QkFBeUIsTUFBTSxDQUFDO0FBQ2pELGVBQU8sQ0FBQyxDQUFDLGNBQWMsV0FBVztBQUFBLE1BQ3BDLElBQUk7QUFBQTtBQUFBOzs7QUNaSjtBQUFBO0FBQUEsbUNBQUFDLFNBQUE7QUFBQSxNQUFBQSxRQUFPLFVBQVUsU0FBVSxRQUFRLE9BQU87QUFDeEMsZUFBTztBQUFBLFVBQ0wsWUFBWSxFQUFFLFNBQVM7QUFBQSxVQUN2QixjQUFjLEVBQUUsU0FBUztBQUFBLFVBQ3pCLFVBQVUsRUFBRSxTQUFTO0FBQUEsVUFDckI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBO0FBQUE7OztBQ1BBO0FBQUE7QUFBQSxvQkFBQUMsU0FBQTtBQUFBLFVBQUksV0FBVyxDQUFDLEVBQUU7QUFFbEIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSTtBQUM3QixlQUFPLFNBQVMsS0FBSyxFQUFFLEVBQUUsTUFBTSxHQUFHLEVBQUU7QUFBQSxNQUN0QztBQUFBO0FBQUE7OztBQ0pBO0FBQUE7QUFBQSx1QkFBQUMsU0FBQTtBQUFBLFVBQUksUUFBUTtBQUNaLFVBQUksVUFBVTtBQUVkLFVBQUksUUFBUSxHQUFHO0FBR2YsTUFBQUEsUUFBTyxVQUFVLE1BQU0sV0FBWTtBQUdqQyxlQUFPLENBQUMsT0FBTyxHQUFHLEVBQUUscUJBQXFCLENBQUM7QUFBQSxNQUM1QyxDQUFDLElBQUksU0FBVSxJQUFJO0FBQ2pCLGVBQU8sUUFBUSxFQUFFLEtBQUssV0FBVyxNQUFNLEtBQUssSUFBSSxFQUFFLElBQUksT0FBTyxFQUFFO0FBQUEsTUFDakUsSUFBSTtBQUFBO0FBQUE7OztBQ1pKO0FBQUE7QUFBQSxpQ0FBQUMsU0FBQTtBQUVBLE1BQUFBLFFBQU8sVUFBVSxTQUFVLElBQUk7QUFDN0IsWUFBSSxNQUFNO0FBQVcsZ0JBQU0sVUFBVSwwQkFBMEIsRUFBRTtBQUNqRSxlQUFPO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ0xBO0FBQUE7QUFBQSwwQkFBQUMsU0FBQTtBQUNBLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUkseUJBQXlCO0FBRTdCLE1BQUFBLFFBQU8sVUFBVSxTQUFVLElBQUk7QUFDN0IsZUFBTyxjQUFjLHVCQUF1QixFQUFFLENBQUM7QUFBQSxNQUNqRDtBQUFBO0FBQUE7OztBQ05BO0FBQUE7QUFBQSxrQkFBQUMsU0FBQTtBQUFBLE1BQUFBLFFBQU8sVUFBVSxTQUFVLElBQUk7QUFDN0IsZUFBTyxPQUFPLE9BQU8sV0FBVyxPQUFPLE9BQU8sT0FBTyxPQUFPO0FBQUEsTUFDOUQ7QUFBQTtBQUFBOzs7QUNGQTtBQUFBO0FBQUEscUJBQUFDLFNBQUE7QUFBQSxVQUFJQyxZQUFXO0FBTWYsTUFBQUQsUUFBTyxVQUFVLFNBQVUsT0FBTyxrQkFBa0I7QUFDbEQsWUFBSSxDQUFDQyxVQUFTLEtBQUs7QUFBRyxpQkFBTztBQUM3QixZQUFJLElBQUk7QUFDUixZQUFJLG9CQUFvQixRQUFRLEtBQUssTUFBTSxhQUFhLGNBQWMsQ0FBQ0E7QUFBQSxRQUFTLE1BQU0sR0FBRyxLQUFLLEtBQUssQ0FBQztBQUFHLGlCQUFPO0FBQzlHLFlBQUksUUFBUSxLQUFLLE1BQU0sWUFBWSxjQUFjLENBQUNBLFVBQVMsTUFBTSxHQUFHO0FBQUEsUUFBSyxLQUFLLENBQUM7QUFBRyxpQkFBTztBQUN6RixZQUFJLENBQUMsb0JBQW9CLFFBQVEsS0FBSyxNQUFNLGFBQWEsY0FBYyxDQUFDQTtBQUFBLFFBQVMsTUFBTSxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQUcsaUJBQU87QUFDL0csY0FBTSxVQUFVLHlDQUF5QztBQUFBLE1BQzNEO0FBQUE7QUFBQTs7O0FDYkE7QUFBQTtBQUFBLFlBQUFDLFNBQUE7QUFBQSxVQUFJLGlCQUFpQixDQUFDLEVBQUU7QUFFeEIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSSxLQUFLO0FBQ2xDLGVBQU8sZUFBZSxLQUFLLElBQUksR0FBRztBQUFBLE1BQ3BDO0FBQUE7QUFBQTs7O0FDSkE7QUFBQTtBQUFBLGdDQUFBQyxTQUFBO0FBQUEsVUFBSUMsVUFBUztBQUNiLFVBQUlDLFlBQVc7QUFFZixVQUFJQyxZQUFXRixRQUFPO0FBRXRCLFVBQUksU0FBU0MsVUFBU0MsU0FBUSxLQUFLRCxVQUFTQyxVQUFTLGFBQWE7QUFFbEUsTUFBQUgsUUFBTyxVQUFVLFNBQVUsSUFBSTtBQUM3QixlQUFPLFNBQVNHLFVBQVMsY0FBYyxFQUFFLElBQUksQ0FBQztBQUFBLE1BQ2hEO0FBQUE7QUFBQTs7O0FDVEE7QUFBQTtBQUFBLHVCQUFBQyxTQUFBO0FBQUEsVUFBSSxjQUFjO0FBQ2xCLFVBQUksUUFBUTtBQUNaLFVBQUksZ0JBQWdCO0FBR3BCLE1BQUFBLFFBQU8sVUFBVSxDQUFDLGVBQWUsQ0FBQyxNQUFNLFdBQVk7QUFDbEQsZUFBTyxPQUFPLGVBQWUsY0FBYyxLQUFLLEdBQUcsS0FBSztBQUFBLFVBQ3RELEtBQUssV0FBWTtBQUFFLG1CQUFPO0FBQUEsVUFBRztBQUFBLFFBQy9CLENBQUMsRUFBRSxLQUFLO0FBQUEsTUFDVixDQUFDO0FBQUE7QUFBQTs7O0FDVEQ7QUFBQTtBQUFBO0FBQUEsVUFBSSxjQUFjO0FBQ2xCLFVBQUksNkJBQTZCO0FBQ2pDLFVBQUksMkJBQTJCO0FBQy9CLFVBQUksa0JBQWtCO0FBQ3RCLFVBQUksY0FBYztBQUNsQixVQUFJLE1BQU07QUFDVixVQUFJLGlCQUFpQjtBQUVyQixVQUFJLGlDQUFpQyxPQUFPO0FBSTVDLGNBQVEsSUFBSSxjQUFjLGlDQUFpQyxTQUFTLHlCQUF5QixHQUFHLEdBQUc7QUFDakcsWUFBSSxnQkFBZ0IsQ0FBQztBQUNyQixZQUFJLFlBQVksR0FBRyxJQUFJO0FBQ3ZCLFlBQUk7QUFBZ0IsY0FBSTtBQUN0QixtQkFBTywrQkFBK0IsR0FBRyxDQUFDO0FBQUEsVUFDNUMsU0FBUyxPQUFPO0FBQUEsVUFBYztBQUM5QixZQUFJLElBQUksR0FBRyxDQUFDO0FBQUcsaUJBQU8seUJBQXlCLENBQUMsMkJBQTJCLEVBQUUsS0FBSyxHQUFHLENBQUM7QUFBQSxVQUFHLEVBQUUsQ0FBQyxDQUFDO0FBQUEsTUFDL0Y7QUFBQTtBQUFBOzs7QUNuQkE7QUFBQTtBQUFBLGtCQUFBQyxTQUFBO0FBQUEsVUFBSUMsWUFBVztBQUVmLE1BQUFELFFBQU8sVUFBVSxTQUFVLElBQUk7QUFDN0IsWUFBSSxDQUFDQyxVQUFTLEVBQUUsR0FBRztBQUNqQixnQkFBTSxVQUFVLE9BQU8sRUFBRSxJQUFJLG1CQUFtQjtBQUFBLFFBQ2xEO0FBQUUsZUFBTztBQUFBLE1BQ1g7QUFBQTtBQUFBOzs7QUNOQTtBQUFBO0FBQUE7QUFBQSxVQUFJLGNBQWM7QUFDbEIsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxjQUFjO0FBRWxCLFVBQUksdUJBQXVCLE9BQU87QUFJbEMsY0FBUSxJQUFJLGNBQWMsdUJBQXVCLFNBQVMsZUFBZSxHQUFHLEdBQUcsWUFBWTtBQUN6RixpQkFBUyxDQUFDO0FBQ1YsWUFBSSxZQUFZLEdBQUcsSUFBSTtBQUN2QixpQkFBUyxVQUFVO0FBQ25CLFlBQUk7QUFBZ0IsY0FBSTtBQUN0QixtQkFBTyxxQkFBcUIsR0FBRyxHQUFHLFVBQVU7QUFBQSxVQUM5QyxTQUFTLE9BQU87QUFBQSxVQUFjO0FBQzlCLFlBQUksU0FBUyxjQUFjLFNBQVM7QUFBWSxnQkFBTSxVQUFVLHlCQUF5QjtBQUN6RixZQUFJLFdBQVc7QUFBWSxZQUFFLENBQUMsSUFBSSxXQUFXO0FBQzdDLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDbkJBO0FBQUE7QUFBQSx1Q0FBQUMsU0FBQTtBQUFBLFVBQUksY0FBYztBQUNsQixVQUFJLHVCQUF1QjtBQUMzQixVQUFJLDJCQUEyQjtBQUUvQixNQUFBQSxRQUFPLFVBQVUsY0FBYyxTQUFVLFFBQVEsS0FBSyxPQUFPO0FBQzNELGVBQU8scUJBQXFCLEVBQUUsUUFBUSxLQUFLLHlCQUF5QixHQUFHLEtBQUssQ0FBQztBQUFBLE1BQy9FLElBQUksU0FBVSxRQUFRLEtBQUssT0FBTztBQUNoQyxlQUFPLEdBQUcsSUFBSTtBQUNkLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDVEE7QUFBQTtBQUFBLG1CQUFBQyxTQUFBO0FBQUEsVUFBSUMsVUFBUztBQUNiLFVBQUksOEJBQThCO0FBRWxDLE1BQUFELFFBQU8sVUFBVSxTQUFVLEtBQUssT0FBTztBQUNyQyxZQUFJO0FBQ0Ysc0NBQTRCQyxTQUFRLEtBQUssS0FBSztBQUFBLFFBQ2hELFNBQVMsT0FBTztBQUNkLFVBQUFBLFFBQU8sR0FBRyxJQUFJO0FBQUEsUUFDaEI7QUFBRSxlQUFPO0FBQUEsTUFDWDtBQUFBO0FBQUE7OztBQ1RBO0FBQUE7QUFBQSxxQkFBQUMsU0FBQTtBQUFBLFVBQUlDLFVBQVM7QUFDYixVQUFJLFlBQVk7QUFFaEIsVUFBSSxTQUFTO0FBQ2IsVUFBSSxRQUFRQSxRQUFPLE1BQU0sS0FBSyxVQUFVLFFBQVEsQ0FBQyxDQUFDO0FBRWxELE1BQUFELFFBQU8sVUFBVTtBQUFBO0FBQUE7OztBQ05qQjtBQUFBO0FBQUEsdUJBQUFFLFNBQUE7QUFBQSxVQUFJLFFBQVE7QUFFWixVQUFJLG1CQUFtQixTQUFTO0FBR2hDLFVBQUksT0FBTyxNQUFNLGlCQUFpQixZQUFZO0FBQzVDLGNBQU0sZ0JBQWdCLFNBQVUsSUFBSTtBQUNsQyxpQkFBTyxpQkFBaUIsS0FBSyxFQUFFO0FBQUEsUUFDakM7QUFBQSxNQUNGO0FBRUEsTUFBQUEsUUFBTyxVQUFVLE1BQU07QUFBQTtBQUFBOzs7QUNYdkI7QUFBQTtBQUFBLHdCQUFBQyxTQUFBO0FBQUEsVUFBSUMsVUFBUztBQUNiLFVBQUksZ0JBQWdCO0FBRXBCLFVBQUksVUFBVUEsUUFBTztBQUVyQixNQUFBRCxRQUFPLFVBQVUsT0FBTyxZQUFZLGNBQWMsY0FBYyxLQUFLO0FBQUEsTUFBYyxPQUFPLENBQUM7QUFBQTtBQUFBOzs7QUNMM0Y7QUFBQTtBQUFBLGdCQUFBRSxTQUFBO0FBQUEsTUFBQUEsUUFBTyxVQUFVO0FBQUE7QUFBQTs7O0FDQWpCO0FBQUE7QUFBQSxlQUFBQyxTQUFBO0FBQUEsVUFBSSxVQUFVO0FBQ2QsVUFBSSxRQUFRO0FBRVosT0FBQ0EsUUFBTyxVQUFVLFNBQVUsS0FBSyxPQUFPO0FBQ3RDLGVBQU8sTUFBTSxHQUFHLE1BQU0sTUFBTSxHQUFHLElBQUksVUFBVSxTQUFZLFFBQVEsQ0FBQztBQUFBLE1BQ3BFLEdBQUcsWUFBWSxDQUFDLENBQUMsRUFBRSxLQUFLO0FBQUEsUUFDdEIsU0FBUztBQUFBLFFBQ1QsTUFBTSxVQUFVLFNBQVM7QUFBQSxRQUN6QixXQUFXO0FBQUEsTUFDYixDQUFDO0FBQUE7QUFBQTs7O0FDVEQ7QUFBQTtBQUFBLFlBQUFDLFNBQUE7QUFBQSxVQUFJLEtBQUs7QUFDVCxVQUFJLFVBQVUsS0FBSyxPQUFPO0FBRTFCLE1BQUFBLFFBQU8sVUFBVSxTQUFVLEtBQUs7QUFDOUIsZUFBTyxZQUFZLE9BQU8sUUFBUSxTQUFZLEtBQUssR0FBRyxJQUFJLFFBQVEsRUFBRSxLQUFLO0FBQUEsUUFBUyxTQUFTLEVBQUU7QUFBQSxNQUMvRjtBQUFBO0FBQUE7OztBQ0xBO0FBQUE7QUFBQSxtQkFBQUMsU0FBQTtBQUFBLFVBQUksU0FBUztBQUNiLFVBQUksTUFBTTtBQUVWLFVBQUksT0FBTyxPQUFPLE1BQU07QUFFeEIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsS0FBSztBQUM5QixlQUFPLEtBQUssR0FBRyxNQUFNLEtBQUssR0FBRyxJQUFJLElBQUksR0FBRztBQUFBLE1BQzFDO0FBQUE7QUFBQTs7O0FDUEE7QUFBQTtBQUFBLG9CQUFBQyxTQUFBO0FBQUEsTUFBQUEsUUFBTyxVQUFVLENBQUM7QUFBQTtBQUFBOzs7QUNBbEI7QUFBQTtBQUFBLHVCQUFBQyxTQUFBO0FBQUEsVUFBSSxrQkFBa0I7QUFDdEIsVUFBSUMsVUFBUztBQUNiLFVBQUlDLFlBQVc7QUFDZixVQUFJLDhCQUE4QjtBQUNsQyxVQUFJLFlBQVk7QUFDaEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksYUFBYTtBQUVqQixVQUFJLFVBQVVELFFBQU87QUFDckIsVUFBSTtBQUFKLFVBQVM7QUFBVCxVQUFjO0FBRWQsVUFBSSxVQUFVLFNBQVUsSUFBSTtBQUMxQixlQUFPLElBQUksRUFBRSxJQUFJLElBQUksRUFBRSxJQUFJLElBQUksSUFBSSxDQUFDLENBQUM7QUFBQSxNQUN2QztBQUVBLFVBQUksWUFBWSxTQUFVLE1BQU07QUFDOUIsZUFBTyxTQUFVLElBQUk7QUFDbkIsY0FBSTtBQUNKLGNBQUksQ0FBQ0MsVUFBUyxFQUFFLE1BQU0sUUFBUSxJQUFJLEVBQUUsR0FBRyxTQUFTLE1BQU07QUFDcEQsa0JBQU0sVUFBVSw0QkFBNEIsT0FBTyxXQUFXO0FBQUEsVUFDaEU7QUFBRSxpQkFBTztBQUFBLFFBQ1g7QUFBQSxNQUNGO0FBRUEsVUFBSSxpQkFBaUI7QUFDZixnQkFBUSxJQUFJLFFBQVE7QUFDcEIsZ0JBQVEsTUFBTTtBQUNkLGdCQUFRLE1BQU07QUFDZCxnQkFBUSxNQUFNO0FBQ2xCLGNBQU0sU0FBVSxJQUFJLFVBQVU7QUFDNUIsZ0JBQU0sS0FBSyxPQUFPLElBQUksUUFBUTtBQUM5QixpQkFBTztBQUFBLFFBQ1Q7QUFDQSxjQUFNLFNBQVUsSUFBSTtBQUNsQixpQkFBTyxNQUFNLEtBQUssT0FBTyxFQUFFLEtBQUssQ0FBQztBQUFBLFFBQ25DO0FBQ0EsY0FBTSxTQUFVLElBQUk7QUFDbEIsaUJBQU8sTUFBTSxLQUFLLE9BQU8sRUFBRTtBQUFBLFFBQzdCO0FBQUEsTUFDRixPQUFPO0FBQ0QsZ0JBQVEsVUFBVSxPQUFPO0FBQzdCLG1CQUFXLEtBQUssSUFBSTtBQUNwQixjQUFNLFNBQVUsSUFBSSxVQUFVO0FBQzVCLHNDQUE0QixJQUFJLE9BQU8sUUFBUTtBQUMvQyxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxjQUFNLFNBQVUsSUFBSTtBQUNsQixpQkFBTyxVQUFVLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLENBQUM7QUFBQSxRQUM3QztBQUNBLGNBQU0sU0FBVSxJQUFJO0FBQ2xCLGlCQUFPLFVBQVUsSUFBSSxLQUFLO0FBQUEsUUFDNUI7QUFBQSxNQUNGO0FBM0JNO0FBQ0E7QUFDQTtBQUNBO0FBWUE7QUFjTixNQUFBRixRQUFPLFVBQVU7QUFBQSxRQUNmO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUM1REE7QUFBQTtBQUFBLGlCQUFBRyxTQUFBO0FBQUEsVUFBSUMsVUFBUztBQUNiLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksTUFBTTtBQUNWLFVBQUksWUFBWTtBQUNoQixVQUFJLGdCQUFnQjtBQUNwQixVQUFJLHNCQUFzQjtBQUUxQixVQUFJLG1CQUFtQixvQkFBb0I7QUFDM0MsVUFBSSx1QkFBdUIsb0JBQW9CO0FBQy9DLFVBQUksV0FBVyxPQUFPLE1BQU0sRUFBRSxNQUFNLFFBQVE7QUFFNUMsT0FBQ0QsUUFBTyxVQUFVLFNBQVUsR0FBRyxLQUFLLE9BQU8sU0FBUztBQUNsRCxZQUFJLFNBQVMsVUFBVSxDQUFDLENBQUMsUUFBUSxTQUFTO0FBQzFDLFlBQUksU0FBUyxVQUFVLENBQUMsQ0FBQyxRQUFRLGFBQWE7QUFDOUMsWUFBSSxjQUFjLFVBQVUsQ0FBQyxDQUFDLFFBQVEsY0FBYztBQUNwRCxZQUFJLE9BQU8sU0FBUyxZQUFZO0FBQzlCLGNBQUksT0FBTyxPQUFPLFlBQVksQ0FBQyxJQUFJLE9BQU8sTUFBTTtBQUFHLHdDQUE0QixPQUFPLFFBQVEsR0FBRztBQUNqRywrQkFBcUIsS0FBSyxFQUFFLFNBQVMsU0FBUyxLQUFLLE9BQU8sT0FBTztBQUFBLE1BQVcsTUFBTSxFQUFFO0FBQUEsUUFDdEY7QUFDQSxZQUFJLE1BQU1DLFNBQVE7QUFDaEIsY0FBSTtBQUFRLGNBQUUsR0FBRyxJQUFJO0FBQUE7QUFDaEIsc0JBQVUsS0FBSyxLQUFLO0FBQ3pCO0FBQUEsUUFDRixXQUFXLENBQUMsUUFBUTtBQUNsQixpQkFBTyxFQUFFLEdBQUc7QUFBQSxRQUNkLFdBQVcsQ0FBQyxlQUFlLEVBQUUsR0FBRyxHQUFHO0FBQ2pDLG1CQUFTO0FBQUEsUUFDWDtBQUNBLFlBQUk7QUFBUSxZQUFFLEdBQUcsSUFBSTtBQUFBO0FBQ2hCLHNDQUE0QixHQUFHLEtBQUssS0FBSztBQUFBLE1BRWhELEdBQUcsU0FBUyxXQUFXLFlBQVksU0FBUyxXQUFXO0FBQ3JELGVBQU8sT0FBTyxRQUFRLGNBQWMsaUJBQWlCLElBQUksRUFBRSxVQUFVO0FBQUEsUUFBYyxJQUFJO0FBQUEsTUFDekYsQ0FBQztBQUFBO0FBQUE7OztBQ2pDRDtBQUFBO0FBQUEsYUFBQUMsU0FBQTtBQUFBLFVBQUlDLFVBQVM7QUFFYixNQUFBRCxRQUFPLFVBQVVDO0FBQUE7QUFBQTs7O0FDRmpCO0FBQUE7QUFBQSxxQkFBQUMsU0FBQTtBQUFBLFVBQUlDLFFBQU87QUFDWCxVQUFJQyxVQUFTO0FBRWIsVUFBSSxZQUFZLFNBQVUsVUFBVTtBQUNsQyxlQUFPLE9BQU8sWUFBWSxhQUFhLFdBQVc7QUFBQSxNQUNwRDtBQUVBLE1BQUFGLFFBQU8sVUFBVSxTQUFVLFdBQVcsUUFBUTtBQUM1QyxlQUFPLFVBQVUsU0FBUyxJQUFJLFVBQVVDLE1BQUssU0FBUyxDQUFDLEtBQUssVUFBVUMsUUFBTyxTQUFTLENBQUM7QUFBQSxRQUNuRkQsTUFBSyxTQUFTLEtBQUtBLE1BQUssU0FBUyxFQUFFLE1BQU0sS0FBS0MsUUFBTyxTQUFTLEtBQUtBLFFBQU8sU0FBUyxFQUFFLE1BQU07QUFBQSxNQUNqRztBQUFBO0FBQUE7OztBQ1ZBO0FBQUE7QUFBQSxtQkFBQUMsU0FBQTtBQUFBLFVBQUksT0FBTyxLQUFLO0FBQ2hCLFVBQUksUUFBUSxLQUFLO0FBSWpCLE1BQUFBLFFBQU8sVUFBVSxTQUFVLFVBQVU7QUFDbkMsZUFBTyxNQUFNLFdBQVcsQ0FBQyxRQUFRLElBQUksS0FBSyxXQUFXLElBQUksUUFBUSxNQUFNLFFBQVE7QUFBQSxNQUNqRjtBQUFBO0FBQUE7OztBQ1BBO0FBQUE7QUFBQSxrQkFBQUMsU0FBQTtBQUFBLFVBQUksWUFBWTtBQUVoQixVQUFJLE1BQU0sS0FBSztBQUlmLE1BQUFBLFFBQU8sVUFBVSxTQUFVLFVBQVU7QUFDbkMsZUFBTyxXQUFXLElBQUksSUFBSSxVQUFVLFFBQVEsR0FBRyxnQkFBZ0IsSUFBSTtBQUFBLE1BQ3JFO0FBQUE7QUFBQTs7O0FDUkE7QUFBQTtBQUFBLDBCQUFBQyxTQUFBO0FBQUEsVUFBSSxZQUFZO0FBRWhCLFVBQUksTUFBTSxLQUFLO0FBQ2YsVUFBSSxNQUFNLEtBQUs7QUFLZixNQUFBQSxRQUFPLFVBQVUsU0FBVSxPQUFPLFFBQVE7QUFDeEMsWUFBSSxVQUFVLFVBQVUsS0FBSztBQUM3QixlQUFPLFVBQVUsSUFBSSxJQUFJLFVBQVUsUUFBUSxDQUFDLElBQUksSUFBSSxTQUFTLE1BQU07QUFBQSxNQUNyRTtBQUFBO0FBQUE7OztBQ1hBO0FBQUE7QUFBQSx1QkFBQUMsU0FBQTtBQUFBLFVBQUksa0JBQWtCO0FBQ3RCLFVBQUksV0FBVztBQUNmLFVBQUksa0JBQWtCO0FBR3RCLFVBQUksZUFBZSxTQUFVLGFBQWE7QUFDeEMsZUFBTyxTQUFVLE9BQU8sSUFBSSxXQUFXO0FBQ3JDLGNBQUksSUFBSSxnQkFBZ0IsS0FBSztBQUM3QixjQUFJLFNBQVMsU0FBUyxFQUFFLE1BQU07QUFDOUIsY0FBSSxRQUFRLGdCQUFnQixXQUFXLE1BQU07QUFDN0MsY0FBSTtBQUdKLGNBQUksZUFBZSxNQUFNO0FBQUksbUJBQU8sU0FBUyxPQUFPO0FBQ2xELHNCQUFRLEVBQUUsT0FBTztBQUVqQixrQkFBSSxTQUFTO0FBQU8sdUJBQU87QUFBQSxZQUU3QjtBQUFBO0FBQU8sbUJBQU0sU0FBUyxPQUFPLFNBQVM7QUFDcEMsbUJBQUssZUFBZSxTQUFTLE1BQU0sRUFBRSxLQUFLLE1BQU07QUFBSSx1QkFBTyxlQUFlLFNBQVM7QUFBQSxZQUNyRjtBQUFFLGlCQUFPLENBQUMsZUFBZTtBQUFBLFFBQzNCO0FBQUEsTUFDRjtBQUVBLE1BQUFBLFFBQU8sVUFBVTtBQUFBO0FBQUE7QUFBQSxRQUdmLFVBQVUsYUFBYSxJQUFJO0FBQUE7QUFBQTtBQUFBLFFBRzNCLFNBQVMsYUFBYSxLQUFLO0FBQUEsTUFDN0I7QUFBQTtBQUFBOzs7QUMvQkE7QUFBQTtBQUFBLDZCQUFBQyxTQUFBO0FBQUEsVUFBSSxNQUFNO0FBQ1YsVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxVQUFVLHlCQUF1QztBQUNyRCxVQUFJLGFBQWE7QUFFakIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsUUFBUSxPQUFPO0FBQ3hDLFlBQUksSUFBSSxnQkFBZ0IsTUFBTTtBQUM5QixZQUFJLElBQUk7QUFDUixZQUFJLFNBQVMsQ0FBQztBQUNkLFlBQUk7QUFDSixhQUFLLE9BQU87QUFBRyxXQUFDLElBQUksWUFBWSxHQUFHLEtBQUssSUFBSSxHQUFHLEdBQUcsS0FBSyxPQUFPLEtBQUssR0FBRztBQUV0RSxlQUFPLE1BQU0sU0FBUztBQUFHLGNBQUksSUFBSSxHQUFHLE1BQU0sTUFBTSxHQUFHLENBQUMsR0FBRztBQUNyRCxhQUFDLFFBQVEsUUFBUSxHQUFHLEtBQUssT0FBTyxLQUFLLEdBQUc7QUFBQSxVQUMxQztBQUNBLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDaEJBO0FBQUE7QUFBQSxzQkFBQUMsU0FBQTtBQUNBLE1BQUFBLFFBQU8sVUFBVTtBQUFBLFFBQ2Y7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUE7QUFBQTs7O0FDVEE7QUFBQTtBQUFBO0FBQUEsVUFBSSxxQkFBcUI7QUFDekIsVUFBSSxjQUFjO0FBRWxCLFVBQUksYUFBYSxZQUFZLE9BQU8sVUFBVSxXQUFXO0FBSXpELGNBQVEsSUFBSSxPQUFPLHVCQUF1QixTQUFTLG9CQUFvQixHQUFHO0FBQ3hFLGVBQU8sbUJBQW1CLEdBQUcsVUFBVTtBQUFBLE1BQ3pDO0FBQUE7QUFBQTs7O0FDVEE7QUFBQTtBQUFBO0FBQUEsY0FBUSxJQUFJLE9BQU87QUFBQTtBQUFBOzs7QUNBbkI7QUFBQTtBQUFBLGlCQUFBQyxTQUFBO0FBQUEsVUFBSSxhQUFhO0FBQ2pCLFVBQUksNEJBQTRCO0FBQ2hDLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksV0FBVztBQUdmLE1BQUFBLFFBQU8sVUFBVSxXQUFXLFdBQVcsU0FBUyxLQUFLLFNBQVMsUUFBUSxJQUFJO0FBQ3hFLFlBQUksT0FBTywwQkFBMEIsRUFBRSxTQUFTLEVBQUUsQ0FBQztBQUNuRCxZQUFJLHdCQUF3Qiw0QkFBNEI7QUFDeEQsZUFBTyx3QkFBd0IsS0FBSyxPQUFPLHNCQUFzQixFQUFFLENBQUMsSUFBSTtBQUFBLE1BQzFFO0FBQUE7QUFBQTs7O0FDVkE7QUFBQTtBQUFBLG9DQUFBQyxTQUFBO0FBQUEsVUFBSSxNQUFNO0FBQ1YsVUFBSSxVQUFVO0FBQ2QsVUFBSSxpQ0FBaUM7QUFDckMsVUFBSSx1QkFBdUI7QUFFM0IsTUFBQUEsUUFBTyxVQUFVLFNBQVUsUUFBUSxRQUFRO0FBQ3pDLFlBQUksT0FBTyxRQUFRLE1BQU07QUFDekIsWUFBSSxpQkFBaUIscUJBQXFCO0FBQzFDLFlBQUksMkJBQTJCLCtCQUErQjtBQUM5RCxpQkFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVEsS0FBSztBQUNwQyxjQUFJLE1BQU0sS0FBSyxDQUFDO0FBQ2hCLGNBQUksQ0FBQyxJQUFJLFFBQVEsR0FBRztBQUFHLDJCQUFlLFFBQVEsS0FBSyx5QkFBeUIsUUFBUSxHQUFHLENBQUM7QUFBQSxRQUMxRjtBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUNiQTtBQUFBO0FBQUEsa0JBQUFDLFNBQUE7QUFBQSxVQUFJLFFBQVE7QUFFWixVQUFJLGNBQWM7QUFFbEIsVUFBSSxXQUFXLFNBQVUsU0FBUyxXQUFXO0FBQzNDLFlBQUksUUFBUSxLQUFLLFVBQVUsT0FBTyxDQUFDO0FBQ25DLGVBQU8sU0FBUyxXQUFXLE9BQ3ZCLFNBQVMsU0FBUyxRQUNsQixPQUFPO0FBQUEsUUFBYSxhQUFhLE1BQU0sU0FBUyxJQUNoRCxDQUFDLENBQUM7QUFBQSxNQUNSO0FBRUEsVUFBSSxZQUFZLFNBQVMsWUFBWSxTQUFVLFFBQVE7QUFDckQsZUFBTyxPQUFPLE1BQU0sRUFBRSxRQUFRLGFBQWEsR0FBRyxFQUFFLFlBQVk7QUFBQSxNQUM5RDtBQUVBLFVBQUksT0FBTyxTQUFTLE9BQU8sQ0FBQztBQUM1QixVQUFJLFNBQVMsU0FBUyxTQUFTO0FBQy9CLFVBQUksV0FBVyxTQUFTLFdBQVc7QUFFbkMsTUFBQUEsUUFBTyxVQUFVO0FBQUE7QUFBQTs7O0FDcEJqQjtBQUFBO0FBQUEsZUFBQUMsU0FBQTtBQUFBLFVBQUlDLFVBQVM7QUFDYixVQUFJLDJCQUEyQjtBQUFBLE1BQTJEO0FBQzFGLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksV0FBVztBQUNmLFVBQUksWUFBWTtBQUNoQixVQUFJLDRCQUE0QjtBQUNoQyxVQUFJLFdBQVc7QUFnQmYsTUFBQUQsUUFBTyxVQUFVLFNBQVUsU0FBUyxRQUFRO0FBQzFDLFlBQUksU0FBUyxRQUFRO0FBQ3JCLFlBQUksU0FBUyxRQUFRO0FBQ3JCLFlBQUksU0FBUyxRQUFRO0FBQ3JCLFlBQUksUUFBUSxRQUFRLEtBQUssZ0JBQWdCLGdCQUFnQjtBQUN6RCxZQUFJLFFBQVE7QUFDVixtQkFBU0M7QUFBQSxRQUNYLFdBQVcsUUFBUTtBQUNqQixtQkFBU0EsUUFBTyxNQUFNLEtBQUssVUFBVSxRQUFRLENBQUMsQ0FBQztBQUFBLFFBQ2pELE9BQU87QUFDTCxvQkFBVUEsUUFBTyxNQUFNLEtBQUssQ0FBQyxHQUFHO0FBQUEsUUFDbEM7QUFDQSxZQUFJO0FBQVEsZUFBSyxPQUFPLFFBQVE7QUFDOUIsNkJBQWlCLE9BQU8sR0FBRztBQUMzQixnQkFBSSxRQUFRLGFBQWE7QUFDdkIsMkJBQWEseUJBQXlCLFFBQVEsR0FBRztBQUNqRCwrQkFBaUIsY0FBYyxXQUFXO0FBQUEsWUFDNUM7QUFBTywrQkFBaUIsT0FBTyxHQUFHO0FBQ2xDLHFCQUFTLFNBQVMsU0FBUyxNQUFNLFVBQVUsU0FBUyxNQUFNLE9BQU87QUFBQSxZQUFLLFFBQVEsTUFBTTtBQUVwRixnQkFBSSxDQUFDLFVBQVUsbUJBQW1CLFFBQVc7QUFDM0Msa0JBQUksT0FBTyxtQkFBbUIsT0FBTztBQUFnQjtBQUNyRCx3Q0FBMEIsZ0JBQWdCLGNBQWM7QUFBQSxZQUMxRDtBQUVBLGdCQUFJLFFBQVEsUUFBUyxrQkFBa0IsZUFBZSxNQUFPO0FBQzNELDBDQUE0QixnQkFBZ0IsUUFBUSxJQUFJO0FBQUEsWUFDMUQ7QUFFQSxxQkFBUyxRQUFRLEtBQUssZ0JBQWdCLE9BQU87QUFBQSxVQUMvQztBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUNyREE7QUFBQTtBQUFBO0FBQUE7QUFHQSxVQUFJLElBQUk7QUFDUixVQUFJLGNBQWM7QUFDbEIsVUFBSUMsVUFBUztBQUNiLFVBQUksTUFBTTtBQUNWLFVBQUlDLFlBQVc7QUFDZixVQUFJLGlCQUFpQixpQ0FBK0M7QUFDcEUsVUFBSSw0QkFBNEI7QUFFaEMsVUFBSSxlQUFlRCxRQUFPO0FBRTFCLFVBQUksZUFBZSxPQUFPLGdCQUFnQixlQUFlLEVBQUU7QUFBQSxNQUFpQixhQUFhO0FBQUEsTUFFdkYsYUFBYSxFQUFFLGdCQUFnQixTQUM5QjtBQUNHLHNDQUE4QixDQUFDO0FBRS9CLHdCQUFnQixTQUFTRSxVQUFTO0FBQ3BDLGNBQUksY0FBYyxVQUFVLFNBQVMsS0FBSyxVQUFVLENBQUMsTUFBTSxTQUFZO0FBQUEsVUFBWSxPQUFPLFVBQVUsQ0FBQyxDQUFDO0FBQ3RHLGNBQUksU0FBUyxnQkFBZ0IsZ0JBQ3pCLElBQUksYUFBYSxXQUFXO0FBQUEsVUFFNUIsZ0JBQWdCLFNBQVksYUFBYSxJQUFJLGFBQWEsV0FBVztBQUN6RSxjQUFJLGdCQUFnQjtBQUFJLHdDQUE0QixNQUFNLElBQUk7QUFDOUQsaUJBQU87QUFBQSxRQUNUO0FBQ0Esa0NBQTBCLGVBQWUsWUFBWTtBQUNqRCwwQkFBa0IsY0FBYyxZQUFZLGFBQWE7QUFDN0Qsd0JBQWdCLGNBQWM7QUFFMUIseUJBQWlCLGdCQUFnQjtBQUNqQyxpQkFBUyxPQUFPLGFBQWEsTUFBTSxDQUFDLEtBQUs7QUFDekMsaUJBQVM7QUFDYix1QkFBZSxpQkFBaUIsZUFBZTtBQUFBLFVBQzdDLGNBQWM7QUFBQSxVQUNkLEtBQUssU0FBUyxjQUFjO0FBQzFCLGdCQUFJLFNBQVNELFVBQVMsSUFBSSxJQUFJLEtBQUssUUFBUSxJQUFJO0FBQy9DLGdCQUFJLFNBQVMsZUFBZSxLQUFLLE1BQU07QUFDdkMsZ0JBQUksSUFBSSw2QkFBNkIsTUFBTTtBQUFHLHFCQUFPO0FBQ3JELGdCQUFJLE9BQU8sU0FBUyxPQUFPLE1BQU0sR0FBRyxFQUFFLElBQUksT0FBTyxRQUFRLFFBQVEsSUFBSTtBQUNyRSxtQkFBTyxTQUFTLEtBQUssU0FBWTtBQUFBLFVBQ25DO0FBQUEsUUFDRixDQUFDO0FBRUQsVUFBRSxFQUFFLFFBQVEsTUFBTSxRQUFRLEtBQUssR0FBRztBQUFBLFVBQ2hDLFFBQVE7QUFBQSxRQUNWLENBQUM7QUFBQSxNQUNIO0FBaENNO0FBRUE7QUFVQTtBQUdBO0FBQ0E7QUFDQTtBQUFBO0FBQUE7OztBQ2xDTjtBQUFBO0FBQUEsc0JBQUFFLFNBQUE7QUFBQSxVQUFJLFFBQVE7QUFFWixNQUFBQSxRQUFPLFVBQVUsQ0FBQyxDQUFDLE9BQU8seUJBQXlCLENBQUMsTUFBTSxXQUFZO0FBR3BFLGVBQU8sQ0FBQyxPQUFPLE9BQU8sQ0FBQztBQUFBLE1BQ3pCLENBQUM7QUFBQTtBQUFBOzs7QUNORDtBQUFBO0FBQUEsMEJBQUFDLFNBQUE7QUFBQSxVQUFJLGdCQUFnQjtBQUVwQixNQUFBQSxRQUFPLFVBQVUsaUJBRVosQ0FBQyxPQUFPLFFBRVIsT0FBTyxPQUFPO0FBQUEsTUFBWTtBQUFBO0FBQUE7OztBQ04vQjtBQUFBO0FBQUEsMEJBQUFDLFNBQUE7QUFBQSxVQUFJQyxVQUFTO0FBQ2IsVUFBSSxTQUFTO0FBQ2IsVUFBSSxNQUFNO0FBQ1YsVUFBSSxNQUFNO0FBQ1YsVUFBSSxnQkFBZ0I7QUFDcEIsVUFBSSxvQkFBb0I7QUFFeEIsVUFBSSx3QkFBd0IsT0FBTyxLQUFLO0FBQ3hDLFVBQUlDLFVBQVNELFFBQU87QUFDcEIsVUFBSSx3QkFBd0Isb0JBQW9CQyxVQUFTQSxXQUFVQTtBQUFBLE1BQU8saUJBQWlCO0FBRTNGLE1BQUFGLFFBQU8sVUFBVSxTQUFVLE1BQU07QUFDL0IsWUFBSSxDQUFDLElBQUksdUJBQXVCLElBQUksR0FBRztBQUNyQyxjQUFJLGlCQUFpQixJQUFJRSxTQUFRLElBQUk7QUFBRyxrQ0FBc0IsSUFBSSxJQUFJQSxRQUFPLElBQUk7QUFBQTtBQUM1RSxrQ0FBc0IsSUFBSSxJQUFJLHNCQUFzQixZQUFZLElBQUk7QUFBQSxRQUMzRTtBQUFFLGVBQU8sc0JBQXNCLElBQUk7QUFBQSxNQUNyQztBQUFBO0FBQUE7OztBQ2hCQTtBQUFBO0FBQUE7QUFBQSxVQUFJLGtCQUFrQjtBQUV0QixjQUFRLElBQUk7QUFBQTtBQUFBOzs7QUNGWjtBQUFBO0FBQUEsaUNBQUFDLFNBQUE7QUFBQSxVQUFJQyxRQUFPO0FBQ1gsVUFBSSxNQUFNO0FBQ1YsVUFBSSwrQkFBK0I7QUFDbkMsVUFBSSxpQkFBaUIsaUNBQStDO0FBRXBFLE1BQUFELFFBQU8sVUFBVSxTQUFVLE1BQU07QUFDL0IsWUFBSUUsVUFBU0QsTUFBSyxXQUFXQSxNQUFLLFNBQVMsQ0FBQztBQUM1QyxZQUFJLENBQUMsSUFBSUMsU0FBUSxJQUFJO0FBQUcseUJBQWVBLFNBQVEsTUFBTTtBQUFBLFlBQ25ELE9BQU8sNkJBQTZCLEVBQUUsSUFBSTtBQUFBLFVBQzVDLENBQUM7QUFBQSxNQUNIO0FBQUE7QUFBQTs7O0FDVkE7QUFBQTtBQUFBO0FBQUEsVUFBSSx3QkFBd0I7QUFJNUIsNEJBQXNCLGVBQWU7QUFBQTtBQUFBOzs7QUNKckM7QUFBQTtBQUFBO0FBQUEsVUFBSSx3QkFBd0I7QUFHNUIsNEJBQXNCLFVBQVU7QUFBQTtBQUFBOzs7QUNIaEM7QUFBQTtBQUFBLGlCQUFBQyxTQUFBO0FBQUEsVUFBSSxVQUFVO0FBSWQsTUFBQUEsUUFBTyxVQUFVLE1BQU0sV0FBVyxTQUFTLFFBQVEsS0FBSztBQUN0RCxlQUFPLFFBQVEsR0FBRyxLQUFLO0FBQUEsTUFDekI7QUFBQTtBQUFBOzs7QUNOQTtBQUFBO0FBQUEsbUJBQUFDLFNBQUE7QUFBQSxNQUFBQSxRQUFPLFVBQVUsU0FBVSxJQUFJO0FBQzdCLFlBQUksT0FBTyxNQUFNLFlBQVk7QUFDM0IsZ0JBQU0sVUFBVSxPQUFPLEVBQUUsSUFBSSxvQkFBb0I7QUFBQSxRQUNuRDtBQUFFLGVBQU87QUFBQSxNQUNYO0FBQUE7QUFBQTs7O0FDSkE7QUFBQTtBQUFBLDhCQUFBQyxTQUFBO0FBQUEsVUFBSSxZQUFZO0FBR2hCLE1BQUFBLFFBQU8sVUFBVSxTQUFVLElBQUlDLE9BQU0sUUFBUTtBQUMzQyxrQkFBVSxFQUFFO0FBQ1osWUFBSUEsVUFBUztBQUFXLGlCQUFPO0FBQy9CLGdCQUFRLFFBQVE7QUFBQSxVQUNkLEtBQUs7QUFBRyxtQkFBTyxXQUFZO0FBQ3pCLHFCQUFPLEdBQUcsS0FBS0EsS0FBSTtBQUFBLFlBQ3JCO0FBQUEsVUFDQSxLQUFLO0FBQUcsbUJBQU8sU0FBVSxHQUFHO0FBQzFCLHFCQUFPLEdBQUcsS0FBS0EsT0FBTSxDQUFDO0FBQUEsWUFDeEI7QUFBQSxVQUNBLEtBQUs7QUFBRyxtQkFBTyxTQUFVLEdBQUcsR0FBRztBQUM3QixxQkFBTyxHQUFHLEtBQUtBLE9BQU0sR0FBRyxDQUFDO0FBQUEsWUFDM0I7QUFBQSxVQUNBLEtBQUs7QUFBRyxtQkFBTyxTQUFVLEdBQUcsR0FBRyxHQUFHO0FBQ2hDLHFCQUFPLEdBQUcsS0FBS0EsT0FBTSxHQUFHLEdBQUcsQ0FBQztBQUFBLFlBQzlCO0FBQUEsUUFDRjtBQUNBLGVBQU8sV0FBeUI7QUFDOUIsaUJBQU8sR0FBRyxNQUFNQSxPQUFNLFNBQVM7QUFBQSxRQUNqQztBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUN2QkE7QUFBQTtBQUFBLDJCQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJLFVBQVU7QUFDZCxVQUFJLFdBQVc7QUFDZixVQUFJLE9BQU87QUFJWCxVQUFJLG1CQUFtQixTQUFVLFFBQVEsVUFBVSxRQUFRLFdBQVcsT0FBTyxPQUFPLFFBQVEsU0FBUztBQUNuRyxZQUFJLGNBQWM7QUFDbEIsWUFBSSxjQUFjO0FBQ2xCLFlBQUksUUFBUSxTQUFTLEtBQUssUUFBUSxTQUFTLENBQUMsSUFBSTtBQUNoRCxZQUFJO0FBRUosZUFBTyxjQUFjLFdBQVc7QUFDOUIsY0FBSSxlQUFlLFFBQVE7QUFDekIsc0JBQVUsUUFBUSxNQUFNLE9BQU8sV0FBVyxHQUFHLGFBQWEsUUFBUTtBQUFBLFlBQUksT0FBTyxXQUFXO0FBRXhGLGdCQUFJLFFBQVEsS0FBSyxRQUFRLE9BQU8sR0FBRztBQUNqQyw0QkFBYyxpQkFBaUIsUUFBUSxVQUFVLFNBQVM7QUFBQSxjQUFTLFFBQVEsTUFBTSxHQUFHLGFBQWEsUUFBUSxDQUFDLElBQUk7QUFBQSxZQUNoSCxPQUFPO0FBQ0wsa0JBQUksZUFBZTtBQUFrQixzQkFBTSxVQUFVLG9DQUFvQztBQUN6RixxQkFBTyxXQUFXLElBQUk7QUFBQSxZQUN4QjtBQUVBO0FBQUEsVUFDRjtBQUNBO0FBQUEsUUFDRjtBQUNBLGVBQU87QUFBQSxNQUNUO0FBRUEsTUFBQUEsUUFBTyxVQUFVO0FBQUE7QUFBQTs7O0FDL0JqQjtBQUFBO0FBQUEsa0JBQUFDLFNBQUE7QUFBQSxVQUFJLHlCQUF5QjtBQUk3QixNQUFBQSxRQUFPLFVBQVUsU0FBVSxVQUFVO0FBQ25DLGVBQU8sT0FBTyx1QkFBdUIsUUFBUSxDQUFDO0FBQUEsTUFDaEQ7QUFBQTtBQUFBOzs7QUNOQTtBQUFBO0FBQUEsNkJBQUFDLFNBQUE7QUFBQSxVQUFJQyxZQUFXO0FBQ2YsVUFBSSxVQUFVO0FBQ2QsVUFBSSxrQkFBa0I7QUFFdEIsVUFBSSxVQUFVLGdCQUFnQixTQUFTO0FBSXZDLE1BQUFELFFBQU8sVUFBVSxTQUFVLGVBQWUsUUFBUTtBQUNoRCxZQUFJO0FBQ0osWUFBSSxRQUFRLGFBQWEsR0FBRztBQUMxQixjQUFJLGNBQWM7QUFFbEIsY0FBSSxPQUFPLEtBQUssZUFBZSxNQUFNLFNBQVMsUUFBUSxFQUFFLFNBQVM7QUFBSSxnQkFBSTtBQUFBLG1CQUNoRUMsVUFBUyxDQUFDLEdBQUc7QUFDcEIsZ0JBQUksRUFBRSxPQUFPO0FBQ2IsZ0JBQUksTUFBTTtBQUFNLGtCQUFJO0FBQUEsVUFDdEI7QUFBQSxRQUNGO0FBQUUsZUFBTyxLQUFLLE1BQU0sU0FBWSxRQUFRLEdBQUcsV0FBVyxJQUFJLElBQUksTUFBTTtBQUFBLE1BQ3RFO0FBQUE7QUFBQTs7O0FDbkJBO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSSxtQkFBbUI7QUFDdkIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxXQUFXO0FBQ2YsVUFBSSxZQUFZO0FBQ2hCLFVBQUkscUJBQXFCO0FBSXpCLFFBQUUsRUFBRSxRQUFRLFNBQVMsT0FBTyxLQUFLLEdBQUc7QUFBQSxRQUNsQyxNQUFNLFNBQVMsT0FBeUI7QUFDdEMsY0FBSSxXQUFXLFVBQVUsU0FBUyxVQUFVLENBQUMsSUFBSTtBQUNqRCxjQUFJLElBQUksU0FBUyxJQUFJO0FBQ3JCLGNBQUksWUFBWSxTQUFTLEVBQUUsTUFBTTtBQUNqQyxjQUFJLElBQUksbUJBQW1CLEdBQUcsQ0FBQztBQUMvQixZQUFFLFNBQVMsaUJBQWlCLEdBQUcsR0FBRyxHQUFHLFdBQVcsR0FBRyxhQUFhO0FBQUEsVUFBWSxJQUFJLFVBQVUsUUFBUSxDQUFDO0FBQ25HLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ25CRDtBQUFBO0FBQUE7QUFBQTtBQUNBLFVBQUksSUFBSTtBQUNSLFVBQUksbUJBQW1CO0FBQ3ZCLFVBQUksV0FBVztBQUNmLFVBQUksV0FBVztBQUNmLFVBQUksWUFBWTtBQUNoQixVQUFJLHFCQUFxQjtBQUl6QixRQUFFLEVBQUUsUUFBUSxTQUFTLE9BQU8sS0FBSyxHQUFHO0FBQUEsUUFDbEMsU0FBUyxTQUFTLFFBQVEsWUFBNEI7QUFDcEQsY0FBSSxJQUFJLFNBQVMsSUFBSTtBQUNyQixjQUFJLFlBQVksU0FBUyxFQUFFLE1BQU07QUFDakMsY0FBSTtBQUNKLG9CQUFVLFVBQVU7QUFDcEIsY0FBSSxtQkFBbUIsR0FBRyxDQUFDO0FBQzNCLFlBQUUsU0FBUyxpQkFBaUIsR0FBRyxHQUFHLEdBQUcsV0FBVyxHQUFHLEdBQUcsWUFBWTtBQUFBLFVBQVUsU0FBUyxJQUFJLFVBQVUsQ0FBQyxJQUFJLE1BQVM7QUFDakgsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDcEJEO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSSxVQUFVO0FBRWQsVUFBSSxnQkFBZ0IsQ0FBQyxFQUFFO0FBQ3ZCLFVBQUksT0FBTyxDQUFDLEdBQUcsQ0FBQztBQU1oQixRQUFFLEVBQUUsUUFBUSxTQUFTLE9BQU8sTUFBTSxRQUFRLE9BQU8sSUFBSSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUMsRUFBRTtBQUFBLE1BQUc7QUFBQSxRQUNuRixTQUFTLFNBQVMsVUFBVTtBQUUxQixjQUFJLFFBQVEsSUFBSTtBQUFHLGlCQUFLLFNBQVMsS0FBSztBQUN0QyxpQkFBTyxjQUFjLEtBQUssSUFBSTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDakJEO0FBQUE7QUFBQSwrQkFBQUMsU0FBQTtBQUFBO0FBQ0EsVUFBSSxRQUFRO0FBRVosTUFBQUEsUUFBTyxVQUFVLFNBQVUsYUFBYSxVQUFVO0FBQ2hELFlBQUksU0FBUyxDQUFDLEVBQUUsV0FBVztBQUMzQixlQUFPLENBQUMsQ0FBQyxVQUFVLE1BQU0sV0FBWTtBQUVuQyxpQkFBTyxLQUFLLE1BQU0sWUFBWSxXQUFZO0FBQUUsa0JBQU07QUFBQSxVQUFHLEdBQUcsQ0FBQztBQUFBLFFBQzNELENBQUM7QUFBQSxNQUNIO0FBQUE7QUFBQTs7O0FDVEE7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLElBQUk7QUFDUixVQUFJLFlBQVk7QUFDaEIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxRQUFRO0FBQ1osVUFBSSxzQkFBc0I7QUFFMUIsVUFBSSxPQUFPLENBQUM7QUFDWixVQUFJLGFBQWEsS0FBSztBQUd0QixVQUFJLHFCQUFxQixNQUFNLFdBQVk7QUFDekMsYUFBSyxLQUFLLE1BQVM7QUFBQSxNQUNyQixDQUFDO0FBRUQsVUFBSSxnQkFBZ0IsTUFBTSxXQUFZO0FBQ3BDLGFBQUssS0FBSyxJQUFJO0FBQUEsTUFDaEIsQ0FBQztBQUVELFVBQUksZ0JBQWdCLG9CQUFvQixNQUFNO0FBRTlDLFVBQUksU0FBUyxzQkFBc0IsQ0FBQyxpQkFBaUIsQ0FBQztBQUl0RCxRQUFFLEVBQUUsUUFBUSxTQUFTLE9BQU8sTUFBTSxRQUFRLE9BQU8sR0FBRztBQUFBLFFBQ2xELE1BQU0sU0FBUyxLQUFLLFdBQVc7QUFDN0IsaUJBQU8sY0FBYyxTQUNqQixXQUFXLEtBQUssU0FBUyxJQUFJLENBQUMsSUFDOUI7QUFBQSxVQUFXLEtBQUssU0FBUyxJQUFJLEdBQUcsVUFBVSxTQUFTLENBQUM7QUFBQSxRQUMxRDtBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQy9CRDtBQUFBO0FBQUEsb0JBQUFDLFNBQUE7QUFBQSxVQUFJLHFCQUFxQjtBQUN6QixVQUFJLGNBQWM7QUFJbEIsTUFBQUEsUUFBTyxVQUFVLE9BQU8sUUFBUSxTQUFTLEtBQUssR0FBRztBQUMvQyxlQUFPLG1CQUFtQixHQUFHLFdBQVc7QUFBQSxNQUMxQztBQUFBO0FBQUE7OztBQ1BBO0FBQUE7QUFBQSxpQ0FBQUMsU0FBQTtBQUFBLFVBQUksY0FBYztBQUNsQixVQUFJLHVCQUF1QjtBQUMzQixVQUFJLFdBQVc7QUFDZixVQUFJLGFBQWE7QUFJakIsTUFBQUEsUUFBTyxVQUFVLGNBQWMsT0FBTyxtQkFBbUIsU0FBUyxpQkFBaUIsR0FBRyxZQUFZO0FBQ2hHLGlCQUFTLENBQUM7QUFDVixZQUFJLE9BQU8sV0FBVyxVQUFVO0FBQ2hDLFlBQUksU0FBUyxLQUFLO0FBQ2xCLFlBQUksUUFBUTtBQUNaLFlBQUk7QUFDSixlQUFPLFNBQVM7QUFBTywrQkFBcUIsRUFBRSxHQUFHLE1BQU0sS0FBSyxPQUFPLEdBQUcsV0FBVyxHQUFHLENBQUM7QUFDckYsZUFBTztBQUFBLE1BQ1Q7QUFBQTtBQUFBOzs7QUNmQTtBQUFBO0FBQUEsYUFBQUMsU0FBQTtBQUFBLFVBQUksYUFBYTtBQUVqQixNQUFBQSxRQUFPLFVBQVUsV0FBVyxZQUFZLGlCQUFpQjtBQUFBO0FBQUE7OztBQ0Z6RDtBQUFBO0FBQUEsc0JBQUFDLFNBQUE7QUFBQSxVQUFJLFdBQVc7QUFDZixVQUFJLG1CQUFtQjtBQUN2QixVQUFJLGNBQWM7QUFDbEIsVUFBSSxhQUFhO0FBQ2pCLFVBQUksT0FBTztBQUNYLFVBQUksd0JBQXdCO0FBQzVCLFVBQUksWUFBWTtBQUVoQixVQUFJLEtBQUs7QUFDVCxVQUFJLEtBQUs7QUFDVCxVQUFJLFlBQVk7QUFDaEIsVUFBSSxTQUFTO0FBQ2IsVUFBSSxXQUFXLFVBQVUsVUFBVTtBQUVuQyxVQUFJLG1CQUFtQixXQUFZO0FBQUEsTUFBYztBQUVqRCxVQUFJLFlBQVksU0FBVSxTQUFTO0FBQ2pDLGVBQU8sS0FBSyxTQUFTLEtBQUssVUFBVSxLQUFLLE1BQU0sU0FBUztBQUFBLE1BQzFEO0FBR0EsVUFBSSw0QkFBNEIsU0FBVUMsa0JBQWlCO0FBQ3pELFFBQUFBLGlCQUFnQixNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ25DLFFBQUFBLGlCQUFnQixNQUFNO0FBQ3RCLFlBQUksT0FBT0EsaUJBQWdCLGFBQWE7QUFDeEMsUUFBQUEsbUJBQWtCO0FBQ2xCLGVBQU87QUFBQSxNQUNUO0FBR0EsVUFBSSwyQkFBMkIsV0FBWTtBQUV6QyxZQUFJLFNBQVMsc0JBQXNCLFFBQVE7QUFDM0MsWUFBSSxLQUFLLFNBQVMsU0FBUztBQUMzQixZQUFJO0FBQ0osZUFBTyxNQUFNLFVBQVU7QUFDdkIsYUFBSyxZQUFZLE1BQU07QUFFdkIsZUFBTyxNQUFNLE9BQU8sRUFBRTtBQUN0Qix5QkFBaUIsT0FBTyxjQUFjO0FBQ3RDLHVCQUFlLEtBQUs7QUFDcEIsdUJBQWUsTUFBTSxVQUFVLG1CQUFtQixDQUFDO0FBQ25ELHVCQUFlLE1BQU07QUFDckIsZUFBTyxlQUFlO0FBQUEsTUFDeEI7QUFPQSxVQUFJO0FBQ0osVUFBSSxrQkFBa0IsV0FBWTtBQUNoQyxZQUFJO0FBRUYsNEJBQWtCLFNBQVMsVUFBVSxJQUFJLGNBQWMsVUFBVTtBQUFBLFFBQ25FLFNBQVMsT0FBTztBQUFBLFFBQWU7QUFDL0IsMEJBQWtCLGtCQUFrQiwwQkFBMEIsZUFBZTtBQUFBLFFBQUkseUJBQXlCO0FBQzFHLFlBQUksU0FBUyxZQUFZO0FBQ3pCLGVBQU87QUFBVSxpQkFBTyxnQkFBZ0IsU0FBUyxFQUFFLFlBQVksTUFBTSxDQUFDO0FBQ3RFLGVBQU8sZ0JBQWdCO0FBQUEsTUFDekI7QUFFQSxpQkFBVyxRQUFRLElBQUk7QUFJdkIsTUFBQUQsUUFBTyxVQUFVLE9BQU8sVUFBVSxTQUFTLE9BQU8sR0FBRyxZQUFZO0FBQy9ELFlBQUk7QUFDSixZQUFJLE1BQU0sTUFBTTtBQUNkLDJCQUFpQixTQUFTLElBQUksU0FBUyxDQUFDO0FBQ3hDLG1CQUFTLElBQUksaUJBQWlCO0FBQzlCLDJCQUFpQixTQUFTLElBQUk7QUFFOUIsaUJBQU8sUUFBUSxJQUFJO0FBQUEsUUFDckI7QUFBTyxtQkFBUyxnQkFBZ0I7QUFDaEMsZUFBTyxlQUFlLFNBQVksU0FBUyxpQkFBaUIsUUFBUSxVQUFVO0FBQUEsTUFDaEY7QUFBQTtBQUFBOzs7QUM3RUE7QUFBQTtBQUFBLDJCQUFBRSxTQUFBO0FBQUEsVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxTQUFTO0FBQ2IsVUFBSSx1QkFBdUI7QUFFM0IsVUFBSSxjQUFjLGdCQUFnQixhQUFhO0FBQy9DLFVBQUksaUJBQWlCLE1BQU07QUFJM0IsVUFBSSxlQUFlLFdBQVcsS0FBSyxRQUFXO0FBQzVDLDZCQUFxQixFQUFFLGdCQUFnQixhQUFhO0FBQUEsVUFDbEQsY0FBYztBQUFBLFVBQ2QsT0FBTyxPQUFPLElBQUk7QUFBQSxRQUNwQixDQUFDO0FBQUEsTUFDSDtBQUdBLE1BQUFBLFFBQU8sVUFBVSxTQUFVLEtBQUs7QUFDOUIsdUJBQWUsV0FBVyxFQUFFLEdBQUcsSUFBSTtBQUFBLE1BQ3JDO0FBQUE7QUFBQTs7O0FDbkJBO0FBQUE7QUFBQTtBQUVBLFVBQUksbUJBQW1CO0FBRXZCLHVCQUFpQixNQUFNO0FBQUE7QUFBQTs7O0FDSnZCO0FBQUE7QUFBQTtBQUVBLFVBQUksbUJBQW1CO0FBRXZCLHVCQUFpQixTQUFTO0FBQUE7QUFBQTs7O0FDSjFCO0FBQUE7QUFBQSw0QkFBQUMsU0FBQTtBQUFBLE1BQUFBLFFBQU8sVUFBVSxPQUFPLGdCQUFnQixlQUFlLE9BQU87QUFBQSxNQUFhO0FBQUE7QUFBQTs7O0FDQTNFO0FBQUE7QUFBQSxxQkFBQUMsU0FBQTtBQUFBLFVBQUksV0FBVztBQUVmLE1BQUFBLFFBQU8sVUFBVSxTQUFVLFFBQVEsS0FBSyxTQUFTO0FBQy9DLGlCQUFTLE9BQU87QUFBSyxtQkFBUyxRQUFRLEtBQUssSUFBSSxHQUFHLEdBQUcsT0FBTztBQUM1RCxlQUFPO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ0xBO0FBQUE7QUFBQSxvQkFBQUMsU0FBQTtBQUFBLE1BQUFBLFFBQU8sVUFBVSxTQUFVLElBQUksYUFBYSxNQUFNO0FBQ2hELFlBQUksRUFBRSxjQUFjLGNBQWM7QUFDaEMsZ0JBQU0sVUFBVSxnQkFBZ0IsT0FBTyxPQUFPLE1BQU0sTUFBTSxZQUFZO0FBQUEsUUFDeEU7QUFBRSxlQUFPO0FBQUEsTUFDWDtBQUFBO0FBQUE7OztBQ0pBO0FBQUE7QUFBQSxpQkFBQUMsU0FBQTtBQUFBLFVBQUksWUFBWTtBQUNoQixVQUFJLFdBQVc7QUFJZixNQUFBQSxRQUFPLFVBQVUsU0FBVSxJQUFJO0FBQzdCLFlBQUksT0FBTztBQUFXLGlCQUFPO0FBQzdCLFlBQUksU0FBUyxVQUFVLEVBQUU7QUFDekIsWUFBSSxTQUFTLFNBQVMsTUFBTTtBQUM1QixZQUFJLFdBQVc7QUFBUSxnQkFBTSxXQUFXLHVCQUF1QjtBQUMvRCxlQUFPO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ1hBO0FBQUE7QUFBQSxnQkFBQUMsU0FBQTtBQUVBLFVBQUksV0FBVyxJQUFJO0FBQ25CLFVBQUksTUFBTSxLQUFLO0FBQ2YsVUFBSSxNQUFNLEtBQUs7QUFDZixVQUFJLFFBQVEsS0FBSztBQUNqQixVQUFJLE1BQU0sS0FBSztBQUNmLFVBQUksTUFBTSxLQUFLO0FBRWYsVUFBSSxPQUFPLFNBQVUsUUFBUSxnQkFBZ0IsT0FBTztBQUNsRCxZQUFJLFNBQVMsSUFBSSxNQUFNLEtBQUs7QUFDNUIsWUFBSSxpQkFBaUIsUUFBUSxJQUFJLGlCQUFpQjtBQUNsRCxZQUFJLFFBQVEsS0FBSyxrQkFBa0I7QUFDbkMsWUFBSSxRQUFRLFFBQVE7QUFDcEIsWUFBSSxLQUFLLG1CQUFtQixLQUFLLElBQUksR0FBRyxHQUFHLElBQUksSUFBSSxHQUFHLEdBQUcsSUFBSTtBQUM3RCxZQUFJLE9BQU8sU0FBUyxLQUFLLFdBQVcsS0FBSyxJQUFJLFNBQVMsSUFBSSxJQUFJO0FBQzlELFlBQUksUUFBUTtBQUNaLFlBQUksVUFBVSxVQUFVO0FBQ3hCLGlCQUFTLElBQUksTUFBTTtBQUVuQixZQUFJLFVBQVUsVUFBVSxXQUFXLFVBQVU7QUFFM0MscUJBQVcsVUFBVSxTQUFTLElBQUk7QUFDbEMscUJBQVc7QUFBQSxRQUNiLE9BQU87QUFDTCxxQkFBVyxNQUFNLElBQUksTUFBTSxJQUFJLEdBQUc7QUFDbEMsY0FBSSxVQUFVLElBQUksSUFBSSxHQUFHLENBQUMsUUFBUSxLQUFLLEdBQUc7QUFDeEM7QUFDQSxpQkFBSztBQUFBLFVBQ1A7QUFDQSxjQUFJLFdBQVcsU0FBUyxHQUFHO0FBQ3pCLHNCQUFVLEtBQUs7QUFBQSxVQUNqQixPQUFPO0FBQ0wsc0JBQVUsS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLO0FBQUEsVUFDakM7QUFDQSxjQUFJLFNBQVMsS0FBSyxHQUFHO0FBQ25CO0FBQ0EsaUJBQUs7QUFBQSxVQUNQO0FBQ0EsY0FBSSxXQUFXLFNBQVMsTUFBTTtBQUM1Qix1QkFBVztBQUNYLHVCQUFXO0FBQUEsVUFDYixXQUFXLFdBQVcsU0FBUyxHQUFHO0FBQ2hDLHdCQUFZLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxjQUFjO0FBQ25ELHVCQUFXLFdBQVc7QUFBQSxVQUN4QixPQUFPO0FBQ0wsdUJBQVcsU0FBUyxJQUFJLEdBQUcsUUFBUSxDQUFDLElBQUksSUFBSSxHQUFHLGNBQWM7QUFDN0QsdUJBQVc7QUFBQSxVQUNiO0FBQUEsUUFDRjtBQUNBLGVBQU8sa0JBQWtCLEdBQUcsT0FBTyxPQUFPLElBQUksV0FBVyxLQUFLO0FBQUEsUUFBWSxLQUFLLGtCQUFrQjtBQUFFO0FBQ25HLG1CQUFXLFlBQVksaUJBQWlCO0FBQ3hDLDBCQUFrQjtBQUNsQixlQUFPLGlCQUFpQixHQUFHLE9BQU8sT0FBTyxJQUFJLFdBQVcsS0FBSztBQUFBLFFBQVksS0FBSyxrQkFBa0I7QUFBRTtBQUNsRyxlQUFPLEVBQUUsS0FBSyxLQUFLLE9BQU87QUFDMUIsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsU0FBVSxRQUFRLGdCQUFnQjtBQUM3QyxZQUFJLFFBQVEsT0FBTztBQUNuQixZQUFJLGlCQUFpQixRQUFRLElBQUksaUJBQWlCO0FBQ2xELFlBQUksUUFBUSxLQUFLLGtCQUFrQjtBQUNuQyxZQUFJLFFBQVEsUUFBUTtBQUNwQixZQUFJLFFBQVEsaUJBQWlCO0FBQzdCLFlBQUksUUFBUSxRQUFRO0FBQ3BCLFlBQUksT0FBTyxPQUFPLE9BQU87QUFDekIsWUFBSSxXQUFXLE9BQU87QUFDdEIsWUFBSTtBQUNKLGlCQUFTO0FBQ1QsZUFBTyxRQUFRLEdBQUcsV0FBVyxXQUFXLE1BQU0sT0FBTyxLQUFLLEdBQUcsU0FBUztBQUFBLFFBQVM7QUFBRTtBQUNqRixtQkFBVyxZQUFZLEtBQUssQ0FBQyxTQUFTO0FBQ3RDLHFCQUFhLENBQUM7QUFDZCxpQkFBUztBQUNULGVBQU8sUUFBUSxHQUFHLFdBQVcsV0FBVyxNQUFNLE9BQU8sS0FBSyxHQUFHLFNBQVM7QUFBQSxRQUFTO0FBQUU7QUFDakYsWUFBSSxhQUFhLEdBQUc7QUFDbEIscUJBQVcsSUFBSTtBQUFBLFFBQ2pCLFdBQVcsYUFBYSxNQUFNO0FBQzVCLGlCQUFPLFdBQVcsTUFBTSxPQUFPLENBQUMsV0FBVztBQUFBLFFBQzdDLE9BQU87QUFDTCxxQkFBVyxXQUFXLElBQUksR0FBRyxjQUFjO0FBQzNDLHFCQUFXLFdBQVc7QUFBQSxRQUN4QjtBQUFFLGdCQUFRLE9BQU8sS0FBSyxLQUFLLFdBQVcsSUFBSSxHQUFHLFdBQVcsY0FBYztBQUFBLE1BQ3hFO0FBRUEsTUFBQUEsUUFBTyxVQUFVO0FBQUEsUUFDZjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUE7QUFBQTs7O0FDdkZBO0FBQUE7QUFBQSxpQ0FBQUMsU0FBQTtBQUFBLFVBQUksUUFBUTtBQUVaLE1BQUFBLFFBQU8sVUFBVSxDQUFDLE1BQU0sV0FBWTtBQUNsQyxpQkFBUyxJQUFJO0FBQUEsUUFBYztBQUMzQixVQUFFLFVBQVUsY0FBYztBQUMxQixlQUFPLE9BQU8sZUFBZSxJQUFJLEVBQUUsQ0FBQyxNQUFNLEVBQUU7QUFBQSxNQUM5QyxDQUFDO0FBQUE7QUFBQTs7O0FDTkQ7QUFBQTtBQUFBLGdDQUFBQyxTQUFBO0FBQUEsVUFBSSxNQUFNO0FBQ1YsVUFBSSxXQUFXO0FBQ2YsVUFBSSxZQUFZO0FBQ2hCLFVBQUksMkJBQTJCO0FBRS9CLFVBQUksV0FBVyxVQUFVLFVBQVU7QUFDbkMsVUFBSSxrQkFBa0IsT0FBTztBQUk3QixNQUFBQSxRQUFPLFVBQVUsMkJBQTJCLE9BQU8saUJBQWlCLFNBQVUsR0FBRztBQUMvRSxZQUFJLFNBQVMsQ0FBQztBQUNkLFlBQUksSUFBSSxHQUFHLFFBQVE7QUFBRyxpQkFBTyxFQUFFLFFBQVE7QUFDdkMsWUFBSSxPQUFPLEVBQUUsZUFBZSxjQUFjLGFBQWEsRUFBRSxhQUFhO0FBQ3BFLGlCQUFPLEVBQUUsWUFBWTtBQUFBLFFBQ3ZCO0FBQUUsZUFBTyxhQUFhLFNBQVMsa0JBQWtCO0FBQUEsTUFDbkQ7QUFBQTtBQUFBOzs7QUNoQkE7QUFBQTtBQUFBLDZCQUFBQyxTQUFBO0FBQUEsVUFBSUMsWUFBVztBQUVmLE1BQUFELFFBQU8sVUFBVSxTQUFVLElBQUk7QUFDN0IsWUFBSSxDQUFDQyxVQUFTLEVBQUUsS0FBSyxPQUFPLE1BQU07QUFDaEMsZ0JBQU0sVUFBVSxlQUFlLE9BQU8sRUFBRSxJQUFJLGlCQUFpQjtBQUFBLFFBQy9EO0FBQUUsZUFBTztBQUFBLE1BQ1g7QUFBQTtBQUFBOzs7QUNOQTtBQUFBO0FBQUEsZ0NBQUFDLFNBQUE7QUFBQSxVQUFJLFdBQVc7QUFDZixVQUFJLHFCQUFxQjtBQU16QixNQUFBQSxRQUFPLFVBQVUsT0FBTyxtQkFBbUIsZUFBZSxDQUFDLElBQUksV0FBWTtBQUN6RSxZQUFJLGlCQUFpQjtBQUNyQixZQUFJLE9BQU8sQ0FBQztBQUNaLFlBQUk7QUFDSixZQUFJO0FBQ0YsbUJBQVMsT0FBTyx5QkFBeUIsT0FBTyxXQUFXLFdBQVc7QUFBQSxVQUFFO0FBQ3hFLGlCQUFPLEtBQUssTUFBTSxDQUFDLENBQUM7QUFDcEIsMkJBQWlCLGdCQUFnQjtBQUFBLFFBQ25DLFNBQVMsT0FBTztBQUFBLFFBQWM7QUFDOUIsZUFBTyxTQUFTLGVBQWUsR0FBRyxPQUFPO0FBQ3ZDLG1CQUFTLENBQUM7QUFDViw2QkFBbUIsS0FBSztBQUN4QixjQUFJO0FBQWdCLG1CQUFPLEtBQUssR0FBRyxLQUFLO0FBQUE7QUFDbkMsY0FBRSxZQUFZO0FBQ25CLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0YsRUFBRSxJQUFJO0FBQUE7QUFBQTs7O0FDdkJOO0FBQUE7QUFBQSxtQkFBQUMsU0FBQTtBQUFBO0FBQ0EsVUFBSSxXQUFXO0FBQ2YsVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxXQUFXO0FBSWYsTUFBQUEsUUFBTyxVQUFVLFNBQVMsS0FBSyxPQUF3QztBQUNyRSxZQUFJLElBQUksU0FBUyxJQUFJO0FBQ3JCLFlBQUksU0FBUyxTQUFTLEVBQUUsTUFBTTtBQUM5QixZQUFJLGtCQUFrQixVQUFVO0FBQ2hDLFlBQUksUUFBUSxnQkFBZ0Isa0JBQWtCLElBQUksVUFBVSxDQUFDLElBQUk7QUFBQSxRQUFXLE1BQU07QUFDbEYsWUFBSSxNQUFNLGtCQUFrQixJQUFJLFVBQVUsQ0FBQyxJQUFJO0FBQy9DLFlBQUksU0FBUyxRQUFRLFNBQVksU0FBUyxnQkFBZ0IsS0FBSyxNQUFNO0FBQ3JFLGVBQU8sU0FBUztBQUFPLFlBQUUsT0FBTyxJQUFJO0FBQ3BDLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDaEJBO0FBQUE7QUFBQSwwQkFBQUMsU0FBQTtBQUFBLFVBQUksaUJBQWlCLGlDQUErQztBQUNwRSxVQUFJLE1BQU07QUFDVixVQUFJLGtCQUFrQjtBQUV0QixVQUFJLGdCQUFnQixnQkFBZ0IsYUFBYTtBQUVqRCxNQUFBQSxRQUFPLFVBQVUsU0FBVSxJQUFJLEtBQUssUUFBUTtBQUMxQyxZQUFJLE1BQU0sQ0FBQyxJQUFJLEtBQUssU0FBUyxLQUFLLEdBQUcsV0FBVyxhQUFhLEdBQUc7QUFDOUQseUJBQWUsSUFBSSxlQUFlLEVBQUUsY0FBYyxNQUFNLE9BQU8sSUFBSSxDQUFDO0FBQUEsUUFDdEU7QUFBQSxNQUNGO0FBQUE7QUFBQTs7O0FDVkE7QUFBQTtBQUFBLHFCQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJQyxVQUFTO0FBQ2IsVUFBSSxjQUFjO0FBQ2xCLFVBQUksc0JBQXNCO0FBQzFCLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksY0FBYztBQUNsQixVQUFJLFFBQVE7QUFDWixVQUFJLGFBQWE7QUFDakIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksV0FBVztBQUNmLFVBQUksVUFBVTtBQUNkLFVBQUksVUFBVTtBQUNkLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksc0JBQXNCLHdDQUFzRDtBQUNoRixVQUFJLGlCQUFpQixpQ0FBK0M7QUFDcEUsVUFBSSxZQUFZO0FBQ2hCLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksc0JBQXNCO0FBRTFCLFVBQUksbUJBQW1CLG9CQUFvQjtBQUMzQyxVQUFJLG1CQUFtQixvQkFBb0I7QUFDM0MsVUFBSSxlQUFlO0FBQ25CLFVBQUksWUFBWTtBQUNoQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxlQUFlO0FBQ25CLFVBQUksY0FBYztBQUNsQixVQUFJLG9CQUFvQkEsUUFBTyxZQUFZO0FBQzNDLFVBQUksZUFBZTtBQUNuQixVQUFJLFlBQVlBLFFBQU8sU0FBUztBQUNoQyxVQUFJLHFCQUFxQixhQUFhLFVBQVUsU0FBUztBQUN6RCxVQUFJLGtCQUFrQixPQUFPO0FBQzdCLFVBQUlDLGNBQWFELFFBQU87QUFFeEIsVUFBSSxjQUFjLFFBQVE7QUFDMUIsVUFBSSxnQkFBZ0IsUUFBUTtBQUU1QixVQUFJLFdBQVcsU0FBVSxRQUFRO0FBQy9CLGVBQU8sQ0FBQyxTQUFTLEdBQUk7QUFBQSxNQUN2QjtBQUVBLFVBQUksWUFBWSxTQUFVLFFBQVE7QUFDaEMsZUFBTyxDQUFDLFNBQVMsS0FBTSxVQUFVLElBQUksR0FBSTtBQUFBLE1BQzNDO0FBRUEsVUFBSSxZQUFZLFNBQVUsUUFBUTtBQUNoQyxlQUFPLENBQUMsU0FBUyxLQUFNLFVBQVUsSUFBSSxLQUFNLFVBQVUsS0FBSyxLQUFNLFVBQVU7QUFBQSxRQUFLLEdBQUk7QUFBQSxNQUNyRjtBQUVBLFVBQUksY0FBYyxTQUFVLFFBQVE7QUFDbEMsZUFBTyxPQUFPLENBQUMsS0FBSyxLQUFLLE9BQU8sQ0FBQyxLQUFLLEtBQUssT0FBTyxDQUFDLEtBQUssSUFBSSxPQUFPLENBQUM7QUFBQSxNQUN0RTtBQUVBLFVBQUksY0FBYyxTQUFVLFFBQVE7QUFDbEMsZUFBTyxZQUFZLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDbEM7QUFFQSxVQUFJLGNBQWMsU0FBVSxRQUFRO0FBQ2xDLGVBQU8sWUFBWSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ2xDO0FBRUEsVUFBSSxZQUFZLFNBQVUsYUFBYUUsTUFBSztBQUMxQyx1QkFBZSxZQUFZLFNBQVMsR0FBR0EsTUFBSyxFQUFFLEtBQUssV0FBWTtBQUFFLGlCQUFPLGlCQUFpQixJQUFJLEVBQUVBLElBQUc7QUFBQSxRQUFHLEVBQUUsQ0FBQztBQUFBLE1BQzFHO0FBRUEsVUFBSSxNQUFNLFNBQVUsTUFBTSxPQUFPLE9BQU8sZ0JBQWdCO0FBQ3RELFlBQUksV0FBVyxRQUFRLEtBQUs7QUFDNUIsWUFBSSxRQUFRLGlCQUFpQixJQUFJO0FBQ2pDLFlBQUksV0FBVyxRQUFRLE1BQU07QUFBWSxnQkFBTUQsWUFBVyxXQUFXO0FBQ3JFLFlBQUksUUFBUSxpQkFBaUIsTUFBTSxNQUFNLEVBQUU7QUFDM0MsWUFBSSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLE9BQU8sTUFBTSxNQUFNLE9BQU8sUUFBUSxLQUFLO0FBQzNDLGVBQU8saUJBQWlCLE9BQU8sS0FBSyxRQUFRO0FBQUEsTUFDOUM7QUFFQSxVQUFJLE1BQU0sU0FBVSxNQUFNLE9BQU8sT0FBTyxZQUFZLE9BQU8sZ0JBQWdCO0FBQ3pFLFlBQUksV0FBVyxRQUFRLEtBQUs7QUFDNUIsWUFBSSxRQUFRLGlCQUFpQixJQUFJO0FBQ2pDLFlBQUksV0FBVyxRQUFRLE1BQU07QUFBWSxnQkFBTUEsWUFBVyxXQUFXO0FBQ3JFLFlBQUksUUFBUSxpQkFBaUIsTUFBTSxNQUFNLEVBQUU7QUFDM0MsWUFBSSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLE9BQU8sV0FBVyxDQUFDLEtBQUs7QUFDNUIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTztBQUFLLGdCQUFNLFFBQVEsQ0FBQyxJQUFJLEtBQUssaUJBQWlCLElBQUksUUFBUSxJQUFJLENBQUM7QUFBQSxNQUM1RjtBQUVBLFVBQUksQ0FBQyxxQkFBcUI7QUFDeEIsdUJBQWUsU0FBU0UsYUFBWSxRQUFRO0FBQzFDLHFCQUFXLE1BQU0sY0FBYyxZQUFZO0FBQzNDLGNBQUksYUFBYSxRQUFRLE1BQU07QUFDL0IsMkJBQWlCLE1BQU07QUFBQSxZQUNyQixPQUFPLFVBQVUsS0FBSyxJQUFJLE1BQU0sVUFBVSxHQUFHLENBQUM7QUFBQSxZQUM5QztBQUFBLFVBQ0YsQ0FBQztBQUNELGNBQUksQ0FBQztBQUFhLGlCQUFLLGFBQWE7QUFBQSxRQUN0QztBQUVBLG9CQUFZLFNBQVNDLFVBQVMsUUFBUSxZQUFZLFlBQVk7QUFDNUQscUJBQVcsTUFBTSxXQUFXLFNBQVM7QUFDckMscUJBQVcsUUFBUSxjQUFjLFNBQVM7QUFDMUMsY0FBSSxlQUFlLGlCQUFpQixNQUFNLEVBQUU7QUFDNUMsY0FBSSxTQUFTLFVBQVUsVUFBVTtBQUNqQyxjQUFJLFNBQVMsS0FBSyxTQUFTO0FBQWMsa0JBQU1ILFlBQVcsY0FBYztBQUN4RSx1QkFBYSxlQUFlLFNBQVksZUFBZSxTQUFTO0FBQUEsVUFBUyxVQUFVO0FBQ25GLGNBQUksU0FBUyxhQUFhO0FBQWMsa0JBQU1BLFlBQVcsWUFBWTtBQUNyRSwyQkFBaUIsTUFBTTtBQUFBLFlBQ3JCO0FBQUEsWUFDQTtBQUFBLFlBQ0EsWUFBWTtBQUFBLFVBQ2QsQ0FBQztBQUNELGNBQUksQ0FBQyxhQUFhO0FBQ2hCLGlCQUFLLFNBQVM7QUFDZCxpQkFBSyxhQUFhO0FBQ2xCLGlCQUFLLGFBQWE7QUFBQSxVQUNwQjtBQUFBLFFBQ0Y7QUFFQSxZQUFJLGFBQWE7QUFDZixvQkFBVSxjQUFjLFlBQVk7QUFDcEMsb0JBQVUsV0FBVyxRQUFRO0FBQzdCLG9CQUFVLFdBQVcsWUFBWTtBQUNqQyxvQkFBVSxXQUFXLFlBQVk7QUFBQSxRQUNuQztBQUVBLG9CQUFZLFVBQVUsU0FBUyxHQUFHO0FBQUEsVUFDaEMsU0FBUyxTQUFTLFFBQVEsWUFBWTtBQUNwQyxtQkFBTyxJQUFJLE1BQU0sR0FBRyxVQUFVLEVBQUUsQ0FBQyxLQUFLLE1BQU07QUFBQSxVQUM5QztBQUFBLFVBQ0EsVUFBVSxTQUFTLFNBQVMsWUFBWTtBQUN0QyxtQkFBTyxJQUFJLE1BQU0sR0FBRyxVQUFVLEVBQUUsQ0FBQztBQUFBLFVBQ25DO0FBQUEsVUFDQSxVQUFVLFNBQVMsU0FBUyxZQUFpQztBQUMzRCxnQkFBSSxRQUFRLElBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxTQUFTLElBQUksVUFBVSxDQUFDO0FBQUEsWUFBSSxNQUFTO0FBQ3BGLG9CQUFRLE1BQU0sQ0FBQyxLQUFLLElBQUksTUFBTSxDQUFDLE1BQU0sTUFBTTtBQUFBLFVBQzdDO0FBQUEsVUFDQSxXQUFXLFNBQVMsVUFBVSxZQUFpQztBQUM3RCxnQkFBSSxRQUFRLElBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxTQUFTLElBQUksVUFBVSxDQUFDO0FBQUEsWUFBSSxNQUFTO0FBQ3BGLG1CQUFPLE1BQU0sQ0FBQyxLQUFLLElBQUksTUFBTSxDQUFDO0FBQUEsVUFDaEM7QUFBQSxVQUNBLFVBQVUsU0FBUyxTQUFTLFlBQWlDO0FBQzNELG1CQUFPLFlBQVksSUFBSSxNQUFNLEdBQUcsWUFBWSxVQUFVLFNBQVMsSUFBSSxVQUFVLENBQUM7QUFBQSxZQUFJLE1BQVMsQ0FBQztBQUFBLFVBQzlGO0FBQUEsVUFDQSxXQUFXLFNBQVMsVUFBVSxZQUFpQztBQUM3RCxtQkFBTyxZQUFZLElBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxTQUFTLElBQUksVUFBVSxDQUFDO0FBQUEsWUFBSSxNQUFTLENBQUMsTUFBTTtBQUFBLFVBQ3BHO0FBQUEsVUFDQSxZQUFZLFNBQVMsV0FBVyxZQUFpQztBQUMvRCxtQkFBTyxjQUFjLElBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxTQUFTO0FBQUEsWUFBSSxVQUFVLENBQUMsSUFBSSxNQUFTLEdBQUcsRUFBRTtBQUFBLFVBQ3BHO0FBQUEsVUFDQSxZQUFZLFNBQVMsV0FBVyxZQUFpQztBQUMvRCxtQkFBTyxjQUFjLElBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxTQUFTO0FBQUEsWUFBSSxVQUFVLENBQUMsSUFBSSxNQUFTLEdBQUcsRUFBRTtBQUFBLFVBQ3BHO0FBQUEsVUFDQSxTQUFTLFNBQVMsUUFBUSxZQUFZLE9BQU87QUFDM0MsZ0JBQUksTUFBTSxHQUFHLFlBQVksVUFBVSxLQUFLO0FBQUEsVUFDMUM7QUFBQSxVQUNBLFVBQVUsU0FBUyxTQUFTLFlBQVksT0FBTztBQUM3QyxnQkFBSSxNQUFNLEdBQUcsWUFBWSxVQUFVLEtBQUs7QUFBQSxVQUMxQztBQUFBLFVBQ0EsVUFBVSxTQUFTLFNBQVMsWUFBWSxPQUE0QjtBQUNsRSxnQkFBSSxNQUFNLEdBQUcsWUFBWSxXQUFXLE9BQU8sVUFBVSxTQUFTLElBQUksVUFBVSxDQUFDO0FBQUEsWUFBSSxNQUFTO0FBQUEsVUFDNUY7QUFBQSxVQUNBLFdBQVcsU0FBUyxVQUFVLFlBQVksT0FBNEI7QUFDcEUsZ0JBQUksTUFBTSxHQUFHLFlBQVksV0FBVyxPQUFPLFVBQVUsU0FBUyxJQUFJLFVBQVUsQ0FBQztBQUFBLFlBQUksTUFBUztBQUFBLFVBQzVGO0FBQUEsVUFDQSxVQUFVLFNBQVMsU0FBUyxZQUFZLE9BQTRCO0FBQ2xFLGdCQUFJLE1BQU0sR0FBRyxZQUFZLFdBQVcsT0FBTyxVQUFVLFNBQVMsSUFBSSxVQUFVLENBQUM7QUFBQSxZQUFJLE1BQVM7QUFBQSxVQUM1RjtBQUFBLFVBQ0EsV0FBVyxTQUFTLFVBQVUsWUFBWSxPQUE0QjtBQUNwRSxnQkFBSSxNQUFNLEdBQUcsWUFBWSxXQUFXLE9BQU8sVUFBVSxTQUFTLElBQUksVUFBVSxDQUFDO0FBQUEsWUFBSSxNQUFTO0FBQUEsVUFDNUY7QUFBQSxVQUNBLFlBQVksU0FBUyxXQUFXLFlBQVksT0FBNEI7QUFDdEUsZ0JBQUksTUFBTSxHQUFHLFlBQVksYUFBYSxPQUFPLFVBQVUsU0FBUyxJQUFJLFVBQVUsQ0FBQztBQUFBLFlBQUksTUFBUztBQUFBLFVBQzlGO0FBQUEsVUFDQSxZQUFZLFNBQVMsV0FBVyxZQUFZLE9BQTRCO0FBQ3RFLGdCQUFJLE1BQU0sR0FBRyxZQUFZLGFBQWEsT0FBTyxVQUFVLFNBQVMsSUFBSSxVQUFVLENBQUM7QUFBQSxZQUFJLE1BQVM7QUFBQSxVQUM5RjtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0gsT0FBTztBQUNMLFlBQUksQ0FBQyxNQUFNLFdBQVk7QUFDckIsNEJBQWtCLENBQUM7QUFBQSxRQUNyQixDQUFDLEtBQUssQ0FBQyxNQUFNLFdBQVk7QUFDdkIsY0FBSSxrQkFBa0IsRUFBRTtBQUFBLFFBQzFCLENBQUMsS0FBSyxNQUFNLFdBQVk7QUFDdEIsY0FBSSxrQkFBa0I7QUFDdEIsY0FBSSxrQkFBa0IsR0FBRztBQUN6QixjQUFJLGtCQUFrQixHQUFHO0FBQ3pCLGlCQUFPLGtCQUFrQixRQUFRO0FBQUEsUUFDbkMsQ0FBQyxHQUFHO0FBQ0YseUJBQWUsU0FBU0UsYUFBWSxRQUFRO0FBQzFDLHVCQUFXLE1BQU0sWUFBWTtBQUM3QixtQkFBTyxJQUFJLGtCQUFrQixRQUFRLE1BQU0sQ0FBQztBQUFBLFVBQzlDO0FBQ0ksaUNBQXVCLGFBQWEsU0FBUyxJQUFJLGtCQUFrQixTQUFTO0FBQ2hGLGVBQVMsT0FBTyxvQkFBb0IsaUJBQWlCLEdBQUcsSUFBSSxHQUFRLEtBQUs7QUFBQSxVQUFTLEtBQUk7QUFDcEYsZ0JBQUksR0FBRyxNQUFNLEtBQUssR0FBRyxNQUFNLGVBQWU7QUFDeEMsMENBQTRCLGNBQWMsS0FBSyxrQkFBa0IsR0FBRyxDQUFDO0FBQUEsWUFDdkU7QUFBQSxVQUNGO0FBQ0EsK0JBQXFCLGNBQWM7QUFBQSxRQUNyQztBQUdBLFlBQUksa0JBQWtCLGVBQWUsa0JBQWtCLE1BQU0saUJBQWlCO0FBQzVFLHlCQUFlLG9CQUFvQixlQUFlO0FBQUEsUUFDcEQ7QUFHSSxtQkFBVyxJQUFJLFVBQVUsSUFBSSxhQUFhLENBQUMsQ0FBQztBQUM1Qyx3QkFBZ0IsbUJBQW1CO0FBQ3ZDLGlCQUFTLFFBQVEsR0FBRyxVQUFVO0FBQzlCLGlCQUFTLFFBQVEsR0FBRyxVQUFVO0FBQzlCLFlBQUksU0FBUyxRQUFRLENBQUMsS0FBSyxDQUFDLFNBQVMsUUFBUSxDQUFDO0FBQUcsc0JBQVksb0JBQW9CO0FBQUEsWUFDL0UsU0FBUyxTQUFTLFFBQVEsWUFBWSxPQUFPO0FBQzNDLDRCQUFjLEtBQUssTUFBTSxZQUFZLFNBQVMsTUFBTSxFQUFFO0FBQUEsWUFDeEQ7QUFBQSxZQUNBLFVBQVUsU0FBUyxTQUFTLFlBQVksT0FBTztBQUM3Qyw0QkFBYyxLQUFLLE1BQU0sWUFBWSxTQUFTLE1BQU0sRUFBRTtBQUFBLFlBQ3hEO0FBQUEsVUFDRixHQUFHLEVBQUUsUUFBUSxLQUFLLENBQUM7QUFBQSxNQUNyQjtBQTNCUTtBQUNLO0FBQStDO0FBQU87QUFjN0Q7QUFDQTtBQWFOLHFCQUFlLGNBQWMsWUFBWTtBQUN6QyxxQkFBZSxXQUFXLFNBQVM7QUFFbkMsTUFBQUosUUFBTyxVQUFVO0FBQUEsUUFDZixhQUFhO0FBQUEsUUFDYixVQUFVO0FBQUEsTUFDWjtBQUFBO0FBQUE7OztBQ2pPQTtBQUFBO0FBQUEsb0JBQUFNLFNBQUE7QUFBQTtBQUNBLFVBQUksYUFBYTtBQUNqQixVQUFJLHVCQUF1QjtBQUMzQixVQUFJLGtCQUFrQjtBQUN0QixVQUFJLGNBQWM7QUFFbEIsVUFBSSxVQUFVLGdCQUFnQixTQUFTO0FBRXZDLE1BQUFBLFFBQU8sVUFBVSxTQUFVLGtCQUFrQjtBQUMzQyxZQUFJLGNBQWMsV0FBVyxnQkFBZ0I7QUFDN0MsWUFBSSxpQkFBaUIscUJBQXFCO0FBRTFDLFlBQUksZUFBZSxlQUFlLENBQUMsWUFBWSxPQUFPLEdBQUc7QUFDdkQseUJBQWUsYUFBYSxTQUFTO0FBQUEsWUFDbkMsY0FBYztBQUFBLFlBQ2QsS0FBSyxXQUFZO0FBQUUscUJBQU87QUFBQSxZQUFNO0FBQUEsVUFDbEMsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBQUE7QUFBQTs7O0FDbEJBO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSUMsVUFBUztBQUNiLFVBQUksb0JBQW9CO0FBQ3hCLFVBQUksYUFBYTtBQUVqQixVQUFJLGVBQWU7QUFDbkIsVUFBSUMsZUFBYyxrQkFBa0IsWUFBWTtBQUNoRCxVQUFJLG9CQUFvQkQsUUFBTyxZQUFZO0FBSTNDLFFBQUUsRUFBRSxRQUFRLE1BQU0sUUFBUSxzQkFBc0JDLGFBQVksR0FBRztBQUFBLFFBQzdELGFBQWFBO0FBQUEsTUFDZixDQUFDO0FBRUQsaUJBQVcsWUFBWTtBQUFBO0FBQUE7OztBQ2hCdkI7QUFBQTtBQUFBLDRCQUFBQyxTQUFBO0FBQUEsVUFBSSxXQUFXO0FBQ2YsVUFBSSxZQUFZO0FBQ2hCLFVBQUksa0JBQWtCO0FBRXRCLFVBQUksVUFBVSxnQkFBZ0IsU0FBUztBQUl2QyxNQUFBQSxRQUFPLFVBQVUsU0FBVSxHQUFHLG9CQUFvQjtBQUNoRCxZQUFJLElBQUksU0FBUyxDQUFDLEVBQUU7QUFDcEIsWUFBSTtBQUNKLGVBQU8sTUFBTSxXQUFjLElBQUksU0FBUyxDQUFDLEVBQUUsT0FBTyxNQUFNLFNBQVk7QUFBQSxRQUFxQixVQUFVLENBQUM7QUFBQSxNQUN0RztBQUFBO0FBQUE7OztBQ1pBO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSSxRQUFRO0FBQ1osVUFBSSxvQkFBb0I7QUFDeEIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxxQkFBcUI7QUFFekIsVUFBSUMsZUFBYyxrQkFBa0I7QUFDcEMsVUFBSUMsWUFBVyxrQkFBa0I7QUFDakMsVUFBSSx5QkFBeUJELGFBQVksVUFBVTtBQUVuRCxVQUFJLGtCQUFrQixNQUFNLFdBQVk7QUFDdEMsZUFBTyxDQUFDLElBQUlBLGFBQVksQ0FBQyxFQUFFLE1BQU0sR0FBRyxNQUFTLEVBQUU7QUFBQSxNQUNqRCxDQUFDO0FBSUQsUUFBRSxFQUFFLFFBQVEsZUFBZSxPQUFPLE1BQU0sUUFBUSxNQUFNLFFBQVEsZ0JBQWdCO0FBQUEsTUFBRztBQUFBLFFBQy9FLE9BQU8sU0FBUyxNQUFNLE9BQU8sS0FBSztBQUNoQyxjQUFJLDJCQUEyQixVQUFhLFFBQVEsUUFBVztBQUM3RCxtQkFBTyx1QkFBdUIsS0FBSyxTQUFTLElBQUksR0FBRyxLQUFLO0FBQUEsVUFDMUQ7QUFDQSxjQUFJLFNBQVMsU0FBUyxJQUFJLEVBQUU7QUFDNUIsY0FBSSxRQUFRLGdCQUFnQixPQUFPLE1BQU07QUFDekMsY0FBSSxNQUFNLGdCQUFnQixRQUFRLFNBQVksU0FBUyxLQUFLLE1BQU07QUFDbEUsY0FBSSxTQUFTLEtBQUssbUJBQW1CLE1BQU1BLFlBQVcsR0FBRyxTQUFTO0FBQUEsVUFBTSxLQUFLLENBQUM7QUFDOUUsY0FBSSxhQUFhLElBQUlDLFVBQVMsSUFBSTtBQUNsQyxjQUFJLGFBQWEsSUFBSUEsVUFBUyxNQUFNO0FBQ3BDLGNBQUksUUFBUTtBQUNaLGlCQUFPLFFBQVEsS0FBSztBQUNsQix1QkFBVyxTQUFTLFNBQVMsV0FBVyxTQUFTLE9BQU8sQ0FBQztBQUFBLFVBQzNEO0FBQUUsaUJBQU87QUFBQSxRQUNYO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDbkNEO0FBQUE7QUFBQTtBQUFBLFVBQUksSUFBSTtBQUNSLFVBQUlDLFVBQVM7QUFJYixRQUFFLEVBQUUsUUFBUSxLQUFLLEdBQUc7QUFBQSxRQUNsQixZQUFZQTtBQUFBLE1BQ2QsQ0FBQztBQUFBO0FBQUE7OztBQ1BEO0FBQUE7QUFBQTtBQUFBLFVBQUksSUFBSTtBQUNSLFVBQUksYUFBYTtBQUNqQixVQUFJLFFBQVE7QUFFWixVQUFJLGFBQWEsV0FBVyxRQUFRLFdBQVc7QUFDL0MsVUFBSSxLQUFLO0FBQ1QsVUFBSSxNQUFNO0FBQ1YsVUFBSSxLQUFLO0FBRVQsVUFBSSxNQUFNLFNBQVUsT0FBTyxRQUFRLFFBQVE7QUFDekMsWUFBSSxPQUFPLE9BQU8sT0FBTyxTQUFTLENBQUM7QUFDbkMsWUFBSSxPQUFPLE9BQU8sT0FBTyxTQUFTLENBQUM7QUFDbkMsWUFBSyxJQUFJLEtBQUssS0FBSyxLQUFLLENBQUMsR0FBRyxLQUFLLElBQUksS0FBTyxHQUFHLEtBQUssS0FBSyxLQUFLLENBQUMsSUFBSSxLQUFLLElBQUksR0FBSTtBQUM5RSxpQkFBTyxRQUFRLE1BQU0sV0FBVyxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQUEsUUFDaEQ7QUFBRSxlQUFPO0FBQUEsTUFDWDtBQUVBLFVBQUksU0FBUyxNQUFNLFdBQVk7QUFDN0IsZUFBTyxXQUFXLGNBQWMsTUFBTSxzQkFDakMsV0FBVztBQUFBLE9BQVEsTUFBTTtBQUFBLE1BQ2hDLENBQUM7QUFFRCxVQUFJLFlBQVk7QUFFZCxVQUFFLEVBQUUsUUFBUSxRQUFRLE1BQU0sTUFBTSxRQUFRLE9BQU8sR0FBRztBQUFBO0FBQUEsVUFFaEQsV0FBVyxTQUFTLFVBQVUsSUFBSSxVQUFVLE9BQU87QUFDakQsZ0JBQUksU0FBUyxXQUFXLE1BQU0sTUFBTSxTQUFTO0FBQzdDLG1CQUFPLE9BQU8sVUFBVSxXQUFXLE9BQU8sUUFBUSxJQUFJLEdBQUcsSUFBSTtBQUFBLFVBQy9EO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUFBO0FBQUE7OztBQy9CQTtBQUFBO0FBQUEsa0JBQUFDLFNBQUE7QUFBQSxNQUFBQSxRQUFPLFVBQVUsQ0FBQztBQUFBO0FBQUE7OztBQ0FsQjtBQUFBO0FBQUEsaUNBQUFDLFNBQUE7QUFBQSxVQUFJLGtCQUFrQjtBQUN0QixVQUFJLFlBQVk7QUFFaEIsVUFBSSxXQUFXLGdCQUFnQixVQUFVO0FBQ3pDLFVBQUksaUJBQWlCLE1BQU07QUFHM0IsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSTtBQUM3QixlQUFPLE9BQU8sV0FBYyxVQUFVLFVBQVUsTUFBTSxlQUFlLFFBQVE7QUFBQSxRQUFNO0FBQUEsTUFDckY7QUFBQTtBQUFBOzs7QUNUQTtBQUFBO0FBQUEsOEJBQUFDLFNBQUE7QUFBQSxVQUFJLGtCQUFrQjtBQUV0QixVQUFJLGdCQUFnQixnQkFBZ0IsYUFBYTtBQUNqRCxVQUFJLE9BQU8sQ0FBQztBQUVaLFdBQUssYUFBYSxJQUFJO0FBRXRCLE1BQUFBLFFBQU8sVUFBVSxPQUFPLElBQUksTUFBTTtBQUFBO0FBQUE7OztBQ1BsQztBQUFBO0FBQUEsZ0JBQUFDLFNBQUE7QUFBQSxVQUFJLHdCQUF3QjtBQUM1QixVQUFJLGFBQWE7QUFDakIsVUFBSSxrQkFBa0I7QUFFdEIsVUFBSSxnQkFBZ0IsZ0JBQWdCLGFBQWE7QUFFakQsVUFBSSxvQkFBb0IsV0FBVywyQkFBWTtBQUFFLGVBQU87QUFBQSxNQUFXLEVBQUUsQ0FBQyxLQUFLO0FBRzNFLFVBQUksU0FBUyxTQUFVLElBQUksS0FBSztBQUM5QixZQUFJO0FBQ0YsaUJBQU8sR0FBRyxHQUFHO0FBQUEsUUFDZixTQUFTLE9BQU87QUFBQSxRQUFjO0FBQUEsTUFDaEM7QUFHQSxNQUFBQSxRQUFPLFVBQVUsd0JBQXdCLGFBQWEsU0FBVSxJQUFJO0FBQ2xFLFlBQUksR0FBRyxLQUFLO0FBQ1osZUFBTyxPQUFPLFNBQVksY0FBYyxPQUFPLE9BQU8sU0FFbEQsUUFBUTtBQUFBLFFBQU0sT0FBTyxJQUFJLE9BQU8sRUFBRSxHQUFHLGFBQWEsTUFBTSxXQUFXLE1BRW5FO0FBQUEsUUFBb0IsV0FBVyxDQUFDLEtBRS9CLFNBQVMsV0FBVyxDQUFDLE1BQU0sWUFBWSxPQUFPLEVBQUU7QUFBQSxRQUFVLGFBQWEsY0FBYztBQUFBLE1BQzVGO0FBQUE7QUFBQTs7O0FDekJBO0FBQUE7QUFBQSw0QkFBQUMsU0FBQTtBQUFBLFVBQUksVUFBVTtBQUNkLFVBQUksWUFBWTtBQUNoQixVQUFJLGtCQUFrQjtBQUV0QixVQUFJLFdBQVcsZ0JBQWdCLFVBQVU7QUFFekMsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSTtBQUM3QixZQUFJLE1BQU07QUFBVyxpQkFBTyxHQUFHLFFBQVEsS0FDbEMsR0FBRyxZQUFZLEtBQ2YsVUFBVSxRQUFRLEVBQUUsQ0FBQztBQUFBLE1BQzVCO0FBQUE7QUFBQTs7O0FDVkE7QUFBQTtBQUFBLHlDQUFBQyxTQUFBO0FBQUEsVUFBSSxXQUFXO0FBR2YsTUFBQUEsUUFBTyxVQUFVLFNBQVUsVUFBVSxJQUFJLE9BQU8sU0FBUztBQUN2RCxZQUFJO0FBQ0YsaUJBQU8sVUFBVSxHQUFHLFNBQVMsS0FBSyxFQUFFLENBQUMsR0FBRyxNQUFNLENBQUMsQ0FBQyxJQUFJLEdBQUcsS0FBSztBQUFBLFFBRTlELFNBQVMsT0FBTztBQUNkLGNBQUksZUFBZSxTQUFTLFFBQVE7QUFDcEMsY0FBSSxpQkFBaUI7QUFBVyxxQkFBUyxhQUFhLEtBQUssUUFBUSxDQUFDO0FBQ3BFLGdCQUFNO0FBQUEsUUFDUjtBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUNaQTtBQUFBO0FBQUEsZ0JBQUFDLFNBQUE7QUFBQSxVQUFJLFdBQVc7QUFDZixVQUFJLHdCQUF3QjtBQUM1QixVQUFJLFdBQVc7QUFDZixVQUFJLE9BQU87QUFDWCxVQUFJLG9CQUFvQjtBQUN4QixVQUFJLCtCQUErQjtBQUVuQyxVQUFJLFNBQVMsU0FBVSxTQUFTLFFBQVE7QUFDdEMsYUFBSyxVQUFVO0FBQ2YsYUFBSyxTQUFTO0FBQUEsTUFDaEI7QUFFQSxVQUFJLFVBQVVBLFFBQU8sVUFBVSxTQUFVLFVBQVUsSUFBSUMsT0FBTSxZQUFZLGFBQWE7QUFDcEYsWUFBSSxnQkFBZ0IsS0FBSyxJQUFJQSxPQUFNLGFBQWEsSUFBSSxDQUFDO0FBQ3JELFlBQUksVUFBVSxRQUFRLE9BQU8sUUFBUSxRQUFRLE1BQU07QUFFbkQsWUFBSSxhQUFhO0FBQ2YscUJBQVc7QUFBQSxRQUNiLE9BQU87QUFDTCxtQkFBUyxrQkFBa0IsUUFBUTtBQUNuQyxjQUFJLE9BQU8sVUFBVTtBQUFZLGtCQUFNLFVBQVUsd0JBQXdCO0FBRXpFLGNBQUksc0JBQXNCLE1BQU0sR0FBRztBQUNqQyxpQkFBSyxRQUFRLEdBQUcsU0FBUyxTQUFTLFNBQVMsTUFBTSxHQUFHLFNBQVMsT0FBTyxTQUFTO0FBQzNFLHVCQUFTLGFBQ0wsY0FBYyxTQUFTLE9BQU8sU0FBUyxLQUFLLENBQUMsRUFBRSxDQUFDO0FBQUEsY0FBRyxLQUFLLENBQUMsQ0FBQyxJQUMxRCxjQUFjLFNBQVMsS0FBSyxDQUFDO0FBQ2pDLGtCQUFJLFVBQVUsa0JBQWtCO0FBQVEsdUJBQU87QUFBQSxZQUNqRDtBQUFFLG1CQUFPLElBQUksT0FBTyxLQUFLO0FBQUEsVUFDM0I7QUFDQSxxQkFBVyxPQUFPLEtBQUssUUFBUTtBQUFBLFFBQ2pDO0FBRUEsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sRUFBRSxPQUFPLEtBQUssS0FBSyxRQUFRLEdBQUcsTUFBTTtBQUN6QyxtQkFBUyw2QkFBNkIsVUFBVSxlQUFlLEtBQUs7QUFBQSxVQUFPLFVBQVU7QUFDckYsY0FBSSxPQUFPLFVBQVUsWUFBWSxVQUFVLGtCQUFrQjtBQUFRLG1CQUFPO0FBQUEsUUFDOUU7QUFBRSxlQUFPLElBQUksT0FBTyxLQUFLO0FBQUEsTUFDM0I7QUFFQSxjQUFRLE9BQU8sU0FBVSxRQUFRO0FBQy9CLGVBQU8sSUFBSSxPQUFPLE1BQU0sTUFBTTtBQUFBLE1BQ2hDO0FBQUE7QUFBQTs7O0FDMUNBO0FBQUE7QUFBQSx3QkFBQUMsU0FBQTtBQUFBO0FBQ0EsVUFBSSxjQUFjO0FBQ2xCLFVBQUksdUJBQXVCO0FBQzNCLFVBQUksMkJBQTJCO0FBRS9CLE1BQUFBLFFBQU8sVUFBVSxTQUFVLFFBQVEsS0FBSyxPQUFPO0FBQzdDLFlBQUksY0FBYyxZQUFZLEdBQUc7QUFDakMsWUFBSSxlQUFlO0FBQVEsK0JBQXFCLEVBQUUsUUFBUSxhQUFhLHlCQUF5QjtBQUFBLFVBQUcsS0FBSyxDQUFDO0FBQUE7QUFDcEcsaUJBQU8sV0FBVyxJQUFJO0FBQUEsTUFDN0I7QUFBQTtBQUFBOzs7QUNUQTtBQUFBO0FBQUE7QUFBQSxVQUFJLElBQUk7QUFDUixVQUFJLFVBQVU7QUFDZCxVQUFJLGlCQUFpQjtBQUlyQixRQUFFLEVBQUUsUUFBUSxVQUFVLE1BQU0sS0FBSyxHQUFHO0FBQUEsUUFDbEMsYUFBYSxTQUFTLFlBQVksVUFBVTtBQUMxQyxjQUFJLE1BQU0sQ0FBQztBQUNYLGtCQUFRLFVBQVUsU0FBVSxHQUFHLEdBQUc7QUFDaEMsMkJBQWUsS0FBSyxHQUFHLENBQUM7QUFBQSxVQUMxQixHQUFHLFFBQVcsSUFBSTtBQUNsQixpQkFBTztBQUFBLFFBQ1Q7QUFBQSxNQUNGLENBQUM7QUFBQTtBQUFBOzs7QUNkRDtBQUFBO0FBQUEsdUJBQUFDLFNBQUE7QUFBQTtBQUNBLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksTUFBTTtBQUNWLFVBQUksa0JBQWtCO0FBQ3RCLFVBQUksVUFBVTtBQUVkLFVBQUksV0FBVyxnQkFBZ0IsVUFBVTtBQUN6QyxVQUFJLHlCQUF5QjtBQUU3QixVQUFJLGFBQWEsV0FBWTtBQUFFLGVBQU87QUFBQSxNQUFNO0FBSTVDLFVBQUk7QUFBSixVQUF1QjtBQUF2QixVQUEwRDtBQUUxRCxVQUFJLENBQUMsRUFBRSxNQUFNO0FBQ1gsd0JBQWdCLENBQUMsRUFBRSxLQUFLO0FBRXhCLFlBQUksRUFBRSxVQUFVO0FBQWdCLG1DQUF5QjtBQUFBLGFBQ3BEO0FBQ0gsOENBQW9DLGVBQWUsZUFBZSxhQUFhLENBQUM7QUFDaEYsY0FBSSxzQ0FBc0MsT0FBTztBQUFXLGdDQUFvQjtBQUFBLFFBQ2xGO0FBQUEsTUFDRjtBQUVBLFVBQUkscUJBQXFCO0FBQVcsNEJBQW9CLENBQUM7QUFHekQsVUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLG1CQUFtQixRQUFRLEdBQUc7QUFDakQsb0NBQTRCLG1CQUFtQixVQUFVLFVBQVU7QUFBQSxNQUNyRTtBQUVBLE1BQUFBLFFBQU8sVUFBVTtBQUFBLFFBQ2Y7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBO0FBQUE7OztBQ3BDQTtBQUFBO0FBQUEsb0NBQUFDLFNBQUE7QUFBQTtBQUNBLFVBQUksb0JBQW9CLHlCQUF1QztBQUMvRCxVQUFJLFNBQVM7QUFDYixVQUFJLDJCQUEyQjtBQUMvQixVQUFJLGlCQUFpQjtBQUNyQixVQUFJLFlBQVk7QUFFaEIsVUFBSSxhQUFhLFdBQVk7QUFBRSxlQUFPO0FBQUEsTUFBTTtBQUU1QyxNQUFBQSxRQUFPLFVBQVUsU0FBVSxxQkFBcUIsTUFBTSxNQUFNO0FBQzFELFlBQUksZ0JBQWdCLE9BQU87QUFDM0IsNEJBQW9CLFlBQVksT0FBTyxtQkFBbUIsRUFBRSxNQUFNO0FBQUEsUUFBeUIsR0FBRyxJQUFJLEVBQUUsQ0FBQztBQUNyRyx1QkFBZSxxQkFBcUIsZUFBZSxPQUFPLElBQUk7QUFDOUQsa0JBQVUsYUFBYSxJQUFJO0FBQzNCLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDZkE7QUFBQTtBQUFBLGtCQUFBQyxTQUFBO0FBQUEsVUFBSUMsWUFBVztBQUNmLFVBQUksVUFBVTtBQUNkLFVBQUksa0JBQWtCO0FBRXRCLFVBQUksUUFBUSxnQkFBZ0IsT0FBTztBQUluQyxNQUFBRCxRQUFPLFVBQVUsU0FBVSxJQUFJO0FBQzdCLFlBQUk7QUFDSixlQUFPQyxVQUFTLEVBQUUsT0FBTyxXQUFXLEdBQUcsS0FBSyxPQUFPLFNBQVksQ0FBQyxDQUFDO0FBQUEsUUFBVyxRQUFRLEVBQUUsS0FBSztBQUFBLE1BQzdGO0FBQUE7QUFBQTs7O0FDWEE7QUFBQTtBQUFBLHFCQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJLFdBQVc7QUFJZixNQUFBQSxRQUFPLFVBQVUsV0FBWTtBQUMzQixZQUFJQyxRQUFPLFNBQVMsSUFBSTtBQUN4QixZQUFJLFNBQVM7QUFDYixZQUFJQSxNQUFLO0FBQVEsb0JBQVU7QUFDM0IsWUFBSUEsTUFBSztBQUFZLG9CQUFVO0FBQy9CLFlBQUlBLE1BQUs7QUFBVyxvQkFBVTtBQUM5QixZQUFJQSxNQUFLO0FBQVEsb0JBQVU7QUFDM0IsWUFBSUEsTUFBSztBQUFTLG9CQUFVO0FBQzVCLFlBQUlBLE1BQUs7QUFBUSxvQkFBVTtBQUMzQixlQUFPO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ2ZBO0FBQUE7QUFBQSx5QkFBQUMsU0FBQTtBQUFBLFVBQUksWUFBWTtBQUNoQixVQUFJLHlCQUF5QjtBQUc3QixVQUFJLGVBQWUsU0FBVSxtQkFBbUI7QUFDOUMsZUFBTyxTQUFVLE9BQU8sS0FBSztBQUMzQixjQUFJLElBQUksT0FBTyx1QkFBdUIsS0FBSyxDQUFDO0FBQzVDLGNBQUksV0FBVyxVQUFVLEdBQUc7QUFDNUIsY0FBSSxPQUFPLEVBQUU7QUFDYixjQUFJLE9BQU87QUFDWCxjQUFJLFdBQVcsS0FBSyxZQUFZO0FBQU0sbUJBQU8sb0JBQW9CLEtBQUs7QUFDdEUsa0JBQVEsRUFBRSxXQUFXLFFBQVE7QUFDN0IsaUJBQU8sUUFBUSxTQUFVLFFBQVEsU0FBVSxXQUFXLE1BQU0sU0FDdEQ7QUFBQSxVQUFTLEVBQUUsV0FBVyxXQUFXLENBQUMsS0FBSyxTQUFVLFNBQVMsUUFDMUQ7QUFBQSxVQUFvQixFQUFFLE9BQU8sUUFBUSxJQUFJLFFBQ3pDLG9CQUFvQixFQUFFLE1BQU0sVUFBVTtBQUFBLFVBQVcsQ0FBQyxLQUFLLFFBQVEsU0FBVSxPQUFPLFNBQVMsU0FBVTtBQUFBLFFBQzNHO0FBQUEsTUFDRjtBQUVBLE1BQUFBLFFBQU8sVUFBVTtBQUFBO0FBQUE7QUFBQSxRQUdmLFFBQVEsYUFBYSxLQUFLO0FBQUE7QUFBQTtBQUFBLFFBRzFCLFFBQVEsYUFBYSxJQUFJO0FBQUEsTUFDM0I7QUFBQTtBQUFBOzs7QUMxQkE7QUFBQTtBQUFBLDZCQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJLFNBQVMsMkJBQXlDO0FBSXRELE1BQUFBLFFBQU8sVUFBVSxTQUFVLEdBQUcsT0FBTyxTQUFTO0FBQzVDLGVBQU8sU0FBUyxVQUFVLE9BQU8sR0FBRyxLQUFLLEVBQUUsU0FBUztBQUFBLE1BQ3REO0FBQUE7QUFBQTs7O0FDUEE7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLElBQUk7QUFDUixVQUFJLDRCQUE0QjtBQUNoQyxVQUFJLHlCQUF5QjtBQUM3QixVQUFJLFdBQVc7QUFDZixVQUFJLFlBQVk7QUFDaEIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxVQUFVO0FBQ2QsVUFBSSxXQUFXO0FBQ2YsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSw4QkFBOEI7QUFDbEMsVUFBSSxRQUFRO0FBQ1osVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxxQkFBcUI7QUFDekIsVUFBSSxxQkFBcUI7QUFDekIsVUFBSSxzQkFBc0I7QUFDMUIsVUFBSSxVQUFVO0FBRWQsVUFBSSxZQUFZLGdCQUFnQixVQUFVO0FBQzFDLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUkseUJBQXlCLGdCQUFnQjtBQUM3QyxVQUFJLG1CQUFtQixvQkFBb0I7QUFDM0MsVUFBSSxtQkFBbUIsb0JBQW9CLFVBQVUsc0JBQXNCO0FBQzNFLFVBQUksa0JBQWtCLE9BQU87QUFDN0IsVUFBSSxvQkFBb0IsZ0JBQWdCO0FBQ3hDLFVBQUksaUJBQWlCLEdBQUc7QUFFeEIsVUFBSSw4QkFBOEIsQ0FBQyxDQUFDLGtCQUFrQixDQUFDLE1BQU0sV0FBWTtBQUN2RSxZQUFJLFNBQVMsR0FBRztBQUFBLE1BQ2xCLENBQUM7QUFFRCxVQUFJLGFBQWEsU0FBVSxHQUFHLEdBQUc7QUFDL0IsWUFBSSxPQUFPLEVBQUU7QUFDYixZQUFJO0FBQ0osWUFBSSxPQUFPLFFBQVEsWUFBWTtBQUM3QixtQkFBUyxLQUFLLEtBQUssR0FBRyxDQUFDO0FBQ3ZCLGNBQUksT0FBTyxVQUFVO0FBQVUsa0JBQU0sVUFBVSx1QkFBdUI7QUFDdEUsaUJBQU87QUFBQSxRQUNUO0FBQUUsZUFBTyxrQkFBa0IsS0FBSyxHQUFHLENBQUM7QUFBQSxNQUN0QztBQUdBLFVBQUksd0JBQXdCLDBCQUEwQixTQUFTLHFCQUFxQixRQUFRLFFBQVFDLFNBQVEsYUFBYTtBQUN2SCx5QkFBaUIsTUFBTTtBQUFBLFVBQ3JCLE1BQU07QUFBQSxVQUNOO0FBQUEsVUFDQTtBQUFBLFVBQ0EsUUFBUUE7QUFBQSxVQUNSLFNBQVM7QUFBQSxVQUNULE1BQU07QUFBQSxRQUNSLENBQUM7QUFBQSxNQUNILEdBQUcsZUFBZSxTQUFTLE9BQU87QUFDaEMsWUFBSSxRQUFRLGlCQUFpQixJQUFJO0FBQ2pDLFlBQUksTUFBTTtBQUFNLGlCQUFPLEVBQUUsT0FBTyxRQUFXLE1BQU0sS0FBSztBQUN0RCxZQUFJLElBQUksTUFBTTtBQUNkLFlBQUksSUFBSSxNQUFNO0FBQ2QsWUFBSSxRQUFRLFdBQVcsR0FBRyxDQUFDO0FBQzNCLFlBQUksVUFBVTtBQUFNLGlCQUFPLEVBQUUsT0FBTyxRQUFXLE1BQU0sTUFBTSxPQUFPLEtBQUs7QUFDdkUsWUFBSSxNQUFNLFFBQVE7QUFDaEIsY0FBSSxPQUFPLE1BQU0sQ0FBQyxDQUFDLEtBQUs7QUFBSSxjQUFFLFlBQVksbUJBQW1CLEdBQUcsU0FBUyxFQUFFLFNBQVMsR0FBRyxNQUFNLE9BQU87QUFDcEcsaUJBQU8sRUFBRSxPQUFPLE9BQU8sTUFBTSxNQUFNO0FBQUEsUUFDckM7QUFDQSxjQUFNLE9BQU87QUFDYixlQUFPLEVBQUUsT0FBTyxPQUFPLE1BQU0sTUFBTTtBQUFBLE1BQ3JDLENBQUM7QUFFRCxVQUFJLFlBQVksU0FBVSxRQUFRO0FBQ2hDLFlBQUksSUFBSSxTQUFTLElBQUk7QUFDckIsWUFBSSxJQUFJLE9BQU8sTUFBTTtBQUNyQixZQUFJLEdBQUcsWUFBWSxPQUFPLFNBQVNBLFNBQVE7QUFDM0MsWUFBSSxtQkFBbUIsR0FBRyxNQUFNO0FBQ2hDLHFCQUFhLEVBQUU7QUFDZixZQUFJLGVBQWUsVUFBYSxhQUFhLFVBQVUsRUFBRSxXQUFXLGtCQUFrQjtBQUNwRix1QkFBYSxlQUFlLEtBQUssQ0FBQztBQUFBLFFBQ3BDO0FBQ0EsZ0JBQVEsZUFBZSxTQUFZLEtBQUssT0FBTyxVQUFVO0FBQ3pELGtCQUFVLElBQUksRUFBRSxNQUFNLFNBQVMsRUFBRSxTQUFTLEdBQUcsS0FBSztBQUNsRCxRQUFBQSxVQUFTLENBQUMsQ0FBQyxDQUFDLE1BQU0sUUFBUSxHQUFHO0FBQzdCLHNCQUFjLENBQUMsQ0FBQyxDQUFDLE1BQU0sUUFBUSxHQUFHO0FBQ2xDLGdCQUFRLFlBQVksU0FBUyxFQUFFLFNBQVM7QUFDeEMsZUFBTyxJQUFJLHNCQUFzQixTQUFTLEdBQUdBLFNBQVEsV0FBVztBQUFBLE1BQ2xFO0FBSUEsUUFBRSxFQUFFLFFBQVEsVUFBVSxPQUFPLE1BQU0sUUFBUSw0QkFBNEIsR0FBRztBQUFBLFFBQ3hFLFVBQVUsU0FBUyxTQUFTLFFBQVE7QUFDbEMsY0FBSSxJQUFJLHVCQUF1QixJQUFJO0FBQ25DLGNBQUksT0FBTyxHQUFHLFNBQVM7QUFDdkIsY0FBSSxVQUFVLE1BQU07QUFDbEIsZ0JBQUksU0FBUyxNQUFNLEdBQUc7QUFDcEIsc0JBQVEsT0FBTztBQUFBLGdCQUF1QixXQUFXLGtCQUM3QyxPQUFPLFFBQ1AsZUFBZTtBQUFBLGdCQUFLLE1BQU07QUFBQSxjQUM5QixDQUFDO0FBQ0Qsa0JBQUksQ0FBQyxDQUFDLE1BQU0sUUFBUSxHQUFHO0FBQUcsc0JBQU0sVUFBVSwrQ0FBK0M7QUFBQSxZQUMzRjtBQUNBLGdCQUFJO0FBQTZCLHFCQUFPLGVBQWUsTUFBTSxHQUFHLFNBQVM7QUFDekUsc0JBQVUsT0FBTyxTQUFTO0FBQzFCLGdCQUFJLFlBQVksVUFBYSxXQUFXLFFBQVEsTUFBTSxLQUFLO0FBQVUsd0JBQVU7QUFDL0UsZ0JBQUksV0FBVztBQUFNLHFCQUFPLFVBQVUsT0FBTyxFQUFFLEtBQUssUUFBUSxDQUFDO0FBQUEsVUFDL0QsV0FBVztBQUE2QixtQkFBTyxlQUFlLE1BQU0sR0FBRyxTQUFTO0FBQ2hGLGNBQUksT0FBTyxDQUFDO0FBQ1osZUFBSyxJQUFJLE9BQU8sUUFBUSxHQUFHO0FBQzNCLGlCQUFPLFVBQVUsVUFBVSxLQUFLLElBQUksQ0FBQyxJQUFJLEdBQUcsU0FBUyxFQUFFLENBQUM7QUFBQSxRQUMxRDtBQUFBLE1BQ0YsQ0FBQztBQUVELGlCQUFXLGFBQWEsbUJBQW1CLDRCQUE0QjtBQUFBLE1BQWlCLFdBQVcsU0FBUztBQUFBO0FBQUE7OztBQzVHNUc7QUFBQTtBQUFBO0FBQUE7QUFFQSxVQUFJLFFBQVE7QUFJWixlQUFTLEdBQUcsR0FBRyxHQUFHO0FBQ2hCLGVBQU8sT0FBTyxHQUFHLENBQUM7QUFBQSxNQUNwQjtBQUVBLGNBQVEsZ0JBQWdCLE1BQU0sV0FBWTtBQUV4QyxZQUFJLEtBQUssR0FBRyxLQUFLLEdBQUc7QUFDcEIsV0FBRyxZQUFZO0FBQ2YsZUFBTyxHQUFHLEtBQUssTUFBTSxLQUFLO0FBQUEsTUFDNUIsQ0FBQztBQUVELGNBQVEsZUFBZSxNQUFNLFdBQVk7QUFFdkMsWUFBSSxLQUFLLEdBQUcsTUFBTSxJQUFJO0FBQ3RCLFdBQUcsWUFBWTtBQUNmLGVBQU8sR0FBRyxLQUFLLEtBQUssS0FBSztBQUFBLE1BQzNCLENBQUM7QUFBQTtBQUFBOzs7QUN0QkQ7QUFBQTtBQUFBLG9CQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJLGNBQWM7QUFDbEIsVUFBSSxnQkFBZ0I7QUFFcEIsVUFBSSxhQUFhLE9BQU8sVUFBVTtBQUlsQyxVQUFJLGdCQUFnQixPQUFPLFVBQVU7QUFFckMsVUFBSSxjQUFjO0FBRWxCLFVBQUksMkJBQTRCLFdBQVk7QUFDMUMsWUFBSSxNQUFNO0FBQ1YsWUFBSSxNQUFNO0FBQ1YsbUJBQVcsS0FBSyxLQUFLLEdBQUc7QUFDeEIsbUJBQVcsS0FBSyxLQUFLLEdBQUc7QUFDeEIsZUFBTyxJQUFJLGNBQWMsS0FBSyxJQUFJLGNBQWM7QUFBQSxNQUNsRCxFQUFHO0FBRUgsVUFBSSxnQkFBZ0IsY0FBYyxpQkFBaUIsY0FBYztBQUdqRSxVQUFJLGdCQUFnQixPQUFPLEtBQUssRUFBRSxFQUFFLENBQUMsTUFBTTtBQUUzQyxVQUFJLFFBQVEsNEJBQTRCLGlCQUFpQjtBQUV6RCxVQUFJLE9BQU87QUFDVCxzQkFBYyxTQUFTLEtBQUssS0FBSztBQUMvQixjQUFJLEtBQUs7QUFDVCxjQUFJLFdBQVcsUUFBUSxPQUFPO0FBQzlCLGNBQUksU0FBUyxpQkFBaUIsR0FBRztBQUNqQyxjQUFJLFFBQVEsWUFBWSxLQUFLLEVBQUU7QUFDL0IsY0FBSSxTQUFTLEdBQUc7QUFDaEIsY0FBSSxhQUFhO0FBQ2pCLGNBQUksVUFBVTtBQUVkLGNBQUksUUFBUTtBQUNWLG9CQUFRLE1BQU0sUUFBUSxLQUFLLEVBQUU7QUFDN0IsZ0JBQUksTUFBTSxRQUFRLEdBQUcsTUFBTSxJQUFJO0FBQzdCLHVCQUFTO0FBQUEsWUFDWDtBQUVBLHNCQUFVLE9BQU8sR0FBRyxFQUFFLE1BQU0sR0FBRyxTQUFTO0FBRXhDLGdCQUFJLEdBQUcsWUFBWSxNQUFNLENBQUMsR0FBRyxhQUFhLEdBQUcsYUFBYSxJQUFJLEdBQUc7QUFBQSxZQUFZLENBQUMsTUFBTSxPQUFPO0FBQ3pGLHVCQUFTLFNBQVMsU0FBUztBQUMzQix3QkFBVSxNQUFNO0FBQ2hCO0FBQUEsWUFDRjtBQUdBLHFCQUFTLElBQUksT0FBTyxTQUFTLFNBQVMsS0FBSyxLQUFLO0FBQUEsVUFDbEQ7QUFFQSxjQUFJLGVBQWU7QUFDakIscUJBQVMsSUFBSSxPQUFPLE1BQU0sU0FBUyxZQUFZLEtBQUs7QUFBQSxVQUN0RDtBQUNBLGNBQUk7QUFBMEIsd0JBQVksR0FBRztBQUU3QyxrQkFBUSxXQUFXLEtBQUssU0FBUyxTQUFTLElBQUksT0FBTztBQUVyRCxjQUFJLFFBQVE7QUFDVixnQkFBSSxPQUFPO0FBQ1Qsb0JBQU0sUUFBUSxNQUFNLE1BQU0sTUFBTSxVQUFVO0FBQzFDLG9CQUFNLENBQUMsSUFBSSxNQUFNLENBQUMsRUFBRSxNQUFNLFVBQVU7QUFDcEMsb0JBQU0sUUFBUSxHQUFHO0FBQ2pCLGlCQUFHLGFBQWEsTUFBTSxDQUFDLEVBQUU7QUFBQSxZQUMzQjtBQUFPLGlCQUFHLFlBQVk7QUFBQSxVQUN4QixXQUFXLDRCQUE0QixPQUFPO0FBQzVDLGVBQUcsWUFBWSxHQUFHLFNBQVMsTUFBTSxRQUFRLE1BQU0sQ0FBQyxFQUFFLFNBQVM7QUFBQSxVQUM3RDtBQUNBLGNBQUksaUJBQWlCLFNBQVMsTUFBTSxTQUFTLEdBQUc7QUFHOUMsMEJBQWMsS0FBSyxNQUFNLENBQUMsR0FBRyxRQUFRLFdBQVk7QUFDL0MsbUJBQUssSUFBSSxHQUFHLElBQUksVUFBVSxTQUFTLEdBQUcsS0FBSztBQUN6QyxvQkFBSSxVQUFVLENBQUMsTUFBTTtBQUFXLHdCQUFNLENBQUMsSUFBSTtBQUFBLGNBQzdDO0FBQUEsWUFDRixDQUFDO0FBQUEsVUFDSDtBQUVBLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFFQSxNQUFBQSxRQUFPLFVBQVU7QUFBQTtBQUFBOzs7QUN0RmpCO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSSxPQUFPO0FBRVgsUUFBRSxFQUFFLFFBQVEsVUFBVSxPQUFPLE1BQU0sUUFBUSxJQUFJLFNBQVMsS0FBSyxHQUFHO0FBQUEsUUFDOUQ7QUFBQSxNQUNGLENBQUM7QUFBQTtBQUFBOzs7QUNORDtBQUFBO0FBQUEsMkNBQUFDLFNBQUE7QUFBQTtBQUVBO0FBQ0EsVUFBSSxXQUFXO0FBQ2YsVUFBSSxRQUFRO0FBQ1osVUFBSSxrQkFBa0I7QUFDdEIsVUFBSSxhQUFhO0FBQ2pCLFVBQUksOEJBQThCO0FBRWxDLFVBQUksVUFBVSxnQkFBZ0IsU0FBUztBQUV2QyxVQUFJLGdDQUFnQyxDQUFDLE1BQU0sV0FBWTtBQUlyRCxZQUFJLEtBQUs7QUFDVCxXQUFHLE9BQU8sV0FBWTtBQUNwQixjQUFJLFNBQVMsQ0FBQztBQUNkLGlCQUFPLFNBQVMsRUFBRSxHQUFHLElBQUk7QUFDekIsaUJBQU87QUFBQSxRQUNUO0FBQ0EsZUFBTyxHQUFHLFFBQVEsSUFBSSxNQUFNLE1BQU07QUFBQSxNQUNwQyxDQUFDO0FBSUQsVUFBSSxtQkFBb0IsV0FBWTtBQUNsQyxlQUFPLElBQUksUUFBUSxLQUFLLElBQUksTUFBTTtBQUFBLE1BQ3BDLEVBQUc7QUFFSCxVQUFJLFVBQVUsZ0JBQWdCLFNBQVM7QUFFdkMsVUFBSSwrQ0FBZ0QsV0FBWTtBQUM5RCxZQUFJLElBQUksT0FBTyxHQUFHO0FBQ2hCLGlCQUFPLElBQUksT0FBTyxFQUFFLEtBQUssSUFBSSxNQUFNO0FBQUEsUUFDckM7QUFDQSxlQUFPO0FBQUEsTUFDVCxFQUFHO0FBSUgsVUFBSSxvQ0FBb0MsQ0FBQyxNQUFNLFdBQVk7QUFDekQsWUFBSSxLQUFLO0FBQ1QsWUFBSSxlQUFlLEdBQUc7QUFDdEIsV0FBRyxPQUFPLFdBQVk7QUFBRSxpQkFBTyxhQUFhLE1BQU0sTUFBTSxTQUFTO0FBQUEsUUFBRztBQUNwRSxZQUFJLFNBQVMsS0FBSyxNQUFNLEVBQUU7QUFDMUIsZUFBTyxPQUFPLFdBQVcsS0FBSyxPQUFPLENBQUMsTUFBTSxPQUFPLE9BQU8sQ0FBQyxNQUFNO0FBQUEsTUFDbkUsQ0FBQztBQUVELE1BQUFBLFFBQU8sVUFBVSxTQUFVLEtBQUssUUFBUSxNQUFNLE1BQU07QUFDbEQsWUFBSSxTQUFTLGdCQUFnQixHQUFHO0FBRWhDLFlBQUksc0JBQXNCLENBQUMsTUFBTSxXQUFZO0FBRTNDLGNBQUksSUFBSSxDQUFDO0FBQ1QsWUFBRSxNQUFNLElBQUksV0FBWTtBQUFFLG1CQUFPO0FBQUEsVUFBRztBQUNwQyxpQkFBTyxHQUFHLEdBQUcsRUFBRSxDQUFDLEtBQUs7QUFBQSxRQUN2QixDQUFDO0FBRUQsWUFBSSxvQkFBb0IsdUJBQXVCLENBQUMsTUFBTSxXQUFZO0FBRWhFLGNBQUksYUFBYTtBQUNqQixjQUFJLEtBQUs7QUFFVCxjQUFJLFFBQVEsU0FBUztBQUluQixpQkFBSyxDQUFDO0FBR04sZUFBRyxjQUFjLENBQUM7QUFDbEIsZUFBRyxZQUFZLE9BQU8sSUFBSSxXQUFZO0FBQUUscUJBQU87QUFBQSxZQUFJO0FBQ25ELGVBQUcsUUFBUTtBQUNYLGVBQUcsTUFBTSxJQUFJLElBQUksTUFBTTtBQUFBLFVBQ3pCO0FBRUEsYUFBRyxPQUFPLFdBQVk7QUFBRSx5QkFBYTtBQUFNLG1CQUFPO0FBQUEsVUFBTTtBQUV4RCxhQUFHLE1BQU0sRUFBRSxFQUFFO0FBQ2IsaUJBQU8sQ0FBQztBQUFBLFFBQ1YsQ0FBQztBQUVELFlBQ0UsQ0FBQyx1QkFDRCxDQUFDLHFCQUNBLFFBQVEsYUFBYSxFQUNwQjtBQUFBLFFBQ0Esb0JBQ0EsQ0FBQyxpREFFRjtBQUFBLFFBQVEsV0FBVyxDQUFDLG1DQUNyQjtBQUNBLGNBQUkscUJBQXFCLElBQUksTUFBTTtBQUNuQyxjQUFJLFVBQVUsS0FBSyxRQUFRLEdBQUcsR0FBRyxHQUFHLFNBQVUsY0FBYyxRQUFRLEtBQUssTUFBTSxtQkFBbUI7QUFDaEcsZ0JBQUksT0FBTyxTQUFTLFlBQVk7QUFDOUIsa0JBQUksdUJBQXVCLENBQUMsbUJBQW1CO0FBSTdDLHVCQUFPLEVBQUUsTUFBTSxNQUFNLE9BQU8sbUJBQW1CLEtBQUssUUFBUTtBQUFBLGdCQUFLLElBQUksRUFBRTtBQUFBLGNBQ3pFO0FBQ0EscUJBQU8sRUFBRSxNQUFNLE1BQU0sT0FBTyxhQUFhLEtBQUssS0FBSyxRQUFRLElBQUksRUFBRTtBQUFBLFlBQ25FO0FBQ0EsbUJBQU8sRUFBRSxNQUFNLE1BQU07QUFBQSxVQUN2QixHQUFHO0FBQUEsWUFDRDtBQUFBLFlBQ0E7QUFBQSxVQUNGLENBQUM7QUFDRCxjQUFJLGVBQWUsUUFBUSxDQUFDO0FBQzVCLGNBQUksY0FBYyxRQUFRLENBQUM7QUFFM0IsbUJBQVMsT0FBTyxXQUFXLEtBQUssWUFBWTtBQUM1QztBQUFBLFlBQVMsT0FBTztBQUFBLFlBQVc7QUFBQSxZQUFRLFVBQVUsSUFHekMsU0FBVSxRQUFRLEtBQUs7QUFBRSxxQkFBTyxZQUFZLEtBQUssUUFBUSxNQUFNLEdBQUc7QUFBQSxZQUFHLElBR3JFLFNBQVUsUUFBUTtBQUFFLHFCQUFPLFlBQVksS0FBSyxRQUFRLElBQUk7QUFBQSxZQUFHO0FBQUEsVUFDL0Q7QUFBQSxRQUNGO0FBRUEsWUFBSTtBQUFNLHNDQUE0QixPQUFPLFVBQVUsTUFBTSxHQUFHLFFBQVEsSUFBSTtBQUFBLE1BQzlFO0FBQUE7QUFBQTs7O0FDNUhBO0FBQUE7QUFBQSw2QkFBQUMsU0FBQTtBQUFBLFVBQUksVUFBVTtBQUNkLFVBQUksYUFBYTtBQUlqQixNQUFBQSxRQUFPLFVBQVUsU0FBVSxHQUFHLEdBQUc7QUFDL0IsWUFBSSxPQUFPLEVBQUU7QUFDYixZQUFJLE9BQU8sU0FBUyxZQUFZO0FBQzlCLGNBQUksU0FBUyxLQUFLLEtBQUssR0FBRyxDQUFDO0FBQzNCLGNBQUksT0FBTyxXQUFXLFVBQVU7QUFDOUIsa0JBQU0sVUFBVTtBQUFBLGdCQUFvRTtBQUFBLFVBQ3RGO0FBQ0EsaUJBQU87QUFBQSxRQUNUO0FBRUEsWUFBSSxRQUFRLENBQUMsTUFBTSxVQUFVO0FBQzNCLGdCQUFNLFVBQVUsNkNBQTZDO0FBQUEsUUFDL0Q7QUFFQSxlQUFPLFdBQVcsS0FBSyxHQUFHLENBQUM7QUFBQSxNQUM3QjtBQUFBO0FBQUE7OztBQ3BCQTtBQUFBO0FBQUE7QUFBQTtBQUNBLFVBQUksZ0NBQWdDO0FBQ3BDLFVBQUksV0FBVztBQUNmLFVBQUksV0FBVztBQUNmLFVBQUksV0FBVztBQUNmLFVBQUksWUFBWTtBQUNoQixVQUFJLHlCQUF5QjtBQUM3QixVQUFJLHFCQUFxQjtBQUN6QixVQUFJLGFBQWE7QUFFakIsVUFBSSxNQUFNLEtBQUs7QUFDZixVQUFJLE1BQU0sS0FBSztBQUNmLFVBQUksUUFBUSxLQUFLO0FBQ2pCLFVBQUksdUJBQXVCO0FBQzNCLFVBQUksZ0NBQWdDO0FBRXBDLFVBQUksZ0JBQWdCLFNBQVUsSUFBSTtBQUNoQyxlQUFPLE9BQU8sU0FBWSxLQUFLLE9BQU8sRUFBRTtBQUFBLE1BQzFDO0FBR0Esb0NBQThCLFdBQVcsR0FBRyxTQUFVLFNBQVMsZUFBZSxpQkFBaUIsUUFBUTtBQUNyRyxZQUFJLCtDQUErQyxPQUFPO0FBQzFELFlBQUksbUJBQW1CLE9BQU87QUFDOUIsWUFBSSxvQkFBb0IsK0NBQStDO0FBQUEsS0FBTTtBQUU3RSxlQUFPO0FBQUE7QUFBQTtBQUFBLFVBR0wsU0FBUyxRQUFRLGFBQWEsY0FBYztBQUMxQyxnQkFBSSxJQUFJLHVCQUF1QixJQUFJO0FBQ25DLGdCQUFJLFdBQVcsZUFBZSxTQUFZLFNBQVksWUFBWSxPQUFPO0FBQ3pFLG1CQUFPLGFBQWEsU0FDaEIsU0FBUyxLQUFLLGFBQWEsR0FBRyxZQUFZO0FBQUEsWUFDMUMsY0FBYyxLQUFLLE9BQU8sQ0FBQyxHQUFHLGFBQWEsWUFBWTtBQUFBLFVBQzdEO0FBQUE7QUFBQTtBQUFBLFVBR0EsU0FBVSxRQUFRLGNBQWM7QUFDOUIsZ0JBQ0csQ0FBQyxnREFBZ0Q7QUFBQSxZQUNqRCxPQUFPLGlCQUFpQixZQUFZLGFBQWEsUUFBUSxpQkFBaUI7QUFBQSxZQUFNLElBQ2pGO0FBQ0Esa0JBQUksTUFBTSxnQkFBZ0IsZUFBZSxRQUFRLE1BQU0sWUFBWTtBQUNuRSxrQkFBSSxJQUFJO0FBQU0sdUJBQU8sSUFBSTtBQUFBLFlBQzNCO0FBRUEsZ0JBQUksS0FBSyxTQUFTLE1BQU07QUFDeEIsZ0JBQUksSUFBSSxPQUFPLElBQUk7QUFFbkIsZ0JBQUksb0JBQW9CLE9BQU8saUJBQWlCO0FBQ2hELGdCQUFJLENBQUM7QUFBbUIsNkJBQWUsT0FBTyxZQUFZO0FBRTFELGdCQUFJQyxVQUFTLEdBQUc7QUFDaEIsZ0JBQUlBLFNBQVE7QUFDVixrQkFBSSxjQUFjLEdBQUc7QUFDckIsaUJBQUcsWUFBWTtBQUFBLFlBQ2pCO0FBQ0EsZ0JBQUksVUFBVSxDQUFDO0FBQ2YsbUJBQU8sTUFBTTtBQUNYLGtCQUFJLFNBQVMsV0FBVyxJQUFJLENBQUM7QUFDN0Isa0JBQUksV0FBVztBQUFNO0FBRXJCLHNCQUFRLEtBQUssTUFBTTtBQUNuQixrQkFBSSxDQUFDQTtBQUFRO0FBRWIsa0JBQUksV0FBVyxPQUFPLE9BQU8sQ0FBQyxDQUFDO0FBQy9CLGtCQUFJLGFBQWE7QUFBSSxtQkFBRyxZQUFZLG1CQUFtQixHQUFHLFNBQVMsR0FBRyxTQUFTLEdBQUcsV0FBVztBQUFBLFlBQy9GO0FBRUEsZ0JBQUksb0JBQW9CO0FBQ3hCLGdCQUFJLHFCQUFxQjtBQUN6QixxQkFBUyxJQUFJLEdBQUcsSUFBSSxRQUFRLFFBQVEsS0FBSztBQUN2Qyx1QkFBUyxRQUFRLENBQUM7QUFFbEIsa0JBQUksVUFBVSxPQUFPLE9BQU8sQ0FBQyxDQUFDO0FBQzlCLGtCQUFJLFdBQVcsSUFBSSxJQUFJLFVBQVUsT0FBTyxLQUFLLEdBQUcsRUFBRSxNQUFNLEdBQUcsQ0FBQztBQUM1RCxrQkFBSSxXQUFXLENBQUM7QUFNaEIsdUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxRQUFRO0FBQUsseUJBQVMsS0FBSyxjQUFjLE9BQU8sQ0FBQyxDQUFDLENBQUM7QUFDOUUsa0JBQUksZ0JBQWdCLE9BQU87QUFDM0Isa0JBQUksbUJBQW1CO0FBQ3JCLG9CQUFJLGVBQWUsQ0FBQyxPQUFPLEVBQUUsT0FBTyxVQUFVLFVBQVUsQ0FBQztBQUN6RCxvQkFBSSxrQkFBa0I7QUFBVywrQkFBYSxLQUFLLGFBQWE7QUFDaEUsb0JBQUksY0FBYyxPQUFPLGFBQWEsTUFBTSxRQUFXLFlBQVksQ0FBQztBQUFBLGNBQ3RFLE9BQU87QUFDTCw4QkFBYyxnQkFBZ0IsU0FBUyxHQUFHLFVBQVUsVUFBVTtBQUFBLGdCQUFlLFlBQVk7QUFBQSxjQUMzRjtBQUNBLGtCQUFJLFlBQVksb0JBQW9CO0FBQ2xDLHFDQUFxQixFQUFFLE1BQU0sb0JBQW9CLFFBQVEsSUFBSTtBQUM3RCxxQ0FBcUIsV0FBVyxRQUFRO0FBQUEsY0FDMUM7QUFBQSxZQUNGO0FBQ0EsbUJBQU8sb0JBQW9CLEVBQUUsTUFBTSxrQkFBa0I7QUFBQSxVQUN2RDtBQUFBLFFBQ0Y7QUFHQSxpQkFBUyxnQkFBZ0IsU0FBUyxLQUFLLFVBQVUsVUFBVSxlQUFlLGFBQWE7QUFDckYsY0FBSSxVQUFVLFdBQVcsUUFBUTtBQUNqQyxjQUFJLElBQUksU0FBUztBQUNqQixjQUFJLFVBQVU7QUFDZCxjQUFJLGtCQUFrQixRQUFXO0FBQy9CLDRCQUFnQixTQUFTLGFBQWE7QUFDdEMsc0JBQVU7QUFBQSxVQUNaO0FBQ0EsaUJBQU8sY0FBYyxLQUFLLGFBQWEsU0FBUyxTQUFVLE9BQU8sSUFBSTtBQUNuRSxnQkFBSTtBQUNKLG9CQUFRLEdBQUcsT0FBTyxDQUFDLEdBQUc7QUFBQSxjQUNwQixLQUFLO0FBQUssdUJBQU87QUFBQSxjQUNqQixLQUFLO0FBQUssdUJBQU87QUFBQSxjQUNqQixLQUFLO0FBQUssdUJBQU8sSUFBSSxNQUFNLEdBQUcsUUFBUTtBQUFBLGNBQ3RDLEtBQUs7QUFBSyx1QkFBTyxJQUFJLE1BQU0sT0FBTztBQUFBLGNBQ2xDLEtBQUs7QUFDSCwwQkFBVSxjQUFjLEdBQUcsTUFBTSxHQUFHLEVBQUUsQ0FBQztBQUN2QztBQUFBLGNBQ0Y7QUFDRSxvQkFBSSxJQUFJLENBQUM7QUFDVCxvQkFBSSxNQUFNO0FBQUcseUJBQU87QUFDcEIsb0JBQUksSUFBSSxHQUFHO0FBQ1Qsc0JBQUksSUFBSSxNQUFNLElBQUksRUFBRTtBQUNwQixzQkFBSSxNQUFNO0FBQUcsMkJBQU87QUFDcEIsc0JBQUksS0FBSztBQUFHLDJCQUFPLFNBQVMsSUFBSSxDQUFDLE1BQU0sU0FBWSxHQUFHLE9BQU8sQ0FBQyxJQUFJLFNBQVM7QUFBQSxvQkFBSSxDQUFDLElBQUksR0FBRyxPQUFPLENBQUM7QUFDL0YseUJBQU87QUFBQSxnQkFDVDtBQUNBLDBCQUFVLFNBQVMsSUFBSSxDQUFDO0FBQUEsWUFDNUI7QUFDQSxtQkFBTyxZQUFZLFNBQVksS0FBSztBQUFBLFVBQ3RDLENBQUM7QUFBQSxRQUNIO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDdElEO0FBQUE7QUFBQSxvQkFBQUMsU0FBQTtBQUVBLE1BQUFBLFFBQU8sVUFBVTtBQUFBO0FBQUE7OztBQ0ZqQjtBQUFBO0FBQUEsb0JBQUFDLFNBQUE7QUFBQSxVQUFJLHlCQUF5QjtBQUM3QixVQUFJLGNBQWM7QUFFbEIsVUFBSSxhQUFhLE1BQU0sY0FBYztBQUNyQyxVQUFJLFFBQVEsT0FBTyxNQUFNLGFBQWEsYUFBYSxHQUFHO0FBQ3RELFVBQUksUUFBUSxPQUFPLGFBQWEsYUFBYSxJQUFJO0FBR2pELFVBQUksZUFBZSxTQUFVLE1BQU07QUFDakMsZUFBTyxTQUFVLE9BQU87QUFDdEIsY0FBSSxTQUFTLE9BQU8sdUJBQXVCLEtBQUssQ0FBQztBQUNqRCxjQUFJLE9BQU87QUFBRyxxQkFBUyxPQUFPLFFBQVEsT0FBTyxFQUFFO0FBQy9DLGNBQUksT0FBTztBQUFHLHFCQUFTLE9BQU8sUUFBUSxPQUFPLEVBQUU7QUFDL0MsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUVBLE1BQUFBLFFBQU8sVUFBVTtBQUFBO0FBQUE7QUFBQSxRQUdmLE9BQU8sYUFBYSxDQUFDO0FBQUE7QUFBQTtBQUFBLFFBR3JCLEtBQUssYUFBYSxDQUFDO0FBQUE7QUFBQTtBQUFBLFFBR25CLE1BQU0sYUFBYSxDQUFDO0FBQUEsTUFDdEI7QUFBQTtBQUFBOzs7QUMzQkE7QUFBQTtBQUFBLDJCQUFBQyxTQUFBO0FBQUEsVUFBSSxRQUFRO0FBQ1osVUFBSSxjQUFjO0FBRWxCLFVBQUksTUFBTTtBQUlWLE1BQUFBLFFBQU8sVUFBVSxTQUFVLGFBQWE7QUFDdEMsZUFBTyxNQUFNLFdBQVk7QUFDdkIsaUJBQU8sQ0FBQyxDQUFDLFlBQVksV0FBVyxFQUFFLEtBQUssSUFBSSxXQUFXLEVBQUUsS0FBSyxPQUFPLFlBQVksV0FBVztBQUFBLFVBQUUsU0FBUztBQUFBLFFBQ3hHLENBQUM7QUFBQSxNQUNIO0FBQUE7QUFBQTs7O0FDWEE7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLElBQUk7QUFDUixVQUFJLFFBQVEsc0JBQW9DO0FBQ2hELFVBQUkseUJBQXlCO0FBSTdCLFFBQUUsRUFBRSxRQUFRLFVBQVUsT0FBTyxNQUFNLFFBQVEsdUJBQXVCLE1BQU0sRUFBRTtBQUFBLE1BQUc7QUFBQSxRQUMzRSxNQUFNLFNBQVMsT0FBTztBQUNwQixpQkFBTyxNQUFNLElBQUk7QUFBQSxRQUNuQjtBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1hEO0FBQUE7QUFBQTtBQUFBO0FBQ0EsVUFBSSxJQUFJO0FBQ1IsVUFBSSxXQUFXLHNCQUFvQztBQUNuRCxVQUFJLHlCQUF5QjtBQUU3QixVQUFJLFNBQVMsdUJBQXVCLFNBQVM7QUFFN0MsVUFBSSxVQUFVLFNBQVMsU0FBU0MsV0FBVTtBQUN4QyxlQUFPLFNBQVMsSUFBSTtBQUFBLE1BQ3RCLElBQUksR0FBRztBQUlQLFFBQUUsRUFBRSxRQUFRLFVBQVUsT0FBTyxNQUFNLFFBQVEsT0FBTyxHQUFHO0FBQUEsUUFDbkQ7QUFBQSxRQUNBLFdBQVc7QUFBQSxNQUNiLENBQUM7QUFBQTtBQUFBOzs7QUNoQkQ7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLElBQUk7QUFDUixVQUFJLGFBQWEsc0JBQW9DO0FBQ3JELFVBQUkseUJBQXlCO0FBRTdCLFVBQUksU0FBUyx1QkFBdUIsV0FBVztBQUUvQyxVQUFJLFlBQVksU0FBUyxTQUFTQyxhQUFZO0FBQzVDLGVBQU8sV0FBVyxJQUFJO0FBQUEsTUFDeEIsSUFBSSxHQUFHO0FBSVAsUUFBRSxFQUFFLFFBQVEsVUFBVSxPQUFPLE1BQU0sUUFBUSxPQUFPLEdBQUc7QUFBQSxRQUNuRDtBQUFBLFFBQ0EsVUFBVTtBQUFBLE1BQ1osQ0FBQztBQUFBO0FBQUE7OztBQ2hCRDtBQUFBO0FBQUEsdUNBQUFDLFNBQUE7QUFBQSxVQUFJLGtCQUFrQjtBQUV0QixVQUFJLFdBQVcsZ0JBQWdCLFVBQVU7QUFDekMsVUFBSSxlQUFlO0FBRW5CLFVBQUk7QUFDRSxpQkFBUztBQUNULDZCQUFxQjtBQUFBLFVBQ3ZCLE1BQU0sV0FBWTtBQUNoQixtQkFBTyxFQUFFLE1BQU0sQ0FBQyxDQUFDLFNBQVM7QUFBQSxVQUM1QjtBQUFBLFVBQ0EsVUFBVSxXQUFZO0FBQ3BCLDJCQUFlO0FBQUEsVUFDakI7QUFBQSxRQUNGO0FBQ0EsMkJBQW1CLFFBQVEsSUFBSSxXQUFZO0FBQ3pDLGlCQUFPO0FBQUEsUUFDVDtBQUVBLGNBQU0sS0FBSyxvQkFBb0IsV0FBWTtBQUFFLGdCQUFNO0FBQUEsUUFBRyxDQUFDO0FBQUEsTUFDekQsU0FBUyxPQUFPO0FBQUEsTUFBYztBQWR4QjtBQUNBO0FBZU4sTUFBQUEsUUFBTyxVQUFVLFNBQVUsTUFBTSxjQUFjO0FBQzdDLFlBQUksQ0FBQyxnQkFBZ0IsQ0FBQztBQUFjLGlCQUFPO0FBQzNDLFlBQUksb0JBQW9CO0FBQ3hCLFlBQUk7QUFDRixjQUFJLFNBQVMsQ0FBQztBQUNkLGlCQUFPLFFBQVEsSUFBSSxXQUFZO0FBQzdCLG1CQUFPO0FBQUEsY0FDTCxNQUFNLFdBQVk7QUFDaEIsdUJBQU8sRUFBRSxNQUFNLG9CQUFvQixLQUFLO0FBQUEsY0FDMUM7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUNBLGVBQUssTUFBTTtBQUFBLFFBQ2IsU0FBUyxPQUFPO0FBQUEsUUFBYztBQUM5QixlQUFPO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ3JDQTtBQUFBO0FBQUEsK0JBQUFDLFNBQUE7QUFBQTtBQUNBLFVBQUksc0JBQXNCO0FBQzFCLFVBQUksY0FBYztBQUNsQixVQUFJQyxVQUFTO0FBQ2IsVUFBSUMsWUFBVztBQUNmLFVBQUksTUFBTTtBQUNWLFVBQUksVUFBVTtBQUNkLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksV0FBVztBQUNmLFVBQUksaUJBQWlCLGlDQUErQztBQUNwRSxVQUFJLGlCQUFpQjtBQUNyQixVQUFJLGlCQUFpQjtBQUNyQixVQUFJLGtCQUFrQjtBQUN0QixVQUFJLE1BQU07QUFFVixVQUFJLFlBQVlELFFBQU87QUFDdkIsVUFBSSxxQkFBcUIsYUFBYSxVQUFVO0FBQ2hELFVBQUksb0JBQW9CQSxRQUFPO0FBQy9CLFVBQUksNkJBQTZCLHFCQUFxQixrQkFBa0I7QUFDeEUsVUFBSSxhQUFhLGFBQWEsZUFBZSxTQUFTO0FBQ3RELFVBQUksc0JBQXNCLHNCQUFzQixlQUFlLGtCQUFrQjtBQUNqRixVQUFJLGtCQUFrQixPQUFPO0FBQzdCLFVBQUksZ0JBQWdCLGdCQUFnQjtBQUVwQyxVQUFJLGdCQUFnQixnQkFBZ0IsYUFBYTtBQUNqRCxVQUFJLGtCQUFrQixJQUFJLGlCQUFpQjtBQUUzQyxVQUFJLDRCQUE0Qix1QkFBdUIsQ0FBQyxDQUFDO0FBQUEsTUFBa0IsUUFBUUEsUUFBTyxLQUFLLE1BQU07QUFDckcsVUFBSSwwQkFBMEI7QUFDOUIsVUFBSTtBQUVKLFVBQUksNkJBQTZCO0FBQUEsUUFDL0IsV0FBVztBQUFBLFFBQ1gsWUFBWTtBQUFBLFFBQ1osbUJBQW1CO0FBQUEsUUFDbkIsWUFBWTtBQUFBLFFBQ1osYUFBYTtBQUFBLFFBQ2IsWUFBWTtBQUFBLFFBQ1osYUFBYTtBQUFBLFFBQ2IsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBRUEsVUFBSSxTQUFTLFNBQVNFLFFBQU8sSUFBSTtBQUMvQixZQUFJLFFBQVEsUUFBUSxFQUFFO0FBQ3RCLGVBQU8sVUFBVSxjQUFjLElBQUksNEJBQTRCLEtBQUs7QUFBQSxNQUN0RTtBQUVBLFVBQUksZUFBZSxTQUFVLElBQUk7QUFDL0IsZUFBT0QsVUFBUyxFQUFFLEtBQUssSUFBSSw0QkFBNEIsUUFBUSxFQUFFLENBQUM7QUFBQSxNQUNwRTtBQUVBLFVBQUksY0FBYyxTQUFVLElBQUk7QUFDOUIsWUFBSSxhQUFhLEVBQUU7QUFBRyxpQkFBTztBQUM3QixjQUFNLFVBQVUsNkJBQTZCO0FBQUEsTUFDL0M7QUFFQSxVQUFJLHlCQUF5QixTQUFVLEdBQUc7QUFDeEMsWUFBSSxnQkFBZ0I7QUFDbEIsY0FBSSxjQUFjLEtBQUssWUFBWSxDQUFDO0FBQUcsbUJBQU87QUFBQSxRQUNoRDtBQUFPLG1CQUFTLFNBQVM7QUFBNEIsZ0JBQUksSUFBSSw0QkFBNEIsSUFBSSxHQUFHO0FBQzlGLGtCQUFJLHdCQUF3QkQsUUFBTyxLQUFLO0FBQ3hDLGtCQUFJLDBCQUEwQixNQUFNLHlCQUF5QjtBQUFBLGNBQWMsS0FBSyx1QkFBdUIsQ0FBQyxJQUFJO0FBQzFHLHVCQUFPO0FBQUEsY0FDVDtBQUFBLFlBQ0Y7QUFBRSxjQUFNLFVBQVUseUNBQXlDO0FBQUEsTUFDN0Q7QUFFQSxVQUFJLHlCQUF5QixTQUFVLEtBQUssVUFBVSxRQUFRO0FBQzVELFlBQUksQ0FBQztBQUFhO0FBQ2xCLFlBQUk7QUFBUSxtQkFBUyxTQUFTLDRCQUE0QjtBQUN4RCxnQkFBSSx3QkFBd0JBLFFBQU8sS0FBSztBQUN4QyxnQkFBSSx5QkFBeUIsSUFBSSxzQkFBc0IsV0FBVyxHQUFHLEdBQUc7QUFDdEUscUJBQU8sc0JBQXNCLFVBQVUsR0FBRztBQUFBLFlBQzVDO0FBQUEsVUFDRjtBQUNBLFlBQUksQ0FBQyxvQkFBb0IsR0FBRyxLQUFLLFFBQVE7QUFDdkMsbUJBQVMscUJBQXFCLEtBQUssU0FBUyxXQUN4QztBQUFBLFVBQTZCLG1CQUFtQixHQUFHLEtBQUssUUFBUTtBQUFBLFFBQ3RFO0FBQUEsTUFDRjtBQUVBLFVBQUksK0JBQStCLFNBQVUsS0FBSyxVQUFVLFFBQVE7QUFDbEUsWUFBSSxPQUFPO0FBQ1gsWUFBSSxDQUFDO0FBQWE7QUFDbEIsWUFBSSxnQkFBZ0I7QUFDbEIsY0FBSTtBQUFRLGlCQUFLLFNBQVMsNEJBQTRCO0FBQ3BELHNDQUF3QkEsUUFBTyxLQUFLO0FBQ3BDLGtCQUFJLHlCQUF5QixJQUFJLHVCQUF1QixHQUFHLEdBQUc7QUFDNUQsdUJBQU8sc0JBQXNCLEdBQUc7QUFBQSxjQUNsQztBQUFBLFlBQ0Y7QUFDQSxjQUFJLENBQUMsV0FBVyxHQUFHLEtBQUssUUFBUTtBQUU5QixnQkFBSTtBQUNGLHFCQUFPLFNBQVMsWUFBWSxLQUFLLFNBQVMsV0FBVztBQUFBLGNBQTZCLFVBQVUsR0FBRyxLQUFLLFFBQVE7QUFBQSxZQUM5RyxTQUFTLE9BQU87QUFBQSxZQUFjO0FBQUEsVUFDaEM7QUFBTztBQUFBLFFBQ1Q7QUFDQSxhQUFLLFNBQVMsNEJBQTRCO0FBQ3hDLGtDQUF3QkEsUUFBTyxLQUFLO0FBQ3BDLGNBQUksMEJBQTBCLENBQUMsc0JBQXNCLEdBQUcsS0FBSyxTQUFTO0FBQ3BFLHFCQUFTLHVCQUF1QixLQUFLLFFBQVE7QUFBQSxVQUMvQztBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRLDRCQUE0QjtBQUN2QyxZQUFJLENBQUNBLFFBQU8sSUFBSTtBQUFHLHNDQUE0QjtBQUFBLE1BQ2pEO0FBR0EsVUFBSSxDQUFDLDZCQUE2QixPQUFPLGNBQWMsY0FBYztBQUFBLE1BQWUsU0FBUyxXQUFXO0FBRXRHLHFCQUFhLFNBQVNHLGNBQWE7QUFDakMsZ0JBQU0sVUFBVSxzQkFBc0I7QUFBQSxRQUN4QztBQUNBLFlBQUk7QUFBMkIsZUFBSyxRQUFRLDRCQUE0QjtBQUN0RSxnQkFBSUgsUUFBTyxJQUFJO0FBQUcsNkJBQWVBLFFBQU8sSUFBSSxHQUFHLFVBQVU7QUFBQSxVQUMzRDtBQUFBLE1BQ0Y7QUFFQSxVQUFJLENBQUMsNkJBQTZCLENBQUMsdUJBQXVCO0FBQUEsTUFBd0IsaUJBQWlCO0FBQ2pHLDhCQUFzQixXQUFXO0FBQ2pDLFlBQUk7QUFBMkIsZUFBSyxRQUFRLDRCQUE0QjtBQUN0RSxnQkFBSUEsUUFBTyxJQUFJO0FBQUcsNkJBQWVBLFFBQU8sSUFBSSxFQUFFLFdBQVcsbUJBQW1CO0FBQUEsVUFDOUU7QUFBQSxNQUNGO0FBR0EsVUFBSSw2QkFBNkIsZUFBZSwwQkFBMEI7QUFBQSxNQUFNLHFCQUFxQjtBQUNuRyx1QkFBZSw0QkFBNEIsbUJBQW1CO0FBQUEsTUFDaEU7QUFFQSxVQUFJLGVBQWUsQ0FBQyxJQUFJLHFCQUFxQixhQUFhLEdBQUc7QUFDM0Qsa0NBQTBCO0FBQzFCLHVCQUFlLHFCQUFxQixlQUFlLEVBQUUsS0FBSyxXQUFZO0FBQ3BFLGlCQUFPQyxVQUFTLElBQUksSUFBSSxLQUFLLGVBQWUsSUFBSTtBQUFBLFFBQ2xELEVBQUUsQ0FBQztBQUNILGFBQUssUUFBUTtBQUE0QixjQUFJRCxRQUFPLElBQUksR0FBRztBQUN6RCx3Q0FBNEJBLFFBQU8sSUFBSSxHQUFHLGlCQUFpQixJQUFJO0FBQUEsVUFDakU7QUFBQSxNQUNGO0FBRUEsTUFBQUQsUUFBTyxVQUFVO0FBQUEsUUFDZjtBQUFBLFFBQ0EsaUJBQWlCLDJCQUEyQjtBQUFBLFFBQzVDO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQTtBQUFBOzs7QUMzSkE7QUFBQTtBQUFBLGtEQUFBSyxTQUFBO0FBQ0EsVUFBSUMsVUFBUztBQUNiLFVBQUksUUFBUTtBQUNaLFVBQUksOEJBQThCO0FBQ2xDLFVBQUksNEJBQTRCLGlDQUErQztBQUUvRSxVQUFJQyxlQUFjRCxRQUFPO0FBQ3pCLFVBQUksWUFBWUEsUUFBTztBQUV2QixNQUFBRCxRQUFPLFVBQVUsQ0FBQyw2QkFBNkIsQ0FBQyxNQUFNLFdBQVk7QUFDaEUsa0JBQVUsQ0FBQztBQUFBLE1BQ2IsQ0FBQyxLQUFLLENBQUMsTUFBTSxXQUFZO0FBQ3ZCLFlBQUksVUFBVSxFQUFFO0FBQUEsTUFDbEIsQ0FBQyxLQUFLLENBQUMsNEJBQTRCLFNBQVUsVUFBVTtBQUNyRCxZQUFJLFVBQVU7QUFDZCxZQUFJLFVBQVUsSUFBSTtBQUNsQixZQUFJLFVBQVUsR0FBRztBQUNqQixZQUFJLFVBQVUsUUFBUTtBQUFBLE1BQ3hCLEdBQUcsSUFBSSxLQUFLLE1BQU0sV0FBWTtBQUU1QixlQUFPLElBQUksVUFBVSxJQUFJRSxhQUFZLENBQUMsR0FBRyxHQUFHLE1BQVMsRUFBRSxXQUFXO0FBQUEsTUFDcEUsQ0FBQztBQUFBO0FBQUE7OztBQ3JCRDtBQUFBO0FBQUEsNEJBQUFDLFNBQUE7QUFBQSxVQUFJLFlBQVk7QUFFaEIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSTtBQUM3QixZQUFJLFNBQVMsVUFBVSxFQUFFO0FBQ3pCLFlBQUksU0FBUztBQUFHLGdCQUFNLFdBQVcsbUNBQW1DO0FBQ3BFLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDTkE7QUFBQTtBQUFBLGtCQUFBQyxTQUFBO0FBQUEsVUFBSSxvQkFBb0I7QUFFeEIsTUFBQUEsUUFBTyxVQUFVLFNBQVUsSUFBSSxPQUFPO0FBQ3BDLFlBQUksU0FBUyxrQkFBa0IsRUFBRTtBQUNqQyxZQUFJLFNBQVM7QUFBTyxnQkFBTSxXQUFXLGNBQWM7QUFDbkQsZUFBTztBQUFBLE1BQ1Q7QUFBQTtBQUFBOzs7QUNOQTtBQUFBO0FBQUEseUJBQUFDLFNBQUE7QUFBQSxVQUFJLFdBQVc7QUFDZixVQUFJLFdBQVc7QUFDZixVQUFJLG9CQUFvQjtBQUN4QixVQUFJLHdCQUF3QjtBQUM1QixVQUFJLE9BQU87QUFDWCxVQUFJLHlCQUF5QixpQ0FBK0M7QUFFNUUsTUFBQUEsUUFBTyxVQUFVLFNBQVMsS0FBSyxRQUErQjtBQUM1RCxZQUFJLElBQUksU0FBUyxNQUFNO0FBQ3ZCLFlBQUksa0JBQWtCLFVBQVU7QUFDaEMsWUFBSSxRQUFRLGtCQUFrQixJQUFJLFVBQVUsQ0FBQyxJQUFJO0FBQ2pELFlBQUksVUFBVSxVQUFVO0FBQ3hCLFlBQUksaUJBQWlCLGtCQUFrQixDQUFDO0FBQ3hDLFlBQUksR0FBRyxRQUFRLFFBQVEsTUFBTSxVQUFVO0FBQ3ZDLFlBQUksa0JBQWtCLFVBQWEsQ0FBQyxzQkFBc0IsY0FBYyxHQUFHO0FBQ3pFLHFCQUFXLGVBQWUsS0FBSyxDQUFDO0FBQ2hDLGlCQUFPLFNBQVM7QUFDaEIsY0FBSSxDQUFDO0FBQ0wsaUJBQU8sRUFBRSxPQUFPLEtBQUssS0FBSyxRQUFRLEdBQUcsTUFBTTtBQUN6QyxjQUFFLEtBQUssS0FBSyxLQUFLO0FBQUEsVUFDbkI7QUFBQSxRQUNGO0FBQ0EsWUFBSSxXQUFXLGtCQUFrQixHQUFHO0FBQ2xDLGtCQUFRLEtBQUssT0FBTyxVQUFVLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDckM7QUFDQSxpQkFBUyxTQUFTLEVBQUUsTUFBTTtBQUMxQixpQkFBUyxLQUFLLHVCQUF1QixJQUFJLEdBQUcsTUFBTTtBQUNsRCxhQUFLLElBQUksR0FBRyxTQUFTLEdBQUcsS0FBSztBQUMzQixpQkFBTyxDQUFDLElBQUksVUFBVSxNQUFNLEVBQUUsQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUM7QUFBQSxRQUM1QztBQUNBLGVBQU87QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDL0JBO0FBQUE7QUFBQSx3QkFBQUMsU0FBQTtBQUFBLFVBQUksT0FBTztBQUNYLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksV0FBVztBQUNmLFVBQUksV0FBVztBQUNmLFVBQUkscUJBQXFCO0FBRXpCLFVBQUksT0FBTyxDQUFDLEVBQUU7QUFHZCxVQUFJLGVBQWUsU0FBVSxNQUFNO0FBQ2pDLFlBQUksU0FBUyxRQUFRO0FBQ3JCLFlBQUksWUFBWSxRQUFRO0FBQ3hCLFlBQUksVUFBVSxRQUFRO0FBQ3RCLFlBQUksV0FBVyxRQUFRO0FBQ3ZCLFlBQUksZ0JBQWdCLFFBQVE7QUFDNUIsWUFBSSxXQUFXLFFBQVEsS0FBSztBQUM1QixlQUFPLFNBQVUsT0FBTyxZQUFZQyxPQUFNLGdCQUFnQjtBQUN4RCxjQUFJLElBQUksU0FBUyxLQUFLO0FBQ3RCLGNBQUlDLFFBQU8sY0FBYyxDQUFDO0FBQzFCLGNBQUksZ0JBQWdCLEtBQUssWUFBWUQsT0FBTSxDQUFDO0FBQzVDLGNBQUksU0FBUyxTQUFTQyxNQUFLLE1BQU07QUFDakMsY0FBSSxRQUFRO0FBQ1osY0FBSSxTQUFTLGtCQUFrQjtBQUMvQixjQUFJLFNBQVMsU0FBUyxPQUFPLE9BQU8sTUFBTSxJQUFJLFlBQVksT0FBTztBQUFBLFVBQU8sQ0FBQyxJQUFJO0FBQzdFLGNBQUksT0FBTztBQUNYLGlCQUFNLFNBQVMsT0FBTztBQUFTLGdCQUFJLFlBQVksU0FBU0EsT0FBTTtBQUM1RCxzQkFBUUEsTUFBSyxLQUFLO0FBQ2xCLHVCQUFTLGNBQWMsT0FBTyxPQUFPLENBQUM7QUFDdEMsa0JBQUksTUFBTTtBQUNSLG9CQUFJO0FBQVEseUJBQU8sS0FBSyxJQUFJO0FBQUEseUJBQ25CO0FBQVEsMEJBQVEsTUFBTTtBQUFBLG9CQUM3QixLQUFLO0FBQUcsNkJBQU87QUFBQSxvQkFDZixLQUFLO0FBQUcsNkJBQU87QUFBQSxvQkFDZixLQUFLO0FBQUcsNkJBQU87QUFBQSxvQkFDZixLQUFLO0FBQUcsMkJBQUssS0FBSyxRQUFRLEtBQUs7QUFBQSxrQkFDakM7QUFBQSx5QkFBVztBQUFVLHlCQUFPO0FBQUEsY0FDOUI7QUFBQSxZQUNGO0FBQ0EsaUJBQU8sZ0JBQWdCLEtBQUssV0FBVyxXQUFXLFdBQVc7QUFBQSxRQUMvRDtBQUFBLE1BQ0Y7QUFFQSxNQUFBRixRQUFPLFVBQVU7QUFBQTtBQUFBO0FBQUEsUUFHZixTQUFTLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUd2QixLQUFLLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUduQixRQUFRLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUd0QixNQUFNLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUdwQixPQUFPLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUdyQixNQUFNLGFBQWEsQ0FBQztBQUFBO0FBQUE7QUFBQSxRQUdwQixXQUFXLGFBQWEsQ0FBQztBQUFBLE1BQzNCO0FBQUE7QUFBQTs7O0FDaEVBO0FBQUE7QUFBQSw0QkFBQUcsU0FBQTtBQUFBLFVBQUlDLFlBQVc7QUFDZixVQUFJLGlCQUFpQjtBQUdyQixNQUFBRCxRQUFPLFVBQVUsU0FBVSxPQUFPLE9BQU8sU0FBUztBQUNoRCxZQUFJLFdBQVc7QUFDZjtBQUFBO0FBQUEsVUFFRTtBQUFBLFVBRUEsUUFBUSxZQUFZLE1BQU0sZ0JBQWdCLGNBQzFDLGNBQWM7QUFBQSxVQUNkQyxVQUFTLHFCQUFxQixVQUFVLFNBQVMsS0FDakQ7QUFBQSxVQUF1QixRQUFRO0FBQUE7QUFDL0IseUJBQWUsT0FBTyxrQkFBa0I7QUFDMUMsZUFBTztBQUFBLE1BQ1Q7QUFBQTtBQUFBOzs7QUNoQkE7QUFBQTtBQUFBLGdDQUFBQyxTQUFBO0FBQUE7QUFDQSxVQUFJLElBQUk7QUFDUixVQUFJQyxVQUFTO0FBQ2IsVUFBSSxjQUFjO0FBQ2xCLFVBQUksOENBQThDO0FBQ2xELFVBQUksc0JBQXNCO0FBQzFCLFVBQUksb0JBQW9CO0FBQ3hCLFVBQUksYUFBYTtBQUNqQixVQUFJLDJCQUEyQjtBQUMvQixVQUFJLDhCQUE4QjtBQUNsQyxVQUFJLFdBQVc7QUFDZixVQUFJLFVBQVU7QUFDZCxVQUFJLFdBQVc7QUFDZixVQUFJLGNBQWM7QUFDbEIsVUFBSSxNQUFNO0FBQ1YsVUFBSSxVQUFVO0FBQ2QsVUFBSUMsWUFBVztBQUNmLFVBQUksU0FBUztBQUNiLFVBQUksaUJBQWlCO0FBQ3JCLFVBQUksc0JBQXNCLHdDQUFzRDtBQUNoRixVQUFJLGlCQUFpQjtBQUNyQixVQUFJLFVBQVUsMEJBQXdDO0FBQ3RELFVBQUksYUFBYTtBQUNqQixVQUFJLHVCQUF1QjtBQUMzQixVQUFJLGlDQUFpQztBQUNyQyxVQUFJLHNCQUFzQjtBQUMxQixVQUFJLG9CQUFvQjtBQUV4QixVQUFJLG1CQUFtQixvQkFBb0I7QUFDM0MsVUFBSSxtQkFBbUIsb0JBQW9CO0FBQzNDLFVBQUksdUJBQXVCLHFCQUFxQjtBQUNoRCxVQUFJLGlDQUFpQywrQkFBK0I7QUFDcEUsVUFBSSxRQUFRLEtBQUs7QUFDakIsVUFBSUMsY0FBYUYsUUFBTztBQUN4QixVQUFJRyxlQUFjLGtCQUFrQjtBQUNwQyxVQUFJQyxZQUFXLGtCQUFrQjtBQUNqQyxVQUFJLDRCQUE0QixvQkFBb0I7QUFDcEQsVUFBSSxrQkFBa0Isb0JBQW9CO0FBQzFDLFVBQUksYUFBYSxvQkFBb0I7QUFDckMsVUFBSSxzQkFBc0Isb0JBQW9CO0FBQzlDLFVBQUkseUJBQXlCLG9CQUFvQjtBQUNqRCxVQUFJLGVBQWUsb0JBQW9CO0FBQ3ZDLFVBQUksb0JBQW9CO0FBQ3hCLFVBQUksZUFBZTtBQUVuQixVQUFJLFdBQVcsU0FBVSxHQUFHLE1BQU07QUFDaEMsWUFBSSxRQUFRO0FBQ1osWUFBSSxTQUFTLEtBQUs7QUFDbEIsWUFBSSxTQUFTLEtBQUssdUJBQXVCLENBQUMsR0FBRyxNQUFNO0FBQ25ELGVBQU8sU0FBUztBQUFPLGlCQUFPLEtBQUssSUFBSSxLQUFLLE9BQU87QUFDbkQsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFlBQVksU0FBVSxJQUFJLEtBQUs7QUFDakMsNkJBQXFCLElBQUksS0FBSyxFQUFFLEtBQUssV0FBWTtBQUMvQyxpQkFBTyxpQkFBaUIsSUFBSSxFQUFFLEdBQUc7QUFBQSxRQUNuQyxFQUFFLENBQUM7QUFBQSxNQUNMO0FBRUEsVUFBSSxnQkFBZ0IsU0FBVSxJQUFJO0FBQ2hDLFlBQUk7QUFDSixlQUFPLGNBQWNELGlCQUFnQixRQUFRLFFBQVEsRUFBRSxNQUFNO0FBQUEsT0FBaUIsU0FBUztBQUFBLE1BQ3pGO0FBRUEsVUFBSSxvQkFBb0IsU0FBVSxRQUFRLEtBQUs7QUFDN0MsZUFBTyxhQUFhLE1BQU0sS0FDckIsT0FBTyxPQUFPLFlBQ2QsT0FBTztBQUFBLFFBQ1AsT0FBTyxDQUFDLEdBQUcsS0FBSyxPQUFPLEdBQUc7QUFBQSxNQUNqQztBQUVBLFVBQUksa0NBQWtDLFNBQVMseUJBQXlCLFFBQVEsS0FBSztBQUNuRixlQUFPLGtCQUFrQixRQUFRLE1BQU0sWUFBWSxLQUFLLElBQUksQ0FBQyxJQUN6RDtBQUFBLFFBQXlCLEdBQUcsT0FBTyxHQUFHLENBQUMsSUFDdkMsK0JBQStCLFFBQVEsR0FBRztBQUFBLE1BQ2hEO0FBRUEsVUFBSSx3QkFBd0IsU0FBUyxlQUFlLFFBQVEsS0FBSyxZQUFZO0FBQzNFLFlBQUksa0JBQWtCLFFBQVEsTUFBTSxZQUFZLEtBQUssSUFBSSxDQUFDLEtBQ3JERjtBQUFBLFFBQVMsVUFBVSxLQUNuQixJQUFJLFlBQVksT0FBTyxLQUN2QixDQUFDLElBQUksWUFBWSxLQUFLLEtBQ3RCLENBQUM7QUFBQSxRQUFJLFlBQVksS0FBSyxLQUV0QixDQUFDLFdBQVcsaUJBQ1gsQ0FBQyxJQUFJLFlBQVk7QUFBQSxNQUFVLEtBQUssV0FBVyxjQUMzQyxDQUFDLElBQUksWUFBWSxZQUFZLEtBQUs7QUFBQSxRQUFXLGFBQ2pEO0FBQ0EsaUJBQU8sR0FBRyxJQUFJLFdBQVc7QUFDekIsaUJBQU87QUFBQSxRQUNUO0FBQUUsZUFBTyxxQkFBcUIsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUN2RDtBQUVBLFVBQUksYUFBYTtBQUNmLFlBQUksQ0FBQywyQkFBMkI7QUFDOUIseUNBQStCLElBQUk7QUFDbkMsK0JBQXFCLElBQUk7QUFDekIsb0JBQVUscUJBQXFCLFFBQVE7QUFDdkMsb0JBQVUscUJBQXFCLFlBQVk7QUFDM0Msb0JBQVUscUJBQXFCLFlBQVk7QUFDM0Msb0JBQVUscUJBQXFCLFFBQVE7QUFBQSxRQUN6QztBQUVBLFVBQUUsRUFBRSxRQUFRLFVBQVUsTUFBTSxNQUFNLFFBQVEsQ0FBQywwQkFBMEIsR0FBRztBQUFBLFVBQ3RFLDBCQUEwQjtBQUFBLFVBQzFCLGdCQUFnQjtBQUFBLFFBQ2xCLENBQUM7QUFFRCxRQUFBRixRQUFPLFVBQVUsU0FBVSxNQUFNLFNBQVMsU0FBUztBQUNqRCxjQUFJLFFBQVEsS0FBSyxNQUFNLE1BQU0sRUFBRSxDQUFDLElBQUk7QUFDcEMsY0FBSSxtQkFBbUIsUUFBUSxVQUFVLFlBQVksTUFBTTtBQUMzRCxjQUFJLFNBQVMsUUFBUTtBQUNyQixjQUFJLFNBQVMsUUFBUTtBQUNyQixjQUFJLDhCQUE4QkMsUUFBTyxnQkFBZ0I7QUFDekQsY0FBSSx3QkFBd0I7QUFDNUIsY0FBSSxpQ0FBaUMseUJBQXlCO0FBQUEsVUFBc0I7QUFDcEYsY0FBSSxXQUFXLENBQUM7QUFFaEIsY0FBSSxTQUFTLFNBQVVLLE9BQU0sT0FBTztBQUNsQyxnQkFBSSxPQUFPLGlCQUFpQkEsS0FBSTtBQUNoQyxtQkFBTyxLQUFLLEtBQUssTUFBTSxFQUFFLFFBQVEsUUFBUSxLQUFLLFlBQVksSUFBSTtBQUFBLFVBQ2hFO0FBRUEsY0FBSSxTQUFTLFNBQVVBLE9BQU0sT0FBTyxPQUFPO0FBQ3pDLGdCQUFJLE9BQU8saUJBQWlCQSxLQUFJO0FBQ2hDLGdCQUFJO0FBQVMsdUJBQVMsUUFBUSxNQUFNLEtBQUssS0FBSyxJQUFJLElBQUksUUFBUSxNQUFPLE1BQU87QUFBQSxjQUFRO0FBQ3BGLGlCQUFLLEtBQUssTUFBTSxFQUFFLFFBQVEsUUFBUSxLQUFLLFlBQVksT0FBTyxJQUFJO0FBQUEsVUFDaEU7QUFFQSxjQUFJLGFBQWEsU0FBVUEsT0FBTSxPQUFPO0FBQ3RDLGlDQUFxQkEsT0FBTSxPQUFPO0FBQUEsY0FDaEMsS0FBSyxXQUFZO0FBQ2YsdUJBQU8sT0FBTyxNQUFNLEtBQUs7QUFBQSxjQUMzQjtBQUFBLGNBQ0EsS0FBSyxTQUFVLE9BQU87QUFDcEIsdUJBQU8sT0FBTyxNQUFNLE9BQU8sS0FBSztBQUFBLGNBQ2xDO0FBQUEsY0FDQSxZQUFZO0FBQUEsWUFDZCxDQUFDO0FBQUEsVUFDSDtBQUVBLGNBQUksQ0FBQywyQkFBMkI7QUFDOUIsb0NBQXdCLFFBQVEsU0FBVUEsT0FBTSxNQUFNLFFBQVEsU0FBUztBQUNyRSx5QkFBV0EsT0FBTSx1QkFBdUIsZ0JBQWdCO0FBQ3hELGtCQUFJLFFBQVE7QUFDWixrQkFBSSxhQUFhO0FBQ2pCLGtCQUFJLFFBQVEsWUFBWTtBQUN4QixrQkFBSSxDQUFDSixVQUFTLElBQUksR0FBRztBQUNuQix5QkFBUyxRQUFRLElBQUk7QUFDckIsNkJBQWEsU0FBUztBQUN0Qix5QkFBUyxJQUFJRSxhQUFZLFVBQVU7QUFBQSxjQUNyQyxXQUFXLGNBQWMsSUFBSSxHQUFHO0FBQzlCLHlCQUFTO0FBQ1QsNkJBQWEsU0FBUyxRQUFRLEtBQUs7QUFDbkMsb0JBQUksT0FBTyxLQUFLO0FBQ2hCLG9CQUFJLFlBQVksUUFBVztBQUN6QixzQkFBSSxPQUFPO0FBQU8sMEJBQU1ELFlBQVcsWUFBWTtBQUMvQywrQkFBYSxPQUFPO0FBQ3BCLHNCQUFJLGFBQWE7QUFBRywwQkFBTUEsWUFBVyxZQUFZO0FBQUEsZ0JBQ25ELE9BQU87QUFDTCwrQkFBYSxTQUFTLE9BQU8sSUFBSTtBQUNqQyxzQkFBSSxhQUFhLGFBQWE7QUFBTSwwQkFBTUEsWUFBVyxZQUFZO0FBQUEsZ0JBQ25FO0FBQ0EseUJBQVMsYUFBYTtBQUFBLGNBQ3hCLFdBQVcsYUFBYSxJQUFJLEdBQUc7QUFDN0IsdUJBQU8sU0FBUyx1QkFBdUIsSUFBSTtBQUFBLGNBQzdDLE9BQU87QUFDTCx1QkFBTyxlQUFlLEtBQUssdUJBQXVCLElBQUk7QUFBQSxjQUN4RDtBQUNBLCtCQUFpQkcsT0FBTTtBQUFBLGdCQUNyQjtBQUFBLGdCQUNBO0FBQUEsZ0JBQ0E7QUFBQSxnQkFDQTtBQUFBLGdCQUNBLE1BQU0sSUFBSUQsVUFBUyxNQUFNO0FBQUEsY0FDM0IsQ0FBQztBQUNELHFCQUFPLFFBQVE7QUFBUSwyQkFBV0MsT0FBTSxPQUFPO0FBQUEsWUFDakQsQ0FBQztBQUVELGdCQUFJO0FBQWdCLDZCQUFlLHVCQUF1QixVQUFVO0FBQ3BFLDZDQUFpQyxzQkFBc0IsWUFBWTtBQUFBLFlBQU8sbUJBQW1CO0FBQUEsVUFDL0YsV0FBVyw2Q0FBNkM7QUFDdEQsb0NBQXdCLFFBQVEsU0FBVSxPQUFPLE1BQU0sa0JBQWtCLFNBQVM7QUFDaEYseUJBQVcsT0FBTyx1QkFBdUIsZ0JBQWdCO0FBQ3pELHFCQUFPLGtCQUFrQixXQUFZO0FBQ25DLG9CQUFJLENBQUNKLFVBQVMsSUFBSTtBQUFHLHlCQUFPLElBQUksNEJBQTRCLFFBQVEsSUFBSSxDQUFDO0FBQ3pFLG9CQUFJLGNBQWMsSUFBSTtBQUFHLHlCQUFPLFlBQVksU0FDeEMsSUFBSSw0QkFBNEI7QUFBQSxrQkFBTSxTQUFTLGtCQUFrQixLQUFLLEdBQUcsT0FBTyxJQUNoRjtBQUFBLGtCQUFxQixTQUNuQixJQUFJLDRCQUE0QixNQUFNLFNBQVM7QUFBQSxrQkFBa0IsS0FBSyxDQUFDLElBQ3ZFLElBQUksNEJBQTRCLElBQUk7QUFDMUMsb0JBQUksYUFBYSxJQUFJO0FBQUcseUJBQU8sU0FBUyx1QkFBdUIsSUFBSTtBQUNuRSx1QkFBTyxlQUFlLEtBQUssdUJBQXVCLElBQUk7QUFBQSxjQUN4RCxFQUFFLEdBQUcsT0FBTyxxQkFBcUI7QUFBQSxZQUNuQyxDQUFDO0FBRUQsZ0JBQUk7QUFBZ0IsNkJBQWUsdUJBQXVCLFVBQVU7QUFDcEUsb0JBQVEsb0JBQW9CLDJCQUEyQixHQUFHLFNBQVUsS0FBSztBQUN2RSxrQkFBSSxFQUFFLE9BQU8sd0JBQXdCO0FBQ25DLDRDQUE0Qix1QkFBdUIsS0FBSyw0QkFBNEIsR0FBRyxDQUFDO0FBQUEsY0FDMUY7QUFBQSxZQUNGLENBQUM7QUFDRCxrQ0FBc0IsWUFBWTtBQUFBLFVBQ3BDO0FBRUEsY0FBSSwrQkFBK0IsZ0JBQWdCLHVCQUF1QjtBQUN4RSx3Q0FBNEIsZ0NBQWdDO0FBQUEsT0FBZSxxQkFBcUI7QUFBQSxVQUNsRztBQUVBLGNBQUksaUJBQWlCO0FBQ25CLHdDQUE0QixnQ0FBZ0M7QUFBQSxZQUFpQixnQkFBZ0I7QUFBQSxVQUMvRjtBQUVBLG1CQUFTLGdCQUFnQixJQUFJO0FBRTdCLFlBQUU7QUFBQSxZQUNBLFFBQVE7QUFBQSxZQUFNLFFBQVEseUJBQXlCO0FBQUEsWUFBNkIsTUFBTSxDQUFDO0FBQUEsVUFDckYsR0FBRyxRQUFRO0FBRVgsY0FBSSxFQUFFLHFCQUFxQix3QkFBd0I7QUFDakQsd0NBQTRCLHVCQUF1QjtBQUFBLFlBQW1CLEtBQUs7QUFBQSxVQUM3RTtBQUVBLGNBQUksRUFBRSxxQkFBcUIsaUNBQWlDO0FBQzFELHdDQUE0QixnQ0FBZ0M7QUFBQSxZQUFtQixLQUFLO0FBQUEsVUFDdEY7QUFFQSxxQkFBVyxnQkFBZ0I7QUFBQSxRQUM3QjtBQUFBLE1BQ0Y7QUFBTyxRQUFBRixRQUFPLFVBQVUsV0FBWTtBQUFBLFFBQWM7QUFBQTtBQUFBOzs7QUNyT2xEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixXQUFXLFNBQVUsTUFBTTtBQUNyRCxlQUFPLFNBQVMsYUFBYSxNQUFNLFlBQVksUUFBUTtBQUNyRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1JEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixXQUFXLFNBQVUsTUFBTTtBQUNyRCxlQUFPLFNBQVMsYUFBYSxNQUFNLFlBQVksUUFBUTtBQUNyRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1JEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixRQUFRLFNBQVUsTUFBTTtBQUNsRCxlQUFPLFNBQVMsVUFBVSxNQUFNLFlBQVksUUFBUTtBQUNsRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1JEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixTQUFTLFNBQVUsTUFBTTtBQUNuRCxlQUFPLFNBQVMsV0FBVyxNQUFNLFlBQVksUUFBUTtBQUNuRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1JEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixTQUFTLFNBQVUsTUFBTTtBQUNuRCxlQUFPLFNBQVMsV0FBVyxNQUFNLFlBQVksUUFBUTtBQUNuRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsQ0FBQztBQUFBO0FBQUE7OztBQ1JEO0FBQUE7QUFBQTtBQUFBLFVBQUksOEJBQThCO0FBSWxDLGtDQUE0QixTQUFTLFNBQVUsTUFBTTtBQUNuRCxlQUFPLFNBQVNPLFlBQVcsTUFBTSxZQUFZLFFBQVE7QUFDbkQsaUJBQU8sS0FBSyxNQUFNLE1BQU0sWUFBWSxNQUFNO0FBQUEsUUFDNUM7QUFBQSxNQUNGLENBQUM7QUFBQTtBQUFBOzs7QUNSRDtBQUFBO0FBQUE7QUFBQSxVQUFJLDhCQUE4QjtBQUlsQyxrQ0FBNEIsU0FBUyxTQUFVLE1BQU07QUFDbkQsZUFBTyxTQUFTLGtCQUFrQixNQUFNLFlBQVksUUFBUTtBQUMxRCxpQkFBTyxLQUFLLE1BQU0sTUFBTSxZQUFZLE1BQU07QUFBQSxRQUM1QztBQUFBLE1BQ0YsR0FBRyxJQUFJO0FBQUE7QUFBQTs7O0FDUlA7QUFBQTtBQUFBO0FBQUEsVUFBSSw4QkFBOEI7QUFJbEMsa0NBQTRCLFVBQVUsU0FBVSxNQUFNO0FBQ3BELGVBQU8sU0FBUyxZQUFZLE1BQU0sWUFBWSxRQUFRO0FBQ3BELGlCQUFPLEtBQUssTUFBTSxNQUFNLFlBQVksTUFBTTtBQUFBLFFBQzVDO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDUkQ7QUFBQTtBQUFBO0FBQUEsVUFBSSw4QkFBOEI7QUFJbEMsa0NBQTRCLFVBQVUsU0FBVSxNQUFNO0FBQ3BELGVBQU8sU0FBUyxZQUFZLE1BQU0sWUFBWSxRQUFRO0FBQ3BELGlCQUFPLEtBQUssTUFBTSxNQUFNLFlBQVksTUFBTTtBQUFBLFFBQzVDO0FBQUEsTUFDRixDQUFDO0FBQUE7QUFBQTs7O0FDUkQ7QUFBQTtBQUFBO0FBQUE7QUFDQSxVQUFJLDhDQUE4QztBQUNsRCxVQUFJLCtCQUErQixpQ0FBK0M7QUFDbEYsVUFBSSxpQkFBaUI7QUFJckIsbUNBQTZCLFFBQVEsZ0JBQWdCLDJDQUEyQztBQUFBO0FBQUE7OztBQ1BoRztBQUFBO0FBQUE7QUFBQTtBQUNBLFVBQUksc0JBQXNCO0FBQzFCLFVBQUksOENBQThDO0FBRWxELFVBQUkseUJBQXlCLG9CQUFvQjtBQUNqRCxVQUFJLCtCQUErQixvQkFBb0I7QUFJdkQsbUNBQTZCLE1BQU0sU0FBUyxLQUFtQjtBQUM3RCxZQUFJLFFBQVE7QUFDWixZQUFJLFNBQVMsVUFBVTtBQUN2QixZQUFJLFNBQVMsS0FBSyx1QkFBdUIsSUFBSSxHQUFHLE1BQU07QUFDdEQsZUFBTyxTQUFTO0FBQU8saUJBQU8sS0FBSyxJQUFJLFVBQVUsT0FBTztBQUN4RCxlQUFPO0FBQUEsTUFDVCxHQUFHLDJDQUEyQztBQUFBO0FBQUE7OztBQ2Y5QztBQUFBLDJDQUFBQyxTQUFBO0FBQUE7QUF3QkEsZUFBU0MsUUFBTztBQUFBLE1BQUM7QUFrQmpCLFVBQUksYUFBYTtBQUNqQixVQUFJLFdBQVcsQ0FBQztBQUNoQixlQUFTLFFBQVEsS0FBSztBQUNwQixZQUFJO0FBQ0YsaUJBQU8sSUFBSTtBQUFBLFFBQ2IsU0FBUyxJQUFJO0FBQ1gsdUJBQWE7QUFDYixpQkFBTztBQUFBLFFBQ1Q7QUFBQSxNQUNGO0FBRUEsZUFBUyxXQUFXLElBQUksR0FBRztBQUN6QixZQUFJO0FBQ0YsaUJBQU8sR0FBRyxDQUFDO0FBQUEsUUFDYixTQUFTLElBQUk7QUFDWCx1QkFBYTtBQUNiLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFDQSxlQUFTLFdBQVcsSUFBSSxHQUFHLEdBQUc7QUFDNUIsWUFBSTtBQUNGLGFBQUcsR0FBRyxDQUFDO0FBQUEsUUFDVCxTQUFTLElBQUk7QUFDWCx1QkFBYTtBQUNiLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFFQSxlQUFTLFVBQVUsT0FBTztBQUN0QixZQUFJLENBQUMsT0FBTztBQUNSLGlCQUFPO0FBQUEsUUFDWDtBQUNBLGNBQU0sUUFBUSxNQUFNLFFBQVEsSUFBSTtBQUNoQyxZQUFJLFVBQVUsSUFBSTtBQUNkLGlCQUFPO0FBQUEsUUFDWDtBQUVBLGVBQU8sTUFBTSxVQUFVLFFBQVEsQ0FBQztBQUFBLE1BQ3BDO0FBRUEsTUFBQUQsUUFBTyxVQUFVLENBQUMsUUFBUTtBQUN4QixZQUFJLFdBQVcsSUFBSTtBQUNuQixpQkFBU0UsU0FBUSxJQUFJO0FBSW5CLGlCQUFPLGVBQWUsTUFBTSxpQkFBaUI7QUFBQSxZQUMzQyxPQUFPLFVBQVUsSUFBSSxNQUFNLHdCQUF3QixFQUFFLEtBQUs7QUFBQSxZQUMxRCxZQUFZO0FBQUEsWUFDWixVQUFVO0FBQUEsWUFDVixjQUFjO0FBQUEsVUFDaEIsQ0FBQztBQUNELGNBQUksT0FBTyxTQUFTLFVBQVU7QUFDNUIsa0JBQU0sSUFBSSxVQUFVLHNDQUFzQztBQUFBLFVBQzVEO0FBQ0EsY0FBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixrQkFBTSxJQUFJLFVBQVU7QUFBQSxFQUFrRDtBQUFBLFVBQ3hFO0FBQ0EsZUFBSyxpQkFBaUI7QUFDdEIsZUFBSyxTQUFTO0FBQ2QsZUFBSyxTQUFTO0FBQ2QsZUFBSyxhQUFhO0FBQ2xCLGNBQUksT0FBT0Q7QUFBTTtBQUNqQixvQkFBVSxJQUFJLElBQUk7QUFBQSxRQUNwQjtBQUNBLFFBQUFDLFNBQVEsWUFBWTtBQUNwQixRQUFBQSxTQUFRLFlBQVk7QUFDcEIsUUFBQUEsU0FBUSxRQUFRRDtBQUVoQixRQUFBQyxTQUFRLFVBQVUsT0FBTyxTQUFTLGFBQWEsWUFBWTtBQUN6RCxjQUFJLEtBQUssZ0JBQWdCQSxVQUFTO0FBQ2hDLG1CQUFPLFNBQVMsTUFBTSxhQUFhLFVBQVU7QUFBQSxVQUMvQztBQUNBLGNBQUksTUFBTSxJQUFJQSxTQUFRRCxLQUFJO0FBQzFCLGlCQUFPLE1BQU0sSUFBSSxRQUFRLGFBQWEsWUFBWSxHQUFHLENBQUM7QUFDdEQsaUJBQU87QUFBQSxRQUNUO0FBRUEsaUJBQVMsU0FBU0UsT0FBTSxhQUFhLFlBQVk7QUFDL0MsaUJBQU8sSUFBSUEsTUFBSyxZQUFZLFNBQVNDLFVBQVNDLFNBQVE7QUFDcEQsZ0JBQUksTUFBTSxJQUFJSCxTQUFRRCxLQUFJO0FBQzFCLGdCQUFJLEtBQUtHLFVBQVNDLE9BQU07QUFDeEIsbUJBQU9GLE9BQU0sSUFBSSxRQUFRLGFBQWEsWUFBWSxHQUFHLENBQUM7QUFBQSxVQUN4RCxDQUFDO0FBQUEsUUFDSDtBQUNBLGlCQUFTLE9BQU9BLE9BQU0sVUFBVTtBQUM5QixpQkFBT0EsTUFBSyxXQUFXLEdBQUc7QUFDeEIsWUFBQUEsUUFBT0EsTUFBSztBQUFBLFVBQ2Q7QUFDQSxjQUFJRCxTQUFRLFdBQVc7QUFDckIsWUFBQUEsU0FBUSxVQUFVQyxLQUFJO0FBQUEsVUFDeEI7QUFDQSxjQUFJQSxNQUFLLFdBQVcsR0FBRztBQUNyQixnQkFBSUEsTUFBSyxtQkFBbUIsR0FBRztBQUM3QixjQUFBQSxNQUFLLGlCQUFpQjtBQUN0QixjQUFBQSxNQUFLLGFBQWE7QUFDbEI7QUFBQSxZQUNGO0FBQ0EsZ0JBQUlBLE1BQUssbUJBQW1CLEdBQUc7QUFDN0IsY0FBQUEsTUFBSyxpQkFBaUI7QUFDdEIsY0FBQUEsTUFBSyxhQUFhLENBQUNBLE1BQUssWUFBWSxRQUFRO0FBQzVDO0FBQUEsWUFDRjtBQUNBLFlBQUFBLE1BQUssV0FBVyxLQUFLLFFBQVE7QUFDN0I7QUFBQSxVQUNGO0FBQ0EseUJBQWVBLE9BQU0sUUFBUTtBQUFBLFFBQy9CO0FBRUEsaUJBQVMsZUFBZUEsT0FBTSxVQUFVO0FBQ3RDLG1CQUFTLFdBQVc7QUFDbEIsZ0JBQUksS0FBS0EsTUFBSyxXQUFXLElBQUksU0FBUyxjQUFjLFNBQVM7QUFDN0QsZ0JBQUksT0FBTyxNQUFNO0FBQ2Ysa0JBQUlBLE1BQUssV0FBVyxHQUFHO0FBQ3JCLHdCQUFRLFNBQVMsU0FBU0EsTUFBSyxNQUFNO0FBQUEsY0FDdkMsT0FBTztBQUNMLHVCQUFPLFNBQVMsU0FBU0EsTUFBSyxNQUFNO0FBQUEsY0FDdEM7QUFDQTtBQUFBLFlBQ0Y7QUFDQSxnQkFBSSxNQUFNLFdBQVcsSUFBSUEsTUFBSyxNQUFNO0FBQ3BDLGdCQUFJLFFBQVEsVUFBVTtBQUNwQixxQkFBTyxTQUFTLFNBQVMsVUFBVTtBQUFBLFlBQ3JDLE9BQU87QUFDTCxzQkFBUSxTQUFTLFNBQVMsR0FBRztBQUFBLFlBQy9CO0FBQUEsVUFDRixDQUFDO0FBQUEsUUFDSDtBQUNBLGlCQUFTLFFBQVFBLE9BQU0sVUFBVTtBQUUvQixjQUFJLGFBQWFBLE9BQU07QUFDckIsbUJBQU8sT0FBT0EsT0FBTSxJQUFJLFVBQVU7QUFBQSxVQUEyQyxDQUFDO0FBQUEsVUFDaEY7QUFDQSxjQUFJLGFBQWEsT0FBTyxhQUFhLFlBQVksT0FBTyxhQUFhO0FBQUEsWUFBYTtBQUNoRixnQkFBSSxPQUFPLFFBQVEsUUFBUTtBQUMzQixnQkFBSSxTQUFTLFVBQVU7QUFDckIscUJBQU8sT0FBT0EsT0FBTSxVQUFVO0FBQUEsWUFDaEM7QUFDQSxnQkFBSSxTQUFTQSxNQUFLLFFBQVEsb0JBQW9CRCxVQUFTO0FBQ3JELGNBQUFDLE1BQUssU0FBUztBQUNkLGNBQUFBLE1BQUssU0FBUztBQUNkLHFCQUFPQSxLQUFJO0FBQ1g7QUFBQSxZQUNGLFdBQVcsT0FBTyxTQUFTLFlBQVk7QUFDckMsd0JBQVUsS0FBSyxLQUFLLFFBQVEsR0FBR0EsS0FBSTtBQUNuQztBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQ0EsVUFBQUEsTUFBSyxTQUFTO0FBQ2QsVUFBQUEsTUFBSyxTQUFTO0FBQ2QsaUJBQU9BLEtBQUk7QUFBQSxRQUNiO0FBRUEsaUJBQVMsT0FBT0EsT0FBTSxVQUFVO0FBQzlCLFVBQUFBLE1BQUssU0FBUztBQUNkLFVBQUFBLE1BQUssU0FBUztBQUNkLGNBQUlELFNBQVEsV0FBVztBQUNyQixZQUFBQSxTQUFRLFVBQVVDLE9BQU0sUUFBUTtBQUFBLFVBQ2xDO0FBQ0EsaUJBQU9BLEtBQUk7QUFBQSxRQUNiO0FBQ0EsaUJBQVMsT0FBT0EsT0FBTTtBQUNwQixjQUFJQSxNQUFLLG1CQUFtQixHQUFHO0FBQzdCLG1CQUFPQSxPQUFNQSxNQUFLLFVBQVU7QUFDNUIsWUFBQUEsTUFBSyxhQUFhO0FBQUEsVUFDcEI7QUFDQSxjQUFJQSxNQUFLLG1CQUFtQixHQUFHO0FBQzdCLHFCQUFTLElBQUksR0FBRyxJQUFJQSxNQUFLLFdBQVcsUUFBUSxLQUFLO0FBQy9DLHFCQUFPQSxPQUFNQSxNQUFLLFdBQVcsQ0FBQyxDQUFDO0FBQUEsWUFDakM7QUFDQSxZQUFBQSxNQUFLLGFBQWE7QUFBQSxVQUNwQjtBQUFBLFFBQ0Y7QUFFQSxpQkFBUyxRQUFRLGFBQWEsWUFBWSxTQUFTO0FBQ2pELGVBQUssY0FBYyxPQUFPLGdCQUFnQixhQUFhLGNBQWM7QUFDckUsZUFBSyxhQUFhLE9BQU8sZUFBZSxhQUFhLGFBQWE7QUFDbEUsZUFBSyxVQUFVO0FBQUEsUUFDakI7QUFRQSxpQkFBUyxVQUFVLElBQUksU0FBUztBQUM5QixjQUFJLE9BQU87QUFDWCxjQUFJLE1BQU07QUFBQSxZQUNSO0FBQUEsWUFDQSxTQUFTLE9BQU87QUFDZCxrQkFBSTtBQUFNO0FBQ1YscUJBQU87QUFDUCxzQkFBUSxTQUFTLEtBQUs7QUFBQSxZQUN4QjtBQUFBLFlBQ0EsU0FBUyxRQUFRO0FBQ2Ysa0JBQUk7QUFBTTtBQUNWLHFCQUFPO0FBQ1AscUJBQU8sU0FBUyxNQUFNO0FBQUEsWUFDeEI7QUFBQSxVQUNGO0FBQ0EsY0FBSSxDQUFDLFFBQVEsUUFBUSxVQUFVO0FBQzdCLG1CQUFPO0FBQ1AsbUJBQU8sU0FBUyxVQUFVO0FBQUEsVUFDNUI7QUFBQSxRQUNGO0FBQ0EsZUFBT0Q7QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDelBBO0FBQUEscURBQUFJLFNBQUE7QUFBQTtBQTBCQSxNQUFBQSxRQUFPLFVBQVUsQ0FBQUMsYUFBVztBQUcxQixZQUFJLE9BQU8sYUFBYSxJQUFJO0FBQzVCLFlBQUksUUFBUSxhQUFhLEtBQUs7QUFDOUIsWUFBSSxPQUFPLGFBQWEsSUFBSTtBQUM1QixZQUFJLFlBQVksYUFBYSxNQUFTO0FBQ3RDLFlBQUksT0FBTyxhQUFhLENBQUM7QUFDekIsWUFBSSxjQUFjLGFBQWEsRUFBRTtBQUVqQyxpQkFBUyxhQUFhLE9BQU87QUFDM0IsY0FBSSxJQUFJLElBQUlBLFNBQVFBLFNBQVEsS0FBSztBQUNqQyxZQUFFLFNBQVM7QUFDWCxZQUFFLFNBQVM7QUFDWCxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxRQUFBQSxTQUFRLFVBQVUsU0FBUyxPQUFPO0FBQ2hDLGNBQUksaUJBQWlCQTtBQUFTLG1CQUFPO0FBRXJDLGNBQUksVUFBVTtBQUFNLG1CQUFPO0FBQzNCLGNBQUksVUFBVTtBQUFXLG1CQUFPO0FBQ2hDLGNBQUksVUFBVTtBQUFNLG1CQUFPO0FBQzNCLGNBQUksVUFBVTtBQUFPLG1CQUFPO0FBQzVCLGNBQUksVUFBVTtBQUFHLG1CQUFPO0FBQ3hCLGNBQUksVUFBVTtBQUFJLG1CQUFPO0FBRXpCLGNBQUksT0FBTyxVQUFVLFlBQVksT0FBTyxVQUFVLFlBQVk7QUFDNUQsZ0JBQUk7QUFDRixrQkFBSSxPQUFPLE1BQU07QUFDakIsa0JBQUksT0FBTyxTQUFTLFlBQVk7QUFDOUIsdUJBQU8sSUFBSUEsU0FBUSxLQUFLLEtBQUssS0FBSyxDQUFDO0FBQUEsY0FDckM7QUFBQSxZQUNGLFNBQVMsSUFBSTtBQUNYLHFCQUFPLElBQUlBLFNBQVEsU0FBUyxTQUFTLFFBQVE7QUFDM0MsdUJBQU8sRUFBRTtBQUFBLGNBQ1gsQ0FBQztBQUFBLFlBQ0g7QUFBQSxVQUNGO0FBQ0EsaUJBQU8sYUFBYSxLQUFLO0FBQUEsUUFDM0I7QUFFQSxZQUFJLGtCQUFrQixTQUFTLFVBQVU7QUFDdkMsY0FBSSxPQUFPLE1BQU0sU0FBUyxZQUFZO0FBRXBDLDhCQUFrQixNQUFNO0FBQ3hCLG1CQUFPLE1BQU0sS0FBSyxRQUFRO0FBQUEsVUFDNUI7QUFHQSw0QkFBa0IsU0FBUyxHQUFHO0FBQzVCLG1CQUFPLE1BQU0sVUFBVSxNQUFNLEtBQUssQ0FBQztBQUFBLFVBQ3JDO0FBQ0EsaUJBQU8sTUFBTSxVQUFVLE1BQU0sS0FBSyxRQUFRO0FBQUEsUUFDNUM7QUFFQSxRQUFBQSxTQUFRLE1BQU0sU0FBUyxLQUFLO0FBQzFCLGNBQUksT0FBTyxnQkFBZ0IsR0FBRztBQUU5QixpQkFBTyxJQUFJQSxTQUFRLFNBQVMsU0FBUyxRQUFRO0FBQzNDLGdCQUFJLEtBQUssV0FBVztBQUFHLHFCQUFPLFFBQVEsQ0FBQyxDQUFDO0FBQ3hDLGdCQUFJLFlBQVksS0FBSztBQUNyQixxQkFBUyxJQUFJQyxJQUFHLEtBQUs7QUFDbkIsa0JBQUksUUFBUSxPQUFPLFFBQVEsWUFBWSxPQUFPLFFBQVEsYUFBYTtBQUNqRSxvQkFBSSxlQUFlRCxZQUFXLElBQUksU0FBU0EsU0FBUSxVQUFVLE1BQU07QUFDakUseUJBQU8sSUFBSSxXQUFXLEdBQUc7QUFDdkIsMEJBQU0sSUFBSTtBQUFBLGtCQUNaO0FBQ0Esc0JBQUksSUFBSSxXQUFXO0FBQUcsMkJBQU8sSUFBSUMsSUFBRyxJQUFJLE1BQU07QUFDOUMsc0JBQUksSUFBSSxXQUFXO0FBQUcsMkJBQU8sSUFBSSxNQUFNO0FBQ3ZDLHNCQUFJLEtBQUssU0FBU0MsTUFBSztBQUNyQix3QkFBSUQsSUFBR0MsSUFBRztBQUFBLGtCQUNaLEdBQUcsTUFBTTtBQUNUO0FBQUEsZ0JBQ0YsT0FBTztBQUNMLHNCQUFJLE9BQU8sSUFBSTtBQUNmLHNCQUFJLE9BQU8sU0FBUyxZQUFZO0FBQzlCLHdCQUFJLElBQUksSUFBSUYsU0FBUSxLQUFLLEtBQUssR0FBRyxDQUFDO0FBQ2xDLHNCQUFFLEtBQUssU0FBU0UsTUFBSztBQUNuQiwwQkFBSUQsSUFBR0MsSUFBRztBQUFBLG9CQUNaLEdBQUcsTUFBTTtBQUNUO0FBQUEsa0JBQ0Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSxtQkFBS0QsRUFBQyxJQUFJO0FBQ1Ysa0JBQUksRUFBRSxjQUFjLEdBQUc7QUFDckIsd0JBQVEsSUFBSTtBQUFBLGNBQ2Q7QUFBQSxZQUNGO0FBQ0EscUJBQVMsSUFBSSxHQUFHLElBQUksS0FBSyxRQUFRLEtBQUs7QUFDcEMsa0JBQUksR0FBRyxLQUFLLENBQUMsQ0FBQztBQUFBLFlBQ2hCO0FBQUEsVUFDRixDQUFDO0FBQUEsUUFDSDtBQUVBLFFBQUFELFNBQVEsYUFBYSxTQUFTLEtBQUs7QUFDakMsaUJBQU8sSUFBSUEsU0FBUSxTQUFTLFNBQVM7QUFJbkMsZ0JBQUksT0FBTyxnQkFBZ0IsR0FBRztBQUM5QixnQkFBSSxLQUFLLFdBQVc7QUFBRyxxQkFBTyxRQUFRLENBQUMsQ0FBQztBQUN4QyxnQkFBSSxZQUFZLEtBQUs7QUFFckIscUJBQVMsT0FBT0MsSUFBRyxRQUFRLGVBQWU7QUFDeEMsbUJBQUtBLEVBQUMsSUFDSixXQUFXLGNBQ1AsRUFBRSxRQUFnQixPQUFPLGNBQWM7QUFBQSxjQUN2QyxFQUFFLFFBQWdCLFFBQVEsY0FBYztBQUM5QyxrQkFBSSxFQUFFLGNBQWMsR0FBRztBQUNyQix3QkFBUSxJQUFJO0FBQUEsY0FDZDtBQUFBLFlBQ0Y7QUFFQSxxQkFBUyxJQUFJQSxJQUFHLE9BQU87QUFDckIsY0FBQUQsU0FBUSxRQUFRLEtBQUssRUFBRTtBQUFBLGdCQUNyQixTQUFTLEtBQUs7QUFDWix5QkFBT0MsSUFBRyxhQUFhLEdBQUc7QUFBQSxnQkFDNUI7QUFBQSxnQkFDQSxTQUFTLFFBQVE7QUFDZix5QkFBT0EsSUFBRyxZQUFZLE1BQU07QUFBQSxnQkFDOUI7QUFBQSxjQUNGO0FBQUEsWUFDRjtBQUVBLHFCQUFTLElBQUksR0FBRyxJQUFJLEtBQUssUUFBUSxLQUFLO0FBQ3BDLGtCQUFJLEdBQUcsS0FBSyxDQUFDLENBQUM7QUFBQSxZQUNoQjtBQUFBLFVBQ0YsQ0FBQztBQUFBLFFBQ0g7QUFFQSxRQUFBRCxTQUFRLFNBQVMsU0FBUyxPQUFPO0FBQy9CLGlCQUFPLElBQUlBLFNBQVEsU0FBUyxTQUFTLFFBQVE7QUFDM0MsbUJBQU8sS0FBSztBQUFBLFVBQ2QsQ0FBQztBQUFBLFFBQ0g7QUFFQSxRQUFBQSxTQUFRLE9BQU8sU0FBUyxRQUFRO0FBQzlCLGlCQUFPLElBQUlBLFNBQVEsU0FBUyxTQUFTLFFBQVE7QUFDM0MsNEJBQWdCLE1BQU0sRUFBRSxRQUFRLFNBQVMsT0FBTztBQUM5QyxjQUFBQSxTQUFRLFFBQVEsS0FBSyxFQUFFLEtBQUssU0FBUyxNQUFNO0FBQUEsWUFDN0MsQ0FBQztBQUFBLFVBQ0gsQ0FBQztBQUFBLFFBQ0g7QUFJQSxRQUFBQSxTQUFRLFVBQVUsT0FBTyxJQUFJLFNBQVMsWUFBWTtBQUNoRCxpQkFBTyxLQUFLLEtBQUssTUFBTSxVQUFVO0FBQUEsUUFDbkM7QUFDQSxRQUFBQSxTQUFRLFVBQVUsT0FBTyxTQUFTLGFBQWEsWUFBWTtBQUN6RCxjQUFJRyxRQUFPLFVBQVUsU0FBUyxLQUFLLEtBQUssTUFBTSxNQUFNLFNBQVMsSUFBSTtBQUNqRSxVQUFBQSxNQUFLLEtBQUssTUFBTSxTQUFTLEtBQUs7QUFDNUIsdUJBQVcsV0FBVztBQUNwQixvQkFBTTtBQUFBLFlBQ1IsR0FBRyxDQUFDO0FBQUEsVUFDTixDQUFDO0FBQUEsUUFDSDtBQUNBLFFBQUFILFNBQVEsVUFBVSxVQUFVLFNBQVMsR0FBRztBQUN0QyxpQkFBTyxLQUFLO0FBQUEsWUFDVixTQUFTLE9BQU87QUFDZCxxQkFBT0EsU0FBUSxRQUFRLEVBQUUsQ0FBQyxFQUFFLEtBQUssV0FBVztBQUMxQyx1QkFBTztBQUFBLGNBQ1QsQ0FBQztBQUFBLFlBQ0g7QUFBQSxZQUNBLFNBQVMsS0FBSztBQUNaLHFCQUFPQSxTQUFRLFFBQVEsRUFBRSxDQUFDLEVBQUUsS0FBSyxXQUFXO0FBQzFDLHNCQUFNO0FBQUEsY0FDUixDQUFDO0FBQUEsWUFDSDtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQ0EsZUFBT0E7QUFBQSxNQUNUO0FBQUE7QUFBQTs7O0FDdk1BO0FBQUEseURBQUFJLFNBQUE7QUFBQTtBQXdCQSxNQUFBQSxRQUFPLFVBQVUsQ0FBQ0MsVUFBU0MsYUFBWSxpQkFBaUI7QUFDdEQsWUFBSSxvQkFBb0IsQ0FBQyxnQkFBZ0IsV0FBVyxVQUFVO0FBRTlELFlBQUksVUFBVTtBQUVkLGlCQUFTLFVBQVU7QUFDakIsb0JBQVU7QUFDVixVQUFBRCxTQUFRLFlBQVk7QUFDcEIsVUFBQUEsU0FBUSxZQUFZO0FBQUEsUUFDdEI7QUFFQSxpQkFBUyxPQUFPLFNBQVM7QUFDdkIsb0JBQVUsV0FBVyxDQUFDO0FBQ3RCLGNBQUk7QUFBUyxvQkFBUTtBQUNyQixvQkFBVTtBQUNWLGNBQUksS0FBSztBQUNULGNBQUksWUFBWTtBQUNoQixjQUFJLGFBQWEsQ0FBQztBQUNsQixVQUFBQSxTQUFRLFlBQVksU0FBUyxTQUFTO0FBQ3BDLGdCQUNFLFFBQVEsV0FBVztBQUFBLFlBQ25CLFdBQVcsUUFBUSxZQUFZLEdBQy9CO0FBQ0Esa0JBQUksV0FBVyxRQUFRLFlBQVksRUFBRSxRQUFRO0FBQzNDLDBCQUFVLFFBQVEsWUFBWTtBQUFBLGNBQ2hDLE9BQU87QUFDTCxnQ0FBZ0IsYUFBYSxXQUFXLFFBQVEsWUFBWSxFQUFFLE9BQU87QUFBQSxjQUN2RTtBQUNBLHFCQUFPLFdBQVcsUUFBUSxZQUFZO0FBQUEsWUFDeEM7QUFBQSxVQUNGO0FBQ0EsVUFBQUEsU0FBUSxZQUFZLFNBQVMsU0FBUyxLQUFLO0FBQ3pDLGdCQUFJLFFBQVEsbUJBQW1CLEdBQUc7QUFFaEMsc0JBQVEsZUFBZTtBQUN2Qix5QkFBVyxRQUFRLFlBQVksSUFBSTtBQUFBLGdCQUNqQyxXQUFXO0FBQUEsZ0JBQ1gsT0FBTztBQUFBLGdCQUNQLFNBQVNDO0FBQUEsa0JBQ1AsWUFBWSxLQUFLLE1BQU0sT0FBTztBQUFBLGtCQUFHO0FBQUEsZ0JBQUM7QUFBQSxnQkFDcEMsUUFBUTtBQUFBLGNBQ1Y7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUNBLG1CQUFTLFlBQVksU0FBUztBQUM1QixrQkFBTUMsTUFBSyxRQUFRO0FBQ25CLGdCQUFJLFFBQVEsaUJBQWlCLGVBQWUsV0FBV0EsR0FBRSxFQUFFLE9BQU87QUFBQSxZQUFRLGFBQWEsaUJBQWlCLEdBQUc7QUFDekcseUJBQVdBLEdBQUUsRUFBRSxZQUFZO0FBQzNCLGtCQUFJLFFBQVEsYUFBYTtBQUN2QiwyQkFBV0EsR0FBRSxFQUFFLFNBQVM7QUFDeEIsb0JBQUksV0FBV0EsR0FBRSxFQUFFLFNBQVMsRUFBRSxXQUFXQSxHQUFFLEVBQUUsaUJBQWlCLFFBQVE7QUFDcEUsd0JBQU0sUUFBUSxJQUFJLE1BQU0sS0FBSyxVQUFVLFdBQVdBLEdBQUUsRUFBRSxLQUFLLENBQUM7QUFDNUQsd0JBQU0sUUFBUSxRQUFRO0FBQ3RCLDZCQUFXQSxHQUFFLEVBQUUsUUFBUTtBQUFBLGdCQUN6QjtBQUNBLHdCQUFRLFlBQVksV0FBV0EsR0FBRSxFQUFFLFdBQVcsV0FBV0EsR0FBRSxFQUFFLEtBQUs7QUFBQSxjQUNwRSxPQUFPO0FBQ0wsMkJBQVdBLEdBQUUsRUFBRSxTQUFTO0FBQ3hCLHlCQUFTLFdBQVdBLEdBQUUsRUFBRSxXQUFXLFdBQVdBLEdBQUUsRUFBRSxLQUFLO0FBQUEsY0FDekQ7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUNBLG1CQUFTLFVBQVVBLEtBQUk7QUFDckIsZ0JBQUksV0FBV0EsR0FBRSxFQUFFLFFBQVE7QUFDekIsa0JBQUksUUFBUSxXQUFXO0FBQ3JCLHdCQUFRLFVBQVUsV0FBV0EsR0FBRSxFQUFFLFdBQVcsV0FBV0EsR0FBRSxFQUFFLEtBQUs7QUFBQSxjQUNsRSxXQUFXLENBQUMsV0FBV0EsR0FBRSxFQUFFLGFBQWE7QUFDdEMsd0JBQVEsS0FBSyxvQ0FBb0MsV0FBV0EsR0FBRTtBQUFBLGdCQUFFLFlBQVksSUFBSTtBQUNoRix3QkFBUTtBQUFBLGtCQUNOO0FBQUEsb0RBQ0UsV0FBV0EsR0FBRSxFQUFFLFlBQ2Y7QUFBQTtBQUFBLGdCQUNKO0FBQUEsY0FDRjtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQ0EsaUJBQU9GO0FBQUEsUUFDVDtBQUVBLGlCQUFTLFNBQVMsSUFBSSxPQUFPO0FBQzNCLGtCQUFRLEtBQUssK0NBQStDLEtBQUssSUFBSTtBQUNyRSxjQUFJLFVBQVUsVUFBVSxNQUFNLFNBQVMsVUFBVTtBQUNqRCxpQkFBTyxNQUFNLElBQUksRUFBRSxRQUFRLFNBQVMsTUFBTTtBQUN4QyxvQkFBUSxLQUFLLE9BQU8sSUFBSTtBQUFBLFVBQzFCLENBQUM7QUFBQSxRQUNIO0FBRUEsaUJBQVMsZUFBZSxPQUFPLE1BQU07QUFDbkMsaUJBQU8sS0FBSyxLQUFLLFNBQVMsS0FBSztBQUM3QixtQkFBTyxpQkFBaUI7QUFBQSxVQUMxQixDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU87QUFBQSxVQUNMO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUE7QUFBQTs7O0FDeEhBO0FBQUEsNENBQUFHLFNBQUE7QUFBQTtBQUlBLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksTUFBTTtBQUNWLFVBQUksa0JBQWtCO0FBQ3RCLFVBQUksS0FBSyxJQUFJLFNBQVMsYUFBYSxFQUFFO0FBRXJDLFNBQUcsYUFBYUEsUUFBTyxRQUFRLGFBQWEsQ0FBQyxRQUFRO0FBQ25ELFlBQUlDLGNBQWEsSUFBSTtBQUNyQixZQUFJLGNBQWMsSUFBSTtBQUN0QixZQUFJLGVBQWUsSUFBSTtBQUN2QixZQUFJLFdBQVcsSUFBSSxhQUFhLFFBQU07QUFBRSxVQUFBQSxZQUFXLElBQUksQ0FBQztBQUFBLFFBQUc7QUFDM0QsWUFBSUMsV0FBVSxjQUFjLEVBQUUsU0FBbUIsQ0FBQztBQUNsRCxRQUFBQSxXQUFVLElBQUlBLFFBQU87QUFDckIsUUFBQUEsV0FBVSxnQkFBZ0JBLFVBQVNELGFBQVksWUFBWSxFQUFFLE9BQU87QUFBQSxVQUNsRSxlQUFlO0FBQUEsVUFDZjtBQUFBLFFBQ0YsQ0FBQztBQUVELGVBQU9DO0FBQUEsTUFDVDtBQUFBO0FBQUE7OztBQ3RCQTtBQUFBO0FBQUEsK0JBQUFDLFNBQUE7QUFPQSxVQUFJLFVBQVcsU0FBVUMsVUFBUztBQUNoQztBQUVBLFlBQUksS0FBSyxPQUFPO0FBQ2hCLFlBQUksU0FBUyxHQUFHO0FBQ2hCLFlBQUlDO0FBQ0osWUFBSSxVQUFVLE9BQU8sV0FBVyxhQUFhLFNBQVMsQ0FBQztBQUN2RCxZQUFJLGlCQUFpQixRQUFRLFlBQVk7QUFDekMsWUFBSSxzQkFBc0IsUUFBUSxpQkFBaUI7QUFDbkQsWUFBSSxvQkFBb0IsUUFBUSxlQUFlO0FBRS9DLGlCQUFTLE9BQU8sS0FBSyxLQUFLLE9BQU87QUFDL0IsaUJBQU8sZUFBZSxLQUFLLEtBQUs7QUFBQSxZQUM5QjtBQUFBLFlBQ0EsWUFBWTtBQUFBLFlBQ1osY0FBYztBQUFBLFlBQ2QsVUFBVTtBQUFBLFVBQ1osQ0FBQztBQUNELGlCQUFPLElBQUksR0FBRztBQUFBLFFBQ2hCO0FBQ0EsWUFBSTtBQUVGLGlCQUFPLENBQUMsR0FBRyxFQUFFO0FBQUEsUUFDZixTQUFTLEtBQUs7QUFDWixtQkFBUyxTQUFTLEtBQUssS0FBSyxPQUFPO0FBQ2pDLG1CQUFPLElBQUksR0FBRyxJQUFJO0FBQUEsVUFDcEI7QUFBQSxRQUNGO0FBRUEsaUJBQVMsS0FBSyxTQUFTLFNBQVNDLE9BQU0sYUFBYTtBQUVqRCxjQUFJLGlCQUFpQixXQUFXLFFBQVEscUJBQXFCO0FBQUEsVUFBWSxVQUFVO0FBQ25GLGNBQUksWUFBWSxPQUFPLE9BQU8sZUFBZSxTQUFTO0FBQ3RELGNBQUksVUFBVSxJQUFJLFFBQVEsZUFBZSxDQUFDLENBQUM7QUFJM0Msb0JBQVUsVUFBVSxpQkFBaUIsU0FBU0EsT0FBTSxPQUFPO0FBRTNELGlCQUFPO0FBQUEsUUFDVDtBQUNBLFFBQUFGLFNBQVEsT0FBTztBQVlmLGlCQUFTLFNBQVMsSUFBSSxLQUFLLEtBQUs7QUFDOUIsY0FBSTtBQUNGLG1CQUFPLEVBQUUsTUFBTSxVQUFVLEtBQUssR0FBRyxLQUFLLEtBQUssR0FBRyxFQUFFO0FBQUEsVUFDbEQsU0FBUyxLQUFLO0FBQ1osbUJBQU8sRUFBRSxNQUFNLFNBQVMsS0FBSyxJQUFJO0FBQUEsVUFDbkM7QUFBQSxRQUNGO0FBRUEsWUFBSSx5QkFBeUI7QUFDN0IsWUFBSSx5QkFBeUI7QUFDN0IsWUFBSSxvQkFBb0I7QUFDeEIsWUFBSSxvQkFBb0I7QUFJeEIsWUFBSSxtQkFBbUIsQ0FBQztBQU14QixpQkFBUyxZQUFZO0FBQUEsUUFBQztBQUN0QixpQkFBUyxvQkFBb0I7QUFBQSxRQUFDO0FBQzlCLGlCQUFTLDZCQUE2QjtBQUFBLFFBQUM7QUFJdkMsWUFBSSxvQkFBb0IsQ0FBQztBQUN6QiwwQkFBa0IsY0FBYyxJQUFJLFdBQVk7QUFDOUMsaUJBQU87QUFBQSxRQUNUO0FBRUEsWUFBSSxXQUFXLE9BQU87QUFDdEIsWUFBSSwwQkFBMEIsWUFBWSxTQUFTLFNBQVMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQ3ZFLFlBQUksMkJBQ0EsNEJBQTRCLE1BQzVCO0FBQUEsUUFBTyxLQUFLLHlCQUF5QixjQUFjLEdBQUc7QUFHeEQsOEJBQW9CO0FBQUEsUUFDdEI7QUFFQSxZQUFJLEtBQUssMkJBQTJCLFlBQ2xDLFVBQVUsWUFBWTtBQUFBLFFBQU8sT0FBTyxpQkFBaUI7QUFDdkQsMEJBQWtCLFlBQVksR0FBRyxjQUFjO0FBQy9DLG1DQUEyQixjQUFjO0FBQ3pDLDBCQUFrQixjQUFjO0FBQUEsVUFDOUI7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFJQSxpQkFBUyxzQkFBc0IsV0FBVztBQUN4QyxXQUFDLFFBQVEsU0FBUyxRQUFRLEVBQUUsUUFBUSxTQUFTLFFBQVE7QUFDbkQsbUJBQU8sV0FBVyxRQUFRLFNBQVMsS0FBSztBQUN0QyxxQkFBTyxLQUFLLFFBQVEsUUFBUSxHQUFHO0FBQUEsWUFDakMsQ0FBQztBQUFBLFVBQ0gsQ0FBQztBQUFBLFFBQ0g7QUFFQSxRQUFBQSxTQUFRLHNCQUFzQixTQUFTLFFBQVE7QUFDN0MsY0FBSSxPQUFPLE9BQU8sV0FBVyxjQUFjLE9BQU87QUFDbEQsaUJBQU8sT0FDSCxTQUFTO0FBQUE7QUFBQSxXQUdSLEtBQUssZUFBZSxLQUFLLFVBQVUsc0JBQ3BDO0FBQUEsUUFDTjtBQUVBLFFBQUFBLFNBQVEsT0FBTyxTQUFTLFFBQVE7QUFDOUIsY0FBSSxPQUFPLGdCQUFnQjtBQUN6QixtQkFBTyxlQUFlLFFBQVEsMEJBQTBCO0FBQUEsVUFDMUQsT0FBTztBQUNMLG1CQUFPLFlBQVk7QUFDbkIsbUJBQU8sUUFBUSxtQkFBbUIsbUJBQW1CO0FBQUEsVUFDdkQ7QUFDQSxpQkFBTyxZQUFZLE9BQU8sT0FBTyxFQUFFO0FBQ25DLGlCQUFPO0FBQUEsUUFDVDtBQU1BLFFBQUFBLFNBQVEsUUFBUSxTQUFTLEtBQUs7QUFDNUIsaUJBQU8sRUFBRSxTQUFTLElBQUk7QUFBQSxRQUN4QjtBQUVBLGlCQUFTLGNBQWMsV0FBVyxhQUFhO0FBQzdDLG1CQUFTLE9BQU8sUUFBUSxLQUFLLFNBQVMsUUFBUTtBQUM1QyxnQkFBSSxTQUFTLFNBQVMsVUFBVSxNQUFNLEdBQUcsV0FBVyxHQUFHO0FBQ3ZELGdCQUFJLE9BQU8sU0FBUyxTQUFTO0FBQzNCLHFCQUFPLE9BQU8sR0FBRztBQUFBLFlBQ25CLE9BQU87QUFDTCxrQkFBSSxTQUFTLE9BQU87QUFDcEIsa0JBQUksUUFBUSxPQUFPO0FBQ25CLGtCQUFJLFNBQ0EsT0FBTyxVQUFVLFlBQ2pCLE9BQU8sS0FBSyxPQUFPO0FBQUEsSUFBUyxHQUFHO0FBQ2pDLHVCQUFPLFlBQVksUUFBUSxNQUFNLE9BQU8sRUFBRSxLQUFLLFNBQVNHLFFBQU87QUFDN0QseUJBQU8sUUFBUUEsUUFBTyxTQUFTLE1BQU07QUFBQSxnQkFDdkMsR0FBRyxTQUFTLEtBQUs7QUFDZix5QkFBTyxTQUFTLEtBQUssU0FBUyxNQUFNO0FBQUEsZ0JBQ3RDLENBQUM7QUFBQSxjQUNIO0FBRUEscUJBQU8sWUFBWSxRQUFRLEtBQUssRUFBRSxLQUFLLFNBQVMsV0FBVztBQUl6RCx1QkFBTyxRQUFRO0FBQ2Ysd0JBQVEsTUFBTTtBQUFBLGNBQ2hCLEdBQUcsU0FBUyxPQUFPO0FBR2pCLHVCQUFPLE9BQU8sU0FBUyxPQUFPLFNBQVMsTUFBTTtBQUFBLGNBQy9DLENBQUM7QUFBQSxZQUNIO0FBQUEsVUFDRjtBQUVBLGNBQUk7QUFFSixtQkFBUyxRQUFRLFFBQVEsS0FBSztBQUM1QixxQkFBUyw2QkFBNkI7QUFDcEMscUJBQU8sSUFBSSxZQUFZLFNBQVMsU0FBUyxRQUFRO0FBQy9DLHVCQUFPLFFBQVEsS0FBSyxTQUFTLE1BQU07QUFBQSxjQUNyQyxDQUFDO0FBQUEsWUFDSDtBQUVBLG1CQUFPO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFlBYUwsa0JBQWtCLGdCQUFnQjtBQUFBLGNBQ2hDO0FBQUE7QUFBQTtBQUFBLGNBR0E7QUFBQSxZQUNGLElBQUksMkJBQTJCO0FBQUEsVUFDbkM7QUFJQSxlQUFLLFVBQVU7QUFBQSxRQUNqQjtBQUVBLDhCQUFzQixjQUFjLFNBQVM7QUFDN0Msc0JBQWMsVUFBVSxtQkFBbUIsSUFBSSxXQUFZO0FBQ3pELGlCQUFPO0FBQUEsUUFDVDtBQUNBLFFBQUFILFNBQVEsZ0JBQWdCO0FBS3hCLFFBQUFBLFNBQVEsUUFBUSxTQUFTLFNBQVMsU0FBU0UsT0FBTSxhQUFhLGFBQWE7QUFDekUsY0FBSSxnQkFBZ0I7QUFBUSwwQkFBYztBQUUxQyxjQUFJLE9BQU8sSUFBSTtBQUFBLFlBQ2IsS0FBSyxTQUFTLFNBQVNBLE9BQU0sV0FBVztBQUFBLFlBQ3hDO0FBQUEsVUFDRjtBQUVBLGlCQUFPRixTQUFRLG9CQUFvQixPQUFPLElBQ3RDLE9BQ0EsS0FBSyxLQUFLLEVBQUU7QUFBQSxVQUFLLFNBQVMsUUFBUTtBQUNoQyxtQkFBTyxPQUFPLE9BQU8sT0FBTyxRQUFRLEtBQUssS0FBSztBQUFBLFVBQ2hELENBQUM7QUFBQSxRQUNQO0FBRUEsaUJBQVMsaUJBQWlCLFNBQVNFLE9BQU0sU0FBUztBQUNoRCxjQUFJLFFBQVE7QUFFWixpQkFBTyxTQUFTLE9BQU8sUUFBUSxLQUFLO0FBQ2xDLGdCQUFJLFVBQVUsbUJBQW1CO0FBQy9CLG9CQUFNLElBQUksTUFBTSw4QkFBOEI7QUFBQSxZQUNoRDtBQUVBLGdCQUFJLFVBQVUsbUJBQW1CO0FBQy9CLGtCQUFJLFdBQVcsU0FBUztBQUN0QixzQkFBTTtBQUFBLGNBQ1I7QUFJQSxxQkFBTyxXQUFXO0FBQUEsWUFDcEI7QUFFQSxvQkFBUSxTQUFTO0FBQ2pCLG9CQUFRLE1BQU07QUFFZCxtQkFBTyxNQUFNO0FBQ1gsa0JBQUksV0FBVyxRQUFRO0FBQ3ZCLGtCQUFJLFVBQVU7QUFDWixvQkFBSSxpQkFBaUIsb0JBQW9CLFVBQVUsT0FBTztBQUMxRCxvQkFBSSxnQkFBZ0I7QUFDbEIsc0JBQUksbUJBQW1CO0FBQWtCO0FBQ3pDLHlCQUFPO0FBQUEsZ0JBQ1Q7QUFBQSxjQUNGO0FBRUEsa0JBQUksUUFBUSxXQUFXLFFBQVE7QUFHN0Isd0JBQVEsT0FBTyxRQUFRLFFBQVEsUUFBUTtBQUFBLGNBRXpDLFdBQVcsUUFBUSxXQUFXLFNBQVM7QUFDckMsb0JBQUksVUFBVSx3QkFBd0I7QUFDcEMsMEJBQVE7QUFDUix3QkFBTSxRQUFRO0FBQUEsZ0JBQ2hCO0FBRUEsd0JBQVEsa0JBQWtCLFFBQVEsR0FBRztBQUFBLGNBRXZDLFdBQVcsUUFBUSxXQUFXLFVBQVU7QUFDdEMsd0JBQVEsT0FBTyxVQUFVLFFBQVEsR0FBRztBQUFBLGNBQ3RDO0FBRUEsc0JBQVE7QUFFUixrQkFBSSxTQUFTLFNBQVMsU0FBU0EsT0FBTSxPQUFPO0FBQzVDLGtCQUFJLE9BQU8sU0FBUyxVQUFVO0FBRzVCLHdCQUFRLFFBQVEsT0FDWixvQkFDQTtBQUVKLG9CQUFJLE9BQU8sUUFBUSxrQkFBa0I7QUFDbkM7QUFBQSxnQkFDRjtBQUVBLHVCQUFPO0FBQUEsa0JBQ0wsT0FBTyxPQUFPO0FBQUEsa0JBQ2QsTUFBTSxRQUFRO0FBQUEsZ0JBQ2hCO0FBQUEsY0FFRixXQUFXLE9BQU8sU0FBUyxTQUFTO0FBQ2xDLHdCQUFRO0FBR1Isd0JBQVEsU0FBUztBQUNqQix3QkFBUSxNQUFNLE9BQU87QUFBQSxjQUN2QjtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQU1BLGlCQUFTLG9CQUFvQixVQUFVLFNBQVM7QUFDOUMsY0FBSSxTQUFTLFNBQVMsU0FBUyxRQUFRLE1BQU07QUFDN0MsY0FBSSxXQUFXRCxZQUFXO0FBR3hCLG9CQUFRLFdBQVc7QUFFbkIsZ0JBQUksUUFBUSxXQUFXLFNBQVM7QUFFOUIsa0JBQUksU0FBUyxTQUFTLFFBQVEsR0FBRztBQUcvQix3QkFBUSxTQUFTO0FBQ2pCLHdCQUFRLE1BQU1BO0FBQ2Qsb0NBQW9CLFVBQVUsT0FBTztBQUVyQyxvQkFBSSxRQUFRLFdBQVcsU0FBUztBQUc5Qix5QkFBTztBQUFBLGdCQUNUO0FBQUEsY0FDRjtBQUVBLHNCQUFRLFNBQVM7QUFDakIsc0JBQVEsTUFBTSxJQUFJO0FBQUEsZ0JBQ2hCO0FBQUEsY0FBZ0Q7QUFBQSxZQUNwRDtBQUVBLG1CQUFPO0FBQUEsVUFDVDtBQUVBLGNBQUksU0FBUyxTQUFTLFFBQVEsU0FBUyxVQUFVLFFBQVEsR0FBRztBQUU1RCxjQUFJLE9BQU8sU0FBUyxTQUFTO0FBQzNCLG9CQUFRLFNBQVM7QUFDakIsb0JBQVEsTUFBTSxPQUFPO0FBQ3JCLG9CQUFRLFdBQVc7QUFDbkIsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSxPQUFPLE9BQU87QUFFbEIsY0FBSSxDQUFFLE1BQU07QUFDVixvQkFBUSxTQUFTO0FBQ2pCLG9CQUFRLE1BQU0sSUFBSSxVQUFVLGtDQUFrQztBQUM5RCxvQkFBUSxXQUFXO0FBQ25CLG1CQUFPO0FBQUEsVUFDVDtBQUVBLGNBQUksS0FBSyxNQUFNO0FBR2Isb0JBQVEsU0FBUyxVQUFVLElBQUksS0FBSztBQUdwQyxvQkFBUSxPQUFPLFNBQVM7QUFReEIsZ0JBQUksUUFBUSxXQUFXLFVBQVU7QUFDL0Isc0JBQVEsU0FBUztBQUNqQixzQkFBUSxNQUFNQTtBQUFBLFlBQ2hCO0FBQUEsVUFFRixPQUFPO0FBRUwsbUJBQU87QUFBQSxVQUNUO0FBSUEsa0JBQVEsV0FBVztBQUNuQixpQkFBTztBQUFBLFFBQ1Q7QUFJQSw4QkFBc0IsRUFBRTtBQUV4QixlQUFPLElBQUksbUJBQW1CLFdBQVc7QUFPekMsV0FBRyxjQUFjLElBQUksV0FBVztBQUM5QixpQkFBTztBQUFBLFFBQ1Q7QUFFQSxXQUFHLFdBQVcsV0FBVztBQUN2QixpQkFBTztBQUFBLFFBQ1Q7QUFFQSxpQkFBUyxhQUFhLE1BQU07QUFDMUIsY0FBSSxRQUFRLEVBQUUsUUFBUSxLQUFLLENBQUMsRUFBRTtBQUU5QixjQUFJLEtBQUssTUFBTTtBQUNiLGtCQUFNLFdBQVcsS0FBSyxDQUFDO0FBQUEsVUFDekI7QUFFQSxjQUFJLEtBQUssTUFBTTtBQUNiLGtCQUFNLGFBQWEsS0FBSyxDQUFDO0FBQ3pCLGtCQUFNLFdBQVcsS0FBSyxDQUFDO0FBQUEsVUFDekI7QUFFQSxlQUFLLFdBQVcsS0FBSyxLQUFLO0FBQUEsUUFDNUI7QUFFQSxpQkFBUyxjQUFjLE9BQU87QUFDNUIsY0FBSSxTQUFTLE1BQU0sY0FBYyxDQUFDO0FBQ2xDLGlCQUFPLE9BQU87QUFDZCxpQkFBTyxPQUFPO0FBQ2QsZ0JBQU0sYUFBYTtBQUFBLFFBQ3JCO0FBRUEsaUJBQVMsUUFBUSxhQUFhO0FBSTVCLGVBQUssYUFBYSxDQUFDLEVBQUUsUUFBUSxPQUFPLENBQUM7QUFDckMsc0JBQVksUUFBUSxjQUFjLElBQUk7QUFDdEMsZUFBSyxNQUFNLElBQUk7QUFBQSxRQUNqQjtBQUVBLFFBQUFELFNBQVEsT0FBTyxTQUFTLFFBQVE7QUFDOUIsY0FBSSxPQUFPLENBQUM7QUFDWixtQkFBUyxPQUFPLFFBQVE7QUFDdEIsaUJBQUssS0FBSyxHQUFHO0FBQUEsVUFDZjtBQUNBLGVBQUssUUFBUTtBQUliLGlCQUFPLFNBQVMsT0FBTztBQUNyQixtQkFBTyxLQUFLLFFBQVE7QUFDbEIsa0JBQUlJLE9BQU0sS0FBSyxJQUFJO0FBQ25CLGtCQUFJQSxRQUFPLFFBQVE7QUFDakIscUJBQUssUUFBUUE7QUFDYixxQkFBSyxPQUFPO0FBQ1osdUJBQU87QUFBQSxjQUNUO0FBQUEsWUFDRjtBQUtBLGlCQUFLLE9BQU87QUFDWixtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBRUEsaUJBQVMsT0FBTyxVQUFVO0FBQ3hCLGNBQUksVUFBVTtBQUNaLGdCQUFJLGlCQUFpQixTQUFTLGNBQWM7QUFDNUMsZ0JBQUksZ0JBQWdCO0FBQ2xCLHFCQUFPLGVBQWUsS0FBSyxRQUFRO0FBQUEsWUFDckM7QUFFQSxnQkFBSSxPQUFPLFNBQVMsU0FBUyxZQUFZO0FBQ3ZDLHFCQUFPO0FBQUEsWUFDVDtBQUVBLGdCQUFJLENBQUMsTUFBTSxTQUFTLE1BQU0sR0FBRztBQUMzQixrQkFBSSxJQUFJLElBQUksT0FBTyxTQUFTQyxRQUFPO0FBQ2pDLHVCQUFPLEVBQUUsSUFBSSxTQUFTLFFBQVE7QUFDNUIsc0JBQUksT0FBTyxLQUFLLFVBQVUsQ0FBQyxHQUFHO0FBQzVCLG9CQUFBQSxNQUFLLFFBQVEsU0FBUyxDQUFDO0FBQ3ZCLG9CQUFBQSxNQUFLLE9BQU87QUFDWiwyQkFBT0E7QUFBQSxrQkFDVDtBQUFBLGdCQUNGO0FBRUEsZ0JBQUFBLE1BQUssUUFBUUo7QUFDYixnQkFBQUksTUFBSyxPQUFPO0FBRVosdUJBQU9BO0FBQUEsY0FDVDtBQUVBLHFCQUFPLEtBQUssT0FBTztBQUFBLFlBQ3JCO0FBQUEsVUFDRjtBQUdBLGlCQUFPLEVBQUUsTUFBTSxXQUFXO0FBQUEsUUFDNUI7QUFDQSxRQUFBTCxTQUFRLFNBQVM7QUFFakIsaUJBQVMsYUFBYTtBQUNwQixpQkFBTyxFQUFFLE9BQU9DLFlBQVcsTUFBTSxLQUFLO0FBQUEsUUFDeEM7QUFFQSxnQkFBUSxZQUFZO0FBQUEsVUFDbEIsYUFBYTtBQUFBLFVBRWIsT0FBTyxTQUFTLGVBQWU7QUFDN0IsaUJBQUssT0FBTztBQUNaLGlCQUFLLE9BQU87QUFHWixpQkFBSyxPQUFPLEtBQUssUUFBUUE7QUFDekIsaUJBQUssT0FBTztBQUNaLGlCQUFLLFdBQVc7QUFFaEIsaUJBQUssU0FBUztBQUNkLGlCQUFLLE1BQU1BO0FBRVgsaUJBQUssV0FBVyxRQUFRLGFBQWE7QUFFckMsZ0JBQUksQ0FBQyxlQUFlO0FBQ2xCLHVCQUFTLFFBQVEsTUFBTTtBQUVyQixvQkFBSSxLQUFLLE9BQU8sQ0FBQyxNQUFNLE9BQ25CLE9BQU8sS0FBSyxNQUFNLElBQUksS0FDdEIsQ0FBQztBQUFBLGdCQUFNLENBQUMsS0FBSyxNQUFNLENBQUMsQ0FBQyxHQUFHO0FBQzFCLHVCQUFLLElBQUksSUFBSUE7QUFBQSxnQkFDZjtBQUFBLGNBQ0Y7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFVBRUEsTUFBTSxXQUFXO0FBQ2YsaUJBQUssT0FBTztBQUVaLGdCQUFJLFlBQVksS0FBSyxXQUFXLENBQUM7QUFDakMsZ0JBQUksYUFBYSxVQUFVO0FBQzNCLGdCQUFJLFdBQVcsU0FBUyxTQUFTO0FBQy9CLG9CQUFNLFdBQVc7QUFBQSxZQUNuQjtBQUVBLG1CQUFPLEtBQUs7QUFBQSxVQUNkO0FBQUEsVUFFQSxtQkFBbUIsU0FBUyxXQUFXO0FBQ3JDLGdCQUFJLEtBQUssTUFBTTtBQUNiLG9CQUFNO0FBQUEsWUFDUjtBQUVBLGdCQUFJLFVBQVU7QUFDZCxxQkFBUyxPQUFPLEtBQUssUUFBUTtBQUMzQixxQkFBTyxPQUFPO0FBQ2QscUJBQU8sTUFBTTtBQUNiLHNCQUFRLE9BQU87QUFFZixrQkFBSSxRQUFRO0FBR1Ysd0JBQVEsU0FBUztBQUNqQix3QkFBUSxNQUFNQTtBQUFBLGNBQ2hCO0FBRUEscUJBQU8sQ0FBQyxDQUFFO0FBQUEsWUFDWjtBQUVBLHFCQUFTLElBQUksS0FBSyxXQUFXLFNBQVMsR0FBRyxLQUFLLEdBQUcsRUFBRSxHQUFHO0FBQ3BELGtCQUFJLFFBQVEsS0FBSyxXQUFXLENBQUM7QUFDN0Isa0JBQUksU0FBUyxNQUFNO0FBRW5CLGtCQUFJLE1BQU0sV0FBVyxRQUFRO0FBSTNCLHVCQUFPLE9BQU8sS0FBSztBQUFBLGNBQ3JCO0FBRUEsa0JBQUksTUFBTSxVQUFVLEtBQUssTUFBTTtBQUM3QixvQkFBSSxXQUFXLE9BQU8sS0FBSyxPQUFPLFVBQVU7QUFDNUMsb0JBQUksYUFBYSxPQUFPLEtBQUssT0FBTyxZQUFZO0FBRWhELG9CQUFJLFlBQVksWUFBWTtBQUMxQixzQkFBSSxLQUFLLE9BQU8sTUFBTSxVQUFVO0FBQzlCLDJCQUFPLE9BQU8sTUFBTSxVQUFVLElBQUk7QUFBQSxrQkFDcEMsV0FBVyxLQUFLLE9BQU8sTUFBTSxZQUFZO0FBQ3ZDLDJCQUFPLE9BQU8sTUFBTSxVQUFVO0FBQUEsa0JBQ2hDO0FBQUEsZ0JBRUYsV0FBVyxVQUFVO0FBQ25CLHNCQUFJLEtBQUssT0FBTyxNQUFNLFVBQVU7QUFDOUIsMkJBQU8sT0FBTyxNQUFNLFVBQVUsSUFBSTtBQUFBLGtCQUNwQztBQUFBLGdCQUVGLFdBQVcsWUFBWTtBQUNyQixzQkFBSSxLQUFLLE9BQU8sTUFBTSxZQUFZO0FBQ2hDLDJCQUFPLE9BQU8sTUFBTSxVQUFVO0FBQUEsa0JBQ2hDO0FBQUEsZ0JBRUYsT0FBTztBQUNMLHdCQUFNLElBQUksTUFBTSx3Q0FBd0M7QUFBQSxnQkFDMUQ7QUFBQSxjQUNGO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxVQUVBLFFBQVEsU0FBUyxNQUFNLEtBQUs7QUFDMUIscUJBQVMsSUFBSSxLQUFLLFdBQVcsU0FBUyxHQUFHLEtBQUssR0FBRyxFQUFFLEdBQUc7QUFDcEQsa0JBQUksUUFBUSxLQUFLLFdBQVcsQ0FBQztBQUM3QixrQkFBSSxNQUFNLFVBQVUsS0FBSyxRQUNyQixPQUFPLEtBQUssT0FBTyxZQUFZO0FBQUEsY0FDL0IsS0FBSyxPQUFPLE1BQU0sWUFBWTtBQUNoQyxvQkFBSSxlQUFlO0FBQ25CO0FBQUEsY0FDRjtBQUFBLFlBQ0Y7QUFFQSxnQkFBSSxpQkFDQyxTQUFTLFdBQ1QsU0FBUyxlQUNWO0FBQUEsWUFBYSxVQUFVLE9BQ3ZCLE9BQU8sYUFBYSxZQUFZO0FBR2xDLDZCQUFlO0FBQUEsWUFDakI7QUFFQSxnQkFBSSxTQUFTLGVBQWUsYUFBYSxhQUFhLENBQUM7QUFDdkQsbUJBQU8sT0FBTztBQUNkLG1CQUFPLE1BQU07QUFFYixnQkFBSSxjQUFjO0FBQ2hCLG1CQUFLLFNBQVM7QUFDZCxtQkFBSyxPQUFPLGFBQWE7QUFDekIscUJBQU87QUFBQSxZQUNUO0FBRUEsbUJBQU8sS0FBSyxTQUFTLE1BQU07QUFBQSxVQUM3QjtBQUFBLFVBRUEsVUFBVSxTQUFTLFFBQVEsVUFBVTtBQUNuQyxnQkFBSSxPQUFPLFNBQVMsU0FBUztBQUMzQixvQkFBTSxPQUFPO0FBQUEsWUFDZjtBQUVBLGdCQUFJLE9BQU8sU0FBUyxXQUNoQixPQUFPLFNBQVMsWUFBWTtBQUM5QixtQkFBSyxPQUFPLE9BQU87QUFBQSxZQUNyQixXQUFXLE9BQU8sU0FBUyxVQUFVO0FBQ25DLG1CQUFLLE9BQU8sS0FBSyxNQUFNLE9BQU87QUFDOUIsbUJBQUssU0FBUztBQUNkLG1CQUFLLE9BQU87QUFBQSxZQUNkLFdBQVcsT0FBTyxTQUFTLFlBQVksVUFBVTtBQUMvQyxtQkFBSyxPQUFPO0FBQUEsWUFDZDtBQUVBLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFVBRUEsUUFBUSxTQUFTLFlBQVk7QUFDM0IscUJBQVMsSUFBSSxLQUFLLFdBQVcsU0FBUyxHQUFHLEtBQUssR0FBRyxFQUFFLEdBQUc7QUFDcEQsa0JBQUksUUFBUSxLQUFLLFdBQVcsQ0FBQztBQUM3QixrQkFBSSxNQUFNLGVBQWUsWUFBWTtBQUNuQyxxQkFBSyxTQUFTLE1BQU0sWUFBWSxNQUFNLFFBQVE7QUFDOUMsOEJBQWMsS0FBSztBQUNuQix1QkFBTztBQUFBLGNBQ1Q7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFVBRUEsU0FBUyxTQUFTLFFBQVE7QUFDeEIscUJBQVMsSUFBSSxLQUFLLFdBQVcsU0FBUyxHQUFHLEtBQUssR0FBRyxFQUFFLEdBQUc7QUFDcEQsa0JBQUksUUFBUSxLQUFLLFdBQVcsQ0FBQztBQUM3QixrQkFBSSxNQUFNLFdBQVcsUUFBUTtBQUMzQixvQkFBSSxTQUFTLE1BQU07QUFDbkIsb0JBQUksT0FBTyxTQUFTLFNBQVM7QUFDM0Isc0JBQUksU0FBUyxPQUFPO0FBQ3BCLGdDQUFjLEtBQUs7QUFBQSxnQkFDckI7QUFDQSx1QkFBTztBQUFBLGNBQ1Q7QUFBQSxZQUNGO0FBSUEsa0JBQU0sSUFBSSxNQUFNLHVCQUF1QjtBQUFBLFVBQ3pDO0FBQUEsVUFFQSxlQUFlLFNBQVMsVUFBVSxZQUFZLFNBQVM7QUFDckQsaUJBQUssV0FBVztBQUFBLGNBQ2QsVUFBVSxPQUFPLFFBQVE7QUFBQSxjQUN6QjtBQUFBLGNBQ0E7QUFBQSxZQUNGO0FBRUEsZ0JBQUksS0FBSyxXQUFXLFFBQVE7QUFHMUIsbUJBQUssTUFBTUE7QUFBQSxZQUNiO0FBRUEsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQU1BLGVBQU9EO0FBQUEsTUFFVDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsUUFLRSxPQUFPRCxZQUFXLFdBQVdBLFFBQU8sVUFBVSxDQUFDO0FBQUEsTUFDakQ7QUFFQSxVQUFJO0FBQ0YsNkJBQXFCO0FBQUEsTUFDdkIsU0FBUyxzQkFBc0I7QUFVN0IsaUJBQVMsS0FBSyx3QkFBd0IsRUFBRSxPQUFPO0FBQUEsTUFDakQ7QUFBQTtBQUFBOzs7QUNydEJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7O0FDL0NBLG9DQUFPO0FBQ1AsTUFBQU8sa0JBQU87OztBQ0FQLE1BQU0sVUFBVyxXQUFBO0FBRWYsV0FBTyxTQUFTLEdBQUcsTUFBTSxNQUFNO0VBQ2pDLEVBQUU7QUFDRixNQUFBLHVCQUFlOzs7QUNBVCxXQUFVLFlBQVksTUFBUztBQUNuQyxVQUFNLE9BQU8sT0FBTztBQUNwQixRQUFJLFNBQVM7QUFBVSxhQUFPO0FBQzlCLFFBQUksTUFBTSxRQUFRLElBQUk7QUFBRyxhQUFPO0FBQ2hDLFFBQUksUUFBUTtBQUFNLGFBQU87QUFDekIsUUFBSSxnQkFBZ0I7QUFBTSxhQUFPO0FBQ2pDLFFBQUksZ0JBQWdCO0FBQVEsYUFBTztBQUNuQyxXQUFPO0VBQ1Q7QUFFTSxXQUFVLFNBQVMsS0FBWTtBQUNuQyxXQUFPLE9BQU8sUUFBUTtFQUN4QjtBQUVNLFdBQVUsU0FBUyxLQUFZO0FBQ25DLFdBQU8sWUFBWSxHQUFHLE1BQU07RUFDOUI7QUFFTSxXQUFVLFdBQVcsS0FBWTtBQUNyQyxVQUFNLFdBQVcsWUFBWSxHQUFHO0FBQ2hDLFdBQU8sYUFBYTtFQUN0QjtBQWtCTSxXQUFVLFFBQVEsR0FBVTtBQUNoQyxZQUFRLE9BQU8sVUFBVSxTQUFTLEtBQUssQ0FBQyxHQUFHO01BQ3pDLEtBQUs7QUFDSCxlQUFPO01BQ1QsS0FBSztBQUNILGVBQU87TUFDVCxLQUFLO0FBQ0gsZUFBTztNQUNUO0FBQ0UsZUFBTyxhQUFhLEdBQUcsS0FBSzs7RUFFbEM7QUFFTSxXQUFVLGFBQWlDLEdBQVksTUFBTztBQUNsRSxRQUFJO0FBQ0YsYUFBTyxhQUFhO2FBQ2IsSUFBSTtBQUNYLGFBQU87O0VBRVg7QUF5Qk0sV0FBVSxPQUFJO0VBQVU7OztBQ3BFdkIsTUFBZSxZQUFmLGNBQWlDLE1BQU07QUFBQSxJQUk1QyxZQUFZLFNBQWlCLE9BQWdCO0FBQzNDLFlBQU0sT0FBTztBQUNiLFVBQUksT0FBTztBQUNULGFBQUssUUFBUTtBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVPLE1BQWUsZ0JBQWYsY0FBcUMsVUFBVTtBQUFBLElBQS9DO0FBQUE7QUFDTCxrQkFBTztBQUFBO0FBQUEsRUFDVDtBQUVPLE1BQWUsWUFBZixjQUFpQyxVQUFVO0FBQUEsSUFBM0M7QUFBQTtBQUNMLGtCQUFPO0FBQUE7QUFBQSxFQUNUO0FBT08sTUFBTSxtQkFBTixjQUErQixVQUFVO0FBQUEsSUFBekM7QUFBQTtBQUNMLGtCQUFPO0FBQUE7QUFBQSxFQUNUO0FBS08sTUFBTSx1QkFBTixjQUFtQyxjQUFjO0FBQUEsSUFBakQ7QUFBQTtBQUNMLGtCQUFPO0FBQUE7QUFBQSxFQUNUO0FBaUJPLE1BQU0sY0FBTixjQUEwQixjQUFjO0FBQUEsSUFBeEM7QUFBQTtBQUNMLGtCQUFPO0FBQUE7QUFBQSxFQUNUOzs7QUN6RU8sTUFBTSxnQkFBZ0I7QUFDdEIsTUFBTSxtQkFBbUI7QUFDekIsTUFBTSxnQ0FBZ0M7QUFVdEMsTUFBTSxZQUFzQjtBQUFBLElBQ2pDLFVBQVU7QUFBQSxJQUNWLE1BQU07QUFBQSxJQUNOLFNBQVM7QUFBQSxFQUNYOzs7QUNIQSxNQUFNLG1CQUFOLE1BQTBDO0FBQUEsSUFBMUM7QUFXRTtBQUFBO0FBQUE7QUFBQTtBQUFBLFdBQVEsZ0JBQTRCLENBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBSzlCLGlCQUFpQixVQUEwQjtBQUNoRCxZQUFNLFVBQVUsS0FBSyxjQUFjLFNBQVMsUUFBUTtBQUNwRCxVQUFJLFNBQVM7QUFDWCxlQUFPLGNBQWMsSUFBSSw4Q0FBOEM7QUFBQSxNQUN6RTtBQUNBLFdBQUssY0FBYyxLQUFLLFFBQVE7QUFBQSxJQUNsQztBQUFBLElBRU8sZUFBZSxVQUEwQjtBQUU5QyxZQUFNLGdCQUFnQixLQUFLLGNBQWMsUUFBUSxRQUFRO0FBQ3pELFVBQUksa0JBQWtCLElBQUk7QUFDeEIsZUFBTyxjQUFjLElBQUksZ0NBQWdDO0FBQUEsTUFDM0Q7QUFFQSxXQUFLLGNBQWMsT0FBTyxlQUFlLENBQUM7QUFBQSxJQUU1QztBQUFBLElBRU8saUJBQWlCLE9BQWtCO0FBQ3hDLFdBQUssY0FBYyxRQUFRLENBQUMsZUFBZTtBQUN6QyxZQUFJLE9BQU8sZUFBZSxZQUFZO0FBQ3BDLGNBQUk7QUFDRix1QkFBVyxLQUFLO0FBQUEsVUFDbEIsU0FBUyxPQUFPO0FBQ2QsMEJBQWM7QUFBQSxjQUNaLHVEQUF1RDtBQUFBLFlBQ3pEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsRUFDRjs7O0FDdkRBLHVCQUFRLFlBQVksQ0FBQztBQUNyQix1QkFBUSxlQUFlO0FBQ3ZCLHVCQUFRLDBCQUEwQjtBQUNsQyx1QkFBUSxhQUFhLENBQUM7QUFDdEIsdUJBQVEsNEJBQTRCO0FBRXBDLHVCQUFRLG1CQUFtQixJQUFJLGlCQUFpQjtBQUVoRCx1QkFBUSxXQUFXLENBQUM7QUFFcEIsdUJBQVEsMEJBQTBCO0FBRWxDLHVCQUFRLGdCQUFnQixNQUFrQztBQUN4RCxXQUFPLHFCQUFRO0FBQUEsRUFDakI7QUFFTyxNQUFNLEVBQUUsV0FBVyxJQUFJO0FBQzlCLE1BQU9DLHdCQUFROzs7QUN2QmYsTUFBSTtBQUVHLFdBQVMsS0FBSyxLQUFhO0FBQ2hDLFFBQUksTUFBd0I7QUFDMUI7QUFBQSxJQUNGO0FBQ0EsUUFBSSwyQkFBMkIsUUFBVztBQUN4QywrQkFBeUIsT0FBTyxjQUFjLFNBQVM7QUFBQSxJQUN6RDtBQUNBLFFBQUksd0JBQXdCO0FBQzFCLG9CQUFjLEtBQUssZ0JBQWdCLEdBQUc7QUFBQSxJQUN4QztBQUFBLEVBQ0Y7OztBQ1pBLE1BQU0sZUFBZTtBQUNyQixNQUFNLFVBQU4sTUFBTSxTQUFRO0FBQUE7QUFBQSxJQU9aLFlBQVksU0FBaUI7QUFON0IsbUJBQWdCO0FBQ2hCLG1CQUFnQjtBQUNoQixzQkFBbUI7QUFDbkIsbUJBQWdCO0FBSWQsZ0JBQVUsT0FBTyxPQUFPO0FBQ3hCO0FBQUEsUUFDRSxLQUFLLFFBQVE7QUFBQSxRQUNiLEtBQUssUUFBUTtBQUFBLFFBQ2IsS0FBSyxXQUFXO0FBQUEsUUFDaEIsS0FBSyxRQUFRO0FBQUEsTUFDZixJQUFJLFFBQVEsTUFBTSxHQUFHLEVBQUUsSUFBSSxDQUFDLE1BQU07QUFDaEMsY0FBTSxTQUFTLGFBQWEsS0FBSyxDQUFDO0FBQ2xDLFlBQUksVUFBVSxPQUFPLFNBQVMsR0FBRztBQUMvQixpQkFBTyxDQUFDLE9BQU8sQ0FBQztBQUFBLFFBQ2xCO0FBRUEsZUFBTztBQUFBLE1BQ1QsQ0FBQztBQUFBLElBQ0g7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFPQSxHQUFHLFNBQW9DO0FBQ3JDLFVBQUksT0FBTyxZQUFZLFVBQVU7QUFDL0Isa0JBQVUsSUFBSSxTQUFRLE9BQU87QUFBQSxNQUMvQjtBQUVBLFVBQUksS0FBSyxRQUFRLFFBQVEsT0FBTztBQUM5QixlQUFPO0FBQUEsTUFDVCxXQUFXLEtBQUssUUFBUSxRQUFRLE9BQU87QUFDckMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLEtBQUssUUFBUSxRQUFRLE9BQU87QUFDOUIsZUFBTztBQUFBLE1BQ1QsV0FBVyxLQUFLLFFBQVEsUUFBUSxPQUFPO0FBQ3JDLGVBQU87QUFBQSxNQUNUO0FBRUEsVUFBSSxLQUFLLFdBQVcsUUFBUSxVQUFVO0FBQ3BDLGVBQU87QUFBQSxNQUNULFdBQVcsS0FBSyxXQUFXLFFBQVEsVUFBVTtBQUMzQyxlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksS0FBSyxRQUFRLFFBQVEsT0FBTztBQUM5QixlQUFPO0FBQUEsTUFDVCxXQUFXLEtBQUssUUFBUSxRQUFRLE9BQU87QUFDckMsZUFBTztBQUFBLE1BQ1Q7QUFHQSxhQUFPO0FBQUEsSUFDVDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU9BLEdBQUcsU0FBb0M7QUFDckMsVUFBSSxPQUFPLFlBQVksVUFBVTtBQUMvQixrQkFBVSxJQUFJLFNBQVEsT0FBTztBQUFBLE1BQy9CO0FBRUEsYUFDRSxLQUFLLFVBQVUsUUFBUSxTQUN2QixLQUFLLFVBQVUsUUFBUSxTQUN2QjtBQUFBLE1BQUssYUFBYSxRQUFRLFlBQzFCLEtBQUssVUFBVSxRQUFRO0FBQUEsSUFFM0I7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFPQSxHQUFHLFNBQW9DO0FBQ3JDLFVBQUksS0FBSyxHQUFHLE9BQU8sR0FBRztBQUNwQixlQUFPO0FBQUEsTUFDVDtBQUVBLGFBQU8sQ0FBQyxLQUFLLEdBQUcsT0FBTztBQUFBLElBQ3pCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBT0EsSUFBSSxTQUFvQztBQUN0QyxhQUFPLEtBQUssR0FBRyxPQUFPLEtBQUssS0FBSyxHQUFHLE9BQU87QUFBQSxJQUM1QztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU9BLElBQUksU0FBb0M7QUFDdEMsYUFBTyxLQUFLLEdBQUcsT0FBTyxLQUFLLEtBQUssR0FBRyxPQUFPO0FBQUEsSUFDNUM7QUFBQSxFQUNGO0FBSU8sTUFBTSxhQUFhLElBQUksUUFBUSxLQUFLO0FBQ3BDLE1BQU0sYUFBYSxJQUFJLFFBQVEsS0FBSztBQUNwQyxNQUFNLGFBQWEsSUFBSSxRQUFRLEtBQUs7QUFDcEMsTUFBTSxjQUFjLElBQUksUUFBUSxNQUFNO0FBQ3RDLE1BQU0sY0FBYyxJQUFJLFFBQVEsTUFBTTs7O0FDbEh0QyxXQUFTLFlBQ2QsT0FDQSxXQUNBLFNBUU07QUFDTixVQUFNLEVBQUUsYUFBYSxXQUFXLFlBQVksVUFBVSxVQUFVLElBQzlEO0FBQUEscUJBQVcsQ0FBQztBQUNkLGtCQUFjLE1BQU0sZ0RBQWdEO0FBQ3BFLGtCQUFjLE1BQU0sR0FBRyxzQ0FBTyxTQUFPO0FBQUEsSUFBSyxzQ0FBTyxNQUFPO0FBQ3hELFVBQU0sUUFBUSxTQUFTLE1BQU0sS0FBSyxJQUM5QixLQUFLLFVBQVUsTUFBTSxLQUFLLElBQzFCLE1BQU07QUFDVixRQUFJO0FBQ0YsZ0JBQVUsZ0JBQWdCLE9BQU8saUNBQzVCO0FBQUEsTUFENEI7QUFBQSxRQUUvQixjQUFjO0FBQUEsUUFDZCxhQUFhO0FBQUEsUUFDYjtBQUFBLFFBQ0E7QUFBQSxNQUNGLEVBQUM7QUFBQSxJQUNILFNBQVNDLFFBQU87QUFDZCxvQkFBYyxNQUFNLHNCQUFzQkEsTUFBSztBQUFBLElBQ2pEO0FBQUEsRUFDRjtBQUVPLFdBQVMsa0JBQ2QsT0FDQSxXQUNBLFVBQVUsV0FDVixhQUNBLE9BQ0E7QUFDQSxXQUFPLFlBQVksT0FBTyxXQUFXO0FBQUEsTUFDbkM7QUFBQSxNQUNBO0FBQUEsTUFDQSx3QkFBd0IsTUFBTTtBQUFBLElBQ2hDLENBQUM7QUFBQSxFQUNIOzs7QUNwQ08sV0FBUyxpQkFDZCxNQUNBLFVBQ0EsVUFDQSxVQUFvQixXQUNqQjtBQUNILFFBQUksQ0FBQyxXQUFXLFFBQVE7QUFBRyxhQUFPO0FBQ2xDLFdBQU8sYUFBYSxjQUFjLE1BQU0sVUFBVSxVQUFVLE9BQU87QUFBQSxFQUNyRTtBQUNBLFdBQVMsYUFDUCxZQUF1QixrQkFDdkIsTUFDQSxVQUNBLFVBQ0EsU0FDQTtBQUNBLFdBQU8sU0FBUyxxQkFBcUIsTUFBTTtBQUN6QyxVQUFJO0FBQ0YsZUFBTyxTQUFTLE1BQU0sTUFBTSxJQUFJO0FBQUEsTUFDbEMsU0FBUyxPQUFPO0FBQ2QsY0FBTSxVQUFVLEdBQUcsYUFBSSxPQUFNLGFBQU07QUFDbkMsWUFDRSxTQUFTLFNBQVMsYUFDbEIsT0FBTyxTQUFTLFlBQVksWUFDNUI7QUFDQSxtQkFBUztBQUFBLFlBQ1AsUUFBUSxnQkFBUyxNQUFJLGdCQUFlLGdCQUFPO0FBQUEsWUFBSyxhQUFNO0FBQUEsWUFDdEQ7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUNBLGNBQU0sTUFDSixjQUFjLG1CQUNWLElBQUkscUJBQXFCO0FBQUEsUUFBUyxNQUFNLEtBQUssSUFDN0MsSUFBSSxpQkFBaUIsU0FBUyxNQUFNLEtBQUs7QUFDL0Msc0JBQWMsSUFBSSxhQUFhLGNBQVEsR0FBRztBQUMxQyxvQkFBWSxLQUFLLFNBQVMsWUFBWTtBQUFBLFVBQ3BDO0FBQUEsVUFDQSx3QkFBd0IsU0FBUztBQUFBLFVBQ2pDLHFCQUFxQixTQUFTO0FBQUEsUUFDaEMsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNPLFdBQVMsa0JBQ2QsTUFDQSxVQUNBLFVBQ0EsVUFBb0IsV0FDakI7QUFDSCxRQUFJLENBQUMsV0FBVyxRQUFRO0FBQUcsYUFBTztBQUNsQyxXQUFPLGFBQWEsa0JBQWtCLE1BQU0sVUFBVSxVQUFVLE9BQU87QUFBQSxFQUN6RTs7O0FDNURPLE1BQU0sV0FBTixNQUFlO0FBQUEsSUFDcEIsWUFDVSxRQUNTLGNBQ2pCO0FBRlE7QUFDUztBQWtDbkI7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLGlDQUFzQixDQUFDLFVBQWlCO0FBQ3RDLFlBQ0UsUUFBUSxLQUFLLEtBQ2IsTUFBTSxTQUFTLFFBQVE7QUFBQSxRQUN2QixTQUFTLE1BQU0sT0FBTyxLQUN0QixTQUFTLE1BQU0sS0FBSyxHQUNwQjtBQUNBLGVBQUssYUFBYSxFQUFFLHNCQUFzQjtBQUFBLFlBQ3hDLE1BQU0sTUFBTTtBQUFBLFlBQ1osU0FBUyxNQUFNO0FBQUEsWUFDZixPQUFPLE1BQU07QUFBQSxVQUNmLENBQUM7QUFDRDtBQUFBLFFBQ0Y7QUFDQSxhQUFLLDBDQUEwQyxZQUFLLFVBQVUsS0FBSyxFQUFHO0FBQUEsTUFDeEU7QUFFQSxpQ0FBc0IsQ0FBQyxRQUF3QjtBQUM3QyxZQUFJLE1BQU0sS0FBSyxhQUFhLEVBQUUsc0JBQXNCLEdBQUc7QUFDdkQsWUFBSSxDQUFDLEtBQUs7QUFDUixnQkFBTSxLQUFLLGFBQWEsRUFBRTtBQUFBLFlBQ3hCLFFBQVE7QUFBQSxVQUNWO0FBQUEsUUFDRjtBQUNBLGVBQU87QUFBQSxNQUNUO0FBekRFLFdBQUssU0FBUztBQUNkLFdBQUssZUFBZTtBQUFBLElBQ3RCO0FBQUEsSUFFTyxPQUFPLFFBQXVCO0FBQ25DLFdBQUssU0FBUztBQUFBLElBQ2hCO0FBQUEsRUFvREY7OztBQ3hETyxNQUFNLGFBQU4sTUFBTSxXQUFnQztBQUFBLElBSzNDLFlBQVksUUFBd0I7QUFDbEMsV0FBSyxTQUFTO0FBQ2QsV0FBSyxLQUFLLCtCQUErQixXQUFVO0FBQUEsSUFDckQ7QUFBQSxJQUVBLFNBQWU7QUFDYixXQUFLLE9BQU8sT0FBTyxjQUFjLElBQUk7QUFBQSxJQUN2QztBQUFBLElBRUEsUUFBYztBQUNaLFdBQUssT0FBTyxPQUFPLGFBQWEsSUFBSTtBQUFBLElBQ3RDO0FBQUEsSUFFQSxPQUFhO0FBQ1gsV0FBSyxPQUFPLE9BQU8sWUFBWSxJQUFJO0FBQUEsSUFDckM7QUFBQSxFQUNGO0FBcEJFLEVBRFcsV0FDSixRQUFnQjtBQURsQixNQUFNLFlBQU47OztBQ0xBLE1BQU0saUJBQU4sTUFBZ0Q7QUFBQSxJQUtyRCxZQUNFLFFBQ0EsV0FDQSxTQUNBO0FBQ0EsV0FBSyxTQUFTO0FBQ2QsV0FBSyxZQUFZO0FBQ2pCLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsRUFDRjtBQUVPLE1BQU0sbUJBQU4sTUFBb0Q7QUFBQSxJQUt6RCxZQUNFLFdBQ0EsU0FDQTtBQUNBLFdBQUssWUFBWTtBQUNqQixXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7OztBQy9CTyxNQUFNLGNBQU4sTUFBd0M7QUFBQSxJQUk3QyxZQUNFLElBQ0EsV0FDQSxTQUNBO0FBQ0EsV0FBSyxLQUFLO0FBQ1YsV0FBSyxTQUFTLElBQUksaUJBQWlCLFdBQVcsT0FBTztBQUFBLElBQ3ZEO0FBQUEsRUFDRjs7O0FDRkEsTUFBcUIsVUFBckIsTUFBNkI7QUFBQSxJQU0zQixZQUFZLE1BQWMsSUFBWSxXQUFpQjtBQUNyRCxXQUFLLFFBQVE7QUFDYixXQUFLLGNBQWMsTUFBTTtBQUN6QixXQUFLLFFBQVE7QUFDYixXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLElBRVEsZ0JBQWdCO0FBQ3RCLFVBQUksQ0FBQyxLQUFLLFVBQVU7QUFDbEIsYUFBSyxXQUFXLEtBQUssTUFBTSxjQUFjLEtBQUssT0FBTyxLQUFLLFdBQVc7QUFBQSxNQUN2RTtBQUFBLElBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBZUEsUUFDRSxXQUNBLGVBQ1c7QUFDWCxXQUFLLGNBQWM7QUFDbkIsVUFBSSxNQUFNLElBQUksVUFBVSxJQUFJLGVBQWUsTUFBTSxXQUFXLGFBQWEsQ0FBQztBQUMxRSxXQUFLLFNBQVMsUUFBUSxHQUFHLElBQUksSUFBSSxXQUFXLGFBQWE7QUFDekQsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLFlBQVksS0FBc0I7QUFDaEMsV0FBSyxTQUFTLFFBQVEsR0FBRyxJQUFJLElBQUksUUFBVyxNQUFTO0FBQUEsSUFDdkQ7QUFBQSxJQUVBLGFBQWEsS0FBc0I7QUFDakMsV0FBSyxTQUFTLFFBQVEsR0FBRyxJQUFJLElBQUksUUFBVyxNQUFTO0FBQUEsSUFDdkQ7QUFBQSxJQUVBLGNBQWMsS0FBc0I7QUFDbEMsV0FBSyxTQUFTLFFBQVEsR0FBRyxJQUFJLElBQUksUUFBVyxNQUFTO0FBQUEsSUFDdkQ7QUFBQSxJQUVBLGNBQWMsS0FBc0I7QUFDbEMsV0FBSyxTQUFTLFFBQVEsR0FBRyxJQUFJLElBQUksUUFBVyxNQUFTO0FBQUEsSUFDdkQ7QUFBQSxJQUVBLFlBQ0UsVUFDQSxVQUNNO0FBQ04sV0FBSyxjQUFjO0FBQ25CLFVBQUksT0FBTyxhQUFhLFlBQVksT0FBTyxhQUFhLFVBQVU7QUFDaEUsYUFBSyxTQUFTLFlBQVk7QUFBQSxVQUN4QixDQUFDLFFBQVEsR0FBRztBQUFBLFFBQ2QsQ0FBQztBQUFBLE1BQ0gsV0FBVyxPQUFPLGFBQWEsVUFBVTtBQUN2QyxhQUFLLFNBQVMsWUFBWSxRQUFRO0FBQUEsTUFDcEMsT0FBTztBQUNMLGNBQU0sSUFBSTtBQUFBLFVBQ1I7QUFBQSxVQUF1RSxjQUFPLFVBQVEsU0FBUSxjQUFPLFVBQVE7QUFBQSxRQUMvRztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDM0ZBLE1BQU8sa0JBQVE7OztBQ1VSLE1BQU0sY0FBTixNQUFrQjtBQUFBLElBQ3ZCLGNBQWM7QUFBQSxJQUFDO0FBQUEsSUFFZixPQUFPLFFBQXFEO0FBQzFELFVBQUksT0FBTyxlQUFlLEdBQUc7QUFDM0IsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLGtCQUFrQixVQUFVO0FBQzlCLGlCQUFTLE9BQU8sT0FBTztBQUFBLFVBQ3JCLE9BQU87QUFBQSxVQUNQLE9BQU8sYUFBYSxPQUFPO0FBQUEsUUFDN0I7QUFBQSxNQUNGLFdBQVcsWUFBWSxPQUFPLE1BQU0sR0FBRztBQUNyQyxpQkFBUyxPQUFPO0FBQUEsTUFDbEI7QUFFQSxhQUFPLFdBQVcsZ0JBQWdCLE9BQU8sTUFBTTtBQUFBLElBQ2pEO0FBQUEsSUFFQSxhQUFhO0FBQ1gsWUFBTSxVQUFVLHdDQUF3QztBQUFBLElBQzFEO0FBQUEsSUFFQSxJQUFJLFdBQVc7QUFDYixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsSUFBSSxRQUFRO0FBQ1YsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLElBQUksWUFBWTtBQUNkLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjs7O0FDOUNPLE1BQU0sY0FBTixNQUFrQjtBQUFBLElBQ3ZCLGNBQWM7QUFBQSxJQUFDO0FBQUEsSUFFZixPQUFPLEtBQXlCO0FBQzlCLGFBQU8sSUFBSSxXQUFXLFdBQVcsZ0JBQWdCLE9BQU8sR0FBRyxDQUFDO0FBQUEsSUFDOUQ7QUFBQSxJQUVBLGFBQWE7QUFDWCxZQUFNLFVBQVUsd0NBQXdDO0FBQUEsSUFDMUQ7QUFBQSxJQUVBLElBQUksV0FBVztBQUNiLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjs7O0FDUEEsTUFBcUIsZUFBckIsTUFBMkQ7QUFBQSxJQU96RCxZQUFZLG1CQUF1QztBQUNqRCxXQUFLLDhCQUE4QjtBQUNuQyxXQUFLLFVBQVUsb0JBQUksSUFBSTtBQUFBLElBQ3pCO0FBQUEsSUFFQSxjQUFjLFdBQTJCO0FBbkIzQyxVQUFBQztBQW9CSSxjQUFPQSxNQUFBLEtBQUssUUFBUSxJQUFJLFNBQVMsTUFBMUIsZ0JBQUFBLElBQTZCO0FBQUEsSUFDdEM7QUFBQSxJQUVBLHFCQUFxQixtQkFBdUM7QUFDMUQsV0FBSyw4QkFBOEI7QUFBQSxJQUNyQztBQUFBLElBRUEsWUFDRSxXQUNBLFVBQ0EsU0FDTTtBQUNOLFlBQU0sUUFBUSxLQUFLLFFBQVEsSUFBSSxTQUFTO0FBRXhDLFVBQUksYUFBYSx5QkFBeUI7QUFDeEMsWUFBSSxLQUFLLDZCQUE2QjtBQUNwQyxlQUFLLDRCQUE0Qix3QkFBd0IsQ0FBQyxJQUFJLENBQUM7QUFBQSxRQUNqRTtBQUFBLE1BQ0Y7QUFDQSxVQUFJLE9BQU87QUFDVCxjQUFNLEtBQUs7QUFBQSxVQUNUO0FBQUEsVUFDQTtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0gsT0FBTztBQUNMLGFBQUssUUFBUSxJQUFJLFdBQVc7QUFBQSxVQUMxQjtBQUFBLFlBQ0U7QUFBQSxZQUNBO0FBQUEsVUFDRjtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsSUFFQSxlQUNFLFdBQ0EsVUFDTTtBQUNOLFVBQUksT0FBTyxhQUFhLFlBQVk7QUFDbEMsY0FBTSxJQUFJLE1BQU0saURBQWlEO0FBQUEsTUFDbkU7QUFDQSxZQUFNLFNBQVMsS0FBSyxRQUFRLElBQUksU0FBUztBQUN6QyxVQUFJLFFBQVE7QUFDWixVQUFJLE1BQU0sUUFBUSxNQUFNLEdBQUc7QUFDekIsY0FBTSxPQUFPLE9BQU8sS0FBSyxDQUFDLFNBQVM7QUFDakMsY0FBSSxhQUFhLEtBQUssVUFBVTtBQUM5QixtQkFBTztBQUFBLFVBQ1Q7QUFDQTtBQUFBLFFBQ0YsQ0FBQztBQUNELGdCQUFRLE9BQU8sT0FBTyxPQUFPLENBQUM7QUFBQSxNQUNoQztBQUdBLFVBQUksYUFBYSx5QkFBeUI7QUFDeEMsWUFBSSxLQUFLLDZCQUE2QjtBQUNwQyxlQUFLLDRCQUE0Qix3QkFBd0IsQ0FBQyxLQUFLLENBQUM7QUFBQSxRQUNsRTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFQSxLQUFLLFdBQW1CLE1BQXFCO0FBQzNDLFlBQU0sU0FBUyxLQUFLLFFBQVEsSUFBSSxTQUFTO0FBQ3pDLFVBQUksTUFBTSxRQUFRLE1BQU0sR0FBRztBQUN6QixlQUFPLFFBQVEsQ0FBQyxTQUFTO0FBQ3ZCLGdCQUFNLEVBQUUsVUFBVSxRQUFRLElBQUk7QUFDOUIsY0FBSSxPQUFPLGFBQWEsWUFBWTtBQUNsQyxxQkFBUyxNQUFNLFdBQVcsTUFBTSxJQUFJO0FBQUEsVUFDdEM7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRUEsbUJBQW1CLFdBQTBCO0FBQzNDLFVBQUksT0FBTyxjQUFjLFVBQVU7QUFDakMsYUFBSyxRQUFRLE9BQU8sU0FBUztBQUM3QjtBQUFBLE1BQ0Y7QUFHQSxXQUFLLFVBQVUsb0JBQUksSUFBSTtBQUFBLElBQ3pCO0FBQUEsSUFFQSxRQUFRLFdBQW1CQyxTQUF5QztBQUVsRSxZQUFNLFNBQVMsS0FBSyxRQUFRLElBQUksU0FBUztBQUN6QyxVQUFJLE1BQU0sUUFBUSxNQUFNLEdBQUc7QUFDekIsWUFBSSxPQUFPQSxZQUFXLFVBQVU7QUFDOUIsVUFBQUEsVUFBUyxLQUFLLE1BQU1BLE9BQU07QUFBQSxRQUM1QjtBQUNBLGVBQU8sUUFBUSxDQUFDLFNBQVM7QUFDdkIsZ0JBQU0sRUFBRSxVQUFVLFFBQVEsSUFBSTtBQUM5QixjQUFJLE9BQU8sYUFBYSxZQUFZO0FBQ2xDLHFCQUFTLEtBQUssV0FBVyxNQUFNQSxPQUFNO0FBQUEsVUFDdkM7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRUEsT0FBTyxjQUFzQixNQUF1QjtBQUNsRCxXQUFLLEtBQUssV0FBVyxJQUFJO0FBQUEsSUFDM0I7QUFBQSxFQUNGO0FBRU8sV0FBUyxxQkFBcUI7QUFDbkMsV0FBTyxJQUFJLGFBQWE7QUFBQSxFQUMxQjs7O0FDdkhPLE1BQU0sYUFBTixNQUFpQjtBQUFBLElBR3RCLGNBQWM7QUFDWixXQUFLLHNCQUFzQixJQUFJLG1CQUFtQjtBQUFBLElBQ3BEO0FBQUEsRUFDRjtBQUVPLE1BQU0scUJBQU4sY0FDRyxhQUN1QjtBQUFBLElBQy9CLElBQ0UsV0FDQSxVQUNBLFNBQ29CO0FBQ3BCLFlBQU0sWUFBWSxXQUFXLFVBQVUsT0FBTztBQUM5QyxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsT0FDRSxXQUNBLFVBQ29CO0FBQ3BCLFlBQU0sZUFBZSxXQUFXLFFBQVE7QUFDeEMsYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGOzs7QUM3QkEsTUFBTyxnQkFBUTs7O0FDY1IsTUFBZSxxQkFBZixNQUFrQztBQUFBLEVBQUM7QUFFMUMsV0FBUyxtQkFBbUIsVUFBK0M7QUFDekUsUUFBSSxPQUFPLGFBQWEsWUFBWTtBQUNsQyxhQUFPO0FBQUEsSUFDVDtBQUNBLFdBQU8sU0FBUyxXQUFXO0FBQUEsRUFDN0I7QUFFTyxXQUFTLDBCQUEwQixVQUFnQztBQUN4RSxXQUFPLE1BQU0sdUJBQ0gsbUJBQ2tCO0FBQUEsTUFRMUIsY0FBYztBQUNaLGNBQU07QUFDTixhQUFLLFlBQVksbUJBQW1CLFFBQVE7QUFDNUMsYUFBSyxpQkFBaUIsQ0FBQztBQUN2QixhQUFLLFNBQVM7QUFDZCxhQUFLLGNBQWM7QUFDbkIsYUFBSyxXQUFXO0FBQ2hCLGFBQUssZ0JBQWdCLElBQUksY0FBYTtBQUFBLE1BQ3hDO0FBQUEsTUFDQSxPQUFPLE1BQXlCO0FBQzlCLFlBQUksS0FBSyxhQUFhO0FBQ3BCO0FBQUEsUUFDRjtBQUNBLGFBQUssZUFBZSxLQUFLLElBQUk7QUFDN0IsYUFBSyxjQUFjLEtBQUssY0FBYyxJQUFJO0FBQUEsTUFDNUM7QUFBQSxNQUNBLFFBQWM7QUFDWixhQUFLLFNBQVM7QUFDZCxhQUFLLGNBQWMsS0FBSyxjQUFjLElBQUk7QUFBQSxNQUM1QztBQUFBLE1BQ0EsUUFBUSxPQUFxQjtBQUMzQixhQUFLLFVBQVUsSUFBSSxNQUFNLEtBQUs7QUFDOUIsYUFBSyxjQUFjLEtBQUssY0FBYyxJQUFJO0FBQUEsTUFDNUM7QUFBQSxNQUNRLFlBQVksU0FBUyxRQUFRO0FBQ25DLFlBQUksS0FBSyxTQUFTO0FBQ2hCLGlCQUFPLE9BQU8sS0FBSyxPQUFPO0FBQUEsUUFDNUI7QUFDQSxZQUNFLEtBQUssZUFDSixLQUFLLFVBQVUsS0FBSyxlQUFlLFVBQVUsR0FDOUM7QUFDQSxpQkFBTyxRQUFRLEVBQUUsTUFBTSxNQUFNLE9BQU8sT0FBVSxDQUFDO0FBQUEsUUFDakQ7QUFDQSxZQUFJLEtBQUssZUFBZSxTQUFTLEdBQUc7QUFDbEMsZ0JBQU0sV0FBVyxLQUFLLGVBQWUsTUFBTTtBQUMzQyxpQkFBTyxRQUFRLEVBQUUsTUFBTSxPQUFPLE9BQU8sU0FBUyxDQUFDO0FBQUEsUUFDakQ7QUFFQSxjQUFNLGFBQWEsTUFBTTtBQUN2QixlQUFLLGNBQWMsZUFBZSxjQUFjLFVBQVU7QUFDMUQsZUFBSyxZQUFZLFNBQVMsTUFBTTtBQUFBLFFBQ2xDO0FBRUEsYUFBSyxjQUFjLFlBQVksY0FBYyxZQUFZLElBQUk7QUFBQSxNQUMvRDtBQUFBLE1BQ08sU0FBUztBQUNkLGVBQU8sSUFBSSxLQUFLLFVBQVUsQ0FBQyxTQUFTLFdBQVc7QUFDN0MsZUFBSyxZQUFZLFNBQVMsTUFBTTtBQUFBLFFBQ2xDLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxJQUFXLFNBQVM7QUFDbEIsZUFBTyxLQUFLO0FBQUEsTUFDZDtBQUFBLE1BQ08sT0FBTyxRQUFjO0FBQzFCLGFBQUssY0FBYztBQUNuQixhQUFLLGlCQUFpQjtBQUN0QixhQUFLLGNBQWMsS0FBSyxjQUFjLElBQUk7QUFDMUMsZUFBTyxLQUFLLFVBQVUsUUFBUSxNQUFNO0FBQUEsTUFDdEM7QUFBQSxNQUNPLFlBQVk7QUFDakIsWUFBSSxLQUFLLFVBQVU7QUFDakIsaUJBQU87QUFBQSxRQUNUO0FBQ0EsYUFBSyxXQUFXO0FBQ2hCLGVBQU8sSUFBSSw0QkFBNEIsSUFBVztBQUFBLE1BQ3BEO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDQSxNQUFNLDhCQUFOLE1BQWtDO0FBQUEsSUFFaEMsWUFBWSxRQUF3QjtBQUNsQyxXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLElBQ08sT0FBTyxRQUFjO0FBQzFCLGFBQU8sS0FBSyxTQUFTLE9BQU8sTUFBTTtBQUFBLElBQ3BDO0FBQUEsSUFDTyxPQUFPO0FBQ1osYUFBTyxLQUFLLFNBQVMsT0FBTztBQUFBLElBQzlCO0FBQUEsRUFDRjs7O0FDaEhPLE1BQU0sWUFBTixNQUFNLFdBQVU7QUFBQSxJQU1yQixjQUFjO0FBQ1osV0FBSyxlQUFlLElBQUksWUFBWSxDQUFDO0FBQ3JDLFdBQUssY0FBYztBQUNuQixXQUFLLFlBQVk7QUFDakIsV0FBSyxtQ0FBbUM7QUFBQSxJQUMxQztBQUFBLElBRVEsWUFBZSxLQUFrQztBQUN2RCxVQUFJLEtBQUssV0FBVztBQUVsQixlQUFPO0FBQUEsTUFDVDtBQUVBLFlBQU0sTUFBTSxJQUFJLEtBQUssWUFBWTtBQUNqQyxXQUFLLFlBQVk7QUFDakIsV0FBSyxlQUFlO0FBQ3BCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFUSxpQkFBaUIsS0FBa0I7QUFDekMsYUFBTyxJQUFJLE1BQU0sQ0FBQztBQUFBLElBQ3BCO0FBQUEsSUFFVSxRQUNSLE1BQ0EsaUNBQ0E7QUFDQSxVQUFJLGdCQUFnQixZQUFXO0FBQzdCLFlBQUksS0FBSyxhQUFhLEtBQUssYUFBYTtBQUN0QyxnQkFBTSxJQUFJLE1BQU0sdUNBQXVDO0FBQUEsUUFDekQ7QUFDQSxhQUFLLGVBQWUsS0FBSyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsTUFDN0QsT0FBTztBQUNMLFlBQUksZ0JBQWdCLGFBQWE7QUFDL0IsZUFBSyxlQUFlLEtBQUssaUJBQWlCLElBQUk7QUFBQSxRQUNoRCxXQUFXLGdCQUFnQixVQUFVO0FBQ25DLGVBQUssZUFBZSxLQUFLO0FBQUEsWUFDdkIsS0FBSyxPQUFPLE1BQU0sS0FBSyxZQUFZLEtBQUssYUFBYSxLQUFLLFVBQVU7QUFBQSxVQUN0RTtBQUFBLFFBQ0YsV0FBVyxZQUFZLE9BQU8sSUFBSSxHQUFHO0FBQ25DLGVBQUssZUFBZSxLQUFLLGlCQUFpQixLQUFLLE1BQU07QUFBQSxRQUN2RCxXQUFXLE1BQU07QUFDZixlQUFLLGVBQWUsSUFBSSxZQUFZLEVBQUUsT0FBTyxLQUFLLFNBQVMsQ0FBQyxFQUFFO0FBQUEsUUFDaEU7QUFDQSxZQUFJLGdCQUFnQixvQkFBb0I7QUFDdEMsZUFBSyxjQUFjO0FBQ25CLGVBQUssbUNBQW1DO0FBQUEsUUFDMUM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBYSxjQUFvQztBQUMvQyxVQUFJLEtBQUssb0NBQW9DLEtBQUssZUFBZSxNQUFNO0FBQ3JFLGNBQU0sU0FBUyxNQUFNLEtBQUssY0FBYztBQUN4QyxZQUFJLFdBQVcsTUFBTTtBQUNuQixpQkFBTyxJQUFJLFlBQVksQ0FBQztBQUFBLFFBQzFCO0FBQ0EsZUFBTztBQUFBLE1BQ1QsT0FBTztBQUNMLGVBQU8sUUFBUSxRQUFRLEtBQUssWUFBWSxDQUFDLFNBQVMsSUFBSSxDQUFDO0FBQUEsTUFDekQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxJQUFXLE9BQU87QUFDaEIsVUFBSSxLQUFLLFdBQVc7QUFDbEIsY0FBTSxJQUFJLE1BQU0sV0FBVztBQUFBLE1BQzdCO0FBQ0EsV0FBSyxZQUFZO0FBQ2pCLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLE1BQWEsT0FBd0I7QUFDbkMsVUFBSSxLQUFLLG9DQUFvQyxLQUFLLGVBQWUsTUFBTTtBQUNyRSxjQUFNLFNBQVMsTUFBTSxLQUFLLGNBQWM7QUFDeEMsWUFBSSxXQUFXLE1BQU07QUFDbkIsaUJBQU87QUFBQSxRQUNUO0FBQ0EsZUFBTyxJQUFJLFlBQVksRUFBRSxPQUFPLE1BQU07QUFBQSxNQUN4QyxPQUFPO0FBQ0wsY0FBTSxTQUFTLE1BQU0sS0FBSztBQUFBLFVBQVksQ0FBQyxTQUNyQyxJQUFJLFlBQVksRUFBRSxPQUFPLElBQUk7QUFBQSxRQUMvQjtBQUNBLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBYSxPQUFxQjtBQUNoQyxVQUFJLEtBQUssb0NBQW9DLEtBQUssZUFBZSxNQUFNO0FBQ3JFLGNBQU0sU0FBUyxNQUFNLEtBQUssY0FBYztBQUN4QyxZQUFJLFdBQVcsTUFBTTtBQUNuQixpQkFBTztBQUFBLFFBQ1Q7QUFDQSxjQUFNLE9BQU8sSUFBSSxZQUFZLEVBQUUsT0FBTyxNQUFNO0FBQzVDLGVBQU8sS0FBSyxNQUFNLElBQUk7QUFBQSxNQUN4QixPQUFPO0FBQ0wsY0FBTSxTQUFTLEtBQUssWUFBWSxDQUFDLFNBQVMsSUFBSSxZQUFZLEVBQUUsT0FBTyxJQUFJLENBQUM7QUFDeEUsZUFBTyxRQUFRLFFBQVEsTUFBTSxFQUFFLEtBQUssQ0FBQyxTQUFTLEtBQUssTUFBTSxJQUFJLENBQUM7QUFBQSxNQUNoRTtBQUFBLElBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVVBLElBQVcsV0FBVztBQUNwQixhQUFPLEtBQUs7QUFBQSxJQUNkO0FBQUEsSUFFQSxNQUFjLDRCQUFrRDtBQUM5RCxZQUFNLFNBQXVCLENBQUM7QUFDOUIsVUFBSSxjQUFjO0FBQ2xCLFlBQU0sU0FBVyxLQUNkLFlBQTJDLFVBQVU7QUFDeEQ7QUFFRSxlQUFPLE1BQU07QUFDWCxnQkFBTSxFQUFFLE1BQU0sTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQzFDLGNBQUksTUFBTTtBQUNSO0FBQUEsVUFDRjtBQUNBLGlCQUFPLEtBQUssSUFBSSxXQUFXLEtBQUssQ0FBQztBQUNqQyx5QkFBZSxNQUFNO0FBQUEsUUFDdkI7QUFFQSxjQUFNLGNBQWMsSUFBSSxXQUFXLFdBQVc7QUFDOUMsWUFBSSxTQUFTO0FBQ2IsbUJBQVcsU0FBUyxRQUFRO0FBQzFCLHNCQUFZLElBQUksT0FBTyxNQUFNO0FBQzdCLG9CQUFVLE1BQU07QUFBQSxRQUNsQjtBQUNBLGVBQU8sWUFBWTtBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBYyxnQkFBNkM7QUFDekQsVUFBSSxLQUFLLFdBQVc7QUFDbEIsZUFBTztBQUFBLE1BQ1Q7QUFFQSxXQUFLLFlBQVk7QUFDakIsYUFBTyxNQUFNLEtBQUssMEJBQTBCO0FBQUEsSUFDOUM7QUFBQSxFQUNGOzs7QUMvSkE7QUFZTyxNQUFNQyxXQUFOLE1BQU0sU0FBUTtBQUFBLElBR25CLFlBQVksTUFBb0I7QUFGaEMsV0FBUSxlQUFvQyxvQkFBSSxJQUFJO0FBc0JwRCxXQUFDLE1BQXNCO0FBbkJyQixVQUFJLFNBQVMsUUFBUSxPQUFPLFNBQVMsVUFBVTtBQUM3QyxjQUFNLElBQUksVUFBVSwrQkFBK0I7QUFBQSxNQUNyRDtBQUNBLFVBQUksZ0JBQWdCLFVBQVM7QUFDM0IsbUJBQVcsQ0FBQyxLQUFLLEtBQUssS0FBSyxNQUFNO0FBQy9CLGVBQUssT0FBTyxLQUFLLEtBQUs7QUFBQSxRQUN4QjtBQUFBLE1BQ0YsV0FBVyxNQUFNLFFBQVEsSUFBSSxHQUFHO0FBQzlCLGFBQUssUUFBUSxDQUFDLENBQUMsTUFBTSxLQUFLLE1BQU07QUFDOUIsZUFBSyxPQUFPLE1BQU0sTUFBTSxRQUFRLEtBQUssSUFBSSxNQUFNLEtBQUssR0FBRyxJQUFJLEtBQUs7QUFBQSxRQUNsRSxDQUFDO0FBQUEsTUFDSCxXQUFXLE1BQU07QUFDZixlQUFPLG9CQUFvQixJQUFJLEVBQUUsUUFBUSxDQUFDLFNBQVM7QUFDakQsZ0JBQU0sUUFBUSxLQUFLLElBQUk7QUFDdkIsZUFBSyxPQUFPLE1BQU0sTUFBTSxRQUFRLEtBQUssSUFBSSxNQUFNLEtBQUssR0FBRyxJQUFJLEtBQUs7QUFBQSxRQUNsRSxDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUlBLEVBRkMsWUFBTyxhQUVQLE9BQU8sU0FBUSxJQUFJO0FBQ2xCLGFBQU8sS0FBSyxRQUFRO0FBQUEsSUFDdEI7QUFBQSxJQUVBLENBQUMsT0FBaUM7QUFDaEMsaUJBQVcsQ0FBQyxLQUFLLEtBQUssS0FBSyxLQUFLLGNBQWM7QUFDNUMsY0FBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsSUFFQSxDQUFDLFNBQW1DO0FBQ2xDLGlCQUFXLENBQUMsS0FBSyxLQUFLLEtBQUssS0FBSyxjQUFjO0FBQzVDLGNBQU07QUFBQSxNQUNSO0FBQUEsSUFDRjtBQUFBLElBRUEsQ0FBQyxVQUE4QztBQUM3QyxpQkFBVyxTQUFTLEtBQUssY0FBYztBQUNyQyxjQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQUtBLElBQUksTUFBdUI7QUFDekIsYUFBTyxLQUFLLGFBQWEsSUFBSSxJQUFJO0FBQUEsSUFDbkM7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQUtBLElBQUksTUFBNkI7QUFyRW5DLFVBQUFDO0FBc0VJLGNBQU9BLE1BQUEsS0FBSyxhQUFhLElBQUksSUFBSSxNQUExQixPQUFBQSxNQUErQjtBQUFBLElBQ3hDO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFLQSxJQUFJLE1BQWMsT0FBcUI7QUFDckMsV0FBSyxhQUFhLElBQUksTUFBTSxPQUFPLEtBQUssQ0FBQztBQUFBLElBQzNDO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFLQSxPQUFPLE1BQWMsT0FBcUI7QUFDeEMsVUFBSSxnQkFBZ0IsS0FBSyxJQUFJLElBQUksSUFBSSxHQUFHLFlBQUssSUFBSSxJQUFJLEdBQUMsTUFBSztBQUFBLGVBQVU7QUFFckUsV0FBSyxJQUFJLE1BQU0sYUFBYTtBQUFBLElBQzlCO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFLQSxPQUFPLE1BQW9CO0FBQ3pCLFVBQUksQ0FBQyxLQUFLLElBQUksSUFBSSxHQUFHO0FBQ25CO0FBQUEsTUFDRjtBQUVBLFdBQUssYUFBYSxPQUFPLElBQUk7QUFBQSxJQUMvQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNQSxRQUNFLFVBTUEsU0FDQTtBQUNBLGlCQUFXLENBQUMsTUFBTSxLQUFLLEtBQUssS0FBSyxRQUFRLEdBQUc7QUFDMUMsaUJBQVMsS0FBSyxTQUFTLE9BQU8sTUFBTSxJQUFJO0FBQUEsTUFDMUM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDeEZPLE1BQU0sY0FBTixNQUFNLHFCQUFvQixjQUFhO0FBQUEsSUFNNUMsSUFBSSxVQUFVO0FBQ1osYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUFBLElBRUEsSUFBSSxTQUFTO0FBQ1gsYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUFBLElBRVEsY0FBYztBQUNwQixZQUFNO0FBQ04sV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVBLEtBQUssT0FBTyxXQUFXLElBQUk7QUFDekIsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLGNBQWMsT0FBbUI7QUFDL0IsVUFBSSxNQUFNLFNBQVMsU0FBUztBQUMxQixhQUFLLFdBQVc7QUFDaEIsYUFBSyxVQUFVLE1BQU07QUFDckIsWUFBSSxPQUFPLEtBQUssWUFBWSxZQUFZO0FBQ3RDLGVBQUssUUFBUSxLQUFLLE1BQU0sS0FBSztBQUFBLFFBQy9CO0FBQUEsTUFDRjtBQUVBLFlBQU0sS0FBSyxNQUFNLE1BQU0sS0FBSztBQUFBLElBQzlCO0FBQUEsSUFFQSxpQkFBaUIsTUFBYyxVQUF3QztBQUNyRSxZQUFNLFlBQVksTUFBTSxRQUFRO0FBQUEsSUFDbEM7QUFBQSxJQUVBLG9CQUFvQixNQUFjLFVBQXdDO0FBQ3hFLFlBQU0sZUFBZSxNQUFNLFFBQVE7QUFBQSxJQUNyQztBQUFBLElBRUEsT0FBTyxXQUFXO0FBQ2hCLGFBQU8sSUFBSSxhQUFZO0FBQUEsSUFDekI7QUFBQSxFQUNGO0FBRU8sTUFBTSxrQkFBTixNQUFzQjtBQUFBLElBRTNCLElBQUksU0FBUztBQUNYLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLGNBQWM7QUFDWixXQUFLLFVBQVUsWUFBWSxTQUFTO0FBQUEsSUFDdEM7QUFBQSxJQUVBLE1BQU0sUUFBYztBQUNsQixVQUFJLGVBQWU7QUFDbkIsVUFBSSxpQkFBaUIsUUFBVztBQUM5Qix1QkFBZSxJQUFJLE1BQU0sNEJBQTRCO0FBQ3JELHFCQUFhLE9BQU87QUFBQSxNQUN0QjtBQUVBLFlBQU0sUUFBb0I7QUFBQSxRQUN4QixNQUFNO0FBQUEsUUFDTixRQUFRO0FBQUEsTUFDVjtBQUVBLFdBQUssT0FBTyxjQUFjLEtBQUs7QUFBQSxJQUNqQztBQUFBLElBRUEsS0FBSyxPQUFPLFdBQVcsSUFBSTtBQUN6QixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7OztBQzNGTyxNQUFNLFVBQU4sTUFBTSxpQkFBZ0IsVUFBVTtBQUFBLElBT3JDLElBQUksTUFBTTtBQUNSLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksVUFBVTtBQUNaLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksU0FBUztBQUNYLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksU0FBUztBQUNYLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksZ0JBQWdCO0FBQ2xCLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLFlBQVksT0FBb0IsU0FBNEI7QUFDMUQsWUFBTTtBQUNOLGdCQUFVLFdBQVcsQ0FBQztBQUV0QixVQUFJLGlCQUFpQixVQUFTO0FBQzVCLFlBQUksTUFBTSxVQUFVO0FBQ2xCLGdCQUFNLElBQUksVUFBVSxjQUFjO0FBQUEsUUFDcEM7QUFDQSxhQUFLLE9BQU8sTUFBTTtBQUNsQixZQUFJLENBQUMsUUFBUSxTQUFTO0FBQ3BCLGVBQUssV0FBVyxJQUFJQyxTQUFRLE1BQU0sT0FBNkI7QUFBQSxRQUNqRTtBQUNBLGFBQUssVUFBVSxNQUFNO0FBQ3JCLGFBQUssVUFBVyxNQUFNO0FBQ3RCLGFBQUssUUFBUSxNQUFNLFlBQVk7QUFBQSxNQUNqQyxPQUFPO0FBQ0wsYUFBSyxPQUFPLE9BQU8sS0FBSztBQUFBLE1BQzFCO0FBRUEsVUFBSSxRQUFRLFdBQVcsQ0FBQyxLQUFLLFNBQVM7QUFDcEMsYUFBSyxXQUFXLElBQUlBLFNBQVEsUUFBUSxPQUFPO0FBQUEsTUFDN0M7QUFDQSxXQUFLLFVBQVUsUUFBUSxVQUFVLEtBQUssVUFBVTtBQUNoRCxXQUFLLFVBQVUsS0FBSyxRQUFRLFlBQVk7QUFFeEMsV0FBSyxLQUFLLFdBQVcsU0FBUyxLQUFLLFdBQVcsV0FBVyxRQUFRLE1BQU07QUFDckUsY0FBTSxJQUFJLFVBQVUsMkNBQTJDO0FBQUEsTUFDakU7QUFFQSxVQUFJLE9BQU8sUUFBUSxXQUFXLGFBQWE7QUFDekMsYUFBSyxVQUFXLFFBQVE7QUFBQSxNQUMxQjtBQUNBLFdBQUssVUFBVSxLQUFLLFdBQVcsWUFBWSxTQUFTO0FBRXBELFdBQUssaUJBQWlCLFFBQVEsaUJBQWlCLENBQUM7QUFFaEQsVUFBSSxDQUFDLEtBQUssU0FBUyxJQUFJLGNBQWMsR0FBRztBQUN0QyxZQUFJLE9BQU8sUUFBUSxTQUFTLFVBQVU7QUFDcEMsZUFBSyxTQUFTLElBQUksZ0JBQWdCLDBCQUEwQjtBQUFBLFFBQzlELFdBQ0UsV0FBVyxtQkFDWCxRQUFRLGdCQUFnQixpQkFDeEI7QUFDQSxlQUFLLFNBQVM7QUFBQSxZQUNaO0FBQUEsWUFDQTtBQUFBLFVBQ0Y7QUFBQSxRQUNGLFdBQVcsUUFBUSxnQkFBZ0IsYUFBYTtBQUFBLFFBQ2hELE9BQU87QUFDTCxlQUFLLFNBQVMsSUFBSSxnQkFBZ0IsMEJBQTBCO0FBQUEsUUFDOUQ7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRLFFBQVEsSUFBSTtBQUFBLElBQzNCO0FBQUEsSUFFTyxRQUFpQjtBQUN0QixZQUFNLFNBQVMsSUFBSSxTQUFRLE1BQWE7QUFBQSxRQUN0QyxRQUFRLEtBQUs7QUFBQSxNQUNmLENBQUM7QUFFRCxhQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7OztBQzVGTyxNQUFNLFdBQU4sTUFBTSxrQkFBaUIsVUFBVTtBQUFBLElBUXRDLElBQUksTUFBTTtBQUNSLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksU0FBUztBQUNYLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksYUFBYTtBQUNmLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksS0FBSztBQUNQLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksVUFBVTtBQUNaLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLElBQUksZ0JBQWdCO0FBQ2xCLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLFlBQ0UsVUFDQSxTQUNBLGlDQUNBO0FBQ0EsWUFBTTtBQUNOLGdCQUFVLFdBQVcsQ0FBQztBQUV0QixXQUFLLFVBQVUsUUFBUSxXQUFXLFNBQVksTUFBTSxRQUFRO0FBQzVELFVBQUksS0FBSyxVQUFVLE9BQU8sS0FBSyxVQUFVLEtBQUs7QUFDNUMsY0FBTSxJQUFJO0FBQUEsVUFDUjtBQUFBO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sS0FBSyxXQUFXLE9BQU8sS0FBSyxVQUFVO0FBQ2pELFdBQUssY0FDSCxRQUFRLGVBQWUsU0FBWSxLQUFLLEtBQUssUUFBUTtBQUN2RCxXQUFLLFdBQVcsSUFBSSxRQUFRLFFBQVEsT0FBTztBQUMzQyxXQUFLLE9BQU8sUUFBUSxPQUFPO0FBQzNCLFdBQUssaUJBQWlCLFFBQVEsaUJBQWlCLENBQUM7QUFDaEQsV0FBSyxRQUFRLFVBQVUsK0JBQStCO0FBQUEsSUFDeEQ7QUFBQSxJQUVPLFFBQWtCO0FBQ3ZCLFlBQU0sU0FBUyxJQUFJLFVBQVMsTUFBTTtBQUFBLFFBQ2hDLFFBQVEsS0FBSztBQUFBLFFBQ2IsWUFBWSxLQUFLO0FBQUEsUUFDakIsU0FBUyxJQUFJLFFBQVEsS0FBSyxRQUFRO0FBQUEsUUFDbEMsS0FBSyxLQUFLO0FBQUEsTUFDWixDQUFDO0FBRUQsYUFBTyxRQUFRLElBQUk7QUFFbkIsYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGOzs7QUN4RUEsV0FBUyxnQkFBZ0IsS0FBSztBQUUxQixXQUFPO0FBQUEsSUFBa1M7QUFBQSxNQUN2UztBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUssTUFBTSxNQUFOLE1BQVU7QUFBQSxJQUliLFlBQVksS0FBSyxNQUFNO0FBSHZCO0FBQ0EsbURBQXdCO0FBR3RCLFVBQUksVUFBVTtBQUNkLFVBQUksQ0FBQyxRQUFRLGdCQUFnQixHQUFHLEdBQUc7QUFDakMsYUFBSyxPQUFPO0FBQ1osWUFBSSxDQUFDLEtBQUssS0FBSyxTQUFTLEdBQUcsR0FBRztBQUM1QixlQUFLLFFBQVE7QUFBQSxRQUNmO0FBQUEsTUFDRixPQUFPO0FBQ0wsWUFBSSxPQUFPLFNBQVMsVUFBVTtBQUM1QixvQkFBVTtBQUNWLGNBQUksQ0FBQyxnQkFBZ0IsT0FBTyxHQUFHO0FBQzdCLGtCQUFNLElBQUksVUFBVSxxQkFBcUIsZUFBUztBQUFBLFVBQ3BEO0FBQUEsUUFDRixPQUFPO0FBQ0wsb0JBQVUsS0FBSyxTQUFTO0FBQUEsUUFDMUI7QUFDQSxZQUFJLFFBQVEsU0FBUyxHQUFHLEdBQUc7QUFDekIsb0JBQVUsUUFBUSxNQUFNLEdBQUcsUUFBUSxTQUFTLENBQUM7QUFBQSxRQUMvQztBQUNBLFlBQUksQ0FBQyxJQUFJLFdBQVcsR0FBRyxHQUFHO0FBQ3hCLGdCQUFNLElBQUk7QUFBQSxRQUNaO0FBQ0EsWUFBSSxRQUFRLFNBQVMsR0FBRyxHQUFHO0FBQ3pCLGdCQUFNO0FBQUEsUUFDUjtBQUNBLGFBQUssT0FBTyxHQUFHLGdCQUFVO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBQUEsSUFFQSxJQUFJLE9BQU87QUFDVCxhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGVBQWU7QUFDakIsVUFBSSxLQUFLLHlCQUF5QixNQUFNO0FBQ3RDLGFBQUssd0JBQXdCLElBQUksZ0JBQWdCO0FBQUEsTUFDbkQ7QUFDQSxhQUFPLEtBQUs7QUFBQSxJQUNkO0FBQUEsSUFFQSxTQUFTO0FBQ1AsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsV0FBVztBQUNULFVBQUksS0FBSywwQkFBMEIsTUFBTTtBQUN2QyxlQUFPLEtBQUs7QUFBQSxNQUNkO0FBRUEsWUFBTSxpQkFBaUIsS0FBSyxzQkFBc0IsU0FBUztBQUMzRCxZQUFNLFlBQVksS0FBSyxLQUFLLFFBQVEsR0FBRyxJQUFJLEtBQUssTUFBTTtBQUN0RCxhQUFPLEtBQUssT0FBTyxZQUFZO0FBQUEsSUFDakM7QUFBQSxFQUNGOzs7QUMzQ0ssV0FBUyx3QkFBd0JDLE9BQU07QUFDMUM7QUE5QkosUUFBQUM7QUErQkksVUFBTSxzQkFBc0I7QUFPaEMsYUFBU0MseUJBQXdCLFFBQVE7QUFDckMsZUFBUyxVQUFVO0FBR25CLFVBQUksa0JBQWtCLGlCQUFpQjtBQUNuQyxpQkFBUyxPQUFPLFNBQVM7QUFBQSxNQUM3QjtBQUNBLFdBQU0sbUJBQW1CLElBQUksWUFBWSxNQUFNO0FBQUEsSUFDbkQ7QUFFQSxVQUFNLFlBQVlBLHlCQUF3QjtBQVExQyxjQUFVLFNBQVMsU0FBUyxNQUFNLE9BQU87QUFDckMsZUFBUyxLQUFNLG1CQUFtQixHQUFHLE1BQU0sS0FBSztBQUFBLElBQ3BEO0FBUUEsY0FBVSxRQUFRLElBQUksU0FBUyxNQUFNO0FBQ2pDLGFBQU8sS0FBTSxtQkFBbUIsRUFBRyxJQUFJO0FBQUEsSUFDM0M7QUFRQSxjQUFVLE1BQU0sU0FBUyxNQUFNO0FBQzNCLFVBQUksT0FBTyxLQUFNLG1CQUFtQjtBQUNwQyxhQUFPLEtBQUssSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLEVBQUUsQ0FBQyxJQUFJO0FBQUEsSUFDNUM7QUFRQSxjQUFVLFNBQVMsU0FBUyxNQUFNO0FBQzlCLFVBQUksT0FBTyxLQUFNLG1CQUFtQjtBQUNwQyxhQUFPLEtBQUssSUFBSSxJQUFJLElBQUksS0FBTSxJQUFJLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQztBQUFBLElBQ3BEO0FBUUEsY0FBVSxNQUFNLFNBQVMsTUFBTTtBQUMzQixhQUFPLGVBQWUsS0FBTSxtQkFBbUIsR0FBRyxJQUFJO0FBQUEsSUFDMUQ7QUFVQSxjQUFVLE1BQU0sU0FBUyxJQUFJLE1BQU0sT0FBTztBQUN0QyxXQUFNLG1CQUFtQixFQUFFLElBQUksSUFBSSxDQUFDLEtBQUssS0FBSztBQUFBLElBQ2xEO0FBT0EsY0FBVSxXQUFXLFdBQVc7QUFDNUIsVUFBSSxPQUFPLEtBQUssbUJBQW1CLEdBQUcsUUFBUSxDQUFDLEdBQUcsR0FBRyxLQUFLLE1BQU07QUFDaEUsV0FBSyxPQUFPLE1BQU07QUFDZCxlQUFPLE9BQU8sR0FBRztBQUNqQixhQUFLLElBQUksR0FBRyxRQUFRLEtBQUssR0FBRyxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUs7QUFDbEQsZ0JBQU0sS0FBSyxPQUFPLE1BQU0sT0FBTyxNQUFNLENBQUMsQ0FBQyxDQUFDO0FBQUEsUUFDNUM7QUFBQSxNQUNKO0FBQ0EsYUFBTyxNQUFNLEtBQUssR0FBRztBQUFBLElBQ3pCO0FBRUEsY0FBVSxXQUFXO0FBQ3JCLGNBQVUsT0FBTyxXQUFXLElBQUk7QUFPaEMsY0FBVSxVQUFVLFNBQVMsVUFBVSxTQUFTO0FBQzVDLFVBQUksT0FBTyxZQUFZLEtBQUssU0FBUyxDQUFDO0FBQ3RDLGFBQU8sb0JBQW9CLElBQUksRUFBRSxRQUFRLFNBQVMsTUFBTTtBQUNwRCxhQUFLLElBQUksRUFBRSxRQUFRLFNBQVMsT0FBTztBQUMvQixtQkFBUyxLQUFLLFNBQVMsT0FBTyxNQUFNLElBQUk7QUFBQSxRQUM1QyxHQUFHLElBQUk7QUFBQSxNQUNYLEdBQUcsSUFBSTtBQUFBLElBQ1g7QUFLQSxjQUFVLE9BQU8sV0FBVztBQUN4QixVQUFJLE9BQU8sWUFBWSxLQUFLLFNBQVMsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxHQUFHLEdBQUcsR0FBRztBQUMxRCxXQUFLLEtBQUssTUFBTTtBQUNaLGFBQUssS0FBSyxDQUFDO0FBQUEsTUFDZjtBQUNBLFdBQUssS0FBSztBQUVWLFdBQUssSUFBSSxHQUFHLElBQUksS0FBSyxRQUFRLEtBQUs7QUFDOUIsYUFBSyxRQUFRLEVBQUUsS0FBSyxDQUFDLENBQUM7QUFBQSxNQUMxQjtBQUNBLFdBQUssSUFBSSxHQUFHLElBQUksS0FBSyxRQUFRLEtBQUs7QUFDOUIsWUFBSSxNQUFNLEtBQUssQ0FBQyxHQUFHLFNBQVMsS0FBSyxHQUFHO0FBQ3BDLGFBQUssSUFBSSxHQUFHLElBQUksT0FBTyxRQUFRLEtBQUs7QUFDaEMsZUFBSyxPQUFPLEtBQUssT0FBTyxDQUFDLENBQUM7QUFBQSxRQUM5QjtBQUFBLE1BQ0o7QUFBQSxJQUNKO0FBUUEsY0FBVSxPQUFPLFdBQVc7QUFDeEIsVUFBSSxRQUFRLENBQUM7QUFDYixXQUFLLFFBQVEsU0FBUyxNQUFNLE1BQU07QUFDOUIsY0FBTSxLQUFLLElBQUk7QUFBQSxNQUNuQixDQUFDO0FBQ0QsYUFBTyxhQUFhLEtBQUs7QUFBQSxJQUM3QjtBQVFBLGNBQVUsU0FBUyxXQUFXO0FBQzFCLFVBQUksUUFBUSxDQUFDO0FBQ2IsV0FBSyxRQUFRLFNBQVMsTUFBTTtBQUN4QixjQUFNLEtBQUssSUFBSTtBQUFBLE1BQ25CLENBQUM7QUFDRCxhQUFPLGFBQWEsS0FBSztBQUFBLElBQzdCO0FBUUEsY0FBVSxVQUFVLFdBQVc7QUFDM0IsVUFBSSxRQUFRLENBQUM7QUFDYixXQUFLLFFBQVEsU0FBUyxNQUFNLE1BQU07QUFDOUIsY0FBTSxLQUFLLENBQUMsTUFBTSxJQUFJLENBQUM7QUFBQSxNQUMzQixDQUFDO0FBQ0QsYUFBTyxhQUFhLEtBQUs7QUFBQSxJQUM3QjtBQUVBLGNBQVUsT0FBTyxRQUFRLElBQUksVUFBVTtBQUV2QyxXQUFPLGVBQWUsV0FBVyxRQUFRO0FBQUEsTUFDckMsS0FBSyxXQUFZO0FBQ2IsWUFBSSxPQUFPLFlBQVksS0FBSyxTQUFTLENBQUM7QUFDdEMsWUFBSSxjQUFjLE1BQU07QUFDcEIsZ0JBQU0sSUFBSSxVQUFVO0FBQUEsRUFBb0Q7QUFBQSxRQUM1RTtBQUNBLGVBQU8sT0FBTyxLQUFLLElBQUksRUFBRSxPQUFPLFNBQVUsTUFBTSxLQUFLO0FBQ2pELGlCQUFPLE9BQU8sS0FBSyxHQUFHLEVBQUU7QUFBQSxRQUM1QixHQUFHLENBQUM7QUFBQSxNQUNSO0FBQUEsSUFDSixDQUFDO0FBRUQsYUFBUyxPQUFPLEtBQUs7QUFDakIsVUFBSSxVQUFVO0FBQUEsUUFDVixLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTCxPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsTUFDWDtBQUNBLGFBQU8sbUJBQW1CLEdBQUcsRUFBRSxRQUFRLHNCQUFzQixTQUFTLE9BQU87QUFDekUsZUFBTyxRQUFRLEtBQUs7QUFBQSxNQUN4QixDQUFDO0FBQUEsSUFDTDtBQUVBLGFBQVMsT0FBTyxLQUFLO0FBQ2pCLGFBQU8sSUFDRixRQUFRLFNBQVMsS0FBSyxFQUN0QixRQUFRLHFCQUFxQixTQUFTLE9BQU87QUFDMUMsZUFBTyxtQkFBbUIsS0FBSztBQUFBLE1BQ25DLENBQUM7QUFBQSxJQUNUO0FBRUEsYUFBUyxhQUFhLEtBQUs7QUFDdkIsVUFBSSxXQUFXO0FBQUEsUUFDWCxNQUFNLFdBQVc7QUFDYixjQUFJLFFBQVEsSUFBSSxNQUFNO0FBQ3RCLGlCQUFPLEVBQUMsTUFBTSxVQUFVLFFBQVcsTUFBWTtBQUFBLFFBQ25EO0FBQUEsTUFDSjtBQUVBLGVBQVMsT0FBTyxRQUFRLElBQUksV0FBVztBQUNuQyxlQUFPO0FBQUEsTUFDWDtBQUVBLGFBQU87QUFBQSxJQUNYO0FBRUEsYUFBUyxZQUFZLFFBQVE7QUFDekIsVUFBSSxPQUFPLENBQUM7QUFFWixVQUFJLE9BQU8sV0FBVyxVQUFVO0FBRTVCLFlBQUksUUFBUSxNQUFNLEdBQUc7QUFDakIsbUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxRQUFRLEtBQUs7QUFDcEMsZ0JBQUksT0FBTyxPQUFPLENBQUM7QUFDbkIsZ0JBQUksUUFBUSxJQUFJLEtBQUssS0FBSyxXQUFXLEdBQUc7QUFDcEMsdUJBQVMsTUFBTSxLQUFLLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQztBQUFBLFlBQ25DLE9BQU87QUFDSCxvQkFBTSxJQUFJLFVBQVU7QUFBQSwrQ0FBNkY7QUFBQSxZQUNySDtBQUFBLFVBQ0o7QUFBQSxRQUVKLE9BQU87QUFDSCxtQkFBUyxPQUFPLFFBQVE7QUFDcEIsZ0JBQUksT0FBTyxlQUFlLEdBQUcsR0FBRztBQUM1Qix1QkFBUyxNQUFNLEtBQUssT0FBTyxHQUFHLENBQUM7QUFBQSxZQUNuQztBQUFBLFVBQ0o7QUFBQSxRQUNKO0FBQUEsTUFFSixPQUFPO0FBRUgsWUFBSSxPQUFPLFFBQVEsR0FBRyxNQUFNLEdBQUc7QUFDM0IsbUJBQVMsT0FBTyxNQUFNLENBQUM7QUFBQSxRQUMzQjtBQUVBLFlBQUksUUFBUSxPQUFPLE1BQU0sR0FBRztBQUM1QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxNQUFNLFFBQVEsS0FBSztBQUNuQyxjQUFJLFFBQVEsTUFBTyxDQUFDLEdBQ2hCLFFBQVEsTUFBTSxRQUFRLEdBQUc7QUFFN0IsY0FBSSxLQUFLLE9BQU87QUFDWixxQkFBUyxNQUFNLE9BQU8sTUFBTSxNQUFNLEdBQUcsS0FBSyxDQUFDLEdBQUcsT0FBTyxNQUFNLE1BQU07QUFBQSxZQUFRLENBQUMsQ0FBQyxDQUFDO0FBQUEsVUFFaEYsT0FBTztBQUNILGdCQUFJLE9BQU87QUFDUCx1QkFBUyxNQUFNLE9BQU8sS0FBSyxHQUFHLEVBQUU7QUFBQSxZQUNwQztBQUFBLFVBQ0o7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUVBLGFBQU87QUFBQSxJQUNYO0FBRUEsYUFBUyxTQUFTLE1BQU0sTUFBTSxPQUFPO0FBQ2pDLFVBQUksTUFBTSxPQUFPLFVBQVUsV0FBVyxRQUNsQyxVQUFVLFFBQVEsVUFBVTtBQUFBLE1BQWEsT0FBTyxNQUFNLGFBQWEsYUFBYSxNQUFNLFNBQVMsSUFBSSxLQUFLLFVBQVUsS0FBSztBQUkzSCxVQUFJLGVBQWUsTUFBTSxJQUFJLEdBQUc7QUFDNUIsYUFBSyxJQUFJLEVBQUUsS0FBSyxHQUFHO0FBQUEsTUFDdkIsT0FBTztBQUNILGFBQUssSUFBSSxJQUFJLENBQUMsR0FBRztBQUFBLE1BQ3JCO0FBQUEsSUFDSjtBQUVBLGFBQVMsUUFBUSxLQUFLO0FBQ2xCLGFBQU8sQ0FBQyxDQUFDLE9BQU8scUJBQXFCLE9BQU8sVUFBVSxTQUFTLEtBQUssR0FBRztBQUFBLElBQzNFO0FBRUEsYUFBUyxlQUFlLEtBQUssTUFBTTtBQUMvQixhQUFPLE9BQU8sVUFBVSxlQUFlLEtBQUssS0FBSyxJQUFJO0FBQUEsSUFDekQ7QUFFQSxJQUFBRixNQUFLLG1CQUFrQkMsTUFBQUQsTUFBSyxvQkFBTCxPQUFBQyxNQUF3QkM7QUFBQSxFQUUvQzs7O0FDaFVPLFdBQVMsa0JBQWtCLE9BQTJCO0FBQzNELFdBQU8sTUFBTSxZQUFZO0FBQUEsTUFTdkIsWUFBWSxLQUFhLFVBQW1DLENBQUMsR0FBRztBQU5oRSxhQUFRLFlBQTZDLENBQUM7QUFPcEQsYUFBSyxNQUFNO0FBQ1gsYUFBSyxVQUFVO0FBQ2YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxTQUFTO0FBQUEsTUFDaEI7QUFBQSxNQUVPLFFBQWM7QUFDbkIsYUFBSyxVQUFVO0FBQUEsTUFDakI7QUFBQSxNQUVRLGVBQWUsTUFBYyxPQUErQjtBQUNsRSxjQUFNLGtCQUF5QjtBQUFBLFVBQzdCO0FBQUEsVUFDQSxRQUFRO0FBQUEsVUFDUixXQUFXLEtBQUssSUFBSTtBQUFBLFVBQ3BCLFFBQVEsQ0FBQztBQUFBLFVBQ1QsZUFBZSxDQUFDO0FBQUEsVUFDaEIsZ0JBQWdCLE1BQU07QUFBQSxVQUFDO0FBQUEsVUFDdkIsaUJBQWlCLE1BQU07QUFBQSxVQUFDO0FBQUEsUUFDMUI7QUFFQSxZQUFJLFNBQVMsYUFBYSxLQUFLLFdBQVc7QUFDeEMsZUFBSyxVQUFVLEtBQUs7QUFBQSxRQUN0QixXQUFXLFNBQVMsV0FBVyxLQUFLLFNBQVM7QUFDM0MsZUFBSyxRQUFRLGVBQWU7QUFBQSxRQUM5QixXQUFXLFNBQVMsVUFBVSxLQUFLLFFBQVE7QUFDekMsZUFBSyxPQUFPLGVBQWU7QUFBQSxRQUM3QjtBQUNBLGNBQU0sWUFBWSxLQUFLLFVBQVUsSUFBSSxLQUFLLENBQUM7QUFDM0Msa0JBQVUsUUFBUSxDQUFDLGFBQWEsU0FBUyxLQUFZLENBQUM7QUFBQSxNQUN4RDtBQUFBLE1BRU8saUJBQWlCLE1BQWMsVUFBK0I7QUFDbkUsYUFBSyxVQUFVLElBQUksSUFBSSxLQUFLLFVBQVUsSUFBSSxLQUFLLENBQUM7QUFDaEQsYUFBSyxVQUFVLElBQUksRUFBRSxLQUFLLFFBQVE7QUFBQSxNQUNwQztBQUFBLE1BRU8sb0JBQW9CLE1BQWMsVUFBK0I7QUFDdEUsYUFBSyxVQUFVLElBQUksSUFBSSxLQUFLLFVBQVUsSUFBSSxLQUFLLENBQUM7QUFDaEQsYUFBSyxVQUFVLElBQUksSUFBSSxLQUFLLFVBQVUsSUFBSSxFQUFFLE9BQU8sQ0FBQyxNQUFNLE1BQU0sUUFBUTtBQUFBLE1BQzFFO0FBQUEsTUFFQSxNQUFjLFdBQTBCO0FBQ3RDLFlBQUk7QUFDRixnQkFBTSxXQUFXLE1BQU0sTUFBTSxLQUFLLEtBQUs7QUFBQSxVQUNsQyxLQUFLLFVBRDZCO0FBQUEsWUFFckMsZUFBZTtBQUFBLGNBQ2IsY0FBYztBQUFBLFlBQ2hCO0FBQUEsVUFDRixFQUFDO0FBQ0QsZUFBSyxlQUFlLFFBQVEsRUFBRSxNQUFNLEdBQUcsQ0FBQztBQUN4QyxnQkFBTSxTQUFTLFNBQVMsS0FBSyxVQUFVO0FBQ3ZDLGlCQUFPLE1BQU07QUFDWCxrQkFBTSxFQUFFLE1BQU0sTUFBTSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQzFDLGdCQUFJO0FBQU07QUFDVixrQkFBTSxXQUFXLFdBQVcsZ0JBQWdCLE9BQU8sS0FBSztBQUN4RCxrQkFBTSxRQUFRLEtBQUssWUFBWSxRQUFRO0FBQ3ZDLGdCQUFJLE9BQU87QUFDVCxtQkFBSyxlQUFlLE1BQU0sU0FBUyxXQUFXLEtBQUs7QUFBQSxZQUNyRDtBQUFBLFVBQ0Y7QUFBQSxRQUNGLFNBQVMsS0FBVTtBQUNqQixlQUFLLGVBQWUsU0FBUyxFQUFFLE1BQU0sSUFBSSxPQUFPLElBQUksQ0FBQztBQUFBLFFBQ3ZEO0FBQUEsTUFDRjtBQUFBLE1BRVEsWUFBWSxLQUFzQztBQUN4RCxjQUFNLFFBQVEsSUFBSSxNQUFNLElBQUk7QUFDNUIsWUFBSSxRQUEwQixFQUFFLE1BQU0sR0FBRztBQUN6QyxtQkFBVyxRQUFRLE9BQU87QUFDeEIsY0FBSSxLQUFLLFdBQVcsT0FBTyxHQUFHO0FBQzVCLGtCQUFNLFFBQVEsS0FBSyxNQUFNLENBQUMsRUFBRSxLQUFLLElBQUk7QUFBQSxVQUN2QyxXQUFXLEtBQUssV0FBVyxRQUFRLEdBQUc7QUFDcEMsa0JBQU0sUUFBUSxLQUFLLE1BQU0sQ0FBQyxFQUFFLEtBQUs7QUFBQSxVQUNuQyxXQUFXLEtBQUssV0FBVyxLQUFLLEdBQUc7QUFDakMsa0JBQU0sS0FBSyxLQUFLLE1BQU0sQ0FBQyxFQUFFLEtBQUs7QUFBQSxVQUNoQztBQUFBLFFBQ0Y7QUFFQSxZQUFJLE1BQU07QUFBTSxnQkFBTSxPQUFPLE1BQU0sS0FBSyxNQUFNLEdBQUcsRUFBRTtBQUNuRCxlQUFPLE1BQU0sT0FBTyxRQUFRO0FBQUEsTUFDOUI7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDbkVBLE1BQXFCLGdCQUFyQixNQUFxQixlQUF3QztBQUFBLElBZ0JuRCxZQUNOLFdBQ0EsV0FDQSxPQUNBO0FBQ0EsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUNsQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLG9CQUFvQjtBQUN6QixXQUFLLGtCQUFrQjtBQUFBLElBQ3pCO0FBQUEsSUFFQSxPQUFPLFVBQ0wsV0FDQSxXQUNlO0FBQ2YsYUFBTyxJQUFJO0FBQUEsUUFDVCxnQ0FBYSxVQUFVO0FBQUEsUUFDdkIsVUFBVSxXQUFXLE1BQU07QUFBQSxRQUMzQixVQUFVO0FBQUEsTUFDWjtBQUFBLElBQ0Y7QUFBQSxJQUVBLE9BQU8sY0FDTCxPQUNBLFdBQ2U7QUFDZixhQUFPLElBQUksZUFBYyxnQ0FBYSxJQUFJLENBQUMsR0FBRyxLQUFLO0FBQUEsSUFDckQ7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVFBLFdBQVcsTUFBZ0M7QUFDekMsVUFBSSxZQUFZLGVBQWMsVUFBVSxNQUFNLEtBQUssVUFBVTtBQUM3RCxnQkFBVSxXQUFXLEtBQUssSUFBSTtBQUU5QixVQUFJLEtBQUssbUJBQW1CO0FBQzFCLGtCQUFVLEtBQUs7QUFDZixlQUFPO0FBQUEsTUFDVDtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxHQUFHLFdBQThEO0FBQy9ELGFBQU8sVUFBVSxvQkFBb0IsSUFBSTtBQUFBLElBQzNDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1BLE9BQU8sVUFBNkI7QUFDbEMsYUFBTyxJQUFJLFNBQVMsTUFBTTtBQUFBLFFBQ3hCO0FBQUEsUUFDQSxZQUFZO0FBQUEsUUFDWixjQUFjLEtBQUs7QUFBQSxRQUNuQixnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLFlBQVk7QUFBQSxNQUNkLENBQUM7QUFBQSxJQUNIO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1BLFVBQVUsVUFBa0M7QUFDMUMsYUFBTyxJQUFJLFNBQVMsTUFBTTtBQUFBLFFBQ3hCO0FBQUEsUUFDQSxZQUFZO0FBQUEsUUFDWixjQUFjLEtBQUs7QUFBQSxRQUNuQixnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLFlBQVk7QUFBQSxNQUNkLENBQUM7QUFBQSxJQUNIO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFRQSxlQUFlLFlBQStCO0FBQzVDLFVBQUksS0FBSyxXQUFXLFFBQVE7QUFDMUIsY0FBTSxlQUNKO0FBQUE7QUFDRixzQkFBYyxLQUFLLFlBQVk7QUFDL0IsY0FBTSxRQUFRLElBQUksTUFBTSxZQUFZO0FBQ3BDO0FBQUEsVUFDRSxJQUFJLFlBQVksY0FBYyxNQUFNLEtBQUs7QUFBQSxVQUN6QyxLQUFLLGNBQWM7QUFBQSxRQUNyQjtBQUNBO0FBQUEsTUFDRjtBQUVBLFdBQUssb0JBQW9CO0FBQ3pCLGFBQU8sSUFBSSxTQUFTLE1BQU07QUFBQSxRQUN4QjtBQUFBLFFBQ0EsWUFBWTtBQUFBLFFBQ1osY0FBYyxLQUFLO0FBQUEsUUFDbkIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixZQUFZO0FBQUEsTUFDZCxDQUFDO0FBQUEsSUFDSDtBQUFBO0FBQUE7QUFBQTtBQUFBLElBS0EsYUFBd0I7QUFDdEIsYUFBTyxLQUFLLE9BQU8sRUFBRTtBQUFBLElBQ3ZCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBT0EsZUFBZSxVQUFzQztBQUNuRCxhQUFPLElBQUksU0FBUyxNQUFNO0FBQUEsUUFDeEI7QUFBQSxRQUNBLFlBQVksU0FBUyxTQUFTO0FBQUEsUUFDOUIsY0FBYyxLQUFLO0FBQUEsUUFDbkIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixZQUFZO0FBQUEsTUFDZCxDQUFDO0FBQUEsSUFDSDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNQSxPQUFhO0FBQ1gsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFdBQVcsUUFBUSxFQUFFLEdBQUc7QUFDL0MsYUFBSyxXQUFXLENBQUMsRUFBRSxLQUFLLGFBQWE7QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFBQSxJQUVBLFFBQVEsVUFBMEM7QUFDaEQsV0FBSyxrQkFBa0IsT0FBTyxRQUFRO0FBQ3RDLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVPLE1BQU0sV0FBTixNQUFvQztBQUFBLElBTXpDLFlBQVksZUFBOEIsaUJBQWtDO0FBQzFFLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssaUJBQWlCO0FBQUEsSUFDeEI7QUFBQSxJQUNBLE9BQU8sU0FBMEM7QUFDL0MsVUFBSTtBQUNKLFVBQUksTUFBbUQ7QUFDckQscUJBQWEsSUFBSSxNQUFNLEVBQUU7QUFBQSxNQUMzQjtBQUVBLFVBQUksT0FBTyxDQUFDLFVBQW9DO0FBMU5wRCxZQUFBQztBQTJOTSxZQUFJLFdBQVcsQ0FBQyxRQUFRO0FBQ3RCLGNBQUksSUFBSSwwQkFBNEI7QUFDbEMsb0JBQVEsV0FBVyxRQUFRLFFBQVEsSUFBSSxJQUFJO0FBQUEsVUFDN0MsT0FBTztBQUNMLGdCQUFJLFFBQVEsTUFBTTtBQUNoQixzQkFBUSxLQUFLLEdBQUc7QUFBQSxZQUNsQixPQUFPO0FBRUwsa0JBQUksTUFBbUQ7QUFDckQsb0JBQUksQ0FBQyxNQUFNLEtBQUssVUFBVSx1Q0FBdUM7QUFDL0Qsd0JBQU0sZUFBZTtBQUFBLG9CQUE2RCxZQUFLO0FBQUEsb0JBQ3JGLEtBQUs7QUFBQSxrQkFDUCxHQUFDLHlEQUF3RDtBQUFBLHVCQUFLO0FBQUEsb0JBQzVEO0FBQUEsa0JBQ0Y7QUFDQSxnQ0FBYyxLQUFLLFlBQVk7QUFDL0I7QUFBQSxvQkFDRSxJQUFJLFlBQVksY0FBYyxXQUFXLEtBQUs7QUFBQSxvQkFDOUMsTUFBTTtBQUFBLGtCQUNSO0FBQUEsZ0JBQ0Y7QUFBQSxjQUNGO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQ0EsWUFBSSxDQUFDLEtBQUssaUJBQWlCLFlBQVk7QUFDckMsbUJBQVM7QUFBQSxZQUNQO0FBQUEsWUFDQSxNQUFNO0FBQUEsVUFDUixDQUFDO0FBQ0Q7QUFBQSxRQUNGO0FBQ0EsY0FBTSxVQUFVO0FBQUEsVUFDZCxLQUFLLGlCQUFpQjtBQUFBLFVBQ3RCLEtBQUssaUJBQWlCO0FBQUEsVUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QixRQUFRO0FBQUEsV0FDUkEsTUFBQSxRQUFRLFdBQVIsT0FBQUEsTUFBa0IsQ0FBQztBQUFBLFVBQ25CO0FBQUEsVUFDQSxLQUFLLGlCQUFpQjtBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUNBLGFBQU8sS0FBSyxlQUFlLFdBQVcsSUFBSTtBQUFBLElBQzVDO0FBQUEsSUFFQSxLQUFLLElBQWM7QUFDakIsVUFBSSxPQUFPLENBQUMsVUFBb0M7QUFDOUMsWUFBSSxXQUFXLENBQUMsUUFBUTtBQUN0QixnQkFBTSxHQUFHLElBQUksTUFBTSxJQUFJLE1BQU07QUFBQSxRQUMvQjtBQUNBLGNBQU0sVUFBVTtBQUFBLFVBQ2QsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QixLQUFLLGlCQUFpQjtBQUFBLFVBQ3RCLEtBQUssaUJBQWlCO0FBQUEsVUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QjtBQUFBLFVBQ0EsS0FBSyxpQkFBaUI7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFDQSxhQUFPLEtBQUssZUFBZSxXQUFXLElBQUk7QUFBQSxJQUM1QztBQUFBLElBRUEsT0FBTyxRQUF5QixJQUFjO0FBQzVDLFVBQUksT0FBTyxDQUFDLFVBQW9DO0FBQzlDLFlBQUksV0FBVyxDQUFDLFFBQW9DO0FBR2xELGNBQUksT0FBTyxPQUFPO0FBQ2hCLGtCQUFNLGlCQUFpQixDQUFDLFdBQVc7QUFDakMscUJBQU8sUUFBUSxjQUFjLGNBQWMsS0FBSztBQUNoRCxxQkFBTyxNQUFNLFFBQVEsT0FBTyxVQUFVLFNBQVMsQ0FBQztBQUNoRCxrQkFBSSxDQUFDLE9BQU8sV0FBVztBQUNyQix1QkFBTyxPQUFPO0FBQUEsY0FDaEI7QUFBQSxZQUNGO0FBQ0EsZ0JBQUksS0FBSyxpQkFBaUIsWUFBWTtBQUNwQyxrQkFBSSxTQUFTLElBQUk7QUFDakIsa0JBQUksUUFBUTtBQUNWLCtCQUFlLE1BQU07QUFBQSxjQUN2QjtBQUFBLFlBQ0YsT0FBTztBQUNMLHVCQUFTLFVBQVUsSUFBSSxNQUFNO0FBQzNCLCtCQUFlLE1BQU07QUFBQSxjQUN2QjtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQ0EsZ0JBQU0sR0FBRyxJQUFJLE1BQU0sSUFBSSxNQUFNO0FBQUEsUUFDL0I7QUFDQSxZQUFJLGVBQXlCLENBQUM7QUFDOUIsaUJBQVMsT0FBTyxRQUFRO0FBRXRCLGNBQUksT0FBTyxXQUFXLE9BQU8sR0FBRyxLQUFLLFFBQVEsQ0FBQyxPQUFPLFdBQVc7QUFDOUQseUJBQWEsS0FBSyxXQUFXO0FBQzdCO0FBQUEsVUFDRjtBQUNBLGNBQUksT0FBTyxHQUFHLEdBQUc7QUFDZix5QkFBYSxLQUFLLEdBQUc7QUFBQSxVQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFVBQVU7QUFBQSxVQUNkLEtBQUssaUJBQWlCO0FBQUEsVUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QixLQUFLLGlCQUFpQjtBQUFBLFVBQ3RCLEtBQUssaUJBQWlCO0FBQUEsVUFDdEI7QUFBQSxVQUNBO0FBQUEsVUFDQSxLQUFLLGlCQUFpQjtBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUNBLGFBQU8sS0FBSyxlQUFlLFdBQVcsSUFBSTtBQUFBLElBQzVDO0FBQUEsSUFFQSxRQUFRLFlBQXlEO0FBQy9ELFVBQUksa0JBQWtCLENBQUM7QUFDdkIsVUFBSSxNQUFNLFFBQVEsVUFBVSxHQUFHO0FBQzdCLDBCQUFrQjtBQUFBLE1BQ3BCLE9BQU87QUFDTCx3QkFBZ0IsS0FBSyxVQUFVO0FBQUEsTUFDakM7QUFDQSxVQUFJLE9BQU8sQ0FBQyxVQUFvQztBQUM5Qyx3QkFBZ0IsUUFBUSxDQUFDLGNBQWM7QUFuVjdDLGNBQUFBLEtBQUFDO0FBb1ZRLGdCQUFNLFVBQVU7QUFBQSxZQUNkLEtBQUssaUJBQWlCO0FBQUEsWUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxZQUN0QixLQUFLLGlCQUFpQjtBQUFBO0FBQUEsWUFFdEIsdUNBQVc7QUFBQSxhQUNYRCxNQUFBLHVDQUFXLFdBQVg7QUFBQSxZQUFBQSxJQUFtQjtBQUFBLGFBQ25CQyxNQUFBLHVDQUFXLFdBQVg7QUFBQSxZQUFBQSxJQUFtQjtBQUFBLFVBQ3JCO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUNBLGFBQU8sS0FBSyxlQUFlLFdBQVcsSUFBSTtBQUFBLElBQzVDO0FBQUEsSUFFQSxpQkFDRSxXQUNBLEtBQ2dCO0FBQ2hCLFVBQUksVUFBVSxDQUFDO0FBQ2YsVUFBSSxNQUFNLFFBQVEsR0FBRyxHQUFHO0FBQ3RCLGtCQUFVO0FBQUEsTUFDWixPQUFPO0FBQ0wsZ0JBQVEsS0FBSyxHQUFHO0FBQUEsTUFDbEI7QUFDQSxVQUFJLE9BQU8sQ0FBQyxVQUFvQztBQUM5QyxnQkFBUSxRQUFRLENBQUMsT0FBTztBQUN0QixnQkFBTSxVQUFVO0FBQUEsWUFDZCxLQUFLLGlCQUFpQjtBQUFBLFlBQ3RCLEtBQUssaUJBQWlCO0FBQUEsWUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxZQUN0QjtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFVBQ0Y7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQ0EsYUFBTyxLQUFLLGVBQWUsV0FBVyxJQUFJO0FBQUEsSUFDNUM7QUFBQSxJQUVBLGNBQWMsS0FBd0M7QUFDcEQsYUFBTyxLQUFLLCtCQUEwQyxHQUFHO0FBQUEsSUFDM0Q7QUFBQSxJQUVBLGVBQWUsS0FBK0I7QUFDNUMsYUFBTyxLQUFLLGdDQUEyQyxHQUFHO0FBQUEsSUFDNUQ7QUFBQSxJQUVBLGdCQUFnQixLQUErQjtBQUM3QyxhQUFPLEtBQUssaUNBQTRDLEdBQUc7QUFBQSxJQUM3RDtBQUFBLElBRUEsZ0JBQWdCLEtBQStCO0FBQzdDLGFBQU8sS0FBSyxpQ0FBNEMsR0FBRztBQUFBLElBQzdEO0FBQUEsSUFFQSxlQUFlLGFBQXNDO0FBQ25ELFVBQUksT0FBTyxDQUFDLFVBQW9DO0FBQzlDLGNBQU0sVUFBVTtBQUFBLFVBQ2QsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QixLQUFLLGlCQUFpQjtBQUFBLFVBQ3RCLEtBQUssaUJBQWlCO0FBQUEsVUFDdEIsS0FBSyxpQkFBaUI7QUFBQSxVQUN0QjtBQUFBLFVBQ0EsS0FBSyxpQkFBaUI7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFDQSxhQUFPLEtBQUssZUFBZSxXQUFXLElBQUk7QUFBQSxJQUM1QztBQUFBLEVBQ0Y7QUE5TUUsRUFEVyxTQUNJLFdBQVcsQ0FBQzs7O0FDM003QixNQUFBQyxLQUFBO0FBd0NPLE1BQU0sUUFBTixNQUFNLE1BQUs7QUFBQSxJQU9oQixZQUVTLGNBQ0EsUUFDQUMsVUFDQSxlQUNQO0FBSk87QUFDQTtBQUNBLHFCQUFBQTtBQUNBO0FBS1Qsd0JBQTZCLEtBQUssT0FBTyxFQUFFO0FBQUEsUUFDekMsS0FBSyxhQUFhLEVBQUU7QUFBQSxRQUNwQjtBQUFBLE1BQ0Y7QUF5QkEseUJBQThCLEtBQUssT0FBTyxFQUFFO0FBQUEsUUFDMUMsS0FBSyxhQUFhLEVBQUU7QUFBQSxRQUNwQjtBQUFBLE1BQ0Y7QUFDQSwyQkFBZ0IsS0FBSyxhQUFhLEVBQUU7QUFDcEMsMEJBQWUsS0FBSyxhQUFhLEVBQUU7QUFFbkMsNEJBQWlCLEtBQUssT0FBTyxFQUFFLFNBQVMsZ0JBQWdCO0FBRXhELDJCQUFnQyxDQUM5QkMsT0FDQUMsWUFDQSxZQUNNO0FBQ04sWUFBSSxLQUFLLGNBQWMsTUFBTUQsS0FBSSxHQUFHO0FBQ2xDLGlCQUFPLEtBQUssY0FBYyxNQUFNQSxLQUFJO0FBQUEsUUFDdEM7QUFFQSxjQUFNLFVBQVUsS0FBSyxPQUFPLEVBQUUsY0FBaUJBLE9BQU1DLFlBQVcsT0FBTztBQUl2RSxhQUFLLGNBQWMsTUFBTUQsS0FBSSxJQUFJO0FBQ2pDLGVBQU87QUFBQSxNQUNUO0FBRUEsZ0NBQTBDLENBQ3hDQSxPQUNBLGFBQ1M7QUFDVCxpREFBYSxDQUFDLFVBQWtCO0FBQzlCLGNBQUksQ0FBQyxPQUFPO0FBRVY7QUFBQSxVQUNGO0FBQ0EsZUFBSyxPQUFPLEVBQUUsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQztBQUVBLFlBQUksS0FBSyxtQkFBbUIsTUFBTUEsS0FBSSxHQUFHO0FBQ3ZDLG1CQUFTLE1BQU0sS0FBSyxtQkFBbUIsTUFBTUEsS0FBSSxDQUFNO0FBQ3ZEO0FBQUEsUUFDRjtBQUVBLGNBQU0sV0FBVyxLQUFLLE9BQU87QUFDN0IsaUJBQVMsbUJBQXNCQSxPQUFNLENBQUMsT0FBTyxZQUFZO0FBQ3ZELGNBQUksQ0FBQyxTQUFTLEtBQUssT0FBTyxNQUFNLFVBQVU7QUFFeEMsaUJBQUssbUJBQW1CLE1BQU1BLEtBQUksSUFBSTtBQUFBLFVBQ3hDO0FBQ0EsbUJBQVMsT0FBTyxPQUFPO0FBQUEsUUFDekIsQ0FBQztBQUFBLE1BQ0g7QUFFQSwyQkFBZ0IsQ0FBQyxRQUFnQixPQUMvQixLQUFLLGNBQWMsRUFBRSxjQUFjO0FBQUEsTUFBUSxFQUFFO0FBRS9DLDRCQUFpQixDQUFDLE9BQXdCO0FBQ3hDLGVBQU8sSUFBSSxnQkFBUSxJQUFJLElBQUksSUFBSTtBQUFBLE1BQ2pDO0FBRUEseUJBQWMsQ0FBQyxPQUF1QixZQUF1QztBQUMzRSxZQUFJO0FBQ0osWUFBSSxRQUFRLEtBQUssR0FBRztBQUNsQixxQkFBVztBQUFBLFFBQ2IsT0FBTztBQUNMLGNBQUk7QUFDSixjQUFJLE9BQU8sVUFBVSxVQUFVO0FBQzdCLHNCQUFVLEtBQUssVUFBVSxLQUFLO0FBQUEsVUFDaEMsT0FBTztBQUNMLHNCQUFVO0FBQUEsVUFDWjtBQUNBLHFCQUFXLElBQUksTUFBTSxPQUFPO0FBQUEsUUFDOUI7QUFDQSxjQUFNLEVBQUUsUUFBUSxRQUFRLElBQUksV0FBVyxDQUFDO0FBQ3hDLFlBQUk7QUFDSixnQkFBUSxPQUFPO0FBQUEsVUFDYixLQUFLO0FBQ0g7QUFDQTtBQUFBLFVBQ0YsS0FBSztBQUNIO0FBQ0E7QUFBQSxVQUNGLEtBQUs7QUFDSDtBQUNBO0FBQUEsVUFDRjtBQUNFO0FBQUEsUUFDSjtBQUNBLGFBQUssT0FBTyxFQUFFLGdCQUFnQixVQUFVLFNBQVMsT0FBTyxVQUFVO0FBQUEsTUFDcEU7QUFFQSw0QkFBaUIsQ0FDZixNQUNBRSxZQUNTLEtBQUssT0FBTyxFQUFFLGVBQWU7QUFBQSxNQUFNQSxPQUFNO0FBRXBELHlCQUFjLENBQW1CLFNBQXlCO0FBQ3hELGVBQU8sS0FBSyxPQUFPLEVBQUUsWUFBb0IsSUFBSTtBQUFBLE1BQy9DO0FBRUEseUJBQWMsS0FBSyxPQUFPLEVBQUUsU0FBUyxhQUFhO0FBS2xELHFCQUFVLENBQ1IsTUFDQSxhQUNHO0FBQ0gsWUFBSSxDQUFDLFNBQVMsSUFBSSxHQUFHO0FBQ25CLGdCQUFNLElBQUksTUFBTSx3Q0FBd0M7QUFBQSxRQUMxRDtBQUNBLFlBQUksQ0FBQyxTQUFTLEtBQUssYUFBYSxDQUFDLEtBQUssQ0FBQyxTQUFTLEtBQUssS0FBSyxDQUFDLEdBQUc7QUFDNUQsZ0JBQU0sSUFBSSxNQUFNLDhDQUE4QztBQUFBLFFBQ2hFO0FBQ0EsWUFBSSxDQUFDLFdBQVcsUUFBUSxHQUFHO0FBQ3pCLGdCQUFNLElBQUksTUFBTSwyQ0FBMkM7QUFBQSxRQUM3RDtBQUVBLGFBQUssY0FBYyxFQUFFLFFBQVEsTUFBTSxRQUFRO0FBQUEsTUFDN0M7QUFFQSwwQkFBZSxLQUFLLE9BQU8sRUFBRSxTQUFTLGNBQWM7QUFJcEQsa0NBQXVCLEtBQUssT0FBTyxFQUFFLFNBQ25DLHNCQUNGO0FBRUEseUJBQTJCLEtBQUssT0FBTyxFQUFFO0FBRXpDLGdDQUFxQixLQUFLLE9BQU8sRUFBRSxZQUFZO0FBaUIvQztBQUFBLG1DQUF3QixDQUFJLEtBQWEsVUFBbUI7QUFDMUQsYUFBSyw0QkFBNEI7QUFBQSxVQUMvQjtBQUFBLFVBQ0EsTUFBTTtBQUFBLFlBQ0o7QUFBQSxZQUNBO0FBQUEsVUFDRjtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0g7QUFFQSxtQ0FBd0IsQ0FDdEIsS0FDQSxhQUNTO0FBRVQsYUFBSyxhQUFhLEVBQUUsc0JBQXNCLEtBQUssUUFBUTtBQUFBLE1BQ3pEO0FBRUEscUNBQTBCLENBQ3hCLEtBQ0EsYUFDVztBQUVYLFlBQUksYUFBYSxNQUFLO0FBQ3RCLGFBQUssYUFBYSxFQUFFLHdCQUF3QixLQUFLLFlBQVksUUFBUTtBQUNyRSxlQUFPO0FBQUEsTUFDVDtBQUVBLHVDQUE0QixDQUFDLEtBQWEsZUFBdUI7QUFDL0QsYUFBSyw0QkFBNEI7QUFBQSxVQUMvQjtBQUFBLFVBQ0EsTUFBTTtBQUFBLFlBQ0o7QUFBQSxZQUNBO0FBQUEsVUFDRjtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0g7QUFFQSx3QkFBYSxLQUFLLGNBQWMsRUFBRTtBQUNsQyw0QkFBaUIsS0FBSyxjQUFjLEVBQUU7QUFDdEMsMEJBQWUsS0FBSyxjQUFjLEVBQUU7QUFDcEMsMEJBQWUsS0FBSyxjQUFjLEVBQUU7QUFDcEMsdUJBQVksS0FBSyxjQUFjLEVBQUU7QUFDakMsdUJBQVksS0FBSyxjQUFjLEVBQUU7QUFFakMsa0NBQXVCLEtBQUssY0FBYyxFQUFFO0FBRTVDLG9DQUF3QkosTUFBQSxLQUFLLGFBQWEsRUFBRTtBQUFBLE1BQ3pDLDRCQURxQixnQkFBQUEsSUFDSTtBQUU1QixxQ0FBMEIsQ0FDeEIsTUFDQSxVQUNBLFdBQ1M7QUFoU2IsWUFBQUE7QUFpU0ksWUFBSSxDQUFDLFNBQVMsSUFBSSxLQUFLLENBQUMsTUFBTSxRQUFRLEtBQUssSUFBSSxHQUFHO0FBQ2hELGdCQUFNLE1BQU07QUFBQSxZQUNWLE1BQU07QUFBQSxZQUNOLEtBQ0U7QUFBQTtBQUFBLFlBQ0YsU0FBUyxDQUFDO0FBQUEsVUFDWjtBQUNBLGNBQUksVUFBVTtBQUNaLHFCQUFTLEdBQUc7QUFBQSxVQUNkO0FBQ0E7QUFBQSxRQUNGO0FBQ0EsWUFDRSxXQUNDLENBQUMsT0FBTyxVQUFVLE9BQU8sWUFBWSxLQUFLLE9BQU87QUFBQSxRQUFnQixJQUNsRTtBQUNBLG1CQUFTLGlDQUFLLFNBQUwsRUFBYSxjQUFjLElBQU07QUFBQSxRQUM1QztBQUNBLGNBQU0sZ0JBQWVBLE1BQUEsS0FBSyxhQUFhLEVBQUUsa0JBQ3RDO0FBQUEsUUFEa0IsZ0JBQUFBLElBQ0U7QUFDdkIsWUFBSSxjQUFjO0FBQ2hCLHVCQUFhLE1BQU0sVUFBVSwwQkFBVSxDQUFDLENBQUM7QUFBQSxRQUMzQztBQUFBLE1BQ0Y7QUFFQSxxQ0FBeUIsVUFBSyxhQUFhLEVBQUU7QUFBQSxNQUMxQyx1QkFEc0IsbUJBQ0Y7QUFFdkIsMkJBQWdCLENBQUMsU0FBaUIsWUFBMkI7QUFDM0QsUUFBQUssc0JBQWEsV0FBVyxPQUFPLElBQUk7QUFDbkMsWUFBSSxXQUFXLENBQUM7QUFDaEIsaUJBQVMsT0FBTyxJQUFJO0FBQ3BCLFFBQUFBLHNCQUFhLGlCQUFpQixpQkFBaUIsUUFBUTtBQUFBLE1BQ3pEO0FBRUEsMkJBQWdCLENBQWMsWUFBdUI7QUFwVXZELFlBQUFMO0FBcVVJLFlBQUksT0FBT0ssc0JBQWEsV0FBVyxPQUFPO0FBQzFDLFlBQUksTUFBNEI7QUFDOUIsY0FBSSxTQUFTLFFBQVc7QUFDdEIsb0JBQU9MLE1BQUEsS0FBSyxPQUFPLEVBQUUsY0FBYztBQUFBLFlBQTVCLGdCQUFBQSxJQUEwRDtBQUFBLGNBQy9EO0FBQUEsY0FDQTtBQUFBLFVBQ0osT0FBTztBQUNMLGlCQUFLLGFBQWEsRUFBRSxpQkFBaUIsU0FBUyxJQUFJO0FBQUEsVUFDcEQ7QUFBQSxRQUNGO0FBQ0EsZUFBTztBQUFBLE1BQ1Q7QUFFQSx3Q0FBNkIsQ0FBSSxhQUMvQkssc0JBQWE7QUFBQSxNQUFpQixpQkFBaUIsUUFBUTtBQUV6RCxzQ0FBMkIsQ0FBSSxhQUM3QkEsc0JBQWE7QUFBQSxNQUFpQixlQUFlLFFBQVE7QUFFdkQscUNBQTBCLENBQUMsT0FBZUMsWUFDeEMsS0FBSyxhQUFhLEVBQUU7QUFBQSxNQUF3QixPQUFPQSxPQUFNO0FBRzNEO0FBQUEsb0JBQVMsQ0FBQyxPQUFlLGFBQXlCO0FBQ2hELGFBQUssY0FBYyxFQUFFLE9BQU8sT0FBTyxRQUFRO0FBQUEsTUFDN0M7QUFFQSw0QkFBaUIsQ0FBQyxVQUFrQjtBQUNsQyxhQUFLLGNBQWMsRUFBRSxlQUFlLEtBQUs7QUFBQSxNQUMzQztBQUVBLDJCQUFnQixDQUFDLFVBQWtCO0FBQ2pDLGFBQUssY0FBYyxFQUFFLGNBQWMsS0FBSztBQUFBLE1BQzFDO0FBSUEsbUNBQXdCLENBQ3RCLEtBQ0EsU0FDQSxVQUNBLE9BQ0csS0FBSyxjQUFjO0FBQUEsTUFBRSxzQkFBc0IsS0FBSyxTQUFTLFVBQVUsRUFBRTtBQUcxRTtBQUFBLDRCQUFpQixDQUFDLFFBQWdCLGFBQW9DO0FBQ3BFLGNBQU0sc0JBQXNCLE1BQU07QUFDaEMsbUJBQVM7QUFBQSxZQUNQLE1BQU07QUFBQSxZQUNOLE1BQU0sRUFBRSxLQUFLLFFBQVEsTUFBTSxNQUFNLGVBQWUsSUFBSSxNQUFNLFFBQVE7QUFBQSxZQUNsRSxRQUFRLEVBQUUsUUFBUSxRQUFRLE9BQU8sT0FBTyxRQUFRLEdBQUc7QUFBQSxVQUNyRCxDQUFDO0FBQUEsUUFDSDtBQUVBLFlBQUksS0FBSyxPQUFPLEVBQUUsMkJBQTJCLElBQUksTUFBTSxHQUFHO0FBQ3hELDhCQUFvQjtBQUNwQjtBQUFBLFFBQ0Y7QUFFQSxjQUFNLGdCQUFnQixDQUFDLFdBQWdCO0FBQ3JDLGNBQUksT0FBTyxlQUFlLE1BQU07QUFDOUIsWUFBQUQsc0JBQWEscUJBQXFCLEtBQUssT0FBTyxHQUFHLE1BQU07QUFDdkQsZ0NBQW9CO0FBQUEsVUFDdEIsT0FBTztBQUNMLHFCQUFTLE1BQU07QUFBQSxVQUNqQjtBQUFBLFFBQ0Y7QUFFQSxhQUFLLGNBQWMsRUFBRSxlQUFlLFFBQVEsYUFBYTtBQUFBLE1BQzNEO0FBRUEsa0NBQWlELENBQy9DLFNBQ0EsY0FDQSxVQUErQixDQUFDLE1BRzdCO0FBQ0gsZUFBTyxJQUFJLEtBQUssUUFBUSxDQUFDLFNBQVMsV0FBVztBQUszQyxjQUFJLE1BQWdCLENBQUM7QUFDckIsY0FBSTtBQUNKLGNBQUksTUFBTSxRQUFRLE9BQU8sR0FBRztBQUMxQixrQkFBTTtBQUNOLGtCQUFNO0FBQUEsVUFDUixXQUFXLE9BQU8saUJBQWlCLFVBQVU7QUFDM0Msa0JBQU0sQ0FBQyxPQUFPO0FBQ2Qsa0JBQU07QUFBQSxVQUNSLE9BQU87QUFDTCxrQkFBTTtBQUNOLHNCQUFVO0FBQUEsVUFDWjtBQUNBLGNBQUksS0FBSyxPQUFPLEVBQUUsMkJBQTJCLElBQUksR0FBRyxHQUFHO0FBRXJELG9CQUFRO0FBQUEsY0FDTixNQUFNO0FBQUEsY0FDTixNQUFNLEVBQUUsS0FBVSxNQUFNLE9BQU8sZUFBZSxJQUFJLE1BQU0sU0FBUztBQUFBLGNBQ2pFLFFBQVEsRUFBRSxRQUFRLEtBQUssT0FBTyxPQUFPLFFBQVEsR0FBRztBQUFBLFlBQ2xELENBQXNDO0FBQ3RDO0FBQUEsVUFDRjtBQUVBLGVBQUssY0FBYyxFQUFFO0FBQUEsWUFDbkI7QUFBQSxZQUNBO0FBQUEsWUFDQSxDQUFDLFFBQVE7QUFDUCxrQkFBSSxPQUFPLElBQUksUUFBUSxHQUFHO0FBQ3hCLHdCQUFRLEdBQXdDO0FBQUEsY0FDbEQsT0FBTztBQUNMLHVCQUFPLEdBQUc7QUFBQSxjQUNaO0FBQUEsWUFDRjtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUVBLG1CQUFRLENBQUMsT0FBb0IsU0FBMEM7QUFDckUsZUFBTyxJQUFJLEtBQUssUUFBUSxDQUFDLFNBQVMsV0FBVztBQTliakQsY0FBQUwsS0FBQU87QUErYk0sZ0JBQU0sVUFBVSxJQUFJRixzQkFBYSxRQUFRLE9BQU8sSUFBSTtBQUNwRCxnQkFBTSxTQUFTLFFBQVE7QUFDdkIsY0FBSSxPQUFPLFNBQVM7QUFDbEIsbUJBQU8sT0FBTyxPQUFPLE1BQU07QUFBQSxVQUM3QjtBQUVBLGlCQUFPLGlCQUFpQixTQUFTLENBQUMsVUFBVTtBQUMxQyxtQkFBTyxPQUFPLE1BQU07QUFBQSxVQUN0QixDQUFDO0FBRUQsZ0JBQU0sbUNBQWtDRSxPQUFBUCxNQUFBLEtBQUssT0FBTyxFQUFFO0FBQUEsVUFBZCxnQkFBQUEsSUFDcEMscUJBRG9DLGdCQUFBTyxJQUNsQjtBQUN0QixrQkFBUSxjQUNOLGlDQUNGLElBQUk7QUFDSixnQkFBTSxXQUFXO0FBQUEsWUFDZixRQUFRLFFBQVE7QUFBQSxZQUNoQixLQUFLLFFBQVE7QUFBQSxZQUNiLFFBQVEsS0FBSyxhQUFhLEVBQUU7QUFBQSxZQUM1QixTQUFTLE9BQU8sWUFBWSxRQUFRLFFBQVEsUUFBUSxDQUFDO0FBQUEsWUFDckQsTUFBTSxRQUFRO0FBQUEsWUFDZCxlQUFlLFFBQVE7QUFBQSxVQUN6QjtBQUNBLGdCQUFNLGVBQ0osUUFBUSxjQUFjLGNBQWMsS0FDcEM7QUFDRixlQUFLLE9BQU8sRUFBRSxjQUFjLGdCQUFnQjtBQUFBLFlBQzFDO0FBQUEsWUFDQSxDQUFDLGFBQWtCO0FBQ2pCLGtCQUFJLE9BQU8sU0FBUztBQUNsQjtBQUFBLGNBQ0Y7QUFDQSxrQkFBSTtBQUNGLHNCQUFNLHdCQUF3QixLQUFLLEtBQUssT0FBTyxHQUFFLHFCQUFzQjtBQUV2RSxzQkFBTSxPQUFPLElBQUlGLHNCQUFhO0FBQUEsa0JBQzVCLGVBQWUsd0JBQXdCLFNBQVM7QUFBQSxrQkFDaEQ7QUFBQSxrQkFDQTtBQUFBLGdCQUNGO0FBRUEsb0JBQUksY0FBYztBQUNoQix3QkFBTSxLQUFLLEtBQUssY0FBYyxhQUFhO0FBQzNDLHVCQUFLLE9BQU8sRUFBRSxtQkFBbUI7QUFBQSxvQkFDL0I7QUFBQSxvQkFDQSxDQUFDLFdBQWdCO0FBQ2YsNEJBQU0sUUFBUSxPQUFPO0FBQ3JCLDBCQUFJLFVBQVUsVUFBVTtBQUN0Qiw4Q0FBc0IsT0FBTyxPQUFPLElBQUk7QUFBQSxzQkFDMUMsV0FBVyxVQUFVLFNBQVM7QUFDNUIsOENBQXNCLE1BQU07QUFBQSxzQkFDOUIsV0FBVyxVQUFVLFdBQVc7QUFDOUIsOENBQXNCLFFBQVEsT0FBTyxLQUFLO0FBQUEsc0JBQzVDO0FBQUEsb0JBQ0Y7QUFBQSxrQkFDRjtBQUFBLGdCQUNGO0FBQ0Esd0JBQVEsSUFBSTtBQUFBLGNBQ2QsU0FBUyxHQUFHO0FBSVYsdUJBQU8sSUFBSSxVQUFVLFNBQVMsVUFBVSxDQUFDO0FBQUEsY0FDM0M7QUFBQSxZQUNGO0FBQUEsWUFDQSxDQUFDLFVBQWU7QUFDZCxrQkFBSSxPQUFPLFNBQVM7QUFDbEI7QUFBQSxjQUNGO0FBQ0EscUJBQU8sSUFBSSxVQUFVLE1BQU0sT0FBTyxDQUFDO0FBQUEsWUFDckM7QUFBQSxVQUNGO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUVBLHlCQUFjLGtCQUFrQixLQUFLLEtBQUs7QUFNMUMsaUNBQXNCLENBQUMsY0FBc0M7QUFDM0QsZUFBTyxjQUFjO0FBQUEsVUFDbkI7QUFBQSxZQUNFLFdBQVcsS0FBSyxhQUFhO0FBQUEsWUFDN0IsTUFBTTtBQUFBLFVBQ1I7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxtQ0FBd0IsQ0FBQyxhQUN2QixLQUFLLGFBQWEsRUFBRTtBQUFBLE1BQXNCLFFBQVE7QUFFcEQsa0NBQXVCLENBQUMsZ0JBQ3RCLEtBQUssYUFBYSxFQUFFO0FBQUEsTUFBcUIsV0FBVztBQU10RCx3QkFBMEIsQ0FDeEIsS0FDQSxZQUNNO0FBQ04sY0FBTSxFQUFFLGFBQWEsY0FBYyxJQUFJO0FBQ3ZDLGNBQU0sV0FBVyxhQUFhLE1BQU07QUFDcEMsWUFBSSxLQUFLLFdBQVcsTUFBTSxRQUFRLEdBQUc7QUFDbkMsaUJBQU8sS0FBSyxXQUFXLE1BQU0sUUFBUTtBQUFBLFFBQ3ZDO0FBQ0EsY0FBTSxVQUFVLEtBQUssT0FBTyxFQUFFLFdBQWMsS0FBSyxPQUFPO0FBQ3hELGFBQUssV0FBVyxNQUFNLFFBQVEsSUFBSTtBQUNsQyxlQUFPO0FBQUEsTUFDVDtBQUVBLHlCQUFjLEtBQUssY0FBYyxFQUFFO0FBRW5DLHFDQUEwQixDQUFDLFNBQXVDO0FBQ2hFLGFBQUssYUFBYSxFQUFFLHdCQUF3QixJQUFJO0FBQUEsTUFDbEQ7QUFFQSw2QkFBa0IsTUFBd0I7QUFDeEMsZUFBT0Esc0JBQWEsbUJBQW1CLEtBQUssT0FBTyxFQUFFLFdBQVc7QUFBQSxNQUNsRTtBQUVBLDZCQUFrQixDQUNoQixJQUNBLFdBQ0EsWUFDRztBQUNILGVBQU8sSUFBSSxZQUFZLElBQUksV0FBVyxPQUFPO0FBQUEsTUFDL0M7QUE1Z0JFLFdBQUssS0FBSyxNQUFTO0FBQUEsSUFDckI7QUFBQSxJQU9PLE9BQU8sUUFBdUI7QUFDbkMsV0FBSyxLQUFLLE1BQU07QUFBQSxJQUNsQjtBQUFBLElBRVEsS0FBSyxRQUF3QjtBQUNuQyxVQUFJLFFBQVE7QUFDVixhQUFLLFNBQVM7QUFFZCxZQUFJLENBQUMsT0FBTyxFQUFFLE9BQU8sVUFBVTtBQUM3QixlQUFLLGdCQUFnQixLQUFLLGNBQWMsRUFBRSxpQkFBaUIsQ0FBQztBQUFBLFFBQzlEO0FBQ0EsYUFBSyxlQUFlLEtBQUssY0FBYyxFQUFFLGdCQUFnQixDQUFDO0FBQUEsTUFDNUQsT0FBTztBQUNMLGNBQU0sUUFBUSxDQUFDO0FBQ2YsYUFBSyxjQUFjLFFBQVE7QUFDM0IsYUFBSyxtQkFBbUIsUUFBUTtBQUNoQyxhQUFLLFdBQVcsUUFBUSxDQUFDO0FBQ3pCLGFBQUssZ0JBQWdCLEtBQUssY0FBYyxFQUFFLGlCQUFpQixDQUFDO0FBQzVELGFBQUssZUFBZSxLQUFLLGNBQWMsRUFBRSxnQkFBZ0IsQ0FBQztBQUMxRCxhQUFLLFlBQVksQ0FBQztBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBd0lBLDRCQUE0QixPQUEyQjtBQUNyRCxVQUFJLGNBQWMsS0FBSyxlQUFlLEVBQUUsY0FBYyxLQUFLO0FBRzNELFVBQUksZUFBZSxHQUFHO0FBQ3BCO0FBQUEsTUFDRjtBQUtBLFdBQUssYUFBYSxFQUFFLGNBQWMsS0FBSztBQUFBLElBQ3pDO0FBQUEsSUFxU0EsSUFBSSxpQkFBaUI7QUFDbkIsYUFBTyxLQUFLLE9BQU8sRUFBRTtBQUFBLElBQ3ZCO0FBQUEsSUFrQkEsZUFBZSxVQUE0QjtBQUN6QyxXQUFLLGNBQWMsRUFBRSxlQUFlLFFBQVE7QUFBQSxJQUM5QztBQUFBLEVBaUNGO0FBMWhCRSxFQURXLE1BQ0osOEJBQXNDO0FBRHhDLE1BQU0sT0FBTjs7O0FDM0JBLE1BQU0sa0JBQU4sTUFBc0I7QUFBQSxJQUkzQixZQUFZLGVBQXVCO0FBRm5DLFdBQVEsa0JBQXVCO0FBTS9CLHlCQUFjLENBQUMsT0FBWSxZQUFvQztBQUM3RCxZQUFJLEtBQUssb0JBQW9CLFFBQVc7QUFDdEMsZUFBSyxrQkFBa0IsS0FBSyxlQUFlO0FBQUEsUUFDN0M7QUFDQSxZQUFJLEtBQUssbUJBQW1CLEtBQUssZ0JBQWdCLGFBQWE7QUFDNUQsaUJBQU8sS0FBSyxnQkFBZ0IsWUFBWSxPQUFPLE9BQU87QUFBQSxRQUN4RCxPQUFPO0FBQ0wsaUJBQU87QUFBQSxZQUNMLE9BQU8sTUFBTTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQWRFLFdBQUssaUJBQWlCO0FBQUEsSUFDeEI7QUFBQSxFQWNGOzs7QUM3Qk8sTUFBTSxrQkFBTixNQUFzQjtBQUFBLElBSTNCLFlBQVksZUFBdUI7QUFLbkMsNEJBQWlCLE1BQVk7QUFDM0IsYUFBSyxnQkFBZ0IsZUFBZTtBQUFBLE1BQ3RDO0FBRUEsMEJBQWUsQ0FBQyxZQUE0QztBQUMxRCxhQUFLLGdCQUFnQixhQUFhLE9BQU87QUFBQSxNQUMzQztBQUVBLGtDQUF1QixDQUFDLFlBR1o7QUFDVixhQUFLLGdCQUFnQixxQkFBcUIsT0FBTztBQUFBLE1BQ25EO0FBakJFLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssa0JBQWtCLEtBQUssZUFBZTtBQUFBLElBQzdDO0FBQUEsRUFnQkY7OztBQ1pBLE1BQU0sZ0NBQU4sTUFBb0M7QUFBQSxJQUlsQyxZQUFZLFVBQWtCLFVBQW9CO0FBQ2hELFdBQUssWUFBWTtBQUNqQixXQUFLLFlBQVk7QUFBQSxJQUNuQjtBQUFBLElBRUEsZUFBZSxNQUFvQjtBQUNqQyxXQUFLLFVBQVUsSUFBSTtBQUFBLElBQ3JCO0FBQUEsRUFDRjtBQUVPLE1BQU0sdUJBQU4sTUFBNEQ7QUFBQSxJQU9qRSxZQUNFLElBQ0EsNEJBQ0EsU0FDQTtBQUNBLFdBQUssTUFBTTtBQUNYLFdBQUssOEJBQThCO0FBQ25DLFdBQUssV0FBVztBQUNoQixXQUFLLHNCQUFzQixDQUFDO0FBQzVCLFdBQUssa0JBQWtCO0FBQUEsUUFDckIsTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsS0FBSztBQUFBLFFBQ0wsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxJQUNGO0FBQUEsSUFFQSxXQUFXLFVBQWtCLFNBQW9DO0FBQy9ELFdBQUssNEJBQTRCO0FBQUEsUUFDL0IsS0FBSztBQUFBLFFBQ0w7QUFBQSxRQUNBLFdBQVcsS0FBSztBQUFBLE1BQ2xCO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLG1CQUFtQixTQUFvQztBQUNyRCxXQUFLLDRCQUE0QjtBQUFBLFFBQy9CLEtBQUs7QUFBQSxRQUNMLFdBQVcsS0FBSztBQUFBLE1BQ2xCO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLGlCQUFpQixTQUFvQztBQUNuRCxXQUFLLDRCQUE0QjtBQUFBLFFBQy9CLEtBQUs7QUFBQSxRQUNMLFdBQVcsS0FBSztBQUFBLE1BQ2xCO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLFFBQVEsVUFBa0IsVUFBMEI7QUFDbEQsV0FBSyxvQkFBb0I7QUFBQSxRQUN2QixJQUFJLDhCQUE4QixVQUFVLFFBQVE7QUFBQSxNQUN0RDtBQUNBLFdBQUssNEJBQTRCO0FBQUEsUUFDL0IsS0FBSztBQUFBLFFBQ0w7QUFBQSxRQUNBLEtBQUssb0JBQW9CLFNBQVM7QUFBQSxNQUNwQztBQUFBLElBQ0Y7QUFBQSxJQUVBLGFBQW1CO0FBQ2pCLFdBQUssNEJBQTRCLFdBQVcsS0FBSyxHQUFHO0FBQ3BELFdBQUssU0FBUyxlQUFlLEtBQUssR0FBRztBQUFBLElBQ3ZDO0FBQUEsSUFFQSxlQUFlLFlBQW9CLE1BQW9CO0FBQ3JELFVBQUksYUFBYSxLQUFLLG9CQUFvQixRQUFRO0FBQ2hELGFBQUssb0JBQW9CLFVBQVUsRUFBRSxlQUFlLElBQUk7QUFBQSxNQUMxRDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSw4QkFBTixNQUFrQztBQUFBLElBTXZDLFlBQVksZUFBdUI7QUFDakMsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxjQUFjO0FBQ25CLFdBQUssYUFBYSxDQUFDO0FBQ25CLFdBQUssa0JBQWtCO0FBQUEsUUFDckIsWUFBWSxDQUFDLENBQUM7QUFBQSxRQUNkLGNBQWM7QUFBQSxRQUNkLFlBQVk7QUFBQSxNQUNkO0FBQUEsSUFDRjtBQUFBLElBRUEsMkJBQ0UsYUFDQSxTQUNzQjtBQUN0QixVQUFJLDZCQUE2QixLQUFLLGVBQ3BDO0FBQUEsT0FDRjtBQUNBLFlBQU0sV0FBVyxJQUFJO0FBQUEsUUFDbkIsS0FBSztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUNBLFdBQUssV0FBVyxLQUFLLFdBQVcsSUFBSTtBQUNwQyxpQ0FBMkI7QUFBQSxRQUN6QixLQUFLO0FBQUEsUUFDTDtBQUFBLFFBQ0EsV0FBVyxLQUFLO0FBQUEsTUFDbEI7QUFDQSxXQUFLO0FBQ0wsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLFlBQVksWUFBMEM7QUFDcEQsYUFBTyxLQUFLLFdBQVcsVUFBVTtBQUFBLElBQ25DO0FBQUEsSUFFQSxlQUFlLFlBQTBCO0FBQ3ZDLFdBQUssV0FBVyxVQUFVLElBQUk7QUFBQSxJQUNoQztBQUFBLEVBQ0Y7OztBQ3hJQSxNQUFNLGVBQWU7QUFBQSxJQUNuQixlQUFlO0FBQUEsRUFDakI7QUFFTyxNQUFNLHNCQUFOLE1BQTBEO0FBQUEsSUFJL0QsWUFBWSxTQUF1QixVQUErQjtBQUNoRSxXQUFLLFdBQVc7QUFDaEIsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxpQkFBaUIsQ0FBQztBQUFBLElBQ3pCO0FBQUEsSUFFQSxRQUFRLE9BQXVCO0FBRTdCLFVBQUksS0FBSyxlQUFlLFNBQVMsR0FBRztBQUNsQztBQUFBLE1BQ0Y7QUFFQSxXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFNBQVM7QUFBQSxRQUNaLGFBQWE7QUFBQSxRQUNiLEtBQUssbUJBQW1CLEtBQUssSUFBSTtBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLElBRUEsYUFBbUI7QUFDakIsV0FBSyxpQkFBaUIsQ0FBQztBQUN2QixXQUFLLFNBQVM7QUFBQSxRQUNaLGFBQWE7QUFBQSxRQUNiLEtBQUssbUJBQW1CLEtBQUssSUFBSTtBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLElBRUEsbUJBQW1CLE9BQStCO0FBQ2hELFVBQUksS0FBSyxlQUFlLFdBQVcsR0FBRztBQUNwQztBQUFBLE1BQ0Y7QUFFQSxVQUFJRyxhQUFZLE1BQU0sWUFBWSxNQUFNLE1BQU07QUFDOUMsVUFDRSxLQUFLLGVBQWUsU0FBU0EsVUFBUyxLQUN0QyxLQUFLLGVBQWU7QUFBQSxNQUFTLE1BQU0sU0FBUyxHQUM1QztBQUNBLGFBQUssZUFBZSxLQUFLO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDN0NBLE1BQU1DLGdCQUFlO0FBQUEsSUFDbkIsU0FBUztBQUFBLElBQ1QsVUFBVTtBQUFBLEVBQ1o7QUFVQSxNQUFxQixjQUFyQixNQUF5RDtBQUFBLElBaUJ2RCxZQUFZLFNBQXVCLFdBQXNCO0FBQ3ZELFdBQUssV0FBVztBQUNoQixXQUFLLDJCQUEyQixVQUFVO0FBQzFDLFdBQUssbUJBQW1CLFVBQVU7QUFDbEMsV0FBSyxjQUFjLFVBQVU7QUFDN0IsV0FBSyxnQkFBZ0IsVUFBVTtBQUMvQixXQUFLLGNBQWMsVUFBVTtBQUM3QixXQUFLLGVBQWUsVUFBVTtBQUM5QixXQUFLLGlCQUFpQixVQUFVO0FBQ2hDLFdBQUssc0JBQXNCLFVBQVU7QUFDckMsV0FBSyxnQ0FBZ0MsVUFBVTtBQUFBLElBQ2pEO0FBQUEsSUFFQSxhQUFhLFdBQW1CLFFBQXNCO0FBQ3BELFdBQUssY0FBYyxXQUFXLE1BQU07QUFBQSxJQUN0QztBQUFBLElBRUEsYUFBYTtBQUNYLFdBQUssWUFBWTtBQUFBLElBQ25CO0FBQUEsSUFFQSxZQUFZLFdBQW1CLFFBQXNCO0FBQ25ELFdBQUssYUFBYSxXQUFXLE1BQU07QUFBQSxJQUNyQztBQUFBLElBRUEsZ0JBQWdCO0FBQ2QsYUFBTyxLQUFLLGVBQWU7QUFBQSxJQUM3QjtBQUFBLElBRUEsZUFBZSxVQUFvRDtBQUNqRSxhQUFPLElBQUksb0JBQW9CLEtBQUssVUFBVSxRQUFRO0FBQUEsSUFDeEQ7QUFBQSxJQUVBLHFCQUFxQjtBQUNuQixhQUFPLEtBQUssb0JBQW9CO0FBQUEsSUFDbEM7QUFBQSxJQUVBLGtCQUFrQixVQUFnQztBQUNoRCxXQUFLLFNBQVMsWUFBWUEsY0FBYSxTQUFTLFNBQVMsU0FBUyxRQUFRO0FBQzFFLFdBQUssU0FBUztBQUFBLFFBQ1pBLGNBQWE7QUFBQSxRQUNiLFNBQVM7QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVBLHFCQUFxQixVQUEwQjtBQUM3QyxXQUFLLFNBQVMsZUFBZUEsY0FBYSxTQUFTLFNBQVMsT0FBTztBQUNuRSxXQUFLLFNBQVMsZUFBZUEsY0FBYSxVQUFVLFNBQVMsUUFBUTtBQUFBLElBQ3ZFO0FBQUEsSUFFQSwwQkFBMEI7QUFDeEIsV0FBSyxTQUFTLG1CQUFtQkEsY0FBYSxPQUFPO0FBQ3JELFdBQUssU0FBUyxtQkFBbUJBLGNBQWEsUUFBUTtBQUFBLElBQ3hEO0FBQUEsSUFDQSw4QkFBK0M7QUFDN0MsWUFBTSxrQkFBa0IsS0FBSyx5QkFBeUI7QUFDdEQsVUFBSSxpQkFBaUI7QUFDbkIsYUFBSyxpQkFBaUIsZ0JBQWdCLFVBQVU7QUFBQSxNQUNsRDtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFDQSx3QkFDRSxpQkFDQSxNQUNBO0FBQ0EsVUFBSSxDQUFDLGlCQUFpQjtBQUNwQjtBQUFBLE1BQ0Y7QUFDQSxZQUFNLHdCQUF3QjtBQUM5QixVQUFJLEtBQUsscUJBQXFCLEdBQUc7QUFDL0IsYUFBSztBQUFBLFVBQ0gsZ0JBQWdCO0FBQUEsVUFDaEIsS0FBSyxxQkFBcUI7QUFBQSxRQUM1QjtBQUNBLGFBQUssWUFBWSxnQkFBZ0IsWUFBWSwwQkFBMEI7QUFDdkUsd0JBQWdCLGlCQUFpQjtBQUFBLE1BQ25DO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQ3RIQSxNQUFPLHNCQUFROzs7QUNBZixNQUFPLGVBQVFDLHNCQUFhOzs7QUNLckIsTUFBTSxzQkFBTixNQUFNLHFCQUF1QjtBQUFBLElBT2xDLFlBQVksS0FBUTtBQU5wQixXQUFRLG1CQUE2QyxDQUFDO0FBT3BELGlCQUFXLE9BQU8sS0FBSztBQUNyQixlQUFPLGVBQWUsTUFBTSxLQUFLO0FBQUEsVUFDL0IsTUFBTTtBQUNKLGdCQUFJLEtBQUssaUJBQWlCLEdBQUcsR0FBRztBQUM5QixxQkFBTyxLQUFLLGlCQUFpQixHQUFHO0FBQUEsWUFDbEM7QUFDQSxrQkFBTSxRQUFRLElBQUksR0FBRztBQUNyQixnQkFBSSxPQUFPLFVBQVUsWUFBWTtBQUMvQixtQkFBSyxpQkFBaUIsR0FBRyxJQUFJO0FBQUEsWUFDL0I7QUFDQSxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBbkJBLE9BQU8sT0FBVSxLQUFXO0FBQzFCLGFBQU8sSUFBSSxxQkFBb0IsR0FBRztBQUFBLElBQ3BDO0FBQUEsRUFrQkY7OztBQ3pCTyxXQUFTLHdCQUNkQyxhQUNBLGFBQ0EsY0FDQSxpQkFBMkIsUUFDM0IsaUNBQTBDLE9BQzFDO0FBQ0EsVUFBTSxFQUFFLFdBQVcsSUFBSUM7QUFDdkIsUUFBSSxPQUFPLGVBQWUsWUFBWTtBQUNwQyxZQUFNLFdBQVcsaUNBQ2IsaUJBQ0EsQ0FBQyxPQUFtQkQ7QUFBQSxNQUFXLElBQUksQ0FBQztBQUN4QyxhQUFPLFdBQVcsRUFBRSxVQUFVLFlBQUFBLGFBQVksYUFBYSxhQUFhLENBQUM7QUFBQSxJQUN2RSxPQUFPO0FBRUwsYUFBT0Msc0JBQWE7QUFBQSxJQUN0QjtBQUFBLEVBQ0Y7OztBQ3JCTyxNQUFNLGdCQUFOLE1BQW9CO0FBQUEsRUFFM0I7QUFERSxFQURXLGNBQ0ssd0JBQXdCOzs7QUNnRG5DLE1BQWUsV0FBZixNQUFlLFNBR3BCO0FBQUEsSUF5REEsWUFDRSxTQUNBLFVBQ0E7QUFwQkYseUJBQWMsb0JBQUksSUFBSTtBQUFBLFFBQ3BCO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRixDQUFDO0FBT0QsV0FBUSx3Q0FBd0QsQ0FBQztBQTRKakU7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUNBQXNCLENBQUMsVUFBaUI7QUFDdEMsYUFBSyxTQUFTLG9CQUFvQixLQUFLO0FBQUEsTUFDekM7QUFFQSxpQ0FBc0IsQ0FBQyxRQUF3QjtBQUM3QyxlQUFPLEtBQUssU0FBUyxvQkFBb0IsR0FBRztBQUFBLE1BQzlDO0FBa0pBLGlDQUFzQixNQUFZO0FBQ2hDLGFBQUssU0FBUyxhQUFhLElBQUksQ0FDN0IsTUFDQSxZQUNnQjtBQUNoQixpQkFBTyxLQUFLLGlCQUFpQixZQUFZLE1BQU0sT0FBTztBQUFBLFFBQ3hEO0FBQUEsTUFDRjtBQUVBLDhCQUFtQixNQUFZO0FBQzdCLGFBQUssU0FBUyxnQkFBZ0IsSUFBSSxNQUFZO0FBQzVDLGVBQUssaUJBQWlCLGVBQWU7QUFBQSxRQUN2QztBQUNBLGFBQUssU0FBUyxjQUFjLElBQUksQ0FBQyxZQUVyQjtBQUNWLGVBQUssaUJBQWlCO0FBQUEsWUFDcEIsVUFBVSxVQUFVLEVBQUUsV0FBVyxLQUFLO0FBQUEsVUFDeEM7QUFBQSxRQUNGO0FBQ0EsYUFBSyxTQUFTLHNCQUFzQixJQUFJLENBQUMsWUFHN0I7QUFDVixlQUFLLGlCQUFpQjtBQUFBLFlBQ3BCLFVBQVUsVUFBVSxFQUFFLGFBQWEsSUFBSSxrQkFBa0IsR0FBRztBQUFBLFVBQzlEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUEraEJBLG1DQUF3QixDQUFDLGFBQ3ZCLEtBQUssV0FBVztBQUFBLE1BQXNCLFFBQVE7QUFFaEQsa0NBQXVCLENBQUMsZ0JBQ3RCLEtBQUssV0FBVztBQUFBLE1BQXFCLFdBQVc7QUFrRmxELFdBQVEsaUNBQWlDLE1BQU07QUFDN0MsYUFBSyxzQ0FBc0MsUUFBUSxDQUFDLE1BQU07QUFDeEQsWUFBRTtBQUFBLFFBQ0osQ0FBQztBQUFBLE1BQ0g7QUFuOEJFLFdBQUssU0FBUyxPQUFPO0FBQ3JCLFdBQUssa0JBQWtCLFNBQVMsUUFBUTtBQUN4QyxXQUFLLDBCQUEwQjtBQUUvQixNQUFBQyxzQkFBYSwyQkFBMkIsS0FBSyxXQUFXLEtBQ3REQSxzQkFBYTtBQUFBLDBCQUEyQixLQUFLLFdBQVcsRUFBRSxLQUFLLElBQUk7QUFBQSxJQUN2RTtBQUFBLElBRVEsa0JBQ04sU0FDQSxVQUNBO0FBQ0EsVUFBSSxVQUFVO0FBQ1osYUFBSyxhQUFhLFNBQVM7QUFDM0IsYUFBSyxnQkFBZ0IsU0FBUztBQUM5QixhQUFLLDBCQUEwQixTQUFTO0FBQ3hDLGFBQUssNkJBQTZCLFNBQVM7QUFDM0MsYUFBSyxXQUFXLFNBQVM7QUFDekIsYUFBSywrQkFBK0IsU0FBUztBQUM3QyxhQUFLLG1CQUFtQixTQUFTO0FBQ2pDLGFBQUssbUJBQW1CLFNBQVM7QUFDakMsaUJBQVMsbUJBQW1CO0FBQUEsVUFDMUIsS0FBSyw4QkFBOEIsS0FBSyxJQUFJO0FBQUEsUUFDOUM7QUFDQSxhQUFLLHFCQUFxQixTQUFTO0FBQ25DLGFBQUssY0FBYyxTQUFTO0FBQzVCLGFBQUssY0FBYyxTQUFTO0FBQzVCLGFBQUssVUFBVSxTQUFTO0FBQ3hCLGFBQUssdUJBQXVCLFNBQVM7QUFDckMsaUJBQVMsS0FBSyxPQUFPLE1BQU0sSUFBSTtBQUMvQixhQUFLLE9BQU8sU0FBUztBQUNyQixpQkFBUyxTQUFTLE9BQU8sTUFBTSxJQUFJO0FBQ25DLGFBQUssV0FBVyxTQUFTO0FBQ3pCLGFBQUssYUFBYSxTQUFTO0FBQzNCLGFBQUssY0FBYyxTQUFTO0FBQzVCLGFBQUssZ0JBQWdCLFNBQVM7QUFDOUIsYUFBSyxlQUFlLFNBQVM7QUFDN0IsYUFBSyxrQkFBa0IsU0FBUztBQUVoQyxhQUFLLDZCQUE2QixTQUFTO0FBQzNDLGFBQUssdUJBQXVCLFNBQVM7QUFBQSxNQUN2QyxPQUFPO0FBQ0wsY0FBTSxFQUFFLEtBQUssSUFBSTtBQUVqQixhQUFLLGFBQWEsS0FBSyxVQUFVO0FBQ2pDLGFBQUssY0FBYyxLQUFLLFVBQVU7QUFDbEMsYUFBSyxnQkFBZ0IsS0FBSyxVQUFVO0FBQ3BDLGFBQUssZUFBZSxLQUFLLFVBQVU7QUFFbkMsYUFBSyxVQUFVLENBQUM7QUFDaEIsYUFBSyxXQUFXLENBQUM7QUFDakIsYUFBSyxtQkFBbUIsSUFBSSxnQkFBZ0IsS0FBSyxhQUFhO0FBQzlELGFBQUssb0JBQW9CO0FBQ3pCLGFBQUssdUJBQXVCLG9CQUFJLElBQUk7QUFDcEMsYUFBSyxhQUFhLG9CQUFvQjtBQUFBLFVBQ3BDLEtBQUs7QUFBQSxRQUNQO0FBQ0EsYUFBSyxnQkFBZ0I7QUFDckIsYUFBSywwQkFBMEIsQ0FBQztBQUNoQyxhQUFLLDZCQUE2QixvQkFBSSxJQUFJO0FBQzFDLGFBQUssdUJBQXVCLG9CQUFJLElBQUk7QUFFcEMsYUFBSyxXQUFXLElBQUk7QUFBQSxVQUNsQixNQUFNO0FBQUEsVUFDTixNQUFNLEtBQUs7QUFBQSxRQUNiO0FBR0EsYUFBSyxxQkFBcUIsSUFBSTtBQUFBLFVBQzVCLEtBQUssOEJBQThCLEtBQUssSUFBSTtBQUFBLFFBQzlDO0FBQ0EsYUFBSywrQkFBK0IsSUFBSTtBQUFBLFVBQ3RDLEtBQUs7QUFBQSxRQUNQO0FBRUEsYUFBSyxtQkFBbUIsSUFBSSxnQkFBZ0IsS0FBSyxhQUFhO0FBQzlELGFBQUssaUJBQWlCO0FBQ3RCLGFBQUssY0FBYyxJQUFJLFdBQVc7QUFDbEMsYUFBSyxxQkFBcUIsS0FBSyxZQUFZO0FBRTNDLGFBQUssY0FBYyxJQUFJO0FBQUEsVUFDckIsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFFBQ1A7QUFFQSxjQUFNLGNBQWMsS0FBSztBQUFBLFVBQ3ZCLEtBQUssVUFBVTtBQUFBLFVBQ2YsS0FBSyxVQUFVO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFFQSxhQUFLLE9BQU8sS0FBSyxXQUFXLE1BQU0sV0FBVztBQUM3QyxhQUFLLGNBQWM7QUFDbkIsYUFBSyxxQkFBcUI7QUFDMUIsYUFBSyxjQUFjLFdBQVc7QUFBQSxNQUNoQztBQUFBLElBQ0Y7QUFBQSxJQUVVLFNBQVMsU0FBeUM7QUFDMUQsWUFBTSxFQUFFLFdBQVcsUUFBQUMsUUFBTyxJQUFJO0FBRzlCLFdBQUssY0FBYyxVQUFVO0FBQzdCLFdBQUssVUFBVUE7QUFDZixXQUFLLGFBQWE7QUFHbEIsV0FBSyxnQkFBZ0IsVUFBVTtBQUMvQixXQUFLLHFCQUFxQixVQUFVLGtCQUFrQjtBQUN0RCxXQUFLLGlCQUFpQixVQUFVLGtCQUFrQjtBQUNsRCxXQUFLLHFCQUFxQixVQUFVLGtCQUFrQjtBQUN0RCxXQUFLLDBCQUNILFVBQVUsa0JBQWtCO0FBQzlCLFdBQUssZ0JBQWdCLFVBQVUsa0JBQWtCO0FBQUEsSUFDbkQ7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVVBLElBQUksdUJBQXVCLFNBQWlCO0FBQzFDLFVBQUksUUFBUSxJQUFJLE1BQU07QUFDdEIsWUFBTSxPQUFPO0FBQ2IsWUFBTSxVQUFVO0FBQ2hCLFlBQU0sUUFBUSxtQkFBbUIsZ0JBQVEsc0JBQW9CO0FBQUE7QUFDN0QsV0FBSyxvQkFBb0IsS0FBSztBQUFBLElBQ2hDO0FBQUEsSUE0QkEsVUFBVTtBQUNSLFdBQUssK0JBQStCO0FBQ3BDLFdBQUssYUFBYTtBQUNsQixXQUFLLFVBQVU7QUFDZixXQUFLLHVCQUF1QjtBQUM1QixXQUFLLHFCQUFxQjtBQUFBLElBQzVCO0FBQUEsSUFFQSxlQUFlLE1BQWNDLFNBQXNCO0FBQ2pELFdBQUsscUJBQXFCLElBQUksSUFBSUE7QUFBQSxJQUNwQztBQUFBLElBRUEsWUFBOEIsTUFBc0I7QUFDbEQsYUFBTyxLQUFLLHFCQUFxQixJQUFJO0FBQUEsSUFDdkM7QUFBQSxJQUVBLGdCQUFnQjtBQUNkLFdBQUssZUFBZSxzQkFBc0IsS0FBSyxrQkFBa0I7QUFDakUsV0FBSyxlQUFlLFlBQVksS0FBSyxRQUFRO0FBQUEsSUFDL0M7QUFBQSxJQUVBLGNBQWNDLFVBQTZCO0FBeFM3QyxVQUFBQyxLQUFBQyxLQUFBO0FBeVNJLFdBQUssNkJBQTZCO0FBQ2xDLFdBQUssdUJBQXVCLDBCQUEwQkYsUUFBTztBQUM3RCxZQUFNLGlDQUNKLE1BQUFFLE9BQUFELE1BQUEsS0FBSyxXQUFMO0FBQUEsZUFBQUEsSUFBYSxxQkFBYixnQkFBQUMsSUFBK0I7QUFBQSxNQUEvQixZQUFnRTtBQUNsRSxVQUFJLENBQUNMLHNCQUFhLFNBQVM7QUFDekIsUUFBQUEsc0JBQWEsVUFBVTtBQUFBLE1BQ3pCO0FBQ0EsVUFBSSxDQUFDQSxzQkFBYSxVQUFVO0FBQzFCLFFBQUFBLHNCQUFhLFdBQVc7QUFBQSxNQUMxQjtBQUNBLFVBQUksQ0FBQ0Esc0JBQWEsZ0JBQWdCO0FBQ2hDLFlBQUksQ0FBQywrQkFBK0I7QUFDbEMsVUFBQUEsc0JBQWEsaUJBQWlCLEtBQUs7QUFDbkM7QUFBQSxRQUNGO0FBT0EsWUFBSTtBQUNKLFFBQUFBLHNCQUFhLGlCQUFpQiwwQkFBMEI7QUFBQSxVQUN0RCxZQUFZLE1BQU07QUFoVTFCLGdCQUFBSTtBQWlVVSxnQkFBSSxjQUFjO0FBQ2hCLHFCQUFPO0FBQUEsWUFDVDtBQUNBLGtCQUFNLE1BQU0sT0FBTyxPQUFPSixzQkFBYSxTQUFTLEVBQUUsQ0FBQztBQUduRCxnQkFBSSxHQUFDSSxNQUFBLDJCQUFLLFNBQUwsZ0JBQUFBO0FBQUEsWUFBVyxVQUFTO0FBQ3ZCLG9CQUFNLElBQUksTUFBTSx1Q0FBdUM7QUFBQSxZQUN6RDtBQUNBLDJCQUFlLElBQUksS0FBSztBQUN4QixtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRVEsOEJBQThCLGNBQXNCLFNBQWdCO0FBQzFFLFlBQU0saUJBQWlCLEtBQUssY0FBYyxZQUFZO0FBQ3RELFVBQUksZ0JBQWdCO0FBQ2xCLGlCQUFTLFVBQVUsTUFBTSxLQUFLLGdCQUFnQixRQUFXLE9BQU87QUFBQSxNQUNsRTtBQUFBLElBQ0Y7QUFBQSxJQUVBLElBQUksWUFBNEI7QUFDOUIsYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUFBLElBRUEsSUFBSSxVQUFVLFdBQTJCO0FBQ3ZDLFdBQUssYUFBYTtBQUFBLElBQ3BCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBVUEsV0FBVyxZQUFxQixTQUE0QztBQUMxRSxXQUFLLCtCQUErQjtBQUNwQyxZQUFNLFFBQVEsS0FBSyxLQUFLLGNBQWM7QUFDdEMsaUJBQVdFLFNBQVEsT0FBTyxLQUFLLEtBQUssR0FBRztBQUNyQyxlQUFPLE1BQU1BLEtBQUk7QUFBQSxNQUNuQjtBQUNBLFdBQUssS0FBSyxXQUFXLFFBQVEsQ0FBQztBQUM5QixhQUFPTixzQkFBYTtBQUFBLFFBQ2xCLEtBQUs7QUFBQSxRQUNMLGlDQUNLLEtBQUssU0FEVjtBQUFBLFVBRUU7QUFBQSxVQUNBLGVBQWUsbUNBQVM7QUFBQSxVQUN4QixVQUFVO0FBQUEsUUFDWjtBQUFBLFFBQ0EsS0FBSyxLQUFLLGNBQWM7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxJQUVBLElBQUksU0FBeUI7QUFDM0IsYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUFBLElBRUEsSUFBSSxRQUFRLEtBQWE7QUFDdkIsV0FBSyxXQUFXLGtDQUFLLEtBQUssV0FBYTtBQUFBLElBQ3pDO0FBQUEsSUFFQSx1QkFBdUI7QUFDckIsVUFBSU8sUUFBTztBQUNYLFdBQUssU0FBUyw0QkFBNEIsSUFBSSxTQUM1QyxXQUNBLFNBS0E7QUFDQSxjQUFNLEVBQUUsY0FBYyxHQUFHLElBQUk7QUFDN0IsZUFBT0EsTUFBSyw2QkFBNkI7QUFBQSxVQUN2QztBQUFBLFVBQ0E7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFdBQUssS0FBSyw0QkFBNEIsSUFBSSxLQUFLLFNBQzdDO0FBQUEsVUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVBLDRCQUNFLFlBQ0EsWUFDQSxNQUNNO0FBQ04sWUFBTSxXQUFXLEtBQUssNkJBQTZCLFlBQVksVUFBVTtBQUN6RSxVQUFJLFVBQVU7QUFDWixpQkFBUyxlQUFlLFlBQVksSUFBSTtBQUFBLE1BQzFDO0FBQUEsSUFDRjtBQUFBLElBZ0NBLFlBQVksT0FBYztBQUN4QixhQUFPLEtBQUssS0FBSyxZQUFZLEtBQUs7QUFBQSxJQUNwQztBQUFBLElBRUEsWUFDRSxPQUNBLGFBQ0EsWUFDQTtBQUNBLGtCQUFZLE9BQU8sS0FBSyxXQUFXO0FBQUEsUUFDakM7QUFBQSxRQUNBLHFCQUFxQixLQUFLO0FBQUEsUUFDMUI7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxnQkFDRSxPQUNBLFlBQ0EsWUFDQSxRQUNNO0FBQ04sVUFBSSxFQUFFLFNBQVMsTUFBTSxPQUFPLE1BQU0sSUFBSSxTQUFTLENBQUM7QUFDaEQsVUFBSSxDQUFDLFNBQVM7QUFHWixTQUFDLEVBQUUsU0FBUyxNQUFNLE1BQU0sSUFBSSxJQUFJLE1BQU0sS0FBSyxVQUFVLEtBQUssQ0FBQztBQUFBLE1BQzdEO0FBQ0EsY0FBUSx3QkFBUztBQUNqQixZQUFNLFlBQVksSUFBSTtBQUFBLFFBQ3BCLFNBQVMsR0FBRyxlQUFNLEtBQUksYUFBSSxNQUFLLGtCQUFZO0FBQUEsUUFBRyxhQUFJLE1BQUs7QUFBQSxRQUN2RDtBQUFBLE1BQ0Y7QUFDQSxnQkFBVSxRQUFRO0FBQ2xCLFdBQUssWUFBWSxXQUFXLE9BQU8sVUFBVTtBQUFBLElBQy9DO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFLQSxvQkFBb0IsT0FBZSxPQUF1QjtBQUN4RCxVQUFJLEVBQUUsU0FBUyxNQUFNLE1BQU0sSUFBSSxTQUFTLENBQUM7QUFDekMsVUFBSSxDQUFDLFNBQVM7QUFHWixTQUFDLEVBQUUsU0FBUyxNQUFNLE1BQU0sSUFBSSxJQUFJLE1BQU0sS0FBSyxVQUFVLEtBQUssQ0FBQztBQUFBLE1BQzdEO0FBQ0EsWUFBTSxnQkFBZ0IsSUFBSTtBQUFBLFFBQ3hCLEdBQUcsYUFBSSxNQUFLO0FBQUEsUUFDWjtBQUFBLE1BQ0Y7QUFDQSxvQkFBYyxRQUFRO0FBQ3RCLFdBQUssWUFBWSxlQUFlLEtBQUs7QUFBQSxJQUN2QztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBUUEsV0FBVyxLQUFzQjtBQUMvQixZQUFNLE1BQU0sS0FBSyxVQUFVLE9BQU8sR0FBRztBQUNyQyxjQUFPLDJCQUFLLG1CQUFrQjtBQUFBLElBQ2hDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUF5QlEsY0FDTixTQUNBO0FBQUEsTUFDRSxNQUFBRDtBQUFBLE1BQ0EsV0FBQUU7QUFBQSxNQUNBLHFCQUFxQjtBQUFBLE1BQ3JCO0FBQUEsSUFDRixHQU1HO0FBQ0gsVUFBSTtBQUNKLFVBQUksV0FBVyxRQUFRLE1BQU07QUFFM0Isa0JBQVUsUUFBUSxLQUFLLEtBQUssT0FBTztBQUFBLE1BQ3JDLFdBQVdSLHNCQUFhLFlBQVk7QUFFbEMsa0JBQVVBLHNCQUFhLFdBQVcsS0FBS0Esc0JBQWEsVUFBVTtBQUM5RCxlQUFPQSxzQkFBYTtBQUFBLE1BQ3RCLE9BQU87QUFHTCxjQUFNLElBQUk7QUFBQSxVQUNSLHFCQUFxQixPQUFBTSxPQUFJLGVBQWMsT0FBQUU7QUFBQSxRQUN6QztBQUFBLE1BQ0Y7QUFDQSxVQUFJO0FBQ0YsYUFBSyxLQUFLLFlBQVksYUFBYSxjQUFjLHVCQUF1QjtBQUFBLFVBQ3RFLE1BQU0sRUFBRSxNQUFBRixNQUFLO0FBQUEsUUFDZixDQUFDO0FBQ0QsY0FBTSxNQUFNLFFBQVcsRUFBRSxJQUFJLEtBQUssQ0FBQztBQUluQyxZQUFJLG9CQUFvQjtBQUN0QixtQkFBUSxlQUFlQSxLQUFJLElBQUk7QUFBQSxRQUNqQztBQUNBLDJCQUFtQixVQUFVLE9BQU87QUFFcEMsZUFBTztBQUFBLE1BQ1QsVUFBRTtBQUNBLGFBQUssS0FBSyxZQUFZLFdBQVc7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBU1EsY0FDTixTQUNBLEVBQUUsTUFBQUEsTUFBSyxHQUNKO0FBQ0gsWUFBTSxNQUFNLEtBQUssTUFBTSxPQUFPO0FBQzlCLFlBQU0sT0FBTyxNQUFNO0FBQ25CLGVBQVEsZUFBZUEsS0FBSSxJQUFJO0FBQy9CLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxjQUNFQSxPQUNBRSxZQUNBLFNBQ0c7QUFDSCxZQUFNLE9BQU8sU0FBUSxlQUFlRixLQUFJO0FBQ3hDLFVBQUksS0FBSyxxQkFBcUIsS0FBSyxNQUFNO0FBRXZDLGVBQU8sS0FBSyxjQUFpQixFQUFFLEtBQUssR0FBRyxFQUFFLE1BQUFBLE9BQU0sV0FBQUUsV0FBVSxDQUFDO0FBQUEsTUFDNUQ7QUFHQSxVQUFJRixNQUFLLE1BQU0sR0FBRyxFQUFFLENBQUMsRUFBRSxTQUFTLE9BQU8sR0FBRztBQUN4QyxjQUFNLFVBQVUsS0FBSyxVQUFVLFdBQVdBLE9BQU07QUFBQSxVQUM5Qyx1QkFBdUJFLGNBQUEsT0FBQUEsYUFBYTtBQUFBLFdBQ2pDLFFBQ0o7QUFDRCxlQUFPLEtBQUssY0FBYyxTQUFTLEVBQUUsTUFBQUYsT0FBTSxXQUFBRSxXQUFVLENBQUM7QUFBQSxNQUN4RDtBQUNBLFlBQU0sV0FBVyxLQUFLO0FBQUEsUUFDcEJGO0FBQUEsUUFDQUU7QUFBQSxRQUNBLEtBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxZQUFNLFFBQVEsc0JBQXNCLFFBQVE7QUFDNUMsVUFBSSxPQUFPO0FBRVQsZUFBTyxLQUFLLGNBQWlCLE9BQThCO0FBQUEsVUFDekQsTUFBQUY7QUFBQSxVQUNBLFdBQUFFO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSCxPQUFPO0FBQ0wsY0FBTSxVQUFVLEtBQUssVUFBVSxXQUFXRixPQUFNRSxZQUFXLE9BQU87QUFDbEUsZUFBTyxLQUFLLGNBQWlCLFNBQVMsRUFBRSxNQUFBRixPQUFNLFdBQUFFO0FBQUEsUUFBVyxTQUFTLENBQUM7QUFBQSxNQUNyRTtBQUFBLElBQ0Y7QUFBQSxJQUVBLG1CQUNFRixPQUNBLFVBQ007QUFDTixZQUFNLE9BQU8sU0FBUSxlQUFlQSxLQUFJO0FBQ3hDLFVBQUksS0FBSyxxQkFBcUIsS0FBSyxNQUFNO0FBRXZDLGlCQUFTLE1BQU0sS0FBSyxjQUFpQixFQUFFLEtBQUssR0FBRyxFQUFFLE1BQUFBLE1BQUssQ0FBQyxDQUFDO0FBQ3hEO0FBQUEsTUFDRjtBQUVBLFVBQUlBLE1BQUssTUFBTSxHQUFHLEVBQUUsQ0FBQyxFQUFFLFNBQVMsT0FBTyxHQUFHO0FBQ3hDLFlBQUk7QUFDRixnQkFBTSxVQUFVLEtBQUssVUFBVSxXQUFXQSxLQUFJO0FBQzlDLGdCQUFNLE1BQU0sS0FBSyxjQUFpQixTQUFTLEVBQUUsTUFBQUEsTUFBSyxDQUFDO0FBQ25ELG1CQUFTLE1BQU0sR0FBRztBQUFBLFFBQ3BCLFNBQVMsR0FBRztBQUNWLG1CQUFTLENBQUM7QUFBQSxRQUNaO0FBQ0E7QUFBQSxNQUNGO0FBR0EsWUFBTSxXQUFXLEtBQUs7QUFBQSxRQUNwQkE7QUFBQSxRQUNBO0FBQUEsUUFDQSxLQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsWUFBTSxRQUFRLHNCQUFzQixRQUFRO0FBQzVDLFVBQUksT0FBTztBQUVULFlBQUk7QUFDRixpQkFBTztBQUFBLFlBQ0w7QUFBQSxZQUNBLEtBQUssY0FBYyxPQUE4QixFQUFFLE1BQUFBLE1BQUssQ0FBQztBQUFBLFVBQzNEO0FBQUEsUUFDRixTQUFTLEdBQUc7QUFDVixtQkFBUyxDQUFDO0FBQUEsUUFDWjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLFFBQVEsSUFBSSxNQUFNO0FBQ3hCLFdBQUssVUFBVSxnQkFBZ0JBLE9BQU0sQ0FBQyxTQUFTLFlBQWtCO0FBQy9ELFlBQUksU0FBUztBQUNYLGdCQUFNLFVBQVU7QUFHaEIsaUJBQU8sU0FBUyxLQUFLO0FBQUEsUUFDdkI7QUFFQSxZQUFJO0FBQ0YsaUJBQU8sU0FBUyxNQUFNLEtBQUssY0FBYyxTQUFTLEVBQUUsTUFBQUEsT0FBTSxTQUFTLENBQUMsQ0FBQztBQUFBLFFBQ3ZFLFNBQVMsR0FBRztBQUNWLGlCQUFPLFNBQVMsQ0FBQztBQUFBLFFBQ25CO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsUUFBUSxNQUFjLFFBQTBCO0FBQzlDLFlBQU0sT0FBTztBQUNiLFVBQUksT0FBTyxTQUFTLFVBQVU7QUFDNUIsY0FBTSxJQUFJLE1BQU0sK0JBQStCO0FBQUEsTUFDakQ7QUFDQSxZQUFNLFlBQ0osVUFBVSxPQUFPLHdCQUNiLE9BQU87QUFBQSxNQUNQO0FBQ04sVUFBSSxDQUFDLEtBQUssUUFBUSxTQUFTLEdBQUc7QUFDNUIsYUFBSyxRQUFRLFNBQVMsSUFBSSxDQUFDO0FBQUEsTUFDN0I7QUFDQSxVQUFJLFNBQVMsS0FBSyxRQUFRLFNBQVMsRUFBRSxJQUFJO0FBQ3pDLFVBQUksQ0FBQyxRQUFRO0FBQ1gsWUFBSTtBQUVGLGdCQUFNLEtBQUs7QUFDWCxnQkFBTSxZQUFZLEtBQUssV0FBVyxXQUFXLE1BQU07QUFBQSxZQUNqRCx1QkFBdUI7QUFBQSxVQUN6QixDQUFDO0FBRUQsZUFBSyxTQUFTO0FBQ2QsbUJBQVMsS0FBSyxRQUFRLFNBQVMsRUFBRSxJQUFJO0FBQUEsUUFDdkMsU0FBUyxHQUFHO0FBQ1YsZUFBSztBQUFBLFlBQ0gsSUFBSTtBQUFBLGNBQ0YsY0FBYyxZQUFLLFdBQVcsSUFBRSxZQUFXLFNBQUU7QUFBQSxjQUM3QyxFQUFFO0FBQUEsWUFDSjtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLFlBQUksQ0FBQyxLQUFLLFFBQVEsU0FBUyxFQUFFLElBQUksR0FBRztBQUNsQyxnQkFBTSxJQUFJO0FBQUEsWUFDUixVQUFVLGFBQUksUUFBTyxrQkFBUztBQUFBLFVBQTRCLFlBQUssV0FBVztBQUFBLFVBQzVFO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLENBQUMsT0FBTyxRQUFRO0FBQ2xCLGNBQU0sRUFBRSxRQUFRLElBQUk7QUFDcEIsY0FBTSxVQUFVO0FBQUEsVUFDZCxTQUFTLENBQUM7QUFBQSxRQUNaO0FBQ0EsWUFBSTtBQUVKLGVBQU8sU0FBUztBQUNoQixlQUFPLFVBQVUsUUFBUTtBQUN6QixZQUFJLE9BQU8sWUFBWSxZQUFZO0FBQ2pDLGdCQUFNLGdCQUFnQixVQUFVLEtBQUssTUFBTSxJQUFJO0FBQy9DLGdCQUFNRyxNQUFLO0FBQ1gsZ0JBQU07QUFBQSxZQUNKO0FBQUEsWUFDQTtBQUFBLFlBQ0EsUUFBUTtBQUFBLFlBQ1IsS0FBSyxLQUFLLEtBQUtBLEdBQUU7QUFBQSxZQUNqQixLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTCxLQUFLLFVBQVUsS0FBS0EsR0FBRTtBQUFBLFlBQ3RCLGlDQUFRO0FBQUEsWUFDUixLQUFLO0FBQUEsWUFDTCxLQUFLLFNBQVMsS0FBS0EsR0FBRTtBQUFBLFlBQ3JCO0FBQUEsWUFDQSxLQUFLO0FBQUEsWUFDTDtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQTtBQUFBO0FBQUEsWUFDQSxLQUFLLEtBQUs7QUFBQTtBQUFBLFlBQ1Y7QUFBQTtBQUFBLFlBQ0E7QUFBQTtBQUFBLFlBQ0E7QUFBQTtBQUFBLFlBQ0E7QUFBQTtBQUFBLFlBQ0E7QUFBQTtBQUFBLFlBQ0E7QUFBQTtBQUFBLFlBQ0EsS0FBSztBQUFBLFlBQ0wsS0FBSztBQUFBLFVBQ1A7QUFDQSxpQkFBTyxVQUFVLFFBQVEsV0FBVztBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUNBLGFBQU8sT0FBTztBQUFBLElBQ2hCO0FBQUEsSUFFQSxPQUFPSCxPQUFjLFNBQXFCRSxZQUFvQjtBQUM1RCxNQUFBQSxhQUFZQSxhQUFZQSxhQUFZO0FBQ3BDLFVBQUksQ0FBQyxLQUFLLFFBQVFBLFVBQVMsR0FBRztBQUM1QixhQUFLLFFBQVFBLFVBQVMsSUFBSSxDQUFDO0FBQUEsTUFDN0I7QUFDQSxXQUFLLFFBQVFBLFVBQVMsRUFBRUYsS0FBSSxJQUFJO0FBQUEsUUFDOUIsUUFBUTtBQUFBLFFBQ1IsU0FBUyxRQUFRLEtBQUssSUFBSTtBQUFBLE1BQzVCO0FBQUEsSUFDRjtBQUFBLElBRUEsV0FDRSxLQUNBLFNBQ0c7QUFDSCxZQUFNLEVBQUUsYUFBYSxlQUFlLG1CQUFtQixNQUFNLElBQzNEO0FBQUEsTUFBVyxDQUFDO0FBQ2QsWUFBTSxXQUFXLEtBQUs7QUFBQSxRQUNwQjtBQUFBLFFBQ0E7QUFBQSxRQUNBLEtBQUssT0FBTztBQUFBLFFBQ1o7QUFBQSxNQUNGO0FBQ0EsVUFBSSxVQUF3QyxzQkFBc0IsUUFBUTtBQUMxRSxVQUFJLENBQUMsS0FBSyxxQkFBcUIsS0FBSyxDQUFDLFNBQVM7QUFDNUMsWUFBSSxlQUFlLEtBQUssS0FBSyxjQUFjLEVBQUUsV0FBVyxLQUFLLE9BQU87QUFDcEUsWUFBSSxnQkFBZ0IsT0FBUSxhQUFxQixTQUFTLFlBQVk7QUFDcEUsb0JBQVU7QUFBQSxRQUNaLFdBQ0Usb0JBQ0EsZ0JBQ0EsT0FBTyxpQkFBaUI7QUFBQSxXQUN4QjtBQUNBLG9CQUFVO0FBQUEsUUFDWixPQUFPO0FBQ0wsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUVBLFVBQUksa0JBQWtCO0FBQ3BCLGNBQU1KLFVBQVMsRUFBRSxTQUFTLENBQUMsRUFBRTtBQUM3QixZQUFJUSxRQUFPO0FBQ1gsY0FBTSxnQkFBZ0IsVUFBVSxLQUFLQSxPQUFNLEdBQUc7QUFDOUMsY0FBTSxPQUFPO0FBQUEsVUFDWDtBQUFBLFVBQ0FSO0FBQUEsVUFDQUEsUUFBTztBQUFBLFVBQ1BRLE1BQUs7QUFBQSxVQUNMQSxNQUFLO0FBQUEsVUFDTEEsTUFBSztBQUFBLFVBQ0xBLE1BQUs7QUFBQSxVQUNMQSxNQUFLO0FBQUEsVUFDTEEsTUFBSztBQUFBLFVBQ0xBLE1BQUs7QUFBQSxVQUNMO0FBQUEsVUFDQUEsTUFBSztBQUFBLFVBQ0xBLE1BQUs7QUFBQSxVQUNMQSxNQUFLO0FBQUEsVUFDTEEsTUFBSyxLQUFLO0FBQUEsUUFDWjtBQUNBLFFBQUMsUUFBcUIsTUFBTVIsUUFBTyxTQUFTLElBQUk7QUFDaEQsMkJBQW1CLFVBQVUsT0FBbUI7QUFDaEQsZUFBT0EsUUFBTztBQUFBLE1BQ2hCLE9BQU87QUFDTCxlQUFPLEtBQUssY0FBaUIsU0FBZ0M7QUFBQSxVQUMzRCxNQUFNO0FBQUEsVUFDTixXQUFXLG1DQUFTO0FBQUEsVUFDcEIsb0JBQW9CO0FBQUEsVUFDcEI7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFTQSxhQUFhQSxTQUFnQixRQUFnQixNQUF3QjtBQUNuRSxVQUFJO0FBQ0YsY0FBTSxnQkFBZ0IsS0FBSyxZQUFZQSxPQUFNO0FBQzdDLFlBQUksT0FBTyxjQUFjLE1BQU0sTUFBTSxZQUFZO0FBQy9DLHdCQUFjLE1BQU0sRUFBRSxNQUFNLGVBQWUsSUFBSTtBQUFBLFFBQ2pEO0FBQUEsTUFDRixTQUFTLEdBQUc7QUFDVixhQUFLLGdCQUFnQixHQUFHLEVBQUUsSUFBSSxHQUFHLE9BQUFBLFNBQU0sS0FBSSxlQUFTLENBQUM7QUFBQSxNQUN2RDtBQUFBLElBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQVFBLFdBQVcsR0FBVSxPQUFvQjtBQUN2QyxXQUFLLG9CQUFvQixLQUFLO0FBQUEsSUFDaEM7QUFBQSxJQUVBLDRCQUE0QixjQUFjLGVBQWU7QUFDdkQsV0FBSyx3QkFBd0IsWUFBWSxJQUFJO0FBQUEsSUFDL0M7QUFBQSxJQUVBLDJCQUEyQixjQUFjO0FBQ3ZDLGFBQU8sS0FBSyx3QkFBd0IsWUFBWTtBQUFBLElBQ2xEO0FBQUEsSUFFQSxhQUFhLE1BQXVCO0FBQUEsSUFBQztBQUFBLElBRXJDLFFBQVEsTUFBdUI7QUFBQSxJQUFDO0FBQUEsSUFFaEMsWUFBYSxNQUF1QjtBQUFBLElBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQUtyQyxXQUFXUyxhQUFzQixNQUFjO0FBQzdDLFlBQU1ELFFBQU87QUFFYixlQUFTLFdBQVcsSUFBYztBQUNoQyxlQUFPLFNBQVMsbUJBQW1CLE1BQWE7QUFDOUMsY0FBSTtBQUNGLG1CQUFPLEdBQUcsTUFBTSxNQUFNLElBQUk7QUFBQSxVQUM1QixTQUFTLEdBQUc7QUFDVixZQUFBQSxNQUFLLGdCQUFnQixHQUFHLEVBQUUsSUFBSSxLQUFLLENBQUM7QUFBQSxVQUN0QztBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsYUFBTyxTQUFTLFlBQVksT0FBaUIsTUFBYTtBQUN4RCxlQUFPLFNBQVMsVUFBVSxNQUFNLEtBQUtDLGFBQVksUUFBVztBQUFBLFVBQzFELFdBQVcsRUFBRTtBQUFBLFVBQ2IsR0FBRztBQUFBLFFBQ0wsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsSUFFQSxhQUNFQSxhQUNBLGNBQ0EsTUFDQTtBQTc2QkosVUFBQVAsS0FBQUMsS0FBQTtBQTg2QkksWUFBTSwwQkFDSkEsT0FBQUQsTUFBQSxLQUFLLE9BQU87QUFBQSxNQUFaLGdCQUFBQSxJQUE4QiwyQkFBOUIsT0FBQUMsTUFBd0Q7QUFDMUQsWUFBTSxjQUFjLEtBQUs7QUFDekIsWUFBTSxjQUFjLHlCQUNoQixDQUFDLElBQUksV0FBa0I7QUFDckIsWUFBSTtBQUNGLGNBQUksUUFBUTtBQUNWLGdCQUFJLENBQUMsT0FBTyxPQUFPO0FBQ2pCLHVCQUFTLElBQUksTUFBTSxLQUFLLFVBQVUsTUFBTSxDQUFDO0FBQUEsWUFDM0M7QUFDQSxtQkFBTyxPQUFPO0FBRWQsa0JBQU0sTUFBTUwsc0JBQWEsVUFBVSxXQUFXO0FBRzlDLGdCQUFJLEtBQUs7QUFDUCxrQkFBSSxnQkFBZ0IsTUFBTTtBQUFBLFlBQzVCO0FBQUEsVUFDRjtBQUFBLFFBQ0YsU0FBUyxLQUFLO0FBQUEsUUFFZDtBQUFBLE1BQ0YsSUFDQSxDQUFDLElBQUksV0FBa0I7QUFDckIsWUFBSTtBQUNGLGNBQUksUUFBUTtBQUNWLGdCQUFJLENBQUMsT0FBTyxPQUFPO0FBQ2pCLHVCQUFTLElBQUksTUFBTSxLQUFLLFVBQVUsTUFBTSxDQUFDO0FBQUEsWUFDM0M7QUFDQSxtQkFBTyxPQUFPO0FBQ2QsaUJBQUssZ0JBQWdCLE1BQU07QUFBQSxVQUM3QjtBQUFBLFFBQ0YsU0FBUyxLQUFLO0FBQUEsUUFFZDtBQUFBLE1BQ0Y7QUFFSixZQUFNLHFCQUFxQjtBQUFBLFFBQ3pCVztBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQSxLQUFLO0FBQUEsU0FDTCxzQkFBSyxZQUFMLG1CQUFjO0FBQUEsUUFBZCxtQkFBZ0MsbUNBQWhDLFlBQWtFO0FBQUEsTUFDcEU7QUFDQSxXQUFLLGtCQUFrQixtQkFBbUIsUUFBUTtBQUNsRCxhQUFPO0FBQUEsSUFDVDtBQUFBLElBUVUseUJBQ1Isa0JBQ0EsTUFDQSxVQUNBO0FBQ0EsV0FBSyx5QkFBeUIsZ0JBQWdCLEVBQUUsRUFBRTtBQUFBLFFBQ2hEO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFDQSxXQUFLLHNDQUFzQyxLQUFLLE1BQU07QUFDcEQsYUFBSyx5QkFBeUIsZ0JBQWdCLEVBQUUsRUFBRTtBQUFBLFVBQ2hEO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFVSw0QkFBNEI7QUFDcEMsVUFBSSxDQUFDLEtBQUssMEJBQTBCO0FBQ2xDLGFBQUssMkJBQTJCO0FBQUEsVUFDOUIsb0JBQTZCLEdBQUcsTUFBTSxLQUFLLEtBQUssZUFBZTtBQUFBLFVBQy9ELGdCQUF5QixHQUFHLE1BQU0sS0FBSyxLQUFLLFdBQVc7QUFBQSxVQUN2RCxrQkFBMkIsR0FBRyxNQUFNLEtBQUssS0FBSyxhQUFhO0FBQUEsVUFDM0Qsa0JBQTJCLEdBQUcsTUFBTSxLQUFLLEtBQUssYUFBYTtBQUFBLFVBQzNELGVBQXdCLEdBQUcsTUFBTSxLQUFLLEtBQUssVUFBVTtBQUFBLFVBQ3JELGVBQXdCLEdBQUcsTUFBTSxLQUFLLEtBQUssVUFBVTtBQUFBLFFBQ3ZEO0FBQUEsTUFDRjtBQUVBLFdBQUs7QUFBQTtBQUFBO0FBQUEsUUFHSCxNQUFNO0FBQ0osZUFBSyxpQkFBaUI7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFDQSxXQUFLO0FBQUE7QUFBQTtBQUFBLFFBR0gsQ0FBQyxVQUF3QjtBQUN2QixlQUFLLGtCQUFrQixNQUFNLElBQUk7QUFBQSxRQUNuQztBQUFBLE1BQ0Y7QUFDQSxXQUFLO0FBQUE7QUFBQTtBQUFBLFFBR0gsQ0FBQyxVQUF3QjtBQUN2QixlQUFLLGlCQUFpQixNQUFNLElBQUk7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFDQSxXQUFLO0FBQUE7QUFBQTtBQUFBLFFBR0gsTUFBTTtBQUNKLGVBQUssaUJBQWlCO0FBQUEsUUFDeEI7QUFBQSxNQUNGO0FBQ0EsV0FBSztBQUFBO0FBQUE7QUFBQSxRQUdILENBQUMsVUFBd0I7QUFDdkIsVUFBQVgsc0JBQWEscUJBQXFCLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDcEQ7QUFBQSxNQUNGO0FBQ0EsV0FBSztBQUFBO0FBQUE7QUFBQSxRQUdILE1BQU07QUFDSixlQUFLLHFCQUFxQjtBQUFBLFFBQzVCO0FBQUEsTUFDRjtBQUNBLFdBQUs7QUFBQTtBQUFBO0FBQUEsUUFHSCxNQUFNO0FBQ0osZUFBSyxxQkFBcUI7QUFBQSxRQUM1QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFRUSxzQkFDTk0sT0FDQUUsWUFDQSxhQUNBLGVBQXdCLE9BQ0o7QUEvakN4QixVQUFBSixLQUFBQztBQWdrQ0ksVUFDRSxDQUFDLGVBQ0QsQ0FBQyxLQUFLLHFCQUFxQixLQUMxQixHQUFDQSxPQUFBRCxNQUFBLEtBQUs7QUFBQSxNQUFMLGdCQUFBQSxJQUFhLHFCQUFiLGdCQUFBQyxJQUErQjtBQUFBLE1BQy9CLENBQUMsY0FDSDtBQUNBLGVBQU87QUFBQSxNQUNUO0FBQ0EsVUFBSSxZQUFZRyxhQUFZQSxhQUFZLGlCQUFpQkY7QUFDekQsVUFDRUEsVUFBUyxvQkFDVEEsTUFBSyxXQUFXLEdBQUcsS0FDbkJBLE1BQUs7QUFBQSxNQUFXLGFBQWEsR0FDN0I7QUFDQSxtQkFBVyxjQUFjO0FBQUEsTUFDM0I7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRVEsdUJBQWdDO0FBQ3RDLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFUSx3QkFBaUM7QUFDdkMsYUFDRSxPQUFPLDZCQUE2QixlQUNwQztBQUFBLE1BQTZCO0FBQUEsSUFFakM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBTUEsa0JBQWtCLFNBQXVCO0FBQUEsSUFBQztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNMUMsaUJBQ0UsTUFrQk07QUFBQSxJQUFDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1ULG1CQUF5QjtBQUFBLElBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBTTFCLG1CQUF5QjtBQUFBLElBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBTTFCLHVCQUE2QjtBQUFBLElBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBTTlCLHVCQUE2QjtBQUFBLElBQUM7QUFBQSxFQU1oQztBQWg3QkUsRUFwTG9CLFNBb0xiLHVCQUF1QjtBQUM5QixFQXJMb0IsU0FxTGIsZ0NBQWdDO0FBOFJ2QztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFuZG9CLFNBbWRiLGlCQUdILENBQUM7QUFPTDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUE3ZG9CLFNBNmRiLG9CQUFvRSxDQUFDO0FBN2R2RSxNQUFlLFVBQWY7QUFzbUNQLFdBQVMsWUFBWUEsT0FBc0I7QUFDekMsVUFBTSxRQUFRQSxNQUFLLE1BQU0saUJBQWlCO0FBQzFDLFlBQU8sK0JBQVEsTUFBSyxNQUFNLENBQUMsSUFBSTtBQUFBLEVBQ2pDO0FBRUEsV0FBUyxVQUFVQSxPQUF3QjtBQUN6QyxVQUFNSSxRQUFPO0FBQ2IsVUFBTSxNQUFNLFlBQVlKLEtBQUk7QUFFNUIsV0FBTyxTQUFVQSxPQUFNO0FBQ3JCLFlBQU0sSUFBSSxDQUFDO0FBQ1gsWUFBTSxJQUFJLEdBQUcsWUFBRyxLQUFJLE9BQUFBLE9BQU8sTUFBTSxHQUFHO0FBQ3BDLFlBQU0sSUFBSSxFQUFFO0FBRVosVUFBSSxPQUFPQSxVQUFTLFVBQVU7QUFDNUIsY0FBTSxJQUFJLE1BQU0sK0JBQStCO0FBQUEsTUFDakQ7QUFDQSxlQUFTLElBQUksR0FBRyxJQUFJLEdBQUcsRUFBRSxHQUFHO0FBQzFCLGNBQU0sSUFBSSxFQUFFLENBQUM7QUFDYixZQUFJLE1BQU0sTUFBTSxNQUFNLEtBQUs7QUFDekIsY0FBSSxNQUFNLE1BQU07QUFDZCxnQkFBSSxFQUFFLFdBQVcsR0FBRztBQUNsQixvQkFBTSxJQUFJO0FBQUEsZ0JBQ1IscUJBQXFCLE9BQUFBLE9BQUksYUFBWSxPQUFBSSxNQUFLO0FBQUEsZ0JBQVc7QUFBQSxjQUN2RDtBQUFBLFlBQ0Y7QUFDQSxjQUFFLElBQUk7QUFBQSxVQUNSLE9BQU87QUFDTCxnQkFBSSxJQUFJLEtBQUssRUFBRSxJQUFJLENBQUMsTUFBTSxPQUFPLE1BQU0sRUFBRSxLQUFLLENBQUM7QUFBQSxVQUNqRDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsVUFBSSxJQUFJLEVBQUUsS0FBSyxHQUFHO0FBR2xCLGFBQU8sRUFBRSxTQUFTLEtBQUssTUFBTSxLQUFLLFFBQVFBLE1BQUssUUFBUSxDQUFDO0FBQUEsSUFDMUQ7QUFBQSxFQUNGO0FBRUEsV0FBUyxzQkFDUCxVQUM0QztBQUM1QyxRQUFJLENBQUMsVUFBVTtBQUNiLGFBQU87QUFBQSxJQUNUO0FBQ0EsV0FBTyxRQUFRLGtCQUFrQixRQUFRO0FBQUEsRUFDM0M7QUFFQSxXQUFTLG1CQUNQLFVBQ0EsU0FDQTtBQUNBLFFBQUksQ0FBQyxZQUFZLENBQUMsU0FBUztBQUN6QjtBQUFBLElBQ0Y7QUFDQSxZQUFRLGtCQUFrQixRQUFRLElBQUk7QUFBQSxFQUN4Qzs7O0FDM3NDTyxNQUFNLFdBQU4sY0FBdUIsUUFBUTtBQUFBLElBQ3BDLFdBQ0UsWUFDQSxhQUNNO0FBQ04sWUFBTSxhQUFhLG9CQUFvQixPQUFPLFVBQVU7QUFDeEQsYUFBTyxJQUFJO0FBQUEsUUFDVCxNQUFNLEtBQUs7QUFBQSxRQUNYLE1BQU07QUFBQSxRQUNOO0FBQUEsUUFDQSxNQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0Y7QUFBQSxJQUVBLHVCQUF1QixXQUF1QjtBQUM1QyxVQUNFLEtBQUssWUFBWSxvQkFBb0IsY0FBYyxVQUFVLElBQUk7QUFBQSxNQUFNLEdBQ3ZFO0FBQ0EsY0FBTSxXQUFXLG1CQUFLO0FBQ3RCLFlBQUk7QUFDRixlQUFLLFlBQVksb0JBQW9CLEtBQUssU0FBUyxNQUFNLENBQUMsUUFBUSxDQUFDO0FBQUEsUUFDckUsU0FBUyxHQUFHO0FBQ1YsZUFBSyxnQkFBZ0IsR0FBRztBQUFBLFlBQ3RCLElBQUk7QUFBQSxZQUNKLE1BQU8sU0FBaUI7QUFBQSxVQUMxQixDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDNUJBLE1BQXFCLGdCQUFyQixjQUEyQyxRQUFRO0FBQUEsSUFDakQsWUFBWSxTQUFvQ0UsU0FBd0I7QUFDdEUsWUFBTSxTQUFTLE1BQVM7QUFDeEIsVUFBSTtBQUNGLFlBQUlBLFFBQU8sU0FBUztBQUNsQixpQkFBTyxLQUFLLEtBQUssY0FBYyxNQUFNQSxRQUFPLE9BQU87QUFDbkQsaUJBQU8sUUFBUSxlQUFlQSxRQUFPLE9BQU87QUFDNUMsZUFBSyxLQUFLLGNBQWNBLFFBQU8sU0FBUyxhQUFhO0FBQ3JELGVBQUssWUFBWSxJQUFJLFdBQVc7QUFBQSxRQUNsQztBQUFBLE1BQ0YsU0FBUyxHQUFHO0FBQ1YsYUFBSyxnQkFBZ0IsQ0FBQztBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUFBLElBRUEsV0FBVyxZQUE2QixTQUFtQztBQUN6RSxZQUFNLGFBQWEsb0JBQW9CLE9BQU8sVUFBVTtBQUN4RCxhQUFPLElBQUk7QUFBQSxRQUNULE1BQU0sS0FBSztBQUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ047QUFBQSxRQUNBLE1BQU07QUFBQSxNQUNSO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQ2xCTyxXQUFTLFNBQ2QsV0FDQUMsU0FDQSxNQUNTO0FBbkJYLFFBQUFDO0FBb0JFLFVBQU0sRUFBRSxHQUFHLElBQUk7QUFDZixVQUFNLEVBQUUsU0FBUyxJQUFJRDtBQUNyQixTQUFLLDRCQUE0QixVQUFJO0FBQ3JDLFFBQUksY0FBdUI7QUFDM0IsUUFBSUU7QUFDSixRQUFJO0FBQ0YsVUFBSSxZQUFZLGNBQWM7QUFDNUIsUUFBQUEsTUFBSyxJQUFJLGNBQWMsRUFBRSxXQUFXLFFBQUFGLFNBQVEsS0FBSyxHQUFHQSxPQUFNO0FBQUEsTUFDNUQsT0FBTztBQUNMLFFBQUFFLE1BQUssSUFBSTtBQUFBLFVBQ1A7QUFBQSxZQUNFO0FBQUEsWUFDQSxRQUFBRjtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBQUEsV0FDQUMsTUFBQUUsMEJBQUEsZ0JBQUFGLElBQWMsVUFBVTtBQUFBLFFBQzFCO0FBQUEsTUFDRjtBQUNBLE1BQUFFLHNCQUFhLGVBQWU7QUFDNUIsTUFBQUEsc0JBQWEsVUFBVSxFQUFFLElBQUlEO0FBRTdCLFVBQUksYUFBYSxjQUFjO0FBQzdCLGtCQUFVLFFBQVFBLEdBQUU7QUFDcEIsZUFBTztBQUFBLE1BQ1Q7QUFFQTtBQUFBLFFBQ0U7QUFBQSxHQUEyRSxPQUFBRixRQUFPO0FBQUEsTUFDcEY7QUFDQSxvQkFBYztBQUNkLFVBQUk7QUFDRixlQUFPRSxJQUFHLEtBQUssY0FBYyxNQUFNLGdCQUFnQjtBQUNuRCxlQUFPLFFBQVEsZUFBZSxnQkFBZ0I7QUFDOUMsUUFBQUEsSUFBRyxLQUFLLGNBQWMsa0JBQWtCLGFBQWE7QUFDckQsWUFBSUEsSUFBRyxLQUFLLFVBQVUsbUNBQW1DLEdBQUc7QUFDMUQsVUFBQUEsSUFBRyxZQUFZLElBQUksV0FBVztBQUFBLFFBQ2hDO0FBQUEsTUFDRixTQUFTLEdBQUc7QUFDVixzQkFBYztBQUNkLFFBQUFBLElBQUcsZ0JBQWdCLEdBQUcsUUFBVyxRQUFXLGlCQUFpQjtBQUFBLE1BQy9EO0FBQ0EsZ0JBQVUsUUFBUUEsR0FBRTtBQUFBLElBQ3RCLFNBQVMsR0FBRztBQUNWLDBCQUFvQixXQUFXLENBQUM7QUFDaEMsb0JBQWM7QUFBQSxJQUNoQjtBQUNBLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxZQUFZLElBQWtCO0FBQzVDLFNBQUssV0FBVyxVQUFJO0FBQ3BCLFVBQU0sY0FBY0Msc0JBQWEsVUFBVSxFQUFFO0FBQzdDLGdCQUFZLFFBQVE7QUFFcEIsV0FBT0Esc0JBQWEsVUFBVSxFQUFFO0FBQUEsRUFDbEM7QUFFTyxXQUFTLHVCQUF1QixJQUFrQjtBQUN2RCxTQUFLLDBCQUEwQixVQUFJO0FBQ25DLFVBQU0sY0FBY0Esc0JBQWEsVUFBVSxFQUFFO0FBQzdDLGdCQUFZLHVCQUF1QjtBQUFBLEVBQ3JDO0FBRU8sV0FBUyxxQkFBd0JELEtBQWEsY0FBeUI7QUFDNUUsUUFBSUEsSUFBRywyQkFBMkIsSUFBSSxZQUFZLEdBQUc7QUFDbkQsYUFBT0EsSUFBRywyQkFBMkIsWUFBWTtBQUFBLElBQ25EO0FBRUEsVUFBTSxXQUFXQyxzQkFBYTtBQUM5QixJQUFBQSxzQkFBYSw0QkFBNEI7QUFFekMsUUFBSTtBQUNGLGFBQU9ELElBQUcsS0FBSyxjQUFjLE1BQU0sZ0JBQWdCO0FBQ25ELGFBQU8sUUFBUSxlQUFlLGdCQUFnQjtBQUM5QyxZQUFNLE1BQU1BLElBQUcsS0FBSyxjQUFpQixrQkFBa0IsWUFBWTtBQUNuRSxNQUFBQSxJQUFHLDRCQUE0QixjQUFjLEdBQUc7QUFDaEQsTUFBQUEsSUFBRywyQkFBMkIsSUFBSSxZQUFZO0FBQzlDLGFBQU87QUFBQSxJQUNULFNBQVMsT0FBTztBQUNkLE1BQUFBLElBQUcsZ0JBQWdCLEtBQUs7QUFBQSxJQUMxQixVQUFFO0FBR0EsTUFBQUMsc0JBQWEsNEJBQTRCO0FBQUEsSUFDM0M7QUFBQSxFQUNGO0FBRU8sV0FBUyxvQkFDZCxXQUNBLE9BQ0EsT0FDQTtBQUNBLFFBQUksRUFBRSxTQUFTLE1BQU0sTUFBTSxJQUFJLFNBQVMsQ0FBQztBQUN6QyxRQUFJLENBQUMsU0FBUztBQUdaLE9BQUMsRUFBRSxTQUFTLE1BQU0sTUFBTSxJQUFJLElBQUksTUFBTSxLQUFLLFVBQVUsS0FBSyxDQUFDO0FBQUEsSUFDN0Q7QUFDQSxVQUFNLGdCQUFnQixJQUFJO0FBQUEsTUFDeEIsbUJBQW1CLGFBQUksTUFBSztBQUFBLE1BQzVCO0FBQUEsSUFDRjtBQUNBLGtCQUFjLFFBQVE7QUFDdEIsZ0JBQVksZUFBZSxXQUFXO0FBQUEsTUFDcEMsYUFBYTtBQUFBLE1BQ2IscUJBQXFCLENBQUMsUUFBd0I7QUFDNUMsWUFBSSxNQUFNLFVBQVUsc0JBQXNCLEdBQUc7QUFDN0MsWUFBSSxDQUFDLEtBQUs7QUFDUixpQkFBTyxVQUFVLHNCQUFzQixRQUFRLG9CQUFvQjtBQUFBLFFBQ3JFO0FBQUEsTUFDRjtBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0g7OztBQzlIQSxNQUFNLFFBQ0o7QUFFRixNQUFNLFNBQVMsSUFBSSxXQUFXLEdBQUc7QUFDakMsV0FBUyxJQUFJLEdBQUcsSUFBSSxNQUFNLFFBQVEsS0FBSztBQUNyQyxXQUFPLE1BQU0sV0FBVyxDQUFDLENBQUMsSUFBSTtBQUFBLEVBQ2hDO0FBRU8sV0FBUyxvQkFBb0IsUUFBNkI7QUFDL0QsUUFBSSxRQUFRLElBQUksV0FBVyxNQUFNO0FBQ2pDLFFBQUk7QUFDSixRQUFJLE1BQWMsTUFBTTtBQUN4QixRQUFJLFNBQVM7QUFFYixTQUFLLElBQUksR0FBRyxJQUFJLEtBQUssS0FBSyxHQUFHO0FBQzNCLGdCQUFVLE1BQU0sTUFBTSxDQUFDLEtBQUssQ0FBQztBQUM3QixnQkFBVSxPQUFRLE1BQU0sQ0FBQyxJQUFJLE1BQU0sSUFBTSxNQUFNLElBQUksQ0FBQyxLQUFLLENBQUU7QUFDM0QsZ0JBQVUsT0FBUSxNQUFNLElBQUksQ0FBQyxJQUFJLE9BQU8sSUFBTSxNQUFNLElBQUksQ0FBQyxLQUFLLENBQUU7QUFDaEUsZ0JBQVUsTUFBTSxNQUFNLElBQUksQ0FBQyxJQUFJLEVBQUU7QUFBQSxJQUNuQztBQUVBLFFBQUksTUFBTSxNQUFNLEdBQUc7QUFDakIsZUFBUyxPQUFPLFVBQVUsR0FBRyxPQUFPLFNBQVMsQ0FBQyxJQUFJO0FBQUEsSUFDcEQsV0FBVyxNQUFNLE1BQU0sR0FBRztBQUN4QixlQUFTLE9BQU8sVUFBVSxHQUFHLE9BQU8sU0FBUyxDQUFDLElBQUk7QUFBQSxJQUNwRDtBQUVBLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxvQkFBb0IsUUFBNkI7QUFDL0QsUUFBSSxlQUF1QixPQUFPLFNBQVM7QUFDM0MsVUFBTSxNQUFjLE9BQU87QUFDM0IsUUFBSTtBQUNKLFFBQUksSUFBSTtBQUNSLFFBQUk7QUFDSixRQUFJO0FBQ0osUUFBSTtBQUNKLFFBQUk7QUFFSixRQUFJLE9BQU8sT0FBTyxTQUFTLENBQUMsTUFBTSxLQUFLO0FBQ3JDO0FBQ0EsVUFBSSxPQUFPLE9BQU8sU0FBUyxDQUFDLE1BQU0sS0FBSztBQUNyQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsUUFBSSxjQUFjLElBQUksWUFBWSxZQUFZO0FBQzlDLFFBQUksUUFBUSxJQUFJLFdBQVcsV0FBVztBQUV0QyxTQUFLLElBQUksR0FBRyxJQUFJLEtBQUssS0FBSyxHQUFHO0FBQzNCLGlCQUFXLE9BQU8sT0FBTyxXQUFXLENBQUMsQ0FBQztBQUN0QyxpQkFBVyxPQUFPLE9BQU8sV0FBVyxJQUFJLENBQUMsQ0FBQztBQUMxQyxpQkFBVyxPQUFPLE9BQU8sV0FBVyxJQUFJLENBQUMsQ0FBQztBQUMxQyxpQkFBVyxPQUFPLE9BQU8sV0FBVyxJQUFJLENBQUMsQ0FBQztBQUUxQyxZQUFNLEdBQUcsSUFBSyxZQUFZLElBQU0sWUFBWTtBQUM1QyxZQUFNLEdBQUcsS0FBTSxXQUFXLE9BQU8sSUFBTSxZQUFZO0FBQ25ELFlBQU0sR0FBRyxLQUFNLFdBQVcsTUFBTSxJQUFNLFdBQVc7QUFBQSxJQUNuRDtBQUVBLFdBQU87QUFBQSxFQUNUOzs7QUN2Q0EsRUFBQUMsc0JBQWEsV0FBVztBQUN4QixFQUFBQSxzQkFBYSxjQUFjO0FBQzNCLEVBQUFBLHNCQUFhLHlCQUF5QjtBQUN0QyxFQUFBQSxzQkFBYSx1QkFBdUI7QUFJcEMsRUFBQUEsc0JBQWEsdUJBQXVCO0FBQ3BDLEVBQUFBLHNCQUFhLDRCQUE0QjtBQUN6QyxFQUFBQSxzQkFBYSw0QkFBNEI7QUFDekMsRUFBQUEsc0JBQWEsY0FBYztBQUFBLElBQ3pCLFFBQVE7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLFlBQVk7QUFBQSxFQUNkO0FBRUEsRUFBQUEsc0JBQWEsVUFBVUM7QUFDdkIsRUFBQUQsc0JBQWEsa0JBQWtCO0FBQy9CLEVBQUFBLHNCQUFhLGNBQWM7QUFDM0IsRUFBQUEsc0JBQWEsTUFBTTtBQUNuQiwwQkFBd0JBLHFCQUFZOyIsCiAgIm5hbWVzIjogWyJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiaXNPYmplY3QiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiaXNPYmplY3QiLCAiZG9jdW1lbnQiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJpc09iamVjdCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAibW9kdWxlIiwgInBhdGgiLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiZ2xvYmFsIiwgImlzT2JqZWN0IiwgIlN5bWJvbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiU3ltYm9sIiwgIm1vZHVsZSIsICJwYXRoIiwgIlN5bWJvbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJ0aGF0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImlzT2JqZWN0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAiYWN0aXZlWERvY3VtZW50IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgImlzT2JqZWN0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiUmFuZ2VFcnJvciIsICJrZXkiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAibW9kdWxlIiwgImdsb2JhbCIsICJBcnJheUJ1ZmZlciIsICJtb2R1bGUiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAiZ2xvYmFsIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJ0aGF0IiwgIm1vZHVsZSIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAidGhhdCIsICJtb2R1bGUiLCAibW9kdWxlIiwgImdsb2JhbCIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAidHJpbUVuZCIsICJ0cmltU3RhcnQiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJnbG9iYWwiLCAiaXNPYmplY3QiLCAiaXNWaWV3IiwgIlR5cGVkQXJyYXkiLCAibW9kdWxlIiwgImdsb2JhbCIsICJBcnJheUJ1ZmZlciIsICJtb2R1bGUiLCAibW9kdWxlIiwgIm1vZHVsZSIsICJtb2R1bGUiLCAidGhhdCIsICJzZWxmIiwgIm1vZHVsZSIsICJpc09iamVjdCIsICJtb2R1bGUiLCAiZ2xvYmFsIiwgImlzT2JqZWN0IiwgIlJhbmdlRXJyb3IiLCAiQXJyYXlCdWZmZXIiLCAiRGF0YVZpZXciLCAidGhhdCIsICJVaW50OEFycmF5IiwgIm1vZHVsZSIsICJub29wIiwgIlByb21pc2UiLCAic2VsZiIsICJyZXNvbHZlIiwgInJlamVjdCIsICJtb2R1bGUiLCAiUHJvbWlzZSIsICJpIiwgInZhbCIsICJzZWxmIiwgIm1vZHVsZSIsICJQcm9taXNlIiwgInNldFRpbWVvdXQiLCAiaWQiLCAibW9kdWxlIiwgInNldFRpbWVvdXQiLCAiUHJvbWlzZSIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJ1bmRlZmluZWQiLCAic2VsZiIsICJ2YWx1ZSIsICJrZXkiLCAibmV4dCIsICJpbXBvcnRfcnVudGltZSIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJlcnJvciIsICJfYSIsICJwYXJhbXMiLCAiSGVhZGVycyIsICJfYSIsICJIZWFkZXJzIiwgInNlbGYiLCAiX2EiLCAiVVJMU2VhcmNoUGFyYW1zUG9seWZpbGwiLCAiX2EiLCAiX2IiLCAiX2EiLCAiUHJvbWlzZSIsICJwYXRoIiwgImVudHJ5TmFtZSIsICJtb2R1bGUiLCAibmF0aXZlR2xvYmFsX2RlZmF1bHQiLCAicGFyYW1zIiwgIl9iIiwgImVudHJ5TmFtZSIsICJMaXN0ZW5lcktleXMiLCAibmF0aXZlR2xvYmFsX2RlZmF1bHQiLCAic2V0VGltZW91dCIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJwYXJhbXMiLCAibW9kdWxlIiwgIlByb21pc2UiLCAiX2EiLCAiX2IiLCAicGF0aCIsICJzZWxmIiwgImVudHJ5TmFtZSIsICJ0dCIsICJ0aGF0IiwgInNldFRpbWVvdXQiLCAicGFyYW1zIiwgInBhcmFtcyIsICJfYSIsICJ0dCIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJuYXRpdmVHbG9iYWxfZGVmYXVsdCIsICJIZWFkZXJzIl0KfQo=
