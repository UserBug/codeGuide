## React Component testing - Use at least "data-testid"

"data-testid" is the minimum requirement for finding elements in tests.  
If an element has a clear role, label or text, it is even better to find it in the same way as the user does.  
CSS classes and the structure of the markup should not be used for search.

| Priority  | How to find an element                     | When to use                                                  |
|-----------|--------------------------------------------|--------------------------------------------------------------|
| Better    | `getByRole`, `getByLabelText`, `getByText` | The element has a clear and stable role, label or text       |
| Minimum   | `getByTestId`                              | All other cases: no clear role, or the text changes often    |
| Forbidden | CSS classes, tags, nesting                 | Never                                                        |

Finding elements by the "data-testid" attribute allows you to remove the dependence on nesting.  
In addition, this attribute can be easily removed from the product build using a Babel plugin.

Unfortunately, we cannot remove the dependency on CSS classes.  
Often, the presence of a certain class is an important indicator in the behavior of a component.  
However, do not use them to find the element: first find it by "data-testid", and then check its class.

### Why is "data-testid" the minimum, not ARIA roles?

Search by role (for example `getByRole('button')`) additionally checks that the component  
is accessible for people with disabilities. Testing Library recommends trying it first, and it is a good long-term goal.  
But it is not always possible, and "data-testid" is a reliable start for each component:

* It does not change together with the text and tags, which often happens in a new product.
* It allows you to test business logic before accessibility is fully implemented.
* It works for complex components that do not have a standard role.

[kentcdodds - data-testid query](https://kentcdodds.com/blog/making-your-ui-tests-resilient-to-change#whats-with-the-data-testid-query)  
[testing-library - Priority of queries](https://testing-library.com/docs/queries/about/#priority)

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
// Minimum: the icon does not have a role or text for the user
describe('Notification', () => {
  it('shows success', () => {
    render(<Notification type="success" />);

    expect(screen.getByTestId('NotificationIcon')).toHaveClass('success');
  });
});
```

```tsx
// Better: the button is found in the same way as the user finds it
describe('Notification', () => {
  it('calls onClose after a click on the button', async () => {
    const handleClose = jest.fn();
    render(<Notification type="success" onClose={handleClose} />);

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
```

**Automation:** ESLint (partially), see [Rules automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/rulesAutomation.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
