
import * as React from 'react'
import { useAccount, useConnect, useConnectors, useDisconnect } from 'wagmi'

export function WalletOptions() {
  const { connect } = useConnect()
  const connectors = useConnectors()

  const {address}=useAccount();
  const {disconnect}=useDisconnect();

  if(address){
    return <div>
        you are connected {address}
        <button onClick={()=>{disconnect()}}>disconnect</button>
    </div>
  }

  return connectors.map((connector) => (
    <button key={connector.uid} onClick={() => connect({ connector })}>
      {connector.name}
    </button>
  ))
}