import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'
import './App.css'

function App() {

  const [amount, setAmount] = useState(0)
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [selectFromCurrency, setSelectFromCurrency] = useState('USD')
  const [selectToCurrency, setSelectToCurrency] = useState('INR')

  const currencies = useCurrencyInfo();

  const swap = () => {
    setSelectFromCurrency(selectToCurrency)
    setSelectToCurrency(selectFromCurrency)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }
  const convertAmount = () => {
    let convertedValue=(currencies[selectToCurrency].value/currencies[selectFromCurrency].value)*amount;
    setConvertedAmount(convertedValue)
    console.log(convertedValue);
  }

  return (
    <>

      <div className='h-screen grid place-items-center' >
        <div className='flex flex-row items-center gap-7' >
          <InputBox
            label='From'
            amount={amount}
            changeAmount={(amount) => setAmount(amount)}
            currencies={Object.keys(currencies)}
            selectCurrency={selectFromCurrency}
            changeCurrency={(currency) => { setSelectFromCurrency(currency) }}
            placeholder='Enter Amount'
          />
          <button 
          className="w-full max-w-20 bg-[#4285f4] text-white border-none rounded-2xl px-4 py-4 text-lg font-semibold cursor-pointer transition-all duration-300 shadow-md hover:bg-[#3367d6] hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
          onClick={() => swap()}
          >
            SWAP
          </button>
          <InputBox
            label='From'
            amount={convertedAmount}
            currencies={Object.keys(currencies)}
            selectCurrency={selectToCurrency}
            changeCurrency={(currency) => { setSelectToCurrency(currency) }}
            isDisabled={true}
            placeholder='Enter Amount'
          />
        </div>
        <button 
        className="w-full max-w-md bg-[#4285f4] text-white border-none rounded-2xl px-6 py-4 text-lg font-semibold cursor-pointer transition-all duration-300 shadow-md hover:bg-[#3367d6] hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
        onClick={() => convertAmount()}
        >
          Convert {selectFromCurrency} to {selectToCurrency}
        </button>


      </div>

    </>
  )
}

export default App
