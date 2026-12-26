# Deploying a token at Byzantium's first Ethereum workshop

> An evening at ÉTS with the blockchain club: write a small ERC-20 contract, deploy it on a test network, trade tokens around the room.

- HTML page: https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/byzantium-solidity-ethereum-workshop/index.md
- Published: 2024-03-04
- Updated: 2026-12-24
- Tags: Byzantium, Solidity, Ethereum, Conference, Education
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



In March 2024, Byzantium, the blockchain club at ÉTS, held its first workshop on Ethereum. I followed along and left with [a token of my own](https://sepolia.etherscan.io/token/0xb9fa1c1e4ed54ffb3fc2a73a6a18657521df21e2) on a public test network. The contract itself was the easy part.

## Start in the browser

Khalil Anis Zabat organised and led the evening for a mixed room, from complete beginners to more advanced developers. We started in [Remix](https://remix.ethereum.org/), an editor that compiles and deploys from a browser tab, so everyone had something running before anyone had to install a tool. The same contract then moved to a local editor, closer to how a project is really built.

![Presenter beside a projected code editor in an ÉTS classroom, with participants following on their laptops](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/live-demo.jpg "The contract on the big screen during the demo.")

## Ten lines, most of them borrowed

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor() ERC20("MyToken", "MTK") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }
}
```

You choose a name, a symbol and how many tokens to create. The transfers, balances and approvals come from [OpenZeppelin](https://docs.openzeppelin.com/contracts), a shared library of contracts. When code holds value and cannot be edited after it is published, inheriting a version that many others have already examined is the sensible choice.

Two things in those lines are worth slowing down for. ERC-20 is a shared list of functions, such as "what is this address's balance?" and "send this amount". A wallet that knows the list can show any token that follows it, including one made ten minutes ago in a classroom.

The other is `1000000 * 10 ** decimals()`. The contract only handles whole numbers, so amounts are stored in tiny units, the way a bank could store cents instead of dollars. An ERC-20 token has 18 decimals by default, so one token is written as a 1 followed by 18 zeros. The line creates a million of them and gives them all to `msg.sender`, the person who deploys.

A token, then, is a table inside the contract. No coin travels anywhere. If I send 5 to the person beside me, two lines change:

| Address | Before | After |
| --- | --- | --- |
| Mine | 1,000,000 | 999,995 |
| My neighbour's | 0 | 5 |

## The messy part is everything around it

The rest was plumbing: a MetaMask wallet, test currency from a faucet, a connection to the Sepolia network, one more confirmation to approve. Sepolia works like Ethereum with money that is worth nothing, so a failed transaction costs only patience.

**Who does what, from the editor to the token**

```text
actors: Me | Editor | MetaMask | Sepolia
Me -> Editor: Deploy
Editor -> MetaMask: Here is a transaction to sign
MetaMask -> Me: Shows the fee and asks
Me --> MetaMask: Confirm
MetaMask -> Sepolia: Signed transaction, with the contract
Sepolia --> Editor: The address of the new contract
== Sending tokens to a neighbour
Me -> MetaMask: 5 tokens, to this address
MetaMask -> Sepolia: Signed call to the contract
Sepolia -> Sepolia: The contract updates its two lines
```

The editor never holds the key to the wallet. It prepares a transaction, and only MetaMask can sign it, which is why there is always one more button to press.

Then we copied contract addresses and sent tokens to each other. Solidity had been syntax until that moment. Seeing my transaction on a block explorer, with a sender, a receiver, a fee and a block number, is what made the rest click.

You can run the same exchange here. Send 5 tokens to your neighbour, then have her send one back. After that, try to break something: too many tokens, your own address, or the box that forgets the 18 zeros.

Two different guards are at work. The contract looks only at its table: is the balance large enough, and is there somebody at the other end? The network wants its fee, called gas, paid in ether, and takes it [even when the transaction fails](https://ethereum.org/developers/docs/gas/). That is why a neighbour with tokens but no test ether is stuck, and why the evening needed a faucet.

The questions afterwards were good ones. Why does an endless loop fail? Because every step costs gas, and it runs out. Where do you store an image? Usually somewhere else, with only its address or hash on the chain, because storage there is expensive.

![Six people in front of the blackboard beside the slide titled Workshop sur Solidity (Ethereum)](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/group.jpg "Some of the group at the end of the evening.")

The club said it wanted to continue with other kinds of tokens and more advanced techniques. I would keep the format: a working result in the browser first, and the professional setup second. The club's own recap is on [LinkedIn](https://www.linkedin.com/posts/antoineboucher12_retour-sur-notre-tout-premier-workshop-activity-7173128307155156992-tQy4), in French.

## What came next: a grand prize

Later in 2024 I joined the Byzantium team at [ZK Hack Montréal](https://zkhack.dev/), a hackathon about zero-knowledge proofs. The idea behind them is to prove that something is true without showing the data that makes it true.

A classic example needs two balls, one red and one green. A friend who cannot tell those colours apart thinks they are identical, and you want to prove they are not. Your friend hides them behind their back, swaps them or not, and shows them again. You say whether they were swapped.

A liar would guess right half of the time, so once proves little. Twenty right answers in a row would happen by luck about once in a million tries. Your friend is now convinced that the balls differ, and still doesn't know which one is red.

We built zkAds. It finds the right audience for an ad without telling the platform who those people are. NovaNet, one of the sponsors, gave it their grand prize.

![Slide listing the NovaNet winners, with zkAds by Byzantium ETS under Grand Prize](https://antoineboucher.info/CV/blog/posts/byzantium-solidity-ethereum-workshop/images/zk-hack-winners.webp "The NovaNet winners on the big screen, with zkAds under the grand prize.")

