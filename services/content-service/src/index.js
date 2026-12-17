import app from './app.js';
import { connectMongo } from './database/connect.js';

const PORT = process.env.PORT || 3005;

await connectMongo();

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));