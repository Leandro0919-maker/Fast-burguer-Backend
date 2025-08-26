import { Sequelize } from 'sequelize';
import mongoose from 'mongoose';
import configDatabase from  '../config/database.js';
import User from '../APP/models/user.js';
import Product from '../APP/models/products.js';
import Category from '../APP/models/Category.js';

const models = [User, Product, Category];

class Database {
    constructor() {
        this.init();
        this.mongo();
    }
    
    init() {
        this.connection = new Sequelize(configDatabase);

        // 1. Inicializa todos os models
        models.map((model) => model.init(this.connection));

        // 2. Chama o método 'associate' de cada model (se ele existir)
        models.map((model) => {
            if (model.associate) {
                model.associate(this.connection.models);
            }
        });
    }
    mongo () {
        this.mongoConnection = mongoose.connect('mongodb://localhost:27017/fastburguer',);
        
    }
}

export default new Database();