export default function AnchorButton(props){

    return <>
        <section className="place-content-center text-nowrap bg-transparent text-green-600 hover:bg-green-600 hover:text-white rounded-3xl border-[2px] border-green-600">
            <a href={props.link?props.link:"#"} className="py-2 px-6 block">{props.name}</a>
        </section>
    </>
}