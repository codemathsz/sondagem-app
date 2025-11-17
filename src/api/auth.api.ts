import { axiosInstace } from "./axios";


export async function login(email: string, password: string) {
	try {
		const response = await axiosInstace.post(`/auth`, { email, password });
		return response.data; 
	} catch (error: any) {
		console.log("Error in request login: ", error.response)
	}
}

export async function refreshToken(refresh_token: string) {
	try {
		const response = await axiosInstace.post(`/auth/refresh`, { refresh_token });    
		return response.data;
	} catch (error: any) {
		console.log("Error in request refresh token: ", error.response)
	}
}

export async function getUser(token: string) {
	try {
		const response = await axiosInstace.get(`/user`, {
			headers: { Authorization: `Bearer ${token}` }
		});
		return response.data;
	} catch (error: any) {
		console.log("Error in request get user: ", error.response)
	}
}
