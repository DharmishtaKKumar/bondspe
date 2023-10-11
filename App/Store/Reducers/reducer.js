// Initial State
const initialState = {
   USER_DATA: {},
   USER_TOKEN: null,
   REFRESH_TOKEN: null,
   NOTIFICATION_COUNT: null,
   QUIZ_DATA: [],
};

// Redux: Reducer
const Reducer = (state = initialState, action)   => {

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
        default: {
            return state;
        }
    }
};

export default Reducer; 