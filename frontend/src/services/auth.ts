import axios from "axios"
const API=axios.create({
    baseURL:"http://127.0.0.1:8000",
})
export async function loginUser(
    email:string,
    password:string
){
    const formData=new URLSearchParams()
    formData.append('username',email)
    formData.append('password', password)
    const response= await API.post(
        "/auth/login",
        formData,
        {
            headers:{
                "Content-Type":"application/x-www-form-urlencoded",
            },
        }
    )
    return response.data
}
export async function signupUser(
    name:string,
    email:string,
    password:string
){
    const response= await API.post(
        "/auth/signup",
        {
            name,
            email,
            password
        }
    )
    return response.data
}