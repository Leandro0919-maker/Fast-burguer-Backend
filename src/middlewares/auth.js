import jwt from "jsonwebtoken";
import autoConfig from "../config/auth.js"; // Adjust the path as necessary


function  authMiddleware(request, response, next) {
  const authToken = request.headers.authorization;

if (!authToken) {
    return response.status(401).json({ error: 'Token not provided' });
  }

  const token = authToken.split(' ').at(1)

try {
  jwt.verify(token, autoConfig.secret, (err, decoded) => {
    if(err) {
        throw new Error('Token invalid');
    }
    request.userId = decoded.id; // Attach user ID to the request object
   request.userName = decoded.name; // Attach user name to the request object
   
    return next();
  });
 }catch (err) {
    return response.status(401).json({ error: 'Token invalid' });
 }


}

export default authMiddleware;

