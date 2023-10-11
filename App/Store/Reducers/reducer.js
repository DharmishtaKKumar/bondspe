// Initial State
const initialState = {
    USER_DATA: {},
    USER_TOKEN: null,
    REFRESH_TOKEN: null,
    USER_KYC_DATA: {}
};

// Redux: Reducer
const Reducer = (state = initialState, action) => {
    console.log('reducer data data ::=>', action.type);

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
        case 'GENERAL_KYC_INFO': {
            return {
                ...state,
                USER_KYC_DATA: action.data
            }
        }
        default: {
            return state;
        }
    }
};

export default Reducer; 