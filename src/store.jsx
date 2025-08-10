import { createStore, combineReducers, applyMiddleware,compose } from 'redux';
import { thunk } from 'redux-thunk';
import {TodoReducer} from './Reducers/TodoReducer'

const reducer = combineReducers({
    Todo: TodoReducer
})

const initialState = {

}

const middleware = [thunk]

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const Store = createStore(
    reducer,
    initialState,
    composeEnhancers(applyMiddleware(...middleware))
)

export default Store;