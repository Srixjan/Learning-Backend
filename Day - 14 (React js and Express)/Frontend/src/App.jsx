import React from "react";
import Card from "./components/Card"

const App = () =>{
    let arr = ["Srijan", "Ramiz", "Dibyo", "Saif", "Diganta Rendi"]
    return(<>
    {arr.map((elem) => {
        return <Card name={elem}/>
    })}
    </>)
}
export default  App;