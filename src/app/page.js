'use client'
import Image from "next/image";
import Header from "./components/Header";
import { useState } from "react";

function Footer(){
  return (
    <div>
      <p>This is footer</p>
    </div>
  )
}

function Counter(props){
  const [count, setCount] = useState(props.initCount)
  return (
    <div>
      <p>{count}</p>
      <button type="button" onClick={() => setCount(count+1)}>Increase</button>
      <button type="button" onClick={() => setCount(count-1)}>Decrease</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default function Home() {
  return (
    <div>
      <Header/>
      <Counter initCount={10}/>
      <Counter initCount={-10}/>
      <Footer/>
    </div>
  );
}
 