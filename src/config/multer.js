import multer from 'multer';
import { resolve, dirname, extname } from 'path'; // Adicionei extname aqui
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid'; // Importando o v4

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
  storage: multer.diskStorage({
    destination: resolve(__dirname, '..', '..', 'upload'),
    filename: (req, file, callback) => {
      // Usando uuid para gerar o nome
      const fileName = `${uuidv4()}${extname(file.originalname)}`;
      return callback(null, fileName);
    },
  }),
};