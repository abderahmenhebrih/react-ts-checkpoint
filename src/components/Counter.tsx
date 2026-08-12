import React, { Component } from "react";

// Define the type of the component state
interface CounterState {
  count: number;
}

// Counter is a class component with no props and CounterState as its state
class Counter extends Component<{}, CounterState> {
  // Initialize the state
  state: CounterState = {
    count: 0,
  };

  // Increase the counter
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // Display the counter and button
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;