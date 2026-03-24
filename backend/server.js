import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pg from 'pg';
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';

// Cargar variables de entorno
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // Permitir peticiones desde el frontend
app.use(express.json()); // Permitir recibir datos en formato JSON

// -----------------------------------------
// Configuración de PostgreSQL
// -----------------------------------------
const { Pool } = pg;
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Probar la conexión a la base de datos
pool.connect()
  .then(client => {
    console.log('Conexión exitosa a PostgreSQL');
    client.release();
  })
  .catch(err => console.error('Error al conectar a PostgreSQL', err.stack));

// -----------------------------------------
// Configuración de Cloudinary
// -----------------------------------------
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// -----------------------------------------
// Configuración de Multer (para recibir imágenes)
// -----------------------------------------
// Guardaremos el archivo temporalmente en la memoria del servidor antes de subirlo a Cloudinary
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// -----------------------------------------
// Rutas de la API (Endpoints)
// -----------------------------------------

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando correctamente' });
});

// Aquí crearemos la ruta para agregar el aparato
app.post('/api/aparatos', upload.single('imagen'), async (req, res) => {
  try {
    // 1. Recibir los datos del formulario (req.body) y la imagen (req.file)
    // 2. Subir la imagen a Cloudinary
    // 3. Guardar todo en PostgreSQL
    // (Implementaremos esta lógica en el siguiente paso)
    
    res.status(200).json({ message: 'Ruta preparada para recibir datos' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor backend corriendo en http://localhost:${port}`);
});