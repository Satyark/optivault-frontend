"use client";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "./ui/AnimatedModal";
import Dropdown from "./Dropdown";
import Tooltip from "./Tooltip";
import { useAccount, useBalance } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { chains, tokens } from "@/data/tokenData";
import { useTokenBalance } from "@/hooks/useTokenBalance";
import { useTokenStore } from "@/stores/tokenNetworkStore";

export function AnimatedModalDemo() {
  const {address,isConnected} = useAccount();
  const { selectedNetwork, selectedToken } = useTokenStore();

  const { balance} = useTokenBalance(selectedNetwork, selectedToken);


  return (
    <div className="flex items-center justify-start">
      <Modal>
        <ModalTrigger className="text-white group/modal-btn">
        <button className="bg-[#15fe86] text-black font-semibold px-8 py-3 -mr-6 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-sm">
          DEPOSIT NOW
        </button>
        </ModalTrigger>
        <ModalBody>
          <ModalContent>
                <h3 className="text-[24px]">Deposit</h3>
                <span className="mt-8">
                  <p className="text-[14px]">Network</p>
                  <Dropdown chains={chains} isNetwork={true}/>
                </span>
                <span className="my-6">
                  <p className="text-[14px]">Token</p>
                  <Dropdown chains={tokens}/>
                </span>
                <span className="my-6">
                  <span className="flex justify-between items-center">
                  <p className="text-[14px]">Amount</p>
                  <p className="text-[10px] md:text-[14px]">
                  {/* Available: {isLoading ? 'Loading...' : `${balance} ${selectedToken.toUpperCase()}`} */}
                    Available: {isConnected?  `${balance} ${selectedToken.toUpperCase()}`: "0"}
                    </p>
                  </span>
                  <input type="text" className="flex justify-between w-full mt-2 px-4 py-2 bg-gray-600 text-[16px] font-manrope text-white focus:outline-none hover:border" placeholder="0 USDC"/>
                </span>
                {/* <span className="flex justify-between items-center">
                  <Tooltip content="Derive allows you to pay network fees in the deposit token so that you don't need to fund your wallet with gas (ETH).">
                  <p className="text-[14px] underline cursor-pointer">Fee Token</p>
                  </Tooltip>
                  <p className="text-[14px]">USDC/USDT</p>
                </span> */}
                <span className="flex justify-between items-center mt-2">
                  <p className="text-[14px]">Network Fee</p>
                  <p className="text-[14px]">...</p>
                  </span>
          </ModalContent>
          <ModalFooter className="gap-4 text-[14px]">
            {!isConnected && (<ConnectButton/>)}
            {isConnected &&(<button className="flex justify-center w-full px-4 py-2 bg-gray-600 text-[16px] font-manrope text-white focus:outline-none hover:border"
              >
              Enter Amount
            </button>) }
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}
