// src/shared/pin.js
var isPinFormat = /* @__PURE__ */ __name((pin) => /^\d{4,8}$/.test(pin), "isPinFormat");
var isWeakPin = /* @__PURE__ */ __name((pin) => /^(\d)\1+$/.test(pin) || "0123456789".includes(pin) || "9876543210".includes(pin), "isWeakPin");

