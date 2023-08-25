/*
 *   File : service.js
 *   Author URI : https://evoqins.com
 *   Description : Global function for API
 *   Integrations : axios
 *   Version : v1.1
 */

import axios from 'axios';

var Service = async function (isGet, api, params) {

    try {
        if (isGet) {  // get request
            return await await axios.get(api, {
                // headers: {
                //     'Authorization': 'Bearer ' + auth_token,
                //     'Content-Type': 'application/json',
                // }
            })
                .then(function (response) {
                    return (response.data)
                })
                .catch(function (error) {

                    if (error.response.status === 400) {
                        return (error.response.data);
                    } else if (error.response.status === 401) {

                        console.log('this is service error');
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 422) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 500) {
                        // internal server error
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    } else {
                        // request not found
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    }
                });
        } else {  // post method
            return await await axios.post(API_URL, params, {
                headers: {
                    'Authorization': "bearer " + auth_token,
                    'Content-Type': 'application/json',
                }
            })
                .then(function (response) {
                    return (response.data)
                }).catch(function (error) {
                    console.log("error", error)
                    if (error.response.status === 400) {
                        return (error.response.data);
                    } else if (error.response.status === 401) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 422) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 500) {
                        // internal server error
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    } else {
                        // request not found
                        // console.log("err : ", error, API_URL)
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    }
                });
        }
    } catch (err) {
        console.log('Error in api outer catch ', err)
        return {
            status: false,
            message: 'Something went wrong'
        }
    }
};

module.exports = Service;
