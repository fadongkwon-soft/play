(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // node_modules/semver/internal/constants.js
  var require_constants = __commonJS({
    "node_modules/semver/internal/constants.js"(exports, module) {
      "use strict";
      var SEMVER_SPEC_VERSION = "2.0.0";
      var MAX_LENGTH = 256;
      var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
      9007199254740991;
      var MAX_SAFE_COMPONENT_LENGTH = 16;
      var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
      var WHITESPACE_CHARACTERS = [
        "	",
        "\n",
        "\v",
        "\f",
        "\r",
        " ",
        "\xA0",
        "\u1680",
        "\u2000",
        "\u2001",
        "\u2002",
        "\u2003",
        "\u2004",
        "\u2005",
        "\u2006",
        "\u2007",
        "\u2008",
        "\u2009",
        "\u200A",
        "\u2028",
        "\u2029",
        "\u202F",
        "\u205F",
        "\u3000",
        "\uFEFF"
      ];
      var RELEASE_TYPES = [
        "major",
        "premajor",
        "minor",
        "preminor",
        "patch",
        "prepatch",
        "prerelease"
      ];
      module.exports = {
        MAX_LENGTH,
        MAX_SAFE_COMPONENT_LENGTH,
        MAX_SAFE_BUILD_LENGTH,
        MAX_SAFE_INTEGER,
        WHITESPACE_CHARACTERS,
        RELEASE_TYPES,
        SEMVER_SPEC_VERSION,
        FLAG_INCLUDE_PRERELEASE: 1,
        FLAG_LOOSE: 2
      };
    }
  });

  // node_modules/semver/internal/debug.js
  var require_debug = __commonJS({
    "node_modules/semver/internal/debug.js"(exports, module) {
      "use strict";
      var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
      };
      module.exports = debug;
    }
  });

  // node_modules/semver/internal/re.js
  var require_re = __commonJS({
    "node_modules/semver/internal/re.js"(exports, module) {
      "use strict";
      var {
        MAX_SAFE_COMPONENT_LENGTH,
        MAX_SAFE_BUILD_LENGTH,
        MAX_LENGTH
      } = require_constants();
      var debug = require_debug();
      exports = module.exports = {};
      var re = exports.re = [];
      var safeRe = exports.safeRe = [];
      var src = exports.src = [];
      var safeSrc = exports.safeSrc = [];
      var t = exports.t = {};
      var R = 0;
      var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
      var safeRegexReplacements = [
        ["\\s", 1],
        ["\\d", MAX_LENGTH],
        [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
      ];
      var makeSafeRegex = (value) => {
        for (const [token, max] of safeRegexReplacements) {
          value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
        }
        return value;
      };
      var createToken = (name, value, isGlobal) => {
        const safe = makeSafeRegex(value);
        const index = R++;
        debug(name, index, value);
        t[name] = index;
        src[index] = value;
        safeSrc[index] = safe;
        re[index] = new RegExp(value, isGlobal ? "g" : void 0);
        safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
      };
      createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
      createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
      createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
      createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
      createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
      createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
      createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
      createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
      createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
      createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
      createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
      createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
      createToken("FULL", `^${src[t.FULLPLAIN]}$`);
      createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
      createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
      createToken("GTLT", "((?:<|>)?=?)");
      createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
      createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
      createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
      createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
      createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
      createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
      createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
      createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
      createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
      createToken("COERCERTL", src[t.COERCE], true);
      createToken("COERCERTLFULL", src[t.COERCEFULL], true);
      createToken("LONETILDE", "(?:~>?)");
      createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
      exports.tildeTrimReplace = "$1~";
      createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
      createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
      createToken("LONECARET", "(?:\\^)");
      createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
      exports.caretTrimReplace = "$1^";
      createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
      createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
      createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
      createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
      createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
      exports.comparatorTrimReplace = "$1$2$3";
      createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
      createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
      createToken("STAR", "(<|>)?=?\\s*\\*");
      createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
      createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
    }
  });

  // node_modules/semver/internal/parse-options.js
  var require_parse_options = __commonJS({
    "node_modules/semver/internal/parse-options.js"(exports, module) {
      "use strict";
      var looseOption = Object.freeze({ loose: true });
      var emptyOpts = Object.freeze({});
      var parseOptions = (options) => {
        if (!options) {
          return emptyOpts;
        }
        if (typeof options !== "object") {
          return looseOption;
        }
        return options;
      };
      module.exports = parseOptions;
    }
  });

  // node_modules/semver/internal/identifiers.js
  var require_identifiers = __commonJS({
    "node_modules/semver/internal/identifiers.js"(exports, module) {
      "use strict";
      var numeric = /^[0-9]+$/;
      var compareIdentifiers = (a, b) => {
        if (typeof a === "number" && typeof b === "number") {
          return a === b ? 0 : a < b ? -1 : 1;
        }
        const anum = numeric.test(a);
        const bnum = numeric.test(b);
        if (anum && bnum) {
          a = +a;
          b = +b;
        }
        return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
      };
      var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
      module.exports = {
        compareIdentifiers,
        rcompareIdentifiers
      };
    }
  });

  // node_modules/semver/classes/semver.js
  var require_semver = __commonJS({
    "node_modules/semver/classes/semver.js"(exports, module) {
      "use strict";
      var debug = require_debug();
      var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
      var { safeRe: re, t } = require_re();
      var parseOptions = require_parse_options();
      var { compareIdentifiers } = require_identifiers();
      var isPrereleaseIdentifier = (prerelease, identifier) => {
        const identifiers = identifier.split(".");
        if (identifiers.length > prerelease.length) {
          return false;
        }
        for (let i = 0; i < identifiers.length; i++) {
          if (compareIdentifiers(prerelease[i], identifiers[i]) !== 0) {
            return false;
          }
        }
        return true;
      };
      var SemVer = class _SemVer {
        constructor(version, options) {
          options = parseOptions(options);
          if (version instanceof _SemVer) {
            if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
              return version;
            } else {
              version = version.version;
            }
          } else if (typeof version !== "string") {
            throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
          }
          if (version.length > MAX_LENGTH) {
            throw new TypeError(
              `version is longer than ${MAX_LENGTH} characters`
            );
          }
          debug("SemVer", version, options);
          this.options = options;
          this.loose = !!options.loose;
          this.includePrerelease = !!options.includePrerelease;
          const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
          if (!m) {
            throw new TypeError(`Invalid Version: ${version}`);
          }
          this.raw = version;
          this.major = +m[1];
          this.minor = +m[2];
          this.patch = +m[3];
          if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
            throw new TypeError("Invalid major version");
          }
          if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
            throw new TypeError("Invalid minor version");
          }
          if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
            throw new TypeError("Invalid patch version");
          }
          if (!m[4]) {
            this.prerelease = [];
          } else {
            this.prerelease = m[4].split(".").map((id) => {
              if (/^[0-9]+$/.test(id)) {
                const num = +id;
                if (num >= 0 && num < MAX_SAFE_INTEGER) {
                  return num;
                }
              }
              return id;
            });
          }
          this.build = m[5] ? m[5].split(".") : [];
          this.format();
        }
        format() {
          this.version = `${this.major}.${this.minor}.${this.patch}`;
          if (this.prerelease.length) {
            this.version += `-${this.prerelease.join(".")}`;
          }
          return this.version;
        }
        toString() {
          return this.version;
        }
        compare(other) {
          debug("SemVer.compare", this.version, this.options, other);
          if (!(other instanceof _SemVer)) {
            if (typeof other === "string" && other === this.version) {
              return 0;
            }
            other = new _SemVer(other, this.options);
          }
          if (other.version === this.version) {
            return 0;
          }
          return this.compareMain(other) || this.comparePre(other);
        }
        compareMain(other) {
          if (!(other instanceof _SemVer)) {
            other = new _SemVer(other, this.options);
          }
          if (this.major < other.major) {
            return -1;
          }
          if (this.major > other.major) {
            return 1;
          }
          if (this.minor < other.minor) {
            return -1;
          }
          if (this.minor > other.minor) {
            return 1;
          }
          if (this.patch < other.patch) {
            return -1;
          }
          if (this.patch > other.patch) {
            return 1;
          }
          return 0;
        }
        comparePre(other) {
          if (!(other instanceof _SemVer)) {
            other = new _SemVer(other, this.options);
          }
          if (this.prerelease.length && !other.prerelease.length) {
            return -1;
          } else if (!this.prerelease.length && other.prerelease.length) {
            return 1;
          } else if (!this.prerelease.length && !other.prerelease.length) {
            return 0;
          }
          let i = 0;
          do {
            const a = this.prerelease[i];
            const b = other.prerelease[i];
            debug("prerelease compare", i, a, b);
            if (a === void 0 && b === void 0) {
              return 0;
            } else if (b === void 0) {
              return 1;
            } else if (a === void 0) {
              return -1;
            } else if (a === b) {
              continue;
            } else {
              return compareIdentifiers(a, b);
            }
          } while (++i);
        }
        compareBuild(other) {
          if (!(other instanceof _SemVer)) {
            other = new _SemVer(other, this.options);
          }
          let i = 0;
          do {
            const a = this.build[i];
            const b = other.build[i];
            debug("build compare", i, a, b);
            if (a === void 0 && b === void 0) {
              return 0;
            } else if (b === void 0) {
              return 1;
            } else if (a === void 0) {
              return -1;
            } else if (a === b) {
              continue;
            } else {
              return compareIdentifiers(a, b);
            }
          } while (++i);
        }
        // preminor will bump the version up to the next minor release, and immediately
        // down to pre-release. premajor and prepatch work the same way.
        inc(release, identifier, identifierBase) {
          if (release.startsWith("pre")) {
            if (!identifier && identifierBase === false) {
              throw new Error("invalid increment argument: identifier is empty");
            }
            if (identifier) {
              const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
              if (!match || match[1] !== identifier) {
                throw new Error(`invalid identifier: ${identifier}`);
              }
            }
          }
          switch (release) {
            case "premajor":
              this.prerelease.length = 0;
              this.patch = 0;
              this.minor = 0;
              this.major++;
              this.inc("pre", identifier, identifierBase);
              break;
            case "preminor":
              this.prerelease.length = 0;
              this.patch = 0;
              this.minor++;
              this.inc("pre", identifier, identifierBase);
              break;
            case "prepatch":
              this.prerelease.length = 0;
              this.inc("patch", identifier, identifierBase);
              this.inc("pre", identifier, identifierBase);
              break;
            // If the input is a non-prerelease version, this acts the same as
            // prepatch.
            case "prerelease":
              if (this.prerelease.length === 0) {
                this.inc("patch", identifier, identifierBase);
              }
              this.inc("pre", identifier, identifierBase);
              break;
            case "release":
              if (this.prerelease.length === 0) {
                throw new Error(`version ${this.raw} is not a prerelease`);
              }
              this.prerelease.length = 0;
              break;
            case "major":
              if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
                this.major++;
              }
              this.minor = 0;
              this.patch = 0;
              this.prerelease = [];
              break;
            case "minor":
              if (this.patch !== 0 || this.prerelease.length === 0) {
                this.minor++;
              }
              this.patch = 0;
              this.prerelease = [];
              break;
            case "patch":
              if (this.prerelease.length === 0) {
                this.patch++;
              }
              this.prerelease = [];
              break;
            // This probably shouldn't be used publicly.
            // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
            case "pre": {
              const base = Number(identifierBase) ? 1 : 0;
              if (this.prerelease.length === 0) {
                this.prerelease = [base];
              } else {
                let i = this.prerelease.length;
                while (--i >= 0) {
                  if (typeof this.prerelease[i] === "number") {
                    this.prerelease[i]++;
                    i = -2;
                  }
                }
                if (i === -1) {
                  if (identifier === this.prerelease.join(".") && identifierBase === false) {
                    throw new Error("invalid increment argument: identifier already exists");
                  }
                  this.prerelease.push(base);
                }
              }
              if (identifier) {
                let prerelease = [identifier, base];
                if (identifierBase === false) {
                  prerelease = [identifier];
                }
                if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                  const prereleaseBase = this.prerelease[identifier.split(".").length];
                  if (isNaN(prereleaseBase)) {
                    this.prerelease = prerelease;
                  }
                } else {
                  this.prerelease = prerelease;
                }
              }
              break;
            }
            default:
              throw new Error(`invalid increment argument: ${release}`);
          }
          this.raw = this.format();
          if (this.build.length) {
            this.raw += `+${this.build.join(".")}`;
          }
          return this;
        }
      };
      module.exports = SemVer;
    }
  });

  // node_modules/semver/functions/parse.js
  var require_parse = __commonJS({
    "node_modules/semver/functions/parse.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var parse = (version, options, throwErrors = false) => {
        if (version instanceof SemVer) {
          return version;
        }
        try {
          return new SemVer(version, options);
        } catch (er) {
          if (!throwErrors) {
            return null;
          }
          throw er;
        }
      };
      module.exports = parse;
    }
  });

  // node_modules/semver/functions/valid.js
  var require_valid = __commonJS({
    "node_modules/semver/functions/valid.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      var valid = (version, options) => {
        const v = parse(version, options);
        return v ? v.version : null;
      };
      module.exports = valid;
    }
  });

  // node_modules/semver/functions/clean.js
  var require_clean = __commonJS({
    "node_modules/semver/functions/clean.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      var clean = (version, options) => {
        const s = parse(version.trim().replace(/^[=v]+/, ""), options);
        return s ? s.version : null;
      };
      module.exports = clean;
    }
  });

  // node_modules/semver/functions/inc.js
  var require_inc = __commonJS({
    "node_modules/semver/functions/inc.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var inc = (version, release, options, identifier, identifierBase) => {
        if (typeof options === "string") {
          identifierBase = identifier;
          identifier = options;
          options = void 0;
        }
        try {
          return new SemVer(
            version instanceof SemVer ? version.version : version,
            options
          ).inc(release, identifier, identifierBase).version;
        } catch (er) {
          return null;
        }
      };
      module.exports = inc;
    }
  });

  // node_modules/semver/functions/diff.js
  var require_diff = __commonJS({
    "node_modules/semver/functions/diff.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      var diff = (version1, version2) => {
        const v1 = parse(version1, null, true);
        const v2 = parse(version2, null, true);
        const comparison = v1.compare(v2);
        if (comparison === 0) {
          return null;
        }
        const v1Higher = comparison > 0;
        const highVersion = v1Higher ? v1 : v2;
        const lowVersion = v1Higher ? v2 : v1;
        const highHasPre = !!highVersion.prerelease.length;
        const lowHasPre = !!lowVersion.prerelease.length;
        if (lowHasPre && !highHasPre) {
          if (!lowVersion.patch && !lowVersion.minor) {
            return "major";
          }
          if (lowVersion.compareMain(highVersion) === 0) {
            if (lowVersion.minor && !lowVersion.patch) {
              return "minor";
            }
            return "patch";
          }
        }
        const prefix = highHasPre ? "pre" : "";
        if (v1.major !== v2.major) {
          return prefix + "major";
        }
        if (v1.minor !== v2.minor) {
          return prefix + "minor";
        }
        if (v1.patch !== v2.patch) {
          return prefix + "patch";
        }
        return "prerelease";
      };
      module.exports = diff;
    }
  });

  // node_modules/semver/functions/major.js
  var require_major = __commonJS({
    "node_modules/semver/functions/major.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var major = (a, loose) => new SemVer(a, loose).major;
      module.exports = major;
    }
  });

  // node_modules/semver/functions/minor.js
  var require_minor = __commonJS({
    "node_modules/semver/functions/minor.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var minor = (a, loose) => new SemVer(a, loose).minor;
      module.exports = minor;
    }
  });

  // node_modules/semver/functions/patch.js
  var require_patch = __commonJS({
    "node_modules/semver/functions/patch.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var patch = (a, loose) => new SemVer(a, loose).patch;
      module.exports = patch;
    }
  });

  // node_modules/semver/functions/prerelease.js
  var require_prerelease = __commonJS({
    "node_modules/semver/functions/prerelease.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      var prerelease = (version, options) => {
        const parsed = parse(version, options);
        return parsed && parsed.prerelease.length ? parsed.prerelease : null;
      };
      module.exports = prerelease;
    }
  });

  // node_modules/semver/functions/compare.js
  var require_compare = __commonJS({
    "node_modules/semver/functions/compare.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
      module.exports = compare;
    }
  });

  // node_modules/semver/functions/rcompare.js
  var require_rcompare = __commonJS({
    "node_modules/semver/functions/rcompare.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var rcompare = (a, b, loose) => compare(b, a, loose);
      module.exports = rcompare;
    }
  });

  // node_modules/semver/functions/compare-loose.js
  var require_compare_loose = __commonJS({
    "node_modules/semver/functions/compare-loose.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var compareLoose = (a, b) => compare(a, b, true);
      module.exports = compareLoose;
    }
  });

  // node_modules/semver/functions/compare-build.js
  var require_compare_build = __commonJS({
    "node_modules/semver/functions/compare-build.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var compareBuild = (a, b, loose) => {
        const versionA = new SemVer(a, loose);
        const versionB = new SemVer(b, loose);
        return versionA.compare(versionB) || versionA.compareBuild(versionB);
      };
      module.exports = compareBuild;
    }
  });

  // node_modules/semver/functions/sort.js
  var require_sort = __commonJS({
    "node_modules/semver/functions/sort.js"(exports, module) {
      "use strict";
      var compareBuild = require_compare_build();
      var sort = (list, loose) => list.sort((a, b) => compareBuild(a, b, loose));
      module.exports = sort;
    }
  });

  // node_modules/semver/functions/rsort.js
  var require_rsort = __commonJS({
    "node_modules/semver/functions/rsort.js"(exports, module) {
      "use strict";
      var compareBuild = require_compare_build();
      var rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
      module.exports = rsort;
    }
  });

  // node_modules/semver/functions/gt.js
  var require_gt = __commonJS({
    "node_modules/semver/functions/gt.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var gt = (a, b, loose) => compare(a, b, loose) > 0;
      module.exports = gt;
    }
  });

  // node_modules/semver/functions/lt.js
  var require_lt = __commonJS({
    "node_modules/semver/functions/lt.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var lt = (a, b, loose) => compare(a, b, loose) < 0;
      module.exports = lt;
    }
  });

  // node_modules/semver/functions/eq.js
  var require_eq = __commonJS({
    "node_modules/semver/functions/eq.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var eq = (a, b, loose) => compare(a, b, loose) === 0;
      module.exports = eq;
    }
  });

  // node_modules/semver/functions/neq.js
  var require_neq = __commonJS({
    "node_modules/semver/functions/neq.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var neq = (a, b, loose) => compare(a, b, loose) !== 0;
      module.exports = neq;
    }
  });

  // node_modules/semver/functions/gte.js
  var require_gte = __commonJS({
    "node_modules/semver/functions/gte.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var gte2 = (a, b, loose) => compare(a, b, loose) >= 0;
      module.exports = gte2;
    }
  });

  // node_modules/semver/functions/lte.js
  var require_lte = __commonJS({
    "node_modules/semver/functions/lte.js"(exports, module) {
      "use strict";
      var compare = require_compare();
      var lte = (a, b, loose) => compare(a, b, loose) <= 0;
      module.exports = lte;
    }
  });

  // node_modules/semver/functions/cmp.js
  var require_cmp = __commonJS({
    "node_modules/semver/functions/cmp.js"(exports, module) {
      "use strict";
      var eq = require_eq();
      var neq = require_neq();
      var gt = require_gt();
      var gte2 = require_gte();
      var lt = require_lt();
      var lte = require_lte();
      var cmp = (a, op, b, loose) => {
        switch (op) {
          case "===":
            if (typeof a === "object") {
              a = a.version;
            }
            if (typeof b === "object") {
              b = b.version;
            }
            return a === b;
          case "!==":
            if (typeof a === "object") {
              a = a.version;
            }
            if (typeof b === "object") {
              b = b.version;
            }
            return a !== b;
          case "":
          case "=":
          case "==":
            return eq(a, b, loose);
          case "!=":
            return neq(a, b, loose);
          case ">":
            return gt(a, b, loose);
          case ">=":
            return gte2(a, b, loose);
          case "<":
            return lt(a, b, loose);
          case "<=":
            return lte(a, b, loose);
          default:
            throw new TypeError(`Invalid operator: ${op}`);
        }
      };
      module.exports = cmp;
    }
  });

  // node_modules/semver/functions/coerce.js
  var require_coerce = __commonJS({
    "node_modules/semver/functions/coerce.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var parse = require_parse();
      var { safeRe: re, t } = require_re();
      var coerce2 = (version, options) => {
        if (version instanceof SemVer) {
          return version;
        }
        if (typeof version === "number") {
          version = String(version);
        }
        if (typeof version !== "string") {
          return null;
        }
        options = options || {};
        let match = null;
        if (!options.rtl) {
          match = version.match(options.includePrerelease ? re[t.COERCEFULL] : re[t.COERCE]);
        } else {
          const coerceRtlRegex = options.includePrerelease ? re[t.COERCERTLFULL] : re[t.COERCERTL];
          let next;
          while ((next = coerceRtlRegex.exec(version)) && (!match || match.index + match[0].length !== version.length)) {
            if (!match || next.index + next[0].length !== match.index + match[0].length) {
              match = next;
            }
            coerceRtlRegex.lastIndex = next.index + next[1].length + next[2].length;
          }
          coerceRtlRegex.lastIndex = -1;
        }
        if (match === null) {
          return null;
        }
        const major = match[2];
        const minor = match[3] || "0";
        const patch = match[4] || "0";
        const prerelease = options.includePrerelease && match[5] ? `-${match[5]}` : "";
        const build = options.includePrerelease && match[6] ? `+${match[6]}` : "";
        return parse(`${major}.${minor}.${patch}${prerelease}${build}`, options);
      };
      module.exports = coerce2;
    }
  });

  // node_modules/semver/functions/truncate.js
  var require_truncate = __commonJS({
    "node_modules/semver/functions/truncate.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      var constants = require_constants();
      var SemVer = require_semver();
      var truncate = (version, truncation, options) => {
        if (!constants.RELEASE_TYPES.includes(truncation)) {
          return null;
        }
        const clonedVersion = cloneInputVersion(version, options);
        return clonedVersion && doTruncation(clonedVersion, truncation);
      };
      var cloneInputVersion = (version, options) => {
        const versionStringToParse = version instanceof SemVer ? version.version : version;
        return parse(versionStringToParse, options);
      };
      var doTruncation = (version, truncation) => {
        if (isPrerelease(truncation)) {
          return version.version;
        }
        version.prerelease = [];
        switch (truncation) {
          case "major":
            version.minor = 0;
            version.patch = 0;
            break;
          case "minor":
            version.patch = 0;
            break;
        }
        return version.format();
      };
      var isPrerelease = (type) => {
        return type.startsWith("pre");
      };
      module.exports = truncate;
    }
  });

  // node_modules/semver/internal/lrucache.js
  var require_lrucache = __commonJS({
    "node_modules/semver/internal/lrucache.js"(exports, module) {
      "use strict";
      var LRUCache = class {
        constructor() {
          this.max = 1e3;
          this.map = /* @__PURE__ */ new Map();
        }
        get(key) {
          const value = this.map.get(key);
          if (value === void 0) {
            return void 0;
          } else {
            this.map.delete(key);
            this.map.set(key, value);
            return value;
          }
        }
        delete(key) {
          return this.map.delete(key);
        }
        set(key, value) {
          const deleted = this.delete(key);
          if (!deleted && value !== void 0) {
            if (this.map.size >= this.max) {
              const firstKey = this.map.keys().next().value;
              this.delete(firstKey);
            }
            this.map.set(key, value);
          }
          return this;
        }
      };
      module.exports = LRUCache;
    }
  });

  // node_modules/semver/internal/trim-comparator-whitespace.js
  var require_trim_comparator_whitespace = __commonJS({
    "node_modules/semver/internal/trim-comparator-whitespace.js"(exports, module) {
      "use strict";
      var {
        MAX_LENGTH,
        MAX_SAFE_BUILD_LENGTH,
        WHITESPACE_CHARACTERS
      } = require_constants();
      var whitespace = new Uint8Array(65536);
      for (const char of WHITESPACE_CHARACTERS) {
        whitespace[char.charCodeAt(0)] = 1;
      }
      var isWhitespace = (char) => char !== void 0 && whitespace[char.charCodeAt(0)] === 1;
      var isVersionPrefix = (char) => char === "v" || char === "=" || isWhitespace(char);
      var isDigit = (char) => char !== void 0 && char >= "0" && char <= "9";
      var isLetter = (char) => char !== void 0 && (char >= "a" && char <= "z" || char >= "A" && char <= "Z");
      var isIdentifierCharacter = (char) => isDigit(char) || isLetter(char) || char === "-";
      var isVersionStart = (char) => isDigit(char) || char === "x" || char === "X" || char === "*";
      var findDigitsEndIndex = (range, start, limit, digitRuns) => {
        if (!isDigit(range[start])) {
          return start;
        }
        if (start >= digitRuns.start && start < digitRuns.end) {
          return Math.min(start + limit, digitRuns.end);
        }
        if (start >= digitRuns.previousStart && start < digitRuns.previousEnd) {
          return Math.min(start + limit, digitRuns.previousEnd);
        }
        let end = start + 1;
        while (isDigit(range[end])) {
          end++;
        }
        digitRuns.previousStart = digitRuns.start;
        digitRuns.previousEnd = digitRuns.end;
        digitRuns.start = start;
        digitRuns.end = end;
        return Math.min(start + limit, end);
      };
      var findVersionNumberEndIndex = (range, start, loose, digitRuns) => {
        if (!loose && range[start] === "0") {
          return start + 1;
        }
        return findDigitsEndIndex(range, start, loose ? MAX_LENGTH : MAX_LENGTH + 1, digitRuns);
      };
      var findPrereleaseIdentifierEndIndex = (range, start, loose, digitRuns) => {
        const digitsEnd = findDigitsEndIndex(range, start, MAX_LENGTH, digitRuns);
        if (isLetter(range[digitsEnd]) || range[digitsEnd] === "-") {
          let end = digitsEnd + 1;
          const limit = end + MAX_SAFE_BUILD_LENGTH;
          while (end < limit && isIdentifierCharacter(range[end])) {
            end++;
          }
          return end;
        }
        return findVersionNumberEndIndex(range, start, loose, digitRuns);
      };
      var findPrereleaseEndIndex = (range, start, loose, digitRuns) => {
        const hyphen = range[start] === "-";
        if (!loose && !hyphen) {
          return start;
        }
        const identifierStart = start + (hyphen ? 1 : 0);
        let end = findPrereleaseIdentifierEndIndex(range, identifierStart, loose, digitRuns);
        if (end === identifierStart) {
          if (!loose || !hyphen) {
            return start;
          }
          end = findPrereleaseIdentifierEndIndex(range, start, loose, digitRuns);
        }
        while (range[end] === ".") {
          const next = findPrereleaseIdentifierEndIndex(range, end + 1, loose, digitRuns);
          if (next === end + 1) {
            break;
          }
          end = next;
        }
        return end;
      };
      var findBuildIdentifierEndIndex = (range, start) => {
        let end = start;
        while (end - start < MAX_SAFE_BUILD_LENGTH && isIdentifierCharacter(range[end])) {
          end++;
        }
        return end;
      };
      var findBuildEndIndex = (range, start) => {
        if (range[start] !== "+") {
          return start;
        }
        let end = findBuildIdentifierEndIndex(range, start + 1);
        if (end === start + 1) {
          return start;
        }
        while (range[end] === ".") {
          const next = findBuildIdentifierEndIndex(range, end + 1);
          if (next === end + 1) {
            break;
          }
          end = next;
        }
        return end;
      };
      var findLooseFullVersionEndIndex = (range, start, digitRuns) => {
        let end = start;
        for (let component = 0; component < 3; component++) {
          const next = findVersionNumberEndIndex(range, end, true, digitRuns);
          if (next === end) {
            return start;
          }
          end = next;
          if (component < 2) {
            if (range[end] !== ".") {
              return start;
            }
            end++;
          }
        }
        const prereleaseEnd = findPrereleaseEndIndex(range, end, true, digitRuns);
        return findBuildEndIndex(range, prereleaseEnd);
      };
      var findPartialVersionComponentEndIndex = (range, start, digitRuns) => {
        if (isDigit(range[start])) {
          return findVersionNumberEndIndex(range, start, false, digitRuns);
        }
        return isVersionStart(range[start]) ? start + 1 : start;
      };
      var findPartialVersionEndIndex = (range, start, digitRuns) => {
        let end = findPartialVersionComponentEndIndex(range, start, digitRuns);
        for (let component = 0; component < 2; component++) {
          if (range[end] !== ".") {
            return end;
          }
          const next = findPartialVersionComponentEndIndex(range, end + 1, digitRuns);
          if (next === end + 1) {
            return end;
          }
          end = next;
        }
        const prereleaseEnd = findPrereleaseEndIndex(range, end, false, digitRuns);
        return findBuildEndIndex(range, prereleaseEnd);
      };
      var findVersionEndIndex = (range, start, digitRuns) => {
        const fullVersionEnd = findLooseFullVersionEndIndex(range, start, digitRuns);
        return fullVersionEnd !== start ? fullVersionEnd : findPartialVersionEndIndex(range, start, digitRuns);
      };
      var findRemovableWhitespaceIndex = (range, matchStart) => {
        let position = matchStart;
        if (isWhitespace(range[position])) {
          position++;
        }
        if (range[position] === "<" || range[position] === ">") {
          position++;
        }
        if (range[position] === "=") {
          position++;
        }
        return isWhitespace(range[position]) ? position : -1;
      };
      var trimComparatorWhitespace = (range) => {
        let result = "";
        let copyFrom = 0;
        let cursor = 0;
        const digitRuns = { start: -1, end: -1, previousStart: -1, previousEnd: -1 };
        while (cursor < range.length) {
          const matchStart = cursor;
          if (range[cursor] === "<" || range[cursor] === ">") {
            cursor++;
          } else if (!isVersionPrefix(range[cursor]) && !isVersionStart(range[cursor])) {
            cursor++;
            continue;
          }
          while (cursor < range.length && isVersionPrefix(range[cursor])) {
            cursor++;
          }
          if (!isVersionStart(range[cursor])) {
            continue;
          }
          const whitespacePosition = findRemovableWhitespaceIndex(range, matchStart);
          if (whitespacePosition !== -1) {
            result += range.slice(copyFrom, whitespacePosition);
            copyFrom = whitespacePosition + 1;
          }
          cursor = findVersionEndIndex(range, cursor, digitRuns);
        }
        return result + range.slice(copyFrom);
      };
      module.exports = trimComparatorWhitespace;
    }
  });

  // node_modules/semver/classes/range.js
  var require_range = __commonJS({
    "node_modules/semver/classes/range.js"(exports, module) {
      "use strict";
      var SPACE_CHARACTERS = /\s+/g;
      var Range = class _Range {
        constructor(range, options) {
          options = parseOptions(options);
          if (range instanceof _Range) {
            if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
              return range;
            } else {
              return new _Range(range.raw, options);
            }
          }
          if (range instanceof Comparator) {
            this.raw = range.value;
            this.set = [[range]];
            this.formatted = void 0;
            return this;
          }
          this.options = options;
          this.loose = !!options.loose;
          this.includePrerelease = !!options.includePrerelease;
          this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
          this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
          if (!this.set.length) {
            throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
          }
          if (this.set.length > 1) {
            const first = this.set[0];
            this.set = this.set.filter((c) => !isNullSet(c[0]));
            if (this.set.length === 0) {
              this.set = [first];
            } else if (this.set.length > 1) {
              for (const c of this.set) {
                if (c.length === 1 && isAny(c[0])) {
                  this.set = [c];
                  break;
                }
              }
            }
          }
          this.formatted = void 0;
        }
        get range() {
          if (this.formatted === void 0) {
            this.formatted = "";
            for (let i = 0; i < this.set.length; i++) {
              if (i > 0) {
                this.formatted += "||";
              }
              const comps = this.set[i];
              for (let k = 0; k < comps.length; k++) {
                if (k > 0) {
                  this.formatted += " ";
                }
                this.formatted += comps[k].toString().trim();
              }
            }
          }
          return this.formatted;
        }
        format() {
          return this.range;
        }
        toString() {
          return this.range;
        }
        parseRange(range) {
          range = range.replace(BUILDSTRIPRE, "");
          const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
          const memoKey = memoOpts + ":" + range;
          const cached = cache.get(memoKey);
          if (cached) {
            return cached;
          }
          const loose = this.options.loose;
          const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
          range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
          debug("hyphen replace", range);
          range = trimComparatorWhitespace(range);
          debug("comparator trim", range);
          range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
          debug("tilde trim", range);
          range = range.replace(re[t.CARETTRIM], caretTrimReplace);
          debug("caret trim", range);
          let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
          if (loose) {
            rangeList = rangeList.filter((comp) => {
              debug("loose invalid filter", comp, this.options);
              return !!comp.match(re[t.COMPARATORLOOSE]);
            });
          }
          debug("range list", rangeList);
          const rangeMap = /* @__PURE__ */ new Map();
          const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
          for (const comp of comparators) {
            if (isNullSet(comp)) {
              return [comp];
            }
            rangeMap.set(comp.value, comp);
          }
          if (rangeMap.size > 1 && rangeMap.has("")) {
            rangeMap.delete("");
          }
          const result = [...rangeMap.values()];
          cache.set(memoKey, result);
          return result;
        }
        intersects(range, options) {
          if (!(range instanceof _Range)) {
            throw new TypeError("a Range is required");
          }
          return this.set.some((thisComparators) => {
            return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
              return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
                return rangeComparators.every((rangeComparator) => {
                  return thisComparator.intersects(rangeComparator, options);
                });
              });
            });
          });
        }
        // if ANY of the sets match ALL of its comparators, then pass
        test(version) {
          if (!version) {
            return false;
          }
          if (typeof version === "string") {
            try {
              version = new SemVer(version, this.options);
            } catch (er) {
              return false;
            }
          }
          for (let i = 0; i < this.set.length; i++) {
            if (testSet(this.set[i], version, this.options)) {
              return true;
            }
          }
          return false;
        }
      };
      module.exports = Range;
      var LRU = require_lrucache();
      var cache = new LRU();
      var parseOptions = require_parse_options();
      var Comparator = require_comparator();
      var debug = require_debug();
      var SemVer = require_semver();
      var trimComparatorWhitespace = require_trim_comparator_whitespace();
      var {
        safeRe: re,
        src,
        t,
        tildeTrimReplace,
        caretTrimReplace
      } = require_re();
      var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
      var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
      var isNullSet = (c) => c.value === "<0.0.0-0";
      var isAny = (c) => c.value === "";
      var isSatisfiable = (comparators, options) => {
        let result = true;
        const remainingComparators = comparators.slice();
        let testComparator = remainingComparators.pop();
        while (result && remainingComparators.length) {
          result = remainingComparators.every((otherComparator) => {
            return testComparator.intersects(otherComparator, options);
          });
          testComparator = remainingComparators.pop();
        }
        return result;
      };
      var parseComparator = (comp, options) => {
        comp = comp.replace(re[t.BUILD], "");
        debug("comp", comp, options);
        comp = replaceCarets(comp, options);
        debug("caret", comp);
        comp = replaceTildes(comp, options);
        debug("tildes", comp);
        comp = replaceXRanges(comp, options);
        debug("xrange", comp);
        comp = replaceStars(comp, options);
        debug("stars", comp);
        return comp;
      };
      var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
      var invalidXRangeOrder = (M, m, p) => isX(M) && !isX(m) || isX(m) && p && !isX(p);
      var replaceTildes = (comp, options) => {
        return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
      };
      var replaceTilde = (comp, options) => {
        const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
        const z = options.includePrerelease ? "-0" : "";
        return comp.replace(r, (_, M, m, p, pr) => {
          debug("tilde", comp, _, M, m, p, pr);
          let ret;
          if (isX(M)) {
            ret = "";
          } else if (isX(m)) {
            ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
          } else if (isX(p)) {
            ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
          } else if (pr) {
            debug("replaceTilde pr", pr);
            ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
          } else {
            ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
          }
          debug("tilde return", ret);
          return ret;
        });
      };
      var replaceCarets = (comp, options) => {
        return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
      };
      var replaceCaret = (comp, options) => {
        debug("caret", comp, options);
        const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
        const z = options.includePrerelease ? "-0" : "";
        return comp.replace(r, (_, M, m, p, pr) => {
          debug("caret", comp, _, M, m, p, pr);
          let ret;
          if (isX(M)) {
            ret = "";
          } else if (isX(m)) {
            ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
          } else if (isX(p)) {
            if (M === "0") {
              ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
            } else {
              ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
            }
          } else if (pr) {
            debug("replaceCaret pr", pr);
            if (M === "0") {
              if (m === "0") {
                ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
              } else {
                ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
              }
            } else {
              ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
            }
          } else {
            debug("no pr");
            if (M === "0") {
              if (m === "0") {
                ret = `>=${M}.${m}.${p} <${M}.${m}.${+p + 1}-0`;
              } else {
                ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
              }
            } else {
              ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
            }
          }
          debug("caret return", ret);
          return ret;
        });
      };
      var replaceXRanges = (comp, options) => {
        debug("replaceXRanges", comp, options);
        return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
      };
      var replaceXRange = (comp, options) => {
        comp = comp.trim();
        const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
        return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
          debug("xRange", comp, ret, gtlt, M, m, p, pr);
          if (invalidXRangeOrder(M, m, p)) {
            return comp;
          }
          const xM = isX(M);
          const xm = xM || isX(m);
          const xp = xm || isX(p);
          const anyX = xp;
          if (gtlt === "=" && anyX) {
            gtlt = "";
          }
          pr = options.includePrerelease ? "-0" : "";
          if (xM) {
            if (gtlt === ">" || gtlt === "<") {
              ret = "<0.0.0-0";
            } else {
              ret = "*";
            }
          } else if (gtlt && anyX) {
            if (xm) {
              m = 0;
            }
            p = 0;
            if (gtlt === ">") {
              gtlt = ">=";
              if (xm) {
                M = +M + 1;
                m = 0;
                p = 0;
              } else {
                m = +m + 1;
                p = 0;
              }
            } else if (gtlt === "<=") {
              gtlt = "<";
              if (xm) {
                M = +M + 1;
              } else {
                m = +m + 1;
              }
            }
            if (gtlt === "<") {
              pr = "-0";
            }
            ret = `${gtlt + M}.${m}.${p}${pr}`;
          } else if (xm) {
            ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
          } else if (xp) {
            ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
          }
          debug("xRange return", ret);
          return ret;
        });
      };
      var replaceStars = (comp, options) => {
        debug("replaceStars", comp, options);
        return comp.trim().replace(re[t.STAR], "");
      };
      var replaceGTE0 = (comp, options) => {
        debug("replaceGTE0", comp, options);
        return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
      };
      var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
        if (isX(fM)) {
          from = "";
        } else if (isX(fm)) {
          from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
        } else if (isX(fp)) {
          from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
        } else if (fpr) {
          from = `>=${from}`;
        } else {
          from = `>=${from}${incPr ? "-0" : ""}`;
        }
        if (isX(tM)) {
          to = "";
        } else if (isX(tm)) {
          to = `<${+tM + 1}.0.0-0`;
        } else if (isX(tp)) {
          to = `<${tM}.${+tm + 1}.0-0`;
        } else if (tpr) {
          to = `<=${tM}.${tm}.${tp}-${tpr}`;
        } else if (incPr) {
          to = `<${tM}.${tm}.${+tp + 1}-0`;
        } else {
          to = `<=${to}`;
        }
        return `${from} ${to}`.trim();
      };
      var testSet = (set, version, options) => {
        for (let i = 0; i < set.length; i++) {
          if (!set[i].test(version)) {
            return false;
          }
        }
        if (version.prerelease.length && !options.includePrerelease) {
          for (let i = 0; i < set.length; i++) {
            debug(set[i].semver);
            if (set[i].semver === Comparator.ANY) {
              continue;
            }
            if (set[i].semver.prerelease.length > 0) {
              const allowed = set[i].semver;
              if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
                return true;
              }
            }
          }
          return false;
        }
        return true;
      };
    }
  });

  // node_modules/semver/classes/comparator.js
  var require_comparator = __commonJS({
    "node_modules/semver/classes/comparator.js"(exports, module) {
      "use strict";
      var ANY = /* @__PURE__ */ Symbol("SemVer ANY");
      var Comparator = class _Comparator {
        static get ANY() {
          return ANY;
        }
        constructor(comp, options) {
          options = parseOptions(options);
          if (comp instanceof _Comparator) {
            if (comp.loose === !!options.loose) {
              return comp;
            } else {
              comp = comp.value;
            }
          }
          comp = comp.trim().split(/\s+/).join(" ");
          debug("comparator", comp, options);
          this.options = options;
          this.loose = !!options.loose;
          this.parse(comp);
          if (this.semver === ANY) {
            this.value = "";
          } else {
            this.value = this.operator + this.semver.version;
          }
          debug("comp", this);
        }
        parse(comp) {
          const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
          const m = comp.match(r);
          if (!m) {
            throw new TypeError(`Invalid comparator: ${comp}`);
          }
          this.operator = m[1] !== void 0 ? m[1] : "";
          if (this.operator === "=") {
            this.operator = "";
          }
          if (!m[2]) {
            this.semver = ANY;
          } else {
            this.semver = new SemVer(m[2], this.options.loose);
          }
        }
        toString() {
          return this.value;
        }
        test(version) {
          debug("Comparator.test", version, this.options.loose);
          if (this.semver === ANY || version === ANY) {
            return true;
          }
          if (typeof version === "string") {
            try {
              version = new SemVer(version, this.options);
            } catch (er) {
              return false;
            }
          }
          return cmp(version, this.operator, this.semver, this.options);
        }
        intersects(comp, options) {
          if (!(comp instanceof _Comparator)) {
            throw new TypeError("a Comparator is required");
          }
          if (this.operator === "") {
            if (this.value === "") {
              return true;
            }
            return new Range(comp.value, options).test(this.value);
          } else if (comp.operator === "") {
            if (comp.value === "") {
              return true;
            }
            return new Range(this.value, options).test(comp.semver);
          }
          options = parseOptions(options);
          if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
            return false;
          }
          if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
            return false;
          }
          if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
            return true;
          }
          if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
            return true;
          }
          if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
            return true;
          }
          if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
            return true;
          }
          if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
            return true;
          }
          return false;
        }
      };
      module.exports = Comparator;
      var parseOptions = require_parse_options();
      var { safeRe: re, t } = require_re();
      var cmp = require_cmp();
      var debug = require_debug();
      var SemVer = require_semver();
      var Range = require_range();
    }
  });

  // node_modules/semver/functions/satisfies.js
  var require_satisfies = __commonJS({
    "node_modules/semver/functions/satisfies.js"(exports, module) {
      "use strict";
      var Range = require_range();
      var satisfies = (version, range, options) => {
        try {
          range = new Range(range, options);
        } catch (er) {
          return false;
        }
        return range.test(version);
      };
      module.exports = satisfies;
    }
  });

  // node_modules/semver/ranges/to-comparators.js
  var require_to_comparators = __commonJS({
    "node_modules/semver/ranges/to-comparators.js"(exports, module) {
      "use strict";
      var Range = require_range();
      var toComparators = (range, options) => new Range(range, options).set.map((comp) => comp.map((c) => c.value).join(" ").trim().split(" "));
      module.exports = toComparators;
    }
  });

  // node_modules/semver/ranges/max-satisfying.js
  var require_max_satisfying = __commonJS({
    "node_modules/semver/ranges/max-satisfying.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var Range = require_range();
      var maxSatisfying = (versions, range, options) => {
        let max = null;
        let maxSV = null;
        let rangeObj = null;
        try {
          rangeObj = new Range(range, options);
        } catch (er) {
          return null;
        }
        versions.forEach((v) => {
          if (rangeObj.test(v)) {
            if (!max || maxSV.compare(v) === -1) {
              max = v;
              maxSV = new SemVer(max, options);
            }
          }
        });
        return max;
      };
      module.exports = maxSatisfying;
    }
  });

  // node_modules/semver/ranges/min-satisfying.js
  var require_min_satisfying = __commonJS({
    "node_modules/semver/ranges/min-satisfying.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var Range = require_range();
      var minSatisfying = (versions, range, options) => {
        let min = null;
        let minSV = null;
        let rangeObj = null;
        try {
          rangeObj = new Range(range, options);
        } catch (er) {
          return null;
        }
        versions.forEach((v) => {
          if (rangeObj.test(v)) {
            if (!min || minSV.compare(v) === 1) {
              min = v;
              minSV = new SemVer(min, options);
            }
          }
        });
        return min;
      };
      module.exports = minSatisfying;
    }
  });

  // node_modules/semver/ranges/min-version.js
  var require_min_version = __commonJS({
    "node_modules/semver/ranges/min-version.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var Range = require_range();
      var gt = require_gt();
      var minVersion = (range, loose) => {
        range = new Range(range, loose);
        let minver = new SemVer("0.0.0");
        if (range.test(minver)) {
          return minver;
        }
        minver = new SemVer("0.0.0-0");
        if (range.test(minver)) {
          return minver;
        }
        minver = null;
        for (let i = 0; i < range.set.length; ++i) {
          const comparators = range.set[i];
          let setMin = null;
          comparators.forEach((comparator) => {
            const compver = new SemVer(comparator.semver.version);
            switch (comparator.operator) {
              case ">":
                if (compver.prerelease.length === 0) {
                  compver.patch++;
                } else {
                  compver.prerelease.push(0);
                }
                compver.raw = compver.format();
              /* fallthrough */
              case "":
              case ">=":
                if (!setMin || gt(compver, setMin)) {
                  setMin = compver;
                }
                break;
              case "<":
              case "<=":
                break;
              /* istanbul ignore next */
              default:
                throw new Error(`Unexpected operation: ${comparator.operator}`);
            }
          });
          if (setMin && (!minver || gt(minver, setMin))) {
            minver = setMin;
          }
        }
        if (minver && range.test(minver)) {
          return minver;
        }
        return null;
      };
      module.exports = minVersion;
    }
  });

  // node_modules/semver/ranges/valid.js
  var require_valid2 = __commonJS({
    "node_modules/semver/ranges/valid.js"(exports, module) {
      "use strict";
      var Range = require_range();
      var validRange = (range, options) => {
        try {
          return new Range(range, options).range || "*";
        } catch (er) {
          return null;
        }
      };
      module.exports = validRange;
    }
  });

  // node_modules/semver/ranges/outside.js
  var require_outside = __commonJS({
    "node_modules/semver/ranges/outside.js"(exports, module) {
      "use strict";
      var SemVer = require_semver();
      var Comparator = require_comparator();
      var { ANY } = Comparator;
      var Range = require_range();
      var satisfies = require_satisfies();
      var gt = require_gt();
      var lt = require_lt();
      var lte = require_lte();
      var gte2 = require_gte();
      var outside = (version, range, hilo, options) => {
        version = new SemVer(version, options);
        range = new Range(range, options);
        let gtfn, ltefn, ltfn, comp, ecomp;
        switch (hilo) {
          case ">":
            gtfn = gt;
            ltefn = lte;
            ltfn = lt;
            comp = ">";
            ecomp = ">=";
            break;
          case "<":
            gtfn = lt;
            ltefn = gte2;
            ltfn = gt;
            comp = "<";
            ecomp = "<=";
            break;
          default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
        }
        if (satisfies(version, range, options)) {
          return false;
        }
        for (let i = 0; i < range.set.length; ++i) {
          const comparators = range.set[i];
          let high = null;
          let low = null;
          comparators.forEach((comparator) => {
            if (comparator.semver === ANY) {
              comparator = new Comparator(">=0.0.0");
            }
            high = high || comparator;
            low = low || comparator;
            if (gtfn(comparator.semver, high.semver, options)) {
              high = comparator;
            } else if (ltfn(comparator.semver, low.semver, options)) {
              low = comparator;
            }
          });
          if (high.operator === comp || high.operator === ecomp) {
            return false;
          }
          if ((!low.operator || low.operator === comp) && ltefn(version, low.semver)) {
            return false;
          } else if (low.operator === ecomp && ltfn(version, low.semver)) {
            return false;
          }
        }
        return true;
      };
      module.exports = outside;
    }
  });

  // node_modules/semver/ranges/gtr.js
  var require_gtr = __commonJS({
    "node_modules/semver/ranges/gtr.js"(exports, module) {
      "use strict";
      var outside = require_outside();
      var gtr = (version, range, options) => outside(version, range, ">", options);
      module.exports = gtr;
    }
  });

  // node_modules/semver/ranges/ltr.js
  var require_ltr = __commonJS({
    "node_modules/semver/ranges/ltr.js"(exports, module) {
      "use strict";
      var outside = require_outside();
      var ltr = (version, range, options) => outside(version, range, "<", options);
      module.exports = ltr;
    }
  });

  // node_modules/semver/ranges/intersects.js
  var require_intersects = __commonJS({
    "node_modules/semver/ranges/intersects.js"(exports, module) {
      "use strict";
      var Range = require_range();
      var intersects = (r1, r2, options) => {
        r1 = new Range(r1, options);
        r2 = new Range(r2, options);
        return r1.intersects(r2, options);
      };
      module.exports = intersects;
    }
  });

  // node_modules/semver/ranges/simplify.js
  var require_simplify = __commonJS({
    "node_modules/semver/ranges/simplify.js"(exports, module) {
      "use strict";
      var satisfies = require_satisfies();
      var compare = require_compare();
      module.exports = (versions, range, options) => {
        const set = [];
        let first = null;
        let prev = null;
        const v = versions.sort((a, b) => compare(a, b, options));
        for (const version of v) {
          const included = satisfies(version, range, options);
          if (included) {
            prev = version;
            if (!first) {
              first = version;
            }
          } else {
            if (prev) {
              set.push([first, prev]);
            }
            prev = null;
            first = null;
          }
        }
        if (first) {
          set.push([first, null]);
        }
        const ranges = [];
        for (const [min, max] of set) {
          if (min === max) {
            ranges.push(min);
          } else if (!max && min === v[0]) {
            ranges.push("*");
          } else if (!max) {
            ranges.push(`>=${min}`);
          } else if (min === v[0]) {
            ranges.push(`<=${max}`);
          } else {
            ranges.push(`${min} - ${max}`);
          }
        }
        const simplified = ranges.join(" || ");
        const original = typeof range.raw === "string" ? range.raw : String(range);
        return simplified.length < original.length ? simplified : range;
      };
    }
  });

  // node_modules/semver/ranges/subset.js
  var require_subset = __commonJS({
    "node_modules/semver/ranges/subset.js"(exports, module) {
      "use strict";
      var Range = require_range();
      var Comparator = require_comparator();
      var { ANY } = Comparator;
      var satisfies = require_satisfies();
      var compare = require_compare();
      var subset = (sub, dom, options = {}) => {
        if (sub === dom) {
          return true;
        }
        sub = new Range(sub, options);
        dom = new Range(dom, options);
        let sawNonNull = false;
        OUTER: for (const simpleSub of sub.set) {
          for (const simpleDom of dom.set) {
            const isSub = simpleSubset(simpleSub, simpleDom, options);
            sawNonNull = sawNonNull || isSub !== null;
            if (isSub) {
              continue OUTER;
            }
          }
          if (sawNonNull) {
            return false;
          }
        }
        return true;
      };
      var minimumVersionWithPreRelease = [new Comparator(">=0.0.0-0")];
      var minimumVersion = [new Comparator(">=0.0.0")];
      var simpleSubset = (sub, dom, options) => {
        if (sub === dom) {
          return true;
        }
        if (sub.length === 1 && sub[0].semver === ANY) {
          if (dom.length === 1 && dom[0].semver === ANY) {
            return true;
          } else if (options.includePrerelease) {
            sub = minimumVersionWithPreRelease;
          } else {
            sub = minimumVersion;
          }
        }
        if (dom.length === 1 && dom[0].semver === ANY) {
          if (options.includePrerelease) {
            return true;
          } else {
            dom = minimumVersion;
          }
        }
        const eqSet = /* @__PURE__ */ new Set();
        let gt, lt;
        for (const c of sub) {
          if (c.operator === ">" || c.operator === ">=") {
            gt = higherGT(gt, c, options);
          } else if (c.operator === "<" || c.operator === "<=") {
            lt = lowerLT(lt, c, options);
          } else {
            eqSet.add(c.semver);
          }
        }
        if (eqSet.size > 1) {
          return null;
        }
        let gtltComp;
        if (gt && lt) {
          gtltComp = compare(gt.semver, lt.semver, options);
          if (gtltComp > 0) {
            return null;
          } else if (gtltComp === 0 && (gt.operator !== ">=" || lt.operator !== "<=")) {
            return null;
          }
        }
        for (const eq of eqSet) {
          if (gt && !satisfies(eq, String(gt), options)) {
            return null;
          }
          if (lt && !satisfies(eq, String(lt), options)) {
            return null;
          }
          for (const c of dom) {
            if (!satisfies(eq, String(c), options)) {
              return false;
            }
          }
          return true;
        }
        let higher, lower;
        let hasDomLT, hasDomGT;
        let needDomLTPre = lt && !options.includePrerelease && lt.semver.prerelease.length ? lt.semver : false;
        let needDomGTPre = gt && !options.includePrerelease && gt.semver.prerelease.length ? gt.semver : false;
        if (needDomLTPre && needDomLTPre.prerelease.length === 1 && lt.operator === "<" && needDomLTPre.prerelease[0] === 0) {
          needDomLTPre = false;
        }
        for (const c of dom) {
          hasDomGT = hasDomGT || c.operator === ">" || c.operator === ">=";
          hasDomLT = hasDomLT || c.operator === "<" || c.operator === "<=";
          if (gt) {
            if (needDomGTPre) {
              if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomGTPre.major && c.semver.minor === needDomGTPre.minor && c.semver.patch === needDomGTPre.patch) {
                needDomGTPre = false;
              }
            }
            if (c.operator === ">" || c.operator === ">=") {
              higher = higherGT(gt, c, options);
              if (higher === c && higher !== gt) {
                return false;
              }
            } else if (gt.operator === ">=" && !c.test(gt.semver)) {
              return false;
            }
          }
          if (lt) {
            if (needDomLTPre) {
              if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomLTPre.major && c.semver.minor === needDomLTPre.minor && c.semver.patch === needDomLTPre.patch) {
                needDomLTPre = false;
              }
            }
            if (c.operator === "<" || c.operator === "<=") {
              lower = lowerLT(lt, c, options);
              if (lower === c && lower !== lt) {
                return false;
              }
            } else if (lt.operator === "<=" && !c.test(lt.semver)) {
              return false;
            }
          }
          if (!c.operator && (lt || gt) && gtltComp !== 0) {
            return false;
          }
        }
        if (gt && hasDomLT && !lt && gtltComp !== 0) {
          return false;
        }
        if (lt && hasDomGT && !gt && gtltComp !== 0) {
          return false;
        }
        if (needDomGTPre || needDomLTPre) {
          return false;
        }
        return true;
      };
      var higherGT = (a, b, options) => {
        if (!a) {
          return b;
        }
        const comp = compare(a.semver, b.semver, options);
        return comp > 0 ? a : comp < 0 ? b : b.operator === ">" && a.operator === ">=" ? b : a;
      };
      var lowerLT = (a, b, options) => {
        if (!a) {
          return b;
        }
        const comp = compare(a.semver, b.semver, options);
        return comp < 0 ? a : comp > 0 ? b : b.operator === "<" && a.operator === "<=" ? b : a;
      };
      module.exports = subset;
    }
  });

  // node_modules/semver/index.js
  var require_semver2 = __commonJS({
    "node_modules/semver/index.js"(exports, module) {
      "use strict";
      var internalRe = require_re();
      var constants = require_constants();
      var SemVer = require_semver();
      var identifiers = require_identifiers();
      var parse = require_parse();
      var valid = require_valid();
      var clean = require_clean();
      var inc = require_inc();
      var diff = require_diff();
      var major = require_major();
      var minor = require_minor();
      var patch = require_patch();
      var prerelease = require_prerelease();
      var compare = require_compare();
      var rcompare = require_rcompare();
      var compareLoose = require_compare_loose();
      var compareBuild = require_compare_build();
      var sort = require_sort();
      var rsort = require_rsort();
      var gt = require_gt();
      var lt = require_lt();
      var eq = require_eq();
      var neq = require_neq();
      var gte2 = require_gte();
      var lte = require_lte();
      var cmp = require_cmp();
      var coerce2 = require_coerce();
      var truncate = require_truncate();
      var Comparator = require_comparator();
      var Range = require_range();
      var satisfies = require_satisfies();
      var toComparators = require_to_comparators();
      var maxSatisfying = require_max_satisfying();
      var minSatisfying = require_min_satisfying();
      var minVersion = require_min_version();
      var validRange = require_valid2();
      var outside = require_outside();
      var gtr = require_gtr();
      var ltr = require_ltr();
      var intersects = require_intersects();
      var simplifyRange = require_simplify();
      var subset = require_subset();
      module.exports = {
        parse,
        valid,
        clean,
        inc,
        diff,
        major,
        minor,
        patch,
        prerelease,
        compare,
        rcompare,
        compareLoose,
        compareBuild,
        sort,
        rsort,
        gt,
        lt,
        eq,
        neq,
        gte: gte2,
        lte,
        cmp,
        coerce: coerce2,
        truncate,
        Comparator,
        Range,
        satisfies,
        toComparators,
        maxSatisfying,
        minSatisfying,
        minVersion,
        validRange,
        outside,
        gtr,
        ltr,
        intersects,
        simplifyRange,
        subset,
        SemVer,
        re: internalRe.re,
        src: internalRe.src,
        tokens: internalRe.t,
        SEMVER_SPEC_VERSION: constants.SEMVER_SPEC_VERSION,
        RELEASE_TYPES: constants.RELEASE_TYPES,
        compareIdentifiers: identifiers.compareIdentifiers,
        rcompareIdentifiers: identifiers.rcompareIdentifiers
      };
    }
  });

  // node_modules/valibot/dist/index.mjs
  var store$4;
  var DEFAULT_CONFIG = {
    lang: void 0,
    message: void 0,
    abortEarly: void 0,
    abortPipeEarly: void 0
  };
  // @__NO_SIDE_EFFECTS__
  function getGlobalConfig(config$1) {
    if (!config$1 && !store$4) return DEFAULT_CONFIG;
    return {
      lang: config$1?.lang ?? store$4?.lang,
      message: config$1?.message,
      abortEarly: config$1?.abortEarly ?? store$4?.abortEarly,
      abortPipeEarly: config$1?.abortPipeEarly ?? store$4?.abortPipeEarly
    };
  }
  var store$3;
  // @__NO_SIDE_EFFECTS__
  function getGlobalMessage(lang) {
    return store$3?.get(lang);
  }
  var store$2;
  // @__NO_SIDE_EFFECTS__
  function getSchemaMessage(lang) {
    return store$2?.get(lang);
  }
  var store$1;
  // @__NO_SIDE_EFFECTS__
  function getSpecificMessage(reference, lang) {
    return store$1?.get(reference)?.get(lang);
  }
  // @__NO_SIDE_EFFECTS__
  function _stringify(input) {
    const type = typeof input;
    if (type === "string") return `"${input}"`;
    if (type === "number" || type === "bigint" || type === "boolean") return `${input}`;
    if (type === "object" || type === "function") return (input && Object.getPrototypeOf(input)?.constructor?.name) ?? "null";
    return type;
  }
  function _addIssue(context, label, dataset, config$1, other) {
    const input = other && "input" in other ? other.input : dataset.value;
    const expected = other?.expected ?? context.expects ?? null;
    const received = other?.received ?? /* @__PURE__ */ _stringify(input);
    const issue = {
      kind: context.kind,
      type: context.type,
      input,
      expected,
      received,
      message: `Invalid ${label}: ${expected ? `Expected ${expected} but r` : "R"}eceived ${received}`,
      requirement: context.requirement,
      path: other?.path,
      issues: other?.issues,
      lang: config$1.lang,
      abortEarly: config$1.abortEarly,
      abortPipeEarly: config$1.abortPipeEarly
    };
    const isSchema = context.kind === "schema";
    const message$1 = other?.message ?? context.message ?? /* @__PURE__ */ getSpecificMessage(context.reference, issue.lang) ?? (isSchema ? /* @__PURE__ */ getSchemaMessage(issue.lang) : null) ?? config$1.message ?? /* @__PURE__ */ getGlobalMessage(issue.lang);
    if (message$1 !== void 0) issue.message = typeof message$1 === "function" ? message$1(issue) : message$1;
    if (isSchema) dataset.typed = false;
    if (dataset.issues) dataset.issues.push(issue);
    else dataset.issues = [issue];
  }
  // @__NO_SIDE_EFFECTS__
  function _isSameValueZero(value1, value2) {
    return value1 === value2 || Number.isNaN(value1) && Number.isNaN(value2);
  }
  // @__NO_SIDE_EFFECTS__
  function _isValidObjectKey(object$1, key) {
    return Object.prototype.hasOwnProperty.call(object$1, key) && key !== "__proto__" && key !== "prototype" && key !== "constructor";
  }
  // @__NO_SIDE_EFFECTS__
  function _joinExpects(values$1, separator) {
    const list = [...new Set(values$1)];
    if (list.length > 1) return `(${list.join(` ${separator} `)})`;
    return list[0] ?? "never";
  }
  function _standardSchema(schema) {
    schema["~standard"] = {
      version: 1,
      vendor: "valibot",
      validate: (value$1) => schema["~run"]({ value: value$1 }, /* @__PURE__ */ getGlobalConfig())
    };
    return schema;
  }
  // @__NO_SIDE_EFFECTS__
  function getFallback(schema, dataset, config$1) {
    return typeof schema.fallback === "function" ? schema.fallback(dataset, config$1) : schema.fallback;
  }
  // @__NO_SIDE_EFFECTS__
  function getDefault(schema, dataset, config$1) {
    return typeof schema.default === "function" ? schema.default(dataset, config$1) : schema.default;
  }
  // @__NO_SIDE_EFFECTS__
  function literal(literal_, message$1) {
    return _standardSchema({
      kind: "schema",
      type: "literal",
      reference: literal,
      expects: /* @__PURE__ */ _stringify(literal_),
      async: false,
      literal: literal_,
      message: message$1,
      "~run"(dataset, config$1) {
        if (/* @__PURE__ */ _isSameValueZero(dataset.value, this.literal)) dataset.typed = true;
        else _addIssue(this, "type", dataset, config$1);
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function looseObject(entries$1, message$1) {
    return _standardSchema({
      kind: "schema",
      type: "loose_object",
      reference: looseObject,
      expects: "Object",
      async: false,
      entries: entries$1,
      message: message$1,
      "~run"(dataset, config$1) {
        const input = dataset.value;
        if (input && typeof input === "object") {
          dataset.typed = true;
          dataset.value = {};
          for (const key in this.entries) {
            const valueSchema = this.entries[key];
            if (key in input || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
              const value$1 = key in input ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
              const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
              if (valueDataset.issues) {
                const pathItem = {
                  type: "object",
                  origin: "value",
                  input,
                  key,
                  value: value$1
                };
                for (const issue of valueDataset.issues) {
                  if (issue.path) issue.path.unshift(pathItem);
                  else issue.path = [pathItem];
                  dataset.issues?.push(issue);
                }
                if (!dataset.issues) dataset.issues = valueDataset.issues;
                if (config$1.abortEarly) {
                  dataset.typed = false;
                  break;
                }
              }
              if (!valueDataset.typed) dataset.typed = false;
              dataset.value[key] = valueDataset.value;
            } else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
            else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
              _addIssue(this, "key", dataset, config$1, {
                input: void 0,
                expected: `"${key}"`,
                path: [{
                  type: "object",
                  origin: "key",
                  input,
                  key,
                  value: input[key]
                }]
              });
              if (config$1.abortEarly) break;
            }
          }
          if (!dataset.issues || !config$1.abortEarly) {
            for (const key in input) if (/* @__PURE__ */ _isValidObjectKey(input, key) && !Object.prototype.hasOwnProperty.call(this.entries, key)) dataset.value[key] = input[key];
          }
        } else _addIssue(this, "type", dataset, config$1);
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function object(entries$1, message$1) {
    return _standardSchema({
      kind: "schema",
      type: "object",
      reference: object,
      expects: "Object",
      async: false,
      entries: entries$1,
      message: message$1,
      "~run"(dataset, config$1) {
        const input = dataset.value;
        if (input && typeof input === "object") {
          dataset.typed = true;
          dataset.value = {};
          for (const key in this.entries) {
            const valueSchema = this.entries[key];
            if (key in input || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
              const value$1 = key in input ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
              const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
              if (valueDataset.issues) {
                const pathItem = {
                  type: "object",
                  origin: "value",
                  input,
                  key,
                  value: value$1
                };
                for (const issue of valueDataset.issues) {
                  if (issue.path) issue.path.unshift(pathItem);
                  else issue.path = [pathItem];
                  dataset.issues?.push(issue);
                }
                if (!dataset.issues) dataset.issues = valueDataset.issues;
                if (config$1.abortEarly) {
                  dataset.typed = false;
                  break;
                }
              }
              if (!valueDataset.typed) dataset.typed = false;
              dataset.value[key] = valueDataset.value;
            } else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
            else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
              _addIssue(this, "key", dataset, config$1, {
                input: void 0,
                expected: `"${key}"`,
                path: [{
                  type: "object",
                  origin: "key",
                  input,
                  key,
                  value: input[key]
                }]
              });
              if (config$1.abortEarly) break;
            }
          }
        } else _addIssue(this, "type", dataset, config$1);
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function optional(wrapped, default_) {
    return _standardSchema({
      kind: "schema",
      type: "optional",
      reference: optional,
      expects: `(${wrapped.expects} | undefined)`,
      async: false,
      wrapped,
      default: default_,
      "~run"(dataset, config$1) {
        if (dataset.value === void 0) {
          if (this.default !== void 0) dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
          if (dataset.value === void 0) {
            dataset.typed = true;
            return dataset;
          }
        }
        return this.wrapped["~run"](dataset, config$1);
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function picklist(options, message$1) {
    return _standardSchema({
      kind: "schema",
      type: "picklist",
      reference: picklist,
      expects: /* @__PURE__ */ _joinExpects(options.map(_stringify), "|"),
      async: false,
      options,
      message: message$1,
      "~run"(dataset, config$1) {
        if (this.options.includes(dataset.value)) dataset.typed = true;
        else _addIssue(this, "type", dataset, config$1);
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function string(message$1) {
    return _standardSchema({
      kind: "schema",
      type: "string",
      reference: string,
      expects: "string",
      async: false,
      message: message$1,
      "~run"(dataset, config$1) {
        if (typeof dataset.value === "string") dataset.typed = true;
        else _addIssue(this, "type", dataset, config$1);
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function unknown() {
    return _standardSchema({
      kind: "schema",
      type: "unknown",
      reference: unknown,
      expects: "unknown",
      async: false,
      "~run"(dataset) {
        dataset.typed = true;
        return dataset;
      }
    });
  }
  // @__NO_SIDE_EFFECTS__
  function safeParse(schema, input, config$1) {
    const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
    return {
      typed: dataset.typed,
      success: !dataset.issues,
      output: dataset.value,
      issues: dataset.issues
    };
  }

  // node_modules/@webview-bridge/utils/dist/index.js
  function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
    return arr2;
  }
  function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
  }
  function _assert_this_initialized(self) {
    if (self === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
  }
  function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
  }
  function _class_call_check(instance2, Constructor) {
    if (!(instance2 instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _construct(Parent, args, Class) {
    if (_is_native_reflect_construct()) {
      _construct = Reflect.construct;
    } else {
      _construct = function construct(Parent2, args2, Class2) {
        var a = [
          null
        ];
        a.push.apply(a, args2);
        var Constructor = Function.bind.apply(Parent2, a);
        var instance2 = new Constructor();
        if (Class2) _set_prototype_of(instance2, Class2.prototype);
        return instance2;
      };
    }
    return _construct.apply(null, arguments);
  }
  function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o2) {
      return o2.__proto__ || Object.getPrototypeOf(o2);
    };
    return _get_prototype_of(o);
  }
  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        writable: true,
        configurable: true
      }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
  }
  function _instanceof(left, right) {
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
      return !!right[Symbol.hasInstance](left);
    } else {
      return left instanceof right;
    }
  }
  function _is_native_function(fn) {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  }
  function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
  }
  function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
      return call;
    }
    return _assert_this_initialized(self);
  }
  function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o2, p2) {
      o2.__proto__ = p2;
      return o2;
    };
    return _set_prototype_of(o, p);
  }
  function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
  }
  function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
  }
  function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
  }
  function _wrap_native_super(Class) {
    var _cache = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
    _wrap_native_super = function wrapNativeSuper(Class2) {
      if (Class2 === null || !_is_native_function(Class2)) return Class2;
      if (typeof Class2 !== "function") {
        throw new TypeError("Super expression must either be null or a function");
      }
      if (typeof _cache !== "undefined") {
        if (_cache.has(Class2)) return _cache.get(Class2);
        _cache.set(Class2, Wrapper);
      }
      function Wrapper() {
        return _construct(Class2, arguments, _get_prototype_of(this).constructor);
      }
      Wrapper.prototype = Object.create(Class2.prototype, {
        constructor: {
          value: Wrapper,
          enumerable: false,
          writable: true,
          configurable: true
        }
      });
      return _set_prototype_of(Wrapper, Class2);
    };
    return _wrap_native_super(Class);
  }
  function _is_native_reflect_construct() {
    try {
      var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (_) {
    }
    return (_is_native_reflect_construct = function() {
      return !!result;
    })();
  }
  var NativeMethodError = /* @__PURE__ */ (function(Error1) {
    "use strict";
    _inherits(NativeMethodError2, Error1);
    function NativeMethodError2(methodName) {
      _class_call_check(this, NativeMethodError2);
      var _this;
      _this = _call_super(this, NativeMethodError2, [
        "An error occurred in the native bridge: ".concat(methodName)
      ]);
      _this.name = "NativeMethodError";
      return _this;
    }
    return NativeMethodError2;
  })(_wrap_native_super(Error));
  var deserializeError = function(value) {
    var ErrorConstructor = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Error;
    var parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (parsed === null || parsed === void 0 ? void 0 : parsed.__isError) {
      var err = new ErrorConstructor(parsed.message);
      err.name = parsed.name;
      err.stack = parsed.stack;
      return err;
    }
    return value;
  };
  var createEvents = function() {
    return {
      events: {},
      emit: function emit(event) {
        for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          args[_key - 1] = arguments[_key];
        }
        var callbacks = this.events[event] || [];
        for (var i = 0, length = callbacks.length; i < length; i++) {
          var _callbacks;
          (_callbacks = callbacks)[i].apply(_callbacks, _to_consumable_array(args));
        }
      },
      on: function on(event, cb) {
        var _this = this;
        if (!this.events[event]) {
          this.events[event] = [
            cb
          ];
        } else {
          var _this_events_event;
          (_this_events_event = this.events[event]) === null || _this_events_event === void 0 ? void 0 : _this_events_event.push(cb);
        }
        return function() {
          var _this_events_event2;
          _this.events[event] = (_this_events_event2 = _this.events[event]) === null || _this_events_event2 === void 0 ? void 0 : _this_events_event2.filter(function(i) {
            return cb !== i;
          });
        };
      }
    };
  };
  var createResolver = function(param) {
    var emitter = param.emitter, evaluate = param.evaluate, eventId = param.eventId, _param_failHandler = param.failHandler, failHandler = _param_failHandler === void 0 ? false : _param_failHandler, methodName = param.methodName, onFallback = param.onFallback;
    return new Promise(function(resolve, reject) {
      var unbind = emitter.on("".concat(methodName, "-").concat(eventId), function(data, throwOccurred) {
        unbind();
        if (throwOccurred) {
          if (_instanceof(failHandler, NativeMethodError)) {
            onFallback === null || onFallback === void 0 ? void 0 : onFallback();
            reject(deserializeError(throwOccurred));
          } else if (_instanceof(failHandler, Error)) {
            reject(failHandler);
          } else {
            resolve(void 0);
          }
        } else {
          resolve(data);
        }
      });
      evaluate();
    });
  };
  var TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var ID_LENGTH = 21;
  var createRandomId = function() {
    var size = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ID_LENGTH;
    var randomValues = Array.from({
      length: size
    }, function() {
      return TABLE[Math.floor(Math.random() * TABLE.length)];
    });
    return randomValues.join("");
  };
  var equals = function(a, b) {
    if (a === b) {
      return true;
    }
    if (a && b && (typeof a === "undefined" ? "undefined" : _type_of(a)) === "object" && (typeof b === "undefined" ? "undefined" : _type_of(b)) === "object") {
      var arrA = Array.isArray(a);
      var arrB = Array.isArray(b);
      var i;
      var length;
      var key;
      if (arrA && arrB) {
        length = a.length;
        if (length !== b.length) {
          return false;
        }
        for (i = length; i-- !== 0; ) {
          if (!equals(a[i], b[i])) {
            return false;
          }
        }
        return true;
      }
      if (arrA !== arrB) {
        return false;
      }
      var keys = Object.keys(a);
      length = keys.length;
      if (length !== Object.keys(b).length) {
        return false;
      }
      for (i = length; i-- !== 0; ) {
        if (!Object.prototype.hasOwnProperty.call(b, keys[i])) {
          return false;
        }
      }
      for (i = length; i-- !== 0; ) {
        key = keys[i];
        if (!equals(a[key], b[key])) {
          return false;
        }
      }
      return true;
    }
    return a !== a && b !== b;
  };
  var removeUndefinedKeys = function(obj) {
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = void 0;
    try {
      for (var _iterator = Object.keys(obj)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
        var key = _step.value;
        if (obj[key] === void 0) {
          delete obj[key];
        }
      }
    } catch (err) {
      _didIteratorError = true;
      _iteratorError = err;
    } finally {
      try {
        if (!_iteratorNormalCompletion && _iterator.return != null) {
          _iterator.return();
        }
      } finally {
        if (_didIteratorError) {
          throw _iteratorError;
        }
      }
    }
    return obj;
  };
  var timeout = function(ms) {
    var throwOnError = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : true;
    return new Promise(function(resolve, reject) {
      setTimeout(function() {
        if (throwOnError) {
          reject(new Error("Timeout"));
        } else {
          resolve(void 0);
        }
      }, ms);
    });
  };

  // node_modules/@webview-bridge/web/dist/index.js
  function _array_like_to_array2(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
    return arr2;
  }
  function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
  }
  function _array_without_holes2(arr) {
    if (Array.isArray(arr)) return _array_like_to_array2(arr);
  }
  function _assert_this_initialized2(self) {
    if (self === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
  }
  function _call_super2(_this, derived, args) {
    derived = _get_prototype_of2(derived);
    return _possible_constructor_return2(_this, _is_native_reflect_construct2() ? Reflect.construct(derived, args || [], _get_prototype_of2(_this).constructor) : derived.apply(_this, args));
  }
  function _class_call_check2(instance2, Constructor) {
    if (!(instance2 instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _construct2(Parent, args, Class) {
    if (_is_native_reflect_construct2()) {
      _construct2 = Reflect.construct;
    } else {
      _construct2 = function construct(Parent2, args2, Class2) {
        var a = [
          null
        ];
        a.push.apply(a, args2);
        var Constructor = Function.bind.apply(Parent2, a);
        var instance2 = new Constructor();
        if (Class2) _set_prototype_of2(instance2, Class2.prototype);
        return instance2;
      };
    }
    return _construct2.apply(null, arguments);
  }
  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, descriptor.key, descriptor);
    }
  }
  function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
  }
  function _define_property(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function _get_prototype_of2(o) {
    _get_prototype_of2 = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o2) {
      return o2.__proto__ || Object.getPrototypeOf(o2);
    };
    return _get_prototype_of2(o);
  }
  function _inherits2(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        writable: true,
        configurable: true
      }
    });
    if (superClass) _set_prototype_of2(subClass, superClass);
  }
  function _is_native_function2(fn) {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  }
  function _iterable_to_array2(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
  }
  function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
      for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
        _arr.push(_s.value);
        if (i && _arr.length === i) break;
      }
    } catch (err) {
      _d = true;
      _e = err;
    } finally {
      try {
        if (!_n && _i["return"] != null) _i["return"]();
      } finally {
        if (_d) throw _e;
      }
    }
    return _arr;
  }
  function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _non_iterable_spread2() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _object_spread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      var ownKeys2 = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys2 = ownKeys2.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys2.forEach(function(key) {
        _define_property(target, key, source[key]);
      });
    }
    return target;
  }
  function ownKeys(object2, enumerableOnly) {
    var keys = Object.keys(object2);
    if (Object.getOwnPropertySymbols) {
      var symbols = Object.getOwnPropertySymbols(object2);
      if (enumerableOnly) {
        symbols = symbols.filter(function(sym) {
          return Object.getOwnPropertyDescriptor(object2, sym).enumerable;
        });
      }
      keys.push.apply(keys, symbols);
    }
    return keys;
  }
  function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
      ownKeys(Object(source)).forEach(function(key) {
        Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
      });
    }
    return target;
  }
  function _possible_constructor_return2(self, call) {
    if (call && (_type_of2(call) === "object" || typeof call === "function")) {
      return call;
    }
    return _assert_this_initialized2(self);
  }
  function _set_prototype_of2(o, p) {
    _set_prototype_of2 = Object.setPrototypeOf || function setPrototypeOf(o2, p2) {
      o2.__proto__ = p2;
      return o2;
    };
    return _set_prototype_of2(o, p);
  }
  function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array2(arr, i) || _non_iterable_rest();
  }
  function _to_array(arr) {
    return _array_with_holes(arr) || _iterable_to_array2(arr) || _unsupported_iterable_to_array2(arr) || _non_iterable_rest();
  }
  function _to_consumable_array2(arr) {
    return _array_without_holes2(arr) || _iterable_to_array2(arr) || _unsupported_iterable_to_array2(arr) || _non_iterable_spread2();
  }
  function _type_of2(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
  }
  function _unsupported_iterable_to_array2(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array2(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array2(o, minLen);
  }
  function _wrap_native_super2(Class) {
    var _cache = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
    _wrap_native_super2 = function wrapNativeSuper(Class2) {
      if (Class2 === null || !_is_native_function2(Class2)) return Class2;
      if (typeof Class2 !== "function") {
        throw new TypeError("Super expression must either be null or a function");
      }
      if (typeof _cache !== "undefined") {
        if (_cache.has(Class2)) return _cache.get(Class2);
        _cache.set(Class2, Wrapper);
      }
      function Wrapper() {
        return _construct2(Class2, arguments, _get_prototype_of2(this).constructor);
      }
      Wrapper.prototype = Object.create(Class2.prototype, {
        constructor: {
          value: Wrapper,
          enumerable: false,
          writable: true,
          configurable: true
        }
      });
      return _set_prototype_of2(Wrapper, Class2);
    };
    return _wrap_native_super2(Class);
  }
  function _is_native_reflect_construct2() {
    try {
      var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (_) {
    }
    return (_is_native_reflect_construct2 = function() {
      return !!result;
    })();
  }
  var __defProp2 = Object.defineProperty;
  var __defNormalProp = function(obj, key, value) {
    return key in obj ? __defProp2(obj, key, {
      enumerable: true,
      configurable: true,
      writable: true,
      value
    }) : obj[key] = value;
  };
  var __publicField = function(obj, key, value) {
    return __defNormalProp(obj, (typeof key === "undefined" ? "undefined" : _type_of2(key)) !== "symbol" ? key + "" : key, value);
  };
  var MethodNotFoundError = /* @__PURE__ */ (function(Error1) {
    "use strict";
    _inherits2(MethodNotFoundError2, Error1);
    function MethodNotFoundError2(methodName) {
      _class_call_check2(this, MethodNotFoundError2);
      var _this;
      _this = _call_super2(this, MethodNotFoundError2, [
        "Method ".concat(methodName, " is not defined")
      ]);
      _this.name = "MethodNotFoundError";
      return _this;
    }
    return MethodNotFoundError2;
  })(_wrap_native_super2(Error));
  var createPromiseProxy = function() {
    return new Proxy({}, {
      get: function() {
        return function() {
          return Promise.resolve();
        };
      }
    });
  };
  var linkBridgeStore = function(emitter) {
    var initialState = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var getState = function() {
      return state;
    };
    var setState = function(newState) {
      var _newState = _object_spread({}, state, removeUndefinedKeys(newState));
      if (equals(state, _newState)) {
        return;
      }
      var prevState = state;
      state = _newState;
      emitChange(state, prevState);
    };
    emitter.on("bridgeStateChange", function(data) {
      setState(data);
    });
    var state = _object_spread({}, initialState);
    var listeners = /* @__PURE__ */ new Set();
    var emitChange = function(newState, prevState) {
      var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = void 0;
      try {
        for (var _iterator = listeners[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
          var listener = _step.value;
          listener(newState, prevState);
        }
      } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
      } finally {
        try {
          if (!_iteratorNormalCompletion && _iterator.return != null) {
            _iterator.return();
          }
        } finally {
          if (_didIteratorError) {
            throw _iteratorError;
          }
        }
      }
    };
    var subscribe = function(listener) {
      listeners.add(listener);
      return function() {
        return listeners.delete(listener);
      };
    };
    return {
      getState,
      subscribe
    };
  };
  var mockStore = function() {
    var initialState = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var state = initialState;
    var getState = function() {
      return state;
    };
    var subscribe = function() {
      return function() {
      };
    };
    return {
      getState,
      subscribe
    };
  };
  var BridgeInstance = /* @__PURE__ */ (function() {
    "use strict";
    function BridgeInstance2(_bridgeId, _options, _emitter, _bridgeMethods, _nativeInitialState) {
      _class_call_check2(this, BridgeInstance2);
      this._bridgeId = _bridgeId;
      this._options = _options;
      this._emitter = _emitter;
      this._bridgeMethods = _bridgeMethods;
      this._nativeInitialState = _nativeInitialState;
      __publicField(this, "_defaultTimeoutMs", 2e3);
      __publicField(this, "_isListenerRegistered", false);
      __publicField(this, "store", mockStore());
      __publicField(this, "loose", createPromiseProxy());
      this._hydrate(_bridgeMethods, _nativeInitialState);
    }
    _create_class(BridgeInstance2, [
      {
        key: "isReactNativeWebView",
        get: function get() {
          return Boolean(window.ReactNativeWebView);
        }
      },
      {
        key: "isWebViewBridgeAvailable",
        get: function get() {
          return this._bridgeMethods.length > 0;
        }
      },
      {
        key: "isNativeMethodAvailable",
        value: function isNativeMethodAvailable(methodName) {
          return typeof methodName === "string" && this._bridgeMethods.includes(methodName);
        }
      },
      {
        key: "addEventListener",
        value: function addEventListener(eventName, listener) {
          return this._emitter.on("postMessage/".concat(String(eventName)), listener);
        }
      },
      {
        key: "_postMessage",
        value: function _postMessage(type, body) {
          var _window_ReactNativeWebView;
          (_window_ReactNativeWebView = window.ReactNativeWebView) === null || _window_ReactNativeWebView === void 0 ? void 0 : _window_ReactNativeWebView.postMessage(JSON.stringify(body ? {
            type,
            body,
            bridgeId: this._bridgeId
          } : {
            type,
            bridgeId: this._bridgeId
          }));
        }
      },
      {
        key: "_createNativeMethod",
        value: function _createNativeMethod(methodName, throwOnError, timeoutMs, onFallback) {
          var _this = this;
          return function() {
            for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
              args[_key] = arguments[_key];
            }
            var eventId = createRandomId();
            return Promise.race([
              createResolver({
                emitter: _this._emitter,
                methodName,
                eventId,
                evaluate: function() {
                  _this._postMessage("bridge", {
                    method: methodName,
                    eventId,
                    args
                  });
                },
                onFallback: function() {
                  onFallback === null || onFallback === void 0 ? void 0 : onFallback(methodName, args);
                },
                failHandler: throwOnError && new NativeMethodError(methodName)
              }),
              timeoutMs > 0 && timeout(timeoutMs, throwOnError)
            ].filter(Boolean));
          };
        }
      },
      {
        key: "_willMethodThrowOnError",
        value: function _willMethodThrowOnError(methodName) {
          var throwOnError = this._options.throwOnError;
          return throwOnError === true || Array.isArray(throwOnError) && throwOnError.includes(methodName);
        }
      },
      {
        key: "_createLoose",
        value: function _createLoose(initialState) {
          var _this = this;
          var _this__options = this._options, tmp = _this__options.timeout, timeoutMs = tmp === void 0 ? this._defaultTimeoutMs : tmp, onFallback = _this__options.onFallback;
          return new Proxy(initialState, {
            get: function(target, methodName) {
              if (methodName in target && ![
                "isWebViewBridgeAvailable",
                "isNativeMethodAvailable"
              ].includes(methodName)) {
                return target[methodName];
              }
              return _this._createNativeMethod(methodName, _this._willMethodThrowOnError(methodName), timeoutMs, onFallback);
            }
          });
        }
      },
      {
        key: "_hydrate",
        value: function _hydrate(bridgeMethods) {
          var _this = this;
          var nativeInitialState = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var _this__options = this._options, tmp = _this__options.timeout, timeoutMs = tmp === void 0 ? this._defaultTimeoutMs : tmp, onFallback = _this__options.onFallback, _this__options_initialBridge = _this__options.initialBridge, initialBridge = _this__options_initialBridge === void 0 ? {} : _this__options_initialBridge;
          var initialMethods = Object.entries(initialBridge).filter(function(param) {
            var _param = _sliced_to_array(param, 2), _ = _param[0], bridge = _param[1];
            return typeof bridge === "function";
          });
          var initialBridgeMethodNames = initialMethods.map(function(param) {
            var _param = _sliced_to_array(param, 1), methodName = _param[0];
            return methodName;
          });
          Object.defineProperties(this, Object.fromEntries(initialMethods.map(function(param) {
            var _param = _sliced_to_array(param, 2), methodName = _param[0], value = _param[1];
            return [
              methodName,
              {
                value,
                writable: true
              }
            ];
          })));
          this._bridgeMethods = _to_consumable_array2(bridgeMethods).concat(_to_consumable_array2(initialBridgeMethodNames));
          this._nativeInitialState = nativeInitialState;
          var nativeMethods = bridgeMethods.reduce(function(acc, methodName) {
            if (!_this.isReactNativeWebView) {
              return acc;
            }
            var nativeMethod = _this._createNativeMethod(methodName, _this._willMethodThrowOnError(methodName), timeoutMs, onFallback);
            Object.defineProperty(_this, methodName, {
              value: nativeMethod,
              writable: false
            });
            return Object.assign(acc, _define_property({}, methodName, nativeMethod));
          }, initialBridge);
          this.loose = this._createLoose(nativeMethods);
          this.store = linkBridgeStore(this._emitter, _object_spread({}, nativeMethods, nativeInitialState));
          if (!this._isListenerRegistered) {
            var handleVisibilityChange = function() {
              if (document.visibilityState === "visible") {
                _this._postMessage("getBridgeState");
              }
            };
            document.addEventListener("visibilitychange", handleVisibilityChange);
            this._isListenerRegistered = true;
          }
          this._postMessage("getBridgeState");
          var _window_nativeBatchedEvents;
          var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = void 0;
          try {
            for (var _iterator = ((_window_nativeBatchedEvents = window.nativeBatchedEvents) !== null && _window_nativeBatchedEvents !== void 0 ? _window_nativeBatchedEvents : [])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var _step_value = _to_array(_step.value), eventName = _step_value[0], args = _step_value.slice(1);
              var _this__emitter;
              (_this__emitter = this._emitter).emit.apply(_this__emitter, [
                eventName
              ].concat(_to_consumable_array2(args)));
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
          window.nativeBatchedEvents = [];
          return true;
        }
      }
    ]);
    return BridgeInstance2;
  })();
  var linkBridge = function() {
    var options = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
      timeout: 2e3,
      throwOnError: false,
      debug: false
    };
    if (typeof window === "undefined") {
      var _options_initialBridge;
      var initialBridge = (_options_initialBridge = options === null || options === void 0 ? void 0 : options.initialBridge) !== null && _options_initialBridge !== void 0 ? _options_initialBridge : {};
      var initialMethods = Object.entries(initialBridge).filter(function(param) {
        var _param = _sliced_to_array(param, 2), _ = _param[0], bridge = _param[1];
        return typeof bridge === "function";
      });
      var initialBridgeMethodNames = initialMethods.map(function(param) {
        var _param = _sliced_to_array(param, 1), methodName = _param[0];
        return methodName;
      });
      return {
        addEventListener: function(_eventName, _listener) {
          return function() {
          };
        },
        loose: {},
        isWebViewBridgeAvailable: initialBridgeMethodNames.length > 0,
        isNativeMethodAvailable: function(method) {
          return initialBridgeMethodNames.includes(method);
        },
        store: mockStore(options === null || options === void 0 ? void 0 : options.initialBridge)
      };
    }
    if (options.debug && !window.ReactNativeWebView) {
      console.warn("[WebViewBridge] Not in a WebView environment");
    }
    var bridgeId = createRandomId();
    var emitter = createEvents();
    window.nativeEmitterMap = _object_spread_props(_object_spread({}, window.nativeEmitterMap || {}), _define_property({}, bridgeId, emitter));
    if (!window.nativeEmitter) {
      window.nativeEmitter = emitter;
    }
    var _window___bridgeMethods__;
    var bridgeMethods = (_window___bridgeMethods__ = window.__bridgeMethods__) !== null && _window___bridgeMethods__ !== void 0 ? _window___bridgeMethods__ : [];
    var _window___bridgeInitialState__;
    var nativeInitialState = (_window___bridgeInitialState__ = window.__bridgeInitialState__) !== null && _window___bridgeInitialState__ !== void 0 ? _window___bridgeInitialState__ : {};
    var instance2 = new BridgeInstance(bridgeId, options, emitter, bridgeMethods, nativeInitialState);
    if (bridgeMethods.length === 0) {
      var unsubscribe = emitter.on("hydrate", function(param) {
        var bridgeMethods2 = param.bridgeMethods, nativeInitialState2 = param.nativeInitialState;
        instance2._hydrate(bridgeMethods2, nativeInitialState2);
        unsubscribe();
      });
    }
    var onFallback = options.onFallback, onReady = options.onReady;
    var proxy = new Proxy(instance2, {
      get: function(target, methodName, proxy2) {
        if (methodName in target) {
          return target[methodName];
        }
        proxy2._postMessage("fallback", {
          method: methodName
        });
        if (proxy2._willMethodThrowOnError(methodName)) {
          return function() {
            for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
              args[_key] = arguments[_key];
            }
            onFallback === null || onFallback === void 0 ? void 0 : onFallback(methodName, args);
            return Promise.reject(new MethodNotFoundError(methodName));
          };
        }
        if (options.debug) {
          console.warn("[WebViewBridge] ".concat(methodName, " is not defined, using fallback."));
        }
        return function() {
          return Promise.resolve();
        };
      }
    });
    onReady === null || onReady === void 0 ? void 0 : onReady(proxy);
    return proxy;
  };

  // node_modules/@apps-in-toss/web-framework/dist/index.js
  var import_semver = __toESM(require_semver2(), 1);
  function getConstant(name) {
    return window.__appsInTossConstants[name];
  }
  var serializedErrorSchema = looseObject({
    __instanceof: literal("Error"),
    name: string(),
    message: string(),
    stack: optional(string())
  });
  function deserializeError2(serialized) {
    const parsed = safeParse(serializedErrorSchema, serialized);
    if (!parsed.success) return serialized;
    const { __instanceof: _, name, message, stack, ...props } = parsed.output;
    const error = new Error(message);
    error.name = name;
    error.stack = stack;
    Object.entries(props).forEach(([key, value]) => {
      error[key] = value;
    });
    return error;
  }
  function unwrapBridgeResponse(response) {
    const restored = deserializeError2(response);
    if (restored !== response) throw restored;
    return response;
  }
  function createLinkBridge() {
    return linkBridge({
      timeout: 0,
      throwOnError: true
    });
  }
  var instance = null;
  function getWebViewBridge() {
    instance ??= createLinkBridge();
    return instance;
  }
  function assertWebViewEnvironment() {
    if (typeof window === "undefined" || window.ReactNativeWebView == null) throw new Error("apps-in-toss \uC6F9\uBDF0 \uD658\uACBD\uC774 \uC544\uB2C8\uC5D0\uC694. \uD1A0\uC2A4 \uC571 \uC548\uC5D0\uC11C\uB9CC \uD638\uCD9C\uD560 \uC218 \uC788\uC5B4\uC694.");
  }
  var WEBVIEW_BRIDGE_EVENT_CHANNEL = "appsInTossEvent";
  var envelopeSchema = object({
    subscriptionId: string(),
    kind: picklist(["event", "error"]),
    payload: optional(unknown())
  });
  function createSubscriptionId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
  var noop = () => {
  };
  function callEventMethod(name, options) {
    if (typeof window === "undefined") return noop;
    assertWebViewEnvironment();
    const bridge = getWebViewBridge();
    const subscriptionId = createSubscriptionId();
    const removeListener = bridge.addEventListener(WEBVIEW_BRIDGE_EVENT_CHANNEL, (rawEnvelope) => {
      const parsed = safeParse(envelopeSchema, rawEnvelope);
      if (!parsed.success || parsed.output.subscriptionId !== subscriptionId) return;
      const envelope = parsed.output;
      if (envelope.kind === "event") options.onEvent?.(envelope.payload);
      else options.onError?.(deserializeError2(envelope.payload));
    });
    bridge.loose.__subscribeAppEvent({
      method: name,
      subscriptionId,
      params: options.params
    }).catch((error) => {
      options.onError?.(error);
    });
    return () => {
      removeListener();
      bridge.loose.__unsubscribeAppEvent({ subscriptionId }).catch(noop);
    };
  }
  function callAsyncMethod(name, ...args) {
    assertWebViewEnvironment();
    return getWebViewBridge().loose[name](...args).then(unwrapBridgeResponse);
  }
  var isAdMobLoaded = Object.assign((options) => callAsyncMethod("getCachedStatusAppsInTossAdmob", options), { isSupported: () => getConstant("isGetCachedStatusAppsInTossAdmobSupported") });
  var loadAdMob = Object.assign((params) => {
    let cancelled = false;
    callAsyncMethod("loadAppsInTossAdmob", params.options).then((data) => {
      if (!cancelled) params.onEvent({
        type: "loaded",
        data
      });
    }).catch((error) => {
      if (!cancelled) params.onError(error);
    });
    return () => {
      cancelled = true;
    };
  }, { isSupported: () => getConstant("isLoadAppsInTossAdmobSupported") });
  var showAdMob = Object.assign((params) => {
    return callEventMethod("showAppsInTossAdmob", {
      params: params.options,
      onEvent: params.onEvent,
      onError: params.onError
    });
  }, { isSupported: () => getConstant("isShowAppsInTossAdmobSupported") });
  var SDK_VERSION = "3.10.0";
  function getInjectedTossAds() {
    if (typeof window === "undefined") return;
    return window.__appsInToss?.ads;
  }
  function getInjectedTossAdsOrThrow() {
    const ads = getInjectedTossAds();
    if (ads == null) throw new Error("[toss-ad] Failed to find injected sdk by host.");
    return ads;
  }
  function toError(error) {
    return error instanceof Error ? error : new Error(String(error));
  }
  function initialize(options) {
    try {
      getInjectedTossAdsOrThrow().initialize({
        ...options,
        sdkVersion: SDK_VERSION
      });
    } catch (error) {
      options.callbacks?.onInitializationFailed?.(toError(error));
    }
  }
  function attach(adGroupId, target, options = {}) {
    try {
      getInjectedTossAdsOrThrow().attach(adGroupId, target, options);
    } catch (error) {
      options.callbacks?.onAdFailedToRender?.({
        slotId: "",
        adGroupId: adGroupId.trim(),
        adMetadata: {},
        error: {
          code: 0,
          message: toError(error).message
        }
      });
    }
  }
  function attachBanner(adGroupId, target, options = {}) {
    try {
      return getInjectedTossAdsOrThrow().attachBanner(adGroupId, target, options);
    } catch (error) {
      options.callbacks?.onAdFailedToRender?.({
        slotId: "",
        adGroupId: adGroupId.trim(),
        adMetadata: {},
        error: {
          code: 0,
          message: toError(error).message
        }
      });
      return { destroy() {
      } };
    }
  }
  function destroy(slotId) {
    getInjectedTossAds()?.destroy(slotId);
  }
  function destroyAll() {
    getInjectedTossAds()?.destroyAll();
  }
  function isSupported$3() {
    return getInjectedTossAds()?.initialize.isSupported() ?? false;
  }
  var TossAds = {
    initialize: Object.assign(initialize, { isSupported: isSupported$3 }),
    /**
    * @deprecated attach는 더 이상 권장되지 않습니다. attachBanner를 사용해주세요.
    */
    attach: Object.assign(attach, { isSupported: isSupported$3 }),
    attachBanner: Object.assign(attachBanner, { isSupported: isSupported$3 }),
    destroy: Object.assign(destroy, { isSupported: isSupported$3 }),
    destroyAll: Object.assign(destroyAll, { isSupported: isSupported$3 })
  };
  var loadFullScreenAd = Object.assign((params) => {
    return callEventMethod("loadFullScreenAd", {
      params: params.options,
      onEvent: params.onEvent,
      onError: params.onError
    });
  }, { isSupported: () => getConstant("isLoadFullScreenAdSupported") });
  var showFullScreenAd = Object.assign((params) => {
    return callEventMethod("showFullScreenAd", {
      params: params.options,
      onEvent: params.onEvent,
      onError: params.onError
    });
  }, { isSupported: () => getConstant("isShowFullScreenAdSupported") });
  var PermissionError = class extends Error {
    constructor({ methodName, message }) {
      super();
      this.name = `${methodName} permission error`;
      this.message = message;
    }
  };
  var GetClipboardTextPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "getClipboardText",
        message: "\uD074\uB9BD\uBCF4\uB4DC \uC77D\uAE30 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  function withPermission(fn, permission, errorClass) {
    const wrapped = async (...args) => {
      if (await callAsyncMethod("requestPermission", permission) === "denied") throw new errorClass();
      return fn(...args);
    };
    return Object.assign(wrapped, {
      getPermission: () => callAsyncMethod("getPermission", permission),
      openPermissionDialog: () => callAsyncMethod("openPermissionDialog", permission)
    });
  }
  var getClipboardText = withPermission(() => callAsyncMethod("getClipboardText"), {
    name: "clipboard",
    access: "read"
  }, GetClipboardTextPermissionError);
  var SetClipboardTextPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "setClipboardText",
        message: "\uD074\uB9BD\uBCF4\uB4DC \uC4F0\uAE30 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  var setClipboardText = withPermission((text) => callAsyncMethod("setClipboardText", { text }), {
    name: "clipboard",
    access: "write"
  }, SetClipboardTextPermissionError);
  function isMinVersionSupported(minVersions) {
    if (getConstant("operationalEnvironment") === "sandbox") return true;
    const currentVersion = getConstant("tossAppVersion");
    const minVersion = getConstant("platformOS") === "ios" ? minVersions.ios : minVersions.android;
    if (minVersion === void 0) return false;
    if (minVersion === "always") return true;
    if (minVersion === "never") return false;
    return (0, import_semver.gte)((0, import_semver.coerce)(currentVersion) ?? currentVersion, minVersion);
  }
  var UNSUPPORTED_APP_VERSION = "UNSUPPORTED_APP_VERSION";
  var UNSUPPORTED_OS_VERSION = "UNSUPPORTED_OS_VERSION";
  function formatUnsupportedAppVersionMessage({ android, ios }) {
    if (android == null && ios == null) return "\uD604\uC7AC \uD1A0\uC2A4\uC571 \uBC84\uC804\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uB294 \uAE30\uB2A5\uC774\uC5D0\uC694. \uD1A0\uC2A4\uC571\uC744 \uCD5C\uC2E0 \uBC84\uC804\uC73C\uB85C \uC5C5\uB370\uC774\uD2B8\uD574 \uC8FC\uC138\uC694.";
    if (android != null && ios != null) return android === ios ? `\uD1A0\uC2A4\uC571 ${android} \uC774\uC0C1\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.` : `\uD1A0\uC2A4\uC571 Android ${android}, iOS ${ios} \uC774\uC0C1\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.`;
    return `${android != null ? "Android" : "iOS"} \uD1A0\uC2A4\uC571 ${android ?? ios} \uC774\uC0C1\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.`;
  }
  function createUnsupportedAppVersionError(minVersion) {
    const error = new Error(formatUnsupportedAppVersionMessage(minVersion));
    error.name = UNSUPPORTED_APP_VERSION;
    error.code = UNSUPPORTED_APP_VERSION;
    return error;
  }
  function formatUnsupportedOSVersionMessage({ android, ios }) {
    if (android == null && ios == null) return "\uD604\uC7AC \uAE30\uAE30\uC758 OS \uBC84\uC804\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uB294 \uAE30\uB2A5\uC774\uC5D0\uC694. OS\uB97C \uCD5C\uC2E0 \uBC84\uC804\uC73C\uB85C \uC5C5\uB370\uC774\uD2B8\uD574 \uC8FC\uC138\uC694.";
    if (android != null && ios != null) return `Android ${android}, iOS ${ios} \uC774\uC0C1\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694. \uAE30\uAE30\uC758 OS\uB97C \uC5C5\uB370\uC774\uD2B8\uD574 \uC8FC\uC138\uC694.`;
    return `${android != null ? "Android" : "iOS"} ${android ?? ios} \uC774\uC0C1\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.`;
  }
  function createUnsupportedOSVersionError(minOSVersion) {
    const error = new Error(formatUnsupportedOSVersionMessage(minOSVersion));
    error.name = UNSUPPORTED_OS_VERSION;
    error.code = UNSUPPORTED_OS_VERSION;
    return error;
  }
  function isTossAppVersionSupported(minVersion) {
    return isMinVersionSupported(minVersion);
  }
  function assertSupported(fn, isSupported2) {
    const { MIN_OS_VERSION, MIN_TOSS_APP_VERSION } = fn;
    if (MIN_OS_VERSION == null) {
      if (!isSupported2()) throw createUnsupportedAppVersionError(MIN_TOSS_APP_VERSION ?? {});
      return;
    }
    if (MIN_OS_VERSION[getConstant("platformOS")] == null) throw createUnsupportedOSVersionError(MIN_OS_VERSION);
    if (MIN_TOSS_APP_VERSION != null && !isTossAppVersionSupported(MIN_TOSS_APP_VERSION)) throw createUnsupportedAppVersionError(MIN_TOSS_APP_VERSION);
    if (!isSupported2()) throw createUnsupportedOSVersionError(MIN_OS_VERSION);
  }
  function withUnsupportedThrow(fn, flag) {
    const isSupported2 = flag != null ? () => getConstant(flag) : () => fn.isSupported?.() !== false;
    return Object.assign(((...args) => {
      assertSupported(fn, isSupported2);
      return fn(...args);
    }), fn, { isSupported: isSupported2 });
  }
  var fetchAlbumItems = Object.assign((options) => callAsyncMethod("fetchAlbumItems", options ?? {}), { isSupported: () => getConstant("isFetchAlbumItemsSupported") });
  var FetchContactsPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "fetchContacts",
        message: "\uC5F0\uB77D\uCC98 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  var fetchContacts = withPermission((options) => callAsyncMethod("fetchContacts", options), {
    name: "contacts",
    access: "read"
  }, FetchContactsPermissionError);
  var GetCurrentLocationPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "getCurrentLocation",
        message: "\uC704\uCE58 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  var getCurrentLocation = withPermission((options) => callAsyncMethod("getCurrentLocation", options), {
    name: "geolocation",
    access: "access"
  }, GetCurrentLocationPermissionError);
  var FetchAlbumPhotosPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "fetchAlbumPhotos",
        message: "\uC0AC\uC9C4\uCCA9 \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  var fetchAlbumPhotos = withPermission((options) => callAsyncMethod("fetchAlbumPhotos", options ?? {}), {
    name: "photos",
    access: "read"
  }, FetchAlbumPhotosPermissionError);
  function getLocale() {
    return getConstant("locale");
  }
  var OpenCameraPermissionError = class extends PermissionError {
    constructor() {
      super({
        methodName: "openCamera",
        message: "\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uAC70\uBD80\uB418\uC5C8\uC5B4\uC694."
      });
    }
  };
  var openCamera = withPermission((options) => callAsyncMethod("openCamera", options ?? {}), {
    name: "camera",
    access: "access"
  }, OpenCameraPermissionError);
  var openURL = (url) => callAsyncMethod("openURL", { url });
  function getPlatformOS() {
    return getConstant("platformOS");
  }
  var StartUpdateLocationPermissionError = GetCurrentLocationPermissionError;
  var startUpdateLocation = Object.assign((eventParams) => {
    let unsubscribe = null;
    let cancelled = false;
    callAsyncMethod("requestPermission", {
      name: "geolocation",
      access: "access"
    }).then((status) => {
      if (cancelled) return;
      if (status === "denied") {
        eventParams.onError(new StartUpdateLocationPermissionError());
        return;
      }
      unsubscribe = callEventMethod("startUpdateLocation", {
        params: eventParams.options,
        onEvent: eventParams.onEvent,
        onError: (error) => {
          const locationError = new StartUpdateLocationPermissionError();
          if (error instanceof Error && error.name === locationError.name) return eventParams.onError(locationError);
          return eventParams.onError(error);
        }
      });
    }).catch((error) => {
      eventParams.onError(error);
    });
    return () => {
      cancelled = true;
      unsubscribe?.();
      unsubscribe = null;
    };
  }, {
    getPermission: () => callAsyncMethod("getPermission", {
      name: "geolocation",
      access: "access"
    }),
    openPermissionDialog: () => callAsyncMethod("openPermissionDialog", {
      name: "geolocation",
      access: "access"
    })
  });
  var generateHapticFeedback = (options) => callAsyncMethod("generateHapticFeedback", options);
  var Device = {
    /**
    * 사용자 로케일 정보예요. 값을 못 가져오면 기본값은 `ko-KR`이에요.
    */
    get locale() {
      return getLocale();
    },
    /**
    * 현재 플랫폼(`ios`/`android`) 정보예요.
    */
    get os() {
      return getPlatformOS();
    },
    /**
    * 앨범에서 사진 목록을 불러와요.
    * 기본값은 `maxCount=10`, `maxWidth=1024`, `base64=false`예요. 권한이 없으면 `FetchAlbumPhotosPermissionError`가 발생해요.
    */
    getPhotos: fetchAlbumPhotos,
    /**
    * 연락처 목록을 페이지 단위로 가져와요. `offset`은 첫 호출에 `0`, 이후 `nextOffset`을 사용해요.
    * 권한이 없으면 `FetchContactsPermissionError`가 발생해요.
    */
    getContacts: fetchContacts,
    /**
    * 디바이스의 현재 위치를 한 번 조회해요. 지속 감지가 필요하면 `subscribeLocation`을 사용하세요.
    * 권한이 없으면 `GetCurrentLocationPermissionError`가 발생해요.
    */
    getLocation: getCurrentLocation,
    /**
    * 카메라를 실행해 촬영한 이미지를 `{ id, dataUri }`로 반환해요.
    * 기본값은 `base64=false`, `maxWidth=1024`예요. 권한이 없으면 `OpenCameraPermissionError`가 발생해요.
    */
    openCamera,
    /**
    * 앨범에서 사진·동영상을 선택해 가져와요. 취소하면 빈 배열을 반환하고, `types`를 안 넘기면 사진만 선택돼요.
    * @since Toss - Android 5.261.0, iOS 5.261.0
    */
    getAlbumItems: withUnsupportedThrow(fetchAlbumItems, "isFetchAlbumItemsSupported"),
    /**
    * 디바이스에 햅틱 진동을 일으켜요. `type`이 필수예요.
    */
    triggerHaptic: generateHapticFeedback,
    /**
    * 위치 변경을 계속 감지하고 콜백을 실행해요. 반환되는 cleanup 함수로 구독을 해제해야 해요.
    * `timeInterval`은 시스템 영향으로 지정값보다 길어질 수 있어요.
    * 권한이 없으면 `StartUpdateLocationPermissionError`가 발생해요.
    */
    subscribeLocation: startUpdateLocation,
    /**
    * 지정한 URL을 기기의 기본 브라우저나 관련 앱에서 열어요.
    */
    openURL
  };
  var env = {
    /**
    * 현재 배포 ID를 가져와요. 개발 환경에서는 `'local'`이에요.
    *
    * @deprecated 이 함수는 더 이상 사용되지 않아요. `Environment.deploymentId`를 사용해주세요.
    */
    getDeploymentId: () => getConstant("deploymentId")
  };
  function getDeviceId() {
    return getConstant("deviceId");
  }
  function getOperationalEnvironment() {
    return getConstant("operationalEnvironment");
  }
  var getNetworkStatus = () => {
    return callAsyncMethod("getNetworkStatus");
  };
  var getServerTime = Object.assign(async () => {
    return (await callAsyncMethod("getServerTime")).serverTime;
  }, {
    MIN_TOSS_APP_VERSION: {
      android: "5.245.0",
      ios: "5.245.0"
    },
    isSupported: () => getConstant("isGetServerTimeSupported")
  });
  function getGroupId() {
    return getConstant("groupId");
  }
  function getSchemeUri() {
    return getConstant("schemeUri");
  }
  function getTossAppVersion() {
    return getConstant("tossAppVersion");
  }
  var Environment = {
    /**
    * 기기 고유 식별자예요.
    */
    get deviceId() {
      return getDeviceId();
    },
    /**
    * 앱인토스 그룹 ID예요.
    */
    get groupId() {
      return getGroupId();
    },
    /**
    * 운영 환경(`toss`/`sandbox`) 정보예요.
    */
    get environment() {
      return getOperationalEnvironment();
    },
    /**
    * 토스 앱 버전 정보예요.
    */
    get tossAppVersion() {
      return getTossAppVersion();
    },
    /**
    * 현재 배포 ID예요. 개발 환경에서는 `'local'`이에요.
    */
    get deploymentId() {
      return env.getDeploymentId();
    },
    /**
    * 앱에 처음 진입할 때 사용한 스킴 URL이에요. 이후 페이지 이동은 반영되지 않아요.
    */
    get initialURL() {
      return getSchemeUri();
    },
    /**
    * 디바이스의 현재 네트워크 연결 상태를 가져와요.
    * `OFFLINE` | `WIFI` | `2G`–`5G` | `WWAN`(iOS) | `UNKNOWN`(Android) 중 하나예요.
    */
    getNetworkStatus,
    /**
    * 토스 앱 서버의 현재 시간을 Unix timestamp(ms)로 가져와요. 디바이스 시계가 아니에요.
    * @since Toss - Android 5.245.0, iOS 5.245.0
    */
    getServerTime: withUnsupportedThrow(getServerTime, "isGetServerTimeSupported")
  };
  var openPDFViewer = Object.assign((params) => callAsyncMethod("openPDFViewer", params), {
    MIN_TOSS_APP_VERSION: {
      android: "5.261.0",
      ios: "5.261.0"
    },
    isSupported: () => getConstant("isOpenPDFViewerSupported")
  });
  var MIN_TOSS_APP_VERSION$16 = {
    android: "5.218.0",
    ios: "5.216.0"
  };
  var saveBase64Data = Object.assign(async (params) => {
    if (!saveBase64Data.isSupported()) {
      console.warn("saveBase64Data is not supported in this app version");
      return;
    }
    await callAsyncMethod("saveBase64Data", params);
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$16,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$16)
  });
  var File2 = {
    /**
    * Base64로 인코딩된 데이터를 지정한 파일 이름과 MIME 타입으로 기기에 저장해요.
    * `fileName`에는 확장자를 포함해야 해요.
    * @since Toss - Android 5.218.0, iOS 5.216.0
    */
    saveBase64: withUnsupportedThrow(saveBase64Data),
    /**
    * Base64로 인코딩된 PDF 데이터를 네이티브 PDF 뷰어로 열어요. 뷰어를 닫으면 `'CLOSE'`를 반환해요.
    * @since Toss - Android 5.261.0, iOS 5.261.0
    */
    openPDFViewer: withUnsupportedThrow(openPDFViewer, "isOpenPDFViewerSupported")
  };
  var MIN_TOSS_APP_VERSION$15 = {
    android: "5.221.0",
    ios: "5.221.0"
  };
  var getGameCenterGameProfile = Object.assign(async () => {
    if (!getGameCenterGameProfile.isSupported()) return;
    return callAsyncMethod("getGameCenterGameProfile");
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$15,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$15)
  });
  var MIN_TOSS_APP_VERSION$14 = {
    android: "5.221.0",
    ios: "5.221.0"
  };
  var openGameCenterLeaderboard = Object.assign(async () => {
    if (!openGameCenterLeaderboard.isSupported()) return;
    return callAsyncMethod("openGameCenterLeaderboard");
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$14,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$14)
  });
  var MIN_TOSS_APP_VERSION$13 = {
    android: "5.221.0",
    ios: "5.221.0"
  };
  var submitGameCenterLeaderBoardScore = Object.assign(async (params) => {
    if (!submitGameCenterLeaderBoardScore.isSupported()) return;
    return callAsyncMethod("submitGameCenterLeaderBoardScore", params);
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$13,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$13)
  });
  var subscribeInfoOverlayHidden = (eventParams) => callEventMethod("gameInfoOverlayHidden", {
    onEvent: eventParams.onEvent,
    onError: eventParams.onError
  });
  var Game = {
    /**
    * 게임센터 리더보드 웹뷰를 열어요.
    * @since Toss - Android 5.221.0, iOS 5.221.0
    */
    openLeaderboard: withUnsupportedThrow(openGameCenterLeaderboard),
    /**
    * 사용자의 게임 점수를 토스게임센터 리더보드에 제출해요.
    * `score`는 실수형 숫자의 문자열이어야 해요. 예: `"123.45"`
    * @since Toss - Android 5.221.0, iOS 5.221.0
    */
    setLeaderboardScore: withUnsupportedThrow(submitGameCenterLeaderBoardScore),
    /**
    * 토스게임센터 프로필 정보를 가져와요.
    * 프로필이 없으면 `statusCode: 'PROFILE_NOT_FOUND'`를 반환해요.
    * @since Toss - Android 5.221.0, iOS 5.221.0
    */
    getUserProfile: withUnsupportedThrow(getGameCenterGameProfile),
    /**
    * 게임 정보 오버레이가 완전히 사라진 시점을 구독해요.
    * 반환되는 구독 해제 함수는 더 이상 이벤트가 필요하지 않을 때 호출하세요.
    */
    subscribeInfoOverlayHidden
  };
  var IAP_MIN_VERSION = {
    android: "5.219.0",
    ios: "5.219.0"
  };
  var IAP_PENDING_ORDERS_MIN_VERSION = {
    android: "5.234.0",
    ios: "5.231.0"
  };
  var IAP_COMPLETED_OR_REFUNDED_ORDERS_MIN_VERSION = {
    android: "5.231.0",
    ios: "5.231.0"
  };
  var IAP_COMPLETE_PRODUCT_GRANT_MIN_VERSION = {
    android: "5.233.0",
    ios: "5.233.0"
  };
  var IAP_SUBSCRIPTION_INFO_MIN_VERSION = {
    android: "5.253.0",
    ios: "5.250.0"
  };
  var IAP_SUBSCRIPTION_PURCHASE_MIN_VERSION = {
    android: "5.248.0",
    ios: "5.249.0"
  };
  var completeProductGrant = Object.assign((args) => callAsyncMethod("completeProductGrant", args.params), {
    MIN_TOSS_APP_VERSION: IAP_COMPLETE_PRODUCT_GRANT_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_COMPLETE_PRODUCT_GRANT_MIN_VERSION)
  });
  var createOneTimePurchaseOrder = Object.assign((params) => {
    const noop2 = () => {
    };
    if (!isMinVersionSupported(IAP_MIN_VERSION)) return noop2;
    const { options, onEvent, onError } = params;
    const sku = options.sku ?? options.productId;
    if (!getConstant("isRequestOneTimePurchaseSupported")) {
      callAsyncMethod("iapCreateOneTimePurchaseOrder", { productId: sku }).then((response) => {
        Promise.resolve(options.processProductGrant({ orderId: response.orderId })).then(() => {
          onEvent({
            type: "success",
            data: response
          });
        }).catch((error) => {
          onError(error);
        });
      }).catch((error) => {
        onError(error);
      });
      return noop2;
    }
    let errorReported = false;
    const handleError = (error) => {
      if (errorReported) return;
      errorReported = true;
      onError(error);
    };
    return callEventMethod("requestOneTimePurchase", {
      params: { sku },
      onEvent: async (event) => {
        if (event.type === "purchased") {
          let isProductGranted;
          try {
            isProductGranted = await options.processProductGrant({ orderId: event.data.orderId });
          } catch (error) {
            const reportFailure = callAsyncMethod("processProductGrant", {
              orderId: event.data.orderId,
              isProductGranted: false
            }).catch(handleError);
            handleError(error);
            await reportFailure;
            return;
          }
          await callAsyncMethod("processProductGrant", {
            orderId: event.data.orderId,
            isProductGranted
          }).catch(handleError);
        } else if (!errorReported) onEvent(event);
      },
      onError: handleError
    });
  }, {
    MIN_TOSS_APP_VERSION: IAP_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_MIN_VERSION)
  });
  var createSubscriptionPurchaseOrder = Object.assign((params) => {
    const noop2 = () => {
    };
    if (!isMinVersionSupported(IAP_SUBSCRIPTION_PURCHASE_MIN_VERSION)) return noop2;
    const { options, onEvent, onError } = params;
    let errorReported = false;
    const handleError = (error) => {
      if (errorReported) return;
      errorReported = true;
      onError(error);
    };
    const { sku, offerId, processProductGrant: handleProcessProductGrant } = options;
    return callEventMethod("requestSubscriptionPurchase", {
      params: {
        sku,
        offerId: offerId ?? null
      },
      onEvent: async (event) => {
        if (event.type === "purchased") {
          let isProductGranted;
          try {
            isProductGranted = await handleProcessProductGrant({
              orderId: event.data.orderId,
              subscriptionId: event.data.subscriptionId
            });
          } catch (error) {
            const reportFailure = callAsyncMethod("processProductGrant", {
              orderId: event.data.orderId,
              isProductGranted: false
            }).catch(handleError);
            handleError(error);
            await reportFailure;
            return;
          }
          await callAsyncMethod("processProductGrant", {
            orderId: event.data.orderId,
            isProductGranted
          }).catch(handleError);
        } else if (!errorReported) onEvent(event);
      },
      onError: handleError
    });
  }, {
    MIN_TOSS_APP_VERSION: IAP_SUBSCRIPTION_PURCHASE_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_SUBSCRIPTION_PURCHASE_MIN_VERSION)
  });
  var getCompletedOrRefundedOrders = Object.assign((params = {}) => callAsyncMethod("getCompletedOrRefundedOrders", params), {
    MIN_TOSS_APP_VERSION: IAP_COMPLETED_OR_REFUNDED_ORDERS_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_COMPLETED_OR_REFUNDED_ORDERS_MIN_VERSION)
  });
  var getPendingOrders = Object.assign(() => callAsyncMethod("getPendingOrders"), {
    MIN_TOSS_APP_VERSION: IAP_PENDING_ORDERS_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_PENDING_ORDERS_MIN_VERSION)
  });
  var getProductItemList = Object.assign(() => callAsyncMethod("iapGetProductItemList"), {
    MIN_TOSS_APP_VERSION: IAP_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_MIN_VERSION)
  });
  var getSubscriptionInfo = Object.assign((args) => callAsyncMethod("getSubscriptionInfo", args), {
    MIN_TOSS_APP_VERSION: IAP_SUBSCRIPTION_INFO_MIN_VERSION,
    isSupported: () => isMinVersionSupported(IAP_SUBSCRIPTION_INFO_MIN_VERSION)
  });
  var IAP = {
    /**
    * 단건 인앱결제 주문서 페이지로 이동해요.
    * 반환되는 cleanup 함수는 결제 흐름이 끝나면 반드시 호출해야 해요.
    * 상품 식별자는 `sku`를 사용하세요. (`productId`는 deprecated)
    * @since Toss - Android 5.219.0, iOS 5.219.0
    */
    createOneTimePurchaseOrder: withUnsupportedThrow(createOneTimePurchaseOrder),
    /**
    * 구독 인앱결제 주문서 페이지로 이동해요.
    * 반환되는 cleanup 함수는 결제 흐름이 끝나면 반드시 호출해야 해요.
    * @since Toss - Android 5.248.0, iOS 5.249.0
    */
    createSubscriptionPurchaseOrder: withUnsupportedThrow(createSubscriptionPurchaseOrder),
    /**
    * 구매 가능한 상품 목록을 가져와요.
    * @since Toss - Android 5.219.0, iOS 5.219.0
    */
    getProductItemList: withUnsupportedThrow(getProductItemList),
    /**
    * 결제는 완료됐지만 상품이 아직 지급되지 않은 주문 목록을 가져와요.
    * @since Toss - Android 5.234.0, iOS 5.231.0
    */
    getPendingOrders: withUnsupportedThrow(getPendingOrders),
    /**
    * 완료·환불된 주문 목록을 가져와요. `hasNext` / `nextKey`로 페이지네이션해요.
    * @since Toss - Android 5.231.0, iOS 5.231.0
    */
    getCompletedOrRefundedOrders: withUnsupportedThrow(getCompletedOrRefundedOrders),
    /**
    * 상품 지급 완료를 앱에 알려요. `{ params: { orderId } }` 형태이며, 지급 완료 여부(boolean)를 반환해요.
    * @since Toss - Android 5.233.0, iOS 5.233.0
    */
    completeProductGrant: withUnsupportedThrow(completeProductGrant),
    /**
    * 구독 주문의 현재 상태 정보를 가져와요. `{ params: { orderId } }` 형태예요.
    * @since Toss - Android 5.253.0, iOS 5.250.0
    */
    getSubscriptionInfo: withUnsupportedThrow(getSubscriptionInfo)
  };
  function addAccessoryButton(options) {
    return callAsyncMethod("addAccessoryButton", {
      id: "navigation-bar-accessory-button",
      accessibilityLabel: options.accessibilityLabel,
      icon: options.icon
    });
  }
  function removeAccessoryButton() {
    return callAsyncMethod("removeAccessoryButton");
  }
  var setOptions = (options) => callAsyncMethod("setNavigationBarOptions", options);
  var subscribeAccessoryButton = (eventParams) => callEventMethod("navigationAccessoryEvent", {
    onEvent: () => eventParams.onEvent(),
    onError: eventParams.onError ?? (() => {
    })
  });
  var NavigationBar = {
    /**
    * 네비게이션 바에 액세서리 버튼을 추가해요.
    * `NavigationBar.subscribeAccessoryButton`으로 클릭 이벤트를 구독해요.
    */
    addAccessoryButton,
    /**
    * `NavigationBar.addAccessoryButton`으로 추가한 액세서리 버튼을 제거해요.
    */
    removeAccessoryButton,
    /**
    * 액세서리 버튼 클릭을 구독해요.
    * 반환되는 함수를 호출하면 구독을 해제해요.
    */
    subscribeAccessoryButton,
    /**
    * 네비게이션 바 버튼·타이틀·투명·배경색·테마를 바꿔요.
    * 넘긴 필드만 반영하고, 생략한 필드는 직전에 적용된 값을 유지해요.
    */
    setOptions
  };
  var MIN_TOSS_APP_VERSION$12 = {
    android: "5.255.0",
    ios: "5.255.0"
  };
  var requestNotificationAgreement = Object.assign((params) => {
    return callEventMethod("requestNotificationAgreement", {
      params: params.options,
      onEvent: (event) => params.onEvent(event),
      onError: (error) => {
        params.onError(error);
      }
    });
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$12,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$12)
  });
  var Notification = {
    /**
    * 알림 동의 화면을 요청하고, 동의 결과를 콜백으로 전달해요.
    * `templateCode`는 콘솔 스마트발송 템플릿 코드예요. 반환되는 cleanup 함수로 콜백을 해제해야 해요.
    * @since Toss - Android 5.255.0, iOS 5.255.0
    */
    requestAgreement: withUnsupportedThrow(requestNotificationAgreement)
  };
  var MIN_TOSS_APP_VERSION$11 = {
    android: "5.232.0",
    ios: "5.232.0"
  };
  function isSupported$2() {
    return isMinVersionSupported(MIN_TOSS_APP_VERSION$11);
  }
  function isGrantPromotionRewardError(error) {
    return typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" && "message" in error && typeof error.message === "string";
  }
  var grantPromotionReward = Object.assign(async (params) => {
    if (!isSupported$2()) return;
    try {
      const response = await callAsyncMethod("grantPromotionReward", params);
      if (response.key) return response;
      return "ERROR";
    } catch (error) {
      if (isGrantPromotionRewardError(error)) return {
        errorCode: error.code,
        message: error.message
      };
      return "ERROR";
    }
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$11,
    isSupported: isSupported$2
  });
  var MIN_TOSS_APP_VERSION$10 = {
    android: "5.223.0",
    ios: "5.223.0"
  };
  function isSupported$1() {
    return isMinVersionSupported(MIN_TOSS_APP_VERSION$10);
  }
  var contactsViral = Object.assign((params) => {
    if (!isSupported$1()) return () => {
    };
    return callEventMethod("contactsViral", {
      params: params.options,
      onEvent: params.onEvent,
      onError: (error) => params.onError(error)
    });
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$10,
    isSupported: isSupported$1
  });
  function createGrantRewardError(code, message) {
    const error = new Error(message);
    error.name = code;
    error.code = code;
    return error;
  }
  var Promotion = {
    /**
    * 프로모션 코드를 사용해 유저에게 리워드를 지급해요. 성공 시 `{ key }`를 반환해요.
    * 지급 실패면 실패 코드(`error.code`)를 담은 에러를, 알 수 없는 오류면 `UNKNOWN_ERROR`를 throw해요.
    * @since Toss - Android 5.232.0, iOS 5.232.0
    */
    grantReward: withUnsupportedThrow(Object.assign(async (params) => {
      const result = await grantPromotionReward({ params });
      if (result === "ERROR" || result === void 0) throw createGrantRewardError("UNKNOWN_ERROR", "\uB9AC\uC6CC\uB4DC \uC9C0\uAE09 \uC911 \uC54C \uC218 \uC5C6\uB294 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC5B4\uC694.");
      if ("errorCode" in result) throw createGrantRewardError(result.errorCode, result.message);
      return result;
    }, {
      isSupported: grantPromotionReward.isSupported,
      MIN_TOSS_APP_VERSION: grantPromotionReward.MIN_TOSS_APP_VERSION
    })),
    /**
    * 친구에게 공유하고 리워드를 받을 수 있는 기능을 제공해요.
    * `options.moduleId`는 콘솔 공유 리워드 UUID예요. 반환되는 cleanup 함수로 구독을 해제해야 해요.
    * @deprecated 이 API는 더 이상 사용을 권장하지 않아요.
    * @since Toss - Android 5.223.0, iOS 5.223.0
    */
    openContactsInvite: withUnsupportedThrow(contactsViral)
  };
  var requestReview = Object.assign(() => callAsyncMethod("requestMiniAppReview"), {
    MIN_TOSS_APP_VERSION: {
      android: "5.253.0",
      ios: "5.253.0"
    },
    isSupported: () => getConstant("isRequestReviewSupported")
  });
  var Review = {
    /**
    * 유저에게 미니앱 리뷰를 요청해요.
    * @since Toss - Android 5.253.0, iOS 5.253.0
    */
    request: withUnsupportedThrow(requestReview, "isRequestReviewSupported")
  };
  var subscribeSafeAreaInsets = (args) => callEventMethod("safeAreaInsetsChange", {
    onEvent: args.onEvent,
    onError: () => {
    }
  });
  var SafeArea = {
    /**
    * 현재 Safe Area insets(top/bottom/left/right)를 동기로 반환해요.
    */
    get: () => getConstant("safeAreaInsets"),
    /**
    * Safe Area insets 변경을 구독해요. insets가 바뀔 때만 이벤트가 발생해요.
    * 반환되는 구독 해제 함수는 언마운트 시 호출하세요.
    */
    subscribe: subscribeSafeAreaInsets
  };
  var closeView = () => callAsyncMethod("closeView");
  var setScreenAwakeMode = (options) => callAsyncMethod("setScreenAwakeMode", options);
  var setIosSwipeGestureEnabled = (options) => callAsyncMethod("setIosSwipeGestureEnabled", options);
  var MIN_TOSS_APP_VERSION$8 = {
    android: "5.215.0",
    ios: "5.215.0"
  };
  var setDeviceOrientation = Object.assign(async (options) => {
    if (!setDeviceOrientation.isSupported()) return;
    return callAsyncMethod("setDeviceOrientation", options);
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$8,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$8)
  });
  var setSecureScreen = (options) => callAsyncMethod("setSecureScreen", options);
  var Screen = {
    /**
    * 현재 화면을 닫아요.
    */
    close: closeView,
    /**
    * 화면이 항상 켜져 있도록 설정하거나 해제해요. 앱 전체에 영향을 주므로 화면을 벗어날 때 이전 상태로 복구하세요.
    * 앱을 벗어나면 항상 켜짐 모드가 풀릴 수 있어요.
    */
    setAwakeMode: setScreenAwakeMode,
    /**
    * 화면 캡쳐를 차단하거나 허용해요. `{ enabled: true }`면 차단, `false`면 허용이에요.
    */
    setSecure: setSecureScreen,
    /**
    * iOS에서 화면을 스와이프해 뒤로가기하는 기능을 켜거나 꺼요. 옵션 키는 `isEnabled`예요.
    */
    setIosSwipeBack: setIosSwipeGestureEnabled,
    /**
    * 기기 화면 방향을 `'portrait'` 또는 `'landscape'`로 설정해요. 앱 전체에 영향을 주므로 화면을 벗어날 때 복구하세요.
    * @since Toss - Android 5.215.0, iOS 5.215.0
    */
    setOrientation: withUnsupportedThrow(setDeviceOrientation)
  };
  var V2_MIN_VERSION = {
    android: "5.240.0",
    ios: "5.239.0"
  };
  async function getTossShareLink(path, ogImageUrl) {
    if (!isMinVersionSupported(V2_MIN_VERSION)) return await getTossShareLinkV1(path);
    const { shareLink } = await callAsyncMethod("getTossShareLink", {
      url: path,
      ogImageUrl
    });
    return shareLink;
  }
  async function getTossShareLinkV1(path) {
    const { shareLink } = await callAsyncMethod("getTossShareLink", {});
    const shareUrl = new URL(shareLink);
    shareUrl.searchParams.set("deep_link_value", path);
    shareUrl.searchParams.set("af_dp", path);
    return shareUrl.toString();
  }
  var share = (message) => callAsyncMethod("share", message);
  var Share = {
    /**
    * 지정한 경로를 토스 앱에서 열 수 있는 공유 링크를 만들어요.
    * `path`는 `intoss://`로 시작하는 딥링크여야 해요. `ogImageUrl`은 토스앱 Android `5.240.0`, iOS `5.239.0` 이상에서만 동작해요.
    */
    createLink: ({ path, ogImageUrl }) => getTossShareLink(path, ogImageUrl),
    /**
    * 네이티브 공유 시트를 열어 메시지를 공유해요.
    */
    sendMessage: share
  };
  var clearItems = () => callAsyncMethod("clearStorage");
  var getItem = (key) => callAsyncMethod("getStorageItem", { key });
  var getItems = Object.assign((keys) => callAsyncMethod("getStorageItems", { keys }), { MIN_TOSS_APP_VERSION: {
    android: "5.270.0",
    ios: "5.270.0"
  } });
  var removeItem = (key) => callAsyncMethod("removeStorageItem", { key });
  var setItem = (key, value) => callAsyncMethod("setStorageItem", {
    key,
    value
  });
  var setItems = Object.assign((items) => callAsyncMethod("setStorageItems", { items }), { MIN_TOSS_APP_VERSION: {
    android: "5.270.0",
    ios: "5.270.0"
  } });
  var Storage = {
    /**
    * 로컬 저장소에서 문자열 값을 가져와요. 값이 없으면 `null`을 반환해요.
    */
    getItem,
    /**
    * 로컬 저장소에서 여러 문자열 값을 한 번에 가져와요. 저장되지 않은 키의 값은 `null`이에요.
    * @since Toss - Android 5.270.0, iOS 5.270.0
    */
    getItems: withUnsupportedThrow(getItems, "isGetStorageItemsSupported"),
    /**
    * 로컬 저장소에 문자열 값을 저장해요. 앱이 종료되어도 유지돼요.
    */
    setItem,
    /**
    * 로컬 저장소에 여러 문자열 값을 한 번에 저장해요.
    * @since Toss - Android 5.270.0, iOS 5.270.0
    */
    setItems: withUnsupportedThrow(setItems, "isSetStorageItemsSupported"),
    /**
    * 특정 키의 값을 삭제해요.
    */
    removeItem,
    /**
    * 로컬 저장소의 모든 값을 삭제해요.
    */
    clearItems
  };
  var MIN_TOSS_APP_VERSION$5 = {
    android: "5.237.0",
    ios: "5.237.0"
  };
  var getIsTossLoginIntegratedService = Object.assign(async () => {
    if (!getIsTossLoginIntegratedService.isSupported()) return;
    return callAsyncMethod("getIsTossLoginIntegratedService");
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$5,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$5)
  });
  var appLogin = () => callAsyncMethod("appLogin");
  var MIN_TOSS_APP_VERSION$4 = {
    android: "5.233.0",
    ios: "5.233.0"
  };
  var appsInTossSignTossCert = Object.assign(async (params) => {
    if (!appsInTossSignTossCert.isSupported()) {
      console.warn("appsInTossSignTossCert is not supported in this app version");
      return;
    }
    await callAsyncMethod("appsInTossSignTossCert", params);
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$4,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$4)
  });
  var TossAuth = {
    /**
    * 토스 인증으로 로그인해요. 로그인이 완료되면 다시 토스 앱으로 이동해요.
    * 반환된 `authorizationCode`와 `referrer`는 서버로 전달해야 해요.
    */
    login: appLogin,
    /**
    * 유저가 토스 로그인을 연동했는지 여부를 확인해요.
    * 토스 로그인을 쓰지 않는 미니앱에서 호출하면 설정 오류로 throw될 수 있어요.
    * @since Toss - Android 5.237.0, iOS 5.237.0
    */
    isIntegrated: withUnsupportedThrow(getIsTossLoginIntegratedService),
    /**
    * 토스 인증서를 사용해 서명해요. 본인확인·간편인증·전자서명의 `txId`가 필요해요.
    * @since Toss - Android 5.233.0, iOS 5.233.0
    */
    sign: withUnsupportedThrow(appsInTossSignTossCert)
  };
  function checkoutPayment(options) {
    return callAsyncMethod("checkoutPayment", options.params);
  }
  var MIN_TOSS_APP_VERSION$3 = {
    android: "5.256.0",
    ios: "5.256.0"
  };
  function isSupported() {
    return getConstant("isRequestTossPayPaysBillingSupported");
  }
  function callRequestTossPayPaysBilling(options) {
    return callAsyncMethod("requestTossPayPaysBilling", options.params);
  }
  var requestTossPayPaysBilling = Object.assign(async (options) => {
    if (!isSupported()) {
      console.warn("requestTossPayPaysBilling is not supported in this app version");
      return;
    }
    return callRequestTossPayPaysBilling(options);
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$3,
    isSupported
  });
  var TossPay = {
    /**
    * 토스페이 결제창을 띄우고 사용자 인증을 수행해요.
    * 결제창을 통해 사용자 인증만 하며, 실제 결제 처리는 인증 성공 후 서버에서 별도로 해야 해요.
    * `payToken`이 필요하며 `{ success, reason? }`를 반환해요.
    */
    authorize: (params) => checkoutPayment({ params }),
    /**
    * 토스페이 정기결제창을 띄우고 사용자 인증을 수행해요.
    * 결제창을 통해 사용자 인증만 하며, 실제 결제 처리는 인증 성공 후 서버에서 별도로 해야 해요.
    * `wrappedToken`이 필요하며 `{ success, reason? }`를 반환해요.
    * @since Toss - Android 5.256.0, iOS 5.256.0
    */
    authorizeSubscription: withUnsupportedThrow(Object.assign(async (params) => {
      return await callRequestTossPayPaysBilling({ params });
    }, { MIN_TOSS_APP_VERSION: requestTossPayPaysBilling.MIN_TOSS_APP_VERSION }), "isRequestTossPayPaysBillingSupported"),
    /**
    * @deprecated TossPay.authorize를 사용해주세요
    */
    checkoutPayment,
    /**
    * @deprecated TossPay.authorizeSubscription을 사용해주세요
    */
    requestTossPayPaysBilling
  };
  var MIN_TOSS_APP_VERSION$2 = {
    android: "5.232.0",
    ios: "5.232.0"
  };
  var getAnonymousKey = Object.assign(async () => {
    if (!getAnonymousKey.isSupported()) return;
    try {
      const response = await callAsyncMethod("getAnonymousKey");
      if (response.type === "HASH") return response;
      return "ERROR";
    } catch {
      return "ERROR";
    }
  }, {
    MIN_TOSS_APP_VERSION: MIN_TOSS_APP_VERSION$2,
    isSupported: () => isMinVersionSupported(MIN_TOSS_APP_VERSION$2)
  });
  var getConsentedUserData = Object.assign(async (options) => {
    if (!getConsentedUserData.isSupported()) return;
    return await callAsyncMethod("getConsentedUserData", options);
  }, {
    MIN_TOSS_APP_VERSION: {
      android: "5.264.0",
      ios: "5.264.0"
    },
    isSupported: () => getConstant("isGetConsentedUserDataSupported")
  });
  var getDeclaredAgeRange = Object.assign(async (params) => {
    return await callAsyncMethod("getDeclaredAgeRange", params);
  }, {
    MIN_TOSS_APP_VERSION: { ios: "5.266.0" },
    MIN_OS_VERSION: { ios: "26.0" },
    isSupported: () => getConstant("isGetDeclaredAgeRangeSupported")
  });
  var createAnonymousKeyAuthCode = () => callAsyncMethod("createAnonymousKeyAuthCode");
  function createUnknownError(message) {
    const error = new Error(message);
    error.name = "UNKNOWN_ERROR";
    error.code = "UNKNOWN_ERROR";
    return error;
  }
  var User = {
    /**
    * 익명 사용자 키를 받기 위한 일회용 인증 코드를 발급해요.
    * 반환된 `code`를 파트너사 서버로 보내 교환하면 `hash`를 받을 수 있어요.
    * 코드는 일회용이며 `expiresIn`(초) 안에 써야 해요.
    * 교환으로 받은 `hash`는 `User.getAnonymousKey`의 `hash`와 같은 값이에요.
    */
    createAnonymousKeyAuthCode,
    /**
    * 미니앱에서 사용자의 고유 키를 가져와요. 성공 시 `{ type: 'HASH', hash }`를 반환해요.
    * 앱 버전이 부족하면 `UNSUPPORTED_APP_VERSION`, 알 수 없는 오류면 `UNKNOWN_ERROR`를 throw해요.
    * @since Toss - Android 5.232.0, iOS 5.232.0
    */
    getAnonymousKey: withUnsupportedThrow(Object.assign(async () => {
      const result = await getAnonymousKey();
      if (result === "ERROR") throw createUnknownError("\uC0AC\uC6A9\uC790 \uD0A4 \uC870\uD68C \uC911 \uC54C \uC218 \uC5C6\uB294 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC5B4\uC694.");
      return result;
    }, {
      isSupported: getAnonymousKey.isSupported,
      MIN_TOSS_APP_VERSION: getAnonymousKey.MIN_TOSS_APP_VERSION
    })),
    /**
    * 사용자 동의 기반 데이터를 요청해요. `consentedUserDataKey`가 필요하고, 동의가 필요하면 약관 웹뷰를 띄워요.
    * @since Toss - Android 5.264.0, iOS 5.264.0
    */
    getConsentedData: withUnsupportedThrow(getConsentedUserData, "isGetConsentedUserDataSupported"),
    /**
    * iOS에서 선언된 연령 범위를 조회해요. iOS 26 이상과 토스앱 5.266.0 이상이 필요하고, `{ ageGates: number[] }`를 넘기세요.
    * OS 버전이 부족하면 `UNSUPPORTED_OS_VERSION`, 토스앱 버전이 부족하면 `UNSUPPORTED_APP_VERSION` 에러를 던져요.
    * @since Toss - iOS 5.266.0, OS - iOS 26.0
    */
    getDeclaredAgeRange: withUnsupportedThrow(getDeclaredAgeRange, "isGetDeclaredAgeRangeSupported")
  };
  function createEventEmitter() {
    return { addEventListener: (event, args) => {
      return callEventMethod(event, {
        params: args.options,
        onEvent: args.onEvent,
        onError: args.onError ?? (() => {
        })
      });
    } };
  }
  var appsInTossEvent = createEventEmitter();
  var graniteEvent = createEventEmitter();
  var tdsEvent = createEventEmitter();
  var partner = {
    /** @deprecated `NavigationBar.addAccessoryButton`을 사용해주세요. */
    addAccessoryButton: (params) => callAsyncMethod("addAccessoryButton", {
      id: params.id,
      accessibilityLabel: params.title,
      icon: params.icon
    }),
    /** @deprecated `NavigationBar.removeAccessoryButton`을 사용해주세요. */
    removeAccessoryButton: NavigationBar.removeAccessoryButton
  };

  // ad-groups.json
  var ad_groups_default = {
    interstitial: "ait.v2.live.89535dab8554417e",
    rewarded: "ait.v2.live.4b03920b26a7461f"
  };

  // push-consent.json
  var push_consent_default = {
    templateCode: "siege-king-DAILY_20"
  };

  // promotion.json
  var promotion_default = {
    code: "01M960523NYS25RK31ABXT9ARQ",
    amount: 1
  };

  // toss-bridge.js
  window.__tossAdGroups = ad_groups_default;
  window.__tossPushConsent = push_consent_default;
  window.__tossPromotion = promotion_default;
  function applySafeTop(insets) {
    try {
      const top = Number(insets && insets.top);
      if (Number.isFinite(top) && top >= 0) document.documentElement.style.setProperty("--toss-safe-top", `${top}px`);
    } catch {
    }
  }
  try {
    applySafeTop(SafeArea.get());
    SafeArea.subscribe({ onEvent: applySafeTop });
  } catch {
  }
  function setLandscape(type) {
    try {
      if (typeof Screen?.setOrientation?.isSupported === "function" && !Screen.setOrientation.isSupported()) return;
      const r = Screen.setOrientation({ type });
      if (r && typeof r.catch === "function") r.catch((e) => console.warn("[TossAdsBridge] setOrientation failed", e));
    } catch (e) {
      console.warn("[TossAdsBridge] setOrientation threw", e);
    }
  }
  setLandscape("landscape");
  window.addEventListener("pageshow", () => setLandscape("landscape"));
  function supported(fn) {
    try {
      return typeof fn?.isSupported === "function" ? fn.isSupported() : false;
    } catch {
      return false;
    }
  }
  var AD_RETRY_COOLDOWN_MS = 3e4;
  var restrictedAdGroups = /* @__PURE__ */ new Set();
  var adRetryAfter = /* @__PURE__ */ new Map();
  var inFlightPreloads = /* @__PURE__ */ new Map();
  function hideBannerHost() {
    try {
      const host = document.getElementById("toss-banner-host");
      if (host) {
        host.style.display = "none";
      }
      document.documentElement.style.setProperty("--banner-h", "0px");
      document.body.style.paddingBottom = "0px";
    } catch {
    }
  }
  function getAdErrorCode(error) {
    if (!error) return "";
    if (error.code !== void 0 && error.code !== null) return String(error.code);
    if (error.error && error.error.code !== void 0 && error.error.code !== null) {
      return String(error.error.code);
    }
    return "";
  }
  function handleFullScreenAdError(adGroupId, error, context) {
    const code = getAdErrorCode(error);
    const msg = String(error && error.message || "");
    console.warn(`[TossAdsBridge] ${context} failed`, { adGroupId, code, msg }, error);
    if (code === "1005") {
      restrictedAdGroups.add(adGroupId);
      try {
        const g = window.__tossAdGroups;
        if (g) {
          if (g.rewarded === adGroupId) delete g.rewarded;
          if (g.interstitial === adGroupId) delete g.interstitial;
        }
        window.dispatchEvent(new CustomEvent("toss:ad-restricted", { detail: { adGroupId } }));
      } catch {
      }
      return "1005";
    }
    adRetryAfter.set(adGroupId, Date.now() + AD_RETRY_COOLDOWN_MS);
    return code || (/NO_AD/i.test(msg) ? "NO_AD" : "error");
  }
  function isAdBlocked(adGroupId) {
    if (!adGroupId) return true;
    if (restrictedAdGroups.has(adGroupId)) return true;
    const until = adRetryAfter.get(adGroupId) || 0;
    return Date.now() < until;
  }
  var adsSdkReady = null;
  function initAdsSdk() {
    if (adsSdkReady) return adsSdkReady;
    adsSdkReady = new Promise((resolve) => {
      try {
        if (!supported(TossAds.initialize)) return resolve(false);
        TossAds.initialize({
          callbacks: {
            onInitialized: () => resolve(true),
            onInitializationFailed: (error) => {
              console.warn("[TossAdsBridge] ads SDK init failed", error);
              hideBannerHost();
              resolve(false);
            }
          }
        });
        setTimeout(() => resolve(false), 1e4);
      } catch (e) {
        console.warn("[TossAdsBridge] ads SDK init threw", e);
        hideBannerHost();
        resolve(false);
      }
    });
    return adsSdkReady;
  }
  window.TossAdsBridge = {
    // ---- 프로모션: 미션 진행하고 포인트 받기 ----
    // 진입 스킴을 그대로 돌려준다. 혜택탭 미션 카드의 랜딩 주소(benefitTabSpec.landingUrl)는 우리가
    // 정하므로 ?from=promo 를 달아 두고, 앱이 이 값을 읽어 "프로모션으로 들어온 실행"만 지급 대상으로 삼는다.
    initialUrl() {
      try {
        return Environment?.initialURL ?? "";
      } catch {
        return "";
      }
    },
    // 미션 완료 시 토스포인트 지급. 성공하면 { key } 가 오고, 중복·실패는 error.code 로 온다.
    // ⚠️ 게임 앱은 "게임 결과와 무관한 조건(가입·로그인·튜토리얼 완료 등)"에만 걸 수 있다 —
    //    점수·승패·등수에 연동하면 금지 유형이다.
    grantPromotionReward(promotionCode, amount) {
      return new Promise((resolve) => {
        try {
          const fn = Promotion?.grantReward;
          if (!promotionCode || !amount || !supported(fn)) return resolve("unsupported");
          fn({ promotionCode, amount }).then((r) => resolve(r && r.key ? "granted" : "failed")).catch((e) => {
            const code = e && (e.code || e.name) || "unknown";
            console.warn("[TossAdsBridge] grantReward failed", code, e);
            const text = `${code} ${e && e.message || ""}`;
            resolve(/DUPLICATE|ALREADY|(^|\D)4113(\D|$)/i.test(text) ? "already" : "failed");
          });
        } catch (e) {
          console.warn("[TossAdsBridge] grantReward threw", e);
          resolve("failed");
        }
      });
    },
    // 리뷰 요청(Review.request, 토스 앱 5.253.0+). 노출 여부는 토스가 피로도 정책으로 정한다 —
    // 불렀다는 사실만 돌려준다. 게이트(누적 사용·쿨다운·세션당 1회)는 @mini/platform review.ts.
    // 완료(사용자가 별점을 남기거나 닫음)를 기다리지 않는다 — 문서: Promise 를 기다릴 필요 없음.
    requestReview() {
      return new Promise((resolve) => {
        try {
          if (!supported(Review.request)) {
            resolve("unsupported");
            return;
          }
          Review.request().catch((e) => console.warn("[toss-bridge] Review.request failed", e));
          resolve("requested");
        } catch (e) {
          console.warn("[toss-bridge] Review.request threw", e);
          resolve("error");
        }
      });
    },
    shareMessage(text) {
      return new Promise((resolve) => {
        try {
          if (!Share || typeof Share.sendMessage !== "function") {
            return resolve(false);
          }
          Share.sendMessage({ message: text }).then(() => resolve(true)).catch((e) => {
            console.warn("[TossAdsBridge] share failed", e);
            resolve(false);
          });
        } catch (e) {
          console.warn("[TossAdsBridge] share threw", e);
          resolve(false);
        }
      });
    },
    // Converts an intoss:// deep link into an https share link that stays a
    // tappable hyperlink in messengers (SDK Share.createLink). null on failure —
    // the caller falls back to the raw intoss scheme.
    createShareLink(path) {
      return new Promise((resolve) => {
        try {
          if (!path || typeof Share?.createLink !== "function") {
            return resolve(null);
          }
          Share.createLink({ path }).then((link) => resolve(link || null)).catch((e) => {
            console.warn("[TossAdsBridge] createShareLink failed", e);
            resolve(null);
          });
        } catch (e) {
          console.warn("[TossAdsBridge] createShareLink threw", e);
          resolve(null);
        }
      });
    },
    // Opens one of our other mini-apps inside Toss. Only intoss:// targets are
    // accepted — store/web links from inside a mini-app are a policy violation.
    openMiniApp(url) {
      return new Promise((resolve) => {
        try {
          if (!url || !url.startsWith("intoss://")) return resolve(false);
          const fn = Device?.openURL;
          if (supported(fn)) {
            fn(url).then(() => resolve(true)).catch((e) => {
              console.warn("[TossAdsBridge] openMiniApp failed", e);
              resolve(false);
            });
            return;
          }
          window.location.href = url;
          resolve(true);
        } catch (e) {
          console.warn("[TossAdsBridge] openMiniApp threw", e);
          resolve(false);
        }
      });
    },
    /** 기능성 푸시 동의 시트 — 콘솔 템플릿(그룹) 코드로 요청. 결과 문자열('AGREED' 등) 또는 'unsupported'. */
    requestNotificationAgreement(templateCode) {
      return new Promise((resolve) => {
        try {
          const fn = Notification?.requestAgreement;
          if (!templateCode) return resolve("no-code");
          if (!supported(fn)) return resolve("unsupported");
          let settled = false;
          const done = (v) => {
            if (!settled) {
              settled = true;
              resolve(v);
            }
          };
          fn({
            options: { templateCode },
            onEvent: (result) => done(result?.type ?? "unknown"),
            onError: (error) => {
              const reason = error && (error.code || error.name) || "unknown";
              console.warn("[TossAdsBridge] notification consent failed", reason, error);
              done("error:" + reason);
            }
          });
          setTimeout(() => done("timeout"), 3e4);
        } catch (e) {
          console.warn("[TossAdsBridge] notification consent threw", e);
          resolve("error:threw");
        }
      });
    },
    isAdRestricted(adGroupId) {
      return restrictedAdGroups.has(adGroupId);
    },
    attachBanner(adGroupId) {
      return new Promise((resolve) => {
        if (!adGroupId || !supported(TossAds.attachBanner)) {
          hideBannerHost();
          return resolve(false);
        }
        initAdsSdk().then((ready) => {
          if (!ready) {
            hideBannerHost();
            return resolve(false);
          }
          try {
            let host = document.getElementById("toss-banner-host");
            if (!host) {
              host = document.createElement("div");
              host.id = "toss-banner-host";
              host.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;";
              document.body.appendChild(host);
            }
            const publishHeight = () => {
              if (host.style.display === "none") {
                document.documentElement.style.setProperty("--banner-h", "0px");
                document.body.style.paddingBottom = "0px";
                return;
              }
              const h = (host.offsetHeight || 0) + "px";
              document.documentElement.style.setProperty("--banner-h", h);
              document.body.style.paddingBottom = h;
            };
            if (typeof ResizeObserver === "function") {
              new ResizeObserver(publishHeight).observe(host);
            }
            TossAds.attachBanner(adGroupId, host, {
              theme: "auto",
              callbacks: {
                onAdRendered: () => {
                  host.style.display = "";
                  host.style.paddingTop = "10px";
                  host.style.borderTop = "1px solid rgba(128,128,128,0.22)";
                  host.style.background = "var(--bg, transparent)";
                  publishHeight();
                  resolve(true);
                },
                onNoFill: (p) => {
                  console.warn("[TossAdsBridge] banner no fill", p);
                  hideBannerHost();
                  resolve(false);
                },
                onAdFailedToRender: (p) => {
                  const code = p && p.error && p.error.code;
                  console.warn("[TossAdsBridge] banner render failed", code, p);
                  hideBannerHost();
                  resolve(false);
                }
              }
            });
          } catch (e) {
            console.warn("[TossAdsBridge] attachBanner failed", e);
            hideBannerHost();
            resolve(false);
          }
        });
      });
    },
    preloadInterstitial(adGroupId) {
      if (!adGroupId || !supported(loadFullScreenAd) || isAdBlocked(adGroupId)) {
        return Promise.resolve(false);
      }
      if (inFlightPreloads.has(adGroupId)) {
        return inFlightPreloads.get(adGroupId);
      }
      const p = new Promise((resolve) => {
        let settled = false;
        let cleanup = null;
        let timer = null;
        const done = (value) => {
          if (settled) return;
          settled = true;
          if (timer) clearTimeout(timer);
          inFlightPreloads.delete(adGroupId);
          const fn = cleanup;
          cleanup = null;
          if (typeof fn === "function") {
            setTimeout(() => {
              try {
                fn();
              } catch {
              }
            }, 0);
          }
          resolve(value);
        };
        try {
          cleanup = loadFullScreenAd({
            options: { adGroupId },
            onEvent: (event) => {
              if (event.type === "loaded") {
                adRetryAfter.delete(adGroupId);
                done(true);
              }
            },
            onError: (error) => {
              handleFullScreenAdError(adGroupId, error, "load");
              done(false);
            }
          });
          timer = setTimeout(() => done(false), 6e4);
        } catch (e) {
          console.warn("[TossAdsBridge] preload threw", e);
          adRetryAfter.set(adGroupId, Date.now() + AD_RETRY_COOLDOWN_MS);
          done(false);
        }
      });
      inFlightPreloads.set(adGroupId, p);
      return p;
    },
    showInterstitial(adGroupId) {
      return new Promise((resolve) => {
        try {
          if (!adGroupId || !supported(showFullScreenAd) || isAdBlocked(adGroupId)) {
            return resolve(false);
          }
          let settled = false;
          let cleanup = null;
          let timer = null;
          const done = (value) => {
            if (settled) return;
            settled = true;
            if (timer) clearTimeout(timer);
            const fn = cleanup;
            cleanup = null;
            if (typeof fn === "function") {
              setTimeout(() => {
                try {
                  fn();
                } catch {
                }
              }, 0);
            }
            resolve(value);
          };
          cleanup = showFullScreenAd({
            options: { adGroupId },
            onEvent: (event) => {
              if (event.type === "dismissed") {
                done(true);
              } else if (event.type === "failedToShow") {
                console.warn("[TossAdsBridge] interstitial failedToShow", adGroupId);
                done(false);
              }
            },
            onError: (error) => {
              handleFullScreenAdError(adGroupId, error, "show");
              done(false);
            }
          });
          timer = setTimeout(() => done(true), 6e4);
        } catch (e) {
          console.warn("[TossAdsBridge] show threw", e);
          resolve(false);
        }
      });
    },
    preloadRewarded(adGroupId) {
      return this.preloadInterstitial(adGroupId);
    },
    // ---- 토스 IAP: 비소모성 잠금해제 (packages/platform/src/iap.ts 계약) ----
    // sku는 콘솔에 등록·검수된 상품 id — Play와 같은 id를 쓴다(hangul.mode.* 등).
    iapPurchase(sku) {
      return new Promise((resolve) => {
        try {
          if (!sku || !supported(IAP.createOneTimePurchaseOrder)) {
            return resolve(false);
          }
          let cleanup = null;
          let granted = false;
          const done = (v) => {
            try {
              if (cleanup) cleanup();
            } catch {
            }
            resolve(v);
          };
          cleanup = IAP.createOneTimePurchaseOrder({
            options: {
              sku,
              // 잠금해제는 클라이언트(localStorage)로 지급되므로 즉시 지급 완료
              processProductGrant: () => {
                granted = true;
                return true;
              }
            },
            onEvent: (event) => {
              if (event.type === "success") done(true);
            },
            onError: (error) => {
              console.warn("[TossAdsBridge] iap purchase failed", error);
              done(granted);
            }
          });
        } catch (e) {
          console.warn("[TossAdsBridge] iap purchase threw", e);
          resolve(false);
        }
      });
    },
    async iapOwnedProducts() {
      try {
        if (!supported(IAP.getCompletedOrRefundedOrders)) return null;
        const owned = /* @__PURE__ */ new Set();
        if (supported(IAP.getPendingOrders) && supported(IAP.completeProductGrant)) {
          try {
            const pending = await IAP.getPendingOrders();
            for (const o of pending.orders || []) {
              const ok = await IAP.completeProductGrant({ params: { orderId: o.orderId } });
              if (ok) owned.add(o.sku);
            }
          } catch (e) {
            console.warn("[TossAdsBridge] iap pending grant failed", e);
          }
        }
        const latest = /* @__PURE__ */ new Map();
        const res = await IAP.getCompletedOrRefundedOrders();
        for (const o of res.orders || []) {
          const prev = latest.get(o.sku);
          if (!prev || new Date(o.date) > new Date(prev.date)) latest.set(o.sku, o);
        }
        for (const [sku, o] of latest) {
          if (o.status === "COMPLETED") owned.add(sku);
        }
        return [...owned];
      } catch (e) {
        console.warn("[TossAdsBridge] iap owned query failed", e);
        return null;
      }
    },
    // 기간(일/주/월) 경계를 기기 시계로 재면 시계를 돌려 '오늘 1위'를 만들 수 있다.
    serverTime() {
      return new Promise((resolve) => {
        try {
          const fn = Environment?.getServerTime;
          if (!supported(fn)) return resolve(null);
          fn().then((t) => resolve(typeof t === "number" ? t : null)).catch(() => resolve(null));
        } catch {
          resolve(null);
        }
      });
    },
    showRewarded(adGroupId) {
      return new Promise((resolve) => {
        try {
          if (!adGroupId || !supported(showFullScreenAd) || isAdBlocked(adGroupId)) {
            return resolve("unavailable");
          }
          let settled = false;
          let earned = false;
          let cleanup = null;
          let timer = null;
          const done = (value) => {
            if (!settled) {
              settled = true;
              if (timer) clearTimeout(timer);
              const fn = cleanup;
              cleanup = null;
              if (typeof fn === "function") {
                setTimeout(() => {
                  try {
                    fn();
                  } catch {
                  }
                }, 0);
              }
              resolve(value);
            }
          };
          cleanup = showFullScreenAd({
            options: { adGroupId },
            onEvent: (event) => {
              if (event.type === "userEarnedReward") {
                earned = true;
                return;
              }
              if (event.type === "failedToShow") {
                console.warn("[TossAdsBridge] rewarded failedToShow", adGroupId);
                return done("unavailable");
              }
              if (event.type === "dismissed") {
                setTimeout(() => done(earned ? "earned" : "dismissed"), 300);
              }
            },
            onError: (error) => {
              handleFullScreenAdError(adGroupId, error, "rewarded show");
              done("unavailable");
            }
          });
          timer = setTimeout(() => done(earned ? "earned" : "unavailable"), 6e4);
        } catch (e) {
          console.warn("[TossAdsBridge] rewarded show threw", e);
          resolve("unavailable");
        }
      });
    },
    // ---- 토스 게임센터 리더보드 (packages/platform/src/leaderboard.ts 계약) ----
    // 게임 카테고리 미니앱에서만 동작한다. 순위를 읽어오는 API는 없다 - 제출과 웹뷰 열기뿐.
    submitScore(score) {
      return new Promise((resolve) => {
        try {
          const fn = Game?.setLeaderboardScore;
          if (!supported(fn)) return resolve("unsupported");
          fn({ score: String(score) }).then((res) => resolve(res?.statusCode ?? "unknown")).catch((e) => {
            console.warn("[TossAdsBridge] submitScore failed", e);
            resolve("error");
          });
        } catch (e) {
          console.warn("[TossAdsBridge] submitScore threw", e);
          resolve("error");
        }
      });
    },
    openLeaderboard() {
      return new Promise((resolve) => {
        try {
          const fn = Game?.openLeaderboard;
          if (!supported(fn)) return resolve();
          fn().then(() => resolve()).catch((e) => {
            console.warn("[TossAdsBridge] openLeaderboard failed", e);
            resolve();
          });
        } catch (e) {
          console.warn("[TossAdsBridge] openLeaderboard threw", e);
          resolve();
        }
      });
    }
  };
  console.log("[TossAdsBridge] ready", {
    ads: Object.keys(window.__tossAdGroups || {}),
    push: window.__tossPushConsent?.templateCode || null
  });
})();
