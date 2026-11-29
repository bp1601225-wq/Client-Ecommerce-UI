
// =========================
// USER
// =========================

export interface UserType {
  id?: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: string;
  accountStatus: string;
  passwordHash?: string;

  businessName?: string;
  businessType?: string;
  expectedOrderVolume?: string;
  businessLocation?: string;
  businessDescription?: string;

  isEmailVerified?: boolean;
  isActive?: boolean;

  createdAt?: string;
  updatedAt?: string;
}

// =========================
// REGISTER USER
// =========================

export interface RegisterUser {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;

  businessName?: string;
  businessType?: string;
  expectedOrderVolume?: string;
  businessLocation?: string;
  businessDescription?: string;
}

// =========================
// LOGIN
// =========================

export interface Login {
  email: string;
  password: string;
}

// =========================
// LOGS
// =========================
export type ProductType = {
  id: string;
  name: string;
  sku: string;
  description?: string;
  retailPrice: number;
  wholesalePrice: number;
  minimumOrderQuantity?: number;
  category: string;
  images: {
    id: string;
    imageUrl: string;
  }[];

  inventory:InventoryType
};


export interface InventoryType {
  id?: string;
  sku?:string
  quantity: Number,
  productId: string
    product?:ProductType[]

}

export interface Logs {
  id?: string;
  userId?: string | null;
  description?: string | null;
  status: string;
  ipAddress?: string | null;
  userAgent?: string | null;
  loggedAt?: string;
}


export interface CartType {
id?:string
productId?:string
quantity:number

}



// type PaymentMethod = "CASH_ON_DELIVERY" | "ONLINE";

// type CheckoutForm = {
//   customerName: s  tring;
//   customerPhone: string;
//   customerEmail: string;
//   deliveryAddress: string;
//   paymentMethod: PaymentMethod;
// };

// const initialForm: CheckoutForm = {
//   customerName: "",
//   customerPhone: "",
//   customerEmail: "",
//   deliveryAddress: "",
//   paymentMethod: "CASH_ON_DELIVERY",
// };


export type TicketType = {
  id: string;
  title?: string;
  description?: string;
  subject?: string;
  message?: string;
  fullName?: string;
  email?: string;
  type?:
    | "GENERAL_ENQUIRY"
    | "ORDER_ISSUE"
    | "DELIVERY_ISSUE"
    | "PAYMENT_ISSUE"
    | "PRODUCT_ENQUIRY"
    | "OTHER";
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  userId?: string;
  orderId?: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  createdAt?: string;
  updatedAt?: string;
};


export type PolicyType = {
  deliveryTime: string;
  accraPayment: string;
  outsideAccraPayment: string;
  returnCondition: string;
  sizePolicy: string;
};




export type DashboardData = {
  Overview: {
    TotalRevenue: number | string;
    TotalSales: number | string;
    TotalOrders: number;
    TotalProducts: number;
  };

  OrderTypes: {
    type: "RETAIL" | "WHOLESALE";
    _count: {
      _all: number;
    };
    _sum: {
      totalAmount: number | string | null;
    };
  }[];

  NeedsAttention: {
    PendingWholesaleApplications: number;
    OrdersToFulfill: number;
    LowStockCount: number;
  };

  LowStockProducts: {
    name: string;
    sku: string;
    category: string;
    retailPrice: number | string;
    wholesalePrice: number | string;
    images: {
      imageUrl: string;
    }[];
    inventory: {
      quantity: number;
      updatedAt: string;
    } | null;
  }[];

  RecentOrders: {
    id: string;
    orderNumber: string;
    customerName: string;
    customerPhone: string;
    totalAmount: number | string;
    type: string;
    paymentMethod: string;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
    items: {
      quantity: number;
      product: {
        name: string;
        sku: string;
      };
    }[];
  }[];

  RecentProducts: {
    name: string;
    sku: string;
    retailPrice: number | string;
    wholesalePrice: number | string;
    category: string;
    images: {
      imageUrl: string;
    }[];
    inventory: {
      quantity: number;
    } | null;
  }[];
};

export type GeneratedReportData = {
  summary: {
    totalOrders: number;
    totalOrderValue: number | string;
    totalRevenue: number | string;
    totalProducts: number;
  };

  orders: {
    byStatus: {
      orderStatus: string;
      _count: { id: number };
    }[];

    byType: {
      type: string;
      _count: { id: number };
      _sum: { totalAmount: number | string | null };
    }[];
  };

  payments: {
    byStatus: {
      paymentStatus: string;
      _count: { id: number };
      _sum: { amount: number | string | null };
    }[];
  };

  products: {
    bestSellers: {
      id?: string;
      name?: string;
      sku?: string;
      quantitySold: number;
      salesAmount: number | string;
    }[];
  };

  inventory: {
    id: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      sku: string;
      category: string;
      retailPrice: number | string;
      wholesalePrice: number | string;
    };
  }[];
};


