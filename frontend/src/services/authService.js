const validateCredentials = (email, password) => {

    if (
        process.env.NODE_ENV !== "development" &&
        process.env.NODE_ENV !== "test"
    ) {
        return false;
    }

    const validEmail = "demo@example.com";
    const validPassword = "DemoOnly123";

    if (
        email === validEmail &&
        password === validPassword
    ) {
        return true;
    }

    return false;
};

module.exports = { validateCredentials };
