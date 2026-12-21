document.querySelector("#engine").innerHTML="\n<div id=\"opnav\"><button data-icon=\"box\">Inventory</button><button data-icon=\"truck\">Orders</button><button data-icon=\"shield\">Low stock <span id=\"lowCount\" hidden></span></button><button data-icon=\"profit\">Daily reports</button></div>\n<section id=\"ops\" hidden>\n<div class=\"row opLine\"><div id=\"opTitle\"></div><button class=\"secondary\" id=\"opBack\">All tools</button></div>\n<p id=\"opDesc\"></p><div id=\"opCards\"></div>\n<div class=\"card opData\">\n<div class=\"row opLine\"><input id=\"opSearch\" placeholder=\"Search records\" aria-label=\"Search records\"><select id=\"opStatus\" aria-label=\"Order status\"><option value=\"\">All statuses</option></select><div id=\"opDates\" class=\"row\"><label>From<input id=\"opFrom\" type=\"date\"></label><label>Through<input id=\"opUntil\" type=\"date\"></label></div><button class=\"primary\" id=\"opAdd\"></button></div>\n<div class=\"tablebox\"><table id=\"opTable\"></table><p id=\"opEmpty\"></p></div>\n<div id=\"opActions\"><button class=\"secondary\" id=\"opPDF\">Download PDF</button><button class=\"secondary\" id=\"opExcel\">Export Excel</button><button class=\"secondary\" id=\"opImport\">Import Excel</button><button id=\"opBlank\">Blank template</button><input id=\"opFile\" type=\"file\" accept=\".xlsx\" hidden></div>\n<p class=\"note\" id=\"opNote\"></p></div>\n<details><summary>How to import and manage records</summary><p>Download the blank .xlsx template or edit an export. Fill Inventory and Orders using plain values. Keep the headers. Use YYYY-MM-DD dates and unique IDs. Available units, alerts and daily reports are recalculated during import.</p><p>Order statuses are Pending, Packed, Shipped, Delivered, Cancelled and Returned. Enter the outcome date only for the last three. Use one row per product line and allocate charges once across lines.</p><p>Only import trusted files. Matching SKUs and order IDs update existing records. Removing a row from Excel leaves the stored record unchanged.</p></details>\n</section><div id=\"legacy\"><nav aria-label=\"Seller tools\">\n<button data-icon=\"profit\" aria-current=\"page\">Profit</button><button data-icon=\"tax\">GST</button><button data-icon=\"tag\">Pricing</button><button data-icon=\"truck\">Shipping</button><button data-icon=\"percent\">Discount</button></nav><div class=\"shops\"><button>Amazon India</button><button>Flipkart</button><button>Meesho</button><button>Generators</button></div>\n<div id=\"docnav\"><button data-icon=\"tax\">GST Invoice</button><button data-icon=\"box\">Bulk Barcodes</button><button data-icon=\"tag\">SKU Generator</button><button data-icon=\"truck\">Shipping Label</button></div>\n<section id=\"docs\" hidden><div id=\"docname\"></div><p>Enter your details to preview, print or download. Drafts stay in this tab until you reload.</p>\n<div class=\"grid\"><form class=\"card\" id=\"maker\"></form><section id=\"docview\" class=\"card\"><div class=\"row\"><h2 id=\"pageNo\">Preview</h2><div id=\"pager\"><button id=\"prevDoc\" aria-label=\"Previous page\">←</button><button id=\"nextDoc\" aria-label=\"Next page\">→</button></div></div><div id=\"preview\"></div><div class=\"row\" id=\"docactions\"><button class=\"primary\" id=\"pdfDoc\" data-icon=\"download\">Download PDF</button><button class=\"secondary\" id=\"printDoc\">Print</button><button class=\"secondary\" id=\"skuCSV\">CSV</button><button class=\"secondary\" id=\"toBars\">Make barcodes</button></div></section></div></section>\n<div class=\"row intro\"><div><div id=\"internalTitle\">Profit Calculator</div><p id=\"subtitle\">Estimate your profit after marketplace fees, shipping and GST.</p></div><div class=\"row actions\"><button class=\"secondary\" id=\"reset\" data-icon=\"reset\">Reset</button><button class=\"primary\" id=\"save\" data-icon=\"save\">Save calculation</button></div></div>\n<section class=\"card\" id=\"genDirectory\" hidden></section><div id=\"planning\" hidden><button>Single product</button><button>Compare markets</button><button>Returns &amp; RTO</button><button>Bulk SKU check</button></div><section id=\"planner\" class=\"card\" hidden></section><div class=\"grid\"><form id=\"inputs\" autocomplete=\"off\"></form><section class=\"card\" aria-label=\"Calculation results\" aria-live=\"polite\" id=\"results\"></section></div>\n<details><summary data-icon=\"help\">How is profit calculated?</summary><p id=\"method\"></p><p>Use your own category rates and contract charges. All defaults are illustrative. Estimates exclude tax credits, withholding, returns and any unlisted expenses. Check applicable GST with the <a href=\"https://taxinformation.cbic.gov.in/\" rel=\"noreferrer\">CBIC tax portal</a>.</p></details>\n</div>";

/*bcrypt.js
---------
Copyright (c) 2012 Nevins Bartolomeo <nevins.bartolomeo@gmail.com>
Copyright (c) 2012 Shane Girish <shaneGirish@gmail.com>
Copyright (c) 2025 Daniel Wirtz <dcode@dcode.io>

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:
1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.
3. The name of the author may not be used to endorse or promote products
   derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE AUTHOR ``AS IS'' AND ANY EXPRESS OR
IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
// GENERATED FILE. DO NOT EDIT.
(function (global, factory) {
  function preferDefault(exports) {
    return exports.default || exports;
  }
  if (typeof define === "function" && define.amd) {
    define(["crypto"], function (_crypto) {
      var exports = {};
      factory(exports, _crypto);
      return preferDefault(exports);
    });
  } else if (typeof exports === "object") {
    factory(exports, require("crypto"));
    if (typeof module === "object") module.exports = preferDefault(exports);
  } else {
    (function () {
      var exports = {};
      factory(exports, global.crypto);
      global.bcrypt = preferDefault(exports);
    })();
  }
})(
  typeof globalThis !== "undefined"
    ? globalThis
    : typeof self !== "undefined"
      ? self
      : this,
  function (_exports, _crypto) {
    "use strict";

    Object.defineProperty(_exports, "__esModule", {
      value: true,
    });
    _exports.compare = compare;
    _exports.compareSync = compareSync;
    _exports.decodeBase64 = decodeBase64;
    _exports.default = void 0;
    _exports.encodeBase64 = encodeBase64;
    _exports.genSalt = genSalt;
    _exports.genSaltSync = genSaltSync;
    _exports.getRounds = getRounds;
    _exports.getSalt = getSalt;
    _exports.hash = hash;
    _exports.hashSync = hashSync;
    _exports.setRandomFallback = setRandomFallback;
    _exports.truncates = truncates;
    _crypto = _interopRequireDefault(_crypto);
    function _interopRequireDefault(e) {
      return e && e.__esModule ? e : { default: e };
    }
    /*
   Copyright (c) 2012 Nevins Bartolomeo <nevins.bartolomeo@gmail.com>
   Copyright (c) 2012 Shane Girish <shaneGirish@gmail.com>
   Copyright (c) 2025 Daniel Wirtz <dcode@dcode.io>
  
   Redistribution and use in source and binary forms, with or without
   modification, are permitted provided that the following conditions
   are met:
   1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.
   3. The name of the author may not be used to endorse or promote products
   derived from this software without specific prior written permission.
  
   THIS SOFTWARE IS PROVIDED BY THE AUTHOR ``AS IS'' AND ANY EXPRESS OR
   IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
   OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
   IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
   INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
   NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
   DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
   THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
   (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
   THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   */

    // The Node.js crypto module is used as a fallback for the Web Crypto API. When
    // building for the browser, inclusion of the crypto module should be disabled,
    // which the package hints at in its package.json for bundlers that support it.

    /**
     * The random implementation to use as a fallback.
     * @type {?function(number):!Array.<number>}
     * @inner
     */
    var randomFallback = null;

    /**
     * Generates cryptographically secure random bytes.
     * @function
     * @param {number} len Bytes length
     * @returns {!Array.<number>} Random bytes
     * @throws {Error} If no random implementation is available
     * @inner
     */
    function randomBytes(len) {
      // Web Crypto API. Globally available in the browser and in Node.js >=23.
      try {
        return crypto.getRandomValues(new Uint8Array(len));
      } catch {}
      // Node.js crypto module for non-browser environments.
      try {
        return _crypto.default.randomBytes(len);
      } catch {}
      // Custom fallback specified with `setRandomFallback`.
      if (!randomFallback) {
        throw Error(
          "Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative",
        );
      }
      return randomFallback(len);
    }

    /**
     * Sets the pseudo random number generator to use as a fallback if neither node's `crypto` module nor the Web Crypto
     *  API is available. Please note: It is highly important that the PRNG used is cryptographically secure and that it
     *  is seeded properly!
     * @param {?function(number):!Array.<number>} random Function taking the number of bytes to generate as its
     *  sole argument, returning the corresponding array of cryptographically secure random byte values.
     * @see http://nodejs.org/api/crypto.html
     * @see http://www.w3.org/TR/WebCryptoAPI/
     */
    function setRandomFallback(random) {
      randomFallback = random;
    }

    /**
     * Synchronously generates a salt.
     * @param {number=} rounds Number of rounds to use, defaults to 10 if omitted
     * @param {number=} seed_length Not supported.
     * @returns {string} Resulting salt
     * @throws {Error} If a random fallback is required but not set
     */
    function genSaltSync(rounds, seed_length) {
      rounds = rounds || GENSALT_DEFAULT_LOG2_ROUNDS;
      if (typeof rounds !== "number")
        throw Error(
          "Illegal arguments: " + typeof rounds + ", " + typeof seed_length,
        );
      if (rounds < 4) rounds = 4;
      else if (rounds > 31) rounds = 31;
      var salt = [];
      salt.push("$2b$");
      if (rounds < 10) salt.push("0");
      salt.push(rounds.toString());
      salt.push("$");
      salt.push(base64_encode(randomBytes(BCRYPT_SALT_LEN), BCRYPT_SALT_LEN)); // May throw
      return salt.join("");
    }

    /**
     * Asynchronously generates a salt.
     * @param {(number|function(Error, string=))=} rounds Number of rounds to use, defaults to 10 if omitted
     * @param {(number|function(Error, string=))=} seed_length Not supported.
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting salt
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     */
    function genSalt(rounds, seed_length, callback) {
      if (typeof seed_length === "function")
        (callback = seed_length), (seed_length = undefined); // Not supported.
      if (typeof rounds === "function")
        (callback = rounds), (rounds = undefined);
      if (typeof rounds === "undefined") rounds = GENSALT_DEFAULT_LOG2_ROUNDS;
      else if (typeof rounds !== "number")
        throw Error("illegal arguments: " + typeof rounds);
      function _async(callback) {
        nextTick(function () {
          // Pretty thin, but salting is fast enough
          try {
            callback(null, genSaltSync(rounds));
          } catch (err) {
            callback(err);
          }
        });
      }
      if (callback) {
        if (typeof callback !== "function")
          throw Error("Illegal callback: " + typeof callback);
        _async(callback);
      } else
        return new Promise(function (resolve, reject) {
          _async(function (err, res) {
            if (err) {
              reject(err);
              return;
            }
            resolve(res);
          });
        });
    }

    /**
     * Synchronously generates a hash for the given password.
     * @param {string} password Password to hash
     * @param {(number|string)=} salt Salt length to generate or salt to use, default to 10
     * @returns {string} Resulting hash
     */
    function hashSync(password, salt) {
      if (typeof salt === "undefined") salt = GENSALT_DEFAULT_LOG2_ROUNDS;
      if (typeof salt === "number") salt = genSaltSync(salt);
      if (typeof password !== "string" || typeof salt !== "string")
        throw Error(
          "Illegal arguments: " + typeof password + ", " + typeof salt,
        );
      return _hash(password, salt);
    }

    /**
     * Asynchronously generates a hash for the given password.
     * @param {string} password Password to hash
     * @param {number|string} salt Salt length to generate or salt to use
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting hash
     * @param {function(number)=} progressCallback Callback successively called with the percentage of rounds completed
     *  (0.0 - 1.0), maximally once per `MAX_EXECUTION_TIME = 100` ms.
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     */
    function hash(password, salt, callback, progressCallback) {
      function _async(callback) {
        if (typeof password === "string" && typeof salt === "number")
          genSalt(salt, function (err, salt) {
            _hash(password, salt, callback, progressCallback);
          });
        else if (typeof password === "string" && typeof salt === "string")
          _hash(password, salt, callback, progressCallback);
        else
          nextTick(
            callback.bind(
              this,
              Error(
                "Illegal arguments: " + typeof password + ", " + typeof salt,
              ),
            ),
          );
      }
      if (callback) {
        if (typeof callback !== "function")
          throw Error("Illegal callback: " + typeof callback);
        _async(callback);
      } else
        return new Promise(function (resolve, reject) {
          _async(function (err, res) {
            if (err) {
              reject(err);
              return;
            }
            resolve(res);
          });
        });
    }

    /**
     * Compares two strings of the same length in constant time.
     * @param {string} known Must be of the correct length
     * @param {string} unknown Must be the same length as `known`
     * @returns {boolean}
     * @inner
     */
    function safeStringCompare(known, unknown) {
      var diff = known.length ^ unknown.length;
      for (var i = 0; i < known.length; ++i) {
        diff |= known.charCodeAt(i) ^ unknown.charCodeAt(i);
      }
      return diff === 0;
    }

    /**
     * Synchronously tests a password against a hash.
     * @param {string} password Password to compare
     * @param {string} hash Hash to test against
     * @returns {boolean} true if matching, otherwise false
     * @throws {Error} If an argument is illegal
     */
    function compareSync(password, hash) {
      if (typeof password !== "string" || typeof hash !== "string")
        throw Error(
          "Illegal arguments: " + typeof password + ", " + typeof hash,
        );
      if (hash.length !== 60) return false;
      return safeStringCompare(
        hashSync(password, hash.substring(0, hash.length - 31)),
        hash,
      );
    }

    /**
     * Asynchronously tests a password against a hash.
     * @param {string} password Password to compare
     * @param {string} hashValue Hash to test against
     * @param {function(Error, boolean)=} callback Callback receiving the error, if any, otherwise the result
     * @param {function(number)=} progressCallback Callback successively called with the percentage of rounds completed
     *  (0.0 - 1.0), maximally once per `MAX_EXECUTION_TIME = 100` ms.
     * @returns {!Promise} If `callback` has been omitted
     * @throws {Error} If `callback` is present but not a function
     */
    function compare(password, hashValue, callback, progressCallback) {
      function _async(callback) {
        if (typeof password !== "string" || typeof hashValue !== "string") {
          nextTick(
            callback.bind(
              this,
              Error(
                "Illegal arguments: " +
                  typeof password +
                  ", " +
                  typeof hashValue,
              ),
            ),
          );
          return;
        }
        if (hashValue.length !== 60) {
          nextTick(callback.bind(this, null, false));
          return;
        }
        hash(
          password,
          hashValue.substring(0, 29),
          function (err, comp) {
            if (err) callback(err);
            else callback(null, safeStringCompare(comp, hashValue));
          },
          progressCallback,
        );
      }
      if (callback) {
        if (typeof callback !== "function")
          throw Error("Illegal callback: " + typeof callback);
        _async(callback);
      } else
        return new Promise(function (resolve, reject) {
          _async(function (err, res) {
            if (err) {
              reject(err);
              return;
            }
            resolve(res);
          });
        });
    }

    /**
     * Gets the number of rounds used to encrypt the specified hash.
     * @param {string} hash Hash to extract the used number of rounds from
     * @returns {number} Number of rounds used
     * @throws {Error} If `hash` is not a string
     */
    function getRounds(hash) {
      if (typeof hash !== "string")
        throw Error("Illegal arguments: " + typeof hash);
      return parseInt(hash.split("$")[2], 10);
    }

    /**
     * Gets the salt portion from a hash. Does not validate the hash.
     * @param {string} hash Hash to extract the salt from
     * @returns {string} Extracted salt part
     * @throws {Error} If `hash` is not a string or otherwise invalid
     */
    function getSalt(hash) {
      if (typeof hash !== "string")
        throw Error("Illegal arguments: " + typeof hash);
      if (hash.length !== 60)
        throw Error("Illegal hash length: " + hash.length + " != 60");
      return hash.substring(0, 29);
    }

    /**
     * Tests if a password will be truncated when hashed, that is its length is
     * greater than 72 bytes when converted to UTF-8.
     * @param {string} password The password to test
     * @returns {boolean} `true` if truncated, otherwise `false`
     */
    function truncates(password) {
      if (typeof password !== "string")
        throw Error("Illegal arguments: " + typeof password);
      return utf8Length(password) > 72;
    }

    /**
     * Continues with the callback on the next tick.
     * @function
     * @param {function(...[*])} callback Callback to execute
     * @inner
     */
    var nextTick =
      typeof process !== "undefined" &&
      process &&
      typeof process.nextTick === "function"
        ? typeof setImmediate === "function"
          ? setImmediate
          : process.nextTick
        : setTimeout;

    /** Calculates the byte length of a string encoded as UTF8. */
    function utf8Length(string) {
      var len = 0,
        c = 0;
      for (var i = 0; i < string.length; ++i) {
        c = string.charCodeAt(i);
        if (c < 128) len += 1;
        else if (c < 2048) len += 2;
        else if (
          (c & 0xfc00) === 0xd800 &&
          (string.charCodeAt(i + 1) & 0xfc00) === 0xdc00
        ) {
          ++i;
          len += 4;
        } else len += 3;
      }
      return len;
    }

    /** Converts a string to an array of UTF8 bytes. */
    function utf8Array(string) {
      var offset = 0,
        c1,
        c2;
      var buffer = new Array(utf8Length(string));
      for (var i = 0, k = string.length; i < k; ++i) {
        c1 = string.charCodeAt(i);
        if (c1 < 128) {
          buffer[offset++] = c1;
        } else if (c1 < 2048) {
          buffer[offset++] = (c1 >> 6) | 192;
          buffer[offset++] = (c1 & 63) | 128;
        } else if (
          (c1 & 0xfc00) === 0xd800 &&
          ((c2 = string.charCodeAt(i + 1)) & 0xfc00) === 0xdc00
        ) {
          c1 = 0x10000 + ((c1 & 0x03ff) << 10) + (c2 & 0x03ff);
          ++i;
          buffer[offset++] = (c1 >> 18) | 240;
          buffer[offset++] = ((c1 >> 12) & 63) | 128;
          buffer[offset++] = ((c1 >> 6) & 63) | 128;
          buffer[offset++] = (c1 & 63) | 128;
        } else {
          buffer[offset++] = (c1 >> 12) | 224;
          buffer[offset++] = ((c1 >> 6) & 63) | 128;
          buffer[offset++] = (c1 & 63) | 128;
        }
      }
      return buffer;
    }

    // A base64 implementation for the bcrypt algorithm. This is partly non-standard.

    /**
     * bcrypt's own non-standard base64 dictionary.
     * @type {!Array.<string>}
     * @const
     * @inner
     **/
    var BASE64_CODE =
      "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(
        "",
      );

    /**
     * @type {!Array.<number>}
     * @const
     * @inner
     **/
    var BASE64_INDEX = [
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 54, 55, 56, 57, 58, 59, 60,
      61, 62, 63, -1, -1, -1, -1, -1, -1, -1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
      12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, -1, -1,
      -1, -1, -1, -1, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
      42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, -1, -1, -1, -1, -1,
    ];

    /**
     * Encodes a byte array to base64 with up to len bytes of input.
     * @param {!Array.<number>} b Byte array
     * @param {number} len Maximum input length
     * @returns {string}
     * @inner
     */
    function base64_encode(b, len) {
      var off = 0,
        rs = [],
        c1,
        c2;
      if (len <= 0 || len > b.length) throw Error("Illegal len: " + len);
      while (off < len) {
        c1 = b[off++] & 0xff;
        rs.push(BASE64_CODE[(c1 >> 2) & 0x3f]);
        c1 = (c1 & 0x03) << 4;
        if (off >= len) {
          rs.push(BASE64_CODE[c1 & 0x3f]);
          break;
        }
        c2 = b[off++] & 0xff;
        c1 |= (c2 >> 4) & 0x0f;
        rs.push(BASE64_CODE[c1 & 0x3f]);
        c1 = (c2 & 0x0f) << 2;
        if (off >= len) {
          rs.push(BASE64_CODE[c1 & 0x3f]);
          break;
        }
        c2 = b[off++] & 0xff;
        c1 |= (c2 >> 6) & 0x03;
        rs.push(BASE64_CODE[c1 & 0x3f]);
        rs.push(BASE64_CODE[c2 & 0x3f]);
      }
      return rs.join("");
    }

    /**
     * Decodes a base64 encoded string to up to len bytes of output.
     * @param {string} s String to decode
     * @param {number} len Maximum output length
     * @returns {!Array.<number>}
     * @inner
     */
    function base64_decode(s, len) {
      var off = 0,
        slen = s.length,
        olen = 0,
        rs = [],
        c1,
        c2,
        c3,
        c4,
        o,
        code;
      if (len <= 0) throw Error("Illegal len: " + len);
      while (off < slen - 1 && olen < len) {
        code = s.charCodeAt(off++);
        c1 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
        code = s.charCodeAt(off++);
        c2 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
        if (c1 == -1 || c2 == -1) break;
        o = (c1 << 2) >>> 0;
        o |= (c2 & 0x30) >> 4;
        rs.push(String.fromCharCode(o));
        if (++olen >= len || off >= slen) break;
        code = s.charCodeAt(off++);
        c3 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
        if (c3 == -1) break;
        o = ((c2 & 0x0f) << 4) >>> 0;
        o |= (c3 & 0x3c) >> 2;
        rs.push(String.fromCharCode(o));
        if (++olen >= len || off >= slen) break;
        code = s.charCodeAt(off++);
        c4 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
        o = ((c3 & 0x03) << 6) >>> 0;
        o |= c4;
        rs.push(String.fromCharCode(o));
        ++olen;
      }
      var res = [];
      for (off = 0; off < olen; off++) res.push(rs[off].charCodeAt(0));
      return res;
    }

    /**
     * @type {number}
     * @const
     * @inner
     */
    var BCRYPT_SALT_LEN = 16;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var GENSALT_DEFAULT_LOG2_ROUNDS = 10;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var BLOWFISH_NUM_ROUNDS = 16;

    /**
     * @type {number}
     * @const
     * @inner
     */
    var MAX_EXECUTION_TIME = 100;

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var P_ORIG = [
      0x243f6a88, 0x85a308d3, 0x13198a2e, 0x03707344, 0xa4093822, 0x299f31d0,
      0x082efa98, 0xec4e6c89, 0x452821e6, 0x38d01377, 0xbe5466cf, 0x34e90c6c,
      0xc0ac29b7, 0xc97c50dd, 0x3f84d5b5, 0xb5470917, 0x9216d5d9, 0x8979fb1b,
    ];

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var S_ORIG = [
      0xd1310ba6, 0x98dfb5ac, 0x2ffd72db, 0xd01adfb7, 0xb8e1afed, 0x6a267e96,
      0xba7c9045, 0xf12c7f99, 0x24a19947, 0xb3916cf7, 0x0801f2e2, 0x858efc16,
      0x636920d8, 0x71574e69, 0xa458fea3, 0xf4933d7e, 0x0d95748f, 0x728eb658,
      0x718bcd58, 0x82154aee, 0x7b54a41d, 0xc25a59b5, 0x9c30d539, 0x2af26013,
      0xc5d1b023, 0x286085f0, 0xca417918, 0xb8db38ef, 0x8e79dcb0, 0x603a180e,
      0x6c9e0e8b, 0xb01e8a3e, 0xd71577c1, 0xbd314b27, 0x78af2fda, 0x55605c60,
      0xe65525f3, 0xaa55ab94, 0x57489862, 0x63e81440, 0x55ca396a, 0x2aab10b6,
      0xb4cc5c34, 0x1141e8ce, 0xa15486af, 0x7c72e993, 0xb3ee1411, 0x636fbc2a,
      0x2ba9c55d, 0x741831f6, 0xce5c3e16, 0x9b87931e, 0xafd6ba33, 0x6c24cf5c,
      0x7a325381, 0x28958677, 0x3b8f4898, 0x6b4bb9af, 0xc4bfe81b, 0x66282193,
      0x61d809cc, 0xfb21a991, 0x487cac60, 0x5dec8032, 0xef845d5d, 0xe98575b1,
      0xdc262302, 0xeb651b88, 0x23893e81, 0xd396acc5, 0x0f6d6ff3, 0x83f44239,
      0x2e0b4482, 0xa4842004, 0x69c8f04a, 0x9e1f9b5e, 0x21c66842, 0xf6e96c9a,
      0x670c9c61, 0xabd388f0, 0x6a51a0d2, 0xd8542f68, 0x960fa728, 0xab5133a3,
      0x6eef0b6c, 0x137a3be4, 0xba3bf050, 0x7efb2a98, 0xa1f1651d, 0x39af0176,
      0x66ca593e, 0x82430e88, 0x8cee8619, 0x456f9fb4, 0x7d84a5c3, 0x3b8b5ebe,
      0xe06f75d8, 0x85c12073, 0x401a449f, 0x56c16aa6, 0x4ed3aa62, 0x363f7706,
      0x1bfedf72, 0x429b023d, 0x37d0d724, 0xd00a1248, 0xdb0fead3, 0x49f1c09b,
      0x075372c9, 0x80991b7b, 0x25d479d8, 0xf6e8def7, 0xe3fe501a, 0xb6794c3b,
      0x976ce0bd, 0x04c006ba, 0xc1a94fb6, 0x409f60c4, 0x5e5c9ec2, 0x196a2463,
      0x68fb6faf, 0x3e6c53b5, 0x1339b2eb, 0x3b52ec6f, 0x6dfc511f, 0x9b30952c,
      0xcc814544, 0xaf5ebd09, 0xbee3d004, 0xde334afd, 0x660f2807, 0x192e4bb3,
      0xc0cba857, 0x45c8740f, 0xd20b5f39, 0xb9d3fbdb, 0x5579c0bd, 0x1a60320a,
      0xd6a100c6, 0x402c7279, 0x679f25fe, 0xfb1fa3cc, 0x8ea5e9f8, 0xdb3222f8,
      0x3c7516df, 0xfd616b15, 0x2f501ec8, 0xad0552ab, 0x323db5fa, 0xfd238760,
      0x53317b48, 0x3e00df82, 0x9e5c57bb, 0xca6f8ca0, 0x1a87562e, 0xdf1769db,
      0xd542a8f6, 0x287effc3, 0xac6732c6, 0x8c4f5573, 0x695b27b0, 0xbbca58c8,
      0xe1ffa35d, 0xb8f011a0, 0x10fa3d98, 0xfd2183b8, 0x4afcb56c, 0x2dd1d35b,
      0x9a53e479, 0xb6f84565, 0xd28e49bc, 0x4bfb9790, 0xe1ddf2da, 0xa4cb7e33,
      0x62fb1341, 0xcee4c6e8, 0xef20cada, 0x36774c01, 0xd07e9efe, 0x2bf11fb4,
      0x95dbda4d, 0xae909198, 0xeaad8e71, 0x6b93d5a0, 0xd08ed1d0, 0xafc725e0,
      0x8e3c5b2f, 0x8e7594b7, 0x8ff6e2fb, 0xf2122b64, 0x8888b812, 0x900df01c,
      0x4fad5ea0, 0x688fc31c, 0xd1cff191, 0xb3a8c1ad, 0x2f2f2218, 0xbe0e1777,
      0xea752dfe, 0x8b021fa1, 0xe5a0cc0f, 0xb56f74e8, 0x18acf3d6, 0xce89e299,
      0xb4a84fe0, 0xfd13e0b7, 0x7cc43b81, 0xd2ada8d9, 0x165fa266, 0x80957705,
      0x93cc7314, 0x211a1477, 0xe6ad2065, 0x77b5fa86, 0xc75442f5, 0xfb9d35cf,
      0xebcdaf0c, 0x7b3e89a0, 0xd6411bd3, 0xae1e7e49, 0x00250e2d, 0x2071b35e,
      0x226800bb, 0x57b8e0af, 0x2464369b, 0xf009b91e, 0x5563911d, 0x59dfa6aa,
      0x78c14389, 0xd95a537f, 0x207d5ba2, 0x02e5b9c5, 0x83260376, 0x6295cfa9,
      0x11c81968, 0x4e734a41, 0xb3472dca, 0x7b14a94a, 0x1b510052, 0x9a532915,
      0xd60f573f, 0xbc9bc6e4, 0x2b60a476, 0x81e67400, 0x08ba6fb5, 0x571be91f,
      0xf296ec6b, 0x2a0dd915, 0xb6636521, 0xe7b9f9b6, 0xff34052e, 0xc5855664,
      0x53b02d5d, 0xa99f8fa1, 0x08ba4799, 0x6e85076a, 0x4b7a70e9, 0xb5b32944,
      0xdb75092e, 0xc4192623, 0xad6ea6b0, 0x49a7df7d, 0x9cee60b8, 0x8fedb266,
      0xecaa8c71, 0x699a17ff, 0x5664526c, 0xc2b19ee1, 0x193602a5, 0x75094c29,
      0xa0591340, 0xe4183a3e, 0x3f54989a, 0x5b429d65, 0x6b8fe4d6, 0x99f73fd6,
      0xa1d29c07, 0xefe830f5, 0x4d2d38e6, 0xf0255dc1, 0x4cdd2086, 0x8470eb26,
      0x6382e9c6, 0x021ecc5e, 0x09686b3f, 0x3ebaefc9, 0x3c971814, 0x6b6a70a1,
      0x687f3584, 0x52a0e286, 0xb79c5305, 0xaa500737, 0x3e07841c, 0x7fdeae5c,
      0x8e7d44ec, 0x5716f2b8, 0xb03ada37, 0xf0500c0d, 0xf01c1f04, 0x0200b3ff,
      0xae0cf51a, 0x3cb574b2, 0x25837a58, 0xdc0921bd, 0xd19113f9, 0x7ca92ff6,
      0x94324773, 0x22f54701, 0x3ae5e581, 0x37c2dadc, 0xc8b57634, 0x9af3dda7,
      0xa9446146, 0x0fd0030e, 0xecc8c73e, 0xa4751e41, 0xe238cd99, 0x3bea0e2f,
      0x3280bba1, 0x183eb331, 0x4e548b38, 0x4f6db908, 0x6f420d03, 0xf60a04bf,
      0x2cb81290, 0x24977c79, 0x5679b072, 0xbcaf89af, 0xde9a771f, 0xd9930810,
      0xb38bae12, 0xdccf3f2e, 0x5512721f, 0x2e6b7124, 0x501adde6, 0x9f84cd87,
      0x7a584718, 0x7408da17, 0xbc9f9abc, 0xe94b7d8c, 0xec7aec3a, 0xdb851dfa,
      0x63094366, 0xc464c3d2, 0xef1c1847, 0x3215d908, 0xdd433b37, 0x24c2ba16,
      0x12a14d43, 0x2a65c451, 0x50940002, 0x133ae4dd, 0x71dff89e, 0x10314e55,
      0x81ac77d6, 0x5f11199b, 0x043556f1, 0xd7a3c76b, 0x3c11183b, 0x5924a509,
      0xf28fe6ed, 0x97f1fbfa, 0x9ebabf2c, 0x1e153c6e, 0x86e34570, 0xeae96fb1,
      0x860e5e0a, 0x5a3e2ab3, 0x771fe71c, 0x4e3d06fa, 0x2965dcb9, 0x99e71d0f,
      0x803e89d6, 0x5266c825, 0x2e4cc978, 0x9c10b36a, 0xc6150eba, 0x94e2ea78,
      0xa5fc3c53, 0x1e0a2df4, 0xf2f74ea7, 0x361d2b3d, 0x1939260f, 0x19c27960,
      0x5223a708, 0xf71312b6, 0xebadfe6e, 0xeac31f66, 0xe3bc4595, 0xa67bc883,
      0xb17f37d1, 0x018cff28, 0xc332ddef, 0xbe6c5aa5, 0x65582185, 0x68ab9802,
      0xeecea50f, 0xdb2f953b, 0x2aef7dad, 0x5b6e2f84, 0x1521b628, 0x29076170,
      0xecdd4775, 0x619f1510, 0x13cca830, 0xeb61bd96, 0x0334fe1e, 0xaa0363cf,
      0xb5735c90, 0x4c70a239, 0xd59e9e0b, 0xcbaade14, 0xeecc86bc, 0x60622ca7,
      0x9cab5cab, 0xb2f3846e, 0x648b1eaf, 0x19bdf0ca, 0xa02369b9, 0x655abb50,
      0x40685a32, 0x3c2ab4b3, 0x319ee9d5, 0xc021b8f7, 0x9b540b19, 0x875fa099,
      0x95f7997e, 0x623d7da8, 0xf837889a, 0x97e32d77, 0x11ed935f, 0x16681281,
      0x0e358829, 0xc7e61fd6, 0x96dedfa1, 0x7858ba99, 0x57f584a5, 0x1b227263,
      0x9b83c3ff, 0x1ac24696, 0xcdb30aeb, 0x532e3054, 0x8fd948e4, 0x6dbc3128,
      0x58ebf2ef, 0x34c6ffea, 0xfe28ed61, 0xee7c3c73, 0x5d4a14d9, 0xe864b7e3,
      0x42105d14, 0x203e13e0, 0x45eee2b6, 0xa3aaabea, 0xdb6c4f15, 0xfacb4fd0,
      0xc742f442, 0xef6abbb5, 0x654f3b1d, 0x41cd2105, 0xd81e799e, 0x86854dc7,
      0xe44b476a, 0x3d816250, 0xcf62a1f2, 0x5b8d2646, 0xfc8883a0, 0xc1c7b6a3,
      0x7f1524c3, 0x69cb7492, 0x47848a0b, 0x5692b285, 0x095bbf00, 0xad19489d,
      0x1462b174, 0x23820e00, 0x58428d2a, 0x0c55f5ea, 0x1dadf43e, 0x233f7061,
      0x3372f092, 0x8d937e41, 0xd65fecf1, 0x6c223bdb, 0x7cde3759, 0xcbee7460,
      0x4085f2a7, 0xce77326e, 0xa6078084, 0x19f8509e, 0xe8efd855, 0x61d99735,
      0xa969a7aa, 0xc50c06c2, 0x5a04abfc, 0x800bcadc, 0x9e447a2e, 0xc3453484,
      0xfdd56705, 0x0e1e9ec9, 0xdb73dbd3, 0x105588cd, 0x675fda79, 0xe3674340,
      0xc5c43465, 0x713e38d8, 0x3d28f89e, 0xf16dff20, 0x153e21e7, 0x8fb03d4a,
      0xe6e39f2b, 0xdb83adf7, 0xe93d5a68, 0x948140f7, 0xf64c261c, 0x94692934,
      0x411520f7, 0x7602d4f7, 0xbcf46b2e, 0xd4a20068, 0xd4082471, 0x3320f46a,
      0x43b7d4b7, 0x500061af, 0x1e39f62e, 0x97244546, 0x14214f74, 0xbf8b8840,
      0x4d95fc1d, 0x96b591af, 0x70f4ddd3, 0x66a02f45, 0xbfbc09ec, 0x03bd9785,
      0x7fac6dd0, 0x31cb8504, 0x96eb27b3, 0x55fd3941, 0xda2547e6, 0xabca0a9a,
      0x28507825, 0x530429f4, 0x0a2c86da, 0xe9b66dfb, 0x68dc1462, 0xd7486900,
      0x680ec0a4, 0x27a18dee, 0x4f3ffea2, 0xe887ad8c, 0xb58ce006, 0x7af4d6b6,
      0xaace1e7c, 0xd3375fec, 0xce78a399, 0x406b2a42, 0x20fe9e35, 0xd9f385b9,
      0xee39d7ab, 0x3b124e8b, 0x1dc9faf7, 0x4b6d1856, 0x26a36631, 0xeae397b2,
      0x3a6efa74, 0xdd5b4332, 0x6841e7f7, 0xca7820fb, 0xfb0af54e, 0xd8feb397,
      0x454056ac, 0xba489527, 0x55533a3a, 0x20838d87, 0xfe6ba9b7, 0xd096954b,
      0x55a867bc, 0xa1159a58, 0xcca92963, 0x99e1db33, 0xa62a4a56, 0x3f3125f9,
      0x5ef47e1c, 0x9029317c, 0xfdf8e802, 0x04272f70, 0x80bb155c, 0x05282ce3,
      0x95c11548, 0xe4c66d22, 0x48c1133f, 0xc70f86dc, 0x07f9c9ee, 0x41041f0f,
      0x404779a4, 0x5d886e17, 0x325f51eb, 0xd59bc0d1, 0xf2bcc18f, 0x41113564,
      0x257b7834, 0x602a9c60, 0xdff8e8a3, 0x1f636c1b, 0x0e12b4c2, 0x02e1329e,
      0xaf664fd1, 0xcad18115, 0x6b2395e0, 0x333e92e1, 0x3b240b62, 0xeebeb922,
      0x85b2a20e, 0xe6ba0d99, 0xde720c8c, 0x2da2f728, 0xd0127845, 0x95b794fd,
      0x647d0862, 0xe7ccf5f0, 0x5449a36f, 0x877d48fa, 0xc39dfd27, 0xf33e8d1e,
      0x0a476341, 0x992eff74, 0x3a6f6eab, 0xf4f8fd37, 0xa812dc60, 0xa1ebddf8,
      0x991be14c, 0xdb6e6b0d, 0xc67b5510, 0x6d672c37, 0x2765d43b, 0xdcd0e804,
      0xf1290dc7, 0xcc00ffa3, 0xb5390f92, 0x690fed0b, 0x667b9ffb, 0xcedb7d9c,
      0xa091cf0b, 0xd9155ea3, 0xbb132f88, 0x515bad24, 0x7b9479bf, 0x763bd6eb,
      0x37392eb3, 0xcc115979, 0x8026e297, 0xf42e312d, 0x6842ada7, 0xc66a2b3b,
      0x12754ccc, 0x782ef11c, 0x6a124237, 0xb79251e7, 0x06a1bbe6, 0x4bfb6350,
      0x1a6b1018, 0x11caedfa, 0x3d25bdd8, 0xe2e1c3c9, 0x44421659, 0x0a121386,
      0xd90cec6e, 0xd5abea2a, 0x64af674e, 0xda86a85f, 0xbebfe988, 0x64e4c3fe,
      0x9dbc8057, 0xf0f7c086, 0x60787bf8, 0x6003604d, 0xd1fd8346, 0xf6381fb0,
      0x7745ae04, 0xd736fccc, 0x83426b33, 0xf01eab71, 0xb0804187, 0x3c005e5f,
      0x77a057be, 0xbde8ae24, 0x55464299, 0xbf582e61, 0x4e58f48f, 0xf2ddfda2,
      0xf474ef38, 0x8789bdc2, 0x5366f9c3, 0xc8b38e74, 0xb475f255, 0x46fcd9b9,
      0x7aeb2661, 0x8b1ddf84, 0x846a0e79, 0x915f95e2, 0x466e598e, 0x20b45770,
      0x8cd55591, 0xc902de4c, 0xb90bace1, 0xbb8205d0, 0x11a86248, 0x7574a99e,
      0xb77f19b6, 0xe0a9dc09, 0x662d09a1, 0xc4324633, 0xe85a1f02, 0x09f0be8c,
      0x4a99a025, 0x1d6efe10, 0x1ab93d1d, 0x0ba5a4df, 0xa186f20f, 0x2868f169,
      0xdcb7da83, 0x573906fe, 0xa1e2ce9b, 0x4fcd7f52, 0x50115e01, 0xa70683fa,
      0xa002b5c4, 0x0de6d027, 0x9af88c27, 0x773f8641, 0xc3604c06, 0x61a806b5,
      0xf0177a28, 0xc0f586e0, 0x006058aa, 0x30dc7d62, 0x11e69ed7, 0x2338ea63,
      0x53c2dd94, 0xc2c21634, 0xbbcbee56, 0x90bcb6de, 0xebfc7da1, 0xce591d76,
      0x6f05e409, 0x4b7c0188, 0x39720a3d, 0x7c927c24, 0x86e3725f, 0x724d9db9,
      0x1ac15bb4, 0xd39eb8fc, 0xed545578, 0x08fca5b5, 0xd83d7cd3, 0x4dad0fc4,
      0x1e50ef5e, 0xb161e6f8, 0xa28514d9, 0x6c51133c, 0x6fd5c7e7, 0x56e14ec4,
      0x362abfce, 0xddc6c837, 0xd79a3234, 0x92638212, 0x670efa8e, 0x406000e0,
      0x3a39ce37, 0xd3faf5cf, 0xabc27737, 0x5ac52d1b, 0x5cb0679e, 0x4fa33742,
      0xd3822740, 0x99bc9bbe, 0xd5118e9d, 0xbf0f7315, 0xd62d1c7e, 0xc700c47b,
      0xb78c1b6b, 0x21a19045, 0xb26eb1be, 0x6a366eb4, 0x5748ab2f, 0xbc946e79,
      0xc6a376d2, 0x6549c2c8, 0x530ff8ee, 0x468dde7d, 0xd5730a1d, 0x4cd04dc6,
      0x2939bbdb, 0xa9ba4650, 0xac9526e8, 0xbe5ee304, 0xa1fad5f0, 0x6a2d519a,
      0x63ef8ce2, 0x9a86ee22, 0xc089c2b8, 0x43242ef6, 0xa51e03aa, 0x9cf2d0a4,
      0x83c061ba, 0x9be96a4d, 0x8fe51550, 0xba645bd6, 0x2826a2f9, 0xa73a3ae1,
      0x4ba99586, 0xef5562e9, 0xc72fefd3, 0xf752f7da, 0x3f046f69, 0x77fa0a59,
      0x80e4a915, 0x87b08601, 0x9b09e6ad, 0x3b3ee593, 0xe990fd5a, 0x9e34d797,
      0x2cf0b7d9, 0x022b8b51, 0x96d5ac3a, 0x017da67d, 0xd1cf3ed6, 0x7c7d2d28,
      0x1f9f25cf, 0xadf2b89b, 0x5ad6b472, 0x5a88f54c, 0xe029ac71, 0xe019a5e6,
      0x47b0acfd, 0xed93fa9b, 0xe8d3c48d, 0x283b57cc, 0xf8d56629, 0x79132e28,
      0x785f0191, 0xed756055, 0xf7960e44, 0xe3d35e8c, 0x15056dd4, 0x88f46dba,
      0x03a16125, 0x0564f0bd, 0xc3eb9e15, 0x3c9057a2, 0x97271aec, 0xa93a072a,
      0x1b3f6d9b, 0x1e6321f5, 0xf59c66fb, 0x26dcf319, 0x7533d928, 0xb155fdf5,
      0x03563482, 0x8aba3cbb, 0x28517711, 0xc20ad9f8, 0xabcc5167, 0xccad925f,
      0x4de81751, 0x3830dc8e, 0x379d5862, 0x9320f991, 0xea7a90c2, 0xfb3e7bce,
      0x5121ce64, 0x774fbe32, 0xa8b6e37e, 0xc3293d46, 0x48de5369, 0x6413e680,
      0xa2ae0810, 0xdd6db224, 0x69852dfd, 0x09072166, 0xb39a460a, 0x6445c0dd,
      0x586cdecf, 0x1c20c8ae, 0x5bbef7dd, 0x1b588d40, 0xccd2017f, 0x6bb4e3bb,
      0xdda26a7e, 0x3a59ff45, 0x3e350a44, 0xbcb4cdd5, 0x72eacea8, 0xfa6484bb,
      0x8d6612ae, 0xbf3c6f47, 0xd29be463, 0x542f5d9e, 0xaec2771b, 0xf64e6370,
      0x740e0d8d, 0xe75b1357, 0xf8721671, 0xaf537d5d, 0x4040cb08, 0x4eb4e2cc,
      0x34d2466a, 0x0115af84, 0xe1b00428, 0x95983a1d, 0x06b89fb4, 0xce6ea048,
      0x6f3f3b82, 0x3520ab82, 0x011a1d4b, 0x277227f8, 0x611560b1, 0xe7933fdc,
      0xbb3a792b, 0x344525bd, 0xa08839e1, 0x51ce794b, 0x2f32c9b7, 0xa01fbac9,
      0xe01cc87e, 0xbcc7d1f6, 0xcf0111c3, 0xa1e8aac7, 0x1a908749, 0xd44fbd9a,
      0xd0dadecb, 0xd50ada38, 0x0339c32a, 0xc6913667, 0x8df9317c, 0xe0b12b4f,
      0xf79e59b7, 0x43f5bb3a, 0xf2d519ff, 0x27d9459c, 0xbf97222c, 0x15e6fc2a,
      0x0f91fc71, 0x9b941525, 0xfae59361, 0xceb69ceb, 0xc2a86459, 0x12baa8d1,
      0xb6c1075e, 0xe3056a0c, 0x10d25065, 0xcb03a442, 0xe0ec6e0e, 0x1698db3b,
      0x4c98a0be, 0x3278e964, 0x9f1f9532, 0xe0d392df, 0xd3a0342b, 0x8971f21e,
      0x1b0a7441, 0x4ba3348c, 0xc5be7120, 0xc37632d8, 0xdf359f8d, 0x9b992f2e,
      0xe60b6f47, 0x0fe3f11d, 0xe54cda54, 0x1edad891, 0xce6279cf, 0xcd3e7e6f,
      0x1618b166, 0xfd2c1d05, 0x848fd2c5, 0xf6fb2299, 0xf523f357, 0xa6327623,
      0x93a83531, 0x56cccd02, 0xacf08162, 0x5a75ebb5, 0x6e163697, 0x88d273cc,
      0xde966292, 0x81b949d0, 0x4c50901b, 0x71c65614, 0xe6c6c7bd, 0x327a140a,
      0x45e1d006, 0xc3f27b9a, 0xc9aa53fd, 0x62a80f00, 0xbb25bfe2, 0x35bdd2f6,
      0x71126905, 0xb2040222, 0xb6cbcf7c, 0xcd769c2b, 0x53113ec0, 0x1640e3d3,
      0x38abbd60, 0x2547adf0, 0xba38209c, 0xf746ce76, 0x77afa1c5, 0x20756060,
      0x85cbfe4e, 0x8ae88dd8, 0x7aaaf9b0, 0x4cf9aa7e, 0x1948c25c, 0x02fb8a8c,
      0x01c36ae4, 0xd6ebe1f9, 0x90d4f869, 0xa65cdea0, 0x3f09252d, 0xc208e69f,
      0xb74e6132, 0xce77e25b, 0x578fdfe3, 0x3ac372e6,
    ];

    /**
     * @type {Array.<number>}
     * @const
     * @inner
     */
    var C_ORIG = [
      0x4f727068, 0x65616e42, 0x65686f6c, 0x64657253, 0x63727944, 0x6f756274,
    ];

    /**
     * @param {Array.<number>} lr
     * @param {number} off
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @returns {Array.<number>}
     * @inner
     */
    function _encipher(lr, off, P, S) {
      // This is our bottleneck: 1714/1905 ticks / 90% - see profile.txt
      var n,
        l = lr[off],
        r = lr[off + 1];
      l ^= P[0];

      /*
      for (var i=0, k=BLOWFISH_NUM_ROUNDS-2; i<=k;)
          // Feistel substitution on left word
          n  = S[l >>> 24],
          n += S[0x100 | ((l >> 16) & 0xff)],
          n ^= S[0x200 | ((l >> 8) & 0xff)],
          n += S[0x300 | (l & 0xff)],
          r ^= n ^ P[++i],
          // Feistel substitution on right word
          n  = S[r >>> 24],
          n += S[0x100 | ((r >> 16) & 0xff)],
          n ^= S[0x200 | ((r >> 8) & 0xff)],
          n += S[0x300 | (r & 0xff)],
          l ^= n ^ P[++i];
      */

      //The following is an unrolled version of the above loop.
      //Iteration 0
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[1];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[2];
      //Iteration 1
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[3];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[4];
      //Iteration 2
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[5];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[6];
      //Iteration 3
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[7];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[8];
      //Iteration 4
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[9];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[10];
      //Iteration 5
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[11];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[12];
      //Iteration 6
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[13];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[14];
      //Iteration 7
      n = S[l >>> 24];
      n += S[0x100 | ((l >> 16) & 0xff)];
      n ^= S[0x200 | ((l >> 8) & 0xff)];
      n += S[0x300 | (l & 0xff)];
      r ^= n ^ P[15];
      n = S[r >>> 24];
      n += S[0x100 | ((r >> 16) & 0xff)];
      n ^= S[0x200 | ((r >> 8) & 0xff)];
      n += S[0x300 | (r & 0xff)];
      l ^= n ^ P[16];
      lr[off] = r ^ P[BLOWFISH_NUM_ROUNDS + 1];
      lr[off + 1] = l;
      return lr;
    }

    /**
     * @param {Array.<number>} data
     * @param {number} offp
     * @returns {{key: number, offp: number}}
     * @inner
     */
    function _streamtoword(data, offp) {
      for (var i = 0, word = 0; i < 4; ++i)
        (word = (word << 8) | (data[offp] & 0xff)),
          (offp = (offp + 1) % data.length);
      return {
        key: word,
        offp: offp,
      };
    }

    /**
     * @param {Array.<number>} key
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @inner
     */
    function _key(key, P, S) {
      var offset = 0,
        lr = [0, 0],
        plen = P.length,
        slen = S.length,
        sw;
      for (var i = 0; i < plen; i++)
        (sw = _streamtoword(key, offset)),
          (offset = sw.offp),
          (P[i] = P[i] ^ sw.key);
      for (i = 0; i < plen; i += 2)
        (lr = _encipher(lr, 0, P, S)), (P[i] = lr[0]), (P[i + 1] = lr[1]);
      for (i = 0; i < slen; i += 2)
        (lr = _encipher(lr, 0, P, S)), (S[i] = lr[0]), (S[i + 1] = lr[1]);
    }

    /**
     * Expensive key schedule Blowfish.
     * @param {Array.<number>} data
     * @param {Array.<number>} key
     * @param {Array.<number>} P
     * @param {Array.<number>} S
     * @inner
     */
    function _ekskey(data, key, P, S) {
      var offp = 0,
        lr = [0, 0],
        plen = P.length,
        slen = S.length,
        sw;
      for (var i = 0; i < plen; i++)
        (sw = _streamtoword(key, offp)),
          (offp = sw.offp),
          (P[i] = P[i] ^ sw.key);
      offp = 0;
      for (i = 0; i < plen; i += 2)
        (sw = _streamtoword(data, offp)),
          (offp = sw.offp),
          (lr[0] ^= sw.key),
          (sw = _streamtoword(data, offp)),
          (offp = sw.offp),
          (lr[1] ^= sw.key),
          (lr = _encipher(lr, 0, P, S)),
          (P[i] = lr[0]),
          (P[i + 1] = lr[1]);
      for (i = 0; i < slen; i += 2)
        (sw = _streamtoword(data, offp)),
          (offp = sw.offp),
          (lr[0] ^= sw.key),
          (sw = _streamtoword(data, offp)),
          (offp = sw.offp),
          (lr[1] ^= sw.key),
          (lr = _encipher(lr, 0, P, S)),
          (S[i] = lr[0]),
          (S[i + 1] = lr[1]);
    }

    /**
     * Internaly crypts a string.
     * @param {Array.<number>} b Bytes to crypt
     * @param {Array.<number>} salt Salt bytes to use
     * @param {number} rounds Number of rounds
     * @param {function(Error, Array.<number>=)=} callback Callback receiving the error, if any, and the resulting bytes. If
     *  omitted, the operation will be performed synchronously.
     *  @param {function(number)=} progressCallback Callback called with the current progress
     * @returns {!Array.<number>|undefined} Resulting bytes if callback has been omitted, otherwise `undefined`
     * @inner
     */
    function _crypt(b, salt, rounds, callback, progressCallback) {
      var cdata = C_ORIG.slice(),
        clen = cdata.length,
        err;

      // Validate
      if (rounds < 4 || rounds > 31) {
        err = Error("Illegal number of rounds (4-31): " + rounds);
        if (callback) {
          nextTick(callback.bind(this, err));
          return;
        } else throw err;
      }
      if (salt.length !== BCRYPT_SALT_LEN) {
        err = Error(
          "Illegal salt length: " + salt.length + " != " + BCRYPT_SALT_LEN,
        );
        if (callback) {
          nextTick(callback.bind(this, err));
          return;
        } else throw err;
      }
      rounds = (1 << rounds) >>> 0;
      var P,
        S,
        i = 0,
        j;

      //Use typed arrays when available - huge speedup!
      if (typeof Int32Array === "function") {
        P = new Int32Array(P_ORIG);
        S = new Int32Array(S_ORIG);
      } else {
        P = P_ORIG.slice();
        S = S_ORIG.slice();
      }
      _ekskey(salt, b, P, S);

      /**
       * Calcualtes the next round.
       * @returns {Array.<number>|undefined} Resulting array if callback has been omitted, otherwise `undefined`
       * @inner
       */
      function next() {
        if (progressCallback) progressCallback(i / rounds);
        if (i < rounds) {
          var start = Date.now();
          for (; i < rounds; ) {
            i = i + 1;
            _key(b, P, S);
            _key(salt, P, S);
            if (Date.now() - start > MAX_EXECUTION_TIME) break;
          }
        } else {
          for (i = 0; i < 64; i++)
            for (j = 0; j < clen >> 1; j++) _encipher(cdata, j << 1, P, S);
          var ret = [];
          for (i = 0; i < clen; i++)
            ret.push(((cdata[i] >> 24) & 0xff) >>> 0),
              ret.push(((cdata[i] >> 16) & 0xff) >>> 0),
              ret.push(((cdata[i] >> 8) & 0xff) >>> 0),
              ret.push((cdata[i] & 0xff) >>> 0);
          if (callback) {
            callback(null, ret);
            return;
          } else return ret;
        }
        if (callback) nextTick(next);
      }

      // Async
      if (typeof callback !== "undefined") {
        next();

        // Sync
      } else {
        var res;
        while (true)
          if (typeof (res = next()) !== "undefined") return res || [];
      }
    }

    /**
     * Internally hashes a password.
     * @param {string} password Password to hash
     * @param {?string} salt Salt to use, actually never null
     * @param {function(Error, string=)=} callback Callback receiving the error, if any, and the resulting hash. If omitted,
     *  hashing is performed synchronously.
     *  @param {function(number)=} progressCallback Callback called with the current progress
     * @returns {string|undefined} Resulting hash if callback has been omitted, otherwise `undefined`
     * @inner
     */
    function _hash(password, salt, callback, progressCallback) {
      var err;
      if (typeof password !== "string" || typeof salt !== "string") {
        err = Error("Invalid string / salt: Not a string");
        if (callback) {
          nextTick(callback.bind(this, err));
          return;
        } else throw err;
      }

      // Validate the salt
      var minor, offset;
      if (salt.charAt(0) !== "$" || salt.charAt(1) !== "2") {
        err = Error("Invalid salt version: " + salt.substring(0, 2));
        if (callback) {
          nextTick(callback.bind(this, err));
          return;
        } else throw err;
      }
      if (salt.charAt(2) === "$")
        (minor = String.fromCharCode(0)), (offset = 3);
      else {
        minor = salt.charAt(2);
        if (
          (minor !== "a" && minor !== "b" && minor !== "y") ||
          salt.charAt(3) !== "$"
        ) {
          err = Error("Invalid salt revision: " + salt.substring(2, 4));
          if (callback) {
            nextTick(callback.bind(this, err));
            return;
          } else throw err;
        }
        offset = 4;
      }

      // Extract number of rounds
      if (salt.charAt(offset + 2) > "$") {
        err = Error("Missing salt rounds");
        if (callback) {
          nextTick(callback.bind(this, err));
          return;
        } else throw err;
      }
      var r1 = parseInt(salt.substring(offset, offset + 1), 10) * 10,
        r2 = parseInt(salt.substring(offset + 1, offset + 2), 10),
        rounds = r1 + r2,
        real_salt = salt.substring(offset + 3, offset + 25);
      password += minor >= "a" ? "\x00" : "";
      var passwordb = utf8Array(password),
        saltb = base64_decode(real_salt, BCRYPT_SALT_LEN);

      /**
       * Finishes hashing.
       * @param {Array.<number>} bytes Byte array
       * @returns {string}
       * @inner
       */
      function finish(bytes) {
        var res = [];
        res.push("$2");
        if (minor >= "a") res.push(minor);
        res.push("$");
        if (rounds < 10) res.push("0");
        res.push(rounds.toString());
        res.push("$");
        res.push(base64_encode(saltb, saltb.length));
        res.push(base64_encode(bytes, C_ORIG.length * 4 - 1));
        return res.join("");
      }

      // Sync
      if (typeof callback == "undefined")
        return finish(_crypt(passwordb, saltb, rounds));
      // Async
      else {
        _crypt(
          passwordb,
          saltb,
          rounds,
          function (err, bytes) {
            if (err) callback(err, null);
            else callback(null, finish(bytes));
          },
          progressCallback,
        );
      }
    }

    /**
     * Encodes a byte array to base64 with up to len bytes of input, using the custom bcrypt alphabet.
     * @function
     * @param {!Array.<number>} bytes Byte array
     * @param {number} length Maximum input length
     * @returns {string}
     */
    function encodeBase64(bytes, length) {
      return base64_encode(bytes, length);
    }

    /**
     * Decodes a base64 encoded string to up to len bytes of output, using the custom bcrypt alphabet.
     * @function
     * @param {string} string String to decode
     * @param {number} length Maximum output length
     * @returns {!Array.<number>}
     */
    function decodeBase64(string, length) {
      return base64_decode(string, length);
    }
    var _default = (_exports.default = {
      setRandomFallback,
      genSaltSync,
      genSalt,
      hashSync,
      hash,
      compareSync,
      compare,
      getRounds,
      getSalt,
      truncates,
      encodeBase64,
      decodeBase64,
    });
  },
);

;/*# License

[The MIT License (MIT)](http://opensource.org/licenses/MIT)

Copyright (c) 2009-2013 Jeff Mott  
Copyright (c) 2013-2016 Evan Vosberg

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/**
 * Minified by jsDelivr using Terser v5.39.0.
 * Original file: /npm/crypto-js@4.2.0/crypto-js.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(t,e){"object"==typeof exports?module.exports=exports=e():"function"==typeof define&&define.amd?define([],e):t.CryptoJS=e()}(this,(function(){var t,e,r,i,n,o,s,a,c=c||function(t){var e;if("undefined"!=typeof window&&window.crypto&&(e=window.crypto),"undefined"!=typeof self&&self.crypto&&(e=self.crypto),"undefined"!=typeof globalThis&&globalThis.crypto&&(e=globalThis.crypto),!e&&"undefined"!=typeof window&&window.msCrypto&&(e=window.msCrypto),!e&&"undefined"!=typeof global&&global.crypto&&(e=global.crypto),!e&&"function"==typeof require)try{e=require("crypto")}catch(t){}var r=function(){if(e){if("function"==typeof e.getRandomValues)try{return e.getRandomValues(new Uint32Array(1))[0]}catch(t){}if("function"==typeof e.randomBytes)try{return e.randomBytes(4).readInt32LE()}catch(t){}}throw new Error("Native crypto module could not be used to get secure random number.")},i=Object.create||function(){function t(){}return function(e){var r;return t.prototype=e,r=new t,t.prototype=null,r}}(),n={},o=n.lib={},s=o.Base={extend:function(t){var e=i(this);return t&&e.mixIn(t),e.hasOwnProperty("init")&&this.init!==e.init||(e.init=function(){e.$super.init.apply(this,arguments)}),e.init.prototype=e,e.$super=this,e},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var e in t)t.hasOwnProperty(e)&&(this[e]=t[e]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},a=o.WordArray=s.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=null!=e?e:4*t.length},toString:function(t){return(t||h).stringify(this)},concat:function(t){var e=this.words,r=t.words,i=this.sigBytes,n=t.sigBytes;if(this.clamp(),i%4)for(var o=0;o<n;o++){var s=r[o>>>2]>>>24-o%4*8&255;e[i+o>>>2]|=s<<24-(i+o)%4*8}else for(var a=0;a<n;a+=4)e[i+a>>>2]=r[a>>>2];return this.sigBytes+=n,this},clamp:function(){var e=this.words,r=this.sigBytes;e[r>>>2]&=4294967295<<32-r%4*8,e.length=t.ceil(r/4)},clone:function(){var t=s.clone.call(this);return t.words=this.words.slice(0),t},random:function(t){for(var e=[],i=0;i<t;i+=4)e.push(r());return new a.init(e,t)}}),c=n.enc={},h=c.Hex={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],n=0;n<r;n++){var o=e[n>>>2]>>>24-n%4*8&255;i.push((o>>>4).toString(16)),i.push((15&o).toString(16))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i+=2)r[i>>>3]|=parseInt(t.substr(i,2),16)<<24-i%8*4;return new a.init(r,e/2)}},l=c.Latin1={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],n=0;n<r;n++){var o=e[n>>>2]>>>24-n%4*8&255;i.push(String.fromCharCode(o))}return i.join("")},parse:function(t){for(var e=t.length,r=[],i=0;i<e;i++)r[i>>>2]|=(255&t.charCodeAt(i))<<24-i%4*8;return new a.init(r,e)}},f=c.Utf8={stringify:function(t){try{return decodeURIComponent(escape(l.stringify(t)))}catch(t){throw new Error("Malformed UTF-8 data")}},parse:function(t){return l.parse(unescape(encodeURIComponent(t)))}},u=o.BufferedBlockAlgorithm=s.extend({reset:function(){this._data=new a.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=f.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(e){var r,i=this._data,n=i.words,o=i.sigBytes,s=this.blockSize,c=o/(4*s),h=(c=e?t.ceil(c):t.max((0|c)-this._minBufferSize,0))*s,l=t.min(4*h,o);if(h){for(var f=0;f<h;f+=s)this._doProcessBlock(n,f);r=n.splice(0,h),i.sigBytes-=l}return new a.init(r,l)},clone:function(){var t=s.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0}),d=(o.Hasher=u.extend({cfg:s.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){u.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(t){return function(e,r){return new t.init(r).finalize(e)}},_createHmacHelper:function(t){return function(e,r){return new d.HMAC.init(t,r).finalize(e)}}}),n.algo={});return n}(Math);return e=(t=c).lib,r=e.Base,i=e.WordArray,(n=t.x64={}).Word=r.extend({init:function(t,e){this.high=t,this.low=e}}),n.WordArray=r.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=null!=e?e:8*t.length},toX32:function(){for(var t=this.words,e=t.length,r=[],n=0;n<e;n++){var o=t[n];r.push(o.high),r.push(o.low)}return i.create(r,this.sigBytes)},clone:function(){for(var t=r.clone.call(this),e=t.words=this.words.slice(0),i=e.length,n=0;n<i;n++)e[n]=e[n].clone();return t}}),function(){if("function"==typeof ArrayBuffer){var t=c.lib.WordArray,e=t.init,r=t.init=function(t){if(t instanceof ArrayBuffer&&(t=new Uint8Array(t)),(t instanceof Int8Array||"undefined"!=typeof Uint8ClampedArray&&t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof Float32Array||t instanceof Float64Array)&&(t=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),t instanceof Uint8Array){for(var r=t.byteLength,i=[],n=0;n<r;n++)i[n>>>2]|=t[n]<<24-n%4*8;e.call(this,i,r)}else e.apply(this,arguments)};r.prototype=t}}(),function(){var t=c,e=t.lib.WordArray,r=t.enc;r.Utf16=r.Utf16BE={stringify:function(t){for(var e=t.words,r=t.sigBytes,i=[],n=0;n<r;n+=2){var o=e[n>>>2]>>>16-n%4*8&65535;i.push(String.fromCharCode(o))}return i.join("")},parse:function(t){for(var r=t.length,i=[],n=0;n<r;n++)i[n>>>1]|=t.charCodeAt(n)<<16-n%2*16;return e.create(i,2*r)}};function i(t){return t<<8&4278255360|t>>>8&16711935}r.Utf16LE={stringify:function(t){for(var e=t.words,r=t.sigBytes,n=[],o=0;o<r;o+=2){var s=i(e[o>>>2]>>>16-o%4*8&65535);n.push(String.fromCharCode(s))}return n.join("")},parse:function(t){for(var r=t.length,n=[],o=0;o<r;o++)n[o>>>1]|=i(t.charCodeAt(o)<<16-o%2*16);return e.create(n,2*r)}}}(),function(){var t=c,e=t.lib.WordArray;t.enc.Base64={stringify:function(t){var e=t.words,r=t.sigBytes,i=this._map;t.clamp();for(var n=[],o=0;o<r;o+=3)for(var s=(e[o>>>2]>>>24-o%4*8&255)<<16|(e[o+1>>>2]>>>24-(o+1)%4*8&255)<<8|e[o+2>>>2]>>>24-(o+2)%4*8&255,a=0;a<4&&o+.75*a<r;a++)n.push(i.charAt(s>>>6*(3-a)&63));var c=i.charAt(64);if(c)for(;n.length%4;)n.push(c);return n.join("")},parse:function(t){var r=t.length,i=this._map,n=this._reverseMap;if(!n){n=this._reverseMap=[];for(var o=0;o<i.length;o++)n[i.charCodeAt(o)]=o}var s=i.charAt(64);if(s){var a=t.indexOf(s);-1!==a&&(r=a)}return function(t,r,i){for(var n=[],o=0,s=0;s<r;s++)if(s%4){var a=i[t.charCodeAt(s-1)]<<s%4*2|i[t.charCodeAt(s)]>>>6-s%4*2;n[o>>>2]|=a<<24-o%4*8,o++}return e.create(n,o)}(t,r,n)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}}(),function(){var t=c,e=t.lib.WordArray;t.enc.Base64url={stringify:function(t,e){void 0===e&&(e=!0);var r=t.words,i=t.sigBytes,n=e?this._safe_map:this._map;t.clamp();for(var o=[],s=0;s<i;s+=3)for(var a=(r[s>>>2]>>>24-s%4*8&255)<<16|(r[s+1>>>2]>>>24-(s+1)%4*8&255)<<8|r[s+2>>>2]>>>24-(s+2)%4*8&255,c=0;c<4&&s+.75*c<i;c++)o.push(n.charAt(a>>>6*(3-c)&63));var h=n.charAt(64);if(h)for(;o.length%4;)o.push(h);return o.join("")},parse:function(t,r){void 0===r&&(r=!0);var i=t.length,n=r?this._safe_map:this._map,o=this._reverseMap;if(!o){o=this._reverseMap=[];for(var s=0;s<n.length;s++)o[n.charCodeAt(s)]=s}var a=n.charAt(64);if(a){var c=t.indexOf(a);-1!==c&&(i=c)}return function(t,r,i){for(var n=[],o=0,s=0;s<r;s++)if(s%4){var a=i[t.charCodeAt(s-1)]<<s%4*2|i[t.charCodeAt(s)]>>>6-s%4*2;n[o>>>2]|=a<<24-o%4*8,o++}return e.create(n,o)}(t,i,o)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",_safe_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"}}(),function(t){var e=c,r=e.lib,i=r.WordArray,n=r.Hasher,o=e.algo,s=[];!function(){for(var e=0;e<64;e++)s[e]=4294967296*t.abs(t.sin(e+1))|0}();var a=o.MD5=n.extend({_doReset:function(){this._hash=new i.init([1732584193,4023233417,2562383102,271733878])},_doProcessBlock:function(t,e){for(var r=0;r<16;r++){var i=e+r,n=t[i];t[i]=16711935&(n<<8|n>>>24)|4278255360&(n<<24|n>>>8)}var o=this._hash.words,a=t[e+0],c=t[e+1],d=t[e+2],p=t[e+3],_=t[e+4],v=t[e+5],y=t[e+6],g=t[e+7],B=t[e+8],w=t[e+9],k=t[e+10],x=t[e+11],b=t[e+12],m=t[e+13],S=t[e+14],A=t[e+15],z=o[0],H=o[1],C=o[2],R=o[3];z=h(z,H,C,R,a,7,s[0]),R=h(R,z,H,C,c,12,s[1]),C=h(C,R,z,H,d,17,s[2]),H=h(H,C,R,z,p,22,s[3]),z=h(z,H,C,R,_,7,s[4]),R=h(R,z,H,C,v,12,s[5]),C=h(C,R,z,H,y,17,s[6]),H=h(H,C,R,z,g,22,s[7]),z=h(z,H,C,R,B,7,s[8]),R=h(R,z,H,C,w,12,s[9]),C=h(C,R,z,H,k,17,s[10]),H=h(H,C,R,z,x,22,s[11]),z=h(z,H,C,R,b,7,s[12]),R=h(R,z,H,C,m,12,s[13]),C=h(C,R,z,H,S,17,s[14]),z=l(z,H=h(H,C,R,z,A,22,s[15]),C,R,c,5,s[16]),R=l(R,z,H,C,y,9,s[17]),C=l(C,R,z,H,x,14,s[18]),H=l(H,C,R,z,a,20,s[19]),z=l(z,H,C,R,v,5,s[20]),R=l(R,z,H,C,k,9,s[21]),C=l(C,R,z,H,A,14,s[22]),H=l(H,C,R,z,_,20,s[23]),z=l(z,H,C,R,w,5,s[24]),R=l(R,z,H,C,S,9,s[25]),C=l(C,R,z,H,p,14,s[26]),H=l(H,C,R,z,B,20,s[27]),z=l(z,H,C,R,m,5,s[28]),R=l(R,z,H,C,d,9,s[29]),C=l(C,R,z,H,g,14,s[30]),z=f(z,H=l(H,C,R,z,b,20,s[31]),C,R,v,4,s[32]),R=f(R,z,H,C,B,11,s[33]),C=f(C,R,z,H,x,16,s[34]),H=f(H,C,R,z,S,23,s[35]),z=f(z,H,C,R,c,4,s[36]),R=f(R,z,H,C,_,11,s[37]),C=f(C,R,z,H,g,16,s[38]),H=f(H,C,R,z,k,23,s[39]),z=f(z,H,C,R,m,4,s[40]),R=f(R,z,H,C,a,11,s[41]),C=f(C,R,z,H,p,16,s[42]),H=f(H,C,R,z,y,23,s[43]),z=f(z,H,C,R,w,4,s[44]),R=f(R,z,H,C,b,11,s[45]),C=f(C,R,z,H,A,16,s[46]),z=u(z,H=f(H,C,R,z,d,23,s[47]),C,R,a,6,s[48]),R=u(R,z,H,C,g,10,s[49]),C=u(C,R,z,H,S,15,s[50]),H=u(H,C,R,z,v,21,s[51]),z=u(z,H,C,R,b,6,s[52]),R=u(R,z,H,C,p,10,s[53]),C=u(C,R,z,H,k,15,s[54]),H=u(H,C,R,z,c,21,s[55]),z=u(z,H,C,R,B,6,s[56]),R=u(R,z,H,C,A,10,s[57]),C=u(C,R,z,H,y,15,s[58]),H=u(H,C,R,z,m,21,s[59]),z=u(z,H,C,R,_,6,s[60]),R=u(R,z,H,C,x,10,s[61]),C=u(C,R,z,H,d,15,s[62]),H=u(H,C,R,z,w,21,s[63]),o[0]=o[0]+z|0,o[1]=o[1]+H|0,o[2]=o[2]+C|0,o[3]=o[3]+R|0},_doFinalize:function(){var e=this._data,r=e.words,i=8*this._nDataBytes,n=8*e.sigBytes;r[n>>>5]|=128<<24-n%32;var o=t.floor(i/4294967296),s=i;r[15+(n+64>>>9<<4)]=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8),r[14+(n+64>>>9<<4)]=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),e.sigBytes=4*(r.length+1),this._process();for(var a=this._hash,c=a.words,h=0;h<4;h++){var l=c[h];c[h]=16711935&(l<<8|l>>>24)|4278255360&(l<<24|l>>>8)}return a},clone:function(){var t=n.clone.call(this);return t._hash=this._hash.clone(),t}});function h(t,e,r,i,n,o,s){var a=t+(e&r|~e&i)+n+s;return(a<<o|a>>>32-o)+e}function l(t,e,r,i,n,o,s){var a=t+(e&i|r&~i)+n+s;return(a<<o|a>>>32-o)+e}function f(t,e,r,i,n,o,s){var a=t+(e^r^i)+n+s;return(a<<o|a>>>32-o)+e}function u(t,e,r,i,n,o,s){var a=t+(r^(e|~i))+n+s;return(a<<o|a>>>32-o)+e}e.MD5=n._createHelper(a),e.HmacMD5=n._createHmacHelper(a)}(Math),function(){var t=c,e=t.lib,r=e.WordArray,i=e.Hasher,n=t.algo,o=[],s=n.SHA1=i.extend({_doReset:function(){this._hash=new r.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(t,e){for(var r=this._hash.words,i=r[0],n=r[1],s=r[2],a=r[3],c=r[4],h=0;h<80;h++){if(h<16)o[h]=0|t[e+h];else{var l=o[h-3]^o[h-8]^o[h-14]^o[h-16];o[h]=l<<1|l>>>31}var f=(i<<5|i>>>27)+c+o[h];f+=h<20?1518500249+(n&s|~n&a):h<40?1859775393+(n^s^a):h<60?(n&s|n&a|s&a)-1894007588:(n^s^a)-899497514,c=a,a=s,s=n<<30|n>>>2,n=i,i=f}r[0]=r[0]+i|0,r[1]=r[1]+n|0,r[2]=r[2]+s|0,r[3]=r[3]+a|0,r[4]=r[4]+c|0},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;return e[i>>>5]|=128<<24-i%32,e[14+(i+64>>>9<<4)]=Math.floor(r/4294967296),e[15+(i+64>>>9<<4)]=r,t.sigBytes=4*e.length,this._process(),this._hash},clone:function(){var t=i.clone.call(this);return t._hash=this._hash.clone(),t}});t.SHA1=i._createHelper(s),t.HmacSHA1=i._createHmacHelper(s)}(),function(t){var e=c,r=e.lib,i=r.WordArray,n=r.Hasher,o=e.algo,s=[],a=[];!function(){function e(e){for(var r=t.sqrt(e),i=2;i<=r;i++)if(!(e%i))return!1;return!0}function r(t){return 4294967296*(t-(0|t))|0}for(var i=2,n=0;n<64;)e(i)&&(n<8&&(s[n]=r(t.pow(i,.5))),a[n]=r(t.pow(i,1/3)),n++),i++}();var h=[],l=o.SHA256=n.extend({_doReset:function(){this._hash=new i.init(s.slice(0))},_doProcessBlock:function(t,e){for(var r=this._hash.words,i=r[0],n=r[1],o=r[2],s=r[3],c=r[4],l=r[5],f=r[6],u=r[7],d=0;d<64;d++){if(d<16)h[d]=0|t[e+d];else{var p=h[d-15],_=(p<<25|p>>>7)^(p<<14|p>>>18)^p>>>3,v=h[d-2],y=(v<<15|v>>>17)^(v<<13|v>>>19)^v>>>10;h[d]=_+h[d-7]+y+h[d-16]}var g=i&n^i&o^n&o,B=(i<<30|i>>>2)^(i<<19|i>>>13)^(i<<10|i>>>22),w=u+((c<<26|c>>>6)^(c<<21|c>>>11)^(c<<7|c>>>25))+(c&l^~c&f)+a[d]+h[d];u=f,f=l,l=c,c=s+w|0,s=o,o=n,n=i,i=w+(B+g)|0}r[0]=r[0]+i|0,r[1]=r[1]+n|0,r[2]=r[2]+o|0,r[3]=r[3]+s|0,r[4]=r[4]+c|0,r[5]=r[5]+l|0,r[6]=r[6]+f|0,r[7]=r[7]+u|0},_doFinalize:function(){var e=this._data,r=e.words,i=8*this._nDataBytes,n=8*e.sigBytes;return r[n>>>5]|=128<<24-n%32,r[14+(n+64>>>9<<4)]=t.floor(i/4294967296),r[15+(n+64>>>9<<4)]=i,e.sigBytes=4*r.length,this._process(),this._hash},clone:function(){var t=n.clone.call(this);return t._hash=this._hash.clone(),t}});e.SHA256=n._createHelper(l),e.HmacSHA256=n._createHmacHelper(l)}(Math),function(){var t=c,e=t.lib.WordArray,r=t.algo,i=r.SHA256,n=r.SHA224=i.extend({_doReset:function(){this._hash=new e.init([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428])},_doFinalize:function(){var t=i._doFinalize.call(this);return t.sigBytes-=4,t}});t.SHA224=i._createHelper(n),t.HmacSHA224=i._createHmacHelper(n)}(),function(){var t=c,e=t.lib.Hasher,r=t.x64,i=r.Word,n=r.WordArray,o=t.algo;function s(){return i.create.apply(i,arguments)}var a=[s(1116352408,3609767458),s(1899447441,602891725),s(3049323471,3964484399),s(3921009573,2173295548),s(961987163,4081628472),s(1508970993,3053834265),s(2453635748,2937671579),s(2870763221,3664609560),s(3624381080,2734883394),s(310598401,1164996542),s(607225278,1323610764),s(1426881987,3590304994),s(1925078388,4068182383),s(2162078206,991336113),s(2614888103,633803317),s(3248222580,3479774868),s(3835390401,2666613458),s(4022224774,944711139),s(264347078,2341262773),s(604807628,2007800933),s(770255983,1495990901),s(1249150122,1856431235),s(1555081692,3175218132),s(1996064986,2198950837),s(2554220882,3999719339),s(2821834349,766784016),s(2952996808,2566594879),s(3210313671,3203337956),s(3336571891,1034457026),s(3584528711,2466948901),s(113926993,3758326383),s(338241895,168717936),s(666307205,1188179964),s(773529912,1546045734),s(1294757372,1522805485),s(1396182291,2643833823),s(1695183700,2343527390),s(1986661051,1014477480),s(2177026350,1206759142),s(2456956037,344077627),s(2730485921,1290863460),s(2820302411,3158454273),s(3259730800,3505952657),s(3345764771,106217008),s(3516065817,3606008344),s(3600352804,1432725776),s(4094571909,1467031594),s(275423344,851169720),s(430227734,3100823752),s(506948616,1363258195),s(659060556,3750685593),s(883997877,3785050280),s(958139571,3318307427),s(1322822218,3812723403),s(1537002063,2003034995),s(1747873779,3602036899),s(1955562222,1575990012),s(2024104815,1125592928),s(2227730452,2716904306),s(2361852424,442776044),s(2428436474,593698344),s(2756734187,3733110249),s(3204031479,2999351573),s(3329325298,3815920427),s(3391569614,3928383900),s(3515267271,566280711),s(3940187606,3454069534),s(4118630271,4000239992),s(116418474,1914138554),s(174292421,2731055270),s(289380356,3203993006),s(460393269,320620315),s(685471733,587496836),s(852142971,1086792851),s(1017036298,365543100),s(1126000580,2618297676),s(1288033470,3409855158),s(1501505948,4234509866),s(1607167915,987167468),s(1816402316,1246189591)],h=[];!function(){for(var t=0;t<80;t++)h[t]=s()}();var l=o.SHA512=e.extend({_doReset:function(){this._hash=new n.init([new i.init(1779033703,4089235720),new i.init(3144134277,2227873595),new i.init(1013904242,4271175723),new i.init(2773480762,1595750129),new i.init(1359893119,2917565137),new i.init(2600822924,725511199),new i.init(528734635,4215389547),new i.init(1541459225,327033209)])},_doProcessBlock:function(t,e){for(var r=this._hash.words,i=r[0],n=r[1],o=r[2],s=r[3],c=r[4],l=r[5],f=r[6],u=r[7],d=i.high,p=i.low,_=n.high,v=n.low,y=o.high,g=o.low,B=s.high,w=s.low,k=c.high,x=c.low,b=l.high,m=l.low,S=f.high,A=f.low,z=u.high,H=u.low,C=d,R=p,D=_,E=v,M=y,P=g,F=B,W=w,O=k,I=x,U=b,K=m,X=S,L=A,j=z,T=H,N=0;N<80;N++){var q,Z,V=h[N];if(N<16)Z=V.high=0|t[e+2*N],q=V.low=0|t[e+2*N+1];else{var G=h[N-15],J=G.high,Q=G.low,Y=(J>>>1|Q<<31)^(J>>>8|Q<<24)^J>>>7,$=(Q>>>1|J<<31)^(Q>>>8|J<<24)^(Q>>>7|J<<25),tt=h[N-2],et=tt.high,rt=tt.low,it=(et>>>19|rt<<13)^(et<<3|rt>>>29)^et>>>6,nt=(rt>>>19|et<<13)^(rt<<3|et>>>29)^(rt>>>6|et<<26),ot=h[N-7],st=ot.high,at=ot.low,ct=h[N-16],ht=ct.high,lt=ct.low;Z=(Z=(Z=Y+st+((q=$+at)>>>0<$>>>0?1:0))+it+((q+=nt)>>>0<nt>>>0?1:0))+ht+((q+=lt)>>>0<lt>>>0?1:0),V.high=Z,V.low=q}var ft,ut=O&U^~O&X,dt=I&K^~I&L,pt=C&D^C&M^D&M,_t=R&E^R&P^E&P,vt=(C>>>28|R<<4)^(C<<30|R>>>2)^(C<<25|R>>>7),yt=(R>>>28|C<<4)^(R<<30|C>>>2)^(R<<25|C>>>7),gt=(O>>>14|I<<18)^(O>>>18|I<<14)^(O<<23|I>>>9),Bt=(I>>>14|O<<18)^(I>>>18|O<<14)^(I<<23|O>>>9),wt=a[N],kt=wt.high,xt=wt.low,bt=j+gt+((ft=T+Bt)>>>0<T>>>0?1:0),mt=yt+_t;j=X,T=L,X=U,L=K,U=O,K=I,O=F+(bt=(bt=(bt=bt+ut+((ft=ft+dt)>>>0<dt>>>0?1:0))+kt+((ft=ft+xt)>>>0<xt>>>0?1:0))+Z+((ft=ft+q)>>>0<q>>>0?1:0))+((I=W+ft|0)>>>0<W>>>0?1:0)|0,F=M,W=P,M=D,P=E,D=C,E=R,C=bt+(vt+pt+(mt>>>0<yt>>>0?1:0))+((R=ft+mt|0)>>>0<ft>>>0?1:0)|0}p=i.low=p+R,i.high=d+C+(p>>>0<R>>>0?1:0),v=n.low=v+E,n.high=_+D+(v>>>0<E>>>0?1:0),g=o.low=g+P,o.high=y+M+(g>>>0<P>>>0?1:0),w=s.low=w+W,s.high=B+F+(w>>>0<W>>>0?1:0),x=c.low=x+I,c.high=k+O+(x>>>0<I>>>0?1:0),m=l.low=m+K,l.high=b+U+(m>>>0<K>>>0?1:0),A=f.low=A+L,f.high=S+X+(A>>>0<L>>>0?1:0),H=u.low=H+T,u.high=z+j+(H>>>0<T>>>0?1:0)},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;return e[i>>>5]|=128<<24-i%32,e[30+(i+128>>>10<<5)]=Math.floor(r/4294967296),e[31+(i+128>>>10<<5)]=r,t.sigBytes=4*e.length,this._process(),this._hash.toX32()},clone:function(){var t=e.clone.call(this);return t._hash=this._hash.clone(),t},blockSize:32});t.SHA512=e._createHelper(l),t.HmacSHA512=e._createHmacHelper(l)}(),function(){var t=c,e=t.x64,r=e.Word,i=e.WordArray,n=t.algo,o=n.SHA512,s=n.SHA384=o.extend({_doReset:function(){this._hash=new i.init([new r.init(3418070365,3238371032),new r.init(1654270250,914150663),new r.init(2438529370,812702999),new r.init(355462360,4144912697),new r.init(1731405415,4290775857),new r.init(2394180231,1750603025),new r.init(3675008525,1694076839),new r.init(1203062813,3204075428)])},_doFinalize:function(){var t=o._doFinalize.call(this);return t.sigBytes-=16,t}});t.SHA384=o._createHelper(s),t.HmacSHA384=o._createHmacHelper(s)}(),function(t){var e=c,r=e.lib,i=r.WordArray,n=r.Hasher,o=e.x64.Word,s=e.algo,a=[],h=[],l=[];!function(){for(var t=1,e=0,r=0;r<24;r++){a[t+5*e]=(r+1)*(r+2)/2%64;var i=(2*t+3*e)%5;t=e%5,e=i}for(t=0;t<5;t++)for(e=0;e<5;e++)h[t+5*e]=e+(2*t+3*e)%5*5;for(var n=1,s=0;s<24;s++){for(var c=0,f=0,u=0;u<7;u++){if(1&n){var d=(1<<u)-1;d<32?f^=1<<d:c^=1<<d-32}128&n?n=n<<1^113:n<<=1}l[s]=o.create(c,f)}}();var f=[];!function(){for(var t=0;t<25;t++)f[t]=o.create()}();var u=s.SHA3=n.extend({cfg:n.cfg.extend({outputLength:512}),_doReset:function(){for(var t=this._state=[],e=0;e<25;e++)t[e]=new o.init;this.blockSize=(1600-2*this.cfg.outputLength)/32},_doProcessBlock:function(t,e){for(var r=this._state,i=this.blockSize/2,n=0;n<i;n++){var o=t[e+2*n],s=t[e+2*n+1];o=16711935&(o<<8|o>>>24)|4278255360&(o<<24|o>>>8),s=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),(H=r[n]).high^=s,H.low^=o}for(var c=0;c<24;c++){for(var u=0;u<5;u++){for(var d=0,p=0,_=0;_<5;_++){d^=(H=r[u+5*_]).high,p^=H.low}var v=f[u];v.high=d,v.low=p}for(u=0;u<5;u++){var y=f[(u+4)%5],g=f[(u+1)%5],B=g.high,w=g.low;for(d=y.high^(B<<1|w>>>31),p=y.low^(w<<1|B>>>31),_=0;_<5;_++){(H=r[u+5*_]).high^=d,H.low^=p}}for(var k=1;k<25;k++){var x=(H=r[k]).high,b=H.low,m=a[k];m<32?(d=x<<m|b>>>32-m,p=b<<m|x>>>32-m):(d=b<<m-32|x>>>64-m,p=x<<m-32|b>>>64-m);var S=f[h[k]];S.high=d,S.low=p}var A=f[0],z=r[0];A.high=z.high,A.low=z.low;for(u=0;u<5;u++)for(_=0;_<5;_++){var H=r[k=u+5*_],C=f[k],R=f[(u+1)%5+5*_],D=f[(u+2)%5+5*_];H.high=C.high^~R.high&D.high,H.low=C.low^~R.low&D.low}H=r[0];var E=l[c];H.high^=E.high,H.low^=E.low}},_doFinalize:function(){var e=this._data,r=e.words,n=(this._nDataBytes,8*e.sigBytes),o=32*this.blockSize;r[n>>>5]|=1<<24-n%32,r[(t.ceil((n+1)/o)*o>>>5)-1]|=128,e.sigBytes=4*r.length,this._process();for(var s=this._state,a=this.cfg.outputLength/8,c=a/8,h=[],l=0;l<c;l++){var f=s[l],u=f.high,d=f.low;u=16711935&(u<<8|u>>>24)|4278255360&(u<<24|u>>>8),d=16711935&(d<<8|d>>>24)|4278255360&(d<<24|d>>>8),h.push(d),h.push(u)}return new i.init(h,a)},clone:function(){for(var t=n.clone.call(this),e=t._state=this._state.slice(0),r=0;r<25;r++)e[r]=e[r].clone();return t}});e.SHA3=n._createHelper(u),e.HmacSHA3=n._createHmacHelper(u)}(Math),
/** @preserve
	(c) 2012 by Cédric Mesnil. All rights reserved.

	Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

	    - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
	    - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
	*/
function(){var t=c,e=t.lib,r=e.WordArray,i=e.Hasher,n=t.algo,o=r.create([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13]),s=r.create([5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11]),a=r.create([11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6]),h=r.create([8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11]),l=r.create([0,1518500249,1859775393,2400959708,2840853838]),f=r.create([1352829926,1548603684,1836072691,2053994217,0]),u=n.RIPEMD160=i.extend({_doReset:function(){this._hash=r.create([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(t,e){for(var r=0;r<16;r++){var i=e+r,n=t[i];t[i]=16711935&(n<<8|n>>>24)|4278255360&(n<<24|n>>>8)}var c,u,B,w,k,x,b,m,S,A,z,H=this._hash.words,C=l.words,R=f.words,D=o.words,E=s.words,M=a.words,P=h.words;x=c=H[0],b=u=H[1],m=B=H[2],S=w=H[3],A=k=H[4];for(r=0;r<80;r+=1)z=c+t[e+D[r]]|0,z+=r<16?d(u,B,w)+C[0]:r<32?p(u,B,w)+C[1]:r<48?_(u,B,w)+C[2]:r<64?v(u,B,w)+C[3]:y(u,B,w)+C[4],z=(z=g(z|=0,M[r]))+k|0,c=k,k=w,w=g(B,10),B=u,u=z,z=x+t[e+E[r]]|0,z+=r<16?y(b,m,S)+R[0]:r<32?v(b,m,S)+R[1]:r<48?_(b,m,S)+R[2]:r<64?p(b,m,S)+R[3]:d(b,m,S)+R[4],z=(z=g(z|=0,P[r]))+A|0,x=A,A=S,S=g(m,10),m=b,b=z;z=H[1]+B+S|0,H[1]=H[2]+w+A|0,H[2]=H[3]+k+x|0,H[3]=H[4]+c+b|0,H[4]=H[0]+u+m|0,H[0]=z},_doFinalize:function(){var t=this._data,e=t.words,r=8*this._nDataBytes,i=8*t.sigBytes;e[i>>>5]|=128<<24-i%32,e[14+(i+64>>>9<<4)]=16711935&(r<<8|r>>>24)|4278255360&(r<<24|r>>>8),t.sigBytes=4*(e.length+1),this._process();for(var n=this._hash,o=n.words,s=0;s<5;s++){var a=o[s];o[s]=16711935&(a<<8|a>>>24)|4278255360&(a<<24|a>>>8)}return n},clone:function(){var t=i.clone.call(this);return t._hash=this._hash.clone(),t}});function d(t,e,r){return t^e^r}function p(t,e,r){return t&e|~t&r}function _(t,e,r){return(t|~e)^r}function v(t,e,r){return t&r|e&~r}function y(t,e,r){return t^(e|~r)}function g(t,e){return t<<e|t>>>32-e}t.RIPEMD160=i._createHelper(u),t.HmacRIPEMD160=i._createHmacHelper(u)}(Math),function(){var t=c,e=t.lib.Base,r=t.enc.Utf8;t.algo.HMAC=e.extend({init:function(t,e){t=this._hasher=new t.init,"string"==typeof e&&(e=r.parse(e));var i=t.blockSize,n=4*i;e.sigBytes>n&&(e=t.finalize(e)),e.clamp();for(var o=this._oKey=e.clone(),s=this._iKey=e.clone(),a=o.words,c=s.words,h=0;h<i;h++)a[h]^=1549556828,c[h]^=909522486;o.sigBytes=s.sigBytes=n,this.reset()},reset:function(){var t=this._hasher;t.reset(),t.update(this._iKey)},update:function(t){return this._hasher.update(t),this},finalize:function(t){var e=this._hasher,r=e.finalize(t);return e.reset(),e.finalize(this._oKey.clone().concat(r))}})}(),function(){var t=c,e=t.lib,r=e.Base,i=e.WordArray,n=t.algo,o=n.SHA256,s=n.HMAC,a=n.PBKDF2=r.extend({cfg:r.extend({keySize:4,hasher:o,iterations:25e4}),init:function(t){this.cfg=this.cfg.extend(t)},compute:function(t,e){for(var r=this.cfg,n=s.create(r.hasher,t),o=i.create(),a=i.create([1]),c=o.words,h=a.words,l=r.keySize,f=r.iterations;c.length<l;){var u=n.update(e).finalize(a);n.reset();for(var d=u.words,p=d.length,_=u,v=1;v<f;v++){_=n.finalize(_),n.reset();for(var y=_.words,g=0;g<p;g++)d[g]^=y[g]}o.concat(u),h[0]++}return o.sigBytes=4*l,o}});t.PBKDF2=function(t,e,r){return a.create(r).compute(t,e)}}(),function(){var t=c,e=t.lib,r=e.Base,i=e.WordArray,n=t.algo,o=n.MD5,s=n.EvpKDF=r.extend({cfg:r.extend({keySize:4,hasher:o,iterations:1}),init:function(t){this.cfg=this.cfg.extend(t)},compute:function(t,e){for(var r,n=this.cfg,o=n.hasher.create(),s=i.create(),a=s.words,c=n.keySize,h=n.iterations;a.length<c;){r&&o.update(r),r=o.update(t).finalize(e),o.reset();for(var l=1;l<h;l++)r=o.finalize(r),o.reset();s.concat(r)}return s.sigBytes=4*c,s}});t.EvpKDF=function(t,e,r){return s.create(r).compute(t,e)}}(),c.lib.Cipher||function(){var t=c,e=t.lib,r=e.Base,i=e.WordArray,n=e.BufferedBlockAlgorithm,o=t.enc,s=(o.Utf8,o.Base64),a=t.algo.EvpKDF,h=e.Cipher=n.extend({cfg:r.extend(),createEncryptor:function(t,e){return this.create(this._ENC_XFORM_MODE,t,e)},createDecryptor:function(t,e){return this.create(this._DEC_XFORM_MODE,t,e)},init:function(t,e,r){this.cfg=this.cfg.extend(r),this._xformMode=t,this._key=e,this.reset()},reset:function(){n.reset.call(this),this._doReset()},process:function(t){return this._append(t),this._process()},finalize:function(t){return t&&this._append(t),this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(){function t(t){return"string"==typeof t?g:v}return function(e){return{encrypt:function(r,i,n){return t(i).encrypt(e,r,i,n)},decrypt:function(r,i,n){return t(i).decrypt(e,r,i,n)}}}}()}),l=(e.StreamCipher=h.extend({_doFinalize:function(){return this._process(!0)},blockSize:1}),t.mode={}),f=e.BlockCipherMode=r.extend({createEncryptor:function(t,e){return this.Encryptor.create(t,e)},createDecryptor:function(t,e){return this.Decryptor.create(t,e)},init:function(t,e){this._cipher=t,this._iv=e}}),u=l.CBC=function(){var t=f.extend();function e(t,e,r){var i,n=this._iv;n?(i=n,this._iv=undefined):i=this._prevBlock;for(var o=0;o<r;o++)t[e+o]^=i[o]}return t.Encryptor=t.extend({processBlock:function(t,r){var i=this._cipher,n=i.blockSize;e.call(this,t,r,n),i.encryptBlock(t,r),this._prevBlock=t.slice(r,r+n)}}),t.Decryptor=t.extend({processBlock:function(t,r){var i=this._cipher,n=i.blockSize,o=t.slice(r,r+n);i.decryptBlock(t,r),e.call(this,t,r,n),this._prevBlock=o}}),t}(),d=(t.pad={}).Pkcs7={pad:function(t,e){for(var r=4*e,n=r-t.sigBytes%r,o=n<<24|n<<16|n<<8|n,s=[],a=0;a<n;a+=4)s.push(o);var c=i.create(s,n);t.concat(c)},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},p=(e.BlockCipher=h.extend({cfg:h.cfg.extend({mode:u,padding:d}),reset:function(){var t;h.reset.call(this);var e=this.cfg,r=e.iv,i=e.mode;this._xformMode==this._ENC_XFORM_MODE?t=i.createEncryptor:(t=i.createDecryptor,this._minBufferSize=1),this._mode&&this._mode.__creator==t?this._mode.init(this,r&&r.words):(this._mode=t.call(i,this,r&&r.words),this._mode.__creator=t)},_doProcessBlock:function(t,e){this._mode.processBlock(t,e)},_doFinalize:function(){var t,e=this.cfg.padding;return this._xformMode==this._ENC_XFORM_MODE?(e.pad(this._data,this.blockSize),t=this._process(!0)):(t=this._process(!0),e.unpad(t)),t},blockSize:4}),e.CipherParams=r.extend({init:function(t){this.mixIn(t)},toString:function(t){return(t||this.formatter).stringify(this)}})),_=(t.format={}).OpenSSL={stringify:function(t){var e=t.ciphertext,r=t.salt;return(r?i.create([1398893684,1701076831]).concat(r).concat(e):e).toString(s)},parse:function(t){var e,r=s.parse(t),n=r.words;return 1398893684==n[0]&&1701076831==n[1]&&(e=i.create(n.slice(2,4)),n.splice(0,4),r.sigBytes-=16),p.create({ciphertext:r,salt:e})}},v=e.SerializableCipher=r.extend({cfg:r.extend({format:_}),encrypt:function(t,e,r,i){i=this.cfg.extend(i);var n=t.createEncryptor(r,i),o=n.finalize(e),s=n.cfg;return p.create({ciphertext:o,key:r,iv:s.iv,algorithm:t,mode:s.mode,padding:s.padding,blockSize:t.blockSize,formatter:i.format})},decrypt:function(t,e,r,i){return i=this.cfg.extend(i),e=this._parse(e,i.format),t.createDecryptor(r,i).finalize(e.ciphertext)},_parse:function(t,e){return"string"==typeof t?e.parse(t,this):t}}),y=(t.kdf={}).OpenSSL={execute:function(t,e,r,n,o){if(n||(n=i.random(8)),o)s=a.create({keySize:e+r,hasher:o}).compute(t,n);else var s=a.create({keySize:e+r}).compute(t,n);var c=i.create(s.words.slice(e),4*r);return s.sigBytes=4*e,p.create({key:s,iv:c,salt:n})}},g=e.PasswordBasedCipher=v.extend({cfg:v.cfg.extend({kdf:y}),encrypt:function(t,e,r,i){var n=(i=this.cfg.extend(i)).kdf.execute(r,t.keySize,t.ivSize,i.salt,i.hasher);i.iv=n.iv;var o=v.encrypt.call(this,t,e,n.key,i);return o.mixIn(n),o},decrypt:function(t,e,r,i){i=this.cfg.extend(i),e=this._parse(e,i.format);var n=i.kdf.execute(r,t.keySize,t.ivSize,e.salt,i.hasher);return i.iv=n.iv,v.decrypt.call(this,t,e,n.key,i)}})}(),c.mode.CFB=function(){var t=c.lib.BlockCipherMode.extend();function e(t,e,r,i){var n,o=this._iv;o?(n=o.slice(0),this._iv=void 0):n=this._prevBlock,i.encryptBlock(n,0);for(var s=0;s<r;s++)t[e+s]^=n[s]}return t.Encryptor=t.extend({processBlock:function(t,r){var i=this._cipher,n=i.blockSize;e.call(this,t,r,n,i),this._prevBlock=t.slice(r,r+n)}}),t.Decryptor=t.extend({processBlock:function(t,r){var i=this._cipher,n=i.blockSize,o=t.slice(r,r+n);e.call(this,t,r,n,i),this._prevBlock=o}}),t}(),c.mode.CTR=(o=c.lib.BlockCipherMode.extend(),s=o.Encryptor=o.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,n=this._iv,o=this._counter;n&&(o=this._counter=n.slice(0),this._iv=void 0);var s=o.slice(0);r.encryptBlock(s,0),o[i-1]=o[i-1]+1|0;for(var a=0;a<i;a++)t[e+a]^=s[a]}}),o.Decryptor=s,o),
/** @preserve
	 * Counter block mode compatible with  Dr Brian Gladman fileenc.c
	 * derived from CryptoJS.mode.CTR
	 * Jan Hruby jhruby.web@gmail.com
	 */
c.mode.CTRGladman=function(){var t=c.lib.BlockCipherMode.extend();function e(t){if(255&~(t>>24))t+=1<<24;else{var e=t>>16&255,r=t>>8&255,i=255&t;255===e?(e=0,255===r?(r=0,255===i?i=0:++i):++r):++e,t=0,t+=e<<16,t+=r<<8,t+=i}return t}var r=t.Encryptor=t.extend({processBlock:function(t,r){var i=this._cipher,n=i.blockSize,o=this._iv,s=this._counter;o&&(s=this._counter=o.slice(0),this._iv=void 0),function(t){0===(t[0]=e(t[0]))&&(t[1]=e(t[1]))}(s);var a=s.slice(0);i.encryptBlock(a,0);for(var c=0;c<n;c++)t[r+c]^=a[c]}});return t.Decryptor=r,t}(),c.mode.OFB=function(){var t=c.lib.BlockCipherMode.extend(),e=t.Encryptor=t.extend({processBlock:function(t,e){var r=this._cipher,i=r.blockSize,n=this._iv,o=this._keystream;n&&(o=this._keystream=n.slice(0),this._iv=void 0),r.encryptBlock(o,0);for(var s=0;s<i;s++)t[e+s]^=o[s]}});return t.Decryptor=e,t}(),c.mode.ECB=((a=c.lib.BlockCipherMode.extend()).Encryptor=a.extend({processBlock:function(t,e){this._cipher.encryptBlock(t,e)}}),a.Decryptor=a.extend({processBlock:function(t,e){this._cipher.decryptBlock(t,e)}}),a),c.pad.AnsiX923={pad:function(t,e){var r=t.sigBytes,i=4*e,n=i-r%i,o=r+n-1;t.clamp(),t.words[o>>>2]|=n<<24-o%4*8,t.sigBytes+=n},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},c.pad.Iso10126={pad:function(t,e){var r=4*e,i=r-t.sigBytes%r;t.concat(c.lib.WordArray.random(i-1)).concat(c.lib.WordArray.create([i<<24],1))},unpad:function(t){var e=255&t.words[t.sigBytes-1>>>2];t.sigBytes-=e}},c.pad.Iso97971={pad:function(t,e){t.concat(c.lib.WordArray.create([2147483648],1)),c.pad.ZeroPadding.pad(t,e)},unpad:function(t){c.pad.ZeroPadding.unpad(t),t.sigBytes--}},c.pad.ZeroPadding={pad:function(t,e){var r=4*e;t.clamp(),t.sigBytes+=r-(t.sigBytes%r||r)},unpad:function(t){var e=t.words,r=t.sigBytes-1;for(r=t.sigBytes-1;r>=0;r--)if(e[r>>>2]>>>24-r%4*8&255){t.sigBytes=r+1;break}}},c.pad.NoPadding={pad:function(){},unpad:function(){}},function(){var t=c,e=t.lib.CipherParams,r=t.enc.Hex;t.format.Hex={stringify:function(t){return t.ciphertext.toString(r)},parse:function(t){var i=r.parse(t);return e.create({ciphertext:i})}}}(),function(){var t=c,e=t.lib.BlockCipher,r=t.algo,i=[],n=[],o=[],s=[],a=[],h=[],l=[],f=[],u=[],d=[];!function(){for(var t=[],e=0;e<256;e++)t[e]=e<128?e<<1:e<<1^283;var r=0,c=0;for(e=0;e<256;e++){var p=c^c<<1^c<<2^c<<3^c<<4;p=p>>>8^255&p^99,i[r]=p,n[p]=r;var _=t[r],v=t[_],y=t[v],g=257*t[p]^16843008*p;o[r]=g<<24|g>>>8,s[r]=g<<16|g>>>16,a[r]=g<<8|g>>>24,h[r]=g;g=16843009*y^65537*v^257*_^16843008*r;l[p]=g<<24|g>>>8,f[p]=g<<16|g>>>16,u[p]=g<<8|g>>>24,d[p]=g,r?(r=_^t[t[t[y^_]]],c^=t[t[c]]):r=c=1}}();var p=[0,1,2,4,8,16,32,64,128,27,54],_=r.AES=e.extend({_doReset:function(){if(!this._nRounds||this._keyPriorReset!==this._key){for(var t=this._keyPriorReset=this._key,e=t.words,r=t.sigBytes/4,n=4*((this._nRounds=r+6)+1),o=this._keySchedule=[],s=0;s<n;s++)s<r?o[s]=e[s]:(h=o[s-1],s%r?r>6&&s%r==4&&(h=i[h>>>24]<<24|i[h>>>16&255]<<16|i[h>>>8&255]<<8|i[255&h]):(h=i[(h=h<<8|h>>>24)>>>24]<<24|i[h>>>16&255]<<16|i[h>>>8&255]<<8|i[255&h],h^=p[s/r|0]<<24),o[s]=o[s-r]^h);for(var a=this._invKeySchedule=[],c=0;c<n;c++){s=n-c;if(c%4)var h=o[s];else h=o[s-4];a[c]=c<4||s<=4?h:l[i[h>>>24]]^f[i[h>>>16&255]]^u[i[h>>>8&255]]^d[i[255&h]]}}},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._keySchedule,o,s,a,h,i)},decryptBlock:function(t,e){var r=t[e+1];t[e+1]=t[e+3],t[e+3]=r,this._doCryptBlock(t,e,this._invKeySchedule,l,f,u,d,n);r=t[e+1];t[e+1]=t[e+3],t[e+3]=r},_doCryptBlock:function(t,e,r,i,n,o,s,a){for(var c=this._nRounds,h=t[e]^r[0],l=t[e+1]^r[1],f=t[e+2]^r[2],u=t[e+3]^r[3],d=4,p=1;p<c;p++){var _=i[h>>>24]^n[l>>>16&255]^o[f>>>8&255]^s[255&u]^r[d++],v=i[l>>>24]^n[f>>>16&255]^o[u>>>8&255]^s[255&h]^r[d++],y=i[f>>>24]^n[u>>>16&255]^o[h>>>8&255]^s[255&l]^r[d++],g=i[u>>>24]^n[h>>>16&255]^o[l>>>8&255]^s[255&f]^r[d++];h=_,l=v,f=y,u=g}_=(a[h>>>24]<<24|a[l>>>16&255]<<16|a[f>>>8&255]<<8|a[255&u])^r[d++],v=(a[l>>>24]<<24|a[f>>>16&255]<<16|a[u>>>8&255]<<8|a[255&h])^r[d++],y=(a[f>>>24]<<24|a[u>>>16&255]<<16|a[h>>>8&255]<<8|a[255&l])^r[d++],g=(a[u>>>24]<<24|a[h>>>16&255]<<16|a[l>>>8&255]<<8|a[255&f])^r[d++];t[e]=_,t[e+1]=v,t[e+2]=y,t[e+3]=g},keySize:8});t.AES=e._createHelper(_)}(),function(){var t=c,e=t.lib,r=e.WordArray,i=e.BlockCipher,n=t.algo,o=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4],s=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32],a=[1,2,4,6,8,10,12,14,15,17,19,21,23,25,27,28],h=[{0:8421888,268435456:32768,536870912:8421378,805306368:2,1073741824:512,1342177280:8421890,1610612736:8389122,1879048192:8388608,2147483648:514,2415919104:8389120,2684354560:33280,2952790016:8421376,3221225472:32770,3489660928:8388610,3758096384:0,4026531840:33282,134217728:0,402653184:8421890,671088640:33282,939524096:32768,1207959552:8421888,1476395008:512,1744830464:8421378,2013265920:2,2281701376:8389120,2550136832:33280,2818572288:8421376,3087007744:8389122,3355443200:8388610,3623878656:32770,3892314112:514,4160749568:8388608,1:32768,268435457:2,536870913:8421888,805306369:8388608,1073741825:8421378,1342177281:33280,1610612737:512,1879048193:8389122,2147483649:8421890,2415919105:8421376,2684354561:8388610,2952790017:33282,3221225473:514,3489660929:8389120,3758096385:32770,4026531841:0,134217729:8421890,402653185:8421376,671088641:8388608,939524097:512,1207959553:32768,1476395009:8388610,1744830465:2,2013265921:33282,2281701377:32770,2550136833:8389122,2818572289:514,3087007745:8421888,3355443201:8389120,3623878657:0,3892314113:33280,4160749569:8421378},{0:1074282512,16777216:16384,33554432:524288,50331648:1074266128,67108864:1073741840,83886080:1074282496,100663296:1073758208,117440512:16,134217728:540672,150994944:1073758224,167772160:1073741824,184549376:540688,201326592:524304,218103808:0,234881024:16400,251658240:1074266112,8388608:1073758208,25165824:540688,41943040:16,58720256:1073758224,75497472:1074282512,92274688:1073741824,109051904:524288,125829120:1074266128,142606336:524304,159383552:0,176160768:16384,192937984:1074266112,209715200:1073741840,226492416:540672,243269632:1074282496,260046848:16400,268435456:0,285212672:1074266128,301989888:1073758224,318767104:1074282496,335544320:1074266112,352321536:16,369098752:540688,385875968:16384,402653184:16400,419430400:524288,436207616:524304,452984832:1073741840,469762048:540672,486539264:1073758208,503316480:1073741824,520093696:1074282512,276824064:540688,293601280:524288,310378496:1074266112,327155712:16384,343932928:1073758208,360710144:1074282512,377487360:16,394264576:1073741824,411041792:1074282496,427819008:1073741840,444596224:1073758224,461373440:524304,478150656:0,494927872:16400,511705088:1074266128,528482304:540672},{0:260,1048576:0,2097152:67109120,3145728:65796,4194304:65540,5242880:67108868,6291456:67174660,7340032:67174400,8388608:67108864,9437184:67174656,10485760:65792,11534336:67174404,12582912:67109124,13631488:65536,14680064:4,15728640:256,524288:67174656,1572864:67174404,2621440:0,3670016:67109120,4718592:67108868,5767168:65536,6815744:65540,7864320:260,8912896:4,9961472:256,11010048:67174400,12058624:65796,13107200:65792,14155776:67109124,15204352:67174660,16252928:67108864,16777216:67174656,17825792:65540,18874368:65536,19922944:67109120,20971520:256,22020096:67174660,23068672:67108868,24117248:0,25165824:67109124,26214400:67108864,27262976:4,28311552:65792,29360128:67174400,30408704:260,31457280:65796,32505856:67174404,17301504:67108864,18350080:260,19398656:67174656,20447232:0,21495808:65540,22544384:67109120,23592960:256,24641536:67174404,25690112:65536,26738688:67174660,27787264:65796,28835840:67108868,29884416:67109124,30932992:67174400,31981568:4,33030144:65792},{0:2151682048,65536:2147487808,131072:4198464,196608:2151677952,262144:0,327680:4198400,393216:2147483712,458752:4194368,524288:2147483648,589824:4194304,655360:64,720896:2147487744,786432:2151678016,851968:4160,917504:4096,983040:2151682112,32768:2147487808,98304:64,163840:2151678016,229376:2147487744,294912:4198400,360448:2151682112,425984:0,491520:2151677952,557056:4096,622592:2151682048,688128:4194304,753664:4160,819200:2147483648,884736:4194368,950272:4198464,1015808:2147483712,1048576:4194368,1114112:4198400,1179648:2147483712,1245184:0,1310720:4160,1376256:2151678016,1441792:2151682048,1507328:2147487808,1572864:2151682112,1638400:2147483648,1703936:2151677952,1769472:4198464,1835008:2147487744,1900544:4194304,1966080:64,2031616:4096,1081344:2151677952,1146880:2151682112,1212416:0,1277952:4198400,1343488:4194368,1409024:2147483648,1474560:2147487808,1540096:64,1605632:2147483712,1671168:4096,1736704:2147487744,1802240:2151678016,1867776:4160,1933312:2151682048,1998848:4194304,2064384:4198464},{0:128,4096:17039360,8192:262144,12288:536870912,16384:537133184,20480:16777344,24576:553648256,28672:262272,32768:16777216,36864:537133056,40960:536871040,45056:553910400,49152:553910272,53248:0,57344:17039488,61440:553648128,2048:17039488,6144:553648256,10240:128,14336:17039360,18432:262144,22528:537133184,26624:553910272,30720:536870912,34816:537133056,38912:0,43008:553910400,47104:16777344,51200:536871040,55296:553648128,59392:16777216,63488:262272,65536:262144,69632:128,73728:536870912,77824:553648256,81920:16777344,86016:553910272,90112:537133184,94208:16777216,98304:553910400,102400:553648128,106496:17039360,110592:537133056,114688:262272,118784:536871040,122880:0,126976:17039488,67584:553648256,71680:16777216,75776:17039360,79872:537133184,83968:536870912,88064:17039488,92160:128,96256:553910272,100352:262272,104448:553910400,108544:0,112640:553648128,116736:16777344,120832:262144,124928:537133056,129024:536871040},{0:268435464,256:8192,512:270532608,768:270540808,1024:268443648,1280:2097152,1536:2097160,1792:268435456,2048:0,2304:268443656,2560:2105344,2816:8,3072:270532616,3328:2105352,3584:8200,3840:270540800,128:270532608,384:270540808,640:8,896:2097152,1152:2105352,1408:268435464,1664:268443648,1920:8200,2176:2097160,2432:8192,2688:268443656,2944:270532616,3200:0,3456:270540800,3712:2105344,3968:268435456,4096:268443648,4352:270532616,4608:270540808,4864:8200,5120:2097152,5376:268435456,5632:268435464,5888:2105344,6144:2105352,6400:0,6656:8,6912:270532608,7168:8192,7424:268443656,7680:270540800,7936:2097160,4224:8,4480:2105344,4736:2097152,4992:268435464,5248:268443648,5504:8200,5760:270540808,6016:270532608,6272:270540800,6528:270532616,6784:8192,7040:2105352,7296:2097160,7552:0,7808:268435456,8064:268443656},{0:1048576,16:33555457,32:1024,48:1049601,64:34604033,80:0,96:1,112:34603009,128:33555456,144:1048577,160:33554433,176:34604032,192:34603008,208:1025,224:1049600,240:33554432,8:34603009,24:0,40:33555457,56:34604032,72:1048576,88:33554433,104:33554432,120:1025,136:1049601,152:33555456,168:34603008,184:1048577,200:1024,216:34604033,232:1,248:1049600,256:33554432,272:1048576,288:33555457,304:34603009,320:1048577,336:33555456,352:34604032,368:1049601,384:1025,400:34604033,416:1049600,432:1,448:0,464:34603008,480:33554433,496:1024,264:1049600,280:33555457,296:34603009,312:1,328:33554432,344:1048576,360:1025,376:34604032,392:33554433,408:34603008,424:0,440:34604033,456:1049601,472:1024,488:33555456,504:1048577},{0:134219808,1:131072,2:134217728,3:32,4:131104,5:134350880,6:134350848,7:2048,8:134348800,9:134219776,10:133120,11:134348832,12:2080,13:0,14:134217760,15:133152,2147483648:2048,2147483649:134350880,2147483650:134219808,2147483651:134217728,2147483652:134348800,2147483653:133120,2147483654:133152,2147483655:32,2147483656:134217760,2147483657:2080,2147483658:131104,2147483659:134350848,2147483660:0,2147483661:134348832,2147483662:134219776,2147483663:131072,16:133152,17:134350848,18:32,19:2048,20:134219776,21:134217760,22:134348832,23:131072,24:0,25:131104,26:134348800,27:134219808,28:134350880,29:133120,30:2080,31:134217728,2147483664:131072,2147483665:2048,2147483666:134348832,2147483667:133152,2147483668:32,2147483669:134348800,2147483670:134217728,2147483671:134219808,2147483672:134350880,2147483673:134217760,2147483674:134219776,2147483675:0,2147483676:133120,2147483677:2080,2147483678:131104,2147483679:134350848}],l=[4160749569,528482304,33030144,2064384,129024,8064,504,2147483679],f=n.DES=i.extend({_doReset:function(){for(var t=this._key.words,e=[],r=0;r<56;r++){var i=o[r]-1;e[r]=t[i>>>5]>>>31-i%32&1}for(var n=this._subKeys=[],c=0;c<16;c++){var h=n[c]=[],l=a[c];for(r=0;r<24;r++)h[r/6|0]|=e[(s[r]-1+l)%28]<<31-r%6,h[4+(r/6|0)]|=e[28+(s[r+24]-1+l)%28]<<31-r%6;h[0]=h[0]<<1|h[0]>>>31;for(r=1;r<7;r++)h[r]=h[r]>>>4*(r-1)+3;h[7]=h[7]<<5|h[7]>>>27}var f=this._invSubKeys=[];for(r=0;r<16;r++)f[r]=n[15-r]},encryptBlock:function(t,e){this._doCryptBlock(t,e,this._subKeys)},decryptBlock:function(t,e){this._doCryptBlock(t,e,this._invSubKeys)},_doCryptBlock:function(t,e,r){this._lBlock=t[e],this._rBlock=t[e+1],u.call(this,4,252645135),u.call(this,16,65535),d.call(this,2,858993459),d.call(this,8,16711935),u.call(this,1,1431655765);for(var i=0;i<16;i++){for(var n=r[i],o=this._lBlock,s=this._rBlock,a=0,c=0;c<8;c++)a|=h[c][((s^n[c])&l[c])>>>0];this._lBlock=s,this._rBlock=o^a}var f=this._lBlock;this._lBlock=this._rBlock,this._rBlock=f,u.call(this,1,1431655765),d.call(this,8,16711935),d.call(this,2,858993459),u.call(this,16,65535),u.call(this,4,252645135),t[e]=this._lBlock,t[e+1]=this._rBlock},keySize:2,ivSize:2,blockSize:2});function u(t,e){var r=(this._lBlock>>>t^this._rBlock)&e;this._rBlock^=r,this._lBlock^=r<<t}function d(t,e){var r=(this._rBlock>>>t^this._lBlock)&e;this._lBlock^=r,this._rBlock^=r<<t}t.DES=i._createHelper(f);var p=n.TripleDES=i.extend({_doReset:function(){var t=this._key.words;if(2!==t.length&&4!==t.length&&t.length<6)throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");var e=t.slice(0,2),i=t.length<4?t.slice(0,2):t.slice(2,4),n=t.length<6?t.slice(0,2):t.slice(4,6);this._des1=f.createEncryptor(r.create(e)),this._des2=f.createEncryptor(r.create(i)),this._des3=f.createEncryptor(r.create(n))},encryptBlock:function(t,e){this._des1.encryptBlock(t,e),this._des2.decryptBlock(t,e),this._des3.encryptBlock(t,e)},decryptBlock:function(t,e){this._des3.decryptBlock(t,e),this._des2.encryptBlock(t,e),this._des1.decryptBlock(t,e)},keySize:6,ivSize:2,blockSize:2});t.TripleDES=i._createHelper(p)}(),function(){var t=c,e=t.lib.StreamCipher,r=t.algo,i=r.RC4=e.extend({_doReset:function(){for(var t=this._key,e=t.words,r=t.sigBytes,i=this._S=[],n=0;n<256;n++)i[n]=n;n=0;for(var o=0;n<256;n++){var s=n%r,a=e[s>>>2]>>>24-s%4*8&255;o=(o+i[n]+a)%256;var c=i[n];i[n]=i[o],i[o]=c}this._i=this._j=0},_doProcessBlock:function(t,e){t[e]^=n.call(this)},keySize:8,ivSize:0});function n(){for(var t=this._S,e=this._i,r=this._j,i=0,n=0;n<4;n++){r=(r+t[e=(e+1)%256])%256;var o=t[e];t[e]=t[r],t[r]=o,i|=t[(t[e]+t[r])%256]<<24-8*n}return this._i=e,this._j=r,i}t.RC4=e._createHelper(i);var o=r.RC4Drop=i.extend({cfg:i.cfg.extend({drop:192}),_doReset:function(){i._doReset.call(this);for(var t=this.cfg.drop;t>0;t--)n.call(this)}});t.RC4Drop=e._createHelper(o)}(),function(){var t=c,e=t.lib.StreamCipher,r=t.algo,i=[],n=[],o=[],s=r.Rabbit=e.extend({_doReset:function(){for(var t=this._key.words,e=this.cfg.iv,r=0;r<4;r++)t[r]=16711935&(t[r]<<8|t[r]>>>24)|4278255360&(t[r]<<24|t[r]>>>8);var i=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],n=this._C=[t[2]<<16|t[2]>>>16,4294901760&t[0]|65535&t[1],t[3]<<16|t[3]>>>16,4294901760&t[1]|65535&t[2],t[0]<<16|t[0]>>>16,4294901760&t[2]|65535&t[3],t[1]<<16|t[1]>>>16,4294901760&t[3]|65535&t[0]];this._b=0;for(r=0;r<4;r++)a.call(this);for(r=0;r<8;r++)n[r]^=i[r+4&7];if(e){var o=e.words,s=o[0],c=o[1],h=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),l=16711935&(c<<8|c>>>24)|4278255360&(c<<24|c>>>8),f=h>>>16|4294901760&l,u=l<<16|65535&h;n[0]^=h,n[1]^=f,n[2]^=l,n[3]^=u,n[4]^=h,n[5]^=f,n[6]^=l,n[7]^=u;for(r=0;r<4;r++)a.call(this)}},_doProcessBlock:function(t,e){var r=this._X;a.call(this),i[0]=r[0]^r[5]>>>16^r[3]<<16,i[1]=r[2]^r[7]>>>16^r[5]<<16,i[2]=r[4]^r[1]>>>16^r[7]<<16,i[3]=r[6]^r[3]>>>16^r[1]<<16;for(var n=0;n<4;n++)i[n]=16711935&(i[n]<<8|i[n]>>>24)|4278255360&(i[n]<<24|i[n]>>>8),t[e+n]^=i[n]},blockSize:4,ivSize:2});function a(){for(var t=this._X,e=this._C,r=0;r<8;r++)n[r]=e[r];e[0]=e[0]+1295307597+this._b|0,e[1]=e[1]+3545052371+(e[0]>>>0<n[0]>>>0?1:0)|0,e[2]=e[2]+886263092+(e[1]>>>0<n[1]>>>0?1:0)|0,e[3]=e[3]+1295307597+(e[2]>>>0<n[2]>>>0?1:0)|0,e[4]=e[4]+3545052371+(e[3]>>>0<n[3]>>>0?1:0)|0,e[5]=e[5]+886263092+(e[4]>>>0<n[4]>>>0?1:0)|0,e[6]=e[6]+1295307597+(e[5]>>>0<n[5]>>>0?1:0)|0,e[7]=e[7]+3545052371+(e[6]>>>0<n[6]>>>0?1:0)|0,this._b=e[7]>>>0<n[7]>>>0?1:0;for(r=0;r<8;r++){var i=t[r]+e[r],s=65535&i,a=i>>>16,c=((s*s>>>17)+s*a>>>15)+a*a,h=((4294901760&i)*i|0)+((65535&i)*i|0);o[r]=c^h}t[0]=o[0]+(o[7]<<16|o[7]>>>16)+(o[6]<<16|o[6]>>>16)|0,t[1]=o[1]+(o[0]<<8|o[0]>>>24)+o[7]|0,t[2]=o[2]+(o[1]<<16|o[1]>>>16)+(o[0]<<16|o[0]>>>16)|0,t[3]=o[3]+(o[2]<<8|o[2]>>>24)+o[1]|0,t[4]=o[4]+(o[3]<<16|o[3]>>>16)+(o[2]<<16|o[2]>>>16)|0,t[5]=o[5]+(o[4]<<8|o[4]>>>24)+o[3]|0,t[6]=o[6]+(o[5]<<16|o[5]>>>16)+(o[4]<<16|o[4]>>>16)|0,t[7]=o[7]+(o[6]<<8|o[6]>>>24)+o[5]|0}t.Rabbit=e._createHelper(s)}(),function(){var t=c,e=t.lib.StreamCipher,r=t.algo,i=[],n=[],o=[],s=r.RabbitLegacy=e.extend({_doReset:function(){var t=this._key.words,e=this.cfg.iv,r=this._X=[t[0],t[3]<<16|t[2]>>>16,t[1],t[0]<<16|t[3]>>>16,t[2],t[1]<<16|t[0]>>>16,t[3],t[2]<<16|t[1]>>>16],i=this._C=[t[2]<<16|t[2]>>>16,4294901760&t[0]|65535&t[1],t[3]<<16|t[3]>>>16,4294901760&t[1]|65535&t[2],t[0]<<16|t[0]>>>16,4294901760&t[2]|65535&t[3],t[1]<<16|t[1]>>>16,4294901760&t[3]|65535&t[0]];this._b=0;for(var n=0;n<4;n++)a.call(this);for(n=0;n<8;n++)i[n]^=r[n+4&7];if(e){var o=e.words,s=o[0],c=o[1],h=16711935&(s<<8|s>>>24)|4278255360&(s<<24|s>>>8),l=16711935&(c<<8|c>>>24)|4278255360&(c<<24|c>>>8),f=h>>>16|4294901760&l,u=l<<16|65535&h;i[0]^=h,i[1]^=f,i[2]^=l,i[3]^=u,i[4]^=h,i[5]^=f,i[6]^=l,i[7]^=u;for(n=0;n<4;n++)a.call(this)}},_doProcessBlock:function(t,e){var r=this._X;a.call(this),i[0]=r[0]^r[5]>>>16^r[3]<<16,i[1]=r[2]^r[7]>>>16^r[5]<<16,i[2]=r[4]^r[1]>>>16^r[7]<<16,i[3]=r[6]^r[3]>>>16^r[1]<<16;for(var n=0;n<4;n++)i[n]=16711935&(i[n]<<8|i[n]>>>24)|4278255360&(i[n]<<24|i[n]>>>8),t[e+n]^=i[n]},blockSize:4,ivSize:2});function a(){for(var t=this._X,e=this._C,r=0;r<8;r++)n[r]=e[r];e[0]=e[0]+1295307597+this._b|0,e[1]=e[1]+3545052371+(e[0]>>>0<n[0]>>>0?1:0)|0,e[2]=e[2]+886263092+(e[1]>>>0<n[1]>>>0?1:0)|0,e[3]=e[3]+1295307597+(e[2]>>>0<n[2]>>>0?1:0)|0,e[4]=e[4]+3545052371+(e[3]>>>0<n[3]>>>0?1:0)|0,e[5]=e[5]+886263092+(e[4]>>>0<n[4]>>>0?1:0)|0,e[6]=e[6]+1295307597+(e[5]>>>0<n[5]>>>0?1:0)|0,e[7]=e[7]+3545052371+(e[6]>>>0<n[6]>>>0?1:0)|0,this._b=e[7]>>>0<n[7]>>>0?1:0;for(r=0;r<8;r++){var i=t[r]+e[r],s=65535&i,a=i>>>16,c=((s*s>>>17)+s*a>>>15)+a*a,h=((4294901760&i)*i|0)+((65535&i)*i|0);o[r]=c^h}t[0]=o[0]+(o[7]<<16|o[7]>>>16)+(o[6]<<16|o[6]>>>16)|0,t[1]=o[1]+(o[0]<<8|o[0]>>>24)+o[7]|0,t[2]=o[2]+(o[1]<<16|o[1]>>>16)+(o[0]<<16|o[0]>>>16)|0,t[3]=o[3]+(o[2]<<8|o[2]>>>24)+o[1]|0,t[4]=o[4]+(o[3]<<16|o[3]>>>16)+(o[2]<<16|o[2]>>>16)|0,t[5]=o[5]+(o[4]<<8|o[4]>>>24)+o[3]|0,t[6]=o[6]+(o[5]<<16|o[5]>>>16)+(o[4]<<16|o[4]>>>16)|0,t[7]=o[7]+(o[6]<<8|o[6]>>>24)+o[5]|0}t.RabbitLegacy=e._createHelper(s)}(),function(){var t=c,e=t.lib.BlockCipher,r=t.algo;const i=16,n=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479,2450970073,2306472731],o=[[3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946],[1266315497,3048417604,3681880366,3289982499,290971e4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055],[3913112168,2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504],[976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409e3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462]];var s={pbox:[],sbox:[]};function a(t,e){let r=e>>24&255,i=e>>16&255,n=e>>8&255,o=255&e,s=t.sbox[0][r]+t.sbox[1][i];return s^=t.sbox[2][n],s+=t.sbox[3][o],s}function h(t,e,r){let n,o=e,s=r;for(let e=0;e<i;++e)o^=t.pbox[e],s=a(t,o)^s,n=o,o=s,s=n;return n=o,o=s,s=n,s^=t.pbox[i],o^=t.pbox[17],{left:o,right:s}}var l=r.Blowfish=e.extend({_doReset:function(){if(this._keyPriorReset!==this._key){var t=this._keyPriorReset=this._key,e=t.words,r=t.sigBytes/4;!function(t,e,r){for(let e=0;e<4;e++){t.sbox[e]=[];for(let r=0;r<256;r++)t.sbox[e][r]=o[e][r]}let i=0;for(let o=0;o<18;o++)t.pbox[o]=n[o]^e[i],i++,i>=r&&(i=0);let s=0,a=0,c=0;for(let e=0;e<18;e+=2)c=h(t,s,a),s=c.left,a=c.right,t.pbox[e]=s,t.pbox[e+1]=a;for(let e=0;e<4;e++)for(let r=0;r<256;r+=2)c=h(t,s,a),s=c.left,a=c.right,t.sbox[e][r]=s,t.sbox[e][r+1]=a}(s,e,r)}},encryptBlock:function(t,e){var r=h(s,t[e],t[e+1]);t[e]=r.left,t[e+1]=r.right},decryptBlock:function(t,e){var r=function(t,e,r){let i,n=e,o=r;for(let e=17;e>1;--e)n^=t.pbox[e],o=a(t,n)^o,i=n,n=o,o=i;return i=n,n=o,o=i,o^=t.pbox[1],n^=t.pbox[0],{left:n,right:o}}(s,t[e],t[e+1]);t[e]=r.left,t[e+1]=r.right},blockSize:2,keySize:4,ivSize:2});t.Blowfish=e._createHelper(l)}(),c}));
//# sourceMappingURL=/sm/3fe01f5f6fd6928289eb3c95475e7c3c9e21f721b904f9fb0117e9412dcd5233.map
;
/*Copyright (c) 2016 Johan Lindell (johan@lindell.me)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
/*! JsBarcode v3.12.1 | (c) Johan Lindell | MIT license */
!function(t){var e={};function n(r){if(e[r])return e[r].exports;var o=e[r]={i:r,l:!1,exports:{}};return t[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}n.m=t,n.c=e,n.d=function(t,e,r){n.o(t,e)||Object.defineProperty(t,e,{enumerable:!0,get:r})},n.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},n.t=function(t,e){if(1&e&&(t=n(t)),8&e)return t;if(4&e&&"object"==typeof t&&t&&t.__esModule)return t;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:t}),2&e&&"string"!=typeof t)for(var o in t)n.d(r,o,function(e){return t[e]}.bind(null,o));return r},n.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return n.d(e,"a",e),e},n.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},n.p="",n(n.s=16)}([function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});e.default=function t(e,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.data=e,this.text=n.text||e,this.options=n}},function(t,e,n){"use strict";var r;function o(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}Object.defineProperty(e,"__esModule",{value:!0});var i=e.SET_A=0,a=e.SET_B=1,u=e.SET_C=2,f=(e.SHIFT=98,e.START_A=103),c=e.START_B=104,s=e.START_C=105;e.MODULO=103,e.STOP=106,e.FNC1=207,e.SET_BY_CODE=(o(r={},f,i),o(r,c,a),o(r,s,u),r),e.SWAP={101:i,100:a,99:u},e.A_START_CHAR=String.fromCharCode(208),e.B_START_CHAR=String.fromCharCode(209),e.C_START_CHAR=String.fromCharCode(210),e.A_CHARS="[\0-_È-Ï]",e.B_CHARS="[ -È-Ï]",e.C_CHARS="(Ï*[0-9]{2}Ï*)",e.BARS=[11011001100,11001101100,11001100110,10010011e3,10010001100,10001001100,10011001e3,10011000100,10001100100,11001001e3,11001000100,11000100100,10110011100,10011011100,10011001110,10111001100,10011101100,10011100110,11001110010,11001011100,11001001110,11011100100,11001110100,11101101110,11101001100,11100101100,11100100110,11101100100,11100110100,11100110010,11011011e3,11011000110,11000110110,10100011e3,10001011e3,10001000110,10110001e3,10001101e3,10001100010,11010001e3,11000101e3,11000100010,10110111e3,10110001110,10001101110,10111011e3,10111000110,10001110110,11101110110,11010001110,11000101110,11011101e3,11011100010,11011101110,11101011e3,11101000110,11100010110,11101101e3,11101100010,11100011010,11101111010,11001000010,11110001010,1010011e4,10100001100,1001011e4,10010000110,10000101100,10000100110,1011001e4,10110000100,1001101e4,10011000010,10000110100,10000110010,11000010010,1100101e4,11110111010,11000010100,10001111010,10100111100,10010111100,10010011110,10111100100,10011110100,10011110010,11110100100,11110010100,11110010010,11011011110,11011110110,11110110110,10101111e3,10100011110,10001011110,10111101e3,10111100010,11110101e3,11110100010,10111011110,10111101110,11101011110,11110101110,11010000100,1101001e4,11010011100,1100011101011]},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});e.SIDE_BIN="101",e.MIDDLE_BIN="01010",e.BINARIES={L:["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],G:["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"],R:["1110010","1100110","1101100","1000010","1011100","1001110","1010000","1000100","1001000","1110100"],O:["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],E:["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"]},e.EAN2_STRUCTURE=["LL","LG","GL","GG"],e.EAN5_STRUCTURE=["GGLLL","GLGLL","GLLGL","GLLLG","LGGLL","LLGGL","LLLGG","LGLGL","LGLLG","LLGLG"],e.EAN13_STRUCTURE=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"]},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=n(2);e.default=function(t,e,n){var o=t.split("").map((function(t,n){return r.BINARIES[e[n]]})).map((function(e,n){return e?e[t[n]]:""}));if(n){var i=t.length-1;o=o.map((function(t,e){return e<i?t+n:t}))}return o.join("")}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0);var a=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"encode",value:function(){for(var t="110",e=0;e<this.data.length;e++){var n=parseInt(this.data[e]).toString(2);n=u(n,4-n.length);for(var r=0;r<n.length;r++)t+="0"==n[r]?"100":"110"}return{data:t+="1001",text:this.text}}},{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]+$/)}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default);function u(t,e){for(var n=0;n<e;n++)t="0"+t;return t}e.default=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0),a=(r=i)&&r.__esModule?r:{default:r},u=n(1);var f=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e);var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t.substring(1),n));return r.bytes=t.split("").map((function(t){return t.charCodeAt(0)})),r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return/^[\x00-\x7F\xC8-\xD3]+$/.test(this.data)}},{key:"encode",value:function(){var t=this.bytes,n=t.shift()-105,r=u.SET_BY_CODE[n];if(void 0===r)throw new RangeError("The encoding does not start with a start character.");!0===this.shouldEncodeAsEan128()&&t.unshift(u.FNC1);var o=e.next(t,1,r);return{text:this.text===this.data?this.text.replace(/[^\x20-\x7E]/g,""):this.text,data:e.getBar(n)+o.result+e.getBar((o.checksum+n)%u.MODULO)+e.getBar(u.STOP)}}},{key:"shouldEncodeAsEan128",value:function(){var t=this.options.ean128||!1;return"string"==typeof t&&(t="true"===t.toLowerCase()),t}}],[{key:"getBar",value:function(t){return u.BARS[t]?u.BARS[t].toString():""}},{key:"correctIndex",value:function(t,e){if(e===u.SET_A){var n=t.shift();return n<32?n+64:n-32}return e===u.SET_B?t.shift()-32:10*(t.shift()-48)+t.shift()-48}},{key:"next",value:function(t,n,r){if(!t.length)return{result:"",checksum:0};var o=void 0,i=void 0;if(t[0]>=200){i=t.shift()-105;var a=u.SWAP[i];void 0!==a?o=e.next(t,n+1,a):(r!==u.SET_A&&r!==u.SET_B||i!==u.SHIFT||(t[0]=r===u.SET_A?t[0]>95?t[0]-96:t[0]:t[0]<32?t[0]+96:t[0]),o=e.next(t,n+1,r))}else i=e.correctIndex(t,r),o=e.next(t,n+1,r);var f=i*n;return{result:e.getBar(i)+o.result,checksum:f+o.checksum}}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.mod10=function(t){for(var e=0,n=0;n<t.length;n++){var r=parseInt(t[n]);(n+t.length)%2==0?e+=r:e+=2*r%10+Math.floor(2*r/10)}return(10-e%10)%10},e.mod11=function(t){for(var e=0,n=[2,3,4,5,6,7],r=0;r<t.length;r++){var o=parseInt(t[t.length-1-r]);e+=n[r%n.length]*o}return(11-e%11)%11}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t};e.default=function(t,e){return r({},t,e)}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(2),i=a(n(3));function a(t){return t&&t.__esModule?t:{default:t}}var u=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e);var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));return r.fontSize=!n.flat&&n.fontSize>10*n.width?10*n.width:n.fontSize,r.guardHeight=n.height+r.fontSize/2+n.textMargin,r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),r(e,[{key:"encode",value:function(){return this.options.flat?this.encodeFlat():this.encodeGuarded()}},{key:"leftText",value:function(t,e){return this.text.substr(t,e)}},{key:"leftEncode",value:function(t,e){return(0,i.default)(t,e)}},{key:"rightText",value:function(t,e){return this.text.substr(t,e)}},{key:"rightEncode",value:function(t,e){return(0,i.default)(t,e)}},{key:"encodeGuarded",value:function(){var t={fontSize:this.fontSize},e={height:this.guardHeight};return[{data:o.SIDE_BIN,options:e},{data:this.leftEncode(),text:this.leftText(),options:t},{data:o.MIDDLE_BIN,options:e},{data:this.rightEncode(),text:this.rightText(),options:t},{data:o.SIDE_BIN,options:e}]}},{key:"encodeFlat",value:function(){return{data:[o.SIDE_BIN,this.leftEncode(),o.MIDDLE_BIN,this.rightEncode(),o.SIDE_BIN].join(""),text:this.text}}}]),e}(a(n(0)).default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}();e.checksum=u;var o=i(n(3));function i(t){return t&&t.__esModule?t:{default:t}}var a=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),-1!==t.search(/^[0-9]{11}$/)&&(t+=u(t));var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));return r.displayValue=n.displayValue,n.fontSize>10*n.width?r.fontSize=10*n.width:r.fontSize=n.fontSize,r.guardHeight=n.height+r.fontSize/2+n.textMargin,r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),r(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{12}$/)&&this.data[11]==u(this.data)}},{key:"encode",value:function(){return this.options.flat?this.flatEncoding():this.guardedEncoding()}},{key:"flatEncoding",value:function(){var t="";return t+="101",t+=(0,o.default)(this.data.substr(0,6),"LLLLLL"),t+="01010",t+=(0,o.default)(this.data.substr(6,6),"RRRRRR"),{data:t+="101",text:this.text}}},{key:"guardedEncoding",value:function(){var t=[];return this.displayValue&&t.push({data:"00000000",text:this.text.substr(0,1),options:{textAlign:"left",fontSize:this.fontSize}}),t.push({data:"101"+(0,o.default)(this.data[0],"L"),options:{height:this.guardHeight}}),t.push({data:(0,o.default)(this.data.substr(1,5),"LLLLL"),text:this.text.substr(1,5),options:{fontSize:this.fontSize}}),t.push({data:"01010",options:{height:this.guardHeight}}),t.push({data:(0,o.default)(this.data.substr(6,5),"RRRRR"),text:this.text.substr(6,5),options:{fontSize:this.fontSize}}),t.push({data:(0,o.default)(this.data[11],"R")+"101",options:{height:this.guardHeight}}),this.displayValue&&t.push({data:"00000000",text:this.text.substr(11,1),options:{textAlign:"right",fontSize:this.fontSize}}),t}}]),e}(i(n(0)).default);function u(t){var e,n=0;for(e=1;e<11;e+=2)n+=parseInt(t[e]);for(e=0;e<11;e+=2)n+=3*parseInt(t[e]);return(10-n%10)%10}e.default=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(32),a=n(0);function u(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}var c=function(t){function e(){return u(this,e),f(this,(e.__proto__||Object.getPrototypeOf(e)).apply(this,arguments))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return-1!==this.data.search(/^([0-9]{2})+$/)}},{key:"encode",value:function(){var t=this,e=this.data.match(/.{2}/g).map((function(e){return t.encodePair(e)})).join("");return{data:i.START_BIN+e+i.END_BIN,text:this.text}}},{key:"encodePair",value:function(t){var e=i.BINARIES[t[1]];return i.BINARIES[t[0]].split("").map((function(t,n){return("1"===t?"111":"1")+("1"===e[n]?"000":"0")})).join("")}}]),e}(((r=a)&&r.__esModule?r:{default:r}).default);e.default=c},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(42),a=n(0);var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return/^[0-9A-Z\-. $/+%]+$/.test(this.data)}},{key:"encode",value:function(){var t=this.data.split("").flatMap((function(t){return i.MULTI_SYMBOLS[t]||t})),n=t.map((function(t){return e.getEncoding(t)})).join(""),r=e.checksum(t,20),o=e.checksum(t.concat(r),15);return{text:this.text,data:e.getEncoding("ÿ")+n+e.getEncoding(r)+e.getEncoding(o)+e.getEncoding("ÿ")+"1"}}}],[{key:"getEncoding",value:function(t){return i.BINARIES[e.symbolValue(t)]}},{key:"getSymbol",value:function(t){return i.SYMBOLS[t]}},{key:"symbolValue",value:function(t){return i.SYMBOLS.indexOf(t)}},{key:"checksum",value:function(t,n){var r=t.slice().reverse().reduce((function(t,r,o){var i=o%n+1;return t+e.symbolValue(r)*i}),0);return e.getSymbol(r%47)}}]),e}(((r=a)&&r.__esModule?r:{default:r}).default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(t){var e=["width","height","textMargin","fontSize","margin","marginTop","marginBottom","marginLeft","marginRight"];for(var n in e)e.hasOwnProperty(n)&&(n=e[n],"string"==typeof t[n]&&(t[n]=parseInt(t[n],10)));"string"==typeof t.displayValue&&(t.displayValue="false"!=t.displayValue);return t}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r={width:2,height:100,format:"auto",displayValue:!0,fontOptions:"",font:"monospace",text:void 0,textAlign:"center",textPosition:"bottom",textMargin:2,fontSize:20,background:"#ffffff",lineColor:"#000000",margin:10,marginTop:void 0,marginBottom:void 0,marginLeft:void 0,marginRight:void 0,valid:function(){}};e.default=r},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.getTotalWidthOfEncodings=e.calculateEncodingAttributes=e.getBarcodePadding=e.getEncodingHeight=e.getMaximumHeightOfEncodings=void 0;var r,o=n(7),i=(r=o)&&r.__esModule?r:{default:r};function a(t,e){return e.height+(e.displayValue&&t.text.length>0?e.fontSize+e.textMargin:0)+e.marginTop+e.marginBottom}function u(t,e,n){if(n.displayValue&&e<t){if("center"==n.textAlign)return Math.floor((t-e)/2);if("left"==n.textAlign)return 0;if("right"==n.textAlign)return Math.floor(t-e)}return 0}function f(t,e,n){var r;if(n)r=n;else{if("undefined"==typeof document)return 0;r=document.createElement("canvas").getContext("2d")}r.font=e.fontOptions+" "+e.fontSize+"px "+e.font;var o=r.measureText(t);return o?o.width:0}e.getMaximumHeightOfEncodings=function(t){for(var e=0,n=0;n<t.length;n++)t[n].height>e&&(e=t[n].height);return e},e.getEncodingHeight=a,e.getBarcodePadding=u,e.calculateEncodingAttributes=function(t,e,n){for(var r=0;r<t.length;r++){var o,c=t[r],s=(0,i.default)(e,c.options);o=s.displayValue?f(c.text,s,n):0;var l=c.data.length*s.width;c.width=Math.ceil(Math.max(o,l)),c.height=a(c,s),c.barcodePadding=u(o,l,s)}},e.getTotalWidthOfEncodings=function(t){for(var e=0,n=0;n<t.length;n++)e+=t[n].width;return e}},function(t,e,n){"use strict";function r(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function o(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}function i(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}Object.defineProperty(e,"__esModule",{value:!0});var a=function(t){function e(t,n){r(this,e);var i=o(this,(e.__proto__||Object.getPrototypeOf(e)).call(this));return i.name="InvalidInputException",i.symbology=t,i.input=n,i.message='"'+i.input+'" is not a valid input for '+i.symbology,i}return i(e,Error),e}(),u=function(t){function e(){r(this,e);var t=o(this,(e.__proto__||Object.getPrototypeOf(e)).call(this));return t.name="InvalidElementException",t.message="Not supported type to render on",t}return i(e,Error),e}(),f=function(t){function e(){r(this,e);var t=o(this,(e.__proto__||Object.getPrototypeOf(e)).call(this));return t.name="NoElementException",t.message="No element to render on.",t}return i(e,Error),e}();e.InvalidInputException=a,e.InvalidElementException=u,e.NoElementException=f},function(t,e,n){"use strict";var r=p(n(17)),o=p(n(7)),i=p(n(45)),a=p(n(46)),u=p(n(47)),f=p(n(12)),c=p(n(53)),s=n(15),l=p(n(13));function p(t){return t&&t.__esModule?t:{default:t}}var d=function(){},h=function(t,e,n){var r=new d;if(void 0===t)throw Error("No element to render on was provided.");return r._renderProperties=(0,u.default)(t),r._encodings=[],r._options=l.default,r._errorHandler=new c.default(r),void 0!==e&&((n=n||{}).format||(n.format=_()),r.options(n)[n.format](e,n).render()),r};for(var y in h.getModule=function(t){return r.default[t]},r.default)r.default.hasOwnProperty(y)&&b(r.default,y);function b(t,e){d.prototype[e]=d.prototype[e.toUpperCase()]=d.prototype[e.toLowerCase()]=function(n,r){var i=this;return i._errorHandler.wrapBarcodeCall((function(){r.text=void 0===r.text?void 0:""+r.text;var a=(0,o.default)(i._options,r);a=(0,f.default)(a);var u=t[e],c=v(n,u,a);return i._encodings.push(c),i}))}}function v(t,e,n){var r=new e(t=""+t,n);if(!r.valid())throw new s.InvalidInputException(r.constructor.name,t);var a=r.encode();a=(0,i.default)(a);for(var u=0;u<a.length;u++)a[u].options=(0,o.default)(n,a[u].options);return a}function _(){return r.default.CODE128?"CODE128":Object.keys(r.default)[0]}function g(t,e,n){e=(0,i.default)(e);for(var r=0;r<e.length;r++)e[r].options=(0,o.default)(n,e[r].options),(0,a.default)(e[r].options);(0,a.default)(n),new(0,t.renderer)(t.element,e,n).render(),t.afterRender&&t.afterRender()}d.prototype.options=function(t){return this._options=(0,o.default)(this._options,t),this},d.prototype.blank=function(t){var e=new Array(t+1).join("0");return this._encodings.push({data:e}),this},d.prototype.init=function(){var t;if(this._renderProperties)for(var e in Array.isArray(this._renderProperties)||(this._renderProperties=[this._renderProperties]),this._renderProperties){t=this._renderProperties[e];var n=(0,o.default)(this._options,t.options);"auto"==n.format&&(n.format=_()),this._errorHandler.wrapBarcodeCall((function(){var e=v(n.value,r.default[n.format.toUpperCase()],n);g(t,e,n)}))}},d.prototype.render=function(){if(!this._renderProperties)throw new s.NoElementException;if(Array.isArray(this._renderProperties))for(var t=0;t<this._renderProperties.length;t++)g(this._renderProperties[t],this._encodings,this._options);else g(this._renderProperties,this._encodings,this._options);return this},d.prototype._defaults=l.default,"undefined"!=typeof window&&(window.JsBarcode=h),"undefined"!=typeof jQuery&&(jQuery.fn.JsBarcode=function(t,e){var n=[];return jQuery(this).each((function(){n.push(this)})),h(n,t,e)}),t.exports=h},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=n(18),o=n(19),i=n(25),a=n(31),u=n(34),f=n(39),c=n(40),s=n(41),l=n(44);e.default={CODE39:r.CODE39,CODE128:o.CODE128,CODE128A:o.CODE128A,CODE128B:o.CODE128B,CODE128C:o.CODE128C,EAN13:i.EAN13,EAN8:i.EAN8,EAN5:i.EAN5,EAN2:i.EAN2,UPC:i.UPC,UPCE:i.UPCE,ITF14:a.ITF14,ITF:a.ITF,MSI:u.MSI,MSI10:u.MSI10,MSI11:u.MSI11,MSI1010:u.MSI1010,MSI1110:u.MSI1110,pharmacode:f.pharmacode,codabar:c.codabar,CODE93:s.CODE93,CODE93FullASCII:s.CODE93FullASCII,GenericBarcode:l.GenericBarcode}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.CODE39=void 0;var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0);var a=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),t=t.toUpperCase(),n.mod43&&(t+=function(t){return u[t]}(function(t){for(var e=0,n=0;n<t.length;n++)e+=s(t[n]);return e%=43}(t))),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"encode",value:function(){for(var t=c("*"),e=0;e<this.data.length;e++)t+=c(this.data[e])+"0";return{data:t+=c("*"),text:this.text}}},{key:"valid",value:function(){return-1!==this.data.search(/^[0-9A-Z\-\.\ \$\/\+\%]+$/)}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default),u=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","-","."," ","$","/","+","%","*"],f=[20957,29783,23639,30485,20951,29813,23669,20855,29789,23645,29975,23831,30533,22295,30149,24005,21623,29981,23837,22301,30023,23879,30545,22343,30161,24017,21959,30065,23921,22385,29015,18263,29141,17879,29045,18293,17783,29021,18269,17477,17489,17681,20753,35770];function c(t){return function(t){return f[t].toString(2)}(s(t))}function s(t){return u.indexOf(t)}e.CODE39=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.CODE128C=e.CODE128B=e.CODE128A=e.CODE128=void 0;var r=u(n(20)),o=u(n(22)),i=u(n(23)),a=u(n(24));function u(t){return t&&t.__esModule?t:{default:t}}e.CODE128=r.default,e.CODE128A=o.default,e.CODE128B=i.default,e.CODE128C=a.default},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=i(n(5)),o=i(n(21));function i(t){return t&&t.__esModule?t:{default:t}}function a(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}var u=function(t){function e(t,n){if(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),/^[\x00-\x7F\xC8-\xD3]+$/.test(t))var r=a(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,(0,o.default)(t),n));else r=a(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));return a(r)}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),e}(r.default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=n(1),o=function(t){return t.match(new RegExp("^"+r.A_CHARS+"*"))[0].length},i=function(t){return t.match(new RegExp("^"+r.B_CHARS+"*"))[0].length},a=function(t){return t.match(new RegExp("^"+r.C_CHARS+"*"))[0]};function u(t,e){var n=e?r.A_CHARS:r.B_CHARS,o=t.match(new RegExp("^("+n+"+?)(([0-9]{2}){2,})([^0-9]|$)"));if(o)return o[1]+String.fromCharCode(204)+f(t.substring(o[1].length));var i=t.match(new RegExp("^"+n+"+"))[0];return i.length===t.length?t:i+String.fromCharCode(e?205:206)+u(t.substring(i.length),!e)}function f(t){var e=a(t),n=e.length;if(n===t.length)return t;t=t.substring(n);var r=o(t)>=i(t);return e+String.fromCharCode(r?206:205)+u(t,r)}e.default=function(t){var e=void 0;if(a(t).length>=2)e=r.C_START_CHAR+f(t);else{var n=o(t)>i(t);e=(n?r.A_START_CHAR:r.B_START_CHAR)+u(t,n)}return e.replace(/[\xCD\xCE]([^])[\xCD\xCE]/,(function(t,e){return String.fromCharCode(203)+e}))}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(5),a=(r=i)&&r.__esModule?r:{default:r},u=n(1);var f=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,u.A_START_CHAR+t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return new RegExp("^"+u.A_CHARS+"+$").test(this.data)}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(5),a=(r=i)&&r.__esModule?r:{default:r},u=n(1);var f=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,u.B_START_CHAR+t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return new RegExp("^"+u.B_CHARS+"+$").test(this.data)}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(5),a=(r=i)&&r.__esModule?r:{default:r},u=n(1);var f=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,u.C_START_CHAR+t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return new RegExp("^"+u.C_CHARS+"+$").test(this.data)}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.UPCE=e.UPC=e.EAN2=e.EAN5=e.EAN8=e.EAN13=void 0;var r=c(n(26)),o=c(n(27)),i=c(n(28)),a=c(n(29)),u=c(n(9)),f=c(n(30));function c(t){return t&&t.__esModule?t:{default:t}}e.EAN13=r.default,e.EAN8=o.default,e.EAN5=i.default,e.EAN2=a.default,e.UPC=u.default,e.UPCE=f.default},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=function t(e,n,r){null===e&&(e=Function.prototype);var o=Object.getOwnPropertyDescriptor(e,n);if(void 0===o){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,n,r)}if("value"in o)return o.value;var a=o.get;return void 0!==a?a.call(r):void 0},a=n(2),u=n(8),f=(r=u)&&r.__esModule?r:{default:r};var c=function(t){return(10-t.substr(0,12).split("").map((function(t){return+t})).reduce((function(t,e,n){return n%2?t+3*e:t+e}),0)%10)%10},s=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),-1!==t.search(/^[0-9]{12}$/)&&(t+=c(t));var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));return r.lastChar=n.lastChar,r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{13}$/)&&+this.data[12]===c(this.data)}},{key:"leftText",value:function(){return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"leftText",this).call(this,1,6)}},{key:"leftEncode",value:function(){var t=this.data.substr(1,6),n=a.EAN13_STRUCTURE[this.data[0]];return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"leftEncode",this).call(this,t,n)}},{key:"rightText",value:function(){return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"rightText",this).call(this,7,6)}},{key:"rightEncode",value:function(){var t=this.data.substr(7,6);return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"rightEncode",this).call(this,t,"RRRRRR")}},{key:"encodeGuarded",value:function(){var t=i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"encodeGuarded",this).call(this);return this.options.displayValue&&(t.unshift({data:"000000000000",text:this.text.substr(0,1),options:{textAlign:"left",fontSize:this.fontSize}}),this.options.lastChar&&(t.push({data:"00"}),t.push({data:"00000",text:this.options.lastChar,options:{fontSize:this.fontSize}}))),t}}]),e}(f.default);e.default=s},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=function t(e,n,r){null===e&&(e=Function.prototype);var o=Object.getOwnPropertyDescriptor(e,n);if(void 0===o){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,n,r)}if("value"in o)return o.value;var a=o.get;return void 0!==a?a.call(r):void 0},a=n(8),u=(r=a)&&r.__esModule?r:{default:r};var f=function(t){return(10-t.substr(0,7).split("").map((function(t){return+t})).reduce((function(t,e,n){return n%2?t+e:t+3*e}),0)%10)%10},c=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),-1!==t.search(/^[0-9]{7}$/)&&(t+=f(t)),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{8}$/)&&+this.data[7]===f(this.data)}},{key:"leftText",value:function(){return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"leftText",this).call(this,0,4)}},{key:"leftEncode",value:function(){var t=this.data.substr(0,4);return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"leftEncode",this).call(this,t,"LLLL")}},{key:"rightText",value:function(){return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"rightText",this).call(this,4,4)}},{key:"rightEncode",value:function(){var t=this.data.substr(4,4);return i(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"rightEncode",this).call(this,t,"RRRR")}}]),e}(u.default);e.default=c},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(2),i=u(n(3)),a=u(n(0));function u(t){return t&&t.__esModule?t:{default:t}}var f=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),r(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{5}$/)}},{key:"encode",value:function(){var t,e=o.EAN5_STRUCTURE[(t=this.data,t.split("").map((function(t){return+t})).reduce((function(t,e,n){return n%2?t+9*e:t+3*e}),0)%10)];return{data:"1011"+(0,i.default)(this.data,e,"01"),text:this.text}}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(2),i=a(n(3));function a(t){return t&&t.__esModule?t:{default:t}}var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),r(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{2}$/)}},{key:"encode",value:function(){var t=o.EAN2_STRUCTURE[parseInt(this.data)%4];return{data:"1011"+(0,i.default)(this.data,t,"01"),text:this.text}}}]),e}(a(n(0)).default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=u(n(3)),i=u(n(0)),a=n(9);function u(t){return t&&t.__esModule?t:{default:t}}function f(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}var c=["XX00000XXX","XX10000XXX","XX20000XXX","XXX00000XX","XXXX00000X","XXXXX00005","XXXXX00006","XXXXX00007","XXXXX00008","XXXXX00009"],s=[["EEEOOO","OOOEEE"],["EEOEOO","OOEOEE"],["EEOOEO","OOEEOE"],["EEOOOE","OOEEEO"],["EOEEOO","OEOOEE"],["EOOEEO","OEEOOE"],["EOOOEE","OEEEOO"],["EOEOEO","OEOEOE"],["EOEOOE","OEOEEO"],["EOOEOE","OEEOEO"]],l=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e);var r=f(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));if(r.isValid=!1,-1!==t.search(/^[0-9]{6}$/))r.middleDigits=t,r.upcA=p(t,"0"),r.text=n.text||""+r.upcA[0]+t+r.upcA[r.upcA.length-1],r.isValid=!0;else{if(-1===t.search(/^[01][0-9]{7}$/))return f(r);if(r.middleDigits=t.substring(1,t.length-1),r.upcA=p(r.middleDigits,t[0]),r.upcA[r.upcA.length-1]!==t[t.length-1])return f(r);r.isValid=!0}return r.displayValue=n.displayValue,n.fontSize>10*n.width?r.fontSize=10*n.width:r.fontSize=n.fontSize,r.guardHeight=n.height+r.fontSize/2+n.textMargin,r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),r(e,[{key:"valid",value:function(){return this.isValid}},{key:"encode",value:function(){return this.options.flat?this.flatEncoding():this.guardedEncoding()}},{key:"flatEncoding",value:function(){var t="";return t+="101",t+=this.encodeMiddleDigits(),{data:t+="010101",text:this.text}}},{key:"guardedEncoding",value:function(){var t=[];return this.displayValue&&t.push({data:"00000000",text:this.text[0],options:{textAlign:"left",fontSize:this.fontSize}}),t.push({data:"101",options:{height:this.guardHeight}}),t.push({data:this.encodeMiddleDigits(),text:this.text.substring(1,7),options:{fontSize:this.fontSize}}),t.push({data:"010101",options:{height:this.guardHeight}}),this.displayValue&&t.push({data:"00000000",text:this.text[7],options:{textAlign:"right",fontSize:this.fontSize}}),t}},{key:"encodeMiddleDigits",value:function(){var t=this.upcA[0],e=this.upcA[this.upcA.length-1],n=s[parseInt(e)][parseInt(t)];return(0,o.default)(this.middleDigits,n)}}]),e}(i.default);function p(t,e){for(var n=parseInt(t[t.length-1]),r=c[n],o="",i=0,u=0;u<r.length;u++){var f=r[u];o+="X"===f?t[i++]:f}return""+(o=""+e+o)+(0,a.checksum)(o)}e.default=l},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ITF14=e.ITF=void 0;var r=i(n(10)),o=i(n(33));function i(t){return t&&t.__esModule?t:{default:t}}e.ITF=r.default,e.ITF14=o.default},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});e.START_BIN="1010",e.END_BIN="11101",e.BINARIES=["00110","10001","01001","11000","00101","10100","01100","00011","10010","01010"]},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(10),a=(r=i)&&r.__esModule?r:{default:r};var u=function(t){var e=t.substr(0,13).split("").map((function(t){return parseInt(t,10)})).reduce((function(t,e,n){return t+e*(3-n%2*2)}),0);return 10*Math.ceil(e/10)-e},f=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),-1!==t.search(/^[0-9]{13}$/)&&(t+=u(t)),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[0-9]{14}$/)&&+this.data[13]===u(this.data)}}]),e}(a.default);e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.MSI1110=e.MSI1010=e.MSI11=e.MSI10=e.MSI=void 0;var r=f(n(4)),o=f(n(35)),i=f(n(36)),a=f(n(37)),u=f(n(38));function f(t){return t&&t.__esModule?t:{default:t}}e.MSI=r.default,e.MSI10=o.default,e.MSI11=i.default,e.MSI1010=a.default,e.MSI1110=u.default},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=n(4),i=(r=o)&&r.__esModule?r:{default:r},a=n(6);var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t+(0,a.mod10)(t),n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),e}(i.default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=n(4),i=(r=o)&&r.__esModule?r:{default:r},a=n(6);var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t+(0,a.mod11)(t),n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),e}(i.default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=n(4),i=(r=o)&&r.__esModule?r:{default:r},a=n(6);var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),t+=(0,a.mod10)(t),t+=(0,a.mod10)(t),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),e}(i.default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=n(4),i=(r=o)&&r.__esModule?r:{default:r},a=n(6);var u=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),t+=(0,a.mod11)(t),t+=(0,a.mod10)(t),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),e}(i.default);e.default=u},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.pharmacode=void 0;var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0);var a=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e);var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n));return r.number=parseInt(t,10),r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"encode",value:function(){for(var t=this.number,e="";!isNaN(t)&&0!=t;)t%2==0?(e="11100"+e,t=(t-2)/2):(e="100"+e,t=(t-1)/2);return{data:e=e.slice(0,-2),text:this.text}}},{key:"valid",value:function(){return this.number>=3&&this.number<=131070}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default);e.pharmacode=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.codabar=void 0;var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0);var a=function(t){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),0===t.search(/^[0-9\-\$\:\.\+\/]+$/)&&(t="A"+t+"A");var r=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t.toUpperCase(),n));return r.text=r.options.text||r.text.replace(/[A-D]/g,""),r}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return-1!==this.data.search(/^[A-D][0-9\-\$\:\.\+\/]+[A-D]$/)}},{key:"encode",value:function(){for(var t=[],e=this.getEncodings(),n=0;n<this.data.length;n++)t.push(e[this.data.charAt(n)]),n!==this.data.length-1&&t.push("0");return{text:this.text,data:t.join("")}}},{key:"getEncodings",value:function(){return{0:"101010011",1:"101011001",2:"101001011",3:"110010101",4:"101101001",5:"110101001",6:"100101011",7:"100101101",8:"100110101",9:"110100101","-":"101001101",$:"101100101",":":"1101011011","/":"1101101011",".":"1101101101","+":"1011011011",A:"1011001001",B:"1001001011",C:"1010010011",D:"1010011001"}}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default);e.codabar=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.CODE93FullASCII=e.CODE93=void 0;var r=i(n(11)),o=i(n(43));function i(t){return t&&t.__esModule?t:{default:t}}e.CODE93=r.default,e.CODE93FullASCII=o.default},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});e.SYMBOLS=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","-","."," ","$","/","+","%","($)","(%)","(/)","(+)","ÿ"],e.BINARIES=["100010100","101001000","101000100","101000010","100101000","100100100","100100010","101010000","100010010","100001010","110101000","110100100","110100010","110010100","110010010","110001010","101101000","101100100","101100010","100110100","100011010","101011000","101001100","101000110","100101100","100010110","110110100","110110010","110101100","110100110","110010110","110011010","101101100","101100110","100110110","100111010","100101110","111010100","111010010","111001010","101101110","101110110","110101110","100100110","111011010","111010110","100110010","101011110"],e.MULTI_SYMBOLS={"\0":["(%)","U"],"":["($)","A"],"":["($)","B"],"":["($)","C"],"":["($)","D"],"":["($)","E"],"":["($)","F"],"":["($)","G"],"\b":["($)","H"],"\t":["($)","I"],"\n":["($)","J"],"\v":["($)","K"],"\f":["($)","L"],"\r":["($)","M"],"":["($)","N"],"":["($)","O"],"":["($)","P"],"":["($)","Q"],"":["($)","R"],"":["($)","S"],"":["($)","T"],"":["($)","U"],"":["($)","V"],"":["($)","W"],"":["($)","X"],"":["($)","Y"],"":["($)","Z"],"":["(%)","A"],"":["(%)","B"],"":["(%)","C"],"":["(%)","D"],"":["(%)","E"],"!":["(/)","A"],'"':["(/)","B"],"#":["(/)","C"],"&":["(/)","F"],"'":["(/)","G"],"(":["(/)","H"],")":["(/)","I"],"*":["(/)","J"],",":["(/)","L"],":":["(/)","Z"],";":["(%)","F"],"<":["(%)","G"],"=":["(%)","H"],">":["(%)","I"],"?":["(%)","J"],"@":["(%)","V"],"[":["(%)","K"],"\\":["(%)","L"],"]":["(%)","M"],"^":["(%)","N"],_:["(%)","O"],"`":["(%)","W"],a:["(+)","A"],b:["(+)","B"],c:["(+)","C"],d:["(+)","D"],e:["(+)","E"],f:["(+)","F"],g:["(+)","G"],h:["(+)","H"],i:["(+)","I"],j:["(+)","J"],k:["(+)","K"],l:["(+)","L"],m:["(+)","M"],n:["(+)","N"],o:["(+)","O"],p:["(+)","P"],q:["(+)","Q"],r:["(+)","R"],s:["(+)","S"],t:["(+)","T"],u:["(+)","U"],v:["(+)","V"],w:["(+)","W"],x:["(+)","X"],y:["(+)","Y"],z:["(+)","Z"],"{":["(%)","P"],"|":["(%)","Q"],"}":["(%)","R"],"~":["(%)","S"],"":["(%)","T"]}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(11);var a=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"valid",value:function(){return/^[\x00-\x7f]+$/.test(this.data)}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default);e.default=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.GenericBarcode=void 0;var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(0);var a=function(t){function e(t,n){return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,t,n))}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}(e,t),o(e,[{key:"encode",value:function(){return{data:"10101010101010101010101010101010101010101",text:this.text}}},{key:"valid",value:function(){return!0}}]),e}(((r=i)&&r.__esModule?r:{default:r}).default);e.GenericBarcode=a},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(t){var e=[];return function t(n){if(Array.isArray(n))for(var r=0;r<n.length;r++)t(n[r]);else n.text=n.text||"",n.data=n.data||"",e.push(n)}(t),e}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(t){return t.marginTop=t.marginTop||t.margin,t.marginBottom=t.marginBottom||t.margin,t.marginRight=t.marginRight||t.margin,t.marginLeft=t.marginLeft||t.margin,t}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},o=u(n(48)),i=u(n(49)),a=n(15);function u(t){return t&&t.__esModule?t:{default:t}}function f(t){if("string"==typeof t)return function(t){var e=document.querySelectorAll(t);if(0===e.length)return;for(var n=[],r=0;r<e.length;r++)n.push(f(e[r]));return n}(t);if(Array.isArray(t)){for(var e=[],n=0;n<t.length;n++)e.push(f(t[n]));return e}if("undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLImageElement)return u=t,{element:c=document.createElement("canvas"),options:(0,o.default)(u),renderer:i.default.CanvasRenderer,afterRender:function(){u.setAttribute("src",c.toDataURL())}};if(t&&t.nodeName&&"svg"===t.nodeName.toLowerCase()||"undefined"!=typeof SVGElement&&t instanceof SVGElement)return{element:t,options:(0,o.default)(t),renderer:i.default.SVGRenderer};if("undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement)return{element:t,options:(0,o.default)(t),renderer:i.default.CanvasRenderer};if(t&&t.getContext)return{element:t,renderer:i.default.CanvasRenderer};if(t&&"object"===(void 0===t?"undefined":r(t))&&!t.nodeName)return{element:t,renderer:i.default.ObjectRenderer};throw new a.InvalidElementException;var u,c}e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=i(n(12)),o=i(n(13));function i(t){return t&&t.__esModule?t:{default:t}}e.default=function(t){var e={};for(var n in o.default)o.default.hasOwnProperty(n)&&(t.hasAttribute("jsbarcode-"+n.toLowerCase())&&(e[n]=t.getAttribute("jsbarcode-"+n.toLowerCase())),t.hasAttribute("data-"+n.toLowerCase())&&(e[n]=t.getAttribute("data-"+n.toLowerCase())));return e.value=t.getAttribute("jsbarcode-value")||t.getAttribute("data-value"),e=(0,r.default)(e)}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=a(n(50)),o=a(n(51)),i=a(n(52));function a(t){return t&&t.__esModule?t:{default:t}}e.default={CanvasRenderer:r.default,SVGRenderer:o.default,ObjectRenderer:i.default}},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(7),a=(r=i)&&r.__esModule?r:{default:r},u=n(14);var f=function(){function t(e,n,r){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.canvas=e,this.encodings=n,this.options=r}return o(t,[{key:"render",value:function(){if(!this.canvas.getContext)throw new Error("The browser does not support canvas.");this.prepareCanvas();for(var t=0;t<this.encodings.length;t++){var e=(0,a.default)(this.options,this.encodings[t].options);this.drawCanvasBarcode(e,this.encodings[t]),this.drawCanvasText(e,this.encodings[t]),this.moveCanvasDrawing(this.encodings[t])}this.restoreCanvas()}},{key:"prepareCanvas",value:function(){var t=this.canvas.getContext("2d");t.save(),(0,u.calculateEncodingAttributes)(this.encodings,this.options,t);var e=(0,u.getTotalWidthOfEncodings)(this.encodings),n=(0,u.getMaximumHeightOfEncodings)(this.encodings);this.canvas.width=e+this.options.marginLeft+this.options.marginRight,this.canvas.height=n,t.clearRect(0,0,this.canvas.width,this.canvas.height),this.options.background&&(t.fillStyle=this.options.background,t.fillRect(0,0,this.canvas.width,this.canvas.height)),t.translate(this.options.marginLeft,0)}},{key:"drawCanvasBarcode",value:function(t,e){var n,r=this.canvas.getContext("2d"),o=e.data;n="top"==t.textPosition?t.marginTop+t.fontSize+t.textMargin:t.marginTop,r.fillStyle=t.lineColor;for(var i=0;i<o.length;i++){var a=i*t.width+e.barcodePadding;"1"===o[i]?r.fillRect(a,n,t.width,t.height):o[i]&&r.fillRect(a,n,t.width,t.height*o[i])}}},{key:"drawCanvasText",value:function(t,e){var n,r,o=this.canvas.getContext("2d"),i=t.fontOptions+" "+t.fontSize+"px "+t.font;t.displayValue&&(r="top"==t.textPosition?t.marginTop+t.fontSize-t.textMargin:t.height+t.textMargin+t.marginTop+t.fontSize,o.font=i,"left"==t.textAlign||e.barcodePadding>0?(n=0,o.textAlign="left"):"right"==t.textAlign?(n=e.width-1,o.textAlign="right"):(n=e.width/2,o.textAlign="center"),o.fillText(e.text,n,r))}},{key:"moveCanvasDrawing",value:function(t){this.canvas.getContext("2d").translate(t.width,0)}},{key:"restoreCanvas",value:function(){this.canvas.getContext("2d").restore()}}]),t}();e.default=f},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(7),a=(r=i)&&r.__esModule?r:{default:r},u=n(14);var f="http://www.w3.org/2000/svg",c=function(){function t(e,n,r){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.svg=e,this.encodings=n,this.options=r,this.document=r.xmlDocument||document}return o(t,[{key:"render",value:function(){var t=this.options.marginLeft;this.prepareSVG();for(var e=0;e<this.encodings.length;e++){var n=this.encodings[e],r=(0,a.default)(this.options,n.options),o=this.createGroup(t,r.marginTop,this.svg);this.setGroupOptions(o,r),this.drawSvgBarcode(o,r,n),this.drawSVGText(o,r,n),t+=n.width}}},{key:"prepareSVG",value:function(){for(;this.svg.firstChild;)this.svg.removeChild(this.svg.firstChild);(0,u.calculateEncodingAttributes)(this.encodings,this.options);var t=(0,u.getTotalWidthOfEncodings)(this.encodings),e=(0,u.getMaximumHeightOfEncodings)(this.encodings),n=t+this.options.marginLeft+this.options.marginRight;this.setSvgAttributes(n,e),this.options.background&&this.drawRect(0,0,n,e,this.svg).setAttribute("style","fill:"+this.options.background+";")}},{key:"drawSvgBarcode",value:function(t,e,n){var r,o=n.data;r="top"==e.textPosition?e.fontSize+e.textMargin:0;for(var i=0,a=0,u=0;u<o.length;u++)a=u*e.width+n.barcodePadding,"1"===o[u]?i++:i>0&&(this.drawRect(a-e.width*i,r,e.width*i,e.height,t),i=0);i>0&&this.drawRect(a-e.width*(i-1),r,e.width*i,e.height,t)}},{key:"drawSVGText",value:function(t,e,n){var r,o,i=this.document.createElementNS(f,"text");e.displayValue&&(i.setAttribute("style","font:"+e.fontOptions+" "+e.fontSize+"px "+e.font),o="top"==e.textPosition?e.fontSize-e.textMargin:e.height+e.textMargin+e.fontSize,"left"==e.textAlign||n.barcodePadding>0?(r=0,i.setAttribute("text-anchor","start")):"right"==e.textAlign?(r=n.width-1,i.setAttribute("text-anchor","end")):(r=n.width/2,i.setAttribute("text-anchor","middle")),i.setAttribute("x",r),i.setAttribute("y",o),i.appendChild(this.document.createTextNode(n.text)),t.appendChild(i))}},{key:"setSvgAttributes",value:function(t,e){var n=this.svg;n.setAttribute("width",t+"px"),n.setAttribute("height",e+"px"),n.setAttribute("x","0px"),n.setAttribute("y","0px"),n.setAttribute("viewBox","0 0 "+t+" "+e),n.setAttribute("xmlns",f),n.setAttribute("version","1.1"),n.setAttribute("style","transform: translate(0,0)")}},{key:"createGroup",value:function(t,e,n){var r=this.document.createElementNS(f,"g");return r.setAttribute("transform","translate("+t+", "+e+")"),n.appendChild(r),r}},{key:"setGroupOptions",value:function(t,e){t.setAttribute("style","fill:"+e.lineColor+";")}},{key:"drawRect",value:function(t,e,n,r,o){var i=this.document.createElementNS(f,"rect");return i.setAttribute("x",t),i.setAttribute("y",e),i.setAttribute("width",n),i.setAttribute("height",r),o.appendChild(i),i}}]),t}();e.default=c},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}();var o=function(){function t(e,n,r){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.object=e,this.encodings=n,this.options=r}return r(t,[{key:"render",value:function(){this.object.encodings=this.encodings}}]),t}();e.default=o},function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}();var o=function(){function t(e){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.api=e}return r(t,[{key:"handleCatch",value:function(t){if("InvalidInputException"!==t.name)throw t;if(this.api._options.valid===this.api._defaults.valid)throw t.message;this.api._options.valid(!1),this.api.render=function(){}}},{key:"wrapBarcodeCall",value:function(t){try{var e=t.apply(void 0,arguments);return this.api._options.valid(!0),e}catch(t){return this.handleCatch(t),this.api}}}]),t}();e.default=o}]);
;
'use strict';
const $=s=>document.querySelector(s),icons={
save:'M6 3h12v18l-6-4-6 4z',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01',
profit:'M3 20V4m0 16h18M6 14l5-5 4 3 6-7m-5 0h5v5',tax:'M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 3h6m-6 5h3',
tag:'M3 3h9l10 10-9 9L3 12zM8 8h.1',truck:'M2 17V5h13v12H9m6-9h4l3 5v4h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
percent:'M5 19 19 5M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0m10 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',box:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4',
download:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',shield:'M12 2 3 6v6q1 7 9 10 8-3 9-10V6zM8 12l3 3 5-6',close:'M5 5l14 14M5 19 19 5'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)));
const money=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}),pct=n=>n.toFixed(2)+'%',kg=n=>+n.toFixed(4)+' kg';
const cost=['Product cost',420],gst=['GST rate',18,'%'],fees=['Marketplace fees','tax',['Commission',12,'%'],['Fixed fee',25],['Shipping cost',65],['Other costs',15]];
const tools=[
['Profit','Estimate your profit after marketplace fees, shipping and GST.','We remove GST from the selling price, then subtract product cost, commission on the GST-inclusive price and all other costs. Margin uses the full selling price. ROI uses product cost plus fees and expenses. Include any unrecovered fee taxes in other costs.',
[['Product details','box',['Selling price (incl. GST)',1299],cost,gst,['Packaging cost',20]],fees],
([s,c,g,p,r,f,h,o])=>{let t=s*g/(100+g),a=s*r/100+f,b=c+p+a+h+o,n=s-b-t;return ['Net profit per unit',money(n),'Profit margin',s?pct(n/s*100):'—','Return on investment',b?pct(n/b*100):'—','Price breakdown',[['Product cost',c],['Marketplace fees',a],['Shipping & packaging',h+p],['GST on sale',t],['Other costs',o],['Net profit',n]]]}],
['GST','Add GST to a base price or extract it from a total.','GST on a base price equals price × rate ÷ 100. For an inclusive amount, GST equals total × rate ÷ (100 + rate).',
[['Tax details','tax',['Price type',['Excluding GST','Including GST']],['Amount',1000],gst]],
([i,s,g])=>{let b=i?s/(1+g/100):s,t=b*g/100;return ['Total including GST',money(b+t),'Taxable value',money(b),'GST amount',money(t),'Tax breakdown',[['Base price',b],['GST',t]]]}],
['Pricing','Find a GST-inclusive selling price for your target profit margin.','Divide all fixed costs by the share left after GST, commission and target margin. Margin and commission are percentages of the GST-inclusive price. Prices round up to the next paisa.',
[['Pricing details','tag',cost,['Target margin',20,'%'],gst,['Packaging cost',20]],fees],
([c,m,g,p,r,f,h,o])=>{let d=100/(100+g)-r/100,b=c+p+f+h+o;if(d-m/100<=1e-10)throw Error('Reduce your target margin, commission or GST rate. No price covers these percentages.');let s=Math.ceil(100*b/(d-m/100)-1e-8)/100;return ['Suggested selling price',money(s),'Break-even price',money(Math.ceil(b/d*100-1e-8)/100),'Target margin',pct(m),'Price breakdown',[['Fixed costs',b],['Commission',s*r/100],['GST',s*g/(100+g)],['Net profit',s*d-b]]]}],
['Shipping','Estimate courier charges using actual and volumetric weight.','Multiply dimensions in centimetres and divide by the courier divisor. Round the larger of gross and volumetric weight up to a full billing slab. Each slab has the same rate.',
[['Parcel details','box',['Length',30,'cm'],['Width',20,'cm'],['Height',15,'cm'],['Gross weight',1,'kg']],['Courier rates','truck',['Divisor',5000,'cm³/kg'],['Slab size',0.5,'kg'],['Rate per slab',45],['Extra charges',10]]],
([l,w,h,a,d,k,r,x])=>{let v=l*w*h/d,z=Math.ceil(Math.max(v,a)/k-1e-10);return ['Estimated shipping',money(z*r+x),'Volumetric weight',kg(v),'Billable weight',kg(z*k),'Shipping breakdown',[['Freight ('+z+' slabs)',z*r],['Extra charges',x]]]}],
['Discount','Calculate the final selling price after a discount and coupon.','Apply the percentage discount to MRP first, then deduct the coupon amount. The combined saving cannot exceed the MRP.',
[['Offer details','percent',['MRP',1499],['Discount',15,'%'],['Coupon value',100]]],
([s,r,x])=>{let a=s*r/100;if(x>s-a+1e-8)throw Error('Coupon exceeds the discounted price.');return ['Final selling price',money(s-a-x),'Total savings',money(a+x),'Effective discount',s?pct((a+x)/s*100):'—','MRP breakdown',[['Final price',s-a-x],['Discount',a],['Coupon',x]]]}]
];
const amazonRates={"Automotive - Helmets & Riding Gloves":[[1000,0],[1000000000000,8.5]],"Automotive - Tyres & Rims":[[1000,0],[1000000000000,3]],"Automotive – Car and Bike parts, Brakes, Styling and body fittings, Transmission, Engine parts, Exhaust systems, Interior fitting, Suspension and Wipers":[[1000,0],[1000000000000,16]],"Automotive – Cleaning kits (Sponges, Brush, Duster, Cloths and liquids), Car interior & exterior care (Waxes, polish, Shampoo and other), Car and Bike Lighting and Paints":[[1000,0],[1000000000000,13]],"Automotive Accessories (Floor Mats, Seat/Car/Bike Covers) and Riding Gear (Face Covers and Gloves)":[[1000,0],[1000000000000,14]],"Vehicle Tools and Appliances":[[1000,0],[1000000000000,8.5]],"Oils, Lubricants":[[1000,0],[1000000000000,11.5]],"Automotive – Batteries and air fresheners":[[1000,0],[1000000000000,8.5]],"Car Electronics Devices":[[300,0],[500,7.5],[1000,9.5],[1000000000000,12]],"Car Cradles, Lens Kits & Tablet Cases":[[300,0],[1000,5],[1000000000000,28.5]],"Car Electronics Accessories":[[300,0],[1000,5],[1000000000000,15]],"Toys - Drones":[[1000,0],[1000000000000,30]],"Toys - Party Supplies, Balloons, Banners, Masks, Confetti, Birthday Celebration":[[1000,0],[1000000000000,12.5]],"Toys - Games and Puzzles, Boards Games, Adult Games and Building Sets":[[1000,0],[1000000000000,12.5]],"Toys - Infant and Pre-school Toys (Electronic and Non-Electronic)":[[1000,0],[1000000000000,11.5]],"Toys - Outdoor, Activity and Sports Toys":[[1000,0],[1000000000000,10.5]],"Toys - Plush Toys, Action Figures and Dolls":[[1000,0],[1000000000000,10.5]],"Toys - STEM, Art and Craft, Learning and Development Toys":[[1000,0],[1000000000000,11.5]],"Baby Hardlines - Swings, Bouncers and Rockers, Carriers, Walkers, Baby Safety - Guards and Locks, Baby Room Décor, Baby Furniture, Baby Car Seats and Accessories":[[1000,0],[1000000000000,6.5]],"Baby Strollers":[[1000,0],[1000000000000,9]],"Baby and Kids-Furniture and Home Décor":[[1000,0],[1000000000000,8.5]],"Baby-Walker":[[1000,0],[1000000000000,5]],"Baby - Diapers":[[1000,0],[1000000000000,9.5]],"Video Games - Consoles":[[500,7],[1000,5],[1000000000000,9]],"Video Games - Accessories":[[300,0],[1000,5],[1000000000000,13.5]],"Video Games - Online Game Services":[[1000,0],[2000,2],[1000000000000,3]],"Movies":[[500,6.5],[1000,0],[1000000000000,6.5]],"Music":[[500,6.5],[1000,0],[1000000000000,6.5]],"PA & Stage":[[300,6],[500,4.5],[1000,0],[1000000000000,11]],"Musical Instruments - Microphones":[[300,9.5],[1000,0],[1000000000000,11.5]],"Musical Instruments - Keyboards":[[500,8],[1000,0],[1000000000000,8]],"Musical Instruments - Guitars":[[500,10],[1000,0],[1000000000000,10]],"Masks":[[1000,0],[1000000000000,8]],"Personal Care Appliances - Weighing Scales and Fat Analyzers":[[1000,0],[1000000000000,13.5]],"3D Printers":[[1000,0],[1000000000000,12]],"Business and Industrial Supplies - Scientific Supplies":[[1000,0],[15000,11.5],[1000000000000,7]],"Business & Industrial Supplies - Commercial, Food Handling Equipment and Health Supplies":[[1000,0],[1000000000000,5.5]],"Business and Industrial Supplies - Electrical Testing, Dimensional Measurement, Thermal Printers, Barcode Scanners":[[1000,0],[1000000000000,6]],"Power & Hand Tools and Water Dispensers":[[1000,0],[1000000000000,10]],"Stethoscopes":[[1000,0],[1000000000000,10.5]],"Packing materials":[[1000,0],[1000000000000,5]],"Office products - Office supplies":[[1000,0],[1000000000000,13]],"Office products - Electronic Devices":[[1000,0],[1000000000000,11.5]],"Office products - Arts and Crafts":[[1000,0],[1000000000000,5]],"Office products - Writing Instruments":[[1000,0],[1000000000000,14]],"Apparel - Accessories":[[1000,0],[1000000000000,19]],"Apparel - Shorts":[[1000,0],[1000000000000,24]],"Apparel - Baby":[[1000,0],[1000000000000,7]],"Apparel - Ethnic wear":[[1000,0],[1000000000000,16.5]],"Apparel - Other innerwear":[[1000,0],[1000000000000,18.5]],"Apparel - Sleepwear":[[1000,0],[1000000000000,19]],"Apparel - Sarees and Dress Materials":[[1000,0],[1000000000000,15]],"Apparel - Men's T-shirts (except Polos, Tank tops and full sleeve tops)":[[1000,0],[1000000000000,23]],"Apparel - Women’s Innerwear and Lingerie":[[1000,0],[1000000000000,18]],"Apparel - Dress":[[1000,0],[1000000000000,19]],"Apparel - Shirts":[[1000,0],[1000000000000,21]],"Apparel - Socks and Stockings":[[1000,0],[1000000000000,19]],"Apparel - Thermals":[[1000,0],[1000000000000,19]],"Pants - Trousers, Jeans, Trackpants and Leggings":[[1000,0],[1000000000000,19]],"Backpacks, Laptop Sleeves and Bags":[[1000,0],[1000000000000,14.5]],"Eyewear - Sunglasses, Frames and zero power eye glasses":[[1000,0],[1000000000000,18.5]],"Fashion Jewellery":[[1000,0],[1000000000000,22.5]],"Fine Jewellery - Gold Coins":[[1000,0],[1000000000000,6]],"Fine Jewellery - studded":[[1000,0],[1000000000000,13]],"Fine Jewellery - unstudded and solitaire":[[1000,0],[1000000000000,5]],"Silver Jewellery":[[1000,0],[1000000000000,13]],"Silver Coins & Bars":[[1000,0],[1000000000000,6]],"Handbags":[[1000,0],[1000000000000,12]],"Luggage - Suitcase & Trolleys":[[1000,0],[1000000000000,5.5]],"Luggage - Travel Accessories":[[1000,0],[1000000000000,12]],"Flip Flops, Fashion Sandals and Slippers":[[1000,0],[1000000000000,15]],"Kids shoes":[[1000,0],[1000000000000,16]],"Shoes":[[1000,0],[1000000000000,8]],"Wallets":[[1000,0],[1000000000000,14]],"Watches":[[1000,0],[1000000000000,15]],"Camera Lenses":[[1000,7],[1000000000000,10]],"Camera and Camcorder":[[1000,5],[19000,7],[49000,9],[1000000000000,7]],"Camera Accessories":[[300,0],[1000,5],[1000000000000,13.5]],"Cases, Covers and Skins, and Screen Guards":[[1000,0],[1000000000000,25]],"Accessories - Electronics, PC and Wireless":[[300,0],[1000,5],[1000000000000,17]],"Electronic Devices (except TV, Camera & Camcorder, Camera Lenses and Accessories, GPS Devices, Speakers)":[[1000,9],[1000000000000,11]],"GPS Devices":[[300,13.5],[500,12.5],[1000000000000,13.5]],"Hard Disks":[[1000,9.5],[1000000000000,12.5]],"Headsets, Headphones and Earphones":[[1000,0],[1000000000000,18]],"Keyboards and Mouse":[[300,0],[1000,5],[1000000000000,17]],"Laptop and Camera Battery":[[300,14],[500,12.5],[1000,14],[1000000000000,15.5]],"Monitors":[[1000,6.5],[1000000000000,8]],"Tablets (including Graphic Tablets)":[[300,0],[12000,6],[1000000000000,10]],"Scanners and Printers":[[1000,9],[1000000000000,10.5]],"Memory Cards":[[500,16],[1000,5],[1000000000000,16]],"Speakers":[[500,11],[1000,11.5],[1000000000000,14]],"Power Banks and Chargers":[[1000,0],[1000000000000,20.5]],"Smart Watches and Accessories":[[300,0],[1000,5],[1000000000000,17]],"PC Components - RAM and Motherboards":[[300,0],[1000000000000,5.5]],"Entertainment Collectibles":[[300,13],[1000000000000,17]],"Software products":[[1000,0],[2000,7.5],[1000000000000,9.5]],"Cables and Adapters - Electronics, PC and Wireless":[[1000,0],[1000000000000,20]],"Musical Instruments - Other products":[[1000,0],[1000000000000,11]],"Grocery - Herbs and Spices":[[1000,0],[1000000000000,8]],"Grocery - Dried fruits and nuts":[[1000,0],[1000000000000,9]],"Grocery - Hampers and gifting":[[1000,0],[1000000000000,11.5]],"Grocery & Gourmet - Oils":[[1000,0],[1000000000000,5]],"Grocery and Gourmet - Beverages":[[1000,0],[1000000000000,10]],"Pet Foods":[[300,0],[1000,6.5],[1000000000000,9.5]],"Pet - Aquatics Supplies":[[1000,0],[1000000000000,14]],"Pet Accessories including Apparel, Collar, Leash and Harness":[[1000,0],[1000000000000,12.5]],"Pet comforters including Bed, Feeder, Cages, Carriers, Crates, Kennels and Doors":[[1000,0],[1000000000000,12.5]],"Pet Essentials including Health Care, Grooming Aids, Shower and Bath Supplies, Supplements and Vitamins, Tick and Flea Control, Dental Care":[[1000,0],[1000000000000,14]],"Beauty - Fragrance":[[500,0],[1000,14],[1000000000000,10]],"Beauty - Haircare, Bath and Shower":[[1000,0],[1000000000000,8]],"Beauty - Makeup":[[1000,0],[1000000000000,7]],"Luxury Beauty":[[500,0],[1000,9],[1000000000000,10]],"Face Wash":[[500,0],[1000,9],[1000000000000,9.5]],"Moisturizer cream":[[500,0],[1000,9],[1000000000000,9.5]],"Sunscreen":[[500,0],[1000,9],[1000000000000,9.5]],"Deodrants":[[500,0],[1000,6.5],[1000000000000,7]],"Facial steamers":[[500,0],[1000000000000,7]],"Personal Care Appliances - Grooming and Styling":[[1000,0],[1000000000000,9.5]],"Personal Care Appliances - Electric Massagers":[[1000,0],[1000000000000,14.5]],"Personal Care Appliances - Glucometer and Glucometer Strips":[[1000,0],[1000000000000,5.5]],"Personal Care Appliances - Thermometers":[[1000,0],[1000000000000,10.5]],"Personal Care Appliances - Blood Pressure Monitors":[[1000,0],[1000000000000,7.5]],"Personal Care Appliances - Electric Pain Relief Devices (Electric Heating Pads, Electric Hot Water Bags, EMS, Tens)":[[1000,0],[1000000000000,7.5]],"Personal Care Appliances - Electric Tooth brush, Oral Irrigators and Accessories":[[1000,0],[1000000000000,7.5]],"Health and Household - Sports Nutrition and Meal Replacement Shakes":[[300,0],[500,9],[1000000000000,9.5]],"Health and Household - Medical Equipment, Sexual Wellness, Adult Incontinence, Elderly Care":[[1000,0],[1000000000000,2]],"Health and Household - Ayurvedic, Homeopathic and Alternate Medicine products":[[1000,0],[1000000000000,7]],"Health and Household - Household Cleaning, Laundry, Air Fresheners, Personal Hygiene (Hand Wash )":[[1000,0],[1000000000000,8]],"Feminine Hygiene and Care":[[1000,0],[1000000000000,8]],"Health and Household - Vitamins & Mineral Health Supplements":[[300,0],[500,9],[1000,10.5],[1000000000000,11]],"Body Support - Wearables and Soft Aids":[[1000,0],[1000000000000,2]],"OTC Medicine":[[500,12],[1000000000000,15]],"Bean Bags & Inflatables":[[1000,0],[1000000000000,8]],"Rugs and Doormats":[[1000,0],[1000000000000,9]],"Clocks":[[1000,0],[1000000000000,10]],"Wall Art":[[1000,0],[1000000000000,13.5]],"Home Fragrance and Candles":[[1000,0],[1000000000000,12.5]],"Bedsheets, Blankets and covers":[[1000,0],[1000000000000,8.5]],"Home furnishing (Excluding curtain and curtain accessories)":[[1000,0],[1000000000000,11]],"Home improvement - Accessories":[[1000,0],[1000000000000,13.5]],"Office Furniture - Study Table, Office and Gaming Chairs":[[500,16.5],[1000,0],[15000,15.5],[1000000000000,11]],"Wires (Electrical Wires/cables for house wiring, adhoc usage)":[[300,0],[1000000000000,10]],"Home Storage (Excluding Kitchen Containers, Boxes, Bottles, and Kitchen Storage)":[[1000,0],[1000000000000,15]],"Wallpapers and Wallpaper Accessories":[[1000,0],[1000000000000,6.5]],"Home Decor Products":[[1000,0],[1000000000000,17]],"Wall Paints and Tools":[[1000,0],[1000000000000,6]],"Home - Waste & Recycling":[[1000,0],[1000000000000,8]],"Craft materials":[[1000,0],[1000000000000,5]],"Water Purifier and Accessories":[[1000,0],[5000,6.5],[1000000000000,7.5]],"Water Heaters and Accessories":[[1000,0],[5000,8],[1000000000000,9]],"Home improvement - Kitchen & Bath (Fittings, accessories), Cleaning Supplies, Electricals, Hardware, Building Materials":[[1000,0],[1000000000000,12]],"Sanitaryware - Toilets, Bathtubs, Basins/Sinks, Bath Mirrors & Vanities, and Shower Enclosures/partitions":[[1000,0],[10000,8],[1000000000000,6]],"Home Safety and Security Systems":[[1000,0],[1000000000000,6]],"Inverter and Batteries":[[1000,0],[1000000000000,4.5]],"Ladders":[[1000,0],[1000000000000,8]],"Indoor Lighting – Wall, ceiling fixture lights, lamp bases, lamp shades and Smart Lighting":[[1000,0],[1000000000000,12.5]],"Doors and Windows (wooden, metal, PVC/UPVC Doors & Windows)":[[1000,0],[5000,6],[1000000000000,2]],"LED Bulbs and Battens":[[1000,0],[1000000000000,14]],"Cushion Covers":[[1000,0],[1000000000000,10]],"Curtains and Curtain Accessories":[[1000,0],[1000000000000,16.5]],"Slipcovers and Kitchen Linens":[[1000,0],[1000000000000,15.5]],"Safes and Lockers with Locking Mechanism":[[1000,0],[1000000000000,12]],"Lawn & Garden - Solar Panels":[[1000,0],[1000000000000,2]],"Lawn & Garden - Leaf blower and Water pump":[[1000,0],[1000000000000,6.5]],"Lawn & Garden- Chemical Pest Control, Bird control, Plant protection, Foggers":[[1000,0],[1000000000000,9]],"Lawn & Garden - Solar Devices (Panels, Inverters, Charge controller, Battery, Lights, Solar gadgets)":[[1000,0],[1000000000000,8]],"Lawn and Garden - Plants, Seeds, Bulbs and Gardening Tools":[[1000,0],[1000000000000,11]],"Lawn & Garden - Outdoor equipments (Saws, Lawn Mowers, Cultivator, Tiller, String Trimmers, Water Pumps, Generators, Barbeque Grills, Greenhouses)":[[1000,0],[1000000000000,6.5]],"Kitchen - Glassware & Ceramicware":[[1000,0],[1000000000000,12.5]],"Kitchen - Gas Stoves & Pressure Cookers":[[1000,0],[1500,6],[1000000000000,10]],"Containers, Boxes, Bottles, and Kitchen Storage":[[1000,0],[1000000000000,12]],"Cookware, Tableware & Dinnerware":[[1000,0],[1000000000000,12.5]],"Kitchen Tools & Supplies - Choppers, Knives, Bakeware & Accessories":[[1000,0],[1000000000000,12.5]],"Major Appliances Accessories":[[1000,0],[1000000000000,16]],"Small Appliances":[[1000,0],[5000,4.5],[1000000000000,8]],"Fans and Robotic Vacuums":[[1000,0],[5000,4.5],[1000000000000,8]],"Bicycles":[[1000,0],[1000000000000,6]],"Gym Equipments":[[1000,0],[35000,12],[1000000000000,10]],"Sports - Footwear":[[1000,0],[1000000000000,16]],"Sports - Cricket and Badminton Equipments, Tennis, Table Tennis, Squash, Football, Volleyball, Basketball, Throwball and Swimming":[[1000,0],[1000000000000,8.5]],"Sports - Cricket Bats, Badminton Racquets, Tennis Racquets, Pickleball Paddles, Squash Racquets and TT Tables":[[1000,0],[1000000000000,7.5]],"Sports Collectibles":[[300,0],[1000000000000,17]],"Coin Collectibles":[[300,0],[1000000000000,15]],"Furniture - Other products":[[1000,0],[15000,15.5],[1000000000000,11]],"Toys - Other Products":[[1000,0],[1000000000000,11.5]],"Grocery and Gourmet - Other products":[[1000,0],[1000000000000,9]],"Office - Other products":[[1000,0],[1000000000000,11.5]],"Beauty - Other Products":[[500,0],[1000000000000,9]],"Health and Household - Other Products":[[300,0],[1000000000000,11.5]],"Business & Industrial Supplies - Other Products":[[1000,0],[15000,8],[1000000000000,5]],"Kitchen - Other Products":[[1000,0],[1000000000000,12.5]],"Video Games - Other products":[[300,0],[1000,5],[1000000000000,12]],"Lawn and Garden - Other products":[[1000,0],[15000,10],[1000000000000,5]],"Luggage - Other products":[[1000,0],[1000000000000,8]],"Baby - Other Products":[[1000,0],[1000000000000,7.5]],"Pet - Other Products":[[1000,0],[1000000000000,12]],"Apparel - Other Products":[[1000,0],[1000000000000,19]],"Home - other products":[[1000,0],[1000000000000,18]],"Home improvement - other products":[[1000,0],[1000000000000,13.5]],"Indoor Lighting - Others":[[1000,0],[1000000000000,16]],"Sports - Other products":[[1000,0],[1000000000000,13]],"Personal Care Appliances - Other products":[[1000,0],[1000000000000,7.5]],"Automotive - Other products":[[1000,0],[1000000000000,16]],"Breast pumps":[[1000,0],[1000000000000,7.5]],"Diaper bags":[[1000,0],[1000000000000,7.5]],"Gym Weights":[[1000,0],[1000000000000,5.5]],"Large Furniture - Sofa, Beds, Wardrobes, Recliners, Living & Dining room chairs and tables":[[1000,0],[15000,15.5],[1000000000000,11]],"Netting Cover":[[1000,0],[1000000000000,5]],"Shelfs, Cabinets, Racks & Item Stands":[[1000,0],[1000000000000,13]]};
const markets=['Amazon India','Flipkart','Meesho'],cats=['Apparel - Shirts',...Object.keys(amazonRates).filter(k=>k!=='Apparel - Shirts').sort(),'Other / custom'];
const links=['https://sell.amazon.in/fees-and-pricing','https://seller.flipkart.com/fees-and-commission','https://nsearchives.nseindia.in/annual_reports/AR_31078_MEESHO_2025_2026_A_8578643_02092026133711.pdf'];
const notes=[
'Easy Ship • Standard-size parcels only. Referral tiers cover '+Object.keys(amazonRates).length+' categories. Closing rates effective 7 Sep 2026. Use Other for an unlisted category.',
'Standard rate card up to 5 kg. Eligible sales below ₹1,000 use 0% commission. At ₹1,000 and above enter your category rate from Seller Hub. Add any fulfilment extras separately.',
'Zero commission. Enter the shipping charges you bear from your supplier panel, before tax. Use the exact quote option for non-linear slabs. Use your seller price without buyer-only delivery charges.'
];
const profiles=[{}, {}, {}];
markets.forEach((name,m)=>{
const extra=[
[['Easy Ship tier',['Standard','Premium / Advanced','Basic']],['Custom referral rate','', '%']],
[['Delivery zone',['Local','Zonal','National']],['Fulfilment',['Non-FBF','FBF']],['Category commission','', '%']],
[['Shipping tariff',['Per 500 g','Exact quote']],['First 500 g or quote',''],['Each extra 500 g','']]
][m];
tools.push([name+' Profit', ['Easy Ship referral, closing and weight handling fees.','Estimate fixed, collection, commission and delivery charges.','Model zero commission and your supplier shipping rates.'][m],
notes[m]+' Use the higher of packed weight and volumetric weight (L × W × H in cm ÷ 5,000). Leave all dimensions zero to use packed weight alone. Profit deducts GST on the sale, costs and fees including unrecovered fee tax. Margin uses the full price. Estimates exclude withholding and account-specific adjustments.',
[['Product details','box',['Category',m?['Clothing','Accessories','Beauty','Electronics','Footwear','Home & kitchen','Grocery','Books','Toys','Other']:cats],['Price incl. GST',899],cost,gst,['Packaging',20]],
['Packed parcel','truck',['Weight',450,'g'],['Length',0,'cm'],['Width',0,'cm'],['Height',0,'cm'],...extra],
['Other expenses','tax',['GST on fees',18,'%'],['Ads, returns & extras',0],['Fee GST treatment',['Include as cost','Fully recovered as credit']]]],
v=>{
let [cat,s,c,g,p,w,l,b,h,a,r,x]=v,[tax,o,credit]=v.slice(-3);
if(!w||!s)throw Error('Enter a positive selling price and packed weight.');
if((l||b||h)&&!(l&&b&&h))throw Error('Enter all three dimensions or leave them all at zero.');
let weight=Math.max(w/1000,l*b*h/5000),slabs=Math.ceil(weight*2-1e-10),rate=0,fixed=0,collect=0,ship=0;
if(!m){
rate=amazonRates[cats[cat]]?.find(([max])=>s<=max)[1]??r;
fixed=s<=300?2:s<=500?23:s<=1000?48:79;
ship=(weight<=.5?55:weight<=1?75:112+34*Math.max(0,Math.min(5,Math.ceil(weight))-2)+18*Math.max(0,Math.ceil(weight)-5))+[0,-2,4][a];
}else if(m===1){
if(weight>5)throw Error('The public Flipkart rate table covers up to 5 kg. Check your Seller Hub quote for heavier parcels.');
rate=s<1000?0:x;fixed=s<=500?(r?14:16):s<=1000?30:r?50:55;collect=s<=750?12.5:s*.02;
ship=[[47,54,68],[4,19,26],[13,17,28],[10,18,22],[8,11,17],[8,11,17],[7,10,16],[7,10,16]].slice(0,slabs<=6?slabs:6+Math.ceil(weight-3)).reduce((t,row)=>t+row[a],0);
}else ship=r+(a?0:(slabs-1)*x);
const round=n=>Math.round((n+1e-9)*100)/100,commission=round(s*rate/100),saleTax=round(s*g/(100+g)),base=round(commission+fixed+collect+ship),feeTax=round(base*tax/100),net=round(s-saleTax-c-p-o-base-(credit?0:feeTax));
let rows=[['Selling price',s],['GST on sale',saleTax],['Product cost',c],['Packaging',p],[(m?'Commission':'Referral')+' ('+rate+'%)',commission],...(m===2?[]:[['Closing / fixed fee',fixed]]),...(m===1?[['Collection fee',collect]]:[]),['Shipping · '+kg(weight),ship],['GST on fees'+(credit?' (credited)':''),feeTax],['Ads, returns & extras',o],['Net profit',net]];
return ['Net profit per unit',money(net),'Profit margin',pct(net/s*100),'Fees incl. GST',money(base+feeTax),'Per-unit breakdown',rows]
}])
});
function tune(){
let m=current-5;if(m<0)return;
let e=form.elements;
function toggle(j,on){e[j].disabled=!on;e[j].closest('label').hidden=!on;e[j].closest('label').style.display=on?'':'none'}
if(m===0)toggle(10,+e[0].value===cats.length-1);
if(m===1)toggle(11,+e[1].value>=1000);
if(m===2)toggle(11,!+e[9].value&&Math.max(+e[5].value,+e[6].value*e[7].value*e[8].value/5)>500);
let start=m===1?11:10;
if(m){
let id=()=>e[0].value+'-'+e[9].value;
e[0].onchange=e[9].onchange=()=>{let vals=profiles[m][id()]||[];for(let j=start;j<=11;j++)e[j].value=vals[j-start]??'';update()};
for(let j=start;j<=11;j++)e[j].onchange=()=>profiles[m][id()]=Array.from(e).slice(start,12).map(el=>el.value)
}
}
function ratePrompt(j){
const field=form.elements[j];
if(field.value||current<5||j<9)return;
const desc=current===6?'Use the commission percentage for this category in Seller Hub. The public zero-commission offer applies below ₹1,000.':current===7?'Use your supplier panel shipping rate before GST. If you only have a total quote, choose Exact quote.':'Enter the referral percentage for the selected price and category.';
result.innerHTML='<div class="hero"><h2>Rate needed</h2><p style="color:white;margin-top:8px">'+fields[j][0]+'</p></div><div class="body"><p>'+desc+'</p><button class="secondary" type="button" id="locate">Enter rate</button></div>';
$('#locate').onclick=()=>{field.scrollIntoView({block:'center'});field.focus()}
}
function searchCategory(){
if(current!==5)return;
const select=form.elements[0],search=document.createElement('input');
search.type='search';search.placeholder='Find a category…';search.setAttribute('aria-label','Search Amazon categories');search.className='field';
search.style.cssText='width:100%;margin-top:16px;font-size:14px';
form.querySelector('.fields').before(search);
search.setAttribute('form','separate-search');
search.oninput=ev=>{ev.stopPropagation();let q=search.value.toLowerCase().trim(),first=-1;Array.from(select.options).forEach((o,j)=>{o.hidden=!o.text.toLowerCase().includes(q)&&j!==cats.length-1;if(!o.hidden&&first<0)first=j});if(q){select.selectedIndex=first;update()}};
}

const types=['EAN','ISBN','ASIN','IMEI','Number','Fixed-length number','Float number','Prime number','PIN','WPS PIN','Address','City address','Coin address','IP address','My public IP','MAC address','MAC vendor lookup','Date','Date and time','Time','Hex string','Secret key (64 bytes)','Password','htpasswd','Base64','Bytes','Hash','UUID'];
const pick=n=>{let a=new Uint32Array(1),max=4294967296-4294967296%n;do crypto.getRandomValues(a);while(a[0]>=max);return a[0]%n};
const randomBytes=n=>crypto.getRandomValues(new Uint8Array(n)),hex=a=>Array.from(a,b=>b.toString(16).padStart(2,'0')).join(''),chars=(n,set='0123456789')=>Array.from({length:n},()=>set[pick(set.length)]).join(''),b64=a=>btoa(String.fromCharCode(...a)),digest=async(a,k='SHA-256')=>new Uint8Array(await crypto.subtle.digest(k,a));
const gtin=s=>s+(10-[...s].reverse().reduce((a,b,i)=>a+b*(i%2?1:3),0)%10)%10;
const luhn=s=>s+(10-[...s].reverse().reduce((a,b,i)=>a+(i%2?+b:2*b>9?2*b-9:2*b),0)%10)%10;
async function generateOne(i,n,arg,opt){
let s;
switch(i){
case 0:return gtin(chars(opt?7:12));
case 1:if(!opt)return gtin('978'+chars(9));s=chars(9);let d=(11-[...s].reduce((a,b,j)=>a+b*(10-j),0)%11)%11;return s+(d===10?'X':d);
case 2:return 'B0'+chars(8,'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
case 3:return luhn(chars(14));
case 4:return String(pick(1000000));
case 5:return (pick(9)+1)+chars(n-1);
case 6:return (pick(1000000)/10000).toFixed(4);
case 7:for(;;){let p=pick(49000)+1000,j=2;while(j*j<=p&&p%j)j++;if(j*j>p)return String(p)}
case 8:return chars(n);
case 9:s=chars(7);return s+(10-[...s].reduce((a,b,j)=>a+b*(j%2?1:3),0)%10)%10;
case 13:return opt?'2001:db8::'+hex(randomBytes(2)):'192.0.2.'+(1+pick(254));
}}
const directory=[
 ['Numbers & IDs',[4,5,6,7,8,9,3,1,0,2]],
 ['Addresses & networks',[10,11,12,13,14,15,16]],
 ['Date & time',[17,18,19]],['Hexadecimal',[20,21]],['Developer tools',[22,23,24,25,26,27]]
];
const geo=[
 ['Mumbai','Maharashtra','India','400001','18.94, 72.84'],['Delhi','Delhi','India','110001','28.63, 77.22'],['Bengaluru','Karnataka','India','560001','12.97, 77.59'],['Jaipur','Rajasthan','India','302001','26.91, 75.79'],['Hyderabad','Telangana','India','500001','17.39, 78.49'],['Chennai','Tamil Nadu','India','600001','13.08, 80.27'],['Kolkata','West Bengal','India','700001','22.57, 88.36'],['Pune','Maharashtra','India','411001','18.52, 73.86'],['Ahmedabad','Gujarat','India','380001','23.02, 72.57'],['Kochi','Kerala','India','682001','9.97, 76.24'],['Lucknow','Uttar Pradesh','India','226001','26.85, 80.95'],['Guwahati','Assam','India','781001','26.18, 91.75'],
 ['London','England','UK','SW1A 1AA','51.51, -0.13'],['Manchester','England','UK','M1 1AE','53.48, -2.24'],['New York','NY','USA','10001','40.71, -74.01'],['Seattle','WA','USA','98101','47.61, -122.33'],['Toronto','Ontario','Canada','M5V 1J1','43.65, -79.38'],['Sydney','NSW','Australia','2000','-33.87, 151.21'],['Berlin','Berlin','Germany','10115','52.52, 13.40'],['Paris','Île-de-France','France','75001','48.86, 2.35'],['Tokyo','Tokyo','Japan','100-0001','35.68, 139.69']
];
let registry,ouiKeys;
function vendorData(){if(!registry){registry=JSON.parse(fflate.strFromU8(fflate.decompressSync(Uint8Array.from(atob(vendorZip),c=>c.charCodeAt(0)))));ouiKeys=Object.keys(registry)}}
const fmtDate=['YYYY-MM-DD','DD/MM/YYYY','MM/DD/YYYY','DD.MM.YYYY','D.M.YYYY','D Month YYYY','D. Month YYYY','Month D, YYYY','Day, D. Month YYYY','Day (short), D. Month YYYY','Day (short), D Mon YYYY'];
const digests=['SHA-256','SHA-384','SHA-512','SHA-1','SHA-224','MD5','RIPEMD-160','CRC-32','Adler-32','CRC-16 Modbus','CRC-16 XModem'];
const configs=[
 [['Format',['EAN-13','EAN-8']]], [['Format',['ISBN-13','ISBN-10']]],[],[],
 [['Minimum',1],['Maximum',1000]], [['Digits',10,1,128]], [['Minimum',0],['Maximum',100],['Decimal places',2,0,6]], [['Minimum',2,2,1000000],['Maximum',1000,2,1000000]],
 [['Digits',4,4,12]], [['Length',['8 digits','10 digits (sample)']]],
 ...[0,1].map(()=>[['Country',['India','Worldwide',...new Set(geo.slice(12).map(r=>r[2]))]],['Coordinates',['Hide','Include']]]),
 [['Network',['Bitcoin testnet','Litecoin testnet (P2SH)']]],
 [['Format',['IPv4','IPv4 private','IPv4 public format','IPv6','IPv4 documentation','IPv6 documentation']]],[],
 [['Vendor',['Locally administered','Random IEEE prefix','Choose vendor']],['Divider',['Colon','Hyphen','Dot','Space','None']],['Vendor name or OUI','', 'search']],
 [['MAC address or prefix','00:50:56','text']],
 [['Format',fmtDate],['Period',['Either','Past','Future']]],
 [['Format',fmtDate],['Period',['Either','Past','Future']],['Clock',['24 hour','12 hour']],['Seconds',['Show','Hide']]],
 [['From','00:00','time'],['To','23:59','time'],['Clock',['24 hour','12 hour']],['Seconds',['Show','Hide']]],
 [['Characters',20,1,256],['Case',['Lowercase','Uppercase']]], [['Output',['Hex','Base64']]],
 [['Length',20,4,128],['Character types','', 'checks']],
 [['Username','seller','text'],['Password','','password']],
 [['Bytes',24,1,256],['Encoding',['Standard','URL safe']],['Text (optional)','','text']],
 [['Bytes',8,1,128],['Base',['Hexadecimal','Decimal','Octal','Binary']]],
 [['Algorithm',digests],['Text to hash','','text']],
 [['Version',['4 • Random','3 • Name / MD5','5 • Name / SHA-1']],['Name (optional)','','text'],['Namespace',['DNS','URL','OID','X.500']]]
];
const gx=j=>$('#gc'+j),gv=j=>gx(j).value,gn=j=>Number(gv(j)),gi=j=>gx(j).selectedIndex;
function prepareGen(i){
 const ok=(x,msg)=>{if(!x)throw Error(msg)};
 if([4,6,7].includes(i)){
 const a=gn(0),b=gn(1);ok(b>=a,'Maximum must be at least the minimum.');
 if(i===7){
 let mark=new Uint8Array(b+1),pool=[];
 for(let p=2;p<=b;p++)if(!mark[p]){if(p>=a)pool.push(p);for(let k=p*p;k<=b;k+=p)mark[k]=1}
 ok(pool.length,'No primes in this range.');return ()=>String(pool[pick(pool.length)])
 }
 let places=i===6?gn(2):0,scale=10**places,lo=Math.ceil(a*scale-1e-6),hi=Math.floor(b*scale+1e-6);
 ok(hi>=lo,'Increase decimal places or widen the range.');
 return ()=>{let span=hi-lo+1;return ((lo+(span<=4294967296?pick(span):Math.floor((pick(67108864)*134217728+pick(134217728))/9007199254740992*span)))/scale).toFixed(places)}
 }
 if(i===15||i===16)vendorData();
 if(i===15&&gi(0)===2){let q=gv(2).trim().toLowerCase(),pool=ouiKeys.filter(k=>registry[k].toLowerCase().includes(q)||k.toLowerCase().startsWith(q.replace(/[:. -]/g,'')));ok(q&&pool.length,'Enter a matching vendor name or prefix.');return ()=>mac(pool[pick(pool.length)])}
 if(i===22){let pools=['ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz','0123456789','!@#$%^&*()-_+=?'].filter((_,k)=>$('#use'+k).checked);ok(pools.length,'Select at least one character type.');return ()=>{let a=[...pools.map(p=>chars(1,p)),...chars(gn(0)-pools.length,pools.join(''))];for(let j=a.length-1;j;j--){let k=pick(j+1);[a[j],a[k]]=[a[k],a[j]]}return a.join('')}}
 return ()=>makeValue(i)
}
function mac(prefix){return (prefix+hex(randomBytes(3))).toUpperCase().match(/../g).join([':', '-', '.', ' ', ''][gi(1)])}
function formatRandomTime(t){
 let h=Math.floor(t/3600),pad=n=>String(n).padStart(2,'0');return pad(gi(2)?h%12||12:h)+':'+pad(Math.floor(t/60)%60)+(gi(3)?'':':'+pad(t%60))+(gi(2)?h<12?' AM':' PM':'')
}
async function makeValue(i){
 const encode=s=>new TextEncoder().encode(s);
 switch(i){
 case 0:case 1:return generateOne(i,0,'',gi(0));
 case 2:case 3:return generateOne(i);
 case 5:case 8:return generateOne(i,gn(0));
 case 9:return gi(0)?chars(10):generateOne(9);
 case 10:case 11:{
 let pool=geo.filter(r=>gi(0)===1||r[2]===gv(0)),[city,state,country,zip,loc]=pool[pick(pool.length)];
 return (i===10?(1+pick(999))+' Sample '+['Lane','Road','Street','Avenue'][pick(4)]+', ':'')+[city,state,zip,country].join(', ')+(gi(1)?' ('+loc+')':'')
 }
 case 12:{let a=Uint8Array.of(gi(0)?58:111,...randomBytes(20)),check=(await digest(await digest(a))).slice(0,4),v=BigInt('0x'+hex([...a,...check])),s='';while(v){s='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'[Number(v%58n)]+s;v/=58n}return s}
 case 13:{
 if(gi(0)>=4)return generateOne(13,0,'',gi(0)-4);
 if(gi(0)===3)return hex(randomBytes(16)).match(/..../g).join(':');
 if(gi(0)===1)return ['10.'+pick(256),'172.'+(16+pick(16)),'192.168'][pick(3)]+'.'+pick(256)+'.'+(pick(254)+1);
 if(!gi(0))return randomBytes(4).join('.');
 let a;do a=pick(223)+1;while([10,100,127,169,172,192,198,203].includes(a));return a+'.'+pick(256)+'.'+pick(256)+'.'+(pick(254)+1)
 }
 case 14:{const res=await fetch('https://api64.ipify.org?format=json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});let {ip}=await res.json();if(!/^[.a-fA-F0-9:]+$/.test(ip))throw Error('Invalid IP response.');return ip}
 case 15:return mac(gi(0)?ouiKeys[pick(ouiKeys.length)]:'02'+hex(randomBytes(2)));
 case 16:{let prefix=gv(0).replace(/[. :-]/g,'').toUpperCase();if(!/^[A-F0-9]{6}([A-F0-9]{6})?$/.test(prefix))throw Error('Enter 6 or 12 hexadecimal digits.');return registry[prefix.slice(0,6)]||'No MA-L assignment found for this prefix.'}
 case 17:case 18:{
 let date=new Date(Date.parse(todayIN())+(gi(1)===1?-1:gi(1)===2?1:pick(2)?1:-1)*(pick(3652)+1)*86400000),[y,m,d]=date.toISOString().slice(0,10).split('-'),f=(k,v)=>date.toLocaleDateString('en-US',{[k]:v,timeZone:'UTC'}),month=f('month','long'),day=f('weekday','long');
 return [y+'-'+m+'-'+d,d+'/'+m+'/'+y,m+'/'+d+'/'+y,d+'.'+m+'.'+y,+d+'.'+(+m)+'.'+y,+d+' '+month+' '+y,+d+'. '+month+' '+y,month+' '+(+d)+', '+y,day+', '+(+d)+'. '+month+' '+y,day.slice(0,3)+', '+(+d)+'. '+month+' '+y,day.slice(0,3)+', '+(+d)+' '+month.slice(0,3)+' '+y][gi(0)]+(i===18?' '+formatRandomTime(pick(86400)):'')
 }
 case 19:{let a=gx(0).valueAsNumber/1000,b=gx(1).valueAsNumber/1000;if(a>b)throw Error('Choose an end time after the start.');return formatRandomTime(a+pick(b-a+60))}
 case 20:{let s=hex(randomBytes(Math.ceil(gn(0)/2))).slice(0,gn(0));return gi(1)?s.toUpperCase():s}
 case 21:return gi(0)?b64(randomBytes(64)):hex(randomBytes(64));
 case 23:{if(!/^[a-zA-Z0-9._-]{1,64}$/.test(gv(0))||encode(gv(1)).length>72)throw Error('Use a simple username and a password up to 72 UTF-8 bytes.');let u=gv(0),p=gv(1);return u+':'+(await bcrypt.hash(p,12)).replace(/^\$2[ab]\$/,'$2y$')}
 case 24:{let b=b64(gv(2)?encode(gv(2)):randomBytes(gn(0)));return gi(1)?b.replaceAll('+','-').replaceAll('/','_').replace(/=+$/,''):b}
 case 25:{let t=gi(1);return [...randomBytes(gn(0))].map(n=>n.toString([16,10,8,2][t]).padStart([2,1,3,8][t],'0')).join(' ')}
 case 26:{
 let s=gv(1),a=encode(s),k=gi(0);if(k<4)return hex(await digest(a,gv(0)));
 if(k<7)return CryptoJS[['SHA224','MD5','RIPEMD160'][k-4]](s).toString();
 let crc=k===7?-1:k===9?65535:0,x=1,y=0;
 for(let b of a){if(k===8){x=(x+b)%65521;y=(y+x)%65521;continue}
 crc^=k===10?b<<8:b;for(let j=0;j<8;j++)crc=k===10?((crc<<1)^(crc&32768?4129:0))&65535:(crc>>>1)^(crc&1?k===7?0xedb88320:0xa001:0)}
 return ((k===8?y*65536+x:k===7?~crc:crc)>>>0).toString(16).padStart(k>8?4:8,'0')
 }
 case 27:{
 if(!gi(0))return crypto.randomUUID();
 let ns='6ba7b81'+['0','1','2','4'][gi(2)]+'9dad11d180b400c04fd430c8',payload=ns+hex(encode(gv(1)||crypto.randomUUID())),version=gi(0)===1?3:5;
 let hash=CryptoJS[version===3?'MD5':'SHA1'](CryptoJS.enc.Hex.parse(payload)).toString().slice(0,32).split('');hash[12]=version;hash[16]=((parseInt(hash[16],16)&3)|8).toString(16);return hash.join('').replace(/^(........)(....)(....)(....)/,'$1-$2-$3-$4-')
 }
 }
}
function generator(selected=0){
current=8;tabs.forEach((t,j)=>j===8?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));
$('.actions').hidden=true;$('.actions').style.display='none';$('#legacy>details').style.display='none';
$('#internalTitle').textContent='Data generators';$('#subtitle').textContent='28 tools for product codes, test records and developer data.';
const hub=$('#genDirectory');hub.hidden=false;
hub.innerHTML='<div class="row"><input type="search" id="findTool" aria-label="Search generators" placeholder="Search all 28 generators"><select id="groupTool" aria-label="Filter category"><option>All categories</option>'+directory.map(([g])=>'<option>'+g+'</option>').join('')+'</select></div><div id="choices"></div>';
form.innerHTML='<h2 id="genTitle"></h2><div id="options"></div>';
let i=selected;
function draw(){
 let term=$('#findTool').value.trim().toLowerCase(),group=$('#groupTool').selectedIndex;
 let wrap=$('#choices');wrap.replaceChildren();
 directory.forEach(([name,ids],index)=>{
 if(group&&group!==index+1)return;
 let filtered=ids.filter(j=>(types[j]+' '+name+' '+(['barcode','book','amazon','mobile','integer','length','decimal','prime','pin','wps','street','city','bitcoin litecoin','ipv4 ipv6','public ip','oui','vendor','date','datetime','time','hexadecimal','secret key','password','apache bcrypt','base64','bytes','md5 sha crc','guid'][j])).toLowerCase().includes(term));
 if(!filtered.length)return;
 let section=document.createElement('div'),title=document.createElement('b');title.textContent=name;section.append(title);wrap.append(section);
 filtered.forEach(j=>{let b=document.createElement('button');b.textContent=types[j];b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;settings();draw();if(innerWidth<800)form.scrollIntoView({block:'start'})};section.append(b)})
 });
 if(!wrap.children.length)wrap.textContent='No matches. Try a different category or search.'
}
$('#findTool').oninput=draw;$('#groupTool').onchange=draw;
function settings(){
 $('#genTitle').textContent=types[i];let single=[14,16,23,26].includes(i);
 let html=configs[i].map(([label,v,min,max],j)=>{
 if(min==='checks')return '<div class="full checks">'+['A–Z','a–z','0–9','Symbols'].map((l,k)=>'<label><input type="checkbox" checked id="use'+k+'">'+l+'</label>').join('')+'</div>';
 let id='id="gc'+j+'"',control=Array.isArray(v)?'<select '+id+'>'+v.map(s=>'<option>'+s+'</option>').join('')+'</select>':typeof v==='number'?'<input '+id+' type="number" value="'+v+'" required step="'+(i===6&&j<2?'0.000001':'1')+'" min="'+(min??-1000000000)+'" max="'+(max??1000000000)+'">':'<input '+id+' type="'+min+'" autocomplete="off" maxlength="4096" value="'+v+'" '+(min==='time'||i===23||i===16?'required':'')+'>';
 return '<label class="'+(['password','text','search'].includes(min)?'full':'')+'">'+label+'<span class="field">'+control+'</span></label>'
 }).join('');
 let note=({9:'Ten-digit samples are random test numbers.',10:'Fictional streets with sample locality data. Do not use for delivery.',11:'Sample city records from a curated list.',12:'Synthetic test network addresses only. No private keys are created. Never send funds.',13:'Public-format samples may belong to real networks. Use documentation ranges for examples.',14:'Get my IP sends a request to ipify only when clicked. The service sees your public IP.',15:'Use generated MACs as samples only. Vendor mode uses IEEE MA-L prefixes.',16:'Offline IEEE MA-L snapshot • 40751 vendor prefixes. Smaller assignments may be missing.',21:'Keep secret keys private. This page does not save generated keys.',22:'For sensitive accounts choose a long password and store it securely.',23:'Apache bcrypt, cost 12. Maximum 72 UTF-8 bytes. Input is processed locally.',24:'Leave text empty to generate random bytes.',26:'Hashes the exact UTF-8 text, including blank input. Legacy digests are for compatibility.',27:'Versions 3 and 5 give a repeatable UUID for a namespace and name. Leave the name blank for random input.'})[i]||(i<=3?'Test identifiers only. A valid format does not register a product.':'Results stay in this tab until you change tools.');
 $('#options').innerHTML='<div class="fields">'+html+(single?'':'<label>Quantity (1–500)<span class="field"><input type="number" id="qty" required min="1" max="500" value="1"></span></label>')+'</div><p class="note">'+note+'</p><button type="submit" id="run" class="primary">'+(i===14?'Get my IP':i===16?'Find vendor':i===26?'Calculate hash':'Generate')+'</button>';
 result.innerHTML='<div class="hero"><h2>Results</h2></div><div class="body"><p id="status">Ready to generate.</p><textarea readonly hidden id="list" aria-label="Generated results"></textarea><div id="downloads" hidden><button type="button" class="secondary" id="copy">Copy all</button><button type="button" class="secondary" id="txt">Download TXT</button><button type="button" class="secondary" id="gcsv">Download CSV</button>'+(i===0?'<button type="button" class="secondary" id="barLink">Create barcode sheet</button>':'')+'</div>'+(i===14?'<a href="https://api64.ipify.org/" target="_blank" rel="noreferrer">Open ipify directly ↗</a>':'')+'</div>';
 let run=$('#run'),status=$('#status'),list=$('#list');
 const sync=()=>{
 if(i===15)gx(2).closest('label').hidden=gi(0)!==2;
 if(i===27)gx(1).closest('label').hidden=gx(2).closest('label').hidden=gi(0)===0;
 if(i===24)gx(0).disabled=!!gv(2);
 if(!single)$('#qty').disabled=i===24&&!!gv(2)||i===27&&gi(0)>0&&!!gv(1);
 list.hidden=true;list.value='';$('#downloads').hidden=true;status.textContent='Ready to generate.'
 };
 form.oninput=sync;sync();
 form.onsubmit=async ev=>{
 ev.preventDefault();if(run.disabled)return;run.disabled=true;
 try{
 let count=single||$('#qty').disabled?1:+$('#qty').value,lines=[],name=types[i],make=prepareGen(i);
 status.textContent='Working…';$('#downloads').hidden=true;list.hidden=true;
 for(let j=0;j<count;j++){lines.push(await make());if(!run.isConnected)return}
 if(i===23)gx(1).value='';
 list.value=lines.join('\n');list.hidden=false;status.textContent=count+' result'+(count===1?'':'s');$('#downloads').hidden=false;
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(list.value);status.textContent='Copied'}catch{list.select();status.textContent='Use your device’s Copy command.'}};
 $('#txt').onclick=()=>downloadOps(new Blob([list.value],{type:'text/plain'}),name+'.txt');
 $('#gcsv').onclick=()=>saveReport([[name],...lines.map(v=>[/^[=+@-]/.test(v)?"'"+v:v])],name);
 if(i===0){$('#barLink').disabled=count>200;$('#barLink').onclick=()=>{drafts[1]=[gi(0)?'EAN-8':'EAN-13','1',list.value];sendBars()};if(count>200)status.textContent+=' • Use up to 200 for labels.'}
 if(innerWidth<800)result.scrollIntoView({block:'nearest'})
 }catch(e){status.textContent=e.message||'Generation failed.'}finally{run.disabled=false}
 }
}
draw();settings()
}
let current=0,states=[],fields,values,output;
const form=$('#inputs'),result=$('#results'),tabs=[...document.querySelectorAll('nav button,.shops button')],dlg=$('dialog'),content=$('#content');
form.className='card';form.onsubmit=e=>e.preventDefault();
function render(i){closeDoc();form.onsubmit=e=>e.preventDefault();$("#genDirectory").hidden=true;current=i;clearPlan();
form.oninput=i===8?null:update;
result.classList.toggle('market',i>=5&&i<8);
if(i===8)return generator();
$('.actions').hidden=false;$('.actions').style.display='';$('#legacy>details').style.display='';

current=i;const [name,sub,method,groups]=tools[i];
tabs.forEach((t,j)=>j===i?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));
$('#internalTitle').textContent=name+' Calculator';$('#subtitle').textContent=sub;$('#method').textContent=method;$('#legacy>details summary').innerHTML=icon('help')+'How does the '+name+' calculator work?';
fields=groups.flatMap(g=>g.slice(2));
form.innerHTML=(i>=5?'<div class="notice">'+notes[i-5]+' <a rel="noreferrer" target="_blank" href="'+links[i-5]+'">Source ↗</a> · Checked 20 Dec 2026</div>':'')+groups.map(([title,k,...list])=>'<h2>'+icon(k)+title+'</h2><div class="fields">'+list.map(([label,v,u='₹'])=>'<label class="'+(Array.isArray(v)?'full':'')+'">'+label+'<span class="field">'+(Array.isArray(v)?'<select>'+v.map((o,j)=>'<option value="'+j+'">'+o+'</option>').join('')+'</select>':(u==='₹'?u:'')+'<input required type="number" inputmode="decimal" min="'+(i===3&&u!=='₹'?'0.0001':'0')+'" max="'+(u==='%'?100:i===3&&u!=='₹'?10000:1e9)+'" step="'+(i===3&&u!=='₹'?'0.0001':'0.01')+'" value="'+v+'">'+(u==='₹'?'':u))+'</span></label>').join('')+'</div>').join('<hr>')+'<p class="note">Example values shown by default. Enter your actual costs and rates.</p>';
if(states[i])Array.from(form.elements).forEach((e,j)=>e.value=states[i][j]??'');
searchCategory();update()}
const colors=['#3366ef','#8b65ed','#ffab43','#24b9cd','#acb9cf','#12b886','#4171c3','#9873c9','#e29726','#15aa98','#15aa98'];
function update(){
tune();
values=states[current]=Array.from(form.elements,e=>e.value);output=null;
try{
let j=Array.from(form.elements).findIndex(e=>!e.disabled&&!e.validity.valid);
if(j>=0){let e=form.elements[j];throw Error(fields[j][0]+' must be between '+e.min+' and '+e.max+' in increments of '+e.step+'.')}
let [label,total,l1,v1,l2,v2,title,rows]=tools[current][4](values.map(Number));
let sum=rows.reduce((s,[,n])=>s+Math.abs(n),0);
let wave=Array.from({length:18},(_,i)=>'<path d="M120 230 Q265 '+(95+i*6)+' 355 '+(118+i*4)+' T530 '+(-80+i*8)+'"/>').join('');
result.innerHTML='<div class="hero"><svg aria-hidden="true" viewBox="0 0 490 215" preserveAspectRatio="none">'+wave+'</svg><div class="row">'+label+'<span class="live">Live</span></div><strong>'+total+'</strong><div class="metrics"><div>'+l1+'<b>'+v1+'</b></div><div>'+l2+'<b>'+v2+'</b></div></div></div><div class="body"><h2>'+title+'</h2><div class="bar">'+rows.map(([,n],i)=>'<div style="background:'+colors[i]+';width:'+(sum?Math.max(0,n)/sum*100:0)+'%"></div>').join('')+'</div>'+rows.map(([l,n],i)=>'<div class="row item"><span class="label"><i class="dot" style="background:'+(n<0?'#db4057':colors[i])+'"></i>'+l+'</span><b>'+money(n)+'</b></div>').join('')+'<button class="secondary" id="export">'+icon('download')+'Download CSV</button></div>';
output=[[label,total],[l1,v1],[l2,v2],...rows.map(([l,n])=>[l,money(n)])];$('#export').onclick=download;
}catch(err){result.innerHTML='<p id="msg" class="body"></p>';$('#msg').textContent=err.message;let invalid=Array.from(form.elements).findIndex(e=>!e.disabled&&!e.validity.valid);if(invalid>=0)ratePrompt(invalid)}
$('#save').disabled=!output;refreshPlan()}
function download(){
let rows=[['Input','Value'],...fields.flatMap(([l,v,u='₹'],j)=>form.elements[j].disabled?[]:[[l,Array.isArray(v)?v[values[j]]:values[j]+' '+u]]),['Result','Value'],...output];
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='SellerKit-'+tools[current][0]+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
form.oninput=update;tabs.forEach((t,i)=>t.onclick=()=>render(i));$('#reset').onclick=()=>{states[current]=null;render(current)};
function modal(title){$('#modalTitle').textContent=title;content.replaceChildren();dlg.showModal()}
$('#close').onclick=()=>dlg.close();
$('#help').onclick=()=>{modal('How to use SellerKit');content.innerHTML='<p>Choose a tool and replace the example amounts. Results update as you type. Reset restores the active example.</p><p>For profit and pricing, enter the commission percentage charged on the full sale price. Combine all fixed marketplace charges in Fixed fee. Use per-unit costs throughout. Amazon uses Easy Ship for standard parcels. Flipkart and Meesho remember the category rates you enter during this session. Save a calculation to reuse the inputs later.</p><p>Save keeps up to 50 calculations in this browser. Select a saved result to reopen it. Download CSV for a permanent copy.</p>'};
let saved=[],key='sellerkit-v1';
try{let data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data))saved=data.filter(x=>x&&Number.isInteger(x.i)&&tools[x.i]&&Array.isArray(x.v)&&x.v.every(n=>typeof n==='string'&&Number.isFinite(+n))&&typeof x.name==='string').slice(0,50)}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved));return true}catch{return false}}
function showSaved(title='Saved calculations'){modal(title);
if(!saved.length)content.textContent='No saved calculations yet.';
saved.forEach((x,j)=>{let row=document.createElement('div'),open=document.createElement('button'),remove=document.createElement('button');row.className='row saved';open.textContent=x.name;open.onclick=()=>{if(x.i===current){states[x.i]=x.v;render(x.i);dlg.close()}else{location.href=routes["c"+x.i]+"#saved-"+j}};remove.textContent='Remove';remove.onclick=()=>{saved.splice(j,1);showSaved(persist()?'Saved calculations':'Storage unavailable')};row.append(open,remove);content.append(row)})}
$('#saved').onclick=()=>showSaved();$('#save').onclick=()=>{saved.unshift({i:current,v:values,name:tools[current][0]+' · '+output[0][1]+' · '+new Date().toLocaleString('en-IN')});saved.length=Math.min(50,saved.length);showSaved(persist()?'Calculation saved':'Saved for this session only')};
const planning=$('#planning'),panel=$('#planner'),buttons=[...planning.querySelectorAll('button')];
let mode=0,planInputs={},report=[];
const sample='SKU,Price,Cost,Weight_g\nSHIRT-S,899,420,450\nSHIRT-M,999,460,550\nSHIRT-L,1199,510,720';
function clearPlan(){
 mode=0;panel.hidden=true;planning.hidden=current<5||current>7;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(!j)));
}
function saveReport(rows,name){
 const csv=rows.map(row=>row.map(val=>'"'+String(val).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='SellerKit-'+name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function planField(id,label,value,options){
 let markup=options?'<select id="'+id+'">'+options.map((v,j)=>'<option value="'+j+'">'+v+'</option>').join('')+'</select>':'<input id="'+id+'" type="number" required step="0.01" min="0" max="'+(label.includes('%')?100:10000000)+'" placeholder="Enter rate">';
 return '<label>'+label+'<span class="field">'+markup+'</span></label>'
}
function openPlan(i){
 clearPlan();if(!i)return;
 mode=i;panel.hidden=false;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const m=current-5,existing=j=>states[5+j]||tools[5+j][3].flatMap(g=>g.slice(2).map(f=>Array.isArray(f[1])?0:f[1]));
 let am=existing(0),fk=existing(1),me=existing(2);
 let config=i===1?[
 ['catA','Amazon category',am[0],cats],['tierA','Easy Ship tier',am[9],['Standard','Premium / Advanced','Basic']],['rateA','Custom Amazon %',am[10]],
 ['zoneF','Flipkart zone',fk[9],['Local','Zonal','National']],['typeF','Fulfilment',fk[10],['Non-FBF','FBF']],['rateF','Flipkart % from ₹1,000',fk[11]],
 ['typeM','Meesho shipping',me[9],['Per 500 g','Exact quote']],['firstM','First 500 g or quote (₹)',me[10]],['nextM','Extra 500 g (₹)',me[11]]
 ]:i===2?[['orders','Orders shipped',100],['rto','RTO % of shipped',10],['returns','Returns % of delivered',5],['rtoLoss','Loss per RTO (₹)',90],['returnLoss','Loss per return (₹)',150]]:m===1?[['rateB','Flipkart % from ₹1,000',fk[11]]]:m===2?[['extraB','Extra 500 g (₹)',me[11]]]:[];
 const desc=['','Uses the price, parcel, taxes and product costs below across all channels. Enter seller-specific rates before choosing a winner.','RTO means return to origin before delivery. Enter total unrecovered costs per failed order, including lost stock and freight. Remove return allowances from the calculator below to avoid double counting.','Use one category and parcel size per batch. Each row replaces the price, cost and packed weight below. All other settings, including GST and shipping rules, apply to every row.'][i];
 panel.innerHTML='<div class="row"><h2>'+icon(['','profit','reset','box'][i])+buttons[i].textContent+'</h2><button id="dismiss" aria-label="Close planner">'+icon('close')+'</button></div><p class="note">'+desc+'</p><div class="planfields">'+config.map(a=>planField(...a)).join('')+'</div>'+
 (i===3?'<div class="batch"><label>Paste CSV or spreadsheet rows<textarea id="batchData" spellcheck="false"></textarea></label><div><label>Import CSV<input type="file" id="file" accept=".csv,.txt,.tsv"></label><button id="sample">Download template</button><p class="note">Up to 1,000 rows. Use plain numbers without currency symbols or thousands separators.</p></div></div>':'')+
 '<div id="planResult" aria-live="polite"></div><button id="planExport" class="secondary">'+icon('download')+'Export results</button>';
 $('#dismiss').onclick=()=>openPlan(0);
 for(let [id,,value] of config){
 let el=$('#'+id);el.value=planInputs[id]??value;
 if(id==='orders'){el.min=1;el.step=1}
 el.oninput=()=>{planInputs[id]=el.value;refreshPlan()}
 }
 if(i===3){
 let input=$('#batchData');input.value=planInputs.data??sample;
 input.oninput=()=>{planInputs.data=input.value;refreshPlan()};
 $('#sample').onclick=()=>saveReport(sample.split('\n').map(x=>x.split(',')),'template');
 $('#file').onchange=async ev=>{let f=ev.target.files[0];if(!f)return;
 if(f.size>500000){input.value='';input.oninput();$('#planResult').textContent='File exceeds 500 KB.';return}
 input.value=await f.text();if(input.isConnected)input.oninput()}
 }
 $('#planExport').onclick=()=>saveReport(report,markets[m]+'-'+buttons[i].textContent);
 refreshPlan();
}
buttons.forEach((b,i)=>b.onclick=()=>openPlan(i));
function refreshPlan(){
 if(!mode)return;
 const target=$('#planResult'),m=current-5,v=values.map(Number),s=v[1],weight=Math.max(v[5],v[6]*v[7]*v[8]/5);
 target.replaceChildren();report=[];$('#planExport').style.display='none';
 const show=(id,yes)=>$('#'+id).closest('label').style.display=yes?'':'none';
 const read=id=>{let el=$('#'+id);if(!el.validity.valid)throw Error('Check '+el.parentElement.parentElement.firstChild.textContent);return +el.value};
 function calc(j,data){
 const out=tools[5+j][4](data),rows=out[7],fee=rows.find(a=>a[0].startsWith('Shipping'))[1];
 return {net:rows.at(-1)[1],margin:out[3],fees:out[5],ship:money(fee),commission:money(rows[4][1])}
 }
 function status(msg){let el=document.createElement('p');el.className='notice';el.textContent=msg;target.append(el)}
 function table(rows){
 report=rows;let box=document.createElement('div'),t=document.createElement('table');box.className='tablebox';
 rows.forEach((r,j)=>{let tr=t.insertRow();r.forEach((x,k)=>{let cell=document.createElement(j?'td':'th');cell.textContent=x;tr.append(cell);if(j&&k===1)cell.className=String(x).includes('₹-')?'negative':'value'})});
 box.append(t);target.append(box);$('#planExport').style.display='flex'
 }
 try{
 if(mode===1){
 show('rateA',read('catA')===cats.length-1);show('rateF',s>=1000);show('nextM',weight>500&&!read('typeM'));
 if(Array.from(form.elements).some((el,j)=>(j>=1&&j<=8||j>=v.length-3)&&!el.validity.valid))throw Error('Check shared cost and parcel fields below.');
 const res=markets.map((name,j)=>{
 try{
 let cat=j?0:read('catA'),extra=j===0?[read('tierA'),cat===cats.length-1?read('rateA'):0]:j===1?[read('zoneF'),read('typeF'),s>=1000?read('rateF'):0]:[read('typeM'),read('firstM'),weight>500&&!read('typeM')?read('nextM'):0];
 return {name,...calc(j,[cat,...v.slice(1,9),...extra,...v.slice(-3)])}
 }catch(e){return {name,error:e.message}}
 });
 const best=Math.max(...res.map(x=>x.net??-Infinity));
 status(res.some(x=>x.error)?'Comparison incomplete. Check the rows below.':'Highest net profit per unit • '+res.filter(x=>x.net===best).map(x=>x.name).join(' & ')+' · '+money(best));
 table([['Marketplace','Net profit','Margin','Fees incl. GST','Shipping','Commission'],...res.map(x=>x.error?[x.name,'—',x.error,'—','—','—']:[x.name,money(x.net),x.margin,x.fees,x.ship,x.commission])])
 }else if(mode===2){
 if(!output)throw Error('Complete the marketplace calculator below first.');
 let qty=read('orders'),failed=qty*read('rto')/100,returned=(qty-failed)*read('returns')/100,kept=qty-failed-returned,net=calc(m,v).net,a=failed*read('rtoLoss'),b=returned*read('returnLoss'),total=kept*net-a-b;
 status('Expected profit · '+money(total)+'   /   '+money(total/qty)+' per shipped order');
 table([['Outcome','Profit contribution','Expected orders'],['Kept orders',money(kept*net),kept.toFixed(2)],['Return to origin',money(-a),failed.toFixed(2)],['Customer returns',money(-b),returned.toFixed(2)],['All shipments',money(total),qty]])
 }else{
 if(Array.from(form.elements).some((el,j)=>![1,2,5].includes(j)&&!(m===1&&j===11)&&!(m===2&&j===11)&&!el.disabled&&!el.validity.valid))throw Error('Complete the shared settings below.');
 let lines=$('#batchData').value.trim().split(/\r?\n/).filter(x=>x.trim());
 if(/^"?sku"?[,\t]/i.test(lines[0]))lines.shift();
 if(!lines.length||lines.length>1000)throw Error('Enter 1–1,000 product rows.');
 let sum=0,ok=0,loss=0;
 let rows=lines.map((line,k)=>{
 try{
 const cells=line.split(/[,\t]/).map(t=>t.trim().replace(/^"(.*)"$/,'$1'));
 if(cells.length!==4||!/^([\p{L}\p{N}_])[\p{L}\p{N} ._\/-]{0,79}$/u.test(cells[0])||cells.slice(1).some(c=>!/^\d{1,9}(\.\d{1,2})?$/.test(c)))throw Error('Check SKU, price, cost and grams');
 let data=v.slice();data[1]=+cells[1];data[2]=+cells[2];data[5]=+cells[3];
 if(m===1&&data[1]>=1000)data[11]=read('rateB');
 if(m===2&&!data[9]&&Math.max(data[5],data[6]*data[7]*data[8]/5)>500)data[11]=read('extraB');
 const x=calc(m,data);sum+=x.net;ok++;if(x.net<0)loss++;
 return [cells[0],money(x.net),x.margin,x.fees,x.ship,...cells.slice(1)]
 }catch(e){return ['Row '+(k+1),'—',e.message,'','','','','']}
 });
 status(ok+' of '+lines.length+' calculated · '+loss+' loss-making · '+money(sum)+' total for one unit per valid row');
 table([['SKU','Net profit','Margin','Fees incl. GST','Shipping','Price','Cost','Grams'],...rows])
 }
 }catch(e){status(e.message)}
}


const docs=$('#docs'),maker=$('#maker'),preview=$('#preview'),docTabs=[...document.querySelectorAll('#docnav button')],drafts=[],day=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'});
let kind=0,sheets=[],codes=[],pageIndex=0;
function field(label,id,val='',max=75,type='text'){
return '<label>'+label+'<span class="field"><input required type="'+type+'" id="d_'+id+'" value="'+val+'" maxlength="'+max+'" autocomplete="off"></span></label>'
}
const area=(label,id,val='',max=180)=>'<label class="full">'+label+'<textarea required id="d_'+id+'" maxlength="'+max+'">'+val+'</textarea></label>';
const choice=(label,id,opts)=>'<label>'+label+'<span class="field"><select id="d_'+id+'">'+opts.split('|').map(o=>'<option>'+o+'</option>').join('')+'</select></span></label>';
const val=id=>$('#d_'+id).value.trim(),sel=id=>$('#d_'+id).selectedIndex;
const templates=[
()=>field('Invoice number','no','INV-001',16)+field('Invoice date','date',day,10,'date')+field('Supplier name','seller','',55)+field('Supplier GSTIN','gstin','',15)+area('Supplier address with state and PIN','from')+field('Buyer name','buyer','',55)+field('Buyer GSTIN if registered','buyerid','',15)+area('Billing address with state, code and PIN','bill')+area('Delivery address if different','to')+field('Place of supply • state name','state','',40)+field('Supply state code','pos','',2)+choice('Local tax type','local','SGST|UTGST')+field('Authorised signatory','sign','',40)+area('Items • description, HSN/SAC, quantity, unit, price before tax, GST %','rows','Cotton shirt,6105,2,PCS,500,5',12000),
()=>choice('Barcode type','format','Code 128|EAN-13|EAN-8')+field('Copies per code','copies','1',3)+area('One code per line • optional comma and product name','data','SKU-BLUE-M,Blue shirt\nSKU-RED-S,Red shirt',30000),
()=>field('Brand prefix','brand','IND',8)+field('Product','product','TEE',10)+area('Colours • comma separated','colours','Blue,Black,Red',300)+area('Sizes • comma separated','sizes','S,M,L,XL',300)+choice('Separator','sep','Hyphen|Underscore|None')+field('Starting number','start','1',6),
()=>field('Order ID','order','',24)+field('Tracking ID / AWB','awb','',26)+field('Courier','courier','',30)+field('Weight in grams','grams','500',6)+choice('Payment','pay','Prepaid|Cash on delivery')+field('COD amount (₹)','cod','0',9)+field('Recipient','name','',45)+field('Phone','phone','',16)+area('Delivery address with city and state','dest','',155)+field('Destination PIN','pin','',6)+field('Parcel contents','contents','',38)+area('Return name, address, PIN and phone','back','',170)
];
const hints=[
'For ordinary domestic taxable sales without reverse charge or cess. Use a unique invoice number and net unit prices. Separate items with new lines. This tool does not issue an IRN, verify GST registration or digitally sign invoices.',
'Print at actual size on plain A4, 20 labels per page. Use assigned EANs with their check digit. Code 128 accepts up to 20 printable ASCII characters. Limit 200 labels.',
'Creates every colour and size combination with a sequence number. Use letters and digits for each part. Up to 200 variants. Check against your catalogue before use.',
'Use an existing tracking ID. This 4 × 6 inch label does not book a shipment or replace a mandatory courier-issued label.'
];
function remember(){drafts[kind]=Array.from(maker.elements,e=>e.value)}
function openDoc(i){
 if(!docs.hidden)remember();
 kind=i;docs.hidden=false;
 for(let el of document.querySelectorAll('#genDirectory,.intro,#legacy>.grid,#legacy>details,#planning,#planner'))el.classList.add('off');
 tabs.forEach(t=>t.removeAttribute('aria-current'));docTabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)));
 $('#docname').textContent=docTabs[i].textContent;
 maker.innerHTML='<div class="notice">'+hints[i]+'</div><div class="fields">'+templates[i]()+'</div>';
 if(drafts[i])Array.from(maker.elements).forEach((e,j)=>e.value=drafts[i][j]);
 $('#skuCSV').hidden=i!==2;$('#toBars').hidden=i!==2;
 maker.oninput=()=>{remember();drawDocs()};maker.onsubmit=e=>e.preventDefault();drawDocs();
}
docTabs.forEach((t,j)=>t.onclick=()=>openDoc(j));
function closeDoc(){
 if(!docs.hidden)remember();docs.hidden=true;
 document.querySelectorAll('.off').forEach(el=>el.classList.remove('off'));
 docTabs.forEach(t=>t.setAttribute('aria-pressed','false'))
}
function ensure(test,msg){if(!test)throw Error(msg)}
function number(s,max=1e7){ensure(/^\d+(\.\d{1,2})?$/.test(s)&&+s<=max,'Check numeric inputs. Use up to two decimal places without currency symbols.');return +s}
function sheet(label=false){
 const c=document.createElement('canvas');c.width=label?800:1654;c.height=label?1200:2339;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);
 const ink='#14233f',blue='#2157c3';
 function line(x,y,w){ctx.fillStyle='#bdc9db';ctx.fillRect(x,y,w,2)}
 function text(t,x,y,size=30,bold=false,width=c.width-x-35,align='left',color=ink){
 ctx.textAlign=align;ctx.fillStyle=color;ctx.font=(bold?'bold ':'')+size+'px "Segoe UI",Arial,sans-serif';
 ensure(ctx.measureText(t).width<=width*1.6,'Shorten the text to fit the page: '+String(t).slice(0,22));ctx.fillText(t,x,y,width)
 }
 function wrap(str,x,y,width,max,size=29){
 ctx.font=size+'px "Segoe UI",Arial,sans-serif';let lines=[],row='';
 for(let part of str.split(/\s+/)){let next=(row+' '+part).trim();if(row&&ctx.measureText(next).width>width){lines.push(row);row=part}else row=next}
 lines.push(row);ensure(lines.length<=max,'Shorten the address or description: '+str.slice(0,24));lines.forEach((l,i)=>text(l,x,y+i*(size+9),size,false,width))
 }
 function bars(value,fmt,x,y,width,height){
 const tmp=document.createElement('canvas');
 try{JsBarcode(tmp,value,{format:fmt,width:2,height,margin:0,displayValue:false,flat:true})}catch{throw Error('Invalid '+fmt+' barcode or check digit: '+value)}
 const modules=tmp.width/2,scale=Math.min(4,Math.floor(width/(modules+24)));
 ensure(scale>=2,'Code is too wide. Use fewer characters: '+value);
 ctx.imageSmoothingEnabled=false;ctx.drawImage(tmp,Math.round(x+(width-modules*scale)/2),y,modules*scale,height)
 }
 return {c,text,line,wrap,bars,blue}
}
function invoice(){
 const gst=val('gstin').toUpperCase(),buyerid=val('buyerid').toUpperCase(),valid=/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/;
 ensure(/^[a-zA-Z0-9/-]{1,16}$/.test(val('no')),'Enter an invoice number of up to 16 letters, digits, hyphens or slashes.');
 ensure(valid.test(gst)&&(!buyerid||valid.test(buyerid)),'Check the 15-character supplier and buyer GSTIN formats.');
 ensure(/^\d{2}$/.test(val('pos'))&&+val('pos')>0,'Enter a two-digit place of supply code.');
 let local=gst.slice(0,2)===val('pos'),tax2=val('local'),items=val('rows').split(/\r?\n/).filter(x=>x.trim()),base=0,a=0,b=0;
 ensure(items.length&&items.length<=100,'Enter 1 to 100 items.');
 const rows=items.map((row,i)=>{
 let [name,hsn,q,u,price,rate,...rest]=row.split(/[,\t]/).map(s=>s.trim());
 ensure(!rest.length&&name&&name.length<=35&&/^\d{4,8}$/.test(hsn)&&u&&u.length<=7&&rate,'Check item '+(i+1)+' • use six columns, a description up to 35 characters and a 4–8 digit HSN/SAC.');
 const amount=Math.round(number(q,10000)*number(price)*100);ensure(+q>0,'Quantity must be positive.');
 const part=Math.round(amount*number(rate,100)/(local?200:100));base+=amount;a+=part;if(local)b+=part;
 return [name,hsn,q+' '+u,money(+price),money(amount/100),(local?(+rate/2)+'% each':rate+'%'),money(part/100),money((amount+part*(local?2:1))/100)]
 });
 for(let start=0;start<rows.length;start+=12){
 const {c,text,line,wrap,blue}=sheet();text('TAX INVOICE',80,120,57,true,800,'left',blue);text(val('no'),1574,110,40,true,650,'right');text(val('date').split('-').reverse().join('/'),1574,160,28,false,600,'right');line(80,195,1494);
 ['Supplier','Bill to'].forEach((title,j)=>{let x=80+j*765;text(title.toUpperCase(),x,255,25,true,700,'left',blue);text(val(j?'buyer':'seller'),x,307,34,true,700);text('GSTIN  '+(j?buyerid||'Unregistered':gst),x,355,28,true,705);wrap(val(j?'bill':'from'),x,402,700,5,27)});
 line(80,598,1494);text('Place of supply   '+val('state')+' ('+val('pos')+')',80,653,29,true,1000);text('Reverse charge   No',1574,653,28,false,470,'right');
 wrap('Ship to   '+(val('to')||'Same as billing address'),80,707,1490,3,27);
 const headers=['Item','HSN/SAC','Qty','Unit price','Taxable',local?'Rate':'IGST %',local?'Each tax':'IGST','Total'];
 function tableRow(arr,y,bold){let x=80;arr.forEach((v,j)=>{let w=[336,140,154,185,195,118,167,199][j];text(v,j<2?x:x+w-8,y,bold?24:25,bold,w-15,j<2?'left':'right',bold?blue:undefined);x+=w})}
 tableRow(headers,858,true);line(80,880,1494);rows.slice(start,start+12).forEach((r,j)=>{tableRow(r,930+65*j,false);line(80,950+65*j,1494)});
 if(local)text('The rate and tax amount shown per item apply separately to CGST and '+tax2+'.',80,1740,25,false,1494);
 if(start+12>=rows.length){
 [['Taxable value',base],[local?'CGST':'IGST',a],...(local?[[tax2,b]]:[]),['Invoice total',base+a+b]].forEach(([l,n],j)=>{let y=1820+j*63;text(l,810,y,32,true,330);text(money(n/100),1574,y,33,true,470,'right')});
 text('Authorised signatory',80,2010,26);line(80,2140,600);text(val('sign'),80,2185,28,true,640)
 }else text('Continued on next page',80,1840,30,true);
 text('Page '+(start/12+1)+' of '+Math.ceil(rows.length/12),1574,2250,25,false,500,'right');sheets.push(c)
 }
}
function barPages(){
 let fmt=['CODE128','EAN13','EAN8'][sel('format')],copies=number(val('copies'),200),entries=val('data').split(/\r?\n/).filter(l=>l.trim()),pg;
 ensure(copies>0&&Number.isInteger(copies)&&entries.length*copies<=200,'Enter 1–200 labels in total.');
 entries.forEach((l,j)=>{
 const [code,...rest]=l.trim().split(','),name=rest.join(',');
 ensure(fmt==='CODE128'?/^[ -~]{1,20}$/.test(code):new RegExp('^[0-9]{'+(fmt==='EAN13'?13:8)+'}$').test(code),'Check the barcode length and format on line '+(j+1));
 for(let k=0;k<copies;k++){
 let n=(j*copies+k)%20;if(!n){pg=sheet();sheets.push(pg.c)}
 let x=50+777*(n%2),y=60+222*Math.floor(n/2);
 pg.text(name,x+388,y+33,25,true,705,'center');pg.bars(code,fmt,x,y+48,776,112);pg.text(code,x+388,y+195,28,false,700,'center');pg.line(x+30,y+220,715)
 }
 })
}
function skuPages(){
 let parts=id=>val(id).toUpperCase().split(',').map(x=>x.trim()),sep=['-','_',''][sel('sep')],n=number(val('start'),999999);
 ensure(Number.isInteger(n),'Use a whole starting number.');
 let sizes=parts('sizes'),colors=parts('colours');
 for(let list of [sizes,colors]){
 ensure(list.every(s=>/^[A-Z0-9]{1,10}$/.test(s))&&new Set(list).size===list.length,'Use distinct alphanumeric variants of 1–10 characters.');
 }
 ensure(colors.length*sizes.length<=200,'Use up to 200 combinations.');
 for(let color of colors)for(let size of sizes){
 let input=[val('brand'),val('product'),color,size,String(n++).padStart(3,'0')];
 ensure(input.every(t=>/^[A-Za-z0-9]+$/.test(t)),'Use letters and digits only.');
 codes.push([input.join(sep).toUpperCase(),color,size])
 }
 let pg;codes.forEach(([code,col,size],j)=>{
 let i=j%32;if(!i){pg=sheet();sheets.push(pg.c);pg.text('SKU catalogue',80,126,54,true);pg.text('Page '+sheets.length,1330,122);pg.line(80,160,1480);pg.text('SKU',80,230,28,true);pg.text('Colour',1020,230,28,true);pg.text('Size',1320,230,28,true)}
 let y=292+i*62;pg.text(code,80,y,30,false,900);pg.text(col,1020,y,30,false,270);pg.text(size,1320,y,30,false,250);pg.line(80,y+17,1490)
 })
}
function shipping(){
 ensure(/^[A-Za-z0-9./_-]+$/.test(val('awb')),'Check tracking ID. Use letters, digits, hyphens, periods, slashes or underscores.');
 ensure(/^[1-9]\d{5}$/.test(val('pin'))&&/^(?:\+?91[ -]?)?\d{10}$/.test(val('phone')),'Enter a six-digit PIN and ten-digit phone number.');
 ensure(/^\d+$/.test(val('grams'))&&+val('grams')>0,'Use a positive weight in grams.');
 if(sel('pay'))ensure(number(val('cod'))>0,'Enter the amount to collect.');
 let {c,text,line,wrap,bars}=sheet(true);
 text(val('courier'),38,68,35,true,394);text(sel('pay')?'COD '+money(+val('cod')):'PREPAID',762,68,34,true,310,'right');line(38,98,724);
 bars(val('awb'),'CODE128',20,133,760,140);text(val('awb'),400,314,32,true,740,'center');line(38,343,724);
 text('SHIP TO',38,394,25,true);text(val('name'),38,450,38,true,725);wrap(val('dest'),38,500,724,4,28);
 text('PIN  '+val('pin'),38,695,44,true);text(val('phone'),762,695,29,true,355,'right');line(38,725,724);
 text('Order  '+val('order'),38,779,28,true,515);text(val('grams')+' g',762,779,27,false,183,'right');text(val('contents'),38,829,27);line(38,863,724);
 text('RETURN TO',38,915,24,true);wrap(val('back'),38,961,724,6,25);sheets.push(c)
}
function drawDocs(){
 sheets=[];codes=[];pageIndex=0;preview.replaceChildren();
 if(kind===3)$('#d_cod').disabled=!sel('pay');
 try{
 for(let el of maker.elements)if(!el.disabled&&!['d_buyerid','d_to'].includes(el.id))ensure(el.value.trim(),'Complete '+el.closest('label').firstChild.textContent+' to preview your document.');
 [invoice,barPages,skuPages,shipping][kind]();
 sheets.forEach(c=>preview.append(c));flip(0)
 }catch(e){sheets=[];preview.textContent=e.message||String(e);$('#pageNo').textContent='Preview'}
 for(let id of ['pdfDoc','printDoc','skuCSV','toBars'])$('#'+id).disabled=!sheets.length;
 $('#pager').hidden=sheets.length<2;
 $('#paper').textContent='@page {size:'+(kind===3?'4in 6in':'A4')+';margin:0}';
}
function flip(j){pageIndex=(j+sheets.length)%sheets.length;sheets.forEach((c,k)=>c.hidden=k!==pageIndex);$('#pageNo').textContent=(kind===3?'4 × 6 in':'A4')+' · '+(pageIndex+1)+' / '+sheets.length}
$('#prevDoc').onclick=()=>flip(pageIndex-1);$('#nextDoc').onclick=()=>flip(pageIndex+1);
$('#skuCSV').onclick=()=>saveReport([['SKU','Colour','Size'],...codes],'SKUs');
$('#toBars').onclick=()=>{if(codes.some(r=>r[0].length>20)){alert('Shorten the SKU to 20 characters for these labels.');return}drafts[1]=['Code 128','1',codes.map(r=>r[0]).join('\n')];sendBars()};
$('#printDoc').onclick=()=>{document.body.classList.add('printing');try{window.print()}finally{document.body.classList.remove('printing')}};
function pdfBlob(){
 let chunks=[],pos=0,idx=[0],enc=new TextEncoder(),w=kind===3?288:595.28,h=kind===3?432:841.89;
 function add(data){let part=typeof data==='string'?enc.encode(data):data;chunks.push(part);pos+=part.length}
 function obj(n,str){idx[n]=pos;add(n+' 0 obj\n'+str+'\nendobj\n')}
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+sheets.length+' /Kids ['+sheets.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 sheets.forEach((c,i)=>{
 let k=3+i*3,cmd='q '+w+' 0 0 '+h+' 0 0 cm /I Do Q',data=Uint8Array.from(atob(c.toDataURL('image/jpeg',0.98).split(',')[1]),x=>x.charCodeAt(0));
 obj(k,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /I '+(k+2)+' 0 R >> >> /Contents '+(k+1)+' 0 R >>');
 obj(k+1,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'\nendstream');
 idx[k+2]=pos;add((k+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n');add(data);add('\nendstream\nendobj\n')
 });
 let offset=pos;add('xref\n0 '+idx.length+'\n0000000000 65535 f \n');idx.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));add('trailer\n<< /Size '+idx.length+' /Root 1 0 R >>\nstartxref\n'+offset+'\n%%EOF\n');return new Blob(chunks,{type:'application/pdf'})
}
$('#pdfDoc').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(pdfBlob());a.download=docTabs[kind].textContent+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};


/*MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
;!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",(function(e){return s(e,null)})).on("message",(function(e){return s(null,e)})).on("exit",(function(e){e&&!u&&s(Error("exited with code "+e),null)}));return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate((function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)}));var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var l=a(o,0),c=l.b,p=l.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],l=n-t[o],c=u[t[o]-1]++<<l,p=c|(1<<l)-1;c<=p;++c)a[v[c]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},T=function(t){return(t+7)/8|0},D=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var C=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],I=function(t,n,r){var e=Error(n||C[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0;if(!u||r.f&&!r.l)return e||new n(0);var l=!e,p=l||2!=r.i,v=r.i;l&&(e=new n(3*u));var d=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}},g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,C=r.m,U=r.n,F=8*u;do{if(!w){g=S(t,m,1);var E=S(t,m+1,3);if(m+=3,!E){var Z=t[(J=T(m)+4)-4]|t[J-3]<<8,q=J+Z;if(q>u){v&&I(0);break}p&&d(b+Z),e.set(t.subarray(J,q),b),r.b=b+=Z,r.p=m=8*q,r.f=g;continue}if(1==E)w=x,z=k,C=9,U=5;else if(2==E){var O=S(t,m,31)+257,G=S(t,m+10,15)+4,L=O+S(t,m+5,31)+1;m+=14;for(var H=new n(L),j=new n(19),N=0;N<G;++N)j[s[N]]=S(t,m+3*N,7);m+=3*G;var P=M(j),B=(1<<P)-1,Y=y(j,P,1);for(N=0;N<L;){var J,K=Y[S(t,m,B)];if(m+=15&K,(J=K>>4)<16)H[N++]=J;else{var Q=0,R=0;for(16==J?(R=3+S(t,m,3),m+=2,Q=H[N-1]):17==J?(R=3+S(t,m,7),m+=3):18==J&&(R=11+S(t,m,127),m+=7);R--;)H[N++]=Q}}var V=H.subarray(0,O),W=H.subarray(O);C=M(V),U=M(W),w=y(V,C,1),z=y(W,U,1)}else I(1);if(m>F){v&&I(0);break}}p&&d(b+131072);for(var X=(1<<C)-1,$=(1<<U)-1,_=m;;_=m){var tt=(Q=w[A(t,m)&X])>>4;if((m+=15&Q)>F){v&&I(0);break}if(Q||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[N=tt-257]))-1)+h[N],m+=it);var rt=z[A(t,m)&$],et=rt>>4;if(rt||I(3),m+=15&rt,W=c[et],et>3){var it=o[et];W+=A(t,m)&(1<<it)-1,m+=it}if(m>F){v&&I(0);break}p&&d(b+131072);var ot=b+nt;if(b<W){var st=f-W,at=Math.min(W,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-W]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=C,r.d=z,r.n=U)}while(!g);return b!=e.length&&l?D(e,0,b):e.subarray(0,b)},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},E=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(!s)return{t:N,l:0};if(1==s){var u=new n(i[0].s+1);return u[i[0].s]=1,{t:u,l:1}}i.sort((function(t,n){return t.f-n.f})),i.push({s:-1,f:25001});var h=i[0],f=i[1],l=0,c=1,p=2;for(i[0]={s:-1,f:h.f+f.f,l:h,r:f};c!=s-1;)h=i[i[l].f<i[p].f?l++:p++],f=i[l!=c&&i[l].f<i[p].f?l++:p++],i[c++]={s:-1,f:h.f+f.f,l:h,r:f};var v=a[0].s;for(o=1;o<s;++o)a[o].s>v&&(v=a[o].s);var d=new r(v+1),g=q(i[c-1],d,0);if(g>e){o=0;var y=0,m=g-e,b=1<<m;for(a.sort((function(t,n){return d[n.s]-d[t.s]||t.f-n.f}));o<s;++o){var w=a[o].s;if(!(d[w]>e))break;y+=b-(1<<g-d[w]),d[w]=e}for(y>>=m;y>0;){var x=a[o].s;d[x]<e?y-=1<<e-d[x]++-1:++o}for(;o>=0&&y;--o){var z=a[o].s;d[z]==e&&(--d[z],++y)}g=e}return{t:new n(d),l:g}},q=function(t,n,r){return-1==t.s?Math.max(q(t.l,n,r+1),q(t.r,n,r+1)):n[t.s]=r},O=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},G=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},L=function(t,n,r){var e=r.length,i=T(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},H=function(t,n,e,a,u,h,f,l,c,p,v){F(n,v++,e),++u[256];for(var d=Z(u,15),g=d.t,x=d.l,k=Z(h,15),M=k.t,S=k.l,A=O(g),T=A.c,D=A.n,C=O(M),I=C.c,U=C.n,q=new r(19),H=0;H<T.length;++H)++q[31&T[H]];for(H=0;H<I.length;++H)++q[31&I[H]];for(var j=Z(q,7),N=j.t,P=j.l,B=19;B>4&&!N[s[B-1]];--B);var Y,J,K,Q,R=p+5<<3,V=G(u,m)+G(h,b)+f,W=G(u,g)+G(h,M)+f+14+3*B+G(q,N)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&R<=V&&R<=W)return L(n,v,t.subarray(c,c+p));if(F(n,v,1+(W<V)),v+=2,W<V){Y=y(g,x,0),J=g,K=y(M,S,0),Q=M;var X=y(N,P,0);for(F(n,v,D-257),F(n,v+5,U-1),F(n,v+10,B-4),v+=14,H=0;H<B;++H)F(n,v+3*H,N[s[H]]);v+=3*B;for(var $=[T,I],_=0;_<2;++_){var tt=$[_];for(H=0;H<tt.length;++H)F(n,v,X[rt=31&tt[H]]),v+=N[rt],rt>15&&(F(n,v,tt[H]>>5&127),v+=tt[H]>>12)}}else Y=w,J=m,K=z,Q=b;for(H=0;H<l;++H){var nt=a[H];if(nt>255){var rt;E(n,v,Y[257+(rt=nt>>18&31)]),v+=J[rt+257],rt>7&&(F(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;E(n,v,K[et]),v+=Q[et],et>3&&(E(n,v,nt>>5&8191),v+=o[et])}else E(n,v,Y[nt]),v+=J[nt]}return E(n,v,Y[256]),v+J[256]},j=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new n(0),P=function(t,s,a,u,h,l){var c=l.z||t.length,v=new n(u+c+5*(1+Math.ceil(c/7e3))+h),d=v.subarray(u,v.length-h),g=l.l,y=7&(l.r||0);if(s){y&&(d[0]=l.r>>3);for(var m=j[s-1],b=m>>13,w=8191&m,x=(1<<a)-1,z=l.p||new r(32768),k=l.h||new r(x+1),M=Math.ceil(a/3),S=2*M,A=function(n){return(t[n]^t[n+1]<<M^t[n+2]<<S)&x},C=new e(25e3),I=new r(288),U=new r(32),F=0,E=0,Z=l.i||0,q=0,O=l.w||0,G=0;Z+2<c;++Z){var N=A(Z),P=32767&Z,B=k[N];if(z[P]=B,k[N]=P,O<=Z){var Y=c-Z;if((F>7e3||q>24576)&&(Y>423||!g)){y=H(t,d,0,C,I,U,E,q,G,Z-G,y),q=F=E=0,G=Z;for(var J=0;J<286;++J)I[J]=0;for(J=0;J<30;++J)U[J]=0}var K=2,Q=0,R=w,V=P-B&32767;if(Y>2&&N==A(Z-V))for(var W=Math.min(b,Y)-1,X=Math.min(32767,Z),$=Math.min(258,Y);V<=X&&--R&&P!=B;){if(t[Z+K]==t[Z+K-V]){for(var _=0;_<$&&t[Z+_]==t[Z+_-V];++_);if(_>K){if(K=_,Q=V,_>W)break;var tt=Math.min(V,_-2),nt=0;for(J=0;J<tt;++J){var rt=Z-V+J&32767,et=rt-z[rt]&32767;et>nt&&(nt=et,B=rt)}}}V+=(P=B)-(B=z[P])&32767}if(Q){C[q++]=268435456|f[K]<<18|p[Q];var it=31&f[K],ot=31&p[Q];E+=i[it]+o[ot],++I[257+it],++U[ot],O=Z+K,++F}else C[q++]=t[Z],++I[t[Z]]}}for(Z=Math.max(Z,O);Z<c;++Z)C[q++]=t[Z],++I[t[Z]];y=H(t,d,g,C,I,U,E,q,G,Z-G,y),g||(l.r=7&y|d[y/8|0]<<3,y-=7,l.h=k,l.p=z,l.i=Z,l.w=O)}else{for(Z=l.w||0;Z<c+g;Z+=65535){var st=Z+65535;st>=c&&(d[y/8|0]=g,st=c),y=L(d,y+1,t.subarray(Z,st))}l.i=c}return D(v,0,u+T(y)+h)},B=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),Y=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=B[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},J=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},K=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return P(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},Q=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},R=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var l in n+=h,a.prototype)n+=";"+u+".prototype."+l+"="+a.prototype[l];else n+=h}else r[u]=a}return n},V=[],W=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},X=function(n,r,e,i){if(!V[e]){for(var o="",s={},a=n.length-1,u=0;u<a;++u)o=R(n[u],o,s);V[e]={c:R(n[a],o,s),e:s}}var h=Q({},V[e].e);return(0,t.default)(V[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,W(h),i)},$=function(){return[n,r,e,i,o,s,h,c,x,k,v,C,y,M,S,A,T,D,I,U,Tt,it,ot]},_=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,j,N,y,F,E,Z,q,O,G,L,H,T,D,P,K,kt,it]},tt=function(){return[pt,gt,ct,Y,B]},nt=function(){return[vt,dt]},rt=function(){return[yt,ct,J]},et=function(){return[mt]},it=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},st=function(t,n,r,e,i,o){var s=X(r,e,i,(function(t,n){s.terminate(),o(t,n)}));return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},at=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){n.data.length?(t.push(n.data[0],n.data[1]),postMessage([n.data[0].length])):t.flush()}},ut=function(t,n,r,e,i,o,s){var a,u=X(t,e,i,(function(t,r){t?(u.terminate(),n.ondata.call(n,t)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0])):(r[1]&&u.terminate(),n.ondata.call(n,t,r[0],r[1])):s(r)}));u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,!!r),n.queuedSize+=t.length,u.postMessage([t,a=r],[t.buffer])},n.terminate=function(){u.terminate()},o&&(n.flush=function(){u.postMessage([])})},ht=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},lt=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},ct=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ct(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename?t.filename.length+1:0)},yt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=J();i.p(n.dictionary),ct(t,2,i.d())}},mt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function bt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var wt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return t.prototype.p=function(t,n){this.ondata(K(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},t.prototype.flush=function(){this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},t}();_e.Deflate=wt;var xt=function(){return function(t,n){ut([_,function(){return[at,wt]}],this,bt.call(this,t,n),(function(t){var n=new wt(t.data);onmessage=at(n)}),6,1)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_],(function(t){return it(kt(t.data[0],t.data[1]))}),0,r)}function kt(t,n){return K(t,n||{},0,0)}_e.AsyncDeflate=xt,_e.deflate=zt,_e.deflateSync=kt;var Mt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var n=this.s.b,r=U(this.p,this.s,this.o);this.ondata(D(r,n,this.s.b),this.d),this.o=D(r,this.s.b-32768),this.s.b=this.o.length,this.p=D(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t,n){ut([$,function(){return[at,Mt]}],this,bt.call(this,t,n),(function(t){var n=new Mt(t.data);onmessage=at(n)}),7,0)}}();function At(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$],(function(t){return it(Tt(t.data[0],ot(t.data[1])))}),1,r)}function Tt(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=St,_e.inflate=At,_e.inflateSync=Tt;var Dt=function(){function t(t,n){this.c=Y(),this.l=0,this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&gt(this.o),n&&8,this.s);this.v&&(pt(r,this.o),this.v=0),n&&(ct(r,r.length-8,this.c.d()),ct(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){ut([_,tt,function(){return[at,wt,Dt]}],this,bt.call(this,t,n),(function(t){var n=new Dt(t.data);onmessage=at(n)}),8,1)}}();function It(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,tt,function(){return[Ut]}],(function(t){return it(Ut(t.data[0],t.data[1]))}),2,r)}function Ut(t,n){n||(n={});var r=Y(),e=t.length;r.p(t);var i=K(t,n,gt(n),8),o=i.length;return pt(i,n),ct(i,o-8,r.d()),ct(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct,_e.gzip=It,_e.compress=It,_e.gzipSync=Ut,_e.compressSync=Ut;var Ft=function(){function t(t,n){this.v=1,this.r=0,Mt.call(this,t,n)}return t.prototype.push=function(t,r){if(Mt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?vt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}Mt.prototype.c.call(this,r),!this.s.f||this.s.l||r||(this.v=T(this.s.p)+9,this.s={i:0},this.o=new n(0),this.push(new n(0),r))},t}();_e.Gunzip=Ft;var Et=function(){return function(t,n){var r=this;ut([$,nt,function(){return[at,Mt,Ft]}],this,bt.call(this,t,n),(function(t){var n=new Ft(t.data);n.onmember=function(t){return postMessage(t)},onmessage=at(n)}),9,0,(function(t){return r.onmember&&r.onmember(t)}))}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,nt,function(){return[qt]}],(function(t){return it(qt(t.data[0],t.data[1]))}),3,r)}function qt(t,r){var e=vt(t);return e+8>t.length&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(dt(t)),r&&r.dictionary)}_e.AsyncGunzip=Et,_e.gunzip=Zt,_e.gunzipSync=qt;var Ot=function(){function t(t,n){this.c=J(),this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(yt(r,this.o),this.v=0),n&&ct(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Zlib=Ot;var Gt=function(){return function(t,n){ut([_,rt,function(){return[at,wt,Ot]}],this,bt.call(this,t,n),(function(t){var n=new Ot(t.data);onmessage=at(n)}),10,1)}}();function Lt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,rt,function(){return[Ht]}],(function(t){return it(Ht(t.data[0],t.data[1]))}),4,r)}function Ht(t,n){n||(n={});var r=J();r.p(t);var e=K(t,n,n.dictionary?6:2,4);return yt(e,n),ct(e,e.length-4,r.d()),e}_e.AsyncZlib=Gt,_e.zlib=Lt,_e.zlibSync=Ht;var jt=function(){function t(t,n){Mt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(mt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=jt;var Nt=function(){return function(t,n){ut([$,et,function(){return[at,Mt,jt]}],this,bt.call(this,t,n),(function(t){var n=new jt(t.data);onmessage=at(n)}),11,0)}}();function Pt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,et,function(){return[Bt]}],(function(t){return it(Bt(t.data[0],ot(t.data[1])))}),5,r)}function Bt(t,n){return U(t.subarray(mt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Nt,_e.unzlib=Pt,_e.unzlibSync=Bt;var Yt=function(){function t(t,n){this.o=bt.call(this,t,n)||{},this.G=Ft,this.I=Mt,this.Z=jt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Yt;var Jt=function(){function t(t,n){Yt.call(this,t,n),this.queuedSize=0,this.G=Et,this.I=St,this.Z=Nt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Yt.prototype.push.call(this,t,n)},t}();function Kt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n,r):Pt(t,n,r)}function Qt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n):Bt(t,n)}_e.AsyncDecompress=Jt,_e.decompress=Kt,_e.decompressSync=Qt;var Rt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=Q(i,s[1]),s=s[0]),s instanceof n?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Rt(s,a,e,i))}},Vt="undefined"!=typeof TextEncoder&&new TextEncoder,Wt="undefined"!=typeof TextDecoder&&new TextDecoder,Xt=0;try{Wt.decode(N,{stream:!0}),Xt=1}catch(t){}var $t=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:D(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},_t=function(){function t(t){this.ondata=t,Xt?this.t=new TextDecoder:this.p=N}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=$t(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=_t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||I(5),this.d&&I(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Vt)return Vt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+(1047552&f)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return D(s,0,a)}function rn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Wt)return Wt.decode(t);var i=$t(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=tn,_e.strToU8=nn,_e.strFromU8=rn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ht(t,n+26)+ht(t,n+28)},sn=function(t,n,r){var e=ht(t,n+28),i=rn(t.subarray(n+46,n+46+e),!(2048&ht(t,n+8))),o=n+46+e,s=ft(t,n+20),a=r&&4294967295==s?an(t,o):[s,ft(t,n+24),ft(t,n+42)],u=a[0],h=a[1],f=a[2];return[ht(t,n+10),u,h,i,o+ht(t,n+30)+ht(t,n+32),f]},an=function(t,n){for(;1!=ht(t,n);n+=4+ht(t,n+2));return[lt(t,n+12),lt(t,n+4),lt(t,n+20)]},un=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;e>65535&&I(9),n+=e+4}return n},hn=function(t,n,r,e,i,o,s,a){var u=e.length,h=r.extra,f=a&&a.length,l=un(h);ct(t,n,null!=s?33639248:67324752),n+=4,null!=s&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var c=new Date(null==r.mtime?Date.now():r.mtime),p=c.getFullYear()-1980;if((p<0||p>119)&&I(10),ct(t,n,p<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),n+=4,-1!=o&&(ct(t,n,r.crc),ct(t,n+4,o<0?-o-2:o),ct(t,n+8,r.size)),ct(t,n+12,u),ct(t,n+14,l),n+=16,null!=s&&(ct(t,n,f),ct(t,n+6,r.attrs),ct(t,n+10,s),n+=14),t.set(e,n),n+=u,l)for(var v in h){var d=h[v],g=d.length;ct(t,n,+v),ct(t,n+2,g),t.set(d,n+4),n+=4+g}return f&&(t.set(a,n),n+=f),n},fn=function(t,n,r,e,i){ct(t,n,101010256),ct(t,n+8,r),ct(t,n+10,r),ct(t,n+12,e),ct(t,n+16,i)},ln=function(){function t(t){this.filename=t,this.c=Y(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=ln;var cn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new wt(n,(function(t,n){r.ondata(null,t,n)})),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=cn;var pn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new xt(n,(function(t,n,e){r.ondata(t,n,e)})),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||I(5),2&this.d)this.ondata(I(4+8*(1&this.d),0,1),null,!1);else{var e=nn(t.filename),i=e.length,o=t.comment,s=o&&nn(o),a=i!=t.filename.length||s&&o.length!=s.length,u=i+un(t.extra)+30;i>65535&&this.ondata(I(11,0,1),null,!1);var h=new n(u);hn(h,0,t,e,a,-1);var f=[h],l=function(){for(var t=0,n=f;t<n.length;t++)r.ondata(null,n[t],!1);f=[]},c=this.d;this.d=0;var p=this.u.length,v=Q(t,{f:e,u:a,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),c){var t=r.u[p+1];t?t.r():r.d=1}c=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,f.push(i),o){var s=new n(16);ct(s,0,134695760),ct(s,4,t.crc),ct(s,8,d),ct(s,12,t.size),f.push(s),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,c&&v.r(),c=1}else c&&l()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(h=o[i]).f.length+un(h.extra)+(h.o?h.o.length:0);for(var s=new n(e+22),a=0,u=this.u;a<u.length;a++){var h;hn(s,t,h=u[a],h.f,h.u,-h.c-2,r,h.o),t+=46+h.f.length+un(h.extra)+(h.o?h.o.length:0),r+=h.b}fn(s,t,this.u.length,e,r),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i={};Rt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),l=[],c=function(){for(var t=0;t<l.length;++t)l[t]()},p=function(t,n){xn((function(){e(t,n)}))};xn((function(){p=e}));var v=function(){var t=new n(u+22),r=a,e=u-a;u=0;for(var i=0;i<h;++i){var o=f[i];try{var s=o.c.length;hn(t,u,o,o.f,o.u,s);var l=30+o.f.length+un(o.extra),c=u+l;t.set(o.c,c),hn(t,a,o,o.f,o.u,s,u,o.m),a+=16+l+(o.m?o.m.length:0),u=c+s}catch(t){return p(t,null)}}fn(t,a,f.length,e,r),p(null,t)};s||v();for(var d=function(t){var n=o[t],r=i[n],e=r[0],h=r[1],d=Y(),g=e.length;d.p(e);var y=nn(n),m=y.length,b=h.comment,w=b&&nn(b),x=w&&w.length,z=un(h.extra),k=0==h.level?0:8,M=function(r,e){if(r)c(),p(r,null);else{var i=e.length;f[t]=Q(h,{size:g,crc:d.d(),c:e,f:y,m:w,u:m!=n.length||w&&b.length!=x,compression:k}),a+=30+m+z+i,u+=76+2*(m+z)+(x||0)+i,--s||v()}};if(m>65535&&M(I(11,0,1),null),k)if(g<16e4)try{M(null,kt(e,h))}catch(t){M(t,null)}else l.push(zt(e,h,M));else M(null,e)},g=0;g<h;++g)d(g);return c}function gn(t,r){r||(r={});var e={},i=[];Rt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],l=0==f.level?0:8,c=(M=nn(a)).length,p=f.comment,v=p&&nn(p),d=v&&v.length,g=un(f.extra);c>65535&&I(11);var y=l?kt(h,f):h,m=y.length,b=Y();b.p(h),i.push(Q(f,{size:h.length,crc:b.d(),c:y,f:M,m:v,u:c!=a.length||v&&p.length!=d,o:o,compression:l})),o+=30+c+g+m,s+=76+2*(c+g)+(d||0)+m}for(var w=new n(s+22),x=o,z=s-o,k=0;k<i.length;++k){var M;hn(w,(M=i[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);w.set(M.c,M.o+S),hn(w,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return fn(w,o,i.length,z,x),w}_e.Zip=vn,_e.zip=dn,_e.zipSync=gn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt((function(n,r){t.ondata(null,n,r)}))}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var bn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt((function(t,n){r.ondata(null,t,n)})):(this.i=new St((function(t,n,e){r.ondata(t,n,e)})),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=D(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=bn;var wn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=N}return t.prototype.push=function(t,r){var e=this;if(this.onfile||I(5),this.p||I(4),this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,l=this.c,c=l&&this.d,p=function(){var t,n=ft(h,a);if(67324752==n){s=1,u=a,v.d=null,v.c=0;var r=ht(h,a+6),i=ht(h,a+8),o=2048&r,c=8&r,p=ht(h,a+26),d=ht(h,a+28);if(f>a+30+p+d){var g=[];v.k.unshift(g),s=2;var y,m=ft(h,a+18),b=ft(h,a+22),w=rn(h.subarray(a+30,a+=30+p),!o);4294967295==m?(t=c?[-2]:an(h,a),m=t[0],b=t[1]):c&&(m=-1),a+=d,v.c=m;var x={name:w,compression:i,start:function(){if(x.ondata||I(5),m){var t=e.o[i];t||x.ondata(I(14,"unknown compression type "+i,1),null,!1),(y=m<0?new t(w):new t(w,m,b)).ondata=function(t,n,r){x.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)y.push(r[n],!1);e.k[0]==g&&e.c?e.d=y:y.push(N,!0)}else x.ondata(null,N,!0)},terminate:function(){y&&y.terminate&&y.terminate()}};m>=0&&(x.size=m,x.originalSize=b),v.onfile(x)}return"break"}if(l){if(134695760==n)return u=a+=12+(-2==l&&8),s=3,v.c=0,"break";if(33639248==n)return u=a-=4,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=N,l<0){var d=h.subarray(0,s?u-12-(-2==l&&8)-(134695760==ft(h,u-16)&&4):a);c?c.push(d,!!s):this.k[+(2==s)].push(d)}if(2&s)return this.push(h.subarray(a),r);this.p=h.subarray(a)}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=wn;var xn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s={},a=function(t,n){xn((function(){e(t,n)}))};xn((function(){a=e}));for(var u=t.length-22;101010256!=ft(t,u);--u)if(!u||t.length-u>65558)return a(I(13,0,1),null),o;var h=ht(t,u+8);if(h){var f=h,l=ft(t,u+16),c=4294967295==l||65535==f;if(c){var p=ft(t,u-12);(c=101075792==ft(t,p))&&(f=h=ft(t,p+32),l=ft(t,p+48))}for(var v=r&&r.filter,d=function(r){var e=sn(t,l,c),u=e[0],f=e[1],p=e[2],d=e[3],g=e[4],y=on(t,e[5]);l=g;var m=function(t,n){t?(o(),a(t,null)):(n&&(s[d]=n),--h||a(null,s))};if(!v||v({name:d,size:f,originalSize:p,compression:u}))if(u)if(8==u){var b=t.subarray(y,y+f);if(p<524288||f>.8*p)try{m(null,Tt(b,{out:new n(p)}))}catch(t){m(t,null)}else i.push(At(b,{size:p},m))}else m(I(14,"unknown compression type "+u,1),null);else m(null,D(t,y,y+f));else m(null,null)},g=0;g<f;++g)d()}else a(null,{});return o}function kn(t,r){for(var e={},i=t.length-22;101010256!=ft(t,i);--i)(!i||t.length-i>65558)&&I(13);var o=ht(t,i+8);if(!o)return{};var s=ft(t,i+16),a=4294967295==s||65535==o;if(a){var u=ft(t,i-12);(a=101075792==ft(t,u))&&(o=ft(t,u+32),s=ft(t,u+48))}for(var h=r&&r.filter,f=0;f<o;++f){var l=sn(t,s,a),c=l[0],p=l[1],v=l[2],d=l[3],g=l[4],y=on(t,l[5]);s=g,h&&!h({name:d,size:p,originalSize:v,compression:c})||(c?8==c?e[d]=Tt(t.subarray(y,y+p),{out:new n(v)}):I(14,"unknown compression type "+c):e[d]=D(t,y,y+p))}return e}_e.unzip=zn,_e.unzipSync=kn;return _e});
;const ops=$('#ops'),opNav=[...document.querySelectorAll('#opnav button')],opKey='sellerkit-store-v1',stages=['Pending','Packed','Shipped','Delivered','Cancelled','Returned'],todayIN=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'});
const itemHeader=['SKU','Product','Total received','Unit cost','Alert at'],orderHeader=['Order ID','Order date','Channel','SKU','Quantity','Unit sale ex GST','Unit cost','Total charges','Status','Tracking ID','Outcome date'];
const dailyHeader=['Date','Delivered','Units','Sales','Goods cost','Charges','Profit'];
const opLabels=['Inventory','Orders','Low stock','Daily reports'];
let db={items:[],orders:[]},opIndex=0,revision=null,broken=false,opRows=[],opCols=[];
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const rounded=x=>Math.round((x+1e-9)*100)/100;
function checkDB(data){
 ensure(Array.isArray(data.items)&&Array.isArray(data.orders)&&data.items.length+data.orders.length<=10000,'Limit 10,000 total records per store.');
 const product=new Map(),ids=new Set();
 function validate(row,cols,idx){
 ensure(row.length===cols.length,'Check the number of columns.');
 row.forEach((v,j)=>{let s=String(v??'').trim();ensure(s.length<=100&&!/[\x00-\x1f]/.test(s),'Invalid '+cols[j]);row[j]=s});
 for(let j of idx){ensure(/^\d{1,8}(\.\d{1,2})?$/.test(row[j]),'Invalid '+cols[j]);row[j]=+row[j]}
 }
 function date(s){return /^20\d\d-\d\d-\d\d$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s}
 data.items.forEach((p,i)=>{
 validate(p,itemHeader,[2,3,4]);p[0]=p[0].toUpperCase();
 ensure(p[0]&&p[1]&&!product.has(p[0])&&Number.isInteger(p[2])&&Number.isInteger(p[4]),'Check product row '+(i+2)+' for duplicate SKU, missing name or fractional stock.');
 product.set(p[0],p[2])
 });
 data.orders.forEach((o,i)=>{
 validate(o,orderHeader,[4,5,6,7]);o[3]=o[3].toUpperCase();
 ensure(o[0]&&!ids.has(o[0])&&date(o[1])&&o[2]&&product.has(o[3])&&o[4]>0&&Number.isInteger(o[4])&&stages.includes(o[8]),'Check order row '+(i+2)+' for duplicate ID, unknown SKU, quantity, status or date.');
 ensure(stages.indexOf(o[8])<3?!o[10]:date(o[10])&&o[10]>=o[1],'Check outcome date for '+o[0]+'. Only final statuses use an outcome date.');
 ids.add(o[0]);if(stages.indexOf(o[8])<4)product.set(o[3],product.get(o[3])-o[4]);
 });
 for(let [sku,n] of product)ensure(n>=0,sku+' has insufficient stock by '+(-n)+' units.');
 return product
}
function balances(){return checkDB(db)}
function loadOps(){
 try{revision=localStorage.getItem(opKey);if(revision){let incoming=JSON.parse(revision);checkDB(incoming);db=incoming}broken=false}
 catch{broken=true}
}
function commit(data){
 checkDB(data);ensure(!broken,'Storage cannot be read. Enable local storage or restore the original browser profile.');
 ensure(localStorage.getItem(opKey)===revision,'Data changed in another tab. Reload before making changes.');
 let json=JSON.stringify(data);localStorage.setItem(opKey,json);revision=json;db=data;renderOps()
}
function stockRows(){
 let left=balances();return db.items.map(p=>[...p,left.get(p[0]),left.get(p[0])<=p[4]?left.get(p[0])?'Low':'Out':'In stock'])
}
function dailyRows(){
 let days=new Map();
 for(let o of db.orders){
 if(!o[10])continue;
 let r=days.get(o[10])||[o[10],0,0,0,0,0,0];
 if(o[8]==='Delivered'){r[1]++;r[2]+=o[4];r[3]=rounded(r[3]+o[4]*o[5]);r[4]=rounded(r[4]+o[4]*o[6])}
 r[5]=rounded(r[5]+o[7]);r[6]=rounded(r[3]-r[4]-r[5]);days.set(r[0],r)
 }
 return [...days.values()].sort((a,b)=>b[0].localeCompare(a[0]))
}
function badge(){let n=stockRows().filter(p=>p[6]!=='In stock').length;$('#lowCount').textContent=n;$('#lowCount').hidden=!n}
function closeOps(){ops.hidden=true;$('#legacy').hidden=false;opNav.forEach(b=>b.removeAttribute('aria-current'))}
function openOps(i){
 opIndex=i;$('#legacy').hidden=true;ops.hidden=false;opNav.forEach((b,j)=>j===i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('#opSearch').value='';$('#opStatus').value='';$('#opFrom').value=$('#opUntil').value='';renderOps()
}
function renderOps(){
 badge();let i=opIndex,rows=stockRows(),low=rows.filter(p=>p[6]!=='In stock'),sales=dailyRows(),today=sales.find(r=>r[0]===todayIN());
 $('#opTitle').textContent=opLabels[i];$('#opAdd').hidden=i>1;$('#opAdd').textContent=i?'＋ Add order':'＋ Add product';
 $('#opSearch').hidden=i===3;$('#opStatus').hidden=i!==1;$('#opDates').hidden=i!==3;
 $('#opDesc').textContent=[
 'Total received includes opening units and later restocks. Available stock excludes pending, packed, shipped and delivered orders.',
 'Use a unique order ID per SKU line. Add a suffix for split orders. Tracking IDs and statuses are updated manually.',
 'Items appear here when available units reach or fall below their alert level. Edit an item to record a restock.',
 'Sales exclude GST. Profit equals delivered sales less recorded goods cost and charges. Returns replace the original delivery and count only unrecovered charges on the outcome date.'][i];
 const term=$('#opSearch').value.trim().toLowerCase(),status=$('#opStatus').value;
 opCols=i===1?orderHeader:i===3?dailyHeader:[...itemHeader,'Available','Status'];
 opRows=[rows,db.orders.slice().reverse(),low,sales][i].filter(r=>i===3?(!$('#opFrom').value||r[0]>=$('#opFrom').value)&&(!$('#opUntil').value||r[0]<=$('#opUntil').value):(!status||r[8]===status)&&r.join(' ').toLowerCase().includes(term));
 const sum=j=>opRows.reduce((t,r)=>t+r[j],0);
 let cards=i===3?[['Delivered',sum(1)],['Units sold',sum(2)],['Sales',money(sum(3))],['Profit',money(sum(6))]]:[['Available units',rows.reduce((t,r)=>t+r[5],0)],['Low / out',low.length],['Sales today',money(today?.[3]||0)],['Profit today',money(today?.[6]||0)]];
 $('#opCards').innerHTML=cards.map(([l,n])=>'<div>'+l+'<b>'+n+'</b></div>').join('');
 const sequence=i===1?[0,8,3,4,2,9,1,10,5,6,7]:i===3?[0,1,2,3,4,5,6]:[0,1,5,6,4,2,3];
 let out=$('#opTable');out.replaceChildren();let h=out.insertRow();
 function cell(row,v,head=false){let el=document.createElement(head?'th':'td');el.textContent=v;row.append(el);return el}
 if(i!==3)cell(h,'',true);sequence.forEach(k=>cell(h,opCols[k],true));
 for(let r of opRows){
 let tr=out.insertRow();
 if(i!==3){let btn=document.createElement('button');btn.textContent='Edit';btn.onclick=()=>opEdit(r[0]);cell(tr,'').append(btn)}
 sequence.forEach(k=>{
 let isMoney=i===3?k>=3:i===1?k>=5&&k<=7:k===3;
 let c=cell(tr,isMoney?money(r[k]):r[k]);if(i===3&&k===6)c.className=r[k]<0?'negative':'value';if((i===0||i===2)&&k===6)c.className=r[k]==='In stock'?'value':'negative'
 })
 }
 $('#opEmpty').textContent=opRows.length?'':i===2?'No low-stock items.':i===3?'No completed orders for these dates.':'No records found. Add a record or import an Excel workbook.';
 $('#opPDF').disabled=!opRows.length;
 $('#opNote').textContent=broken?'Storage unavailable. Check browser settings before adding records.':'Saved only in this browser. Export Excel regularly for backup. Excel includes all records. PDF uses the current filters.'
}
function opEdit(id){
 const order=opIndex===1,source=order?db.orders:db.items,idx=source.findIndex(r=>r[0]===id),r=source[idx]||(order?['',todayIN(),'Amazon India',db.items[0]?.[0],1,'',db.items[0]?.[3],0,'Pending','','']:['','',0,0,5]);
 if(order&&!db.items.length){modal('Add a product first');content.innerHTML='<p>Create a product before recording orders.</p><a href="inventory.html">Open inventory →</a>';return}
 modal((id?'Edit ':'Add ')+(order?'order':'product'));
 let f=document.createElement('form');f.className='opForm';content.append(f);
 const labels=order?orderHeader:itemHeader;
 labels.forEach((l,j)=>{
 let label=document.createElement('label');label.textContent=l;
 let choices=order&&j===3?db.items.map(p=>p[0]):order&&j===8?stages:null;
 let el=document.createElement(choices?'select':'input');el.name='c'+j;
 if(choices)choices.forEach(v=>el.add(new Option(v,v)));
 else{el.type=order&&[1,10].includes(j)?'date':(order?[4,5,6,7]:[2,3,4]).includes(j)?'number':'text';el.maxLength=100;el.min=el.type==='date'?'2000-01-01':'0';el.step=el.type==='date'?'1':'0.01'}
 el.required=!(order&&[9,10].includes(j));el.value=r[j];if(id&&!j)el.readOnly=true;
 label.append(el);f.append(label)
 });
 if(order){
 const e=f.elements;
 e[3].onchange=()=>e[6].value=db.items.find(p=>p[0]===e[3].value)[3];
 e[8].onchange=()=>{let final=e[8].selectedIndex>=3;e[10].disabled=!final;e[10].required=final;e[10].value=final?todayIN():''};
 e[10].disabled=e[8].selectedIndex<3;
 }else if(id){
 let label=document.createElement('label');label.textContent='Restock units';let el=document.createElement('input');el.type='number';el.min=0;el.value=0;label.append(el);f.append(label)
 }
 let help=document.createElement('p');help.className='full';help.textContent=order?'Enter per-unit sale and cost in ₹ excluding GST. Charges are for the entire line. On return or cancellation, enter only unrecovered charges. Returned units go back to stock.':'Enter cumulative stock received and unit cost in ₹. Corrections to cost apply to future orders.';f.append(help);
 let save=document.createElement('button');save.className='primary full';save.textContent='Save '+(order?'order':'product');f.append(save);
 f.onsubmit=ev=>{ev.preventDefault();try{
 let data=structuredClone(db),list=order?data.orders:data.items,row=Array.from(f.elements).slice(0,labels.length).map(e=>e.value);
 if(!order&&id)row[2]=+row[2]+Number(f.elements[5].value);
 if(idx<0)list.push(row);else list[idx]=row;commit(data);dlg.close()
 }catch(e){help.textContent=e.message;help.className='full negative'}}
}
opNav.forEach((b,i)=>b.onclick=()=>openOps(i));$('#opBack').onclick=closeOps;$('#opAdd').onclick=()=>opEdit();
stages.forEach(s=>$('#opStatus').add(new Option(s,s)));
for(let id of ['opSearch','opStatus','opFrom','opUntil'])$('#'+id).oninput=renderOps;
loadOps();badge();
function downloadOps(blob,name){
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='SellerKit-'+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const xmlNS='http://schemas.openxmlformats.org/spreadsheetml/2006/main',relNS='http://schemas.openxmlformats.org/officeDocument/2006/relationships',packageNS='http://schemas.openxmlformats.org/package/2006/relationships';
function storeExcel(blank=false){
 let stock=stockRows(),sets=[['Inventory',[...itemHeader,'Available','Status'],stock,[3]],['Orders',orderHeader,db.orders,[5,6,7]],['Daily reports',dailyHeader,dailyRows(),[3,4,5,6]],['Low stock',[...itemHeader,'Available','Status'],stock.filter(p=>p[6]!=='In stock'),[3]]];
 let files={},put=(k,s)=>files[k]=fflate.strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+s);
 let rel=(i,type,target)=>'<Relationship Id="rId'+i+'" Type="'+relNS+'/'+type+'" Target="'+target+'"/>';
 put('_rels/.rels','<Relationships xmlns="'+packageNS+'">'+rel(1,'officeDocument','xl/workbook.xml')+'</Relationships>');
 put('xl/_rels/workbook.xml.rels','<Relationships xmlns="'+packageNS+'">'+sets.map((_,i)=>rel(i+1,'worksheet','worksheets/sheet'+(i+1)+'.xml')).join('')+rel(5,'styles','styles.xml')+'</Relationships>');
 put('xl/workbook.xml','<workbook xmlns="'+xmlNS+'" xmlns:r="'+relNS+'"><sheets>'+sets.map(([name],i)=>'<sheet name="'+name+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>');
 let type=(path,t)=>'<Override PartName="/xl/'+path+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.'+t+'+xml"/>';
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+type('workbook','sheet.main')+type('styles','styles')+sets.map((_,i)=>type('worksheets/sheet'+(i+1),'worksheet')).join('')+'</Types>');
 put('xl/styles.xml','<styleSheet xmlns="'+xmlNS+'"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;₹&quot;#,##0.00;[Red](&quot;₹&quot;#,##0.00);&quot;–&quot;"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF21448B"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFill="1" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
 sets.forEach(([name,h,rows,amounts],i)=>{
 if(blank)rows=[];
 const col=j=>String.fromCharCode(65+j);
 let cols=h.map((v,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+Math.min(55,Math.max(18,v.length+6,...rows.map(r=>String(r[j]).length+6)))+'" customWidth="1"/>').join('');
 let data=[h,...rows].map((row,k)=>'<row r="'+(k+1)+'" ht="'+(k?18:25)+'" customHeight="1">'+row.map((v,j)=>'<c r="'+col(j)+(k+1)+'" s="'+(!k?1:amounts.includes(j)?2:0)+'" '+(typeof v==='number'?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+escapeHTML(v)+'</t></is>')+'</c>').join('')+'</row>').join('');
 put('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="'+xmlNS+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+cols+'</cols><sheetData>'+data+'</sheetData><autoFilter ref="A1:'+col(h.length-1)+(rows.length+1)+'"/></worksheet>')
 });
 return fflate.zipSync(files,{level:4})
}
function parseStore(buf){
 ensure(buf.byteLength<=5000000,'Choose a .xlsx file smaller than 5 MB.');
 let bytes=0;
 const archive=fflate.unzipSync(new Uint8Array(buf),{filter:e=>{
 if(!/^xl\/(workbook.xml|_rels\/workbook.xml.rels|sharedStrings.xml|worksheets\/sheet\d+.xml)$/.test(e.name))return false;
 bytes+=e.originalSize;ensure(bytes<=24000000,'Expanded Excel data is too large.');return true}});
 function read(k){ensure(archive[k],'Missing worksheet. Use the SellerKit Excel template.');let s=fflate.strFromU8(archive[k]);ensure(!/<!DOCTYPE/i.test(s),'Unsupported XML.');const d=new DOMParser().parseFromString(s,'application/xml');ensure(!d.querySelector('parsererror'),'Invalid workbook XML.');return d}
 let shared=archive['xl/sharedStrings.xml']?[...read('xl/sharedStrings.xml').querySelectorAll('si')].map(s=>s.textContent):[];
 let wb=read('xl/workbook.xml'),rels=read('xl/_rels/workbook.xml.rels');
 function sheetRows(name,h){
 let node=[...wb.querySelectorAll('sheet')].find(n=>n.getAttribute('name')===name);if(!node)return [];
 let id=node.getAttributeNS(relNS,'id'),path=[...rels.querySelectorAll('Relationship')].find(el=>el.getAttribute('Id')===id)?.getAttribute('Target');
 ensure(path,'Missing sheet relationship.');
 let doc=read(path.startsWith('/')?path.slice(1):'xl/'+path),list=[];
 for(let row of doc.querySelectorAll('sheetData row')){
 let vals=Array(h.length).fill('');
 for(let c of row.querySelectorAll('c')){
 let ref=c.getAttribute('r')||'';if(!/^[A-Z]\d+$/.test(ref))continue;
 let j=ref.charCodeAt(0)-65;if(j>=h.length)continue;
 ensure(!c.querySelector('f'),'Use plain values instead of formulas in '+name+' '+ref);
 let v=c.querySelector('v')?.textContent||'',t=c.getAttribute('t');
 if(t==='s')v=shared[+v];else if(t==='inlineStr')v=c.querySelector('is')?.textContent||'';
 else if(name==='Orders'&&(j===1||j===10)&&/^\d+$/.test(v)&&+v<80000)v=new Date((+v-25569)*86400000).toISOString().slice(0,10);
 vals[j]=String(v??'').trim()
 }
 if(vals.some(Boolean))list.push(vals)
 }
 ensure(list.length&&h.every((v,j)=>v===list[0][j]),'Keep the template headers in '+name+'.');return list.slice(1)
 }
 let incoming=[sheetRows('Inventory',itemHeader),sheetRows('Orders',orderHeader)],data=structuredClone(db),added=0,updated=0;
 incoming.forEach((rows,j)=>{
 let list=j?data.orders:data.items,seen=new Set(),keys=new Map(list.map((r,k)=>[r[0],k]));
 for(let row of rows){
 let id=j?row[0]:row[0].toUpperCase();ensure(!seen.has(id),'Repeated ID in import: '+id);seen.add(id);
 if(keys.has(id)){list[keys.get(id)]=row;updated++}else{list.push(row);added++}
 }
 });
 ensure(added+updated,'No inventory or order rows to import.');checkDB(data);return {data,added,updated}
}
$('#opExcel').onclick=()=>downloadOps(new Blob([storeExcel()]),'Store.xlsx');
$('#opBlank').onclick=()=>downloadOps(new Blob([storeExcel(true)]),'Template.xlsx');
$('#opImport').onclick=()=>$('#opFile').click();
$('#opFile').onchange=async e=>{
 let file=e.target.files[0];if(!file)return;e.target.value='';
 try{
 ensure(file.size<=5000000,'Choose a workbook under 5 MB.');let before=revision;
 let {data,added,updated}=parseStore(await file.arrayBuffer());
 modal('Review Excel import');content.textContent=added+' new records. '+updated+' matching IDs will be replaced. Other records will be kept. Available stock and reports will be recalculated.';
 let accept=document.createElement('button');accept.textContent='Apply import';accept.className='primary';content.append(accept);
 accept.onclick=()=>{try{ensure(before===revision,'Please import again. The store changed.');commit(data);dlg.close()}catch(err){content.textContent=err.message}}
 }catch(err){modal('Import failed');content.textContent=err.message}
};
function opsPDF(){
 let old=sheets,previous=kind;
 try{
 kind=0;sheets=[];let pg;
 let order=opIndex===1,daily=opIndex===3,n=order?13:daily?22:17;
 ensure(opRows.length<=n*12,'Filter to '+n*12+' rows or fewer per PDF. Excel includes all records.');
 let columns=daily?[0,1,2,3,4,5,6]:order?[0,3,4,8,1,10]:[0,2,5,4,3,6];
 let widths=daily?[226,166,120,238,255,219,270]:order?[307,286,120,241,270,270]:[370,230,218,202,265,209];
 let y=0;
 opRows.forEach((r,j)=>{
 if(j%n===0){
 pg=sheet();sheets.push(pg.c);
 pg.text('SellerKit  /  '+opLabels[opIndex],80,130,49,true,1080,'left',pg.blue);pg.text('Page '+sheets.length,1570,130,30,true,350,'right');
 pg.text('Generated '+todayIN()+'   •   '+opRows.length+' matching records   •   INR',80,195,28);
 if(daily)pg.text('Sales '+money(opRows.reduce((s,r)=>s+r[3],0))+'     Profit '+money(opRows.reduce((s,r)=>s+r[6],0)),80,260,34,true);
 y=330;let x=80;columns.forEach((k,i)=>{pg.text(opCols[k],x,y,27,true,widths[i]-12,'left',pg.blue);x+=widths[i]});pg.line(80,y+22,1494)
 }
 y+=65;let x=80;
 columns.forEach((k,i)=>{let v=(daily&&k>=3||!daily&&!order&&k===3)?money(r[k]):String(r[k]);pg.text(v,x,y,27,false,widths[i]-12);x+=widths[i]});
 if(!daily){y+=45;pg.text(order?r[2]+'   •   Tracking '+(r[9]||'—')+'   •   Unit sale '+money(r[5])+'   •   Charges '+money(r[7]):r[1],80,y,25,false,1494)}
 pg.line(80,y+20,1494)
 });
 return pdfBlob()
 }finally{sheets=old;kind=previous}
}
$('#opPDF').onclick=()=>{try{downloadOps(opsPDF(),opLabels[opIndex]+'.pdf')}catch(err){modal('PDF export');content.textContent=err.message}}




const routes={"c5":"amazon-profit.html","c6":"flipkart-profit.html","c7":"meesho-profit.html","p1":"compare-marketplaces.html","p2":"returns-rto.html","p3":"bulk-sku-profit.html","c0":"profit-calculator.html","c1":"gst-calculator.html","c2":"selling-price.html","c3":"shipping-calculator.html","c4":"discount-calculator.html","d0":"gst-invoice.html","d1":"bulk-barcodes.html","d2":"sku-generator.html","d3":"shipping-label.html","o0":"inventory.html","o1":"orders.html","o2":"low-stock.html","o3":"daily-reports.html","g0":"ean-generator.html","g1":"isbn-generator.html","g2":"asin-generator.html","g3":"imei-generator.html","g4":"random-number.html","g5":"fixed-length-number.html","g6":"decimal-number.html","g7":"prime-number.html","g8":"pin-generator.html","g9":"wps-number.html","g10":"address-generator.html","g11":"city-address.html","g12":"coin-address.html","g13":"ip-generator.html","g14":"my-ip.html","g15":"mac-generator.html","g16":"mac-vendor.html","g17":"date-generator.html","g18":"date-time-generator.html","g19":"time-generator.html","g20":"hex-generator.html","g21":"secret-key.html","g22":"password-generator.html","g23":"htpasswd-generator.html","g24":"base64-generator.html","g25":"bytes-generator.html","g26":"hash-generator.html","g27":"uuid-generator.html"};
const activeRoute=document.body.dataset.tool,routeKind=activeRoute[0],routeNumber=+activeRoute.slice(1);
function sendBars(){try{sessionStorage.setItem('fromCodes',JSON.stringify(drafts[1]));location.href=routes.d1+'#codes'}catch{openDoc(1)}}
function loadRoute(){
if(routeKind==='o')openOps(routeNumber);
if(routeKind==='g'){current=8;clearPlan();form.className='card';generator(routeNumber)}
if(routeKind==='d'){
if(routeNumber===1&&location.hash==='#codes'){
try{let cached=JSON.parse(sessionStorage.getItem('fromCodes'));if(Array.isArray(cached)&&cached.length===3)drafts[1]=cached}catch{}
}
openDoc(routeNumber)
}
if(routeKind==='c'){
if(location.hash.startsWith('#saved-')){let x=saved[+location.hash.slice(7)];if(x&&x.i===routeNumber)states[routeNumber]=x.v}
render(routeNumber)
}
if(routeKind==='p'){
 const market=$('#marketPick');function switchPlan(){render(+market.value);openPlan(routeNumber);$('#dismiss').hidden=true}
 market.onchange=switchPlan;switchPlan()
}
}
loadRoute();
if(routeKind==="c")$("#help").onclick=()=>{modal("How to use this calculator");content.textContent=tools[routeNumber][2]};
