
// Setup enzyme for React.
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

// Kill a warning.
console.warn = jest.fn((string) => {
    if (!string.match(/^Warning: componentWill(ReceiveProps|Mount) has been renamed/)) {
        // Can't use warn, so log instead.
        console.log(string)
    }
});

configure({ adapter: new Adapter() });
