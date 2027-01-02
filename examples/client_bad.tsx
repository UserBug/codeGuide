// Client (React) code which breaks the Code Guide. The correct version: clientGood.tsx
//
// Do not copy code from this file. It is broken on purpose.
// [ESLint] - the problem is found by eslint.config.mjs
// [Review] - the problem can be found only during code review
//
// [ESLint] Self-described file names: the name of the file is in snake_case
// [Review] Store hooks in separate files: hooks and components are in one file

import { createContext, useContext, useEffect, useRef, useState } from "react";
// [ESLint] Separate exports: circular import, common_bad.ts also imports this file
import { getCountries, saveOrders } from "./common_bad";
// The packages below are not installed, so ESLint also reports that these imports cannot be resolved
// [ESLint] Avoid barrel files: the import loads the whole library
import { Button } from "@mui/material";
// [ESLint] Avoid Redux "connect"
import { connect } from "react-redux";
// [ESLint] Technology stack: Enzyme is not supported
import { shallow } from "enzyme";
// [Review] Load large components only when they are needed: the chart is a part of the main bundle
// [Review] Preload pages without blocking: the page is a part of the main bundle
import LargeChart from "./LargeChart";
import SettingsPage from "./SettingsPage";

export const PAGE_TITLE = "Orders";

// [ESLint] Do not use context
const ThemeContext = createContext("light");

// [ESLint] Colors should be specified without opacity
// [Review] Use CSS variables. Variables from generic to specific: the color is written directly in the code
const SHADOW_COLOR = "rgba(0, 0, 0, 0.5)";

// [Review] Save only plain serializable objects in Redux: Date, Map, and a function
// [Review] Use Redux only for common data: only one input uses "searchText"
export const initialReduxState = {
  createdAt: new Date(),
  orders: new Map(),
  onSave: () => saveOrders([]),
  searchText: "",
};

// [Review] Use onChange/value contract: should be "value" and "onChange"
type CountInputProps = {
  count: number;
  onCountUpdated: (count: string) => void;
};

// [ESLint] Destructure props on one level: "props" is not destructured
// [ESLint] Root element of each component should have "data-testid"
export const CountInput = (props: CountInputProps) => (
  // [ESLint] Reduce function re-creation: the function is created on each render
  <input value={props.count} onChange={(event) => props.onCountUpdated(event.target.value)} />
);

// [ESLint] Components must have typed props: "any" and "propTypes"
// [Review] Keep Web and Native interfaces identical: Web uses "order", Native uses "orderItem"
export const OrderCardNative = ({ orderItem }: any) => <div data-testid="OrderCardNative">{orderItem.id}</div>;

OrderCardNative.propTypes = {};

// [ESLint] Avoid nested destructuring
export const OrderCard = ({ order: { id, price } }: any) => (
  // [ESLint] Do not use inline styles
  // [ESLint] Reduce function re-creation: the object is created on each render
  <div style={{ boxShadow: SHADOW_COLOR }}>
    {id}
    {price}
  </div>
);

// [Review] Memoize large components: the table is slow, but it renders again after each change of the parent
export const CountriesTable = ({ codes }: any) => (
  <table data-testid="CountriesTable">
    <tbody>
      {getCountries().filter(({ code }) => codes.includes(code)).map(({ code, name }) => (
        <tr key={code}><td>{name}</td></tr>
      ))}
    </tbody>
  </table>
);

// [Review] Sustain single responsibility: the component loads, changes, and shows all data of the page
const OrdersPage = ({ userId, isRtl }: any) => {
  // [ESLint] Naming template for useState, useRef, useContext
  const [count, updateCount] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const theme = useContext(ThemeContext);
  const [stateOrders, setStateOrders] = useState<any[]>([]);
  const [stateIsMenuOpen, setStateIsMenuOpen] = useState(false);
  const [stateMouseX, setStateMouseX] = useState(0);

  // [ESLint] Basics of React Hooks: "userId" is not in the list of dependencies
  useEffect(() => {
    fetch(`/Get_Orders/${userId}`)
      .then((response) => response.json())
      .then(setStateOrders)
      .catch(() => null);
  }, []);

  // [ESLint] Basics of React Hooks: the hook is called inside a condition
  if (isRtl) {
    useEffect(() => {
      document.title = PAGE_TITLE;
    }, []);
  }

  // [Review] Use useRef for transient values: each movement of the mouse renders the whole page
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => setStateMouseX(event.clientX);
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // [ESLint] Use functional setState updates
  const handleAddClick = () => {
    setStateOrders([...stateOrders, { id: stateOrders.length }]);
  };

  const handleSaveClick = async () => {
    await saveOrders(stateOrders);
  };

  // [Review] Use Suspense to prevent UI blocking: the whole page waits for orders
  // [ESLint] Use only English in code: the text is not from the translation function
  if (stateOrders.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    // [Review] Use global classes .RTL and .LTR: the direction is a condition in the markup
    // [Review] Variables, functions, CSS classes: the class should be "ordersPage"
    <div className={isRtl ? "Orders_Page_RTL" : "Orders_Page"}>
      {/* [Review] Avoid useless nesting: two elements without a purpose */}
      <div>
        <div>
          <h1>Orders</h1>
        </div>
      </div>
      <input ref={input} />
      {/* [ESLint] Event handler should not return a promise */}
      <button type="button" onClick={handleSaveClick}>Save</button>
      <Button onClick={handleAddClick}>Add</Button>
      <CountInput count={count} onCountUpdated={(nextCount) => updateCount(Number(nextCount))} />
      {/* [ESLint] Reduce function re-creation: the array is created on each render */}
      <CountriesTable codes={["DE", "AT"]} />
      <button type="button" onClick={() => setStateIsMenuOpen(!stateIsMenuOpen)}>{theme}</button>
      {/* [Review] Optimize visibility and rendering: a large menu is created again after each click */}
      {stateIsMenuOpen ? <SettingsPage /> : null}
      <LargeChart position={stateMouseX} />
      {/* [Review] Optimize visibility and rendering: all elements of a long list are drawn at once */}
      {stateOrders.map((order) => <OrderCard key={order.id} order={order} />)}
    </div>
  );
};

export const renderForTest = () => shallow(<OrdersPage />);

// [ESLint] Self-described file names: the default export has a different name than the file
export default OrdersPage;

// [ESLint] Avoid Redux "connect": use the hooks "useSelector" and "useDispatch" instead
export const ConnectedOrderCard = connect()(OrderCard);
