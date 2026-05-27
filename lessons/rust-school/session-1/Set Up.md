# First Time Rust Setup for Beginners (Mac Terminal)

This guide is for someone who has NEVER created a Rust practice folder before.

The goal is to:
1. Create a Rust practice project
2. Open the Rust code file
3. Write Rust code
4. Run the code

After this setup, you will reuse the same folder every day.

---

# Step 1: Open Terminal

Open the `Terminal` app on your Mac.

You can find it by:
- Pressing `Command + Space`
- Typing `Terminal`
- Pressing Enter

You should see something like:

    MacBook:~ username$

This is normal.

Terminal is a place where you type commands to control your computer.

---

# Step 2: Check That Rust Is Installed

Type this exactly:
cargo --version


Then press Enter.

If Rust is installed, you will see something like:

    cargo 1.95.0

This means Rust is ready.

If you see:

    command not found

then Rust is not installed yet.

---

# Step 3: Create Your Rust Practice Folder

Type this exactly:
cargo new rust-practice


Then press Enter.

What this command does:
- creates a new folder called `rust-practice`
- adds Rust starter files inside it
- prepares everything needed for Rust practice

You only do this ONCE.

---

# Step 4: Move Into Your Rust Folder

Type this exactly:
cd ~/rust-practice


Then press Enter.

What this means:
- `cd` = change directory (go into folder)
- `~` = your Home folder
- `rust-practice` = your Rust project folder

This command tells Terminal:

> "Go into my Rust practice folder."

---

# Step 5: Open The Rust Code File

Type this exactly:
nano src/main.rs


Then press Enter.

What this does:
- opens a text editor called `nano`
- opens the Rust file called `main.rs`

`nano` is just a simple text editor inside Terminal where you write code.

You will probably see this starter code:

```rust
fn main() {
    println!("Hello, world!");
}
```

---

# Step 6: Replace The Starter Code

Delete the old code and type this:

```rust
fn main() {
    println!("Hello, Rust!");
}
```

What this code means:
- `fn main()` = the starting point of your Rust program
- `println!()` = print text to the screen

---

# Step 7: Save Your File

Press:

    Control + O

Then press:

    Enter

This saves your Rust code.

Think of it like pressing Save in Google Docs.

---

# Step 8: Exit Nano

Press:

    Control + X

This closes the editor and returns you to Terminal.

---

# Step 9: Run Your Rust Program

Type this exactly:
cargo run

Then press Enter.

What this does:
1. checks your Rust code for errors
2. builds the program
3. runs the program

If everything worked, you should see:

    Hello, Rust!

That means your Rust program ran successfully.

---

# Your Daily Rust Practice Workflow

After the first setup, you DO NOT create the project again.

Every day you only do these steps.

## Open your Rust folder
cd ~/rust-practice


## Run your Rust code
cargo run


That is the core beginner Rust workflow.

---

# Important Notes

## Do NOT type markdown formatting into Terminal

Only type the actual command.

Correct:
cd ~/rust-practice


Wrong:

    ```text
    cd ~/rust-practice
    ```

---

# If Terminal Says "No such file or directory"

It means Terminal cannot find your Rust folder.

This usually means:
- the folder was never created
- or the folder exists somewhere else

To search for it, type:

````text
find ~ -type d -name "rust-practice"
Then press Enter.

This searches your computer for the Rust practice folder.
