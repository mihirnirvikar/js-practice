var figlet = require("figlet");

// figlet("Ayush Chutiya Aahe", function (err, data) {
//   if (err) {
//     console.log("Something went wrong...");
//     console.dir(err);
//     return;
//   }
//   console.log(data);
// });



console.log(figlet.textSync("Ayush Nirvikar", {
    font: "Ghost",
    horizontalLayout: "default",
    verticalLayout: "default",
    width: 80,
    whitespaceBreak: true,
  }));




