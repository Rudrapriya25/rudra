import { createStore } from 'redux';
import ReduceRedex, { initialstate } from './ReduceRedux';
export const Store = createStore(ReduceRedex,initialstate);