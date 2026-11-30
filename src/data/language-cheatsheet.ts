export interface LanguageColumn {
  id: string;
  name: string;
}

export interface LanguageOperationRow {
  operation: string;
  description: string;
  code: Record<string, string>;
}

export const languages: LanguageColumn[] = [
  { id: 'python', name: 'Python' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'java', name: 'Java' },
  { id: 'csharp', name: 'C#' },
  { id: 'cpp', name: 'C++' },
  { id: 'c', name: 'C' },
  { id: 'go', name: 'Go' },
  { id: 'rust', name: 'Rust' },
  { id: 'php', name: 'PHP' },
];

export const languageOperations: LanguageOperationRow[] = [
  {
    operation: 'Variables & constants',
    description: 'Declare mutable values, typed values and constants.',
    code: {
      python: `age = 30
name: str = "Alice"
PI = 3.14159  # constant by convention`,
      javascript: `let age = 30;
const name = "Alice";
const PI = 3.14159;`,
      typescript: `let age: number = 30;
const name: string = "Alice";
const PI = 3.14159;`,
      java: `int age = 30;
String name = "Alice";
final double PI = 3.14159;`,
      csharp: `int age = 30;
var name = "Alice";
const double PI = 3.14159;`,
      cpp: `int age = 30;
auto name = std::string("Alice");
const double PI = 3.14159;`,
      c: `int age = 30;
char name[] = "Alice";
const double PI = 3.14159;`,
      go: `age := 30
var name string = "Alice"
const PI = 3.14159`,
      rust: `let mut age = 30;
let name = "Alice";
const PI: f64 = 3.14159;`,
      php: `$age = 30;
$name = "Alice";
const PI = 3.14159;`,
    },
  },
  {
    operation: 'If / else',
    description: 'Run different branches based on a condition.',
    code: {
      python: `if age >= 18:
    print("adult")
else:
    print("minor")`,
      javascript: `if (age >= 18) {
  console.log("adult");
} else {
  console.log("minor");
}`,
      typescript: `if (age >= 18) {
  console.log("adult");
} else {
  console.log("minor");
}`,
      java: `if (age >= 18) {
    System.out.println("adult");
} else {
    System.out.println("minor");
}`,
      csharp: `if (age >= 18)
{
    Console.WriteLine("adult");
}
else
{
    Console.WriteLine("minor");
}`,
      cpp: `if (age >= 18) {
    std::cout << "adult";
} else {
    std::cout << "minor";
}`,
      c: `if (age >= 18) {
    printf("adult\\n");
} else {
    printf("minor\\n");
}`,
      go: `if age >= 18 {
    fmt.Println("adult")
} else {
    fmt.Println("minor")
}`,
      rust: `if age >= 18 {
    println!("adult");
} else {
    println!("minor");
}`,
      php: `if ($age >= 18) {
    echo "adult";
} else {
    echo "minor";
}`,
    },
  },
  {
    operation: 'For loop',
    description: 'Iterate over a range with a known number of steps.',
    code: {
      python: `for i in range(5):
    print(i)`,
      javascript: `for (let i = 0; i < 5; i++) {
  console.log(i);
}`,
      typescript: `for (let i = 0; i < 5; i++) {
  console.log(i);
}`,
      java: `for (int i = 0; i < 5; i++) {
    System.out.println(i);
}`,
      csharp: `for (int i = 0; i < 5; i++)
{
    Console.WriteLine(i);
}`,
      cpp: `for (int i = 0; i < 5; i++) {
    std::cout << i << "\\n";
}`,
      c: `for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}`,
      go: `for i := 0; i < 5; i++ {
    fmt.Println(i)
}`,
      rust: `for i in 0..5 {
    println!("{i}");
}`,
      php: `for ($i = 0; $i < 5; $i++) {
    echo $i . "\\n";
}`,
    },
  },
  {
    operation: 'While loop',
    description: 'Repeat while a condition remains true.',
    code: {
      python: `i = 0
while i < 5:
    print(i)
    i += 1`,
      javascript: `let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}`,
      typescript: `let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}`,
      java: `int i = 0;
while (i < 5) {
    System.out.println(i);
    i++;
}`,
      csharp: `int i = 0;
while (i < 5)
{
    Console.WriteLine(i);
    i++;
}`,
      cpp: `int i = 0;
while (i < 5) {
    std::cout << i++ << "\\n";
}`,
      c: `int i = 0;
while (i < 5) {
    printf("%d\\n", i);
    i++;
}`,
      go: `i := 0
for i < 5 {
    fmt.Println(i)
    i++
}`,
      rust: `let mut i = 0;
while i < 5 {
    println!("{i}");
    i += 1;
}`,
      php: `$i = 0;
while ($i < 5) {
    echo $i++ . "\\n";
}`,
    },
  },
  {
    operation: 'Function',
    description: 'Define a reusable function with parameters and a result.',
    code: {
      python: `def add(a: int, b: int) -> int:
    return a + b`,
      javascript: `function add(a, b) {
  return a + b;
}`,
      typescript: `function add(a: number, b: number): number {
  return a + b;
}`,
      java: `static int add(int a, int b) {
    return a + b;
}`,
      csharp: `static int Add(int a, int b) => a + b;`,
      cpp: `int add(int a, int b) {
    return a + b;
}`,
      c: `int add(int a, int b) {
    return a + b;
}`,
      go: `func add(a int, b int) int {
    return a + b
}`,
      rust: `fn add(a: i32, b: i32) -> i32 {
    a + b
}`,
      php: `function add(int $a, int $b): int {
    return $a + $b;
}`,
    },
  },
  {
    operation: 'Allocate memory',
    description: 'Create a heap-backed buffer or managed collection.',
    code: {
      python: `values = [0] * 1024
# Managed memory; refcounting and GC handle cleanup.`,
      javascript: `let values = new Array(1024).fill(0);
// Allocated on the garbage-collected heap.`,
      typescript: `let values: number[] | null =
  new Array(1024).fill(0);`,
      java: `int[] values = new int[1024];
// Allocated on the garbage-collected heap.`,
      csharp: `int[] values = new int[1024];
// Allocated on the garbage-collected heap.`,
      cpp: `auto values = std::make_unique<int[]>(1024);
// RAII wrapper owns the heap allocation.`,
      c: `int *values = malloc(1024 * sizeof *values);
if (values == NULL) {
    /* handle allocation failure */
}`,
      go: `values := make([]int, 1024)
// Backing array is managed by the garbage collector.`,
      rust: `let values = vec![0; 1024];
// The Vec owns its heap buffer.`,
      php: `$values = array_fill(0, 1024, 0);
// Managed with refcounting and cyclic GC.`,
    },
  },
  {
    operation: 'Release memory',
    description: 'Release an allocation or make it eligible for collection.',
    code: {
      python: `values = None
# Reclaimed when no references remain.`,
      javascript: `values = null;
// Eligible for garbage collection when unreachable.`,
      typescript: `values = null;
// Eligible for garbage collection when unreachable.`,
      java: `values = null;
// Eligible for garbage collection when unreachable.`,
      csharp: `values = null;
// Eligible for garbage collection when unreachable.`,
      cpp: `values.reset();
// Or let the unique_ptr leave scope.`,
      c: `free(values);
values = NULL;`,
      go: `values = nil
// Eligible for garbage collection when unreachable.`,
      rust: `drop(values);
// Otherwise automatically dropped at end of scope.`,
      php: `unset($values);
// Releases this reference to the array.`,
    },
  },
  {
    operation: 'Thread / worker',
    description: 'Run work on a separate thread, worker or goroutine.',
    code: {
      python: `from threading import Thread

t = Thread(target=work)
t.start()
t.join()`,
      javascript: `const worker = new Worker("worker.js");
worker.postMessage("start");
// Web Worker; Node.js also has worker_threads.`,
      typescript: `const worker = new Worker("worker.js");
worker.postMessage("start");
// Web Worker; Node.js also has worker_threads.`,
      java: `Thread t = new Thread(() -> work());
t.start();
t.join();`,
      csharp: `var t = new Thread(() => Work());
t.Start();
t.Join();`,
      cpp: `std::thread t(work);
t.join();`,
      c: `pthread_t t;
pthread_create(&t, NULL, work, NULL);
pthread_join(t, NULL);`,
      go: `go work()
// Wait with sync.WaitGroup or a channel.`,
      rust: `let handle = std::thread::spawn(work);
handle.join().unwrap();`,
      php: `// Requires the parallel extension.
$runtime = new parallel\\Runtime();
$runtime->run(function () {
    work();
});`,
    },
  },
  {
    operation: 'Async / coroutine',
    description: 'Suspend or schedule work without blocking the caller.',
    code: {
      python: `import asyncio

async def work():
    await asyncio.sleep(1)

asyncio.run(work())`,
      javascript: `async function work() {
  await fetch("/api");
}
work();`,
      typescript: `async function work(): Promise<void> {
  await fetch("/api");
}
void work();`,
      java: `CompletableFuture
    .runAsync(() -> work())
    .join();`,
      csharp: `async Task WorkAsync()
{
    await Task.Delay(1000);
}
await WorkAsync();`,
      cpp: `auto task = std::async(std::launch::async, work);
task.wait();
// C++20 also provides coroutine primitives.`,
      c: `// No built-in async or coroutine syntax.
// Use an event loop such as libuv,
// or a coroutine library.`,
      go: `ch := make(chan int)
go func() { ch <- work() }()
result := <-ch
fmt.Println(result)`,
      rust: `async fn work() {
    // .await async operations here
}
// Run with Tokio, async-std or smol.`,
      php: `$fiber = new Fiber(function (): void {
    Fiber::suspend();
});
$fiber->start();
// PHP 8.1+`,
    },
  },
  {
    operation: 'Pointer / reference',
    description: 'Refer to another value or object without copying it.',
    code: {
      python: `# No raw pointers; variables hold references.
a = [1]
b = a
b.append(2)  # a is now [1, 2]`,
      javascript: `// No raw pointers; objects use references.
const a = { n: 1 };
const b = a;
b.n = 2;`,
      typescript: `// No raw pointers; objects use references.
const a = { n: 1 };
const b = a;
b.n = 2;`,
      java: `// No raw pointers; objects use references.
StringBuilder a = new StringBuilder();
StringBuilder b = a;
b.append("text");`,
      csharp: `// Raw pointers require an unsafe context.
unsafe
{
    int n = 1;
    int* p = &n;
}`,
      cpp: `int n = 1;
int* p = &n;  // pointer
int& r = n;   // reference
*p = 2;`,
      c: `int n = 1;
int *p = &n;
printf("%d\\n", *p);`,
      go: `n := 1
p := &n
*p = 2
// No pointer arithmetic.`,
      rust: `let n = 1;
let r = &n;              // safe reference
let p = r as *const i32; // raw pointer
// Raw pointer dereferencing requires unsafe.`,
      php: `// No raw pointers.
$a = new stdClass();
$b = $a;   // same object handle
$c = &$a;  // variable reference`,
    },
  },
];
