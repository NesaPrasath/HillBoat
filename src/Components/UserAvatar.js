export default function UserAvatar(props){

    return <div className="w-14 h-14 rounded-[50%] overflow-hidden border border-black">
        <img src={props.profimg?props.profimg:"default-prof.png"} className="object-contain" alt="prof-pic" height={"100%"} width={"100%"}></img>
    </div>
}