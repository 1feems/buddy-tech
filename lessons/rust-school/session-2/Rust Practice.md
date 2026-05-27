# Daily Rust Practice Workflow

This is the normal workflow after you already created your `rust-practice` project.

## Nano Editor Key Legend

When using the `nano` editor, these are the most important keys to remember.

| Action | Keys | Meaning |
|---|---|---|
| Save file | `Control + O` | Save your changes |
| Confirm save | `Enter` | Confirm the filename |
| Exit nano | `Control + X` | Leave the editor |
| Move cursor | Arrow Keys | Move around the file |
| Delete text | Backspace/Delete | Remove text normally |
---

# What You Are Doing

Every practice session follows the same workflow:

1. Open your Rust project folder
2. Open the Rust file
3. Write code
4. Save the file
5. Exit nano
6. Run the Rust program

---
# Step 1: Open Terminal

Open the `Terminal` app on your Mac.

You should see something like:

    MacBook:~ username$

This is where you type commands.

---

# Step 2: Open Your Rust Practice Folder

Type this exactly:

```text
cd ~/rust-practice
```

Then press Enter.

What this means:
- `cd` = change directory
- `~` = your Home folder
- `rust-practice` = your Rust project folder

This command tells Terminal:

> "Go into my Rust practice folder."

What should happen
After you press Enter, Terminal should show a new line similar to this:

MacBook:rust-practice username$
Look for this part:

rust-practice
If you see rust-practice in the Terminal line, you are now inside your Rust practice folder and ready for Step 3.

If you see an error
If Terminal says:

No such file or directory
your rust-practice folder has not been created in your Home folder yet.

---

## Step 3: Open Your Rust Practice File

Type this exactly:

```text
nano src/main.rs
```

Then press Enter.

What this means:
- `nano` = open the text editor
- `src/main.rs` = the Rust file you will edit

You are now inside your Rust practice file.

You can type Rust code directly into this file.

---

# Step 4: Write Your Rust Code

Example:

```rust
fn main() {
    println!("Hello, Rust!");
}
```

What this means:
- `fn main()` = the starting point of your Rust program
- `println!()` = print text to the screen

Anything inside the `{ }` runs when you use:

```text
cargo run
```

---

# Step 5: Save Your File

IMPORTANT:
If you do not save, Rust will run the OLD version of the file.

To save:
- Hold the `Control` key
- While holding it, press `O`

Like this:

    Control + O

`O` stands for:
> "Write Out" (save file)

Nano will ask for the filename.

Just press:

    Enter

This confirms the save.

---

# Step 6: Exit Nano

To leave the editor:
- Hold the `Control` key
- While holding it, press `X`

Like this:

    Control + X

This closes nano and returns you to Terminal.

---

# Step 7: Run Your Rust Code

Type this exactly:

```text
cargo run
```

Then press Enter.

What this does:
1. checks your Rust code for mistakes
2. builds the program
3. runs the program

If your code works, you will see the output in Terminal.

Example:

    Hello, Rust!

---

# The Beginner Rust Workflow

Every practice session is basically:

## Open your project folder

```text
cd ~/rust-practice
```

## Open your Rust file

```text
nano src/main.rs
```

## Save your file

    Control + O

Then:

    Enter

## Exit nano

    Control + X

## Run your code

```text
cargo run
```

That is the core beginner Rust workflow.

---

# Important Beginner Mistakes

## Forgetting to save

If you forget:

    Control + O

then Rust runs the old code instead of your new code.

---

## Typing markdown formatting into Terminal

Only type the command itself.

Correct:

```text
cargo run
```

Wrong:

    ```text
    cargo run
    ```

---

# Resetting Your Practice File

If your file becomes messy and you want a clean empty Rust file again, type this:

```text
printf 'fn main() {\n\n}\n' > src/main.rs
```

Then reopen it:

```text
nano src/main.rs
```

This gives you a clean empty Rust file again.
