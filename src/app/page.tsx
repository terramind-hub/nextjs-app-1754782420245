import ProductGrid from '@/components/ProductGrid';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import { products, categories } from '@/lib/data';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to Our Store
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover amazing products at unbeatable prices. Shop with confidence and enjoy fast, free shipping.
          </p>
          <div className="max-w-md mx-auto">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.slice(0, 4).map((category) => (
              <div
                key={category.id}
                className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{category.icon || '📦'}</span>
                </div>
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <p className="text-muted-foreground text-sm mt-2">
                  {category.description || `Explore ${category.name.toLowerCase()}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar with Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-card rounded-lg p-6 border">
                <h3 className="font-semibold text-lg mb-4">Filter Products</h3>
                <CategoryFilter />
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
                <p className="text-muted-foreground">
                  Discover our handpicked selection of premium products
                </p>
              </div>
              
              <ProductGrid products={products} />
            </main>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Subscribe to our newsletter and be the first to know about new products, exclusive deals, and special offers.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg text-foreground"
            />
            <button className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}