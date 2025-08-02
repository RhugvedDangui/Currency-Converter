import { useState, useId } from 'react';

const CustomDropdown = ({
  currencies = [],
  selectCurrency = "",
  changeCurrency,
}) => {
  const [open, setOpen] = useState(false);
  const uniqueId = useId();

  return (
    <div className="relative min-w-[120px] z-[9999]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full bg-white/10 border border-white/20 rounded-xl text-white text-base font-medium px-4 pr-10 py-3 text-left relative backdrop-blur-md"
      >
        {selectCurrency || 'Select'}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 text-xs pointer-events-none">▼</span>
      </button>

      {open && (
        <ul className="absolute z-[9999] mt-2 w-full bg-white/10 border border-white/20 rounded-xl text-white text-base shadow-lg max-h-60 overflow-auto backdrop-blur-md">
          {currencies.map((currency, index) => (
            <li
              key={`${uniqueId}-${index}`}
              onClick={() => {
                changeCurrency && changeCurrency(currency);
                setOpen(false);
              }}
              className="px-4 py-2 cursor-pointer hover:bg-white/15"
            >
              {currency}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropdown;
