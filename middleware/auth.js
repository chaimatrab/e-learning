//importation de jsonwebtoken
const jwt = require('jsonwebtoken');
//exportation d'une fonction middlware qui va verfifier le token dans les requetes entrants et autoriser l'acces aux routes proteges si le token est valide, sinon elle renvoie une reponse d'erreur 401 (unauthorized) pour indiquer que l'acces est refuse
//les 3 variable : req : les données de requete client, res: donneés de reponse serveur, next: pour passer la route suivant si le token est valide
module.exports = function(req, res, next) {
    //recuperation de token en voyer par le client dans le header de la requete, le token doit etre envoyé dans le format "Bearer"
    const authHeader = req.header('Authorization');
    //on va verifier si le token existe et commence par "Bearer", si ce n'est pas le cas on renvoie une reponse d'erreur 401 (unauthorized) pour indique quee l'acces est refuse
    if (!authHeader || !authHeader.startsWith('Bearer')) {
        return res.status(401).json({message: 'No token, authorization denied'});
    }
    //extraction de token de la partie "Bearer" du header, on utilise le methode split pour diviser le header en deux parties
    const token = authHeader.split(' ')[1];
    try {
        //verification de token en utilisant la methode verify de jsonwebtoken, qui prend le token et la clé secréte comme argument. si le token est valid, la methode decode le token et retourne les informations qu'il contient (comme l'id de l'instructure). Ces informations sont ensuite attachées à l'objet req pour les rendre accessible dans les routes proteges
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.author = decoded;
        next();
    }
    catch(error) {
        return res.status(401).json({message: 'Token is not valid'});
    }
}