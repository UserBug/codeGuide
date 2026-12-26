## React Component testing - Test as “black box”

Components should be tested using the “Black Box” method.  
This means that a test uses only the public interface of the component and does not know how it works inside.

* **Input**, what the test can change: Props, Children, User events (clicks, typing), Context in extreme cases.
* **Output**, what the test can check: elements with "data-testid", text, CSS class names,  
  calls of handlers from Props (onClick, onChange...)

__We should not:__

* Check or change internal state of the component.
* Call internal methods of the component.
* Search for elements by the structure of the markup.

If in the future the internal implementation of the component changes  
(for example, `useState` is replaced with `useReducer`),  
but it will still correspond to the interface used in the  
application - the tests will be executed successfully.

[Testing implementation details is a recipe for disaster](https://kentcdodds.com/blog/testing-implementation-details)  
[Testing React components the right way](https://www.valentinog.com/blog/testing-react/#testing-react-components-testing-react-components-the-right-way)  
[testing-library - Guiding Principles](https://testing-library.com/docs/guiding-principles)

Related: [Code Guide - Software engineering principles - Black Box Testing](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#black-box-testing)

##### ❌ BAD

```tsx
describe('Accordion', () => {
  it('opens after change of the state', () => {
    const accordion = shallow(<Accordion title="Details" />);

    accordion.instance().toggleOpen();

    expect(accordion.state('isOpen')).toBe(true);
  });
});
```

##### ✔ GOOD

```tsx
describe('Accordion', () => {
  it('opens after click on the header', async () => {
    render(<Accordion title="Details">Hidden content</Accordion>);
    expect(screen.queryByText('Hidden content')).not.toBeInTheDocument();

    await userEvent.click(screen.getByTestId('AccordionHeader'));

    expect(screen.getByText('Hidden content')).toBeVisible();
  });
});
```

**Automation:** ESLint (partially)

```javascript
"testing-library/no-container": "error",
```

[eslint-plugin-testing-library - no-container](https://github.com/testing-library/eslint-plugin-testing-library/blob/main/docs/rules/no-container.md)

---

[Back to Code Guide - React Component testing](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
