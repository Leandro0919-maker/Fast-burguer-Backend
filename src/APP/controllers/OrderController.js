import * as Yup from "yup";
import Order from "../schema/order.js";
import Product from "../models/products.js";
import Category from "../models/Category.js";
import User from "../models/user.js";

class OrderController {
  async store(request, response) {
    const schema = Yup.object().shape({
      products: Yup.array()
        .required()
        .of(
          Yup.object({
            id: Yup.number().required(),
            quantity: Yup.number().required(),
          })
        ),
    });

    try {
      await schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { products } = request.body;

    const productsIds = products.map((product) => product.id);

    const findProducts = await Product.findAll({
      where: {
        id: productsIds,
      },
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["name"],
        },
      ],
    });

    const formattedProducts = findProducts.map((product) => {
      const productsIndex = products.findIndex(
        (item) => item.id === product.id
      );
      const newProduct = {
        id: product.id,
        name: product.name,
        category: product.category.name,
        price: product.price,
        url: product.url,
        quantity: products[productsIndex].quantity,
      };

      return newProduct;
    });

     const order = {
      user: request.userId,
      products: formattedProducts,
      status: "Pedido realizado com sucesso",
    };

    
    const orderCreated = await Order.create(order);

    return response.status(201).json(orderCreated);
}

async index(request, response) {
    const orders = await Order.find();

    return response.status(200).json(orders);
  }


  async update (request, response){
    const schema = Yup.object().shape({
      status: Yup.string().required()
        
    });

    try {
      await schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

     const { admin: isAdmin } = await User.findByPk(request.userId);
    if (!isAdmin) {
      return response.status(401).json({ error: 'User is not an admin' });
    }

    const { id } = request.params;
    const { status } = request.body;

    try{
        // Tenta encontrar um pedido pelo ID e atualizá-lo
        const updatedOrder = await Order.findByIdAndUpdate(id, { status }, { new: true });

        // Se o método não encontrar um pedido com o ID, ele retornará null
        if (!updatedOrder) {
            return response.status(404).json({ error: "Pedido não encontrado" });
        }

        // Se der certo, retorna o pedido já com o status atualizado
        return response.json(updatedOrder);

    } catch (err) {
      return response.status(400).json({ error: "Erro ao atualizar o status do pedido" });
    }
  }

};

export default new OrderController();