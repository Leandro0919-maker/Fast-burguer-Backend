import * as yup from 'yup';
import Category from '../models/Category.js';
import User from '../models/user.js';

class CategoryController {
  async store(request, response) {
    const schema = yup.object({
      name: yup.string().required(),
    });

    try {
      await schema.validate(request.body);
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const user = await User.findByPk(request.userId);
    if (!user || !user.admin) {
      return response.status(401).json({ error: 'Permission denied. User is not an admin.' });
    }

    const { name } = request.body;
    let path = null;
    if (request.file) {
      path = request.file.filename;
    }

    const categoryExists = await Category.findOne({
        where: { name },
    });

    if(categoryExists){
        return response.status(400).json({error: 'Category already exists'});
    }

    const newCategory = await Category.create({ name, path });

    return response.status(201).json(newCategory);
  }

  async update(request, response) {
  const schema = yup.object({
    name: yup.string(),
  });

  try {
    schema.validateSync(request.body, { abortEarly: false });
  } catch (err) {
    return response.status(400).json({ error: err.errors });
  }

  const user = await User.findByPk(request.userId);
  if (!user || !user.admin) {
    return response.status(401).json({ error: 'Permission denied. User is not an admin.' });
  }

  const { id } = request.params;
  const category = await Category.findByPk(id);

  if (!category) {
    return response.status(404).json({ error: 'Category not found' });
  }

  const { name } = request.body;
  let path = category.path;

  if (request.file) {
    path = request.file.filename;
  }

  // Só verifica se o nome já existe se ele for diferente do atual
  if (name && name !== category.name) {
    const categoryNameExists = await Category.findOne({ where: { name } });

    if (categoryNameExists) {
      return response.status(400).json({ error: 'Category name already exists' });
    }

    category.name = name; // Atualiza nome
  }

  // Atualiza o path se tiver arquivo novo
  category.path = path;

  await category.save(); // Salva alterações

  return response.status(200).json(category);
}


  
  async index(request, response) {
    const categories = await Category.findAll();
    return response.json(categories);
  }
}

export default new CategoryController();