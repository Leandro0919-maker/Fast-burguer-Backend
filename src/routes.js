import { Router } from "express";
import multer from "multer";
import multerConfig from './config/multer.js';

// Middlewares
import authMiddleware from "./middlewares/auth.js";


// Controllers
import UserController from "./APP/controllers/UserController.js";
import SessionController from './APP/controllers/SessionController.js';
import ProductController from './APP/controllers/ProductController.js';
import CategoryController from './APP/controllers/CategoryController.js';
import OrderController from './APP/controllers/OrderController.js';

const routes = new Router();
const upload = multer(multerConfig);

// Rotas públicas (não precisam de token)
routes.post("/users", UserController.store);
routes.post("/sessions", SessionController.store);

// Autenticação global para todas as rotas abaixo
routes.use(authMiddleware);

// Rotas de Produtos (a verificação de admin está DENTRO do controller)
routes.post("/products", upload.single('file'), ProductController.store);
routes.get("/products", ProductController.index);
routes.put("/products/:id", upload.single('file'), ProductController.update);

// Rotas de Categorias (a verificação de admin está DENTRO do controller)
routes.post("/categories", upload.single('file'), CategoryController.store);
routes.get("/categories", CategoryController.index);
routes.put('/categories/:id', upload.single('file'), CategoryController.update);

// Rotas de Pedidos
routes.post('/orders',  OrderController.store);
routes.get('/orders', OrderController.index);
routes.put('/orders/:id', OrderController.update);

export default routes;