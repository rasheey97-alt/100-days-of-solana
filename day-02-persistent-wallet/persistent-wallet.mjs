import solanaWeb3 from "@solana/web3.js";
import fs from "fs";

const { Keypair, Connection, clusterApiUrl } = solanaWeb3;

// Connect to Solana Devnet
const connection = new Connection(
  clusterApiUrl("devnet"),
  "confirmed"
);

let wallet;

// Check if wallet already exists
if (fs.existsSync("wallet.json")) {

  // Load existing wallet
  const secretKey = Uint8Array.from(
    JSON.parse(fs.readFileSync("wallet.json"))
  );

  wallet = Keypair.fromSecretKey(secretKey);

  console.log("Existing wallet loaded.");

} else {

  // Create new wallet
  wallet = Keypair.generate();

  // Save wallet locally
  fs.writeFileSync(
    "wallet.json",
    JSON.stringify(Array.from(wallet.secretKey))
  );

  console.log("New wallet created and saved.");
}

// Show wallet address
console.log("\nWallet Address:");
console.log(wallet.publicKey.toString());

// Check balance
const balance = await connection.getBalance(
  wallet.publicKey
);

console.log("\nBalance:");
console.log(balance / 1000000000, "SOL");