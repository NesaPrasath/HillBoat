export default function CheckBox(props){

    return <div className={"w-1/2 text-start "+(props.outerclass?props.outerclass:"")}>
    <input type="checkbox" className="my-auto h-full" id={props.id}></input>
    <label className="inline px-1" htmlFor={props.id}>keep me signed in</label>
    </div>
}