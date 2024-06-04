// Imports: Dependencies
import { delay, takeEvery, takeLatest, put, throttle } from 'redux-saga/effects';



function* _profile(data) {
    try {
        // Dispatch Action To Redux Store
        yield put({
            type: 'PROFILE',
            data: data.data
        });
    }
    catch (error) {
        console.log(error);
    }
}

// access token
function* _signIn(data) {
    // console.log("data=>>", {data});
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'SIGN_IN',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// refresh token
function* _UpdateRefreshTok(data) {
    // console.log("data=>>", {data});
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'UPDATE_REFRESH_TOK',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// get notification count
function* _notificationStatus(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'NOTIFICATION',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// get investment style data
function* _quizProgress(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'RISK_PROFILLING',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// get country list data
function* _updateCountryList(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'UPDATE_COUNTRY_DATA',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}


// general info
function* _signupProgress(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'SIGNUP_PROGRESS',
            payload: data.data,
        });
    }
    catch (error) {
        console.log(error);
    }
}


// signup progress
function* _generalInfo(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'GENERAL_KYC_INFO',
            payload: data.data,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// function _getAccountOpening(data) {
//     try {
//         //Dispatch Action To Redux Store
//         yield put({
//             type: 'ACCOUNT_MODAL_STATUS',
//             payload: data.data,
//         });
//     }
//     catch (error) {
//         console.log(error);
//     }
// }

//account opening status
function* _accountOpening(data) {
    console.log('data ===>', data);
    try {
        yield put({
            type: 'ACCOUNT_MODAL_STATUS',
            payload: data.data,
        });
    }
    catch (error) {
        console.log(error);
    }
}


// Generator: Watch profile
export function* watchProfile() {
    // Take Every Action
    yield takeEvery('USER_DATA', _profile);
}

// Generator: Watch access token
export function* watchSignIn() {
    // Take Every Action
    yield takeEvery('USER_TOKEN', _signIn);
}

// Generator: Watch refresh token
export function* watchRefreshTok() {
    // Take Every Action
    yield takeEvery('REFRESH_TOKEN', _UpdateRefreshTok);
}

// Generator: Watch notifStatus
export function* watchNotifStatus() {
    // Take Every Action
    yield takeEvery('NOTIFICATION_COUNT', _notificationStatus);
}

// Generator: Watch risk profilling progress
export function* watchQuizStatus() {
    // Take Every Action
    yield takeEvery('QUIZ_DATA', _quizProgress);
}

// Generator: Watch risk profilling progress
export function* watchCountryList() {
    // Take Every Action
    yield takeEvery('COUNTRY_LIST', _updateCountryList);
}

// Generator :Watch general information
export function* watchGeneralInfo() {
    // take Every Action 
    yield takeEvery('USER_KYC_DATA', _generalInfo);
}

// Generator :Watch signup progress
export function* watchSignupProgress() {
    // take Every Action 
    yield takeEvery('SIGNUP_PROGRESS_DATA', _signupProgress);
}

// Generator :Watch account opening
export function* watchAccountOpening() {
    // take Every Action 
    yield takeEvery('ACCOUNT_STATUS', _accountOpening);
}






