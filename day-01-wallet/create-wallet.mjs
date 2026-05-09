// import solanaWeb3 from "@solana/web3.js";

// const { Keypair } = solanaWeb3;

// // Generate new wallet
// const wallet = Keypair.generate();

// console.log("Wallet Address:");
// console.log(wallet.publicKey.toString());

// console.log("\nSecret Key:");
// console.log(wallet.secretKey);

import solanaWeb3 from "@solana/web3.js";

const { Keypair, Connection, clusterApiUrl } = solanaWeb3;

// Connect to Solana Devnet
const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

// Generate wallet
const wallet = Keypair.generate();

console.log("Wallet Address:");
console.log(wallet.publicKey.toString());

// Check balance
const balance = await connection.getBalance(wallet.publicKey);

console.log("\nBalance:");
console.log(balance / 1000000000, "SOL");