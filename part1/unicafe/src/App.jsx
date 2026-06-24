import { useState } from 'react'

const Statistic = (props) => {
  return (
    <p>{props.type} {props.value}</p>
  )
}

const Header = (props) => {
  return <h1>{props.title}</h1>
}

const Button = (props) => (
  <button onClick={props.handleClick}>
    {props.text}
  </button>
)

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const good_text = "good"
  const neutral_text = "neutral"
  const bad_text = "bad"

  return (
    <div>
      <Header title={"give feedback"} />
      <Button handleClick={() => setGood(good+1)} text={good_text} />
      <Button handleClick={() => setNeutral(neutral+1)} text={neutral_text} />
      <Button handleClick={() => setBad(bad+1)} text={bad_text} />
      <Header title={"statistics"} />
      <Statistic type={good_text} value={good}/>
      <Statistic type={neutral_text} value={neutral}/>
      <Statistic type={bad_text} value={bad}/>
    </div>
  )
}

export default App