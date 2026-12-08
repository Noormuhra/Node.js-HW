//המגישות מרח סאלח + נור מוהרה 

const express = require('express');
const app = express();
app.use((req, res, next) => {
    const method = req.method;
    const url = req.url;
    const time = new Date();

    console.log(method, url, time);
    next();
});


const authMiddleware = (req, res, next) => {
    if (req.query.user !== 'admin') {
        return res.status(403).send('Access Denied');
    }
    next();
};


app.get('/', (req, res) => {
    res.send('ברוכים הבאים לדף הבית!');
});

app.get('/admin', authMiddleware, (req, res) => {
    res.send('ברוכים הבאים לעמוד הניהול!');
});


app.get('/public', (req, res) => {
    res.send('זהו דף ציבורי.');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

/*
התוכנית יוצרת שרת באמצעות Express.
ה-Middleware הראשון מדפיס בטרמינל את סוג הבקשה, כתובת ה-URL והתאריך והשעה של כל בקשה.
יש שלושה עמודים: דף הבית, עמוד הניהול ודף ציבורי.
רק משתמש שכותב user=admin יכול להיכנס לעמוד הניהול. אחרת, מופיעה ההודעה Access Denied.
*/