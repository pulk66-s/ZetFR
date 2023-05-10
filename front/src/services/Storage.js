class Storage {
    setLoginToken(token) {
        localStorage.setItem('loginToken', token);
    }

    getLoginToken() {
        return localStorage.getItem('loginToken');
    }

    setUserInfo(email) {
        localStorage.setItem('user', JSON.stringify({
            email: email
        }));
    }

    getUserInfo() {
        return JSON.parse(localStorage.getItem('user'));
    }
}

let storage = new Storage();

export default storage;