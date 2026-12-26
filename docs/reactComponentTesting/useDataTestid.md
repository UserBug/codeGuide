## React Component testing - Use "data-testid"

Finding elements by "data-testid" attribute allows you to remove the dependence on nesting.  
In addition, this attribute can be easily removed from the product build using a Babel plugin.

Unfortunately, we cannot remove the dependency on css Classes.  
Often the presence of a certain class is an important indicator in the behavior of a component.  
However, do not use them to find the element: first find it by "data-testid", and then check its class.

### Why not ARIA roles?

Search by role (for example `getByRole('button')`) additionally checks that the component  
is accessible for people with disabilities, and it is a good long-term goal.  
But "data-testid" is a better choice for the start:

* It does not change together with the text and tags, which often happens in a new product.
* It allows you to test business logic before accessibility is fully implemented.
* It works for complex components which do not have a standard role.

[kentcdodds - data-testid query](https://kentcdodds.com/blog/making-your-ui-tests-resilient-to-change#whats-with-the-data-testid-query)

Related: [Code Guide - React Component testing - Root element of each component should have "data-testid"](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/rootElementOfEachComponentShouldHaveDataTestid.md)

##### ❌ BAD

```tsx
describe('Notification', () => {
  it('shows success', () => {
    const { container } = render(<Notification type="success" />);
    const icon = container.querySelector('.notification > div > .icon');

    expect(icon).toHaveClass('success');
  });
});
```

##### ✔ GOOD

```tsx
describe('Notification', () => {
  it('shows success', () => {
    render(<Notification type="success" />);

    expect(screen.getByTestId('NotificationIcon')).toHaveClass('success');
  });
});
```

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/rulesAutomation.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
