import supabase from '../config/db.js';

export default class SurfController {

    static async index(req, res) {
        try {
            const { data: surfers, error } = await supabase
                .from('surfers')
                .select('*');

            if (error) {
                return res.status(500).send("Erro ao buscar dados: " + error.message);
            }

            res.render("surfers", { surfers: surfers || [] });

        } catch (err) {
            res.status(500).send("Erro interno: " + err.message);
        }
    }
}