import express from 'express';
const app = express();

// Configurando EJS
app.use(express.urlencoded({extend: true}));
app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Importando controllers
import SurfController from "./controllers/SurfController.js";

// Rota principal
app.get("/", function(req, res){
    res
})