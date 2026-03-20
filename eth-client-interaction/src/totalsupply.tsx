import { useAccount, useReadContract } from "wagmi"
import { ABI } from "./abi"
import type { Address } from "viem"

export function TotalSupply(){

    const { address }=useAccount()

    const { data, isLoading, error}=useReadContract({
        address:"0xdac17f958d2ee523a2206206994597c13d831ec7",
        abi:[
                   {
    "constant": true,
    "inputs": [
      {
        "name": "who",
        "type": "address"
      }
    ],
    "name": "balanceOf",
    "outputs": [
      {
        "name": "",
        "type": "uint256"
      }
    ],
    "payable": false,
    "stateMutability": "view",
    "type": "function"
  }
        ],
        functionName:'balanceOf',
        args:[address?.toString() as Address ]
    })

    return <div>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {data && <p>Total : {data.toString()}</p>}
    </div>
}