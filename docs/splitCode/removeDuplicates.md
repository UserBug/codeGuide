## Split Code - Remove Duplicates

The presence of duplicates in the code indicates  
that the same operation has been performed several times in the most non-optimal way.
Although copying working pieces of code can greatly speed up the development of concepts and projects,  
it makes maintenance much more difficult later on.

* Changes in a repetitive operation have to be made in many files, it is easy to make a mistake.
* It is often difficult to find a specific error location among dozens of copies of an operation.

It is recommended to immediately move repeating blocks into separate functions.  
And strive to reduce the metric indicating the number of duplicates.

### Duplicate of knowledge is more important than duplicate of lines

* The same business rule in two places is a duplicate, even if the code looks different.
* Two functions with the same code are not duplicates, if they describe different business rules  
  that only look the same today.

Ask yourself: if this one fact changes, will I have to update more than one place?

Related: [Code Guide - Software engineering principles - Don't Repeat Yourself](https://github.com/UserBug/codeGuide/tree/v3/docs/principles/softwareEngineeringPrinciples.md#dont-repeat-yourself)

##### ❌ BAD

```typescript
const createClient = ({ firstName, lastName }: PersonName) => {
  const fullName = `${firstName.trim()} ${lastName.trim()}`;
  return { type: 'client', name: fullName.toUpperCase() };
};

const createVendor = ({ firstName, lastName }: PersonName) => {
  const fullName = `${firstName.trim()} ${lastName.trim()}`;
  return { type: 'vendor', name: fullName.toUpperCase() };
};
```

##### ✔ GOOD

```typescript
const formatFullName = ({ firstName, lastName }: PersonName) => (
  `${firstName.trim()} ${lastName.trim()}`.toUpperCase()
);

const createClient = ({ firstName, lastName }: PersonName) => ({
  type: 'client',
  name: formatFullName({ firstName, lastName }),
});

const createVendor = ({ firstName, lastName }: PersonName) => ({
  type: 'vendor',
  name: formatFullName({ firstName, lastName }),
});
```

**Automation:** SonarQube

[SonarQube - Metric - Duplications](https://docs.sonarsource.com/sonarqube-server/user-guide/code-metrics/metrics-definition#duplication)

---

[Back to Code Guide - Split Code](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
