"use client";
import React, { useId } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "./ui/AnimatedModal";
import Dropdown from "./Dropdown";
import Tooltip from "./Tooltip";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { chains, tokens } from "@/data/tokenData";
import { useTokenBalance } from "@/hooks/useTokenBalance";
import { useTokenStore } from "@/stores/tokenNetworkStore";
import Image from "next/image";

export function AnimatedModalDemo() {
  const {isConnected} = useAccount();
  const { dropDownStateNetwork,setDropDownStateNetwork,dropDownStateToken, setDropDownStateToken,selectedNetwork, selectedToken } = useTokenStore();

  const { balance} = useTokenBalance(selectedNetwork, selectedToken);

  const networkFee = 0.0017;
  const networkLabelId = useId();
  const tokenLabelId = useId();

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
                  <p className="text-[14px]" id={networkLabelId}>Network</p>
                  <Dropdown chains={chains} isNetwork={true} value={dropDownStateNetwork} setValue={setDropDownStateNetwork} labelId={networkLabelId} />
                  <span className="flex justify-start items-center gap-2" role="group" aria-labelledby={networkLabelId}>
                  {chains.map((chain)=>(<button type="button" key={chain.name} aria-pressed={chain.name === dropDownStateNetwork?.name} className="flex justify-center w-auto px-2 py-2 bg-gray-600 text-[10px] text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white mt-2"
                  onClick={()=>{setDropDownStateNetwork(chain)}}
                  >
                  <span className='flex gap-1 items-center'>
                  <Image src={chain.logo} alt="" width={12} height={12} />
                  {chain.name}
                  </span>
                </button>))}
                </span>
                </span>
                <span className="my-6">
                  <p className="text-[14px]" id={tokenLabelId}>Token</p>
                  <Dropdown chains={tokens} value={dropDownStateToken} setValue={setDropDownStateToken} labelId={tokenLabelId}/>
                  <span className="flex justify-start items-center gap-2" role="group" aria-labelledby={tokenLabelId}>
                  {tokens.map((token)=>(<button type="button" key={token.name} aria-pressed={token.name === dropDownStateToken?.name} className="flex justify-center w-auto px-2 py-2 bg-gray-600 text-[10px] text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white mt-2"
                  onClick={()=>{setDropDownStateToken(token)}}
                  >
                  <span className='flex gap-1 items-center'>
                  <Image src={token.logo} alt="" width={12} height={12} />
                  {token.name}
                  </span>
                </button>))}
                </span>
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
                  <p className="text-[14px]">{networkFee}</p>
                  </span>
          </ModalContent>
          <ModalFooter className="gap-4 text-[14px]">
            {!isConnected && (<ConnectButton/>)}
            {isConnected &&(<button className="flex justify-center w-full px-4 py-2 bg-gray-600 text-[16px] font-manrope text-white focus:outline-none"
            disabled={networkFee > Number(balance)}
              >
              {networkFee > Number(balance) ? "Insufficient balance": "Deposit"}
            </button>) }
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}
