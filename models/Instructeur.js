const mongoose = require('mongoose');
const instructeurSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    lastname: {
        type: String,
        required: true,
        trim: true, 
    },
    email: {
        type: String,
        required: true,
        lowercase: true, 
        trim: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    bio: {
        type: String, 
        trim: true,
    },
    image: {
        type: String,    
    },
},
//on va trouver dans le model createAT et updateedAt automatiquement
{timestamps: true}
);


module.exports = mongoose.model("Instructeur", instructeurSchema)