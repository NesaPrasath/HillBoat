import { useState } from "react";
import TextBox from "../Components/TextBox";
import CheckBox from "../Components/CheckBox";
import { PostAPIRequest } from "../Utils/RequestHandler";
import { replace, useNavigate } from "react-router-dom";

export default function LoginPage(){

    const [type,setType]=useState("login");
    const [formData,setFormData]=useState({err:""});
    const navigate = useNavigate()

    const HandleLoginSubmit=async (e)=>{
        e.preventDefault();
        const data=new FormData(e.target)
        let reqData={};
        data.forEach((data,key)=>{
            if(key==="username"){
                reqData.user=data
            }else if(key==="password"){
                reqData.pass=data
            }
        })

        let response=await PostAPIRequest("http://localhost:8080/api/v1/user/login",reqData).then(data=>data).catch(err=>
            {
                if(err.status===400){
                    setFormData(prev=>({...prev,err:"Invalid username or password"}))
                }
            })
        //response=response.then(data=>data)
        console.log(response)
        if(response?.message==="Success"){
            setFormData(prev=>({...prev,err:""}))
            console.log("login success")
            sessionStorage.setItem("JWT",response.token)
            navigate("../home",{replace:true})
        }
    }

    const HandleRegister=async (e)=>{
        e.preventDefault();
        if(document.getElementById('pswrd').value!=document.getElementById('cnfm-pswrd').value){
            setFormData(prev=>({...prev,err:"Password and Confirm Password need to be same"}))
            return false
        }
        let reqData={};
        const data=new FormData(e.target)
        data.forEach((data,key)=>{
            if(key==="username"){
                reqData.username=data
            }else if(key==="password"){
                reqData.userpassword=data
            }
            else if(key==="mobileno"){
                reqData.mobile_num=data
            }
            else if(key==="mailid"){
                reqData.emailId=data
            }
        })        
        reqData.role="69b049048b4114c156f60f3a"
        let response=await PostAPIRequest("http://localhost:8080/api/v1/user/create",reqData).then(data=>data).catch(err=>
            {
                if(err.status===400){
                    setFormData(prev=>({...prev,err:"Something went wrong"}))
                }
            })
        //response=response.then(data=>data)
        console.log(response)
        if(response?.message==="Success"){
            setFormData(prev=>({...prev,err:""}))
            console.log("login success")
            sessionStorage.setItem("JWT",response.token)
            window.location.reload()
        }
    }

    return <div className="place-items-center place-content-center h-screen">
    <div className=" w-1/2 min-h-[50%] px-10">
    <h1 className="text-[30px] font-[600] py-8">Learning Enhancement Tool (LET)</h1>
        <div className="flex justify-between">
            <section className={`cursor-pointer text-center w-1/2 rounded-t-xl py-6 text-[24px] ${type==="login"?"bg-white":"bg-transparent"}`} onClick={()=>{setType("login")}}>Login</section>
            <section className={`cursor-pointer text-center w-1/2 rounded-t-xl py-6 text-[24px] ${type==="register"?"bg-white":"bg-transparent"}`} onClick={()=>{setType("register")}}>Create Account</section>
        </div>
        {type==="login"&&<form className="bg-white py-6 rounded-b-xl rounded-tr-xl flex flex-col items-center" onSubmit={HandleLoginSubmit}>
            <h2 className="text-[24px] font-[600] py-4">Login to Your Account</h2>
            <TextBox LabelName={"username"} type={"text"} id={"user_name"} placeholder={"Enter username or emailid"} name={"username"} important/>            
            <TextBox LabelName={"password"} type={"password"} id={"pswrd"} placeholder={""} name={"password"} important/>
            <section className="w-1/2 text-start px-8"><a href="#" className="text-blue-700 underline">Forgot Password?</a></section>
            <CheckBox outerclass={"px-8 py-3"}/>
            <p className="text-red-600">{formData.err?formData.err:""}</p>            
            <TextBox type={"submit"} value={"Login"} className={"bg-green-500 px-6 py-2 cursor-pointer"} outerclass={"!bg-transparent"}></TextBox>            
        </form>}
        {
            type==="register"&&<form className="bg-white py-6 rounded-b-xl rounded-tl-xl text-center flex flex-col items-center" onSubmit={HandleRegister}>
                <h2 className="text-[24px] font-[600] py-4">Create Account</h2>
            <TextBox LabelName={"Username"} type={"text"} id={"usr_name"} placeholder={"Enter username"} name={"username"} important></TextBox>
            <TextBox LabelName={"Password"} type={"password"} id={"pswrd"} placeholder={"Enter password"} name={"password"} important></TextBox>
            <TextBox LabelName={"Confirm Password"} type={"password"} id={"cnfm-pswrd"} placeholder={"Enter password"} name={"confirm-password"} important></TextBox>
            <TextBox LabelName={"Designation"} type={"text"} id={"dsgnt"} placeholder={"Enter designation"} name={"designation"}></TextBox>
            <TextBox LabelName={"Company Name"} type={"text"} id={"cmpny-name"} placeholder={"Enter Company Name"} name={"company"}></TextBox>
            <TextBox LabelName={"Email ID"} type={"text"} id={"mail-id"} placeholder={"Enter EmailId"} name={"mailid"} important></TextBox>
            <TextBox LabelName={"Mobile Number"} type={"text"} id={'mobl-no'} placeholder={"Enter Mobile Number"} name={"mobileno"}></TextBox>
            <TextBox type={"submit"} value={"Submit"} className={"bg-green-500 px-6 py-3 cursor-pointer"} outerclass={"!bg-transparent"}></TextBox>
            </form>
        }
    </div>
    </div>
}