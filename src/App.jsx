import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [NumAllowed, setNumAllowed] = useState(false)
  const [CharAllowed, setCharAllowed] = useState(false)
  const [password, setpassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback ( () => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (NumAllowed) str += "0123456789"
    if (CharAllowed) str += "~!@(#$%^)&*+?-={;,}.[/]"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setpassword(pass)

  } ,[length, NumAllowed, CharAllowed, setpassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, password.length)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, NumAllowed, CharAllowed, passwordGenerator])

  return (
    <div className='min-h-screen bg-gray-900 px-4 py-20 text-gray-100'>
      <div className='mx-auto w-full max-w-md rounded-2xl border border-gray-700 bg-gray-800/90 p-4 shadow-2xl shadow-black/30'>
        <h1 className='my-4 text-center text-xl font-semibold text-white'>Password Generator</h1>

        <div className='mb-4 flex overflow-hidden rounded-lg border border-gray-700 bg-gray-900'>
          <input
            type='text'
            value={password}
            className='w-full bg-transparent px-3 py-2 text-sm text-gray-100 outline-none'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />
          <button className='shrink-0 bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600'
          onClick={copyPasswordToClipboard} >
            Copy
          </button>
        </div>

        <div className='flex flex-col gap-3 text-sm text-gray-300'>
          <div className='flex items-center gap-x-3 rounded-lg border border-gray-700 bg-gray-900/70 px-3 py-2'>
            <input
              type='range'
              min={6}
              max={100}
              value={length}
              className='h-2 w-full cursor-pointer accent-orange-500'
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label className='min-w-20 text-right'>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-2 rounded-lg border border-gray-700 bg-gray-900/70 px-3 py-2'>
            <input
              type='checkbox'
              defaultChecked={NumAllowed}
              className='cursor-pointer accent-orange-500'
              onChange={(e) => { setNumAllowed((prev) => !prev) }}
            />
            <label>Include Numbers</label>
          </div>

          <div className='flex items-center gap-x-2 rounded-lg border border-gray-700 bg-gray-900/70 px-3 py-2'>
            <input
              type='checkbox'
              defaultChecked={CharAllowed}
              className='cursor-pointer accent-orange-500'
              onChange={(e) => { setCharAllowed((prev) => !prev) }}
            />
            <label>Include Special Characters</label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
