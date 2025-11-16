import { axiosInstace } from "./axios";


export async function login(email: string, password: string) {
	const response = await axiosInstace.post(`/auth`, { email, password });
	return response.data; 
}

export async function refreshToken(refresh_token: string) {
	const response = await axiosInstace.post(`/auth/refresh`, { refresh_token });
    console.log("REFRESH", response.data);
    
	return response.data;
}

export async function getUser(token: string) {
	const response = await axiosInstace.get(`/user`, {
		headers: { Authorization: `Bearer ${token}` }
	});
	return response.data;
}
