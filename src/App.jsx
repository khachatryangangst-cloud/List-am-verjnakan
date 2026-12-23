import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DeliveryGuidePage from './pages/DeliveryGuidePage';
import LoginPage from './pages/LoginPage';
import CategoriesPage from './pages/CategoriesPage';
import ListingDetailPage from './pages/ListingDetailPage';
import PostAdPage from './pages/PostAdPage';
import FavoritesPage from './pages/FavoritesPage';
import MyAccountPage from './pages/MyAccountPage';
import ShopsPage from './pages/ShopsPage';

const ROUTES = {
  home: '/',
  'delivery-guide': '/delivery-guide/buy',
  login: '/login?next=%2Fmy',
  categories: '/categories',
  item: '/item',
  'post-ad': '/post-ad',
  favorites: '/favorites',
  my: '/my',
  shops: '/shops',
};

function getPageFromPath() {
  const path = window.location.pathname;
  if (path.includes('login')) return 'login';
  if (path.includes('delivery-guide')) return 'delivery-guide';
  if (path.includes('categories')) return 'categories';
  if (path.includes('item')) return 'item';
  if (path.includes('post-ad')) return 'post-ad';
  if (path.includes('favorites')) return 'favorites';
  if (path.includes('shops')) return 'shops';
  if (path.endsWith('/my')) return 'my';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromPath);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [favorites, setFavorites] = useState(['el-1', 'car-1']);
  const [selectedListing, setSelectedListing] = useState(null);

  useEffect(() => {
    const onPopState = () => setCurrentPage(getPageFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page) => {
    setCurrentPage(page);
    window.history.pushState({}, '', ROUTES[page] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openListing = (listing) => {
    setSelectedListing(listing);
    setCurrentPage('item');
    window.history.pushState({}, '', `${ROUTES.item}/${listing.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (currentPage === 'login') {
    return <LoginPage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f7] text-gray-900">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        favoritesCount={favorites.length}
        onResetFilter={() => setSelectedCategory(null)}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenListing={openListing}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {currentPage === 'delivery-guide' && <DeliveryGuidePage onNavigate={navigate} />}
        {currentPage === 'categories' && (
          <CategoriesPage
            onNavigate={navigate}
            onSelectCategory={setSelectedCategory}
          />
        )}
        {currentPage === 'item' && (
          <ListingDetailPage
            listing={selectedListing}
            onNavigate={navigate}
            isFavorite={selectedListing ? favorites.includes(selectedListing.id) : false}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {currentPage === 'post-ad' && <PostAdPage onNavigate={navigate} />}
        {currentPage === 'favorites' && (
          <FavoritesPage
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onOpenListing={openListing}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'my' && (
          <MyAccountPage onNavigate={navigate} favoritesCount={favorites.length} />
        )}
        {currentPage === 'shops' && <ShopsPage onNavigate={navigate} />}
      </div>

      <Footer onNavigate={navigate} />
    </div>
  );
}
