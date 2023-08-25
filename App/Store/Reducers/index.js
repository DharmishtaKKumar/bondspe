import { combineReducers } from 'redux';

import Reducer from './reducer';

const rootReducer = combineReducers({
    EQPLUS: Reducer
});

export default rootReducer;
