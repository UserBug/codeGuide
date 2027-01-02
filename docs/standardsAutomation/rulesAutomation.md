## Standards automation - Rules automation

How each rule of the guide can be checked automatically.  
Installation of the ESLint configuration: [How to use configurations from this guide](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation/howToUseConfigurations.md)

* **In ESLint** - the rule is checked by [eslint.config.mjs](https://github.com/UserBug/codeGuide/tree/v3/eslint.config.mjs).
  * **yes** - ESLint finds typical violations of the rule.
  * **partially** - ESLint checks only a part of the rule, the rest should be checked during code review.
  * **no** - the rule cannot be checked with a simple ESLint rule.
* **In AGENTS.md** - the rule is included in the instructions for code agents: [AGENTS.md](https://github.com/UserBug/codeGuide/tree/v3/docs/AGENTS.md).

The line **Automation** in a rule document uses the same short flags:

* **ESLint** - "yes" in the column "In ESLint".
* **ESLint (partially)** - "partially" in the column "In ESLint".
* **`AGENTS.md`** - ESLint cannot check the rule. It is included in the instructions for code agents.

Total: 89 rules. ESLint checks 29 of them, 22 are checked partially, and 38 are not checked.

### Naming convention

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Use descriptive names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/useDescriptiveNames.md) | partially | `id-denylist`<br>`unicorn/no-keyword-prefix` | yes |
| [Minimum length of names](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/minimalLengthOfNames.md) | yes | `id-length` | yes |
| [Self-documenting code](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/selfDocumentingCode.md) | no | - | yes |
| [Variables, functions, CSS classes](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/variablesFunctionsCssClasses.md) | partially | `@typescript-eslint/naming-convention` | yes |
| [TypeScript Classes and types](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/typeScriptClasses.md) | yes | `@typescript-eslint/naming-convention`<br>`new-cap` | yes |
| [Global constants](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/constants.md) | yes | `@typescript-eslint/naming-convention` | yes |
| [Verb in Function name](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/verbInFunctionName.md) | partially | `no-restricted-syntax`<br>`@typescript-eslint/naming-convention` | yes |
| [URL](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/url.md) | no | - | yes |
| [TODO template](https://github.com/UserBug/codeGuide/tree/v3/docs/namingConvention/todoTemplate.md) | yes | `custom/todo-format` | yes |

### Files

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Screaming Architecture](https://github.com/UserBug/codeGuide/tree/v3/docs/files/screamingArchitecture.md) | no | - | yes |
| [Write README.md for each module](https://github.com/UserBug/codeGuide/tree/v3/docs/files/writeReadmeForEachModule.md) | no | - | yes |
| [Self-described file names](https://github.com/UserBug/codeGuide/tree/v3/docs/files/selfDescribedFileNames.md) | partially | `unicorn/filename-case`<br>`unicorn/no-empty-file`<br>`custom/default-export-matches-filename`<br>`no-restricted-syntax` | yes |
| [Separate entities by files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/separateEntitiesByFiles.md) | partially | `max-lines`<br>`max-lines-per-function` | yes |
| [Separate exports](https://github.com/UserBug/codeGuide/tree/v3/docs/files/separateExports.md) | yes | `import-x/no-mutable-exports`<br>`import-x/no-anonymous-default-export`<br>`import-x/no-cycle` | yes |
| [Avoid barrel files](https://github.com/UserBug/codeGuide/tree/v3/docs/files/avoidBarrelFiles.md) | partially | `no-barrel-files/no-barrel-files`<br>`no-restricted-imports` | yes |
| [Support only case-sensitive paths](https://github.com/UserBug/codeGuide/tree/v3/docs/files/supportOnlyCaseSensitivePath.md) | yes | `import-x/no-unresolved` | yes |

### TypeScript

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Should I use TypeScript?](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/shouldIUseTypeScript.md) | no | - | yes |
| [Prefer type and interface over enum](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferTypeAndInterfaceOverEnum.md) | yes | `no-restricted-syntax` | yes |
| [JSDoc for static typing](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/jsDocForStaticTyping.md) | no | - | yes |
| [Respect all ESLint rules](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/respectAllEslintRules.md) | yes | `@eslint-community/eslint-comments/no-unlimited-disable`<br>`@eslint-community/eslint-comments/require-description` | yes |
| [Use Semicolons](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useSemicolons.md) | yes | `@stylistic/semi` | yes |
| [New variables should contain null](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/newVariablesShouldContainNull.md) | yes | `@typescript-eslint/init-declarations`<br>`no-undefined`<br>`no-undef-init` | yes |
| [Use named arguments](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useDestructuringInFunctionsArguments.md) | partially | `no-restricted-syntax` | yes |
| [Avoid nested destructuring](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/avoidNestedDestruction.md) | yes | `no-restricted-syntax` | yes |
| [Use arrow functions](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useArrowFunctions.md) | yes | `prefer-arrow-functions/prefer-arrow-functions` | yes |
| [Return early](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/returnEarly.md) | no | - | yes |
| [Use public class fields syntax](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/usePublicClassFieldsSyntax.md) | partially | `unicorn/prefer-class-fields`<br>`no-restricted-syntax` | yes |
| [Prefer Promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/preferPromise.md) | no | - | yes |
| [Event handler should not return a promise](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/eventHandlerShouldNotReturnAPromise.md) | yes | `@typescript-eslint/no-misused-promises` | yes |
| [No errors, warnings, or logs in the console](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/noErrorsWarningsLogsInConsole.md) | yes | `no-console` | yes |
| [Use only English in code](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/useOnlyEnglishInCode.md) | partially | `i18next/no-literal-string`<br>`no-restricted-syntax` | yes |
| [Remove commented-out code](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/removeCommentedCode.md) | yes | `sonarjs/no-commented-code` | yes |
| [Discuss and describe each new npm package](https://github.com/UserBug/codeGuide/tree/v3/docs/typeScript/discussAndDescribeEachNewNpmPackage.md) | no | - | yes |

### Async

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Handle all promises](https://github.com/UserBug/codeGuide/tree/v3/docs/async/handleAllPromises.md) | yes | `@typescript-eslint/no-floating-promises` | yes |
| [Avoid await in loop](https://github.com/UserBug/codeGuide/tree/v3/docs/async/avoidAwaitInLoop.md) | yes | `no-await-in-loop` | yes |
| [Prevent waterfall chains](https://github.com/UserBug/codeGuide/tree/v3/docs/async/preventWaterfallChains.md) | no | - | yes |
| [Use await only when data is needed](https://github.com/UserBug/codeGuide/tree/v3/docs/async/useAwaitOnlyWhenDataIsNeeded.md) | no | - | yes |

### Split Code

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Move Out Nested callbacks](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/moveOutNestedCallbacks.md) | yes | `max-nested-callbacks`<br>`unicorn/consistent-function-scoping` | yes |
| [Reduce Heavy nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/reduceHeavyNesting.md) | yes | `max-depth`<br>`complexity`<br>`sonarjs/cognitive-complexity` | yes |
| [Remove Duplicates](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/removeDuplicates.md) | partially | `sonarjs/no-identical-functions` | yes |
| [Shorten Files](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/shortenFiles.md) | yes | `max-lines` | yes |
| [Slice Long Functions](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sliceLongFunctions.md) | yes | `max-lines-per-function` | yes |
| [Sustain Single Responsibility](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/sustainSingleResponsibility.md) | no | - | yes |
| [Use One "third-party API" per file](https://github.com/UserBug/codeGuide/tree/v3/docs/splitCode/useOneThirdPartyApiPerFile.md) | no | - | yes |

### React

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Components must have typed props](https://github.com/UserBug/codeGuide/tree/v3/docs/react/componentsMustHaveTypedProps.md) | partially | `@typescript-eslint/no-explicit-any`<br>`no-restricted-syntax` | yes |
| [Destructure props on one level](https://github.com/UserBug/codeGuide/tree/v3/docs/react/destructurePropsOnOneLevel.md) | yes | `no-restricted-syntax` | yes |
| [Use onChange/value contract](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useOnChangeValueContract.md) | no | - | yes |
| [Keep Web and Native interfaces identical](https://github.com/UserBug/codeGuide/tree/v3/docs/react/keepWebAndNativeInterfacesIdentical.md) | no | - | yes |
| [Use Redux only for common data](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useReduxOnlyForCommonData.md) | no | - | yes |
| [Save only plain serializable objects in Redux](https://github.com/UserBug/codeGuide/tree/v3/docs/react/saveOnlyPlainSerializableObjectsInRedux.md) | no | - | yes |
| [Avoid Redux “connect”](https://github.com/UserBug/codeGuide/tree/v3/docs/react/avoidReduxConnect.md) | partially | `no-restricted-imports` | yes |
| [Do not use context](https://github.com/UserBug/codeGuide/tree/v3/docs/react/doNotUseContext.md) | yes | `no-restricted-syntax` | yes |
| [Basics of React Hooks](https://github.com/UserBug/codeGuide/tree/v3/docs/react/basicsOfReactHooks.md) | yes | `react-hooks/rules-of-hooks`<br>`react-hooks/exhaustive-deps` | yes |
| [Naming template for useState, useRef, useContext](https://github.com/UserBug/codeGuide/tree/v3/docs/react/namingTemplateForUseState.md) | yes | `no-restricted-syntax` | yes |
| [Store hooks in separate files](https://github.com/UserBug/codeGuide/tree/v3/docs/react/storeHooksInSeparatedFiles.md) | no | - | yes |
| [Split Hooks if they reach the limit](https://github.com/UserBug/codeGuide/tree/v3/docs/react/splitHooksIfTheyReachLimit.md) | partially | `max-params`<br>`import-x/max-dependencies`<br>`max-lines-per-function` | yes |
| [Create useful custom hooks](https://github.com/UserBug/codeGuide/tree/v3/docs/react/createUsefulCustomHooks.md) | no | - | no |
| [Use functional setState updates](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useFunctionalSetStateUpdates.md) | yes | `custom/functional-set-state` | yes |
| [Use useRef for transient values](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useRefForTransientValues.md) | no | - | yes |
| [Memoize large components](https://github.com/UserBug/codeGuide/tree/v3/docs/react/memorizeLargeComponents.md) | no | - | yes |
| [Reduce function re-creation](https://github.com/UserBug/codeGuide/tree/v3/docs/react/reduceFunctionsReCreation.md) | partially | `react-perf/jsx-no-new-function-as-prop`<br>`react-perf/jsx-no-new-object-as-prop`<br>`react-perf/jsx-no-new-array-as-prop` | yes |
| [Optimize visibility and rendering](https://github.com/UserBug/codeGuide/tree/v3/docs/react/optimizeVisibilityAndRendering.md) | no | - | yes |
| [Use Suspense to prevent UI blocking](https://github.com/UserBug/codeGuide/tree/v3/docs/react/useSuspenseToPreventUiBlocking.md) | no | - | yes |
| [Load large components only when they are needed](https://github.com/UserBug/codeGuide/tree/v3/docs/react/loadLargeComponentsWhenNeeded.md) | no | - | yes |
| [Preload pages without blocking](https://github.com/UserBug/codeGuide/tree/v3/docs/react/preloadPagesWithoutBlocking.md) | no | - | yes |

### React Component testing

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Technology stack](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/technologyStack.md) | partially | `no-restricted-imports` | yes |
| [Names and extensions](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/namesAndExtensions.md) | partially | `no-restricted-syntax` | yes |
| [Use describe and test](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/useDescribeAndTest.md) | yes | `jest/require-top-level-describe`<br>`jest/consistent-test-it` | yes |
| [Test as a “black box”](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/testAsBlackBox.md) | partially | `testing-library/no-container`<br>`testing-library/no-node-access` | yes |
| [Do not test Snapshots](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/doNotTestSnapshots.md) | yes | `jest/no-restricted-matchers` | yes |
| [Use at least "data-testid"](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/useDataTestid.md) | partially | `testing-library/no-container`<br>`testing-library/no-node-access` | yes |
| [Root element of each component should have "data-testid"](https://github.com/UserBug/codeGuide/tree/v3/docs/reactComponentTesting/rootElementOfEachComponentShouldHaveDataTestid.md) | partially | `no-restricted-syntax` | yes |

### Styles

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Do not use inline styles](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/doNotUseInlineStyles.md) | partially | `no-restricted-syntax` | yes |
| [Prefer classes over child selectors](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/preferClassAgentsChildSelectors.md) | no | - | yes |
| [Avoid useless nesting](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/avoidUselessNesting.md) | no | - | yes |
| [Use global classes .RTL and .LTR](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/useGlobalClassRtlAndLtr.md) | no | - | yes |
| [SCSS Variables and Naming conventions](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/scssVariablesAndNamingConventions.md) | no | - | yes |
| [Use CSS variables](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/useCssVariables.md) | no | - | yes |
| [Variables from Generic to Specific](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/variablesFromGenericToSpecific.md) | no | - | yes |
| [Colors should be specified without opacity](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/colorsShouldBeSpecifiedWithoutOpacity.md) | partially | `no-restricted-syntax` | yes |
| [Stick to the same names in styles and code](https://github.com/UserBug/codeGuide/tree/v3/docs/styles/stickToSameNamesInStylesAndCode.md) | no | - | yes |

### Git

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Feature branch name should start with type and ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/featureBranchNameShouldStartWithTicketId.md) | no | - | yes |
| [Commit message should start with ticket ID](https://github.com/UserBug/codeGuide/tree/v3/docs/git/commitMessageShouldStartWithTicketId.md) | no | - | yes |
| [Recommended workflow for Feature](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForFeature.md) | no | - | partially |
| [Recommended workflow for Integration](https://github.com/UserBug/codeGuide/tree/v3/docs/git/recommendedWorkflowForIntegration.md) | no | - | partially |

### Workflows

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Feature workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/featureWorkflow.md) | no | - | partially |
| [Review workflow](https://github.com/UserBug/codeGuide/tree/v3/docs/workflows/reviewWorkflow.md) | no | - | no |

### Exceptions

| Rule name | In ESLint | ESLint rule name | In AGENTS.md |
|---|---|---|---|
| [Bypass an ESLint rule for a valid reason](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#bypass-an-eslint-rule-for-a-valid-reason) | yes | `@eslint-community/eslint-comments/no-unlimited-disable`<br>`@eslint-community/eslint-comments/require-description` | yes |
| [Handle large blocks of legacy code](https://github.com/UserBug/codeGuide/tree/v3/docs/exceptions/README.md#handle-large-blocks-of-legacy-code) | partially | `custom/todo-format` | yes |

---

[Back to Code Guide - Standards automation](https://github.com/UserBug/codeGuide/tree/v3/docs/standardsAutomation)

[Back to Code Guide - Readme](https://github.com/UserBug/codeGuide/tree/v3)

---
Copyright © 2017 - 2027 Stas Kochenkov
