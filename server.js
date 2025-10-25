// app.js
const express = require('express');
const cors = require('cors'); // Import cors package
const siswaRoutes = require('./routes/siswaRoutes');

const app = express();

// Middleware
app.use(cors()); // Enable CORS for all routes (you can specify options here if needed)
app.use(express.json()); // Middleware to parse JSON request bodies

// Use the siswa routes under the /api prefix
app.use('/api', siswaRoutes);

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server berjalan di http://localhost:${PORT}/api/siswa`);
});


// // app.js
// const express = require('express');
// const siswaRoutes = require('./routes/siswaRoutes');

 
//  ("cors");
 

// const app = express();

// // Middleware
// app.use(express.json()); // Untuk parsing body JSON

// // Gunakan route siswa di bawah prefix /api
// app.use('/api', siswaRoutes);

// // Jalankan server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`✅ Server berjalan di http://localhost:${PORT}/api/siswa`);
// });

// const express = require('express');
// const cors = require('cors');
// const siswaRoutes = require('./siswaRoutes');

// const app = express();

// // Middleware
// app.use(cors()); // Enable CORS for all origins
// app.use(express.json()); // To parse JSON request bodies

// // Use siswa routes under /api
// app.use('/api', siswaRoutes);

// // Run server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`✅ Server running at http://localhost:${PORT}/api/siswa`);
// });



// const express = require("express");
// const cors = require("cors");
// const app = express();

// // ✅ IZINKAN AKSES DARI FRONTEND (Vite)
// app.use(cors({ origin: "http://localhost:5173" }));

// // Middleware lain
// app.use(express.json());

// // Import routes kamu
// const siswaRoutes = require("./routes/siswaRoutes"); // contoh
// app.use("/api/siswa", siswaRoutes);

// // Jalankan server
// const PORT = 3000;
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));



// // app.js (BACKEND - Express.js) ✅ sudah benar
// const express = require('express');
// const siswaRoutes = require('./routes/siswaRoutes');

// const app = express();
// app.use(express.json());
// app.use('/api', siswaRoutes);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Server berjalan di http://localhost:${PORT}`);
// });


// const express = require('express');
// const app = express();
// const PORT = 3001; // ← BUKAN 3000

// app.use(express.json());
// app.use('/api', require('./routes/siswaroutes'));

// app.listen(PORT, () => {
//   console.log(`✅ Backend jalan di http://localhost:${PORT}`);
// });






// const express = require('express');
// const app = express();

// app.use(express.json());

// // Gunakan route siswa di bawah prefix /api
// app.use('/api', require('./routes/siswaroutes')); // ← pastikan nama file sesuai

// const PORT = 3001;
// app.listen(PORT, () => {
//   console.log(`Server berjalan di http://localhost:${PORT}`);
// });







// server.js
// const express = require('express');
// const siswaRoutes = require('./routes/siswaRoutes');

// const app = express();
// app.use(express.json());
// app.use('/api', siswaRoutes); // ✅ aktif

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Backend jalan di http://localhost:${PORT}/api/siswa`);
// });