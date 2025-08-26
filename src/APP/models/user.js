// user.js

import { Model, DataTypes } from "sequelize";
import bcrypt from "bcryptjs";

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.VIRTUAL,
        password_hash: DataTypes.STRING,
        admin: DataTypes.BOOLEAN,
      },
      {
        sequelize,
        tableName: 'users',
      }
    );

    // Corregimos el hook aquí
    this.addHook("beforeSave", async (user) => {
      if (user.password) {
        // Usamos la versión asíncrona correcta con await
        user.password_hash = await bcrypt.hash(user.password, 8);
      }
    });

    // ¡Añadimos el return que faltaba!
    return this;
  }
  
async comparePassword(password) {
    return  bcrypt.compare(password, this.password_hash);
  }

}

export default User;