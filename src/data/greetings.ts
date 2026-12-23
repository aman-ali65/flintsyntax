export type GreetingItem = {
  id: string;
  keyHint: string;
  label: string;
  language: string;
  filename: string;
  dir: "ltr" | "rtl";
  scriptClass: "latin" | "urdu";
  lineOne: string;
  lineTwo: string;
  note: string;
  code: string;
  output: string;
};

export const GREETINGS: GreetingItem[] = [
  {
    id: "ts",
    keyHint: "1",
    label: "English",
    language: "TypeScript",
    filename: "hello.ts",
    dir: "ltr",
    scriptClass: "latin",
    lineOne: "Hello,",
    lineTwo: "World.",
    note: "Typed, concise, and ready for the modern web runtime.",
    code: `const greet = (target: string): string =>\n  \`Hello, \${target}.\`;\n\nconsole.log(greet("World"));`,
    output: "Hello, World.",
  },
  {
    id: "ur",
    keyHint: "2",
    label: "اردو",
    language: "JavaScript",
    filename: "salaam.js",
    dir: "rtl",
    scriptClass: "urdu",
    lineOne: "سلام،",
    lineTwo: "دنیا!",
    note: "First spark in Urdu — right-to-left typography built natively into the web.",
    code: `export function salaam(audience = "دنیا") {\n  return \`سلام، \${audience}!\`;\n}\n\nconsole.log(salaam());`,
    output: "سلام، دنیا!",
  },
  {
    id: "rs",
    keyHint: "3",
    label: "Rust",
    language: "Rust",
    filename: "main.rs",
    dir: "ltr",
    scriptClass: "latin",
    lineOne: "Hello,",
    lineTwo: "Ferris.",
    note: "Zero-cost clarity with memory safety guaranteed at compile time.",
    code: `fn main() {\n    let target = "World";\n    println!("Hello, {target}.");\n}`,
    output: "Hello, World.",
  },
  {
    id: "py",
    keyHint: "4",
    label: "Python",
    language: "Python",
    filename: "hello.py",
    dir: "ltr",
    scriptClass: "latin",
    lineOne: "Hello,",
    lineTwo: "Python.",
    note: "One readable line that opened the door to software for millions.",
    code: `def greet(target: str = "World") -> str:\n    return f"Hello, {target}."\n\nprint(greet())`,
    output: "Hello, World.",
  },
  {
    id: "go",
    keyHint: "5",
    label: "Go",
    language: "Go",
    filename: "main.go",
    dir: "ltr",
    scriptClass: "latin",
    lineOne: "Hello,",
    lineTwo: "Gopher.",
    note: "Simple concurrency, fast binaries, and zero ceremony.",
    code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, World.")\n}`,
    output: "Hello, World.",
  },
];
