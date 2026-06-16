const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 4000;

app.use(express.json());

const uri = "mongodb+srv://chaima:Chaima1920@cluster0.vtuh2op.mongodb.net/?appName=Cluster0";

mongoose.connect(uri)
    .then(() => {
        console.log("Connecté à MongoDB");
    })
    .catch((err) => {
        console.error("Erreur de connexion MongoDB :", err);
        process.exit(1);
    });

// Schéma Instructeur

const instructeurSchema = new mongoose.Schema({
    name: String,
    lastname: String,
    email: String,
    password: String,
    bio: String,
    image: String
});

// Modèle Instructeur
const Instructeur = mongoose.model('Instructeur', instructeurSchema);

// Schéma Cours

const coursSchema = new mongoose.Schema({
    titre: String,
    description: String,
    instructionId: String,
    content: String,
    price: Number,
    image: String,
    tags: String
});

// Modèle Cours
const Cours = mongoose.model('Cours', coursSchema);

// Schéma Lesson

const lessonSchema = new mongoose.Schema({
    courseId: String,
    title: String,
    content: String,
    videoUrl: String,
    duration: Number
});

// Modèle Commentaire
const Lesson = mongoose.model('Lesson', lessonSchema);

// Schéma Commanteaire

const commentaireSchema = new mongoose.Schema({
    courseId: String,
    studentId: String,
    content: String
});

// Modèle Commantaire
const Commantaire = mongoose.model('Commantaire', commentaireSchema);


// Route pour ajouter Instructeur
app.post('/instructor/register', async (req, res) => {
    try {
        const { name, lastname, email, password, bio, image } = req.body;

        const instructor = new Instructeur({
            name,
            lastname,
            email,
            password,
            bio,
            image
        });

        await instructor.save();

        res.status(201).json({
            message: 'Instructeur ajouté avec succès',
            instructor
        });

    } catch (error) {
        console.error("Erreur POST /instructor/register :", error);

        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

// Route pour login Instructeur
app.post('/instructor/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const instructor = new Instructeur({
            email,
            password
        });

        await instructor.save();

        res.status(201).json({
            message: 'Login avec succès',
            instructor
        });

    } catch (error) {
        console.error("Erreur POST /instructor/login :", error);

        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

// Route pour afficher tous les formateurs
app.get('/instructor/all', async (req, res) => {
    try {
        const instructeurs = await Instructeur.find();
        res.json(instructeurs);
    } catch (error) {
        console.log("Erreur GET /instructor/all :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
   }); 


   // get formateur par son id
app.get('/instructor/:id', async (req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({message: 'ID invalide'});
    }
    try {
        const instructor = await Instructeur.findById(id);
        if(!instructor) {
            return res.status(404).json({message: 'Formateur non trouvé'});
        }
        res.json(instructor);  
    } catch (error) {
        console.error("Erreur lors de la recherche de formateur :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });   }  });



//delete formateur
app.delete('/instructor/:id', async(req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try{
        const instructor = await Instructeur.findByIdAndDelete(id);
        if (!instructor) {
            return res.status(404).json({message: 'Formateur non trouvé'});
        }
        res.json({message: 'Formateur supprimé avec succé'});
    }     
    catch (error) {
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message});
    }
    });




// Route pour ajouter cours
app.post('/course/create', async (req, res) => {
    try {
        const { titre, description, instructionId, content, price, image, tags } = req.body;

        const cour = new Cours({
            titre,
            description,
            instructionId,
            content,
            price,
            image,
            tags
        });

        await cour.save();

        res.status(201).json({
            message: 'Cour ajouté avec succès',
            cour
        });

    } catch (error) {
        console.error("Erreur POST /course/create :", error);

        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

// Route pour afficher tous les cours
app.get('/course/all', async (req, res) => {
    try {
        const cours = await Cours.find();
        res.json(cours);
    } catch (error) {
        console.log("Erreur GET /course/all :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
   }); 


   // get cours par son id
app.get('/course/:id', async (req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({message: 'ID invalide'});
    }
    try {
        const cour = await Cours.findById(id);
        if(!cour) {
            return res.status(404).json({message: 'Cour non trouvé'});
        }
        res.json(cour);  
    } catch (error) {
        console.error("Erreur lors de la recherche de cour :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });   
    }  
});


//mettre à jour 
app.put('/course/update/:id', async (req, res) => {
    const id = req.params.id;
    console.log("ID reçu pour mise à jour:", id);
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try {
        const {titre, description, instructionId, content, price, image, tags} = req.body;
        console.log("Données reçus pour mise à jours:", {titre, description, instructionId, content, price, image, tags});
        //mise à jours de la base avec l'option new: true pour return le document mise à jour
        const cour = await Cours.findByIdAndUpdate(id, {titre, description, instructionId, content, price, image, tags}, {new: true});

        if(!cour){
            console.log("Cour non trouvé pour mise à jour:", id);
            return res.status(404).json({message: "Cour non trouvé"});
        }
        console.log("Cour mise à jours avec succés:", cour);
        res.json({message: "Cour mise à jour avec succés", cour});
    }
    catch (error) {
        console.error("Erreur lors de la mise à jour de cour:", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});


//delete cours
app.delete('/course/delete/:id', async(req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try{
        const cour = await Cours.findByIdAndDelete(id);
        if (!cour) {
            return res.status(404).json({message: 'Cour non trouvé'});
        }
        res.json({message: 'Cour supprimé avec succé'});
    }     
    catch (error) {
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message});
    }
    });



// Route pour ajouter Lesson
app.post('/lesson/create', async (req, res) => {
    try {
        const { courseId, title, content, videoUrl, duration } = req.body;

        const lesson = new Lesson({
            courseId,
            title, 
            content, 
            videoUrl, 
            duration
        });

        await lesson.save();

        res.status(201).json({
            message: 'Lesson ajouté avec succès',
            lesson
        });

    } catch (error) {
        console.error("Erreur POST /lesson/create :", error);

        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

// Route pour afficher tous les lessons
app.get('/lesson/all', async (req, res) => {
    try {
        const lessons = await Lesson.find();
        res.json(lessons);
    } catch (error) {
        console.log("Erreur GET /lesson/all :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
   }); 


   // get lesson par son id
app.get('/lesson/bycourse/:id', async (req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({message: 'ID invalide'});
    }
    try {
        const lesson = await Lesson.findById(id);
        if(!lesson) {
            return res.status(404).json({message: 'Lesson non trouvé'});
        }
        res.json(lesson);  
    } catch (error) {
        console.error("Erreur lors de la recherche de lesson :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });   
    }  
});

//mettre à jour 
app.put('/lesson/update/:id', async (req, res) => {
    const id = req.params.id;
    console.log("ID reçu pour mise à jour:", id);
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try {
        const {courseId, title, content, videoUrl, duration} = req.body;
        console.log("Données reçus pour mise à jours:", {courseId, title, content, videoUrl, duration});
        //mise à jours de la base avec l'option new: true pour return le document mise à jour
        const lesson = await Lesson.findByIdAndUpdate(id, {courseId, title, content, videoUrl, duration}, {new: true});

        if(!lesson){
            console.log("Lesson non trouvé pour mise à jour:", id);
            return res.status(404).json({message: "Lesson non trouvé"});
        }
        console.log("Lesson mise à jours avec succés:", lesson);
        res.json({message: "Lesson mise à jour avec succés", lesson});
    }
    catch (error) {
        console.error("Erreur lors de la mise à jour de lesson:", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

//delete lesson
app.delete('/lesson/delete/:id', async(req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try{
        const lesson = await Lesson.findByIdAndDelete(id);
        if (!lesson) {
            return res.status(404).json({message: 'Lesson non trouvé'});
        }
        res.json({message: 'Lesson supprimé avec succé'});
    }     
    catch (error) {
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message});
    }
    });


    // Route pour ajouter Commantaire
app.post('/comment/add/:courseId', async (req, res) => {
    try {
        const { courseId, studentId, content } = req.body;

        const commantaire = new Commantaire({
            courseId,
            studentId,
            content
        });

        await commantaire.save();

        res.status(201).json({
            message: 'commantaire ajouté avec succès',
            commantaire
        });

    } catch (error) {
        console.error("Erreur POST /comment/add/:courseId :", error);

        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
});

// Route pour afficher tous les commantaire
app.get('/comment/:courseId', async (req, res) => {
    try {
        const commantaires = await Commantaire.find();
        res.json(commantaires);
    } catch (error) {
        console.log("Erreur GET /comment/:courseId :", error);
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message
        });
    }
   }); 


//delete commantaire
app.delete('/comment/delete/:id', async(req, res) => {
    const id = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(id)){
        console.log("ID invalide:", id);
        return res.status(400).json({message: "ID invalide"});
    }
    try{
        const commantaire = await Commantaire.findByIdAndDelete(id);
        if (!commantaire) {
            return res.status(404).json({message: 'commantaire non trouvé'});
        }
        res.json({message: 'commantaire supprimé avec succé'});
    }     
    catch (error) {
        res.status(500).json({
            message: 'Erreur serveur',
            error: error.message});
    }
    });













// Démarrage du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});