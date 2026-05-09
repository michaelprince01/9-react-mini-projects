import { useState } from 'react';
import '../styles/testimonial.css';
const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      id: '01',
      quote: "This is the best product I've ever used!",
      author: 'Jane Doe',
    },
    {
      id: '02',
      quote: 'I highly recommend this product to everyone!',
      author: 'John Smith',
    },
    {
      id: '03',
      quote: 'This product has completely changed my life!',
      author: 'Bob Johnson',
    },
    {
      id: '04',
      quote: 'The customer support is just as amazing as the product itself!',
      author: 'Sarah Williams',
    },
    {
      id: '05',
      quote:
        'I was skeptical at first, but now I can’t imagine my day without it.',
      author: 'Michael Chen',
    },
    {
      id: '06',
      quote:
        'Simply incredible. It’s rare to find something that actually lives up to the hype.',
      author: 'Emily Davis',
    },
    {
      id: '07',
      quote: 'Efficient, elegant, and easy to use. 10/10 would buy again!',
      author: 'David Wilson',
    },
    {
      id: '08',
      quote:
        'The attention to detail in this product is absolutely world-class.',
      author: 'Jessica Taylor',
    },
  ];

  const handlePrevClick = () => {
    setCurrentIndex(
      (currentIndex + testimonials.length - 1) % testimonials.length,
    );
  };
  const handleNextClick = () => {
    setCurrentIndex((currentIndex + 1) % testimonials.length);
  };
  return (
    <div className='testimonials'>
      <div className='testimonials-no'>
        Testimonial: {testimonials[currentIndex].id}
      </div>
      <div className='testimonials-quote'>
        {testimonials[currentIndex].quote}
      </div>
      <div className='testimonials-author'>
        - {testimonials[currentIndex].author}
      </div>
      <div className='testimonials-nav'>
        <button onClick={handlePrevClick}>Prev</button>
        <button onClick={handleNextClick}>Next</button>
      </div>
    </div>
  );
};
export default Testimonial;
