import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';
import expressEjsLayouts from 'express-ejs-layouts';

// calling dotenv config
dotenv.config();

// initiating the app
const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// serving static files like css, js, images
app.use(express.static(path.join(__dirname, 'public')));

// setting up the view engine
app.use(expressEjsLayouts);
app.set('views', path.join(__dirname, '/resources/views'));
app.set('view engine', 'ejs');

// implementing cors
app.use(cors());

// using express as middleware
app.use(express.json());

// routes: /GET /
app.get("/", (req, res) => {
    res.render('home');
});

// listening to the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); 
    console.log('Views path:', path.join(__dirname, '/resources/views'));
});