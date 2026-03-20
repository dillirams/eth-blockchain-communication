import { useWriteContract } from "wagmi"

export function WriteUsdt(){
    const { writeContract} =useWriteContract()

    async function  write() {
        writeContract({
            address:"0xdac17f958d2ee523a2206206994597c13d831ec7",
            abi:[
                 {
    "constant": false,
    "inputs": [
      {
        "name": "_spender",
        "type": "address"
      },
      {
        "name": "_value",
        "type": "uint256"
      }
    ],
    "name": "approve",
    "outputs": [],
    "payable": false,
    "stateMutability": "nonpayable",
    "type": "function"
  }
            ],
            functionName:"approve",
            args:["0x7Ae9A7932A8D9D78fDB17C32B577cF08a344D502", BigInt(1)]
        })
    }
return <div>
    <button onClick={write}>approve</button>
</div>
}