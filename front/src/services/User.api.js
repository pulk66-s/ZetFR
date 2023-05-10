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
            const response = await this.post("/", user);

            console.log(response);
            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async getByEmail(email, token) {
        try {
            const response = await this.get("/", {
                email: email
            }, token);

            console.log("response", response);
            return response;
        } catch (error) {
            console.log(error);
            return {};
        }
    }
}

const userApi = new UserApi();

export default userApi;