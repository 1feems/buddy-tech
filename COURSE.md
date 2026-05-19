# COURSE — Rust for Solana: Build Payment Agents

> Single source of truth for what gets taught, in what order, and why.
> Merged from COURSE.md + OUTLINE.md on 2026-05-19. OUTLINE.md archived.

---

## The North Star

> Build Solana programs in Rust that agents can use to accept
> and process payments on-chain.

Every lesson exists to serve that goal.
If a concept doesn't connect to it — it doesn't belong here.

---

## How The Course Works

**Two phases. 16 lessons. One outcome.**

```
PHASE 1 — Rust Fundamentals (Lessons 1–8)
Learn the language. Everything on Solana is written in Rust.
You cannot build on-chain programs without this foundation.
Source: Rust tutorial series + Building Bitcoin in Rust (PDF)

     ↓

PHASE 2 — Solana Fundamentals (Lessons 9–16)
Learn the network. Rust meets blockchain.
Accounts, programs, payments — all of it.
Source: Solana docs + Anchor docs
```

---

## How To Read Each Lesson

```
Goal        → why this lesson exists
Outcome     → what you can do when it's done
Builds on   → what you need to already know
Unlocks     → what this opens up next
Learn       → the specific concepts to understand
Watch       → the video(s) to watch (primary source)
Build       → the exercise to complete (with starter code)
Solana      → how this concept shows up in Solana programs
```

---

## Daily Structure

Each lesson follows the same template (LESSON-TEMPLATE.md):

```
At A Glance      → goal, outcome, what it builds on, what it unlocks
Goal             → why this lesson exists
Concept 1        → plain english + analogy + Rust code + Solana connection
Concept 2        → plain english + analogy + Rust code + Solana connection
How They Connect → why both concepts appear together
Exercise         → one thing to build, starting code, done criteria
Outcome Check    → 3 checkboxes — pass all 3 before moving on
Say This Out Loud → your Instagram recap, ready to record
Summary Card     → one-line memory anchors for quick review
```

After each lesson, fill in the Learning Guide (LEARNING-GUIDE-TEMPLATE.md).
Do not move to the next lesson until the outcome check is green.

---

## Time Budget

2 hours per lesson per day:
- 45 min — read the lesson, understand both concepts
- 45 min — do the exercise, get it running
- 30 min — fill in learning guide, record Instagram recap

---

---

# PHASE 1 — Rust Fundamentals

> Learn the language. Solana is written in Rust.
> You cannot build on-chain programs without this foundation.
> Source: Rust tutorial series transcript + Building Bitcoin in Rust (PDF for blockchain examples)

---

## Lesson 1 — Rust Setup + Variables

**Goal:** Get your environment working and understand how Rust stores and controls data.
**Outcome:** You can install Rust, use Cargo, declare mutable and immutable variables, and explain why the distinction matters for on-chain account state.
**Builds on:** Nothing — this is the start.
**Unlocks:** Every other lesson. Lesson 2 (data types) requires variables.

---

**Learn:**
- Install Rust + Cargo
- `println!` — how to print output
- `let` — declaring a variable (immutable by default)
- `let mut` — making a variable mutable
- Why immutability is a safety feature, not a limitation

**Watch:**
- [Rust Programming Course for Beginners — Section 1](https://www.youtube.com/watch?v=BpPEoZW5IiY)
  *(Watch: setup, variables, mutability only — stop before data types)*

**Build:**
Create a fake wallet balance tracker:
```rust
fn main() {
    let balance = 100;
    // Try to change it — see the error
    // let balance = balance + 50;  // this works (shadowing)
    // balance = balance + 50;      // this doesn't — try it

    let mut mutable_balance = 100;
    mutable_balance += 50;
    mutable_balance -= 25;
    println!("Balance: {}", mutable_balance);
}
```

**Solana:**
Every Solana account holds state. Whether that state can change (mutable) or not (immutable) is controlled at the program level using exactly the same logic you'll learn in this lesson. Wallet balances and account state are the real-world version of `let` vs `let mut`.

---

## Lesson 2 — Data Types + Strings

**Goal:** Understand how Rust enforces strict typing and why that prevents the bugs that cost money in financial programs.
**Outcome:** You can declare typed variables — `u64` for token amounts, `bool` for flags, `String` and `&str` for text — and model a basic on-chain account's data fields.
**Builds on:** Lesson 1 (variables)
**Unlocks:** Lesson 5 (structs are just groups of typed fields)

---

**Learn:**
- Integers: `u64`, `u32`, `i64` — when to use which
- Booleans: `bool`
- Floats: `f64` (rarely used in Solana — use `u64` for amounts)
- Strings: `String` (owned, heap) vs `&str` (borrowed, fixed)

**Watch:**
- [Rust Data Types Explained](https://www.youtube.com/watch?v=ygL_xcavzQ4)

**Build:**
```rust
fn main() {
    let wallet_name: String = String::from("Alice");
    let token_balance: u64 = 5000;
    let is_active: bool = true;
    println!("Wallet: {}", wallet_name);
    println!("Balance: {}", token_balance);
    println!("Active: {}", is_active);
}
```

**Solana:**
Accounts store typed data. A token balance is always `u64` — negative balances don't exist on-chain. A public key is a fixed byte array. Types are not optional — the network enforces what data can exist in an account.

---

## Lesson 3 — Functions

**Goal:** Understand how Rust organizes executable logic. This is the building block of every Solana instruction.
**Outcome:** You can write functions with typed parameters and return values, call them correctly, and understand that a Solana instruction is at its core a function call.
**Builds on:** Lessons 1–2 (variables, types)
**Unlocks:** Lesson 4 (control flow inside functions), Lesson 5 (methods on structs)

---

**Learn:**
- `fn` — how to define a function
- Parameters — typed inputs
- Return values — declared with `->`, last expression is returned (no `return` needed)
- Calling functions from `main`

**Watch:**
- Rust Functions Tutorial *(search: "rust functions tutorial" — any clear beginner video)*

**Build:**
```rust
fn transfer(amount: u64, fee: u64) -> u64 {
    amount - fee   // last expression = return value, no semicolon
}

fn main() {
    let net = transfer(1000, 25);
    println!("Net amount: {}", net);
}
```

**Solana:**
Every instruction in a Solana program is a function. When an agent calls your payment program, it is calling a Rust function with an accounts list and instruction data. The `fn` keyword you write today is the same pattern you'll use to define `accept_payment`, `release_funds`, and every other on-chain action.

---

## Lesson 4 — Conditionals + Loops

**Goal:** Teach programs how to make decisions and repeat actions. Every payment program validates conditions before executing.
**Outcome:** You can write `if`/`else`, `loop`, `while`, and `for` in Rust, and build a payment validation system that rejects invalid transfers.
**Builds on:** Lessons 1–3 (variables, types, functions)
**Unlocks:** Lesson 6 (match — the more powerful conditional), Lesson 8 (error handling)

---

**Learn:**
- `if` / `else` — conditional branching (it's an expression in Rust — can return a value)
- `loop` — infinite loop with `break`
- `while` — condition-based loop
- `for` — iterate over a range or collection

**Watch:**
- [Rust Control Flow Tutorial](https://www.youtube.com/watch?v=0jI-AlWEwYI)

**Build:**
```rust
fn validate_transfer(balance: u64, amount: u64) -> bool {
    if amount > balance {
        println!("Rejected: insufficient funds");
        false
    } else {
        println!("Approved");
        true
    }
}

fn main() {
    validate_transfer(1000, 500);   // Approved
    validate_transfer(1000, 1500);  // Rejected
}
```

**Solana:**
Every Solana program validates before it executes. Does the signer have authority? Is the balance sufficient? Is the account the right type? All of that is `if`/`else` logic. A payment program that skips validation is a program that can be exploited.

---

## Lesson 5 — Structs

**Goal:** Model real-world data as structured objects. Accounts on Solana are structs stored on-chain — this is the most directly transferable concept in the entire course.
**Outcome:** You can create a struct with named fields, add methods using `impl`, and understand that every piece of state in a Solana program is a struct serialized into an account.
**Builds on:** Lessons 1–4 (variables, types, functions, control flow)
**Unlocks:** Lesson 6 (enums extend structs), Lesson 7 (ownership of struct data), all of Phase 2

---

**Learn:**
- Struct definition — name, fields, types (the blueprint)
- `impl` blocks — add methods to a struct
- `self` — refers to the struct instance (like `this` in JavaScript)
- Associated functions vs methods

**Watch:**
- Rust Structs Explained *(search: "rust structs explained beginner")*

**Build:**
```rust
struct Wallet {
    owner: String,
    balance: u64,
}

impl Wallet {
    fn deposit(&mut self, amount: u64) {
        self.balance += amount;
    }
    fn withdraw(&mut self, amount: u64) -> bool {
        if amount > self.balance {
            println!("Rejected: insufficient funds");
            false
        } else {
            self.balance -= amount;
            true
        }
    }
}

fn main() {
    let mut w = Wallet { owner: String::from("Alice"), balance: 500 };
    w.deposit(200);
    w.withdraw(100);
    println!("Final balance: {}", w.balance);
}
```

**Solana:**
This is the critical lesson. When you define an account in Anchor: `#[account] pub struct PaymentAccount { ... }` — that IS a Rust struct. The fields you define are stored on-chain. The methods you add are the actions your program can perform on that account's data. This lesson is the bridge between Rust and Solana.

---

## Lesson 6 — Enums + Match

**Goal:** Represent things that can be in exactly one of several states and handle every state explicitly. This is how payment status and program instructions are modeled in Solana.
**Outcome:** You can define an enum with named variants, use `match` to handle every case without gaps, and understand that Anchor routes instructions using this same pattern.
**Builds on:** Lesson 5 (enums can contain struct-like data)
**Unlocks:** Lesson 8 (Result and Option are built-in enums), Phase 2 instruction routing

---

**Learn:**
- Enum definition — a type that is one of several named options
- Variants can carry data (not just flags)
- `match` — handles every variant; compiler forces you to cover all cases. No silent failures.
- State transitions — modeling things that change between discrete states

**Watch:**
- Rust Enums and Pattern Matching *(search: "rust enums match tutorial")*

**Build:**
```rust
enum PaymentStatus {
    Pending,
    Completed,
    Failed(String),  // carries an error reason
}

fn describe(status: PaymentStatus) {
    match status {
        PaymentStatus::Pending => println!("Waiting for confirmation"),
        PaymentStatus::Completed => println!("Payment successful"),
        PaymentStatus::Failed(reason) => println!("Failed: {}", reason),
    }
}

fn main() {
    describe(PaymentStatus::Pending);
    describe(PaymentStatus::Completed);
    describe(PaymentStatus::Failed(String::from("Insufficient funds")));
}
```

**Solana:**
Payment systems live on state transitions: Pending → Completed → Failed. Escrow programs use enums to track whether funds are locked, released, or refunded. Anchor's instruction router is essentially a match statement that reads the incoming instruction discriminator and routes to the correct handler. You will use enums in every non-trivial Solana program.

---

## Lesson 7 — Ownership + Borrowing

**Goal:** Understand Rust's memory model. The concept that makes Rust unique, safe, and the right choice for financial programs. The hardest lesson. Also the most important.
**Outcome:** You can explain ownership and borrowing in plain english, write functions that borrow data without taking it, use mutable references correctly, and understand how this maps to account permissions on Solana.
**Builds on:** All previous lessons — ownership applies to everything
**Unlocks:** All of Phase 2. You cannot safely write Solana programs without this.

---

**Learn:**
- Ownership — every value has exactly one owner; when the owner is done, the value is gone
- Move semantics — passing a value to a function transfers ownership (original is gone)
- Borrowing — lend with `&` without transferring ownership
- Mutable references — `&mut` allows changes, but only one mutable reference at a time
- Why this eliminates memory bugs without a garbage collector

**Watch:**
- [Rust Ownership Explained Clearly](https://www.youtube.com/watch?v=VFIOSWy93H0)
- Jon Gjengset on YouTube — Rust ownership deep dive *(for after the basics click)*

**Build:**
```rust
fn print_wallet(wallet: &String) {      // borrows — doesn't take ownership
    println!("Wallet: {}", wallet);
}

fn consume_wallet(wallet: String) {     // takes ownership — wallet is gone after
    println!("Consumed: {}", wallet);
}

fn main() {
    let wallet = String::from("ABC123");
    print_wallet(&wallet);              // wallet still usable after this
    consume_wallet(wallet);            // wallet moved here — can't use after
    // print_wallet(&wallet);          // COMPILE ERROR — try it, see what happens
}
```

**Solana:**
On Solana, accounts are passed into programs as references. Who can read them (`&AccountInfo`), who can write to them (`&mut AccountInfo`), and who signed the transaction — these are all expressions of the same ownership model. When Anchor validates account permissions, it is enforcing Rust's ownership rules at the blockchain level.

---

## Lesson 8 — Result + Error Handling

**Goal:** Handle failure explicitly. In financial programs, ignoring errors is not an option — a failed transaction that reports success is a catastrophic bug.
**Outcome:** You can use `Result<T, E>` and `Option<T>`, handle both with `match` and the `?` operator, and understand that every Solana instruction returns `ProgramResult` — which is `Result<(), ProgramError>`.
**Builds on:** Lesson 6 (Result and Option are enums), Lesson 7 (error propagation through owned data)
**Unlocks:** All of Phase 2 — every Solana instruction uses this pattern

---

**Learn:**
- `Result<T, E>` — operation succeeded (`Ok(value)`) or failed (`Err(error)`)
- `Option<T>` — value exists (`Some(value)`) or doesn't (`None`)
- `match` for explicit handling of both cases
- The `?` operator — "if this is Err, return it immediately"
- When to use Result vs Option

**Watch:**
- [Rust Error Handling Tutorial](https://www.youtube.com/watch?v=Az3jBd4xdF4)

**Build:**
```rust
fn transfer(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        Err(String::from("Insufficient funds"))
    } else {
        Ok(balance - amount)
    }
}

fn main() {
    match transfer(1000, 1500) {
        Ok(new_balance) => println!("New balance: {}", new_balance),
        Err(e) => println!("Transfer failed: {}", e),
    }

    match transfer(1000, 500) {
        Ok(new_balance) => println!("New balance: {}", new_balance),
        Err(e) => println!("Transfer failed: {}", e),
    }
}
```

**Solana:**
Every Solana program instruction returns `ProgramResult`. If your instruction fails — invalid signer, insufficient balance, unauthorized action — you return `Err(ProgramError::...)`. The network sees that error and rolls back the entire transaction. Nothing partial happens. Error handling is the safety net that makes on-chain payments safe.

---

---

# PHASE 2 — Solana Fundamentals

> Learn the network. Rust meets blockchain.
> Source: Solana docs + Anchor framework docs

---

## Lesson 9 — Solana Architecture

**Goal:** Build a mental model of how Solana works before writing a single line of Solana code.
**Outcome:** You can explain programs vs accounts, why Solana is fast, and draw the flow of a transaction from wallet to confirmation.
**Builds on:** All of Phase 1 (you need Rust mental models to understand how programs are structured)
**Unlocks:** Lesson 10 (accounts are the core primitive)

---

**Learn:**
- Programs — stateless code deployed on-chain (your compiled Rust binary)
- Accounts — where all data and funds live (separate from programs)
- Validators — the network nodes that process transactions
- Proof of History — Solana's timekeeping mechanism, why it's fast

**Watch:**
- Solana Architecture Overview *(search: "solana architecture explained" — Solana Foundation videos)*

**Build:**
Draw on paper or in a doc:
User clicks "pay" → what happens until payment is confirmed?
Label each step: wallet → transaction → instruction → program → account → validator → confirmation.

**Solana:**
This IS the Solana connection. This lesson is the map. Every lesson that follows is a room in the building — this gives you the blueprint so nothing is confusing when you walk in.

---

## Lesson 10 — Accounts

**Goal:** Understand Solana's core data model. Everything on Solana — balances, program state, token holdings — lives in accounts.
**Outcome:** You can explain what an account contains (lamports, data, owner, executable), who can read vs write, and why programs need accounts passed in at call time.
**Builds on:** Lesson 5 (accounts are structs stored on-chain), Lesson 9
**Unlocks:** Lesson 11 (transactions pass accounts in), Lesson 14 (PDAs are a special account type)

---

**Learn:**
- Account fields: `lamports` (SOL balance), `data` (arbitrary bytes), `owner` (which program controls it), `executable` (is it a program?)
- Account ownership — only the owner program can modify data
- System program — creates accounts, transfers SOL
- Rent — accounts must hold enough SOL to stay alive

**Watch:**
- Solana Accounts Explained *(search: "solana accounts explained")*

**Build:**
Look up a real account on [Solana Explorer](https://explorer.solana.com/?cluster=devnet) (devnet).
Identify: lamports, owner program, data field.
Write in plain english what each field means.

**Solana:**
This is the data model everything else sits on. If you don't understand accounts, nothing in Phase 2 makes sense.

---

## Lesson 11 — Transactions + Instructions

**Goal:** Understand how actions get submitted to Solana. A transaction is how your agent tells the network what to do.
**Outcome:** You can explain transaction vs instruction, why atomicity matters for payments, and what a transaction contains (accounts list, instruction data, signatures).
**Builds on:** Lesson 10 (accounts are what transactions operate on)
**Unlocks:** Lesson 12 (wallets sign transactions), Lesson 16 (your program receives instructions)

---

**Learn:**
- Transaction — a bundle of one or more instructions
- Instruction — calls a specific program with accounts and data
- Atomicity — all instructions succeed or all fail, nothing partial
- Fees — every transaction costs lamports (SOL) to process

**Watch:**
- Solana Transactions Deep Dive *(search: "solana transactions instructions explained")*

**Build:**
Use the Solana CLI to send a test transaction on devnet.
Find it on Solana Explorer. Identify: instructions, accounts, fee, result.

**Solana:**
Atomicity is what makes on-chain payments safe. A payment that partially succeeds is worse than one that fully fails. When your agent sends a payment, it submits a transaction — everything in that transaction succeeds together or fails together.

---

## Lesson 12 — Wallets + Keypairs

**Goal:** Understand how identity and authorization work on Solana. An agent that sends payments needs a keypair.
**Outcome:** You can generate a keypair, fund it on devnet, sign a transaction, and explain the difference between custodial and non-custodial agent designs.
**Builds on:** Lesson 11 (transactions must be signed)
**Unlocks:** Lesson 13 (Anchor uses program authority), Lesson 16 (agents sign programmatically)

---

**Learn:**
- Keypair — public key (address, share freely) + private key (sign, never share)
- Signatures — the network verifies transactions using the public key
- Signers — transactions must be signed by all required parties. Missing a signer = rejected.
- Custodial vs non-custodial — who holds the agent's key?

**Watch:**
- Solana Wallets and Keypairs *(search: "solana keypair wallet explained")*

**Build:**
```bash
solana-keygen new --outfile ~/my-keypair.json
solana config set --keypair ~/my-keypair.json
solana airdrop 2 --url devnet
solana balance --url devnet
```

**Solana:**
Every agent that sends payments needs a keypair to sign. Public key = the agent's identity on-chain. Private key = the agent's authority to act. This is how your payment agent will authorize transfers programmatically.

---

## Lesson 13 — Anchor Framework

**Goal:** Learn the framework that makes writing Solana programs in Rust practical. Anchor removes the boilerplate so you can focus on logic.
**Outcome:** You can create an Anchor project, write a basic instruction handler, and understand what Anchor generates automatically (account validation, serialization, error handling).
**Builds on:** All of Phase 1 + Lessons 9–12
**Unlocks:** Lessons 14–16 (PDAs, tokens, and payments all use Anchor)

---

**Learn:**
- `#[program]` — marks the module containing your instructions
- `#[derive(Accounts)]` — defines which accounts an instruction needs
- `#[account]` — marks a struct as on-chain account data
- Context (`ctx`) — carries all the accounts into your instruction handler
- What Anchor generates vs what you write (you write business logic, Anchor writes plumbing)

**Watch:**
- Anchor Framework Tutorial *(search: "anchor framework solana tutorial")*

**Build:**
```bash
anchor init hello_payment
cd hello_payment
anchor build
anchor deploy --provider.cluster devnet
```
Write one instruction: `initialize` that logs "Payment program ready."
Call it from the Anchor test file.

**Solana:**
Anchor removes the boilerplate. You write business logic. Anchor writes the validation, serialization, and error handling automatically.

---

## Lesson 14 — PDAs (Program Derived Addresses)

**Goal:** Understand how programs can control accounts without a private key. This is how payment programs hold funds trustlessly — no human has the key, the program logic controls everything.
**Outcome:** You can explain what a PDA is, derive one using `find_program_address`, create a PDA account in Anchor, and understand why PDAs are the correct way to hold funds in a payment agent.
**Builds on:** Lesson 10 (accounts), Lesson 13 (Anchor)
**Unlocks:** Lesson 15 (token accounts use PDAs), Lesson 16 (treasury is a PDA)

---

**Learn:**
- PDA — an account address derived from a program ID and seeds; no private key exists for it
- Seeds — the inputs used to derive the address (e.g. a user pubkey, a string)
- Bump — ensures the address lands off the elliptic curve (so no private key can exist)
- `find_program_address` — how to derive a PDA in code
- Signing with a PDA — the program signs on its behalf, not a human

**Watch:**
- Solana PDAs Explained *(search: "solana PDA program derived address explained")*

**Build:**
Add a PDA treasury account to your Anchor program.
Write an instruction that moves SOL from a user into the PDA.
Verify the SOL arrived on Solana Explorer.

**Solana:**
Your payment agent needs somewhere to hold funds between when a user pays and when the agent releases them. That place is a PDA. The program holds the funds. The program releases them. No human private key is ever involved. This is trustless custody.

---

## Lesson 15 — SPL Tokens + USDC

**Goal:** Understand how non-SOL tokens work on Solana. Most real payment apps use USDC, not raw SOL.
**Outcome:** You can explain SPL tokens and token accounts, and write an Anchor instruction that transfers USDC.
**Builds on:** Lesson 14 (token accounts are PDAs owned by the token program)
**Unlocks:** Lesson 16 (payment program accepts USDC)

---

**Learn:**
- SPL Token program — Solana's standard for fungible tokens (USDC, BONK, etc.)
- Mint — the token definition (what the token is)
- Token account — holds a specific token balance for a specific wallet; each wallet needs one per token
- `transfer` — how to move tokens between token accounts
- Associated token account — the standard way wallets hold tokens

**Watch:**
- SPL Tokens Solana Tutorial *(search: "solana spl token tutorial anchor")*

**Build:**
On devnet, create a USDC token account.
Write an Anchor instruction that transfers USDC from a user's token account to your program's token account.

**Solana:**
If your agent accepts USDC it needs a token account for USDC. SPL tokens are the payment rails. SOL is the gas. Most production payment agents deal in USDC, not raw SOL.

---

## Lesson 16 — Escrow + Payment Systems

**Goal:** Build the thing. Everything from Lessons 1–15 comes together into a working payment program that an agent can call.
**Outcome:** A deployed Anchor program with `accept_payment`, `release_payment`, and `refund`. You can call it from a client. An agent can call it programmatically.
**Builds on:** All 15 previous lessons.
**Unlocks:** Building agents. This is the outcome.

---

**Learn:**
- Escrow pattern — funds move in, conditions are checked, funds move out. Program enforces conditions.
- Releasing funds — how the program sends to the recipient
- Refund logic — how the program returns funds to the sender
- Client integration — TypeScript client calling your Rust program
- Agent integration — wrapping the client in an agent loop

**Watch:**
- Solana Escrow Tutorial *(search: "solana escrow anchor tutorial")*

**Build:**
Full escrow program. Test all three flows on devnet:
```
Flow 1: User sends USDC → locked in PDA treasury
Flow 2: Condition met → agent calls release → USDC to recipient
Flow 3: Condition fails → agent calls refund → USDC back to sender
```
Confirm all three on Solana Explorer.

**Solana:**
This IS the payment agent. Done.

---

---

# Course Completion

When all 16 lessons are done you can:

- [ ] Write Rust from scratch — functions, structs, enums, error handling
- [ ] Explain ownership and borrowing to a non-technical person
- [ ] Deploy an Anchor program to Solana devnet
- [ ] Write a program that accepts SOL and USDC into a PDA
- [ ] Write a client that calls your program
- [ ] Build an agent loop that triggers payments programmatically
- [ ] Explain all of it clearly enough to post about it daily

**16 lessons. 16 Instagram posts. 2 YouTube summaries. One deployed program.**
