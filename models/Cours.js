const mongoose = require('mongoose');
const coursSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true
    },
    instructionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Instructeur",
        required: true
    },
    content: {
        type: String,
    },
    price: {
        type: Number,
    },
    image: {
        type: String,   
    },
    //cela definit un tableau de tags pour chaque cours et chaque tag est de type string
    tags: [{
        type: String, 
    }],
    creatAt: {
        type: Date,
        default: Date.now,
    },
});


module.exports = mongoose.model("Cours", coursSchema)