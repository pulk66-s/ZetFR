class Storage {
    setLoginToken(token) {
        localStorage.setItem('loginToken', token);
    }

    getLoginToken() {
        return localStorage.getItem('loginToken');
    }
}

let storage = new Storage();

export default storage;