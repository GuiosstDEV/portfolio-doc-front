import axios from 'axios';

export const http = axios.create({
    baseURL:"http://127.0.0.1:8000/api"
    headers: {
        "Content-Type": "application/json",
    },  
    timeout: 10000, // O TIME OUT É DE 10 SEGUNDOS
});