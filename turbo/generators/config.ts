import type { PlopTypes } from "@turbo/gen";

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  plop.setGenerator("package", {
    actions: [
      {
        path: "packages/{{name}}/package.json",
        templateFile: "templates/package.json.hbs",
        type: "add",
      },
      {
        path: "packages/{{name}}/tsconfig.json",
        templateFile: "templates/tsconfig.json.hbs",
        type: "add",
      },
    ],
    description: "Generate a new package with package.json and tsconfig.json",
    prompts: [
      {
        message: "Package name (without @repo/ prefix):",
        name: "name",
        type: "input",
        validate: (input: string) => {
          if (!input || input.trim() === "") {
            return "Package name is required";
          }
          if (input.startsWith("@repo/")) {
            return "Do not include @repo/ prefix";
          }
          return true;
        },
      },
      {
        default: false,
        message: "Is this a React package?",
        name: "isReact",
        type: "confirm",
      },
    ],
  });
}
