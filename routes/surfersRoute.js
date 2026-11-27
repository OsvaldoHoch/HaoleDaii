import express from 'express';
import supabase from '../config/db.js'
import SurfController from "../controllers/SurfController.js";
const router = express.Router();

router.get('/', async (req, res) => {
    try{
        // Busca dados da tabela
        const { data, error } = await supabase //
        .from('Surfers')
        .select('*'); 

        if(error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({error: err.message});
    }
});

export default router;