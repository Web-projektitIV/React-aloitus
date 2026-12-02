import { useState } from 'react'

const Counter = () => {
  const [ counter, setCounter ] = useState(0)
  //console.log('Counter renderöityy', counter)
  setTimeout(
    () => setCounter(counter + 1),
    1000
  )

  return (
    <div>Laskuri: {counter}</div>
  )
}

export default Counter