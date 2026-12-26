// Client (React) code which follows the Code Guide. The opposite version: client_bad.tsx
//
// ESLint must not find any problems in this file.
// Each "File:" section is a separate file in a real project (Separate entities by files).
// They are placed together only to keep the example short.
import {
  type ChangeEvent,
  memo,
  Suspense,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  appLogger,
  calculateOrderTotal,
  fetchOrders,
  getOrderStatusText,
  type Order,
  type Product,
  translate,
} from "./commonGood";

// ----------------------------------------------------------------------------
// File: orders/useOrders.ts
// ----------------------------------------------------------------------------

type ChangeProductArguments = {
  orderId: string;
  product: Product;
};

type ReplaceProductArguments = {
  products: Product[];
  changedProduct: Product;
};

// Use named arguments
const replaceProduct = ({ products, changedProduct }: ReplaceProductArguments) => (
  products.map((product) => (product.id === changedProduct.id ? changedProduct : product))
);

// Store hooks in separated files: the component does not know how orders are loaded and changed
const useOrders = () => {
  // Naming template for useState. New variables should contain null
  const [stateOrders, setStateOrders] = useState<Order[] | null>(null);

  const refreshOrders = useCallback(() => {
    fetchOrders().then(setStateOrders).catch(appLogger.error);
  }, []);

  const changeProduct = useCallback(({ orderId, product }: ChangeProductArguments) => {
    const updateOrder = (order: Order) => (
      order.id === orderId
        ? { ...order, products: replaceProduct({ products: order.products, changedProduct: product }) }
        : order
    );

    // Use functional setState updates
    setStateOrders((prevOrders) => prevOrders?.map(updateOrder) ?? null);
  }, []);

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  return { orders: stateOrders, refreshOrders, changeProduct };
};

// ----------------------------------------------------------------------------
// File: orders/useScrollProgress.ts
// ----------------------------------------------------------------------------

// Use useRef for transient values: scrolling does not start a new render
const useScrollProgress = () => {
  const refProgress = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (refProgress.current) {
        refProgress.current.value = window.scrollY / document.body.scrollHeight;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return refProgress;
};

// ----------------------------------------------------------------------------
// File: orders/ProductEditor.tsx
// ----------------------------------------------------------------------------

// Use onChange/value contract: "onChange" returns the same data shape as "value"
type ProductEditorProps = {
  value: Product;
  onChange: (value: Product) => void;
  "data-testid"?: string;
};

// Destructure props on one level. The root element has "data-testid" with the name of the component
const ProductEditor = ({ value, onChange, "data-testid": testId = "ProductEditor" }: ProductEditorProps) => {
  const handleCountChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, count: Number(event.target.value) });
  }, [value, onChange]);

  const handleAddOneClick = useCallback(() => {
    onChange({ ...value, count: value.count + 1 });
  }, [value, onChange]);

  return (
    <div data-testid={testId} className="productEditor">
      <label className="productEditorLabel">
        {value.name}
        <input
          aria-label={translate("productCount")}
          className="productEditorCount"
          data-testid="ProductEditorCount"
          onChange={handleCountChange}
          type="number"
          value={value.count}
        />
      </label>
      <button data-testid="ProductEditorAddOneButton" onClick={handleAddOneClick} type="button">
        {translate("productAddOne")}
      </button>
    </div>
  );
};

// ----------------------------------------------------------------------------
// File: orders/OrderCard.tsx
// ----------------------------------------------------------------------------

// Keep Web and Native interfaces identical: the Native version of OrderCard uses the same type
type OrderCardProps = {
  order: Order;
  onProductChange: (changedProduct: ChangeProductArguments) => void;
  "data-testid"?: string;
};

// Memorize large components: an item of a long list often receives the same props
const OrderCard = memo(({ order, onProductChange, "data-testid": testId = "OrderCard" }: OrderCardProps) => {
  const orderTotal = useMemo(() => calculateOrderTotal({ products: order.products }), [order.products]);

  const handleProductChange = useCallback((product: Product) => {
    onProductChange({ orderId: order.id, product });
  }, [order.id, onProductChange]);

  return (
    // The "orderCard" class contains "content-visibility: auto" (Optimize visibility and rendering)
    <li data-testid={testId} className="orderCard">
      <strong data-testid="OrderCardStatus">{getOrderStatusText(order.status)}</strong>
      <span data-testid="OrderCardTotal">{orderTotal}</span>
      {order.products.map((product) => (
        <ProductEditor key={product.id} onChange={handleProductChange} value={product} />
      ))}
    </li>
  );
});

OrderCard.displayName = "OrderCard";

// ----------------------------------------------------------------------------
// File: orders/CustomerGreeting.tsx
// ----------------------------------------------------------------------------

type CustomerGreetingProps = {
  greetingPromise: Promise<string>;
  "data-testid"?: string;
};

const CustomerGreeting = ({ greetingPromise, "data-testid": testId = "CustomerGreeting" }: CustomerGreetingProps) => {
  const greeting = use(greetingPromise);

  return <p data-testid={testId}>{greeting}</p>;
};

// ----------------------------------------------------------------------------
// File: orders/OrdersPage.tsx
// ----------------------------------------------------------------------------

type OrdersPageProps = {
  greetingPromise: Promise<string>;
  "data-testid"?: string;
};

// Do not use context: all data comes from props and hooks, so it is visible and typed
export const OrdersPage = ({ greetingPromise, "data-testid": testId = "OrdersPage" }: OrdersPageProps) => {
  const { orders, refreshOrders, changeProduct } = useOrders();
  const refProgress = useScrollProgress();
  const isLoading = orders === null;
  const isEmpty = orders?.length === 0;

  return (
    <main data-testid={testId} className="ordersPage">
      <progress ref={refProgress} className="ordersPageProgress" max={1} />
      <h1>{translate("ordersTitle")}</h1>
      {/* Use Suspense to prevent UI blocking: only the greeting waits for its data */}
      <Suspense fallback={translate("ordersLoading")}>
        <CustomerGreeting greetingPromise={greetingPromise} />
      </Suspense>
      {/* Reduce functions re-creation: "refreshOrders" is the same function on each render */}
      <button data-testid="OrdersPageRefreshButton" onClick={refreshOrders} type="button">
        {translate("ordersRefresh")}
      </button>
      <p data-testid="OrdersPageLoading" hidden={!isLoading}>{translate("ordersLoading")}</p>
      <p data-testid="OrdersPageEmpty" hidden={!isEmpty}>{translate("ordersEmpty")}</p>
      <ul className="ordersPageList">
        {orders?.map((order) => (
          <OrderCard key={order.id} onProductChange={changeProduct} order={order} />
        ))}
      </ul>
    </main>
  );
};
