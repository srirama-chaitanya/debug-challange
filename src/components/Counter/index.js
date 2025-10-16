import {Component} from 'react'
import './index.css'

class Counter extends Component {
  state = {count: 0}

  onDecrement = () => {
    this.setState(prev => ({count: prev.count - 1}))
  }

  onIncrement = () => {
    this.setState(prev => ({count: prev.count + 1}))
  }

  render() {
    const {count} = this.state

    return (
      <div className="app-container">
        <div className="counter-card">
          <h1 className="title">Smart Counter</h1>
          <p className="count-display">{count}</p>
          <div className="button-group">
            <button className="button decrement" onClick={this.onDecrement} type="button">
              −
            </button>
            <button className="button increment" onClick={this.onIncrement} type="button">
              +
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Counter
