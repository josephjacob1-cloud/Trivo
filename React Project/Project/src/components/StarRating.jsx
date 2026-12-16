
const StarRating = ({ rating = 0 }) => {
  const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

  const fullStars = Math.floor(safeRating);
  const hasHalfStar = safeRating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <span className="trv-star-rating" aria-label={`${safeRating} out of 5 stars`}>
      {[...Array(fullStars)].map((_, index) => (
        <i key={`full-${index}`} className="bi bi-star-fill" />
      ))}

      {hasHalfStar && (
        <i className="bi bi-star-half" />
      )}

      {[...Array(emptyStars)].map((_, index) => (
        <i key={`empty-${index}`} className="bi bi-star" />
      ))}
    </span>
  );
};

export default StarRating;
