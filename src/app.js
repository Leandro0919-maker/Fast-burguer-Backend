import express from 'express';
import routes from './routes.js';
import './database/index.js'; 
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import CORS from 'cors';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class App {
    constructor() {
        this.app = express();
        this.app.use(CORS());
        this.middlewares(); 
        this.routes();
    }

    middlewares() {
        this.app.use(express.json());

       
        this.app.use(
            '/product-files',
            express.static(resolve(__dirname, '..', 'upload'))
        );

        this.app.use(
            '/category-files',
            express.static(resolve(__dirname, '..', 'upload'))
        );
    }

    routes() {
        this.app.use(routes);
    }
}

export default new App().app;