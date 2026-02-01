(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/ts/main.ts
  var require_main = __commonJS({
    "src/ts/main.ts"() {
      console.log("TypeScript working");
      document.addEventListener("DOMContentLoaded", () => {
        const h1 = document.querySelector("h1");
        if (h1) {
          h1.textContent = "Hello world from TypeScript!";
        }
      });
    }
  });
  require_main();
})();
