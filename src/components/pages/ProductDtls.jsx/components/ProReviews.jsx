
import { useState } from "react";

const ProReviews = function ({ product }) {
    const [name, setName] = useState("");
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(5);
    const [reviews, setReviews] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newReview = {
            name: name.trim(),
            comment: comment.trim(),
            rating: rating,
            date: new Date().toLocaleDateString()
        };

        setReviews((prev) => [newReview, ...prev]);

        setName("");
        setComment("");
        setRating(5);
    };

    return (
        <section className="w-full mt-12">

            {/* Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <h2 className="text-black1 text-2xl md:text-3xl font-monts font-bold">
                    Customer Reviews
                </h2>

                <span className="text-grey1 text-sm font-monts">
                    {product.reviews} customer reviews
                </span>
            </div>

            {/* Review Form */}
            <div className="w-full bg-[#f8f8f8] rounded-xl p-6 md:p-8">

                <h3 className="text-black1 text-xl font-monts font-bold mb-6">
                    Write a Review
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    {/* Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black1 font-monts font-semibold">
                            Your Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            required
                            className="w-full bg-white border border-black1/15 rounded-lg px-4 py-3 outline-none focus:border-orange1 font-monts"
                        />
                    </div>

                    {/* Rating */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black1 font-monts font-semibold">
                            Your Rating
                        </label>

                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    className={`text-3xl transition ${
                                        star <= rating
                                            ? "text-yellow1"
                                            : "text-grey1/30"
                                    }`}
                                    aria-label={`Rate ${star} out of 5`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Comment */}
                    <div className="flex flex-col gap-2">
                        <label className="text-black1 font-monts font-semibold">
                            Your Review
                        </label>

                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Share your experience with this product..."
                            rows={5}
                            required
                            className="w-full bg-white border border-black1/15 rounded-lg px-4 py-3 outline-none focus:border-orange1 font-monts resize-y"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="self-start bg-orange1 text-white font-monts font-bold px-8 py-4 rounded-lg hover:bg-black1 transition"
                    >
                        Submit Review
                    </button>

                </form>
            </div>

            {/* Review List */}
            <div className="mt-10">

                <h3 className="text-black1 text-xl font-monts font-bold mb-6">
                    Recent Reviews ({reviews.length})
                </h3>

                {reviews.length === 0 ? (
                    <p className="text-grey1 font-monts py-6 border-y border-black1/10">
                        No customer reviews have been submitted here yet.
                    </p>
                ) : (
                    <div className="flex flex-col gap-6">

                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="border-b border-black1/10 pb-6"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3">

                                    <h4 className="text-black1 font-monts font-bold">
                                        {review.name}
                                    </h4>

                                    <span className="text-grey1 text-sm font-monts">
                                        {review.date}
                                    </span>

                                </div>

                                <div className="flex gap-1 text-yellow1 mt-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star}>
                                            {star <= review.rating ? "★" : "☆"}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-grey1 font-monts leading-7 mt-3">
                                    {review.comment}
                                </p>
                            </div>
                        ))}

                    </div>
                )}

            </div>

        </section>
    );
};

export default ProReviews;