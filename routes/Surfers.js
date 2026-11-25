import express from 'express';
const router = express.Router();
const supabase = require();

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