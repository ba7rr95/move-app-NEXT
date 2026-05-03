import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
  en: {
    navHome: 'Home',
    navMovies: 'Movies',
    navFavorites: 'Favorites',
    navWatchlist: 'Watchlist',
    navAddMovie: 'Add Movie',
    navAbout: 'About',
    navContact: 'Contact',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    loggedInAs: 'Logged in as {{name}}',
    toggleTheme: 'Switch to {{mode}} theme',
    toggleLanguage: 'Switch language',
    light: 'light',
    dark: 'dark',
    homeEyebrow: 'Discover, collect, and share',
    homeTitle: 'Your movie watchlist, polished for every screen.',
    homeIntro:
      'MovieVerse helps you browse popular films, search by title, save your own recommendations, and manage a simple authenticated movie collection.',
    browseMovies: 'Browse Movies',
    moviesIntro: 'Browse popular titles or search the catalog.',
    liveSearchMovies: 'Live search movies',
    unableLoadMovies: 'Unable to load movies. Please try again.',
    noMoviesFound: 'No movies found.',
    noDescription: 'No description available.',
    addFavorite: 'Add to favorites',
    removeFavorite: 'Remove from favorites',
    addWatchlist: 'Add to watchlist',
    removeWatchlist: 'Remove from watchlist',
    watchlistButton: 'Watchlist',
    remove: 'Remove',
    editMovie: 'Edit movie',
    favoritesIntro: 'Movies you marked with the heart icon.',
    noFavorites: 'No favorite movies yet.',
    watchlistIntro: 'Movies saved to watch later.',
    emptyWatchlist: 'Your watchlist is empty.',
    back: 'Back',
    movieNotFound: 'Movie not found.',
    unableLoadDetails: 'Unable to load movie details.',
    addMovieIntro: 'Save a movie recommendation to your local collection.',
    editMovieTitle: 'Edit Movie',
    editMovieIntro: 'Update movie details without leaving the app.',
    unableLoadMovie: 'Unable to load movie.',
    unableUpdateMovie: 'Unable to update movie',
    updateMovie: 'Update Movie',
    saveMovie: 'Save Movie',
    title: 'Title',
    description: 'Description',
    imageUrl: 'Image URL',
    rating: 'Rating',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    message: 'Message',
    fieldRequired: '{{field}} is required.',
    validUrl: 'Enter a valid URL.',
    validEmail: 'Enter a valid email.',
    ratingRange: 'Rating must be between 0 and 10.',
    passwordLength: 'Use at least 6 characters.',
    contactTitle: 'Contact',
    contactIntro: 'Have a question or recommendation? Send a message.',
    sendMessage: 'Send Message',
    messageSent: 'Message sent successfully',
    aboutTitle: 'About MovieVerse',
    aboutOne:
      'MovieVerse is a modern React movie discovery app built with Material UI, route protection, JWT-style mock authentication, Axios API handling, and responsive layouts. It can connect to TMDB for live data or run with bundled fallback movies for local development.',
    aboutTwo:
      'The app is organized around reusable components, context providers, services, hooks, and focused pages so it can grow into a real production project cleanly.',
    loginIntro: 'Sign in to manage your movie collection.',
    noAccount: 'No account yet?',
    registerIntro: 'Create an account to add movies.',
    createAccount: 'Create Account',
    alreadyRegistered: 'Already registered?',
    pageNotFound: 'Page not found',
    pageNotFoundIntro: 'The page you are looking for does not exist.',
    goHome: 'Go Home',
    accountExists: 'An account with this email already exists.',
    invalidLogin: 'Invalid email or password.',
    welcomeBack: 'Welcome back, {{name}}',
    accountCreated: 'Account created for {{name}}',
    loggedOut: 'You have been logged out',
    movieAdded: 'Movie added successfully',
    movieUpdated: 'Movie updated successfully',
    addedFavorites: 'Added to favorites',
    removedFavorites: 'Removed from favorites',
    addedWatchlist: 'Added to watchlist',
    removedWatchlist: 'Removed from watchlist',
  },
  ar: {
    navHome: 'الرئيسية',
    navMovies: 'الأفلام',
    navFavorites: 'المفضلة',
    navWatchlist: 'قائمة المشاهدة',
    navAddMovie: 'إضافة فيلم',
    navAbout: 'عن الموقع',
    navContact: 'تواصل معنا',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    loggedInAs: 'مسجل باسم {{name}}',
    toggleTheme: 'تغيير الوضع إلى {{mode}}',
    toggleLanguage: 'تغيير اللغة',
    light: 'الفاتح',
    dark: 'الداكن',
    homeEyebrow: 'اكتشف واجمع وشارك',
    homeTitle: 'قائمة أفلامك بشكل أنيق على كل الشاشات.',
    homeIntro:
      'يساعدك MovieVerse على تصفح الأفلام الشائعة، والبحث بالاسم، وحفظ ترشيحاتك، وإدارة مجموعة أفلام بسيطة بحساب مسجل.',
    browseMovies: 'تصفح الأفلام',
    moviesIntro: 'تصفح الأفلام الشائعة أو ابحث في القائمة.',
    liveSearchMovies: 'بحث مباشر عن الأفلام',
    unableLoadMovies: 'تعذر تحميل الأفلام. حاول مرة أخرى.',
    noMoviesFound: 'لا توجد نتائج.',
    noDescription: 'لا يوجد وصف متاح.',
    addFavorite: 'إضافة إلى المفضلة',
    removeFavorite: 'إزالة من المفضلة',
    addWatchlist: 'إضافة إلى قائمة المشاهدة',
    removeWatchlist: 'إزالة من قائمة المشاهدة',
    watchlistButton: 'قائمة المشاهدة',
    remove: 'إزالة',
    editMovie: 'تعديل الفيلم',
    favoritesIntro: 'الأفلام التي أضفتها إلى المفضلة.',
    noFavorites: 'لا توجد أفلام مفضلة بعد.',
    watchlistIntro: 'الأفلام المحفوظة للمشاهدة لاحقًا.',
    emptyWatchlist: 'قائمة المشاهدة فارغة.',
    back: 'رجوع',
    movieNotFound: 'الفيلم غير موجود.',
    unableLoadDetails: 'تعذر تحميل تفاصيل الفيلم.',
    addMovieIntro: 'احفظ ترشيح فيلم في مجموعتك المحلية.',
    editMovieTitle: 'تعديل الفيلم',
    editMovieIntro: 'حدّث بيانات الفيلم بدون مغادرة التطبيق.',
    unableLoadMovie: 'تعذر تحميل الفيلم.',
    unableUpdateMovie: 'تعذر تحديث الفيلم',
    updateMovie: 'تحديث الفيلم',
    saveMovie: 'حفظ الفيلم',
    title: 'العنوان',
    description: 'الوصف',
    imageUrl: 'رابط الصورة',
    rating: 'التقييم',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    message: 'الرسالة',
    fieldRequired: '{{field}} مطلوب.',
    validUrl: 'أدخل رابطًا صحيحًا.',
    validEmail: 'أدخل بريدًا إلكترونيًا صحيحًا.',
    ratingRange: 'التقييم يجب أن يكون بين 0 و10.',
    passwordLength: 'استخدم 6 أحرف على الأقل.',
    contactTitle: 'تواصل معنا',
    contactIntro: 'عندك سؤال أو ترشيح؟ ابعت لنا رسالة.',
    sendMessage: 'إرسال الرسالة',
    messageSent: 'تم إرسال الرسالة بنجاح',
    aboutTitle: 'عن MovieVerse',
    aboutOne:
      'MovieVerse تطبيق حديث لاكتشاف الأفلام مبني بـ React وMaterial UI، مع حماية للصفحات، وتسجيل دخول تجريبي بأسلوب JWT، وتعامل مع API عبر Axios، وتصميم متجاوب. يمكنه الاتصال بـ TMDB للبيانات الحية أو استخدام بيانات محلية أثناء التطوير.',
    aboutTwo:
      'التطبيق منظم بمكونات قابلة لإعادة الاستخدام، وContext Providers، وخدمات، وHooks، وصفحات واضحة حتى يمكن تطويره لاحقًا بسهولة.',
    loginIntro: 'سجل الدخول لإدارة مجموعة أفلامك.',
    noAccount: 'ليس لديك حساب؟',
    registerIntro: 'أنشئ حسابًا لإضافة الأفلام.',
    createAccount: 'إنشاء حساب',
    alreadyRegistered: 'لديك حساب بالفعل؟',
    pageNotFound: 'الصفحة غير موجودة',
    pageNotFoundIntro: 'الصفحة التي تبحث عنها غير موجودة.',
    goHome: 'العودة للرئيسية',
    accountExists: 'يوجد حساب بهذا البريد الإلكتروني بالفعل.',
    invalidLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    welcomeBack: 'مرحبًا بعودتك، {{name}}',
    accountCreated: 'تم إنشاء حساب {{name}}',
    loggedOut: 'تم تسجيل الخروج',
    movieAdded: 'تمت إضافة الفيلم بنجاح',
    movieUpdated: 'تم تحديث الفيلم بنجاح',
    addedFavorites: 'تمت الإضافة إلى المفضلة',
    removedFavorites: 'تمت الإزالة من المفضلة',
    addedWatchlist: 'تمت الإضافة إلى قائمة المشاهدة',
    removedWatchlist: 'تمت الإزالة من قائمة المشاهدة',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === 'ar' ? 'en' : 'ar';
      localStorage.setItem('language', next);
      return next;
    });
  };

  const t = useCallback((key, params = {}) => {
    const template = translations[language][key] || translations.en[key] || key;
    return Object.entries(params).reduce(
      (text, [paramKey, value]) => text.replaceAll(`{{${paramKey}}}`, value),
      template,
    );
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      isArabic: language === 'ar',
      toggleLanguage,
      t,
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}
