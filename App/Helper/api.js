import { Service } from "../Service";
import { Store } from "../Store";

export async function _getGoalList(params) {
    return new Promise(async (resolve) => {
        let is_get = true;
        let api = 'goal/list';

        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                // console.log('response from apifile', response);
                resolve(response);
            } else {
                resolve(response);
            }

        } catch (error) {
            console.log('api error');
        }

    })
};


//API - get signup progress
export async function _getSignupProgress() {
    return new Promise(async (resolve, reject) => {
        let get = true;
        let api = 'profile/signup-progress';
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code === 200) {
                Store.dispatch({ type: 'SIGNUP_PROGRESS', data: response.data });
            };
            resolve(response);

        } catch (err) {
            console.log('catch_err || _getSignupProgress ||', err);
            resolve({ 'status': 'error' });
        }
    });
};

// API  - GET: Profile data
export async function _profileDetails() {
    return new Promise(async (resolve, reject) => {
        let get = true;
        let api = 'profile/get';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log('profile response', response);
            if (response.status_code == 200) {
                resolve(response)
            } else {
                resolve(response);
            };

        } catch (error) {
            console.log('error_in_' + api, { error });
            resolve({ 'status': 'error' });
        }
    });
};

// API - Get user profile data
export async function _getProfile(token) {
    return new Promise(async (resolve, reject) => {
        let get = true;
        let api = 'profile/get';
        let params = null;

        try {
            let response = await Service(get, api, params, token);

            if (response.status_code === 200) {
                Store.dispatch({ type: 'PROFILE', data: response.data });
            };
            resolve(response);

        } catch (err) {
            console.log('catch_err || _getProfile', err);
            resolve({ 'status': 'error' });
        }
    });
};


// API - Get goal
export async function _getGoal(id) {
    return new Promise(async (resolve) => {
        let get = false;
        let api = 'goal/get';
        let params = {
            "goal_id": id,
            "is_invested": false
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code === 200) {
                resolve(response);
            };
            resolve(response);
        } catch (err) {
            console.log('catch_err || _getGoal', err);
            resolve({ 'status': 'error' });
        }
    });
}

// API - Get goal detail
export async function _getGoalDetail(id) {
    // console.log('goal id  ::=>', id);
    return new Promise(async (resolve) => {
        let get = false;
        let api = 'goal/detail';
        let params = {
            "goal_id": id
        };
        try {
            let response = await Service(get, api, params);
            // console.log(api, 'response |', response, params);
            if (response.status_code === 200) {
                resolve(response);
            };
            resolve(response);
        } catch (err) {
            console.log('catch_err || _getGoalDetail', err);
            resolve({ 'status': 'error' });
        }
    });
}

// API -  set goal
export async function _setGoal(params) {
    // console.log('set goal params ::=>', params);
    return new Promise(async (resolve) => {
        let get = false;
        let api = 'goal/set';
        try {
            let response = await Service(get, api, params);
            if (response.status_code === 200) {
                resolve(response);
            };
            resolve(response);
        } catch (err) {
            console.log('catch_err || _setGoal', err);
            resolve({ 'status': 'error' });
        }
    });
}

// API- Get 2FA OTP
export async function _get2FAOtp(type) {
    let investment_type = (type == 'Basket' || type == 'Goal') ? 'Goal' : type;
    return new Promise(async (resolve) => {
        let get = false;
        let api = 'consent/generate-2fa';
        let params = {
            type: investment_type    // ‘Goal’ => For goal level (or) Basket level investments || ‘MF’ => For fund level investments || ‘Edit SIP’ => To edit SIP
        };

        try {
            let response = await Service(get, api, params);
            if (response.status_code === 200) {
                resolve(response);
            };
            resolve(response);
        } catch (err) {
            console.log('catch_err || _get2FAOtp', err);
            resolve({ 'status': 'error' });
        }
    });
}

export async function _getGeneralData() {
    return new Promise(async (resolve) => {

        let api = 'general/get';
        let get = true;
        let params = null;

        try {
            let response = await Service(get, api, params);
            if (response.status_code === 200) {
                Store.dispatch({ type: 'GENERAL_KYC_INFO', data: response.data });
            }
            resolve(response);
        } catch (error) {
            console.log('catch_err || _getGeneralData', err);
            resolve({ 'status': 'error' });
        }
    });
}

// get notification count 
export async function _getNotificationCount() {
    return new Promise(async (resolve, reject) => {
        let get = true;
        let api = 'notification/count';
        let params = null;

        try {

            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                let count = response.data.notification_count;
                // console.log('count>>>>>', count)
                resolve({ count: count, status: 'true' })
                Store.dispatch({ type: 'NOTIFICATION', payload: count });
            } else {
                resolve({
                    'status': 'error'
                });
            }

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            resolve({ 'status': 'error' });
        }
    });
}

export async function _findGoalName(goal_name) {
    // console.log('goal_name', goal_name)
    switch (goal_name) {
        case 'Retirement':
            return 'retirement';
        case 'House':
            return 'homeGoal';
        case 'Kids Education':
            return 'kidsEducation';
        case 'Car':
            return 'carGoal';
        case 'Emergency Fund':
            return 'emergencyFund';
        default:
            return null;
    }
};

