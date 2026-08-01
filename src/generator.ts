export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface GeneratorOptions {
  rootName?: string;
  exportInterfaces?: boolean;
}

interface Definition {
  name: string;
  fields: Map<string, { type: string; optional: boolean }>;
}

const primitive = (value: JsonValue): string => {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  switch (typeof value) {
    case "string": return "string";
    case "number": return "number";
    case "boolean": return "boolean";
    default: return "object";
  }
};

const pascalCase = (value: string): string => {
  const cleaned = value.replace(/[^a-zA-Z0-9]+/g, " ").trim();
  const result = cleaned.replace(/(^|\s)([a-zA-Z0-9])/g, (_, __, char: string) => char.toUpperCase());
  return result || "GeneratedType";
};

const propertyName = (key: string): string => /^[$A-Z_a-z][$\w]*$/.test(key) ? key : JSON.stringify(key);

const combineTypes = (types: Iterable<string>): string => {
  const unique = [...new Set(types)].sort();
  return unique.length === 0 ? "unknown" : unique.length === 1 ? unique[0] : unique.join(" | ");
};

export function generateTypes(input: JsonValue, options: GeneratorOptions = {}): string {
  const definitions: Definition[] = [];
  const usedNames = new Set<string>();
  const rootName = pascalCase(options.rootName ?? "Root");

  const uniqueName = (suggestion: string): string => {
    const base = pascalCase(suggestion);
    let name = base;
    let counter = 2;
    while (usedNames.has(name)) name = `${base}${counter++}`;
    usedNames.add(name);
    return name;
  };

  const infer = (value: JsonValue, nameHint: string): string => {
    if (value === null) return "null";
    if (Array.isArray(value)) {
      if (value.length === 0) return "unknown[]";
      const itemTypes = value.map((item) => infer(item, `${nameHint}Item`));
      const itemType = combineTypes(itemTypes);
      return `(${itemType})[]`;
    }

    if (typeof value !== "object") return primitive(value);

    const name = uniqueName(nameHint);
    const fields = new Map<string, { type: string; optional: boolean }>();
    definitions.push({ name, fields });
    for (const [key, child] of Object.entries(value)) {
      fields.set(key, { type: infer(child, pascalCase(key)), optional: false });
    }
    return name;
  };

  const rootType = infer(input, rootName);
  const prefix = options.exportInterfaces === false ? "" : "export ";
  const renderedDefinitions = definitions.map(({ name, fields }) => {
    const lines = [...fields.entries()].map(([key, field]) =>
      `  ${propertyName(key)}${field.optional ? "?" : ""}: ${field.type};`,
    );
    return `${prefix}interface ${name} {\n${lines.join("\n")}\n}`;
  });

  if (definitions.length === 0) return `${prefix}type ${rootName} = ${rootType};\n`;
  if (rootType !== definitions[0]?.name) renderedDefinitions.push(`${prefix}type ${rootName} = ${rootType};`);
  return `${renderedDefinitions.join("\n\n")}\n`;
}
