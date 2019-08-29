
// Setup enzyme for React.
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
console.warn = jest.fn();

configure({ adapter: new Adapter() });
