import axios from 'axios';

export default class Api {
    constructor(endpoint) {
        this.url = 'http://localhost:3000/' + endpoint;
    }

    async get(endpoint, body = {}, token = undefined) {
        let headers = {
            'Content-Type': 'application/json'
        };

        if (token) {
            headers['Authorization'] = token;
        }

        console.log("data", body);
        const response = await axios.get(this.url + endpoint, {
            headers: headers,
            data: body
        });
        return response.data;
    }

    async post(endpoint, body = {}, token = "") {
        const response = await axios.post(this.url + endpoint, body, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });
        return response.data;
    }

    async put(endpoint, body = {}) {
        const response = await axios.put(this.url + endpoint, body);
        return response.data;
    }

    async delete(endpoint, body = {}) {
        const response = await axios.delete(this.url + endpoint, body);
        return response.data;
    }
}