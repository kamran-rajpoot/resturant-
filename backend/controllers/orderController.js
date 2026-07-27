const { Order, MenuItem, OrderItem } = require('../models');

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: MenuItem,
          through: { attributes: ['quantity', 'priceAtTime'] },
        },
      ],
    });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        {
          model: MenuItem,
          through: { attributes: ['quantity', 'priceAtTime'] },
        },
      ],
    });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const createOrder = async (req, res) => {
  try {
    const { tableNumber, restaurantId, items } = req.body; // items: [{ menuItemId, quantity, priceAtTime }]

    let totalAmount = 0;
    if (items && items.length > 0) {
      items.forEach(item => {
        totalAmount += item.priceAtTime * item.quantity;
      });
    }

    const newOrder = await Order.create({ tableNumber, restaurantId, totalAmount });

    if (items && items.length > 0) {
      for (const item of items) {
        await OrderItem.create({
          OrderId: newOrder.id,
          MenuItemId: item.menuItemId,
          quantity: item.quantity,
          priceAtTime: item.priceAtTime,
        });
      }
    }

    const createdOrder = await Order.findByPk(newOrder.id, {
      include: [
        {
          model: MenuItem,
          through: { attributes: ['quantity', 'priceAtTime'] },
        },
      ],
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    await order.destroy();
    res.json({ message: 'Order removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
};
