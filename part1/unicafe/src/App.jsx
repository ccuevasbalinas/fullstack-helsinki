import { useState } from 'react'

const Statistic = ({good,neutral,bad}) => {
  
  const all = good + neutral + bad

  if (all === 0)
    return <p>Noo feedback given</p>
  
  const avg = ((good - bad) / all)
  const pos = ((good / all) * 100)

  return (
    <table>
      <tbody>
        <StatisticLine text={"good"} value={good}/>
        <StatisticLine text={"neutral"} value={neutral}/>
        <StatisticLine text={"bad"} value={bad}/>
        <StatisticLine text={"all"} value={all}/>
        <StatisticLine text={"average"} value={avg}/>
        <StatisticLine text={"positive"} value={pos + "%"}/>
      </tbody>
    </table>
  )
}

const StatisticLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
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

  return (
    <div>
      <Header title={"give feedback"} />
      <Button handleClick={() => setGood(good+1)} text={"good"} />
      <Button handleClick={() => setNeutral(neutral+1)} text={"neutral"} />
      <Button handleClick={() => setBad(bad+1)} text={"bad"} />
      <Header title={"statistics"} />
      <Statistic good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App