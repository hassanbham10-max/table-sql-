
// class 2

// const sqlite3 = require("sqlite3").verbose();

// let db = new sqlite3.Database("test.db", (err) => {
//     if (err) {
//         console.error(err.message);
//     }
//     console.log("Connected to database");
// });

// // Run queries in sequence
// db.serialize(() => {
//     // 1. Create table
//     db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER, name TEXT)");

//     // 2. Insert data
//     db.run("INSERT INTO users (id, name) VALUES (1, 'Arshia')");

//     // 3. Read data
//     db.all("SELECT * FROM users", [], (err, rows) => {
//         if (err) throw err;

//         console.log("Users Data:");
//         console.log(rows);
//     });
// });
// const sqlite3 = require("sqlite3").verbose();

// let db = new sqlite3.Database("test.db", (err) => {
//   if (err) {
//     return console.error(err.message);
//   }
//   console.log("Connected to database");
// });

// db.serialize(() => {
//   // 1. Create table
//   db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER, name TEXT)");

//   // 2. Insert multiple records
//   let stmt = db.prepare("INSERT INTO users (id, name) VALUES (?, ?)");

//   stmt.run(1, "Arshia");
//   stmt.run(2, "Ali");
//   stmt.run(3, "Sara");
//   stmt.run(4, "John");
//   stmt.run(5, "Aman");

//   stmt.finalize();

//   // 3. Read data
//   db.all("SELECT * FROM users", [], (err, rows) => {
//     if (err) throw err;
//     console.log("Users Data:", rows);
//   });

//   // 4. Delete all Arshia (Now inside serialize so it waits for the insert)
//   db.run("DELETE FROM users WHERE name = ?", ["Arshia"], function (err) {
//     if (err) {
//       return console.error(err.message);
//     }
//     console.log("Deleted rows:", this.changes);
//   });

//   // 5. Close DB (Inside serialize so it only closes AFTER everything is done)
//   db.close((err) => {
//     if (err) {
//       return console.error(err.message);
//     }
//     console.log("Closed the database connection.");
//   });
// });

const sqlite3 = require("sqlite3").verbose();

// Connect to database
let db = new sqlite3.Database("test.db", (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log("Connected to database");
});

db.serialize(() => {
    // Drop table (delete completely)
    db.run("DROP TABLE IF EXISTS users", (err) => {
        if (err) {
            console.error(err.message);
        } else {
            console.log("Users table deleted successfully");
        }
    });
});

// Close database
db.close((err) => {
    if (err) {
        console.error(err.message);
    }
    console.log("Database connection closed");
});