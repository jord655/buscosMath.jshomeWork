
import React from "react";
import { add, sub, times, div } from "./math";

function App() {
 
    const num1=prompt("enter the first number: ");
    const num2=prompt("enter the second number: ");

    return(
        <div>
            <h1>

                David jordan  chidubem dike 24/0873 SE GROUP E
            </h1>
            <h3>math.js</h3>
            <p>Add: {add(num1,num2)}</p>
            <p>Sub: {sub(num1,num2)}</p>
            <p>Times:{times(num1,num2)}</p>
            <p>Div: {div(num1,num2)}</p>
        </div>
    )
 
}

export default App;
