import axios from 'axios';
import { useState, useEffect } from 'react';
import '../styles/meal.css';

const MealAPI = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const categoryUrl = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';

  // 🔹 Fetch meals based on category
  const fetchMeals = async (category = 'Chicken') => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
      );

      setItems(res.data.meals || []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [catRes, mealRes] = await Promise.all([
          axios.get(categoryUrl),
          axios.get(
            'https://www.themealdb.com/api/json/v1/1/filter.php?c=Chicken',
          ),
        ]);

        setCategories(catRes.data.meals);
        setItems(mealRes.data.meals || []);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔹 Render meals
  const itemsList = items.map(({ strMeal, strMealThumb, idMeal }) => {
    return (
      <section className='card' key={idMeal}>
        <img src={strMealThumb} alt={strMeal} />
        <section className='content'>
          <p>{strMeal}</p>
          <p>#{idMeal}</p>
        </section>
      </section>
    );
  });

  // 🔹 Render categories
  const categoryList = categories.map((cat) => {
    return (
      <button key={cat.strCategory} onClick={() => fetchMeals(cat.strCategory)}>
        {cat.strCategory}
      </button>
    );
  });

  return (
    <div className='container'>
      {/* Categories */}
      <div className='category'>{categoryList}</div>

      {/* Loading */}
      {loading && <h2>Loading...</h2>}

      {/* Error */}
      {error && <h2>{error}</h2>}

      <div className='items-container'>
        {/* Meals */}
        {!loading && !error && itemsList}
      </div>
    </div>
  );
};

export default MealAPI;
