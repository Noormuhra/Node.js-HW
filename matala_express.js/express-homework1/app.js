//המגישות : מרח סאלח + נור מוהרה  

const express = require("express");

const app = express();

app.use((req, res, next) => {
    console.log("Hello1");
    next();
});

app.use((req, res, next) => {
    console.log("Hello2");
    next();
});

app.use("/users", (req, res) => {
    res.send("<h1>Users Page</h1>");
});

app.use((req, res) => {
    res.send("<h1>Other Page</h1>");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

//express() יוצרת שרת חדש. app.use() מפעילה את ה-Middleware. console.log() מדפיסה Hello1 ו-Hello2. next() ממשיכה לשלב הבא. res.send() מציגה הודעה בדפדפן. app.listen() מפעילה את השרת.