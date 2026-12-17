const fs = require("fs");

fs.rmSync("dist", {
    recursive: true,
    force: true
});

fs.mkdirSync("dist", {
    recursive: true
});

fs.cpSync("src", "dist", {
    recursive: true
});

console.log("Application build successful");
