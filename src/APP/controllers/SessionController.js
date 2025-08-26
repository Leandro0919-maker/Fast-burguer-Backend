import * as yup from "yup";
import bcrypt from "bcryptjs";
import User from "../models/user.js"; // Assuming you have a User model defined
import jwt from "jsonwebtoken";
import autoConfig from "../../config/auth.js"; // Adjust the path as necessary

class SessionController {
  async store(request, response) {
    const schema = yup.object({
      email: yup.string().email().required(),
      password: yup.string().min(6).required(),
    });

    const isValid = await schema.isValid(request.body);

    const emailOrPasswordIncorrect = () => 
    response.
    status(401).
    json({error: 'Make sure your email ou password are correct'})



    if (!isValid) {
        return emailOrPasswordIncorrect();
    }

    const { email, password } = request.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
     return emailOrPasswordIncorrect
    }

    const isSamePassword = await user.comparePassword(password);

    if (!isSamePassword) {
       return emailOrPasswordIncorrect
    }

    return response.status(201).json({
      id: user.id,
       name: user.name, 
       email: user.email, 
       admin: user.admin,
      token: jwt.sign({
        id: user.id, name:user.name }, autoConfig.secret, {
          expiresIn: autoConfig.expiresIn
        }),
    });
}

}

export default new SessionController();