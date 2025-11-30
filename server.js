const express = require("express");
const { PrismaClient } = require("@prisma/client");
const path = require("path");

const app = express();
const prisma = new PrismaClient();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


// ========================================================
// 1️⃣ ROUTE: SUBMIT FORM
// ========================================================
app.post("/submit", async (req, res) => {
  try {
    const { name, email, major, nim } = req.body;

    await prisma.user.create({
      data: { 
        name, 
        email,
        major,
        nim 
      }
    });

    // Halaman SUCCESS yang modern
    res.send(`
      <html>
      <head>
        <title>Success</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
        <style>
          body {
            margin: 0;
            padding: 0;
            font-family: 'Poppins', sans-serif;
            background: linear-gradient(135deg, #5A189A, #00FFB7);
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .card {
            background: rgba(255,255,255,0.08);
            padding: 40px 50px;
            border-radius: 20px;
            backdrop-filter: blur(15px);
            text-align: center;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.2);
            color: white;
            animation: fadeUp 0.6s ease-out;
          }

          h1 {
            font-size: 32px;
            margin-bottom: 10px;
            font-weight: 600;
          }

          p {
            font-size: 17px;
            opacity: 0.9;
            margin-bottom: 25px;
          }

          .btn {
            display: inline-block;
            padding: 12px 25px;
            border-radius: 12px;
            text-decoration: none;
            color: white;
            font-weight: 600;
            background: linear-gradient(135deg, #7B2CBF, #00FFB7);
            transition: 0.25s;
            border: none;
            cursor: pointer;
          }

          .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 15px rgba(0,0,0,0.25);
          }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        </style>
      </head>
      <body>

        <div class="card">
          <h1>Data Saved Successfully 🎉</h1>
          <p>Your information has been securely recorded in the system.</p>

          <a href="/" class="btn">Back to Form</a>
          &nbsp;&nbsp;
          <a href="/data" class="btn">View All Data</a>
        </div>

      </body>
      </html>
    `);

  } catch (err) {
    console.error(err);
    res.send("Error saving data.");
  }
});


// ========================================================
// 2️⃣ ROUTE: DISPLAY ALL DATA
// ========================================================
app.get("/data", async (req, res) => {
  const users = await prisma.user.findMany();
  
  let html = `
  <html>
  <head>
    <title>All Student Data</title>
    <style>
      body {
        font-family: 'Poppins', sans-serif;
        background: #0d0d0d;
        padding: 40px;
        color: white;
      }
      h2 {
        text-align: center;
        margin-bottom: 25px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(6px);
        border-radius: 16px;
        overflow: hidden;
        margin-top: 20px;
      }
      th, td {
        padding: 15px;
        border-bottom: 1px solid rgba(255,255,255,0.07);
      }
      th {
        background: rgba(255,255,255,0.18);
        font-weight: 600;
      }
      tr:hover {
        background: rgba(255,255,255,0.15);
      }
      a {
        color: #9dffce;
        text-decoration: none;
        display: inline-block;
        margin-bottom: 20px;
        font-size: 18px;
      }
    </style>
  </head>
  <body>
    <a href="/">⬅ Back to Form</a>
    <h2>All Student Data</h2>

    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Major</th>
        <th>NIM</th>
      </tr>
  `;

  users.forEach(u => {
    html += `
      <tr>
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.major ?? "-"}</td>
        <td>${u.nim ?? "-"}</td>
      </tr>
    `;
  });

  html += `
    </table>
  </body>
  </html>
  `;

  res.send(html);
});


// ========================================================
// 3️⃣ START SERVER
// ========================================================
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
