import React from 'react';
import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';

const RatingStars = ({ rating }) => {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5 ? 1 : 0;
    const empty = 5 - (full + half);

    console.log(full, half, empty);

    return (
        <>
            {/* Full Star */}
            {
                Array.from({length: full}).map((_, i) => (
                    <FaStar key={"f"+i} />
                ))
            }

            {/* Half Star */}
            {
                half === 1 && <FaStarHalfAlt />
            }

            {/* Empty Star */}
            {
                Array(empty).fill(0).map((_, i) => (
                    <FaRegStar key={"e"+i} />
                ))
            }
        </>
    );
};

export default RatingStars;