## React - Store hooks in separated files

All Hooks should be implemented as independent functions and files.  
What benefits from it:

* The size of the component has been reduced, which increases its readability.
* Component logic is divided into clear blocks with human-readable names.
* All dependencies of each logic block are clearly distinguished,  
  hidden closures become explicit arguments.
* With the increase in business logic, each hook can be independently scaled.
* Initially declares the hook as a block of logic that can be reused.
* Such an implementation is a declarative programming approach that  
  helps to separate actions from their implementation practices.

Related: [Code Guide - Split Code - Sustain Single Responsibility](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md)

##### ❌ BAD

```tsx
const UserProfile = ({ userId }: UserProfileProps) => {
  const [stateUser, setStateUser] = useState<User | null>(null);
  const [stateIsLoading, setStateIsLoading] = useState(true);

  useEffect(() => {
    fetchUser({ userId })
      .then(setStateUser)
      .catch(appLogger.error)
      .finally(() => setStateIsLoading(false));
  }, [userId]);

  return <div data-testid="UserProfile">{stateIsLoading ? 'Loading...' : stateUser?.name}</div>;
};
```

##### ✔ GOOD

```tsx
// useUserProfile.ts
const useUserProfile = ({ userId }: { userId: string }) => {
  const [stateUser, setStateUser] = useState<User | null>(null);
  const [stateIsLoading, setStateIsLoading] = useState(true);

  useEffect(() => {
    fetchUser({ userId })
      .then(setStateUser)
      .catch(appLogger.error)
      .finally(() => setStateIsLoading(false));
  }, [userId]);

  return { stateUser, stateIsLoading };
};

export default useUserProfile;
```

```tsx
// UserProfile.tsx
import useUserProfile from './useUserProfile';

const UserProfile = ({ userId }: UserProfileProps) => {
  const { stateUser, stateIsLoading } = useUserProfile({ userId });

  return <div data-testid="UserProfile">{stateIsLoading ? translate('LOADING') : stateUser?.name}</div>;
};

export default UserProfile;
```

**Automation:** code review and instructions for code agents (`AGENTS.md`)

---

[Back to Code Guide - React](https://github.com/UserBug/codeGuide/tree/v3/docs/react)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 Stanislav Kochenkov
