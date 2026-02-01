console.log("TypeScript working");

document.addEventListener("DOMContentLoaded", () => {
    const h1 = document.querySelector("h1");
    if (h1) {
        h1.textContent = "Hello world from TypeScript!";
    }
});