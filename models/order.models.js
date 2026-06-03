import mongoose from "mongoose";
import { PENDING_ORDER, PACKAGED_ORDER, SHIPPED_ORDER, DISPATCHED_ORDER, DELIVERED_ORDER, PENDING, PAID, FAILED, REFUNDED, CANCELLED_ORDER, PAYMENT_METHODS, COD, CUSTOMER_SUPPORT, RETURN_INICIATED, RETURNED_ORDER } from "@/constant";
import { validate } from "uuid";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TShirt",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
      size: {
        type: String,
        enum: ["S", "M", "L", "XL", "XXL"],
      },
      color: {
        type: String,
      },
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  shippingAddress: {
    name: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    zip: String,
    country: String,
  },
  paymentMethod: {
    type: String,
    enum: PAYMENT_METHODS,
    // required: true,
  },
  paymentStatus: {
    type: String,
    enum: [PENDING, PAID, FAILED, REFUNDED],
    default: PENDING,
  },
  orderStatus: {
    type: String,
    enum: [
      PENDING_ORDER, PACKAGED_ORDER, SHIPPED_ORDER, DISPATCHED_ORDER, DELIVERED_ORDER, CANCELLED_ORDER, RETURN_INICIATED, RETURNED_ORDER
    ],
    default: PENDING_ORDER,
  },
  confimedByUser: {
    type: Boolean,
    default: false,
  },
  onlinePaymentId: {
    type: String,
    default: null,
  },
  refundId: {
    type: String,
    default: null,
  },
  // isRefundable: {
  //   type: Boolean,
  //   default: false,
  // },
  isRefunded: {
    type: Boolean,
    default: false,
  },
  isReturned: {
    type: Boolean,
    default: false,
  },
  // isReturnable: {
  //   type: Boolean,
  //   default: false,
  // },
  cancledByUser: {
    type: Boolean,
    default: false,
  },

  // canclable: {
  //   type: Boolean,
  //   default: true,
  // },

  deliveryPartner: {
    type: String,
    default: CUSTOMER_SUPPORT,
  },
  // refundableTime: {
  //   type: Date,
  //   required: function () {
  //     return this.confimedByUser === true;
  //   }
  // },
  canclableTime: {
    type: Date,
    required: function () {
      return this.confimedByUser === true;
    }
  },
  isReturnableTime: {
    type: Date,
    required: function () {
      return this.confimedByUser === true;
    }
  }

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});



orderSchema.pre('save', function (next) {
  if (this.isModified("createdAt")) {
    const createdAtTime = new Date(this.createdAt).getTime();

    // refundableTime = 24 hours later
    this.isReturnableTime = new Date(createdAtTime + 15 * 24 * 60 * 60 * 1000);

    // canclableTime = 7 days later
    this.canclableTime = new Date(createdAtTime + 24 * 60 * 60 * 1000);
  }
  next();
});


orderSchema.virtual("isReturnable").get(function () {
  console.log(new Date(), this.isReturnableTime, this.confimedByUser, this.orderStatus, this.paymentStatus, this.isRefunded, this.isReturned);
  return new Date() <= this.isReturnableTime && this.confimedByUser && this.orderStatus === DELIVERED_ORDER && this.paymentStatus === PAID && !this.isRefunded && !this.isReturned;
});

orderSchema.virtual("canclable").get(function () {
  return new Date() <= this.canclableTime && this.confimedByUser && (this.orderStatus === PENDING_ORDER) && !this.cancledByUser;
});


// Add indexes for better performance

// const updateIsRefundable = async function (doc) {

//   if (doc.paymentStatus === PAID && doc.orderStatus !== DELIVERED_ORDER && doc.orderStatus === CANCELLED_ORDER) {
//     const now = new Date();

//     const timeDiff = (now - new Date(doc.createdAt)) / (1000 * 60 * 60);

//     const isRefundable = timeDiff <= 24;

//     doc.isRefundable = isRefundable;

//     await doc.save();
//   } else if (doc.paymentMethod === COD && doc.orderStatus !== CANCELLED_ORDER && doc.orderStatus !== DELIVERED_ORDER && doc.orderStatus !== RETURN_INICIATED && doc.orderStatus !== RETURNED_ORDER) {

//     const now = new Date();
//     const timeDiff = (now - new Date(doc.createdAt)) / (1000 * 60 * 60);

//     const isCanclable = timeDiff <= 24;

//     doc.canclable = isCanclable;

//     await doc.save();
//   } else {
//     doc.isRefundable = false;
//     doc.canclable = false;
//     await doc.save();
//   }
// };

// async function updateIsReturnable(doc) {

//   if (doc.paymentStatus === PAID && doc.orderStatus === DELIVERED_ORDER) {

//     const now = new Date();


//     const timeDiff = (now - new Date(doc.createdAt)) / (1000 * 60 * 60);

//     const isReturnable = timeDiff <= 24 * 15;

//     doc.isReturnable = isReturnable;

//     await doc.save();

//   } else {
//     doc.isReturnable = false;

//     await doc.save();
//   }
// }

// orderSchema.post("find", async function (docs) {
//   await Promise.all(docs.map(doc => updateIsRefundable(doc)))
//   await Promise.all(docs.map(doc => updateIsReturnable(doc)));
// })

// orderSchema.post("findOne", async function (doc) {
//   await updateIsRefundable(doc);
//   await updateIsReturnable(doc);
// });

// orderSchema.post("findById", async function (doc) {
//   await updateIsRefundable(doc);
//   await updateIsReturnable(doc);
// });

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
