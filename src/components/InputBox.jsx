import React from 'react';
import CustomDropdown from './CustomDropdown';

const InputBox = ({
    label='',
    amount,
    changeAmount,
    currencies,
    selectCurrency,
    changeCurrency,
    isDisabled=false,
    placeholder='',
}) => {
    return (
        <div className="bg-white/10 backdrop-blur-lg border border-white/15 rounded-2xl p-6 mb-4 w-full max-w-md z-5">
            <div className="flex justify-between items-center mb-5">
                <span className="text-white/70 text-base font-medium">{label}</span>
                <span className="text-white/50 text-sm font-normal">Currency Type</span>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex-1 relative flex items-center">
                    <input
                        type="number"
                        className="bg-transparent border-none text-white text-2xl font-semibold w-full outline-none placeholder:text-white/30"
                        placeholder={placeholder}
                        value={amount === 0 ? '' : parseFloat(amount)}  
                        onChange={(e)=> changeAmount && changeAmount(Number(e.target.value))}
                        disabled={isDisabled}
                    />
                </div>
                <div className="relative">
                    <CustomDropdown
                    currencies={currencies}
                    selectCurrency={selectCurrency}
                    changeCurrency={(currency) => changeCurrency(currency)}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 text-xs pointer-events-none">▼</span>
                </div>
            </div>
        </div>
    );
};

export default InputBox;
