// Initial State
const initialState = {
   USER_DATA: {},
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
        default: {
            return state;
        }
    }
};

export default Reducer; 