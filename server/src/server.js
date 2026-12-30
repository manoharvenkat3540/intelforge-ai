import "dotenv/config";//loads the enviroment variables from the .env file into process,env
import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`IntelForge AI server running on port ${PORT}`);
});