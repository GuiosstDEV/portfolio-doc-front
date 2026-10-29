import axios from 'axios';

export const http = axios.create({
    baseURL:"http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },  
    timeout: 10000, // O TIME OUT É DE 10 SEGUNDOS
});