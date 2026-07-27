const sequelize = require('../config/database');
const User = require('./User');
const Restaurant = require('./Restaurant');
const MenuItem = require('./MenuItem');
const Order = require('./Order');

// Relationships

// Restaurant <-> User (One-to-Many)
Restaurant.hasMany(User, { foreignKey: 'restaurantId', onDelete: 'CASCADE' });
User.belongsTo(Restaurant, { foreignKey: 'restaurantId' });

// Restaurant <-> MenuItem (One-to-Many)
Restaurant.hasMany(MenuItem, { foreignKey: 'restaurantId', onDelete: 'CASCADE' });
MenuItem.belongsTo(Restaurant, { foreignKey: 'restaurantId' });

// Restaurant <-> Order (One-to-Many)
Restaurant.hasMany(Order, { foreignKey: 'restaurantId', onDelete: 'CASCADE' });
Order.belongsTo(Restaurant, { foreignKey: 'restaurantId' });

// Order <-> MenuItem (Many-to-Many)
const OrderItem = sequelize.define('OrderItem', {
  quantity: {
    type: require('sequelize').DataTypes.INTEGER,
    defaultValue: 1,
  },
  priceAtTime: {
    type: require('sequelize').DataTypes.FLOAT,
    allowNull: false,
  },
});

Order.belongsToMany(MenuItem, { through: OrderItem });
MenuItem.belongsToMany(Order, { through: OrderItem });

module.exports = {
  sequelize,
  User,
  Restaurant,
  MenuItem,
  Order,
  OrderItem,
};
