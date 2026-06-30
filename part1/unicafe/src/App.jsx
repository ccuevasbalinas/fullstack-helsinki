import { useState } from 'react'

const Statistic = ({name, value}) => {
  return (
    <p>{name} {value}</p>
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

  const all = good + neutral + bad
  const avg = all === 0 ? 0 : (good - bad) / all
  const pos = all === 0 ? 0 : (good / all) * 100

  const good_text = "good"
  const neutral_text = "neutral"
  const bad_text = "bad"

  const handleGoodClick = () => {
    setGood(good+1)
  }

  const handleNeutralClick = () => {
    setNeutral(neutral+1)
  }

  const handleBadClick = () => {
    setBad(bad+1)
  }

  return (
    <div>
      <Header title={"give feedback"} />
      <Button handleClick={handleGoodClick} text={good_text} />
      <Button handleClick={handleNeutralClick} text={neutral_text} />
      <Button handleClick={handleBadClick} text={bad_text} />
      <Header title={"statistics"} />

      { all === 0 ? (
        <p>Noo feedback given</p>
      ): (
        <div>
          <Statistic name={good_text} value={good}/>
          <Statistic name={neutral_text} value={neutral}/>
          <Statistic name={bad_text} value={bad}/>
          <Statistic name={"all"} value={all}/>
          <Statistic name={"average"} value={avg}/>
          <Statistic name={"positive"} value={pos + "%"}/>
        </div>
      )}
    </div>
  )
}

export default App