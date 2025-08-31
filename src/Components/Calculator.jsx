import React, { useState } from 'react'

const Calculator = () => {
  const [val, setVal] = useState("0")

  function appendNumber(num) {
    if (val === "0") {
      setVal(String(num))
    } else {
      setVal(val + String(num))
    }
  }

  return (
    <div className="flex justify-center items-center h-screen bg-black"> 
       
      <div className="w-[90vw] h-[80vh] p-4 bg-amber-100 rounded-xl sm:w-[80vw] md:w-[50vw] lg:w-[25vw]">
        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-700">
          Calculator
        </h1>
        {/* Display */}
        <div className="text-black text-4xl sm:text-5xl text-right p-2 bg-white rounded-lg mb-4 shadow">
          {val}
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-5 m-3">
          <button onClick={() => setVal("0")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-300 rounded-full">C</button>
          <button onClick={() => appendNumber("**")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-300 rounded-full">**</button>
          <button onClick={() => appendNumber("%")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-300 rounded-full">%</button>
          <button onClick={() => appendNumber("/")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-orange-300 rounded-full">/</button>

          <button onClick={() => appendNumber(8)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">8</button>
          <button onClick={() => appendNumber(7)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">7</button>
          <button onClick={() => appendNumber(9)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">9</button>
          <button onClick={() => appendNumber("*")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-orange-300 rounded-full">*</button>

          <button onClick={() => appendNumber(4)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">4</button>
          <button onClick={() => appendNumber(5)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">5</button>
          <button onClick={() => appendNumber(6)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">6</button>
          <button onClick={() => appendNumber("-")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-orange-300 rounded-full">-</button>

          <button onClick={() => appendNumber(1)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">1</button>
          <button onClick={() => appendNumber(2)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">2</button>
          <button onClick={() => appendNumber(3)} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">3</button>
          <button onClick={() => appendNumber("+")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-orange-300 rounded-full">+</button>

          <button onClick={() => appendNumber(0)} className="h-14 col-span-2 sm:h-[70px] bg-gray-500 text-white rounded-full">0</button>
          <button onClick={() => appendNumber(".")} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-gray-500 text-white rounded-full">.</button>
          <button onClick={() => {
            const ans = eval(val)
            if (ans % 1 === 0) {
              setVal(String(ans))
            } else {
              setVal(ans.toFixed(2))
            }
          }} className="h-14 w-14 sm:h-[70px] sm:w-[70px] bg-green-400 text-white rounded-full">=</button>
        </div>
      </div>
    </div>
  )
}

export default Calculator