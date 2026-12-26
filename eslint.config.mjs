// ESLint configuration for the Code Guide.
// List of automated rules: rulesAutomation.md. Installation: docs/javaScript/respectAllEslintRules.md
import path from "node:path";
import eslintComments from "@eslint-community/eslint-plugin-eslint-comments";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import i18next from "eslint-plugin-i18next";
import importX from "eslint-plugin-import-x";
import jest from "eslint-plugin-jest";
import noBarrelFiles from "eslint-plugin-no-barrel-files";
import preferArrowFunctions from "eslint-plugin-prefer-arrow-functions";
import reactHooks from "eslint-plugin-react-hooks";
import reactPerf from "eslint-plugin-react-perf";
import sonarjs from "eslint-plugin-sonarjs";
import testingLibrary from "eslint-plugin-testing-library";
import unicorn from "eslint-plugin-unicorn";
import tseslint from "typescript-eslint";

const ALL_FILES = ["**/*.{js,mjs,cjs,jsx,ts,tsx}"];
const TYPESCRIPT_FILES = ["**/*.{ts,tsx}"];
const TEST_FILES = ["**/*.test.{js,jsx,ts,tsx}"];

// ----------------------------------------------------------------------------
// Custom rules
// ----------------------------------------------------------------------------

const TODO_START = /^\W*(TODO|FIXME)\b/;
const TODO_TEMPLATE = /^\W*TODO\([A-Za-z]{2,}\): \[[A-Z]+-\d+\] \S/;

// Naming convention - TODO template
const todoFormat = {
  meta: { type: "suggestion" },
  create: (context) => ({
    Program: () => {
      context.sourceCode.getAllComments()
        .filter((comment) => TODO_START.test(comment.value) && !TODO_TEMPLATE.test(comment.value))
        .forEach((comment) => context.report({
          loc: comment.loc,
          message: "Use the template: TODO(fullName): [TICKET-ID] Description",
        }));
    },
  }),
};

// Files - Self described file names
const defaultExportMatchesFilename = {
  meta: { type: "suggestion" },
  create: (context) => ({
    ExportDefaultDeclaration: (node) => {
      // "UserCard.web.tsx" => "UserCard"
      const [fileName] = path.basename(context.filename).split(".");
      const exportName = node.declaration.id?.name ?? node.declaration.name;

      if (exportName && exportName !== fileName) {
        context.report({ node, message: `Name of the file should be the same as its default export: "${exportName}".` });
      }
    },
  }),
};

// React - Use functional setState updates
const functionalSetState = {
  meta: { type: "problem" },
  create: (context) => ({
    "CallExpression[callee.name=/^setState[A-Z]/]": (node) => {
      const [nextState] = node.arguments;
      if (!nextState || nextState.type.includes("Function")) return;

      // "setStateCount" => "stateCount"
      const stateName = node.callee.name.replace(/^setState/, "state");
      if (context.sourceCode.getTokens(nextState).some((token) => token.value === stateName)) {
        context.report({ node, message: `Use a function to update the state: ${node.callee.name}((prev) => ...).` });
      }
    },
  }),
};

// ----------------------------------------------------------------------------
// Restricted syntax. ESLint does not merge options of one rule,
// so each block below has to repeat the common list.
// ----------------------------------------------------------------------------

const RESTRICTED_SYNTAX = [
  // JavaScript - Avoid nested destruction. React - Destructure props on one level
  {
    selector: "ObjectPattern > Property > :matches(ObjectPattern, AssignmentPattern[left.type='ObjectPattern'])",
    message: "Avoid nested destructuring. Destructure one level at a time or use optional chaining (?.).",
  },
  {
    selector: ":function > Identifier.params[name='props']",
    message: "Destructure props in the arguments of the component.",
  },
  // JavaScript - Use named arguments
  {
    selector: ":matches(FunctionDeclaration, VariableDeclarator > :function)[params.length>1]",
    message: "Use named arguments (one destructured object) if the function has more than one argument.",
  },
  // JavaScript - Prefer type and interface over enum
  {
    selector: "TSEnumDeclaration",
    message: "Use a type with a list of possible values instead of enum.",
  },
  // JavaScript - Use public class fields syntax
  {
    selector: "MethodDefinition[kind='constructor'] CallExpression[callee.property.name='bind']",
    message: "Use an arrow function in a class field instead of bind().",
  },
  // JavaScript - Use only English in code
  {
    selector: ":matches(Literal[value=/[\\u0370-\\u1FFF\\u3040-\\uD7AF]/], TemplateElement[value.raw=/[\\u0370-\\u1FFF\\u3040-\\uD7AF]/])",
    message: "Use only English in code. Get the text in a local language from the translation function.",
  },
  // Naming convention - Verb in Function name
  {
    selector: ":matches(FunctionDeclaration, VariableDeclarator[init.type=/Function/]) > Identifier.id[name=/^(is|has|should|can)[A-Z]/]",
    message: "Name of a function must start with a verb, for example 'checkIsActive'.",
  },
  // React - Naming template for useState, useRef, useContext
  {
    selector: "VariableDeclarator[init.callee.name='useState'] > ArrayPattern > Identifier:first-child:not([name=/^state/])",
    message: "Name of the state must start with 'state', for example [stateCount, setStateCount].",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useState'] > ArrayPattern > Identifier:nth-child(2):not([name=/^setState/])",
    message: "Name of the state setter must start with 'setState', for example [stateCount, setStateCount].",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useRef'] > Identifier.id:not([name=/^ref/])",
    message: "Name of the ref must start with 'ref', for example refInput.",
  },
  {
    selector: "VariableDeclarator[init.callee.name='useContext'] > Identifier.id:not([name=/^context/])",
    message: "Name of the context must start with 'context', for example contextTheme.",
  },
  // React - Components must have typed props
  {
    selector: "AssignmentExpression > MemberExpression.left[property.name=/^(propTypes|defaultProps)$/]",
    message: "Describe props with a TypeScript type or interface and set default values in the arguments.",
  },
  // React - Do not use context
  {
    selector: "CallExpression:matches([callee.name='createContext'], [callee.property.name='createContext'])",
    message: "Pass data through props. If context is really necessary, disable this rule and explain why.",
  },
  // Styles
  {
    selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression",
    message: "Do not use inline styles. Use CSS classes, or StyleSheet.create in React Native.",
  },
  {
    selector: "Literal[value=/^((rgba|hsla)\\([^,)]+(,[^,)]+){3}\\)|#[0-9a-f]{8})$/i]",
    message: "Specify colors without opacity.",
  },
];

// React Component testing - Root element of each component should have "data-testid"
const ROOT_WITHOUT_TEST_ID = "JSXElement > JSXOpeningElement[name.name!='Suspense']:not(:has(> JSXAttribute[name.name=/^(data-testid|testID)$/]))";
const COMPONENT_FUNCTION = "VariableDeclarator[id.name=/^[A-Z][a-zA-Z]*[a-z]/] > ArrowFunctionExpression";
const TEST_ID_MESSAGE = "Add data-testid (Web) or testID (Native) with the name of the component to the root element.";

const RESTRICTED_COMPONENT_SYNTAX = [
  { selector: `${COMPONENT_FUNCTION} > ${ROOT_WITHOUT_TEST_ID.replace("JSXElement", "JSXElement.body")}`, message: TEST_ID_MESSAGE },
  { selector: `${COMPONENT_FUNCTION} > BlockStatement > ReturnStatement > ${ROOT_WITHOUT_TEST_ID}`, message: TEST_ID_MESSAGE },
];

// Reports the whole file, because its name or folder is wrong
const createFileRestriction = (message) => ({
  "no-restricted-syntax": ["error", ...RESTRICTED_SYNTAX, { selector: "Program", message }],
});

// ----------------------------------------------------------------------------
// Configuration
// ----------------------------------------------------------------------------

const config = defineConfig([
  globalIgnores(["**/node_modules/**", "**/dist/**", "**/build/**", "**/coverage/**"]),

  // Rules for all files
  {
    files: ALL_FILES,
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    settings: {
      "import-x/extensions": [".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx"],
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    plugins: {
      "@eslint-community/eslint-comments": eslintComments,
      "@stylistic": stylistic,
      "@typescript-eslint": tseslint.plugin,
      custom: {
        rules: {
          "default-export-matches-filename": defaultExportMatchesFilename,
          "functional-set-state": functionalSetState,
          "todo-format": todoFormat,
        },
      },
      i18next,
      "import-x": importX,
      "no-barrel-files": noBarrelFiles,
      "prefer-arrow-functions": preferArrowFunctions,
      "react-hooks": reactHooks,
      "react-perf": reactPerf,
      sonarjs,
      unicorn,
    },
    rules: {
      // Naming convention
      "custom/todo-format": "error",
      "id-denylist": [
        "error",
        "data", "info", "temp", "tmp", "val",
        "item", "obj", "arr", "str", "num",
        "cb", "ret", "res", "err", "fn",
      ],
      "id-length": ["error", { min: 2, exceptions: ["i", "j", "k", "x", "y", "_"], properties: "never" }],
      // eslint-disable-next-line unicorn/no-keyword-prefix -- "newIsCap" is the name of the option in ESLint
      "new-cap": ["error", { newIsCap: true, capIsNew: false, properties: true }],
      "unicorn/no-keyword-prefix": ["error", {
        disallowedPrefixes: ["new", "for", "class", "await", "let", "var", "const", "_"],
      }],

      // Files
      "custom/default-export-matches-filename": "error",
      "import-x/no-anonymous-default-export": "error",
      "import-x/no-cycle": ["error", { maxDepth: 10 }],
      "import-x/no-mutable-exports": "error",
      "import-x/no-unresolved": ["error", { caseSensitive: true, caseSensitiveStrict: true }],
      "no-barrel-files/no-barrel-files": "error",
      "unicorn/filename-case": ["error", { cases: { camelCase: true, pascalCase: true } }],
      "unicorn/no-empty-file": "error",

      // JavaScript
      "@eslint-community/eslint-comments/no-unlimited-disable": "error",
      "@eslint-community/eslint-comments/require-description": "error",
      "@stylistic/semi": ["error", "always"],
      "@typescript-eslint/init-declarations": ["error", "always"],
      "no-console": "error",
      "no-restricted-syntax": ["error", ...RESTRICTED_SYNTAX],
      "no-undef-init": "error",
      "no-undefined": "error",
      "prefer-arrow-functions/prefer-arrow-functions": "error",
      "sonarjs/no-commented-code": "error",
      "unicorn/prefer-class-fields": "error",

      // Imports from libraries: barrel files, Enzyme, Redux "connect"
      "no-restricted-imports": ["error", {
        paths: [
          { name: "@mui/material", message: "Import directly from the source file: '@mui/material/Button'." },
          { name: "@mui/icons-material", message: "Import directly from the source file: '@mui/icons-material/Check'." },
          { name: "enzyme", message: "Use React Testing Library." },
          {
            name: "react-redux",
            importNames: ["connect"],
            message: "Use connect() only for pages. In this case, disable this rule and explain why.",
          },
        ],
      }],

      // Async
      "no-await-in-loop": "error",

      // Split Code
      complexity: ["error", { max: 15 }],
      "max-depth": ["error", { max: 3 }],
      "max-lines": ["error", { max: 400, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["error", { max: 100, skipBlankLines: true, skipComments: true }],
      "max-nested-callbacks": ["error", { max: 2 }],
      "max-params": ["error", { max: 3 }],
      "sonarjs/cognitive-complexity": ["error", 15],
      "sonarjs/no-identical-functions": "error",
      "unicorn/consistent-function-scoping": "error",

      // React
      "custom/functional-set-state": "error",
      "i18next/no-literal-string": ["error", {
        mode: "jsx-only",
        "jsx-attributes": { exclude: [".*"] },
        message: "Get the text from the translation function.",
      }],
      "react-hooks/exhaustive-deps": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-perf/jsx-no-new-array-as-prop": "error",
      "react-perf/jsx-no-new-function-as-prop": "error",
      "react-perf/jsx-no-new-object-as-prop": "error",
    },
  },

  // Rules which need types from TypeScript
  {
    files: TYPESCRIPT_FILES,
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": ["error", {
        checksVoidReturn: { arguments: true, attributes: true, properties: true, returns: true, variables: true },
      }],
      "@typescript-eslint/naming-convention": [
        "error",
        // Variables, functions, arguments, properties
        { selector: "default", format: ["camelCase"] },
        { selector: "import", format: ["camelCase", "PascalCase"] },
        // Global constants
        { selector: "variable", modifiers: ["const", "global"], format: ["camelCase", "UPPER_CASE"] },
        {
          selector: "variable",
          modifiers: ["const", "global"],
          types: ["string", "number", "boolean"],
          format: ["UPPER_CASE"],
        },
        {
          // Permit: const { user_name, is_active } = API_RESPONSE;
          selector: "variable",
          modifiers: ["const", "global", "destructured"],
          types: ["string", "number", "boolean"],
          format: null,
        },
        // Variables with a boolean value
        {
          selector: "variable",
          types: ["boolean"],
          format: ["PascalCase"],
          prefix: ["is", "has", "should", "can", "stateIs", "stateHas", "stateShould", "stateCan"],
        },
        { selector: "variable", modifiers: ["destructured"], types: ["boolean"], format: ["camelCase"] },
        // Functions and React components
        { selector: "variable", types: ["function"], format: ["camelCase", "PascalCase"] },
        // Classes, types, interfaces, enums
        { selector: "typeLike", format: ["PascalCase"] },
        { selector: "enumMember", format: ["PascalCase", "UPPER_CASE"] },
        // Permit: { "Content-Type": "application/json" }
        { selector: ["objectLiteralProperty", "typeProperty"], modifiers: ["requiresQuotes"], format: null },
      ],
    },
  },

  // React components
  {
    files: ["**/*.tsx"],
    ignores: TEST_FILES,
    rules: { "no-restricted-syntax": ["error", ...RESTRICTED_SYNTAX, ...RESTRICTED_COMPONENT_SYNTAX] },
  },

  // Hooks: 4 files and the "react" package
  {
    files: ["**/use[A-Z]*.{js,ts,tsx}"],
    rules: { "import-x/max-dependencies": ["error", { max: 5, ignoreTypeImports: true }] },
  },

  // Wrong names of files
  {
    files: ["**/{utils,module,class,hoc,middleware}.{js,jsx,ts,tsx}"],
    rules: createFileRestriction("Name of the file should describe its content."),
  },
  {
    files: ["**/*.jsx"],
    rules: createFileRestriction("Use the .js extension, or .tsx in TypeScript."),
  },

  // Tests
  {
    files: TEST_FILES,
    plugins: { jest, "testing-library": testingLibrary },
    rules: {
      "i18next/no-literal-string": "off",
      // eslint-disable-next-line id-denylist -- "fn" is the name of the option in eslint-plugin-jest
      "jest/consistent-test-it": ["error", { fn: "test", withinDescribe: "it" }],
      "jest/no-restricted-matchers": ["error", {
        toMatchSnapshot: "Do not use snapshots. Test behavior, not markup.",
        toMatchInlineSnapshot: "Do not use snapshots. Test behavior, not markup.",
      }],
      "jest/require-top-level-describe": "error",
      "max-lines": "off",
      "max-lines-per-function": "off",
      // "describe", "it" and one callback inside of the test
      "max-nested-callbacks": ["error", { max: 3 }],
      "testing-library/no-container": "error",
      "testing-library/no-node-access": "error",
    },
  },
  {
    files: TEST_FILES,
    ignores: ["**/__tests__/**"],
    rules: createFileRestriction("Place tests in the __tests__ folder of the module."),
  },

  // Configuration files of tools have fixed names
  {
    files: ["**/*.config.{js,mjs,cjs,ts}"],
    rules: {
      "custom/default-export-matches-filename": "off",
      "unicorn/filename-case": "off",
    },
  },
]);

export default config;
