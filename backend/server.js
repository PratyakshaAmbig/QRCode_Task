const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { connectDB } = require("./config/db");
const eventRouter = require("./routes/eventRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/events', eventRouter);


connectDB().then(()=>{
    app.listen(process.env.PORT, ()=>{
        console.log("MongoDB connected");
    console.log(`Server running on port ${process.env.PORT}`)
})
}).catch((err) => {
     console.error("Database can not be Connected!.")
})