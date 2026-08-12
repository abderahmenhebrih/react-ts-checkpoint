import React from "react";

// Step 1: Define the type of the component props
interface GreetingProps {
  name: string;
}

// Step 2: Use the interface to type the props
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;