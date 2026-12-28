// const express = require("express")
// const cookieParser = require("cookie-parser")
// const cors = require("cors")

// const app = express()

// app.use(express.json())
// app.use(cookieParser())
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }))

// /* require all the routes here*/
// const authRouter = require("./routes/auth.routes")
// const interviewRouter = require("./routes/interview.routes")

// /*using all the routes here */
// app.use("/api/auth",authRouter)
// app.use("/api/interview",interviewRouter)


// module.exports = app



const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    "https://careerpilot-ai-project.netlify.app"
];

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

/* Require all routes */
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

/* Use all routes */
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;
