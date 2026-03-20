import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { config } from './config'
import { WalletOptions } from './wallet-option'
import { TotalSupply } from './totalsupply'
import { WriteUsdt } from './allowUsdt'

const queryClient = new QueryClient()

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {/** ... */}
        <WalletOptions/>
        <TotalSupply/>
        <WriteUsdt/>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
