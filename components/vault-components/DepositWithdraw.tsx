import React, { useId, useState } from 'react'
import clsx from 'clsx';
import Dropdown from '../Dropdown'
import { chains } from '@/data/tokenData'
import Image from 'next/image';
import { useTokenStore } from '@/stores/tokenNetworkStore';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface DepositWithdrawProps {
  vaultName: string;
}

const DepositWithdraw: React.FC<DepositWithdrawProps> = ({ vaultName }) => {
  const { isConnected } = useAccount();
  const [mode, setMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');
  const { dropDownStateNetwork, setDropDownStateNetwork } = useTokenStore();

  const id = useId();
  const networkLabelId = `${id}-network`;
  const amountId = `${id}-amount`;
  const amountErrorId = `${id}-amount-error`;
  const unit = vaultName || 'usdc';

  // Digits with an optional decimal point, e.g. "10", "0.5", ".25".
  const isValidAmount = (v: string) => v === '' || /^(\d+\.?\d*|\.\d+)$/.test(v.trim());

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    // Clear an existing error as soon as it's fixed; don't raise new ones while typing.
    if (amountError && isValidAmount(e.target.value)) setAmountError('');
  };

  const handleAmountBlur = () => {
    setAmountError(isValidAmount(amount) ? '' : 'Enter a number, for example 10 or 0.5.');
  };

  // Visually the options look like the original buttons; underneath they are a native radio group,
  // so Tab reaches the group once and the arrow keys switch between Deposit and Withdraw.
  const modeOptionClass = clsx(
    'inline-block',
    'text-[16px]',
    'border',
    'border-gray-700',
    'border-opacity-70',
    'hover:border-white',
    'hover:cursor-pointer',
    'p-2',
    'text-white',
    'has-[:checked]:text-black',
    'has-[:checked]:bg-white',
    'has-[:focus-visible]:outline',
    'has-[:focus-visible]:outline-2',
    'has-[:focus-visible]:outline-offset-2',
    'has-[:focus-visible]:outline-white'
  );

  return (
    <div className="flex md:w-2/3 md:pr-[70px] flex-col border-t md:border-none border-gray-700">
      <div className="px-6 md:px-[30px] md:border-r md:border-b border-gray-700 border-opacity-70 xs:mr-4 md:mr-10 py-2 md:py-10">
        <div className="flex mt-4 justify-between">
          <fieldset>
            <legend className="sr-only">Transaction type</legend>
            <label className={modeOptionClass}>
              <input
                type="radio"
                name={`${id}-mode`}
                value="deposit"
                className="sr-only"
                checked={mode === 'deposit'}
                onChange={() => setMode('deposit')}
              />
              Deposit
            </label>
            <label className={modeOptionClass}>
              <input
                type="radio"
                name={`${id}-mode`}
                value="withdraw"
                className="sr-only"
                checked={mode === 'withdraw'}
                onChange={() => setMode('withdraw')}
              />
              Withdraw
            </label>
          </fieldset>
          <button className="text-[16px] border border-gray-700 border-opacity-70 hover:border-white hover:cursor-pointer p-2">
            Get {vaultName.split(' ')[0]}
          </button>
        </div>

        <span>
          <p className="text-[14px] mt-6" id={networkLabelId}>Network</p>
          <Dropdown chains={chains} isNetwork={true} value={dropDownStateNetwork} setValue={setDropDownStateNetwork} labelId={networkLabelId} />
          <span className="flex justify-start items-center gap-2" role="group" aria-labelledby={networkLabelId}>
            {chains.map((chain) => (
              <button
                type="button"
                key={chain.name}
                aria-pressed={chain.name === dropDownStateNetwork?.name}
                className="flex justify-center w-auto px-2 py-2 bg-gray-600 text-[10px] text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white mt-2"
                onClick={() => { setDropDownStateNetwork(chain); }}
              >
                <span className="flex gap-1 items-center">
                  <Image src={chain.logo} alt="" width={12} height={12} />
                  {chain.name}
                </span>
              </button>
            ))}
          </span>
        </span>

        <span>
          <span className="flex justify-between items-center mt-6">
            <label htmlFor={amountId} className="text-[14px]">
              Amount<span className="sr-only"> in {unit}</span>
            </label>
          </span>
          <input
            id={amountId}
            name="amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            enterKeyHint="done"
            value={amount}
            onChange={handleAmountChange}
            onBlur={handleAmountBlur}
            aria-invalid={amountError ? true : undefined}
            aria-describedby={amountErrorId}
            className="appearance-none flex justify-between w-full mt-2 px-4 py-2 bg-gray-600 text-[16px] font-manrope text-white focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white hover:border"
            placeholder={"0 " + unit}
          />
          <p id={amountErrorId} aria-live="polite" className={clsx('text-[12px] text-red-400', amountError && 'mt-1')}>
            {amountError}
          </p>
        </span>

        <span className="flex justify-center items-center mt-5 mb-5 md:mb-0.5 w-full">
          {!isConnected && (<ConnectButton />)}
          {isConnected && (
            <button className="bg-[#15fe86] text-black font-semibold px-8 py-2.5 -mr-6 transition duration-300 hover:bg-gray-500 hover:text-[#15fe86] text-sm">
            SUPPLY USDC
          </button>
          )}
        </span>
      </div>
    </div>
  );
};

export default DepositWithdraw;
