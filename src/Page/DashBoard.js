import AnchorButton from "../Components/AnchorButton";
import Card from "../Components/Card";
import MenuBar from "../Components/MenuBar";

export default function DashBoard(props){

    const classes = [
  {
    classdate: "5th Jan 2026",
    recording: [
      "https://example.com/recording-5-1",
      "https://example.com/recording-5-2"
    ],
    meeting: "",
    attendance: true,
    markattendence: false
  },
  {
    classdate: "6th Jan 2026",
    recording: [
      "https://example.com/recording-6-1",
      "https://example.com/recording-6-2"
    ],
    meeting: "",
    attendance: true,
    markattendence: false
  },
  {
    classdate: "7th Jan 2026",
    recording: [
      "https://example.com/recording-7-1"
    ],
    meeting: "",
    attendance: true,
    markattendence: false
  },
  {
    classdate: "8th Jan 2026",
    recording: [
      "https://example.com/recording-8-1"
    ],
    meeting: "",
    attendance: true,
    markattendence: false
  },
  {
    classdate: "9th Jan 2026",
    recording: [
      "https://example.com/recording-9-1"
    ],
    meeting: "",
    attendance: true,
    markattendence: false
  },
  {
    classdate: "10th Jan 2026",
    recording: [],
    meeting: "https://example.com/live-meeting-10",
    attendance: false,
    markattendence: true
  },
  {
    classdate: "11th Jan 2026",
    recording: [],
    meeting: "https://example.com/upcoming-meeting-11",
    attendance: false,
    markattendence: false
  },
  {
    classdate: "12th Jan 2026",
    recording: [],
    meeting: "https://example.com/upcoming-meeting-12",
    attendance: false,
    markattendence: false
  },
  {
    classdate: "13th Jan 2026",
    recording: [],
    meeting: "https://example.com/upcoming-meeting-13",
    attendance: false,
    markattendence: false
  },
  {
    classdate: "14th Jan 2026",
    recording: [],
    meeting: "https://example.com/upcoming-meeting-14",
    attendance: false,
    markattendence: false
  }
];


    return <div>
        <div className="w-full text-center py-6"><h1 className="font-semibold text-[2rem]">Class Recordings</h1></div>
        <div className="flex justify-center pt-6">
            <div className="grid grid-cols-5 gap-6 w-[75%]">
                {classes.map(data=><><Card>
                    <section className="flex flex-col justify-evenly h-full"><section className="text-green-600 font-semibold">{data.classdate}</section>
                    <section className="flex gap-1 justify-around overflow-x-auto">
                      {data.recording&&data.recording.length>0?data.recording.map(d=><AnchorButton link={d} name={"View Recording"}/>):<AnchorButton link={data.meeting} name={"Join Meeting"}/>}
                      </section>
                    </section>
                    </Card></>)}
            </div>
        </div>        
    </div>
}