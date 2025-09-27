import logo from './logo.svg';
import { ReduceRedux } from './ReduceRedux';
import { Provider } from 'react-redux';
import { Store } from './StoreRedux';

import { ChildrenForRedux } from './ChildrenForRedux';
function App() {
return (
 <>
    <Provider store={Store}>
      <ChildrenForRedux />
    </Provider>
      </>
);
}

export default App;