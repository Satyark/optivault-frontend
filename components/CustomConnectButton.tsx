import { ConnectButton } from '@rainbow-me/rainbowkit';
import React from 'react'

const CustomConnectButton = () => {
  return (
    <ConnectButton.Custom>
    {({
      account,
      chain,
      openAccountModal,
      openChainModal,
      openConnectModal,
      mounted,
    }) => {
      return (
        <button
          style={{
            fontFamily: 'Ethnocentric, sans-serif',
            // fontSize: '16px',
            fontWeight: 'bold',
          }}
          className="bg-[#15fe86] text-black px-6 py-3 mr-4 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-[10px] md:text-[12px]"
          onClick={openConnectModal}
        >
          Connect Wallet
        </button>
      );
    }}
  </ConnectButton.Custom>
  )
}

export default CustomConnectButton