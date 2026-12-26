// Common TypeScript code which follows the Code Guide. The opposite version: common_bad.ts
//
// ESLint must not find any problems in this file.
// Each "File:" section is a separate file in a real project (Separate entities by files).
// They are placed together only to keep the example short.

// ----------------------------------------------------------------------------
// File: orders/types.ts
// ----------------------------------------------------------------------------

// Prefer type and interface over enum: a list of possible values is a type
export type OrderStatus = "created" | "paid" | "cancelled";

// Both type and interface can describe an object
export interface Product {
  id: string;
  name: string;
  price: number;
  count: number;
}

export type Order = {
  id: string;
  status: OrderStatus;
  countryCode: string;
  comment: string | null;
  products: Product[];
};

export type Customer = {
  id: string;
  name: string;
};

// ----------------------------------------------------------------------------
// File: orders/constants.ts
// ----------------------------------------------------------------------------

// Global constants: primitive values are always in uppercase
const API_URL = "https://api.example.com";
const SYNC_INTERVAL = 60_000;
const DEFAULT_TAX_RATE = 0.2;
const DISCOUNT_THRESHOLD = 100;
const DISCOUNT_RATE = 0.1;
const IS_SYNC_ENABLED = true;

// ----------------------------------------------------------------------------
// File: logger/appLogger.ts
// ----------------------------------------------------------------------------

// No errors, warnings, logs in console: the adapter is the only place which knows how errors are reported
export const appLogger = {
  error: (loggedError: unknown) => {
    globalThis.reportError(loggedError);
  },
};

// ----------------------------------------------------------------------------
// File: translation/translate.ts
// ----------------------------------------------------------------------------

const TRANSLATIONS = {
  orderCancelled: "The order is cancelled",
  orderCreated: "The order is waiting for payment",
  orderPaid: "The order is paid",
  ordersEmpty: "There are no orders yet",
  ordersLoading: "Loading...",
  ordersRefresh: "Refresh",
  ordersTitle: "Orders",
  productAddOne: "Add one",
  productCount: "Count",
};

export type TranslationKey = keyof typeof TRANSLATIONS;

// Use only English in code: texts for users come from the translation function
export const translate = (translationKey: TranslationKey) => TRANSLATIONS[translationKey];

// ----------------------------------------------------------------------------
// File: api/requestJson.ts
// ----------------------------------------------------------------------------

type RequestJsonOptions = {
  path: string;
  method?: "GET" | "POST";
  body?: unknown;
};

// Use one "third party API" per file: only this adapter calls fetch()
const requestJson = async <Payload>({ path, method = "GET", body = null }: RequestJsonOptions): Promise<Payload> => {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === null ? null : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${method} ${path}, status ${response.status}`);
  }

  return response.json() as Promise<Payload>;
};

// ----------------------------------------------------------------------------
// File: orders/ordersApi.ts
// ----------------------------------------------------------------------------

// URL: kebab-case in lowercase
export const fetchOrders = () => requestJson<Order[]>({ path: "/customer-orders" });

const fetchOrder = (orderId: string) => requestJson<Order>({ path: `/customer-orders/${orderId}` });

const fetchCustomer = (orderId: string) => requestJson<Customer>({ path: `/customer-orders/${orderId}/customer` });

type SendPaymentArguments = {
  orderId: string;
  amount: number;
};

const sendPayment = ({ orderId, amount }: SendPaymentArguments) => (
  requestJson<Order>({
    path: "/order-payments",
    method: "POST",
    // Respect all eslint rules: an exception targets one rule on one line and explains the reason
    // eslint-disable-next-line @typescript-eslint/naming-convention -- The payment API requires snake_case
    body: { order_id: orderId, amount },
  })
);

// ----------------------------------------------------------------------------
// File: orders/calculateOrderTotal.ts
// ----------------------------------------------------------------------------

const calculateProductsPrice = (products: Product[]) => (
  products.reduce((total, { price, count }) => total + price * count, 0)
);

// Prefer single return: a guard clause is allowed only at the beginning of the function
export const calculateDiscount = (products: Product[]) => {
  if (products.length === 0) return 0;

  const productsPrice = calculateProductsPrice(products);
  let discount = 0;

  if (productsPrice > DISCOUNT_THRESHOLD) {
    discount = productsPrice * DISCOUNT_RATE;
  }

  return discount;
};

type CalculateOrderTotalArguments = {
  products: Product[];
  taxRate?: number;
};

// Use named arguments: the call explains the meaning of each value
export const calculateOrderTotal = ({ products, taxRate = DEFAULT_TAX_RATE }: CalculateOrderTotalArguments) => {
  const priceWithDiscount = calculateProductsPrice(products) - calculateDiscount(products);

  return priceWithDiscount * (1 + taxRate);
};

// ----------------------------------------------------------------------------
// File: orders/getOrderStatusText.ts
// ----------------------------------------------------------------------------

const STATUS_TRANSLATION_KEYS: Record<OrderStatus, TranslationKey> = {
  cancelled: "orderCancelled",
  created: "orderCreated",
  paid: "orderPaid",
};

// Reduce heavy nesting: a static object replaces a chain of conditions
export const getOrderStatusText = (status: OrderStatus) => translate(STATUS_TRANSLATION_KEYS[status]);

// ----------------------------------------------------------------------------
// File: orders/checkIsOrderPayable.ts
// ----------------------------------------------------------------------------

// Verb in function name: the function starts with "check", the variable starts with "is"
const checkIsOrderPayable = ({ status, products }: Order) => {
  const isWaitingForPayment = status === "created";
  const hasProducts = products.length > 0;

  return isWaitingForPayment && hasProducts;
};

// ----------------------------------------------------------------------------
// File: orders/payOrder.ts
// ----------------------------------------------------------------------------

// Sustain single responsibility: the function only connects small functions with one task
export const payOrder = async (order: Order) => {
  if (!checkIsOrderPayable(order)) return order;

  return sendPayment({
    orderId: order.id,
    amount: calculateOrderTotal({ products: order.products }),
  });
};

// ----------------------------------------------------------------------------
// File: orders/loadOrderDetails.ts
// ----------------------------------------------------------------------------

// Prevent waterfall chains: independent requests start together
export const loadOrderDetails = async (orderId: string) => {
  const [order, customer] = await Promise.all([
    fetchOrder(orderId),
    fetchCustomer(orderId),
  ]);

  return { order, customer };
};

type LoadCustomerNameArguments = {
  orderId: string;
  isAnonymous: boolean;
};

// Use await only when data is needed: an anonymous order does not wait for the request
export const loadCustomerName = async ({ orderId, isAnonymous }: LoadCustomerNameArguments) => {
  let customerName: string | null = null;

  if (!isAnonymous) {
    const customer = await fetchCustomer(orderId);
    customerName = customer.name;
  }

  return customerName;
};

// Avoid await in loop
export const loadOrdersByIds = (orderIds: string[]) => Promise.all(orderIds.map(fetchOrder));

// ----------------------------------------------------------------------------
// File: orders/readOrderFile.ts
// ----------------------------------------------------------------------------

// Prefer Promise: the old API with callbacks is wrapped only once
export const readOrderFile = (orderFile: File) => (
  new Promise<string>((resolve, reject) => {
    const fileReader = new FileReader();

    fileReader.addEventListener("load", () => resolve(String(fileReader.result)));
    fileReader.addEventListener("error", () => reject(fileReader.error));
    fileReader.readAsText(orderFile);
  })
);

// ----------------------------------------------------------------------------
// File: orders/OrdersSynchronizer.ts
// ----------------------------------------------------------------------------

// Use public class fields syntax: no constructor and no bind()
export class OrdersSynchronizer {
  orders: Order[] = [];

  // New variables should contain null
  timerId: ReturnType<typeof setInterval> | null = null;

  start = () => {
    if (!IS_SYNC_ENABLED || this.timerId !== null) return;

    this.timerId = setInterval(this.handleTick, SYNC_INTERVAL);
  };

  stop = () => {
    if (this.timerId === null) return;

    clearInterval(this.timerId);
    this.timerId = null;
  };

  // Event handler should not return a promise. Handle all promises
  handleTick = () => {
    this.synchronize().catch(appLogger.error);
  };

  synchronize = async () => {
    this.orders = await fetchOrders();
  };
}

// TODO(alanSmithee): [JIRA-1111] Stop the synchronization when the user is offline
