import { useEffect, useRef, useState } from "react";


export default function PracticeCard(){
    const [count, setCount] = useState<number | null>(null);
    const click_count = useRef<number>(0);
    useEffect(
        ()=>{document.title="This is My Show"; console.log("Component mounted!")},[]
    )
    return(
        <div>
            <p>Points are : {click_count.current}</p>
            <button onClick={()=>{click_count.current=click_count.current+1; console.log(click_count.current)}}>Improve My Points</button>
            <button onClick={()=>{setCount(click_count.current)}}>Touch me to see</button>

        </div>
    )
}

