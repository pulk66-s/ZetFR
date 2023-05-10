import BaseApi from './Api';

class UserApi extends BaseApi {
    constructor() {
        super('user');
    }

    async create(name, email, password) {
        const user = {
            name: name,
            email: email,
            password: password
        }

        try {
            const response = await this.post("/create", user);

            console.log(response);
            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async getByEmail(email, token) {
        try {
            const response = await this.post("/", {
                email: email
            }, token);

            return response.data[0];
        } catch (error) {
            console.log(error);
            return {};
        }
    }

    async getUsers(token, page = 1, pageSize = 10) {
        try {
            const res = await this.post(`/?$page=${page}&page_size=${pageSize}`, {}, token);

            return res.data;
        } catch (err) {
            console.log(err)
            return []
        }
    }
}

const userApi = new UserApi();

export default userApi;