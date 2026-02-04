import express from "express";
import dotenv from "dotenv";
import db from "./config/db.js";
import cors from "cors";
import registerRoute from "./routers/auth.js";
import userRoutes from "./routers/user.js";
import addProduct from "./routers/product.js";
const app = express();
dotenv.config();
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  "https://mern-authentication-frontend-olive.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
  }),
);
// const corsOptions = {
//   origin:  ,

//   credentials: true, // Allow cookies and authentication headers
//   optionsSuccessStatus: 204,
// };

// app.use(cors(corsOptions));
app.use("/auth", registerRoute);
app.use("/user", userRoutes);
app.use("/api/products", addProduct);

const port = process.env.PORT || 3001;

app.listen(port, () => {
  db();
  console.log(`server running on port: ${port}`);
});
