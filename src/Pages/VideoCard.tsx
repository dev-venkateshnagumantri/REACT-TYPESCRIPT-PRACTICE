import { useEffect, useState } from "react";


function VideoCard(){
    const [likes, setLikes] = useState<number>(465);
    const [bgcolour, setBgColour] = useState<string>("white");
    const [colour, setColour] = useState<string>("black");
    const [likecolour, setLikeColour] = useState<string>("white");
    const [dislikecolour, setDislikeColour] = useState<string>("white");
    useEffect(()=>{
        console.log(bgcolour+" "+colour);
        if(likes > 475){
                    setBgColour("lightGreen");
                    setColour("deeppink");
                }
        else if(likes < 455){
                    setBgColour("darkred");
                    setColour("white");
                }
        else{
            setBgColour("white");
            setColour("black");
        }
    },[likes]
    );
                

    return (
        <div>
            <div className="box-2" style = {{backgroundColor: bgcolour, color: colour}}>
               <h4 >Video Played Here!</h4> 
               <p >Likes : {likes}</p>
            </div>
            <span className="button-magic">
                <button className="like-button" onClick = {() => {
                    setLikes(likes=>likes+1);
                    setLikeColour(likecolour=>likecolour?"green":"white");
                    setDislikeColour(dislikecolour=>dislikecolour?"white":"red");
                    }} style={{backgroundColor:likecolour}}>Like 👍</button> 
                <button className="dislike-button" onClick = {() => {
                    setLikes(likes=>likes-1);
                    setLikeColour(likecolour=>likecolour?"white":"green");
                    setDislikeColour(dislikecolour=>dislikecolour?"red":"white");
                    }} style={{backgroundColor:dislikecolour}}>DisLike 👍</button>
            </span>
            
        </div>
    )
}

export default VideoCard;
