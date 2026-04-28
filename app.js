let express = require("express");
let fs = require("fs");
let app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/protectaccess.html");
});

app.post("/protectaccess", function (req, res) {
  let a = req.body.name;
  let b = req.body.pw;
  let c = req.body.IDnumber;

  let reg1 = /^(?!\d+$).+/;
  let reg2 = /^[a-zA-Z0-9]{10,}$/;
  let reg3 = /^\d{3}-?\d{3}-?\d{3}-?\d{3}$/;

  let check1 = reg1.test(a);
  let check2 = reg2.test(b);
  let check3 = reg3.test(c);

  let msg = "";
  let col = "";

  if (check1 == true && check2 == true && check3 == true) {
    msg = "Successful";
    col = "green";
  } else {
    msg = "Access Denied Invalid Data";
    col = "red";
  }

  let hide = b.replace(/./g, "*");

  let clean = c.replace(/-/g, "");

  fs.readFile("accessresults.txt", "utf8", function (err, data) {
    res.send(
      "<h1 style='color:" +
        col +
        "'>" +
        msg +
        "</h1>" +
        "<p>" +
        a +
        ", " +
        hide +
        ", " +
        clean +
        "</p>" +
        "<p>Log: " +
        data +
        "</p>" +
        "<a href='/'>back</a>",
    );
  });
});

app.listen(3000, function () {
  console.log("server is on");
});
