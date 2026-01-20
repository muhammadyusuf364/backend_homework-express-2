const express = require('express');
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Vali", age: 20 },
    { id: 3, name: "Sami", age: 30 }
];

app.get('/users', (req, res) => {
    let { minAge, maxAge } = req.query;
    let result = users;

    if (minAge) {
        result = result.filter(u => u.age >= parseInt(minAge));
    }
    if (maxAge) {
        result = result.filter(u => u.age <= parseInt(maxAge));
    }

    res.send(result);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send("Topilmadi");
    res.send(user);
});

app.post('/users', (req, res) => {
    const { name, age } = req.body;

    if (!name || !age || typeof age !== 'number') {
        return res.status(400).send("Ma'lumot xato");
    }

    const newUser = {
        id: users.length + 1,
        name,
        age
    };
    users.push(newUser);
    res.status(201).send(newUser);
});

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send("Topilmadi");

    const { name, age } = req.body;
    if (!name || !age || typeof age !== 'number') {
        return res.status(400).send("Ma'lumot xato");
    }

    user.name = name;
    user.age = age;
    res.send(user);
});

app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Topilmadi");

    const deletedUser = users.splice(index, 1);
    res.send(deletedUser[0]);
});

app.listen(3000);