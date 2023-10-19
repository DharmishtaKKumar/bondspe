/*
 *   File : service.js
 *   Author URI : https://evoqins.com
 *   Description : Global function for API
 *   Integrations : axios
 *   Version : v1.1
 */

import Config from 'react-native-config';
import axios from 'axios';

import { Store } from '../Store';

var Service = async function (isGet, api, params, auth_token) {
    if (auth_token == undefined) {
        auth_token = Store.getState().Reducer.USER_TOKEN;
    }
    // console.log('auth_token >>', auth_token);
    // auth_token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0eXBlIjoxLCJ0b2tlbl90eXBlIjoiYWNjZXNzX3Rva2VuIiwiaWQiOjI1NSwiY3JlYXRlZCI6IjIwMjMtMTAtMTggMTE6NDY6MTIuMjUyNTQ1IiwiZXhwIjoxNjk3NzE1OTcyfQ.kGNGNUaxPa2XlqN-T_gNj49zMSzvY9EcGSkcQ7MuYyY'
    try {
        var API_URL = Config.API_URL_AUTH + api;
        if (isGet) {  // get request
            return await await axios.get(API_URL, {
                headers: {
                    'Authorization': 'Bearer ' + auth_token,
                    'Content-Type': 'application/json',
                }
            })
                .then(function (response) {
                   
                    return (response.data)
                })
                .catch(function (error) {
                    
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
                    } else if (error.response.status === 504) {
                        // sign out code goes here
                        return {
                            'status': 'error',
                            'message': 'We are facing issues with our third-party service providers. Please try later.',
                            'data': null
                        };
                    } else {
                        // request not found
                        return {
                            'status': 'error',
                            'message': 'We are facing a server outage error now. Please try later or contact our support team.',
                            'data': null
                        }
                    }
                });
        } else {  // post methods
            return await await axios.post(API_URL, params, {
                headers: {
                    'Authorization': "bearer " + auth_token,
                    'Content-Type': 'application/json',
                }
            })
                .then(function (response) { 
                    return (response.data);
                }).catch(function (error) {
                    console.log('auth_token >>', error);
                    if (error.response.status === 400) {
                        return (error.response.data);
                    } else if (error.response.status === 401) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 422) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 504) {
                        // sign out code goes here
                        return {
                            'status': 'error',
                            'message': 'We are facing issues with our third-party service providers. Please try again later.',
                            'data': null
                        };
                    } else if (error.response.status === 500) {
                        // internal server error
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    } else {
                        // request not found
                        // console.log(“err : “, error, API_URL)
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


