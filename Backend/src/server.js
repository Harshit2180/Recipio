import express from 'express'
import { ENV } from './config/env.js';
import favouriteRoute from './routes/recipe.route.js'

const app = express();
const PORT = ENV.PORT || 8000;

app.use(express.json());
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true
    })
})

app.use("/api/favourites", favouriteRoute)

app.listen(PORT, () => {
    console.log(`Server is running on PORT:${PORT}`)
})

