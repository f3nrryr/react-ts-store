import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Product, Review } from '@/types';
import { apiService } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { ArrowLeft, ShoppingCart, Star, ZoomIn } from 'lucide-react';
import ImageModal from '@/components/UI/ImageModal';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (id) {
        try {
          const [productData, reviewsData] = await Promise.all([
            apiService.getProduct(parseInt(id)),
            apiService.getProductReviews(parseInt(id))
          ]);
          setProduct(productData);
          setReviews(reviewsData);
        } catch (error) {
          console.error('Failed to load product:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };

  const handleNextImage = () => {
    setSelectedImage(prev => (prev + 1) % productImages.length);
  };

  const handlePrevImage = () => {
    setSelectedImage(prev => (prev - 1 + productImages.length) % productImages.length);
  };

  // Mock images for gallery
  const productImages = [
    product?.image || '',
    product?.image || '',
    product?.image || '',
    product?.image || ''
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div 
          className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"
          data-testid="loading-spinner"
        ></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" data-testid="product-not-found">
            Товар не найден
          </h1>
          <Link to="/" className="btn-primary">
            На главную
          </Link>
        </div>
      </div>
    );
  }

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="product-detail">
      {/* Navigation */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        data-testid="back-button"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Назад
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg overflow-hidden border relative group">
            <img
              src={productImages[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover cursor-zoom-in"
              onClick={() => setIsImageModalOpen(true)}
              data-testid="product-main-image"
            />
            <button
              onClick={() => setIsImageModalOpen(true)}
              className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid="zoom-image-button"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2" data-testid="product-image-gallery">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`bg-white rounded-lg border-2 overflow-hidden ${
                  selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                }`}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-20 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 
              className="text-3xl font-bold text-gray-900 mb-2"
              data-testid="product-name"
            >
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <div 
                className="flex items-center"
                data-testid="product-rating"
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  ({reviews.length} отзывов)
                </span>
              </div>
              <span 
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}
                data-testid="product-stock-status"
              >
                {product.inStock ? 'В наличии' : 'Нет в наличии'}
              </span>
            </div>
          </div>

          <div 
            className="text-4xl font-bold text-primary-600"
            data-testid="product-price"
          >
            {formatPrice(product.price)}
          </div>

          <p 
            className="text-gray-700 text-lg leading-relaxed"
            data-testid="product-description"
          >
            {product.description}
          </p>

          <div className="space-y-4">
            <div className="flex space-x-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                data-testid="add-to-cart-button"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Добавить в корзину</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div data-testid="product-category">
                <strong>Категория:</strong> 
                <span className="ml-2 capitalize">{product.category}</span>
              </div>
              <div data-testid="delivery-info">
                <strong>Доставка:</strong> 
                <span className="ml-2">1-3 дня</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div 
        className="mt-12 bg-white rounded-lg border p-6"
        data-testid="reviews-section"
      >
        <h2 className="text-2xl font-bold mb-6">Отзывы ({reviews.length})</h2>
        
        {reviews.length === 0 ? (
          <div 
            className="text-center py-8"
            data-testid="no-reviews-message"
          >
            <p className="text-gray-500">Пока нет отзывов о этом товаре.</p>
          </div>
        ) : (
          <div className="space-y-6" data-testid="reviews-list">
            {reviews.map((review) => (
              <div 
                key={review.id} 
                className="border-b pb-6 last:border-b-0"
                data-testid={`review-${review.id}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center"
                      data-testid="review-author-avatar"
                    >
                      <span className="font-semibold text-gray-600">
                        {review.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 
                        className="font-semibold"
                        data-testid="review-author-name"
                      >
                        {review.author}
                      </h4>
                      <div 
                        className="flex items-center"
                        data-testid="review-rating"
                      >
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span 
                    className="text-sm text-gray-500"
                    data-testid="review-date"
                  >
                    {new Date(review.date).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <p 
                  className="text-gray-700"
                  data-testid="review-comment"
                >
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Additional Info */}
      <div 
        className="mt-12 bg-white rounded-lg border p-6"
        data-testid="additional-info-section"
      >
        <h2 className="text-2xl font-bold mb-4">Описание товара</h2>
        <p className="text-gray-700 leading-relaxed">
          {product.description} Это высококачественный продукт, который прослужит вам долгое время. 
          Мы гарантируем качество и предоставляем полную поддержку нашим клиентам.
        </p>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center" data-testid="quality-guarantee">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-blue-600 font-bold">✓</span>
            </div>
            <h3 className="font-semibold">Гарантия качества</h3>
            <p className="text-sm text-gray-600">30 дней на возврат</p>
          </div>
          <div className="text-center" data-testid="delivery-feature">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-bold">🚚</span>
            </div>
            <h3 className="font-semibold">Быстрая доставка</h3>
            <p className="text-sm text-gray-600">1-3 рабочих дня</p>
          </div>
          <div className="text-center" data-testid="support-feature">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-purple-600 font-bold">🔧</span>
            </div>
            <h3 className="font-semibold">Поддержка</h3>
            <p className="text-sm text-gray-600">24/7 помощь</p>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        images={productImages}
        currentIndex={selectedImage}
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onNext={handleNextImage}
        onPrev={handlePrevImage}
      />
    </div>
  );
};

export default ProductDetail;