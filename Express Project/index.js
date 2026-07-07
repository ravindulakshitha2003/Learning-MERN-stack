import express from "express";
import mongoose from "mongoose"
import StudnetRoute from "./Routes/StudnetRoute.js";


const app = express();

const mongoURL="mongodb+srv://ravindu:1234@cluster1.9xamarc.mongodb.net/expressLearn?retryWrites=true&w=majority&appName=Cluster1";

mongoose.connect(mongoURL).then(
    ()=>{
        console.log("connected to mongo");
    }
)

app.use(express.json());
app.use("/Student", StudnetRoute)


app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});