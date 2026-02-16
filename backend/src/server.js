import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from 'cors'


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


//middleware - will parse JSON bodies 
app.use(
    cors({
    origin:"http://localhost:5173",
})
);
app.use(express.json());
app.use(rateLimiter);


app.use("/api/notes", notesRoutes);

connectDB().then(() => { 
    app.listen(PORT, () => {
        console.log("Server running on PORT:", PORT);
    });
});

//simple custom middleware
// app.use((req,res,next) => {
//     console.log(`Request method is ${req.method} & Req URL is ${req.url}`);
//     next();
// }) 



