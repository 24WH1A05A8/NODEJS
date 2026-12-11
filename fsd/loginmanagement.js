const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Login Management API is running',
        endpoint: 'POST /login'
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body || {};

    if (
        typeof username !== 'string' ||
        username.trim().length === 0 ||
        typeof password !== 'string' ||
        password.length === 0
    ) {
        return res.status(400).json({
            message: 'Please provide a username and password'
        });
    }

    res.status(200).json({
        message: 'Login details received',
        username: username.trim()
    });
});

if (require.main === module) {
    app.listen(3002, () => {http://localhost:3002
        console.log('Login Management API is running at ');
    });
}

module.exports = app;
