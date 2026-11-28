// En Docker el frontend habla con el backend por la red interna (http://backend:4000)
export const API_URL = process.env.API_URL ?? 'http://localhost:4000';
export const TOKEN_NAME = 'auth_chihuahuenos';
