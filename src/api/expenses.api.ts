import { ExpensePhotoUploadDTO } from "@/types/expense";
import { axiosInstace } from "./axios";

export async function uploadExpensePhoto(formData: ExpensePhotoUploadDTO) {
    try {
        console.log(formData);
        
        const response = await axiosInstace.post("/foto-upload/despesa", formData);
        return  response.data
    } catch (error:any) {
        console.log("Error upload image ", error.response);
    }
}
