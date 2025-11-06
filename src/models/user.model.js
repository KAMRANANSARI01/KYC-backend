// // src/models/user.model.js
// import { DataTypes } from "sequelize";
// import bcrypt from "bcryptjs";

// export default (sequelize) => {
//   const User = sequelize.define(
//     "User",
//     {
//       id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//       },
//       name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       email: {
//         type: DataTypes.STRING,
//         allowNull: true,
//         unique: true,
//         validate: {
//           isEmail: {
//             msg: "Please enter a valid email address",
//           },
//         },
//       },
//       phone: {
//         type: DataTypes.STRING,
//         allowNull: true,
//         unique: true,
//         validate: {
//           is: {
//             args: /^[0-9]{10,15}$/,
//             msg: "Phone number must be between 10 and 15 digits",
//           },
//         },
//       },
//       password: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       role: {
//         type: DataTypes.ENUM("admin", "user"),
//         allowNull: false,
//         defaultValue: "user",
//       },
//     },
//     {
//       tableName: "users",
//       timestamps: true,
//       underscored: true,

//       hooks: {
//         //  Automatically hash password before saving
//         async beforeCreate(user) {
//           if (user.password) {
//             user.password = await bcrypt.hash(user.password, 10);
//           }
//         },
//         async beforeUpdate(user) {
//           if (user.changed("password")) {
//             user.password = await bcrypt.hash(user.password, 10);
//           }
//         },
//       },
//     }
//   );

//   //  Instance method for password comparison
//   User.prototype.validPassword = async function (password) {
//     return await bcrypt.compare(password, this.password);
//   };

//   return User;
// };



// src/models/user.model.js
import { DataTypes } from "sequelize";
import bcrypt from "bcryptjs";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
        //  Remove inline unique (prevents Sequelize from re-adding duplicate indexes)
        validate: {
          isEmail: {
            msg: "Please enter a valid email address",
          },
        },
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true,
        //  Remove inline unique here too
        validate: {
          is: {
            args: /^[0-9]{10,15}$/,
            msg: "Phone number must be between 10 and 15 digits",
          },
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("admin", "user"),
        allowNull: false,
        defaultValue: "user",
      },
    },
    {
      tableName: "users",
      timestamps: true,
      underscored: true,

      //  Add indexes cleanly once (prevents duplicate key creation)
      indexes: [
        {
          unique: true,
          fields: ["email"],
        },
        {
          unique: true,
          fields: ["phone"],
        },
      ],

      hooks: {
        async beforeCreate(user) {
          if (user.password) {
            user.password = await bcrypt.hash(user.password, 10);
          }
        },
        async beforeUpdate(user) {
          if (user.changed("password")) {
            user.password = await bcrypt.hash(user.password, 10);
          }
        },
      },
    }
  );

  // Instance method for password comparison
  User.prototype.validPassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };

  return User;
};
