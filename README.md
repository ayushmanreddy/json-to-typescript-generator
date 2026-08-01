# JSON to TypeScript Generator

Generate clean and type-safe TypeScript interfaces from JSON with a simple command-line tool.

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-22-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## ✨ Features

- 🚀 Generate TypeScript interfaces from JSON
- 📦 Supports nested objects
- 📋 Supports arrays
- 🎯 Automatic type inference
- 🏷️ Custom root interface names
- 💻 Easy-to-use Command Line Interface (CLI)
- ⚡ Built with TypeScript and Node.js

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/ayushmanreddy/json-to-typescript-generator.git
cd json-to-typescript-generator
```

Install dependencies:

```bash
npm install
```

Build the project:

```bash
npm run build
```

---

## 🚀 Usage

Generate TypeScript interfaces:

```bash
node dist/cli.js sample.json
```

Save the output to a file:

```bash
node dist/cli.js sample.json types.ts
```

Use a custom interface name:

```bash
node dist/cli.js sample.json --name User
```

---

## 📄 Example

### Input (`sample.json`)

```json
{
  "name": "Aayushman",
  "age": 20,
  "skills": ["TypeScript", "Node.js"]
}
```

### Command

```bash
node dist/cli.js sample.json --name User
```

### Output

```typescript
export interface User {
  name: string;
  age: number;
  skills: string[];
}
```

---

## 📂 Project Structure

```
json-to-typescript-generator/
│
├── src/
│   ├── cli.ts
│   ├── generator.ts
│   └── generator.test.ts
│
├── dist/
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

---

## 🛠️ Technologies Used

- TypeScript
- Node.js
- npm

---

## 📜 Available Scripts

Build the project:

```bash
npm run build
```

Run the CLI:

```bash
node dist/cli.js sample.json
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Aayushman Reddy**

GitHub: https://github.com/ayushmanreddy