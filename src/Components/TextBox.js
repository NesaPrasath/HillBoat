export default function TextBox(props){

    const focusevent=(e)=>{
        e.target.parentElement.querySelector('label')?.classList.add("-top-5")
        e.target.parentElement.querySelector('label')?.classList.add("z-10")
        e.target.parentElement.querySelector('label')?.classList.remove("top-[6px]")
    }

    const blurevent=(e)=>{
        if(!e.target.value){
        e.target.parentElement.querySelector('label')?.classList.add("top-[6px]")
        e.target.parentElement.querySelector('label')?.classList.remove("-top-5")
        e.target.parentElement.querySelector('label')?.classList.remove("z-10")
        }
    }

    return <div className={"my-5 bg-white w-fit relative "+(props.outerclass?props.outerclass:"")}>
    {props.LabelName&&<label name={props.name} htmlFor={props.id} className="inp-lbl px-2 bg-white left-3 top-[6px] text-[18px] text-left inline-block absolute">{props.LabelName}{props.important&&<span className="imp-astr">*</span>}</label>}
    <input type={props.type} id={props.id} name={props.name} className={"px-4 "+(props.className?props.className:"")} placeholder={props.PlaceHolder} value={props.value} onFocus={focusevent} onBlur={blurevent}></input>
    </div>
}