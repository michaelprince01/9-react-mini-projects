import Accordions from './components/Accordions';
import Calculator from './components/Calculator';
import Counter from './components/Counter';
import FormValidation from './components/FormValidation';
import HiddenSearchBar from './components/HiddenSearchBar';
import MealAPI from './components/MealAPI';
import Testimonial from './components/Testimonial';
import Todo from './components/Todo';
import ToggleBackgroundColor from './components/ToggleBackgroundColor';
import { accordionData } from './utils/content';

const App = () => {
  return (
    <>
      {/* <Counter /> */}
      {/* <Todo /> */}
      {/* <MealAPI /> */}
      {/* <Calculator /> */}
      {/* <ToggleBackgroundColor /> */}
      {/* <HiddenSearchBar /> */}
      {/* <Testimonial /> */}
      <div className='accordion'>
        {accordionData.map(({ title, content }) => (
          <Accordions title={title} content={content} />
        ))}
      </div>
      {/* <FormValidation /> */}
    </>
  );
};
export default App;
