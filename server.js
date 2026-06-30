// Import Express
const express = require("express");

// Import Morgan middleware
const morgan = require("morgan");

// Create Express application
const app = express();

// Server Port
const PORT = 3000;

/* -----------------------------------------
   BUILT-IN MIDDLEWARE
------------------------------------------*/

// Parse incoming JSON data
app.use(express.json());

/* -----------------------------------------
   THIRD-PARTY MIDDLEWARE
------------------------------------------*/

// Morgan logs every request
app.use(morgan("dev"));

/* -----------------------------------------
   CUSTOM LOGGING MIDDLEWARE
------------------------------------------*/

app.use((req, res, next) => {

    console.log("------------ Incoming Request ------------");
    console.log("Request URL:", req.originalUrl);
    console.log("HTTP Method:", req.method);
    console.log("Timestamp:", new Date().toLocaleString());
    console.log("User IP:", req.ip);
    console.log("------------------------------------------");

    // Continue to next middleware or route
    next();

});

/* -----------------------------------------
   SAMPLE DATA
------------------------------------------*/

const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

/* -----------------------------------------
   ROUTES
------------------------------------------*/

/*
GET using URL Parameters

Example:
GET /users/2
*/

app.get("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {

        return res.status(404).json({
            message: "User not found"
        });

    }

    res.json(user);

});

/*
GET using Query Parameters

Example:
GET /search?name=alice
*/

app.get("/search", (req, res) => {

    const keyword = req.query.name;

    const result = users.filter(user =>
        user.name.toLowerCase().includes(keyword.toLowerCase())
    );

    res.json(result);

});

/*
POST using Request Body

Example:
POST /users
*/

app.post("/users", (req, res) => {

    const { id, name } = req.body;

    const newUser = {
        id,
        name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        user: newUser
    });

});

/* -----------------------------------------
   START SERVER
------------------------------------------*/

app.listen(PORT, () => {

    console.log(`Server is running at http://localhost:${PORT}`);

});