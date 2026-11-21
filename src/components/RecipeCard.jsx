import { useStore } from "../store";

export default function RecipeCard({ recipe, priority = false }) {
  const isFav = useStore((s) => s.favorites.includes(recipe.id));
  const toggleFavorite = useStore((s) => s.toggleFavorite);

  return (
    <div className="border rounded p-3 shadow-sm relative">
      <button
        onClick={() => toggleFavorite(recipe.id)}
        aria-label={isFav ? `Remove ${recipe.name} from favorites` : `Add ${recipe.name} to favorites`}
        className="absolute top-5 right-5 bg-white rounded-full w-8 h-8 shadow"
      >
        {isFav ? "❤️" : "🤍"}
      </button>
      <img
        src={recipe.image}
        alt={`${recipe.name}, a ${recipe.cuisine} recipe`}
        width="300"
        height="112"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="w-full h-28 object-cover rounded"
      />
      <h2 className="font-semibold mt-2 text-sm">{recipe.name}</h2>
      <p className="text-sm">Cuisine: {recipe.cuisine}</p>
      <p className="text-sm">Rating: ⭐ {recipe.rating}</p>
    </div>
  );
}