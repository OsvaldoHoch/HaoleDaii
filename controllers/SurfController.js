import supabase from '../config/db.js'; 

export default class SurfController {

    static async getAllSurfers(req, res) {
        try {
            let { data: surfers, error } = await supabase
                .from('surfers')
                .select('*');

            if (error) {
                return res.status(500).send("Erro ao buscar dados: " + error.message);
            }

            res.render("surfers", { surfers });

        } catch (err) {
            res.status(500).send("Erro interno: " + err.message);
        }
    }
}