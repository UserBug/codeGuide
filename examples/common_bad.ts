// Common TypeScript code which breaks the Code Guide. The correct version: commonGood.ts
//
// Do not copy code from this file. It is broken on purpose.
// [ESLint] - the problem is found by eslint.config.mjs
// [Review] - the problem can be found only during code review
//
// [ESLint] Self-described file names: the name of the file is in snake_case
// [Review] Separate entities by files: orders, users, countries, and settings are in one file

// [ESLint] Support only case-sensitive paths: the real name of the file is "commonGood"
import { fetchOrders } from "./commongood";
// [ESLint] Separate exports: circular import, client_bad.tsx also imports this file
import { PAGE_TITLE } from "./client_bad";
// [Review] Discuss and describe each new npm package: nobody approved this package
// [ESLint] The package is also not installed, so the import cannot be resolved
import moment from "moment";

// [ESLint] Avoid barrel files
export * from "./client_bad";

// [ESLint] Prefer type and interface over enum
export enum OrderStatus {
  Created = "created",
  Paid = "paid",
}

// [ESLint] TypeScript classes and types: the name must be in PascalCase
export interface order_type {
  id: string;
  status: OrderStatus;
  // [ESLint] Variables, functions, CSS classes: the name must be in camelCase
  Order_Price: number;
  // [ESLint] Should be a real type instead of "any"
  products: any;
}

// [ESLint] Global constants
const apiUrl = "https://api.example.com";
const max_retries = 5;

// [ESLint] Separate exports: "let" can be changed from any place
export let currentUser: any = null;

// [ESLint] New variables should contain null
let lastOrder: any;
let lastError: any = undefined;

// [ESLint] TODO template: no author and no ticket
// TODO fix this later

// [ESLint] Remove commented-out code

// const oldTotal = calculateOldTotal(order);
// sendOldTotal(oldTotal);

// [ESLint] Respect all ESLint rules: the comment disables all rules
// eslint-disable-next-line
const legacyConfig: any = {};

// [ESLint] Respect all ESLint rules: no explanation why the rule is disabled
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const legacyResponse: any = {};

// [ESLint] Respect all ESLint rules: the comment is not needed, the next line does not have this problem
// eslint-disable-next-line no-console -- Logs are necessary here
const legacyOrders = [legacyConfig, legacyResponse];

// [ESLint] Use semicolons
export const retryDelay = max_retries * 1000

// [ESLint] Use descriptive names: "data" and "newOrder". Minimum length of names: "p"
export const mergeOrder = (data: any) => {
  const p = data.price;
  const newOrder = { ...data, price: p };
  return newOrder;
};

// [ESLint] Variables with a boolean value should start with "is", "has", "should", "can"
// [Review] Self-documenting code: the comment explains "what", because names do not explain it
export const process = (order: any) => {
  // check that order is paid and price is more than 100
  const flag: boolean = order.status === "paid" && order.price > 100;
  return flag;
};

// [ESLint] Verb in function name: should be "checkIsOrderPaid"
export const isOrderPaid = (order: any) => order.status === "paid";

// [ESLint] Use arrow functions
// [ESLint] Use named arguments, not more than 3 arguments in a function
// [Review] JSDoc for static typing: types are described in a comment instead of TypeScript
/**
 * @param {number} price
 * @param {number} count
 * @param {number} taxRate
 * @param {number} discount
 */
export function calculateTotal(price: any, count: any, taxRate: any, discount: any) {
  return price * count * (1 + taxRate) - discount;
}

// [ESLint] Avoid nested destructuring
export const getCity = ({ customer: { address } }: any) => address.city;

// [ESLint] Use only English in code
export const getErrorText = () => "Замовлення не знайдено";

// [ESLint] Reduce heavy nesting: 5 levels of nesting, high complexity
// [Review] Return early: conditions wrap the whole function instead of a check at the beginning
export const getDeliveryPrice = (order: any) => {
  if (order) {
    if (order.address) {
      for (const product of order.products) {
        if (product.weight > 10) {
          if (order.address.country === "DE" || order.address.country === "AT" || order.address.country === "CH") {
            return 10;
          } else if (order.address.country === "US" && product.weight > 20) {
            return 50;
          } else if (order.address.country === "CA" || order.address.country === "MX") {
            return 40;
          }
          return 30;
        } else if (product.isFragile && product.price > 100) {
          return 25;
        } else if (product.isLiquid || product.isFrozen) {
          return 20;
        }
      }
      return 5;
    }
  }
  return 0;
};

// [ESLint] Move out nested callbacks: 3 levels of callbacks
export const getProductTags = (orders: any[]) => orders.map((order) => (
  order.products.map((product: any) => (
    product.tags.map((tag: any) => `${order.id}-${product.id}-${tag}`)
  ))
));

// [ESLint] Move out nested callbacks: "formatPrice" does not use variables of the parent function
export const getPriceText = (order: any) => {
  const formatPrice = (price: number) => `${price} EUR`;
  return formatPrice(order.price);
};

// [ESLint] Remove duplicates: the same function is written two times
export const calculateOrderTax = (order: any) => {
  const price = order.price * order.count;
  const tax = price * 0.2;
  return Math.round(tax * 100) / 100;
};

export const calculateInvoiceTax = (order: any) => {
  const price = order.price * order.count;
  const tax = price * 0.2;
  return Math.round(tax * 100) / 100;
};

// [Review] Prefer Promise: the result is returned with a callback
export const readTaxRate = (onComplete: any) => {
  setTimeout(() => onComplete(0.2), 100);
};

// [Review] Sustain single responsibility: the function validates, saves, sends, and logs
// [Review] Use one "third-party API" per file: storage, network, and dates are used in the business logic
// [Review] URL: the path should be "/save-order"
export const validateAndSaveAndSendOrder = async (order: any) => {
  // [ESLint] No errors, warnings, or logs in the console
  console.log("Order", order);
  if (!order.id) {
    throw new Error("No id");
  }
  localStorage.setItem("order", JSON.stringify(order));
  await fetch(`${apiUrl}/Save_Order`, { method: "POST", body: JSON.stringify(order) });
  lastOrder = order;
  currentUser = order.customer;
  return moment().format();
};

// [ESLint] Avoid await in loop
export const saveOrders = async (orders: any[]) => {
  for (const order of orders) {
    await validateAndSaveAndSendOrder(order);
  }
};

// [Review] Prevent waterfall chains: the second request waits for the first one without a reason
// [Review] Use await only when data is needed: the result is not used if "isShort" is true
export const loadOrderDetails = async (orderId: string, isShort: boolean) => {
  const orderResponse = await fetch(`${apiUrl}/orders/${orderId}`);
  const customerResponse = await fetch(`${apiUrl}/customers/${orderId}`);
  if (isShort) {
    return { orderResponse };
  }
  return { orderResponse, customerResponse };
};

// [ESLint] Handle all promises: nobody handles the error
export const refreshOrders = () => {
  fetchOrders();
};

// [ESLint] Event handler should not return a promise
export const startSync = () => {
  globalThis.addEventListener("online", async () => {
    await saveOrders(legacyOrders);
  });
};

// [ESLint] TypeScript classes and types: the name must be in PascalCase
class orderStorage {
  orders: any[];

  // [ESLint] Use public class fields syntax
  constructor() {
    this.orders = [];
    this.addOrder = this.addOrder.bind(this);
  }

  addOrder(order: any) {
    this.orders.push(order);
  }
}

// [ESLint] TypeScript classes and types: "new" with a lowercase name
export const storage = new orderStorage();

// [ESLint] Slice long functions: more than 100 lines
// [ESLint] Shorten files: because of this list, the file has more than 400 lines
export const getCountries = () => [
  {
    code: "AT",
    name: "Austria",
    currency: "EUR",
    phonePrefix: "+43",
  },
  {
    code: "BE",
    name: "Belgium",
    currency: "EUR",
    phonePrefix: "+32",
  },
  {
    code: "BG",
    name: "Bulgaria",
    currency: "EUR",
    phonePrefix: "+359",
  },
  {
    code: "HR",
    name: "Croatia",
    currency: "EUR",
    phonePrefix: "+385",
  },
  {
    code: "CY",
    name: "Cyprus",
    currency: "EUR",
    phonePrefix: "+357",
  },
  {
    code: "CZ",
    name: "Czechia",
    currency: "CZK",
    phonePrefix: "+420",
  },
  {
    code: "DK",
    name: "Denmark",
    currency: "DKK",
    phonePrefix: "+45",
  },
  {
    code: "EE",
    name: "Estonia",
    currency: "EUR",
    phonePrefix: "+372",
  },
  {
    code: "FI",
    name: "Finland",
    currency: "EUR",
    phonePrefix: "+358",
  },
  {
    code: "FR",
    name: "France",
    currency: "EUR",
    phonePrefix: "+33",
  },
  {
    code: "DE",
    name: "Germany",
    currency: "EUR",
    phonePrefix: "+49",
  },
  {
    code: "GR",
    name: "Greece",
    currency: "EUR",
    phonePrefix: "+30",
  },
  {
    code: "HU",
    name: "Hungary",
    currency: "HUF",
    phonePrefix: "+36",
  },
  {
    code: "IS",
    name: "Iceland",
    currency: "ISK",
    phonePrefix: "+354",
  },
  {
    code: "IE",
    name: "Ireland",
    currency: "EUR",
    phonePrefix: "+353",
  },
  {
    code: "IT",
    name: "Italy",
    currency: "EUR",
    phonePrefix: "+39",
  },
  {
    code: "LV",
    name: "Latvia",
    currency: "EUR",
    phonePrefix: "+371",
  },
  {
    code: "LT",
    name: "Lithuania",
    currency: "EUR",
    phonePrefix: "+370",
  },
  {
    code: "LU",
    name: "Luxembourg",
    currency: "EUR",
    phonePrefix: "+352",
  },
  {
    code: "MT",
    name: "Malta",
    currency: "EUR",
    phonePrefix: "+356",
  },
  {
    code: "NL",
    name: "Netherlands",
    currency: "EUR",
    phonePrefix: "+31",
  },
  {
    code: "NO",
    name: "Norway",
    currency: "NOK",
    phonePrefix: "+47",
  },
  {
    code: "PL",
    name: "Poland",
    currency: "PLN",
    phonePrefix: "+48",
  },
  {
    code: "PT",
    name: "Portugal",
    currency: "EUR",
    phonePrefix: "+351",
  },
  {
    code: "RO",
    name: "Romania",
    currency: "RON",
    phonePrefix: "+40",
  },
  {
    code: "SK",
    name: "Slovakia",
    currency: "EUR",
    phonePrefix: "+421",
  },
  {
    code: "SI",
    name: "Slovenia",
    currency: "EUR",
    phonePrefix: "+386",
  },
  {
    code: "ES",
    name: "Spain",
    currency: "EUR",
    phonePrefix: "+34",
  },
  {
    code: "SE",
    name: "Sweden",
    currency: "SEK",
    phonePrefix: "+46",
  },
  {
    code: "CH",
    name: "Switzerland",
    currency: "CHF",
    phonePrefix: "+41",
  },
  {
    code: "UA",
    name: "Ukraine",
    currency: "UAH",
    phonePrefix: "+380",
  },
  {
    code: "JP",
    name: "Japan",
    currency: "JPY",
    phonePrefix: "+81",
  },
  {
    code: "IN",
    name: "India",
    currency: "INR",
    phonePrefix: "+91",
  },
  {
    code: "AU",
    name: "Australia",
    currency: "AUD",
    phonePrefix: "+61",
  },
  {
    code: "BR",
    name: "Brazil",
    currency: "BRL",
    phonePrefix: "+55",
  },
  {
    code: "MX",
    name: "Mexico",
    currency: "MXN",
    phonePrefix: "+52",
  },
  {
    code: "TR",
    name: "Turkey",
    currency: "TRY",
    phonePrefix: "+90",
  },
  {
    code: "EG",
    name: "Egypt",
    currency: "EGP",
    phonePrefix: "+20",
  },
  {
    code: "KE",
    name: "Kenya",
    currency: "KES",
    phonePrefix: "+254",
  },
  {
    code: "CL",
    name: "Chile",
    currency: "CLP",
    phonePrefix: "+56",
  },
  {
    code: "AR",
    name: "Argentina",
    currency: "ARS",
    phonePrefix: "+54",
  },
  {
    code: "CO",
    name: "Colombia",
    currency: "COP",
    phonePrefix: "+57",
  },
  {
    code: "PE",
    name: "Peru",
    currency: "PEN",
    phonePrefix: "+51",
  },
  {
    code: "ZA",
    name: "South Africa",
    currency: "ZAR",
    phonePrefix: "+27",
  },
  {
    code: "MA",
    name: "Morocco",
    currency: "MAD",
    phonePrefix: "+212",
  },
  {
    code: "NG",
    name: "Nigeria",
    currency: "NGN",
    phonePrefix: "+234",
  },
  {
    code: "KR",
    name: "South Korea",
    currency: "KRW",
    phonePrefix: "+82",
  },
  {
    code: "TH",
    name: "Thailand",
    currency: "THB",
    phonePrefix: "+66",
  },
  {
    code: "VN",
    name: "Vietnam",
    currency: "VND",
    phonePrefix: "+84",
  },
  {
    code: "PH",
    name: "Philippines",
    currency: "PHP",
    phonePrefix: "+63",
  },
  {
    code: "ID",
    name: "Indonesia",
    currency: "IDR",
    phonePrefix: "+62",
  },
  {
    code: "MY",
    name: "Malaysia",
    currency: "MYR",
    phonePrefix: "+60",
  },
  {
    code: "SG",
    name: "Singapore",
    currency: "SGD",
    phonePrefix: "+65",
  },
  {
    code: "NZ",
    name: "New Zealand",
    currency: "NZD",
    phonePrefix: "+64",
  },
];

// [ESLint] Separate exports: the default export does not have a name
export default {
  lastError,
  lastOrder,
  title: PAGE_TITLE,
};
