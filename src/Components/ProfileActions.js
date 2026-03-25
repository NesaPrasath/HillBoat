import { useEffect, useRef, useState } from "react";
import UserAvatar from "./UserAvatar";

export default function ProfileActions(props){

    const buttonRef = useRef(null);
    const [action,setAction]=useState(false)

    useEffect(() => {
    function handleClickOutside(event) {
      if (
        action &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        console.log("Clicked outside the button");
        setAction(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [action]);

    return <div className="flex justify-between gap-3">
        <UserAvatar profimg={props.profimg}/>
        <div className="inline relative place-content-center cursor-pointer"><span onClick={(e)=>{
            setAction(prev=>!prev)
        }}><svg fill="#000000" height="15px" width="15px" version="1.1" id="Layer_1" viewBox="0 0 330 330">
<path id="XMLID_225_" d="M325.607,79.393c-5.857-5.857-15.355-5.858-21.213,0.001l-139.39,139.393L25.607,79.393  c-5.857-5.857-15.355-5.858-21.213,0.001c-5.858,5.858-5.858,15.355,0,21.213l150.004,150c2.813,2.813,6.628,4.393,10.606,4.393  s7.794-1.581,10.606-4.394l149.996-150C331.465,94.749,331.465,85.251,325.607,79.393z"/>
</svg></span>
            {action&&<div className="absolute bg-white text-start p-3 rounded-lg shadow-lg right-0 min-w-52 my-4 transition-all delay-150">{props.Actions&&
            <ul>
                {props.Actions.map(data=><li className="hover:bg-green-200 rounded-lg p-2"><a href={data.href}>{data.action}</a></li>)}
            </ul>}</div>}
        </div>
    </div>
}