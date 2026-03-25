export default function Card(props){

    return <div className="border-[#029c528c] border-[2px] h-64 w-full rounded-lg p-6">
        {props.children}
    </div>
}