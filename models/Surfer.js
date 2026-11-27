import express from 'express';
import supabase from '../config/db.js';
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        // 1. Busca os dados
        const { data, error } = await supabase
            .from('Surfers')
            .select('*');

        // 2. Verifica se houve erro ANTES de qualquer outra coisa
        if (error) {
            throw error;
        }

        // 3. Se não houve erro, renderiza a página
        res.render('surfers', { surfers: data });

    } catch (err) {
        // 4. Se cair aqui, responde com erro
        res.status(500).json({ error: err.message });
    }
});

export default router;