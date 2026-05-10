// C:\laragon\www\backend\hash.js
const bcrypt = require("bcryptjs");

const motDePasse = "Len@1oan";

bcrypt.hash(motDePasse, 10, (err, hash) => {
    console.log("Hash généré :");
    console.log(hash);
    console.log("\nCopiez ce hash dans votre SQL !");
});