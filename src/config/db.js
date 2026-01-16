const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/coder_backend",
            {
                useNewUrlParser: true,
                useUnifiedTopology: true
            }
        );
        console.log("MongoDB conectado");
    } catch (error) {
        console.error("Error MongoDB", error);
    }
};

module.exports = connectDB;
