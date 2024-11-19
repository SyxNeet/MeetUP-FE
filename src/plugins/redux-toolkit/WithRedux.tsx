import React from 'react';
import { Provider } from 'react-redux';

import store from './store';

function WithRedux<T>(Component: React.FunctionComponent<T>) {
    return function inject(props: any) {
        //need to replace any, "Type 'T' is not assignable to type 'IntrinsicAttributes & T'."
        const EnhancedComponent = () => (
            <Provider store={store}>
                <Component {...props} />
            </Provider>
        );

        return <EnhancedComponent />;
    };
}

export default WithRedux;
