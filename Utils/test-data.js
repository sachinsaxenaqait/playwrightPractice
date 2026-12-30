
const testData = {
    baseURL: 'https://www.saucedemo.com',
    apibaseURL : 'https://jsonplaceholder.typicode.com',

    users: {
        standard: 'standard_user',
        lockedOut: 'locked_out_user',
        problem: 'problem_user',
        performance: 'performance_glitch_user'
    },

    password: 'secret_sauce',

    checkout: {
        firstName: 'John',
        lastName: 'Tester',
        postalCode: '110001'
    },

    products: [
        'sauce-labs-backpack',
        'sauce-labs-bike-light',
        'sauce-labs-bolt-t-shirt'
    ]
};

module.exports = { testData };
