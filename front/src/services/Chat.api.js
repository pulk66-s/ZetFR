import BaseApi from './Api.js';

class ChatApi extends BaseApi {
    constructor() {
        super('chat');
    }

    async getChatByUuid(uuid) {
        try {
            const res = await this.get(`/${uuid}`);

            console.log("res", res);
            return res;
        } catch (err) {
            console.log(err);
            return {};
        }
    }
}

let chatApi = new ChatApi();

export default chatApi; 