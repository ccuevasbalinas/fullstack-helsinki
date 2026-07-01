import { useState } from 'react'

const Button = (props) => (
  <button onClick={props.handleClick}>
    {props.text}
  </button>
)

const Header = (props) => {
  return <h1>{props.title}</h1>
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)

  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))

  const [best, setBest] = useState(0)

  const randomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  const vote = (index) => {
    const copy = [...votes]
    copy[index] += 1

    let max = copy[0]
    let bestIndex = 0

    for(let i=1; i<copy.length; i++){
      if(copy[i] > max){
        max = copy[i]
        bestIndex = i
      }
    }

    setVotes(copy)
    setBest(bestIndex)
  }

  return (
    <div>
      <Header title={"Anecdote of the day"} />
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>
      <Button handleClick={() => vote(selected)} text={"vote"} />
      <Button handleClick={() => setSelected(randomInt(0, anecdotes.length - 1))} text={"next anecdote"} />
      <Header title={"Anecdote with most votes"} />
      <p>{anecdotes[best]}</p>
      <p>has {votes[best]} votes</p>
    </div>
  )
}

export default App