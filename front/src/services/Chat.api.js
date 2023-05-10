import BaseApi from './Api.js';

class ChatApi extends BaseApi {
    constructor() {
        super('chat');
    }

    async getChatByUuid(uuid) {
        try {
            const res = await this.get(`/${uuid}`);

            return res;
        } catch (err) {
            console.log(err);
            return {};
        }
    }

    async createChat(content, forumUuid, creatorUuid) {
        try {
            const res = await this.post(`/`, {
                content: content,
                forum: {
                    uuid: forumUuid
                },
                creator: {
                    uuid: creatorUuid
                }
            });

            return true;
        } catch (err) {
            console.log(err);
            return false;
        }
    }
}

let chatApi = new ChatApi();

export default chatApi; 