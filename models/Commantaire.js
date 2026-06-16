const commentaireSchema = new mongoose.Schema({
    courseId: {
        type: String,
        required: true,
        unique: true,
    },
    studentId: {
        type: String,
        required: true,
        unique: true,
    },
    content: {
        type: String,
    },
    creatAt: {
        type: Date,
        default: Date.now,
    },
});