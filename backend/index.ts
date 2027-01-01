import express from 'express';
import { port } from './config';
import v1Router from './src/app/v1router.js'


const app = express();
app.use(express.json());
const PORT = port;

app.use("/api/v1",v1Router);

app.listen(PORT,() => {
    console.log(`App is listening on PORT ${PORT}`);
})


