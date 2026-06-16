const lessonSchema = new mongoose.Schema({
    courseId: {
        type: String,
        required: true,
        unique: true,
    },
    title: {
        type: String, 
    },
    content: {
        type: String,
    },
    videoUrl: {
        type: String, 
        
    },
    duration: {
        type: Number, 
    },
    creatAt: {
        type: Date,
        default: Date.now,
    },
});