const URL=""

async function request(url,options={}) {
    try{
        const response=await fetch(url,{
            ...options,
              headers:{
                "Content-Type":"application/json",
                ...(options.headers || {})
              }
        })

        const data=response.json()
        if(!response.ok){
            // eslint-disable-next-line no-throw-literal
            throw {
                status: response.status,
                data: data
            };
            //throw new Error(data.message||"Something wentwWrong")
        }
        return data;
    }catch(err){
        throw err;
    }
}

export const GetAPIRequest = async (url,body,header)=>{
    return request(url,{
        method:"GET",
        header,
        body:JSON.stringify(body)
    })
}

export const PostAPIRequest = async (url,body,header)=>{
    return request(url,{
        method:"POST",
        header,
        body:JSON.stringify(body)
    })
}

export const PutAPIRequest = async (url,body,header)=>{
    return request(url,{
        method:"PUT",
        header,
        body:JSON.stringify(body)
    })
}