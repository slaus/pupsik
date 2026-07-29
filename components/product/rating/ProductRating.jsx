import React from 'react';

const ProductRating = ({ product, rating, reviews }) => {
  if (rating == null) {
    return <div className="flex align-center gap-5 text-sm mt-4">Відгуків ще немає</div>;
  }

  const fullStars = Math.floor(rating);
  const totalStars = 5;
  const emptyStars = totalStars - fullStars;

  const stars = [];
  for (let i = 0; i < fullStars; i++) {
    stars.push('full');
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push('empty');
  }

  return (
    <div className="flex align-center gap-5 text-sm mt-4">
      <div className="flex align-center">
        {stars.map((type, index) => (
          <img
            key={index}
            src={type === 'full' ? '/images/star.svg' : '/images/starempty.svg'}
            alt={type === 'full' ? 'full star' : 'empty star'}
          />
        ))}
      </div>
      {reviews !== undefined && <span className="flex align-center">({reviews} відгуків)</span>}
    </div>
  );
};

export default ProductRating;