## React - Components must have typed props

This basic rule helps to identify and avoid many errors.  
Types show which props the component needs, which of them are required and what values they can have.

* Describe props with a TypeScript `type` or `interface`.
* Give it the name of the component with the ending `Props`.
* Set default values in the arguments of the component.

**PropTypes** (checks of props while the application is running) are not recommended anymore.  
Since React 19, `propTypes` are ignored without any message,  
and `defaultProps` are not supported in functional components.  
Use PropTypes only in JavaScript projects with an older version of React.

[react.dev - React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#removed-deprecated-react-apis)

Related:  
[Code Guide - TypeScript - Prefer type and interface over enum](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferTypeAndInterfaceOverEnum.md)  
[Code Guide - React - Destructure props on one level](https://github.com/UserBug/codeGuide/tree/v3/docs/react/destructurePropsOnOneLevel.md)

##### ❌ BAD

```tsx
const BudgetOverview = (props: any) => (
  <div>{props.spent} / {props.budgeted}</div>
);

BudgetOverview.defaultProps = { spent: 0 };
```

##### ✔ GOOD

```tsx
type BudgetProps = {
  budgeted: number;
  spent?: number;
};

// Types can be reused and combined
type DepartmentOverviewProps = BudgetProps & {
  departmentName: string;
};

const DepartmentOverview = ({ departmentName, budgeted, spent = 0 }: DepartmentOverviewProps) => (
  <div data-testid="DepartmentOverview">{departmentName}: {spent} / {budgeted}</div>
);
```

**Automation:** ESLint (partially), TypeScript (`"strict": true`)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
