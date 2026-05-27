fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    const LAMPORTS_PER_SOL: u64 = 1_000_000_000;

    let accounts = vec![
        ("alice", 5000_u64),
        ("bob", 2500_u64),
        ("carol", 0_u64),
    ];

    for (name, balance) in accounts {
        print_account(name, balance);
    }
}
