// Imports: Dependencies
import { all, fork } from 'redux-saga/effects';

// Imports: Redux Sagas
import { watchProfile } from './sagas';

// Redux Saga: Root Saga
export function* rootSaga() {
    yield all([
        fork(watchProfile),
    ]);
};
