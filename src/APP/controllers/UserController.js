import { v4 } from "uuid";
import * as yup from "yup";
import bcrypt from "bcryptjs";
import User from "../models/user.js";

class UserController {
  async store(request, response) {
    const schema = yup.object().shape({
      name: yup.string().required(),
      email: yup.string().email().required(),
      password: yup.string().min(8).required(),
      admin: yup.boolean(),
    });

    try {
      await schema.validate(request.body, { abortEarly: false });
    } catch (err) { 
      return response.status(400).json({
        error: err.errors,
      });
    }

    const { name, email, password, admin }= request.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return response.status(400).json({
        error: "User already exists",
      });
    }

    const password_hash = await bcrypt.hash(password, 8);

    const user = await User.create({
      id: v4(),
      name,
      email,
      password_hash,
      admin,
    });

    return response.status(201).json({
      id: user.id,
      name,
      email,
      admin,
    });
  }
}

export default new UserController();
