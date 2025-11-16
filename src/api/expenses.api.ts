import { axiosInstaceUpload } from "./axios";

export async function uploadExpensePhoto(formData: FormData, token: string) {
    try {
        console.log(formData);
        const response = await axiosInstaceUpload.post("/foto-upload/despesa", formData, 
            {
                headers:{
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        return  response.data
    } catch (error:any) {
        console.log("Error upload image ", error.response);
    }
}
