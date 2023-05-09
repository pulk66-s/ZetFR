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
}

const userApi = new UserApi();

export default userApi;