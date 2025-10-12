import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import userRoutes from "./routes/users.route.js";
import movieRoutes from "./routes/movies.route.js";
import eventRoutes from "./routes/events.route.js";
import recommendationRoutes from "./routes/recommendations.route.js";
import ratingRoutes from "./routes/ratings.route.js";
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(userRoutes);
app.use(movieRoutes);
app.use(eventRoutes);
app.use(recommendationRoutes);
app.use(ratingRoutes);
export default app;
//# sourceMappingURL=app.js.map