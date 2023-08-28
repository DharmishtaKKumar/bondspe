import { combineReducers } from 'redux';

import Reducer from './reducer';

const rootReducer = combineReducers({
    EQPLUS: Reducer
    // ...Reducer
});

export default rootReducer;
