export default function NavBar(props){

    return <div className="flex justify-evenly gap-2">
        {props.children}
    </div>
}