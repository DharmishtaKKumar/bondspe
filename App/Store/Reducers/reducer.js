// Initial State
const initialState = {
    USER_DATA: {},
    USER_TOKEN: null,
    REFRESH_TOKEN: null,
    NOTIFICATION_COUNT: null,
    QUIZ_DATA: [],
    COUNTRY_LIST: [],
    USER_KYC_DATA: {},
    SIGNUP_PROGRESS_DATA: {},
    ACCOUNT_STATUS: false,
    FAMILY_MEMBERS_LIST: [],
    PORTFOLIO_FILTER: { family_id: -1, investment_type: null },
    SIP_FILTER: { family_id: -1, investment_type: null },
    ORDERS_FILTER: { family_id: -1, order_type: null, order_status: null },
};

// Redux: Reducer
const Reducer = (state = initialState, action) => {
    // console.log('reducer data data ::=>', action.type);

    switch (action.type) {
        case 'PROFILE': {
            return {
                ...state,
                USER_DATA: action.data
            };
        }
        case 'SIGN_IN': {
            return {
                ...state,
                USER_TOKEN: action.payload
            };
        }
        case 'UPDATE_REFRESH_TOK': {
            return {
                ...state,
                REFRESH_TOKEN: action.payload
            };
        }
        case 'NOTIFICATION': {
            return {
                ...state,
                NOTIFICATION_COUNT: action.payload
            };
        }
        case 'RISK_PROFILLING': {
            return {
                ...state,
                QUIZ_DATA: action.payload
            };
        }
        case 'UPDATE_COUNTRY_DATA': {
            return {
                ...state,
                COUNTRY_LIST: action.payload
            };
        }
        case 'GENERAL_KYC_INFO': {
            return {
                ...state,
                USER_KYC_DATA: action.data
            }
        }
        case 'SIGNUP_PROGRESS': {
            return {
                ...state,
                SIGNUP_PROGRESS_DATA: action.data
            }
        }
        case 'ACCOUNT_MODAL_STATUS': {
            return {
                ...state,
                ACCOUNT_STATUS: action.data
            };
        }
        case 'UPDATE_FAMILY_MEMBERS': {
            return {
                ...state,
                FAMILY_MEMBERS_LIST: action.payload
            };
        }
        case 'UPDATE_PORTFOLIO_FILTER': {
            return {
                ...state,
                PORTFOLIO_FILTER: action.payload
            };
        }
        case 'UPDATE_SIP_FILTER': {
            return {
                ...state,
                SIP_FILTER: action.payload
            };
        }
        case 'UPDATE_ORDERS_FILTER': {
            return {
                ...state,
                ORDERS_FILTER: action.payload
            };
        }
        case 'CLEAR_DATA': {
            return {
                USER_DATA: {},
                USER_TOKEN: null,
                REFRESH_TOKEN: null,
                NOTIFICATION_COUNT: null,
                QUIZ_DATA: [],
                COUNTRY_LIST: [],
                USER_KYC_DATA: {},
                SIGNUP_PROGRESS_DATA: {},
                ACCOUNT_STATUS: false,
                FAMILY_MEMBERS_LIST: [],
                PORTFOLIO_FILTER: { family_id: -1, investment_type: null },
                SIP_FILTER: { family_id: -1, investment_type: null },
                ORDERS_FILTER: { family_id: -1, order_type: null, order_status: null },
            };
        }
        default: {
            return state;
        }
    }
};

export default Reducer; 