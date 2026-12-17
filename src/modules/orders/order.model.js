import mongoose from "mongoose";
import ORDER_STATUSES from "./order.constants.js";

const orderItemSchema = new mongoose.Schema(
  {
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      // Stored as integer cents.
      validate: {
        validator: Number.isSafeInteger,
        message: "Price must be a safe integer in cents",
      },
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be a positive integer",
      },
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
      // Stored as integer cents.
      validate: {
        validator: Number.isSafeInteger,
        message: "Subtotal must be a safe integer in cents",
      },
    },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "An order must contain at least one item",
      },
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
      // Stored as integer cents.
      validate: {
        validator: Number.isSafeInteger,
        message: "Total price must be a safe integer in cents",
      },
    },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "pending",
      required: true,
    },
    stockRestoredAt: {
      type: Date,
      default: null,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

const Order = mongoose.model("Order", orderSchema);

export default Order;