import express from 'express';
import supabase from './config/db.js'
import surfersRoute from './routes/surfersRoute.js'
const app = express();

// Configurando EJS
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Importando controllers
import SurfController from "./controllers/SurfController.js";

// Rota principal
app.get("/", function(req, res){
    res.render("index");
});

// Importando Rotas
app.use('/api/Surfers', surfersRoute);


const port = 8080;
app.listen(port, function(error){
    if(error){
        console.log(`Não foi possível iniciar o localhost. Erro: ${error}`);
    } else {
        console.log(`O servidor foi iniciado com sucesso em http://localhost:${port}/`);
    };
});