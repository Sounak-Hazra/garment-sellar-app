export const PENDING_ORDER = "processing"
export const PACKAGED_ORDER = "packaged"
export const SHIPPED_ORDER = "shipped"
export const DISPATCHED_ORDER = "dispached"
export const DELIVERED_ORDER = "delivered"
export const CANCELLED_ORDER = "cancelled"
export const RETURN_INICIATED = "return_iniciated"
export const RETURNED_ORDER = "returned"
export const ORDER_STATUSES = ["processing", "packaged", "shipped", "dispached", "delivered", "cancelled", "return_iniciated", "returned"];
export const ORDER_STATUSES_FOR_CLIENT = [
  "Order Confirmed",
  "Packing Your Items",
  "Shipped Out",
  "Out for Delivery",
  "Delivered Successfully"
]
// processing->packaged->shipped->dispached->delivered

export const PENDING = "not paid";
export const PAID = "paid";
export const FAILED = "failed";
export const REFUNDED = "refunded";
export const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"];

export const CREDIT_CARD = "credit_card";
export const DEBIT_CARD = "debit_card";
export const PAYPAL = "paypal";
export const RAZORPAY = "razorpay";
export const COD = "cod";
export const PAYMENT_METHODS = ["credit_card", "debit_card","razorpay", "paypal", "cod"];

export const loadingOrder = {
  shippingAddress: {
    name: "Loading...",
    phone: "Loading...",
    street: "Loading...",
    city: "Loading...",
    state: "Loading...",
    zip: "Loading...",
    country: "Loading...",
  },
  _id: "Loading...",
  userId: "Loading...",
  products: [
    
  ],
  totalAmount: 0,
  paymentMethod: "Loading...",
  paymentStatus: "Loading...",
  orderStatus: "Loading...",
  confimedByUser: false,
  createdAt: "Loading...",
  updatedAt: "Loading...",
  __v: 0,
}


export const REZOR_PAY_KEY_ID = "rzp_test_tjWCGMN7tsToVx"
// export const REZOR_PAY_KEY_ID = "rzp_live_oO08PkhUe1jqea"


// slide bar constants
export const COLLAPSED = "collapsed"
export const EXPANDED = "expanded"


export const SAMPLE_PRODUCT = "./productSample/productSample1.png"

export const CATEGORYS = [ "women", "men"]
// export const CATEGORYS = [ "women", "men", "unisex"]

export const CATEGORY_MEN = "men"
export const CATEGORY_WOMEN = "women"
export const CATEGORY_UNISEX = "unisex"

export const SUBCATEGORY_MEN = {
  oversize : "oversize",
  hoodie :"hoodie",
  trackpants :"trackpants",
} 
export const SUBCATEGORY_WOMEN = {
  kurti : "kurti",
  oversize :"oversize",
  lagings :"lagings",
} 
export const SUBCATEGORY_UNISEX = {
  kurti : "kurti",
  oversize :"oversize",
} 

export const MENS_SUBCATEGORIES_ARRAY = [ "oversize", "hoodie", "trackpants" ]
export const WOMEN_SUBCATEGORIES_ARRAY = [ "kurti", "oversize", "lagings" ]
export const UNISEX_SUBCATEGORIES_ARRAY = ["oversize", "hoodie", "trackpants"]


export const CUSTOMER_SUPPORT = "+911234567890"


export const HOME_PAGE = "/buy"