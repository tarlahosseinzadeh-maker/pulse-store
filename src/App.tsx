import { useState } from 'react'
import {
  Search, ShoppingBag, UserRound, Menu, X,
  ArrowLeft, Heart, Star, Truck, ShieldCheck,
  RefreshCw, Camera, Send, Plus, Check
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'کفش رانینگ نوا پرو',
    category: 'کفش',
    price: 2850000,
    oldPrice: 3500000,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85',
    tag: 'پرفروش'
  },
  {
    id: 2,
    name: 'کفش ورزشی ایر فلو',
    category: 'کفش',
    price: 3190000,
    oldPrice: null,
    discount: null,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&auto=format&fit=crop&q=85',
    tag: 'جدید'
  },
  {
    id: 3,
    name: 'ساک ورزشی اکتیو',
    category: 'اکسسوری',
    price: 1250000,
    oldPrice: 1550000,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=85',
    tag: ''
  },
  {
    id: 4,
    name: 'کفش اسپرت کلاسیک',
    category: 'کفش',
    price: 2450000,
    oldPrice: null,
    discount: null,
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700&auto=format&fit=crop&q=85',
    tag: 'محبوب'
  }
]

const categories = [
  {
    name: 'کفش ورزشی',
    subtitle: 'قدم‌هایی برای موفقیت',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85'
  },
  {
    name: 'پوشاک ورزشی',
    subtitle: 'راحتی در هر حرکت',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&auto=format&fit=crop&q=85'
  },
  {
    name: 'تجهیزات ورزشی',
    subtitle: 'ابزار رسیدن به هدف',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=85'
  },
  {
    name: 'اکسسوری',
    subtitle: 'جزئیات مهم هستند',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=85'
  }
]

const formatPrice = (price: number) =>
  price.toLocaleString('fa-IR') + ' تومان'

function App() {
  const [cart, setCart] = useState<number[]>([])
  const [favorites, setFavorites] = useState<number[]>([])
  const [activeCategory, setActiveCategory] = useState('همه')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null)
  const [toast, setToast] = useState('')

  const filteredProducts = products.filter(product => {
    const categoryMatch =
      activeCategory === 'همه' || product.category === activeCategory
    const searchMatch = product.name.includes(search)
    return categoryMatch && searchMatch
  })

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const addToCart = (id: number) => {
    setCart(prev => [...prev, id])
    const product = products.find(item => item.id === id)
    setToast(`${product?.name ?? 'محصول'} به سبد خرید اضافه شد`)
    window.setTimeout(() => setToast(''), 2600)
  }

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const index = prev.indexOf(id)
      if (index === -1) return prev
      return prev.filter((_, itemIndex) => itemIndex !== index)
    })
  }

  const cartProducts = cart.map(id => products.find(product => product.id === id)).filter(Boolean) as (typeof products)[number][]
  const cartTotal = cartProducts.reduce((total, product) => total + product.price, 0)

  return (
    <div dir="rtl" className="min-h-screen bg-white text-[#172B45]">

      {/* Announcement */}
      <div className="bg-[#172B45] text-white text-center py-2.5 px-4 text-xs sm:text-sm">
        ارسال رایگان برای خریدهای بالای ۳ میلیون تومان
        <span className="text-[#B7C9D8] mr-2">|</span>
        فرصتی برای شروعی بهتر
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#EDF0F3]">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="h-[78px] flex items-center justify-between gap-5">

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden p-2"
              aria-label="منو"
            >
              {mobileMenu ? <X size={23}/> : <Menu size={23}/>}
            </button>

            <a href="#" className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#172B45] text-white flex items-center justify-center font-black text-xl">
                P
              </div>
              <div>
                <div className="text-[23px] font-black tracking-[2px] leading-none">
                  PULSE
                </div>
                <div className="text-[8px] tracking-[3px] text-gray-400 mt-1">
                  SPORTS STORE
                </div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#526174]">
              <a href="#" className="text-[#172B45] font-bold">صفحه اصلی</a>
              <a href="#categories" className="hover:text-[#7893AC] transition">دسته‌بندی‌ها</a>
              <a href="#products" className="hover:text-[#7893AC] transition">فروشگاه</a>
              <a href="#offers" className="hover:text-[#7893AC] transition">پیشنهاد ویژه</a>
              <a href="#blog" className="hover:text-[#7893AC] transition">مجله ورزشی</a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                aria-label="جستجو"
              >
                <Search size={20}/>
              </button>
              <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition" aria-label="حساب کاربری">
                <UserRound size={20}/>
              </button>
              <button onClick={() => setCartOpen(true)} className="relative p-2 hover:bg-gray-100 rounded-full transition" aria-label="سبد خرید">
                <ShoppingBag size={21}/>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -left-1 bg-[#172B45] text-white rounded-full w-5 h-5 text-[10px] flex items-center justify-center">
                    {cart.length.toLocaleString('fa-IR')}
                  </span>
                )}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4">
              <div className="relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18}/>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="نام محصول مورد نظر را جستجو کنید..."
                  className="w-full bg-[#F5F7F9] rounded-xl py-3 pr-12 pl-4 outline-none focus:ring-1 focus:ring-[#7893AC] text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {mobileMenu && (
          <nav className="lg:hidden bg-white border-t border-gray-100 p-5 flex flex-col gap-5 text-sm">
            <a onClick={() => setMobileMenu(false)} href="#">صفحه اصلی</a>
            <a onClick={() => setMobileMenu(false)} href="#categories">دسته‌بندی‌ها</a>
            <a onClick={() => setMobileMenu(false)} href="#products">فروشگاه</a>
            <a onClick={() => setMobileMenu(false)} href="#offers">پیشنهاد ویژه</a>
            <a onClick={() => setMobileMenu(false)} href="#blog">مجله ورزشی</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#eef3f7]">
        <div className="absolute inset-y-0 right-[58%] hidden w-[42%] bg-[#dfe8ef] lg:block"/>
        <div className="absolute -left-28 -top-28 h-72 w-72 rounded-full border-[55px] border-white/40"/>
        <div className="relative max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] min-h-[560px] lg:min-h-[650px] items-center gap-10">

            <div className="order-2 lg:order-1 py-12 lg:py-16 max-w-xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#d6e0e8] bg-white/80 px-4 py-2 text-xs font-bold text-[#71869A] shadow-sm backdrop-blur">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#172B45] text-[9px] text-white">NEW</span>
                کالکشن بهار و تابستان ۱۴۰۵
              </div>

              <h1 className="hero-title-reveal mt-7 text-[42px] sm:text-6xl lg:text-[68px] leading-[1.25] font-black text-[#172B45]">
                <span className="hero-title-line">بیشتر حرکت کن.</span>
                <br/>
                <span className="hero-title-line relative inline-block text-[#7893AC]">
                  فراتر برو.
                  <span className="absolute -bottom-1 right-0 h-2 w-full -rotate-1 rounded-full bg-[#7893AC]/20"/>
                </span>
              </h1>

              <p className="text-[#64758a] leading-9 mt-6 text-sm sm:text-base max-w-md">
                تجهیزات حرفه‌ای و سبک‌های تازه، برای شروعی قوی‌تر و حرکت‌هایی با قدرت بیشتر.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="#products"
                  className="group bg-[#172B45] text-white px-7 py-4 rounded-xl text-sm font-bold flex items-center gap-4 shadow-[0_16px_35px_rgba(23,43,69,.18)] hover:-translate-y-0.5 hover:bg-[#294461] transition"
                >
                  شروع خرید
                  <ArrowLeft className="transition group-hover:-translate-x-1" size={17}/>
                </a>
                <a
                  href="#categories"
                  className="border border-[#cbd7e1] bg-white/50 text-[#172B45] px-7 py-4 rounded-xl text-sm font-bold hover:bg-white transition"
                >
                  مشاهده دسته‌بندی‌ها
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-10 pt-7 border-t border-[#dfe6ec] max-w-md">
                <div>
                  <div className="font-black text-2xl text-[#172B45]">۵۰۰+</div>
                  <div className="text-xs text-[#8794a2] mt-1">محصول متنوع</div>
                </div>
                <div>
                  <div className="font-black text-2xl text-[#172B45]">۱۰+ برند</div>
                  <div className="text-xs text-[#8794a2] mt-1">برند معتبر</div>
                </div>
                <div>
                  <div className="font-black text-2xl text-[#172B45]">۲۴/۷</div>
                  <div className="text-xs text-[#8794a2] mt-1">پشتیبانی</div>
                </div>
              </div>
            </div>

            <div className="hero-motion-stage order-1 lg:order-2 relative h-[360px] sm:h-[460px] lg:h-[610px]">
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />

              {/* hero motion collage */}
              <div className="hero-main-card">
                <div className="hero-sky-glow" />
                <div className="hero-track-lines" />
                <div className="hero-speed-lines" aria-hidden="true">
                  <span /><span /><span /><span />
                </div>

                <div className="hero-shoe-wrap" role="img" aria-label="کفش ورزشی پالس">
                  <div className="hero-shoe-halo" />
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=90"
                    alt=""
                    className="hero-shoe-image"
                  />
                  <div className="hero-motion-tag">
                    <strong>۰۱</strong>
                    <span>PULSE<br/>MOTION</span>
                  </div>
                </div>

                <div className="hero-shine" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172B45]/25 via-transparent to-white/5" />
              </div>

              <div className="hero-preview-card hero-preview-left">
                <img src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500&auto=format&fit=crop&q=85" alt="حرکت و تناسب اندام" />
                <span>MOVE</span>
              </div>

              <div className="hero-preview-card hero-preview-right">
                <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=85" alt="تمرین ورزشی" />
                <span>POWER</span>
              </div>

              <div className="hero-floating-badge absolute left-1 top-12 sm:left-4 lg:left-0 rounded-full bg-[#172B45] text-white w-[96px] h-[96px] flex flex-col items-center justify-center shadow-[0_18px_40px_rgba(23,43,69,.25)] rotate-6">
                <span className="text-[10px] text-white/70">تا سقف</span>
                <strong className="text-3xl mt-1">۳۰٪</strong>
                <span className="text-[9px] mt-0.5">تخفیف</span>
              </div>

              <div className="hero-floating-card absolute bottom-7 right-2 sm:right-0 rounded-2xl border border-white/70 bg-white/95 p-4 sm:p-5 shadow-[0_18px_45px_rgba(23,43,69,.16)] backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3f7] text-[#526F8C]"><Truck size={21}/></div>
                  <div>
                    <div className="text-xs font-black text-[#172B45]">ارسال همان روز</div>
                    <div className="mt-1 text-[10px] text-[#8794a2]">برای سفارش‌های امروز</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-[#EDF0F3]">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'ارسال سریع', desc: 'تحویل در کوتاه‌ترین زمان' },
            { icon: ShieldCheck, title: 'ضمانت اصالت', desc: 'خرید با خیال راحت' },
            { icon: RefreshCw, title: 'امکان تعویض', desc: '۷ روز ضمانت بازگشت' },
            { icon: Star, title: 'کیفیت برتر', desc: 'انتخاب بهترین برندها' }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F0F4F7] flex items-center justify-center text-[#526F8C] shrink-0">
                <item.icon size={21}/>
              </div>
              <div>
                <div className="font-bold text-sm">{item.title}</div>
                <div className="text-[11px] text-gray-400 mt-1">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-[1440px] mx-auto px-5 lg:px-12 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs text-[#7893AC] font-bold">انتخاب کن و شروع کن</span>
            <h2 className="text-2xl sm:text-3xl font-black mt-2">دسته‌بندی محصولات</h2>
          </div>
          <a href="#products" className="hidden sm:flex items-center gap-2 text-sm text-[#7893AC]">
            همه محصولات <ArrowLeft size={16}/>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map(category => (
            <a
              href="#products"
              key={category.name}
              className="group relative h-[230px] sm:h-[310px] rounded-2xl overflow-hidden bg-[#F2F4F6]"
              onClick={() => setActiveCategory(category.name === 'کفش ورزشی' ? 'کفش' : category.name === 'اکسسوری' ? 'اکسسوری' : 'همه')}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101E30]/80 via-transparent to-transparent"/>
              <div className="absolute bottom-5 right-5 text-white">
                <h3 className="font-bold text-base sm:text-lg">{category.name}</h3>
                <p className="text-[10px] sm:text-xs text-white/70 mt-2">{category.subtitle}</p>
              </div>
              <div className="absolute left-4 bottom-5 w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white">
                <ArrowLeft size={17}/>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-[#F7F8FA] py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
            <div>
              <span className="text-xs text-[#7893AC] font-bold">منتخب برای تو</span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2">محصولات پرفروش</h2>
              <p className="text-xs text-gray-400 mt-3">انتخاب‌هایی برای یک سبک زندگی فعال</p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {['همه', 'کفش', 'اکسسوری'].map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-xs whitespace-nowrap transition ${
                    activeCategory === category
                      ? 'bg-[#172B45] text-white'
                      : 'bg-white text-gray-500 border border-gray-200 hover:border-[#7893AC]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map(product => (
              <article key={product.id} className="bg-white rounded-2xl overflow-hidden group border border-[#EDF0F3]">
                <div className="relative aspect-[4/4.4] overflow-hidden bg-[#F0F2F4]">
                  <button onClick={() => setSelectedProduct(product)} className="block w-full h-full" aria-label={`مشاهده ${product.name}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  </button>

                  {product.tag && (
                    <span className="absolute top-3 right-3 bg-white text-[#172B45] rounded-full px-3 py-1.5 text-[10px] font-bold">
                      {product.tag}
                    </span>
                  )}

                  {product.discount && (
                    <span className="absolute top-3 left-3 bg-[#172B45] text-white rounded-full px-2.5 py-1.5 text-[10px]">
                      {product.discount.toLocaleString('fa-IR')}٪ تخفیف
                    </span>
                  )}

                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-110 transition"
                    aria-label="افزودن به علاقه‌مندی‌ها"
                  >
                    <Heart
                      size={17}
                      className={favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-[#172B45]'}
                    />
                  </button>
                </div>

                <div className="p-3 sm:p-4">
                  <span className="text-[10px] text-[#91A0AE]">{product.category}</span>
                  <h3 className="font-bold text-xs sm:text-sm mt-2 mb-4">{product.name}</h3>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-black text-xs sm:text-sm">{formatPrice(product.price)}</div>
                      {product.oldPrice && (
                        <div className="text-[10px] text-gray-400 line-through mt-1">
                          {formatPrice(product.oldPrice)}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product.id)}
                      className="w-9 h-9 rounded-lg bg-[#172B45] text-white flex items-center justify-center hover:bg-[#7893AC] transition"
                      aria-label="افزودن به سبد خرید"
                    >
                      <Plus size={19}/>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-gray-500 text-sm">
              محصولی با این مشخصات پیدا نشد.
            </div>
          )}

          <div className="text-center mt-10">
            <a href="#" className="inline-flex items-center gap-3 border border-[#172B45] px-8 py-3 rounded-lg text-sm font-bold hover:bg-[#172B45] hover:text-white transition">
              مشاهده همه محصولات <ArrowLeft size={16}/>
            </a>
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section id="offers" className="max-w-[1440px] mx-auto px-5 lg:px-12 py-20">
        <div className="relative rounded-[25px] overflow-hidden bg-[#172B45] min-h-[360px] grid lg:grid-cols-2 items-center">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200&auto=format&fit=crop&q=85"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 p-8 sm:p-14 text-white">
            <span className="text-[#B7C9D8] text-xs font-bold">پیشنهاد محدود پالس</span>
            <h2 className="text-3xl sm:text-4xl font-black leading-[1.7] mt-4">
              برای قدم‌های
              <br/>
              بزرگ‌تر آماده شو.
            </h2>
            <p className="text-sm text-white/65 mt-4 leading-7">
              محصولات منتخب با تخفیف ویژه؛ فرصت خوبی برای ارتقای تجهیزات ورزشی تو.
            </p>
            <a href="#products" className="inline-flex items-center gap-3 mt-8 bg-white text-[#172B45] rounded-lg px-7 py-3.5 text-sm font-bold hover:bg-[#B7C9D8] transition">
              خرید با تخفیف <ArrowLeft size={17}/>
            </a>
          </div>

          <div className="hidden lg:flex relative z-10 justify-center items-center">
            <div className="border border-white/20 rounded-full w-64 h-64 flex flex-col justify-center items-center text-white">
              <span className="text-sm text-white/60">تخفیف تا</span>
              <span className="text-7xl font-black mt-2">۳۰٪</span>
              <span className="text-xs mt-3 text-white/60">روی محصولات منتخب</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="bg-[#F7F8FA] py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="flex justify-between items-end mb-9">
            <div>
              <span className="text-xs text-[#7893AC] font-bold">دانش و سبک زندگی</span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2">از مجله پالس</h2>
            </div>
            <a href="#" className="hidden sm:flex items-center gap-2 text-sm text-[#7893AC]">
              همه مقالات <ArrowLeft size={16}/>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'چطور کفش مناسب دویدن انتخاب کنیم؟',
                category: 'راهنمای خرید',
                image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&auto=format&fit=crop&q=85',
                date: '۱۵ آذر ۱۴۰۵'
              },
              {
                title: '۵ نکته برای شروع یک سبک زندگی فعال',
                category: 'سلامت و ورزش',
                image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=85',
                date: '۱۰ آذر ۱۴۰۵'
              },
              {
                title: 'تجهیزات ضروری برای تمرین در خانه',
                category: 'تجهیزات ورزشی',
                image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop&q=85',
                date: '۵ آذر ۱۴۰۵'
              }
            ].map((article, index) => (
              <article key={index} className="bg-white rounded-2xl overflow-hidden group">
                <div className="h-[220px] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[10px] text-[#91A0AE]">
                    <span>{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-bold text-base leading-8 mt-3">{article.title}</h3>
                  <a href="#" className="inline-flex items-center gap-2 text-xs text-[#7893AC] mt-5 font-bold">
                    مطالعه مقاله <ArrowLeft size={15}/>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-12 py-16">
        <div className="bg-[#EDF2F6] rounded-2xl px-6 py-10 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-black text-xl sm:text-2xl">عضو خانواده پالس شو!</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-3">
              از جدیدترین محصولات و پیشنهادهای ویژه باخبر شو.
            </p>
          </div>
          <form
            onSubmit={e => {
              e.preventDefault()
              if (email.includes('@')) setSubscribed(true)
            }}
            className="w-full lg:w-[430px] flex bg-white rounded-xl p-1.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="آدرس ایمیل شما"
              className="min-w-0 flex-1 bg-transparent px-3 text-xs outline-none"
            />
            <button className="bg-[#172B45] text-white px-5 py-3 rounded-lg text-xs font-bold shrink-0">
              عضویت
            </button>
          </form>
          {subscribed && (
            <p className="text-sm text-green-700 flex items-center gap-2">
              <Check size={17}/> ثبت‌نام شما انجام شد.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#172B45] text-white pt-14 pb-7">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="col-span-2 lg:col-span-1">
              <div className="text-3xl font-black tracking-[3px]">PULSE.</div>
              <p className="text-xs text-white/55 leading-8 mt-5 max-w-xs">
                پالس، همراه تو در مسیر حرکت، سلامتی و زندگی فعال.
                بهترین انتخاب‌های ورزشی را با ما تجربه کن.
              </p>
              <div className="flex gap-3 mt-6">
                <a href="#" aria-label="اینستاگرام" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"><Camera size={17}/></a>
                <a href="#" aria-label="فیسبوک" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"><Send size={17}/></a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-5">دسترسی سریع</h3>
              <div className="flex flex-col gap-4 text-xs text-white/60">
                <a href="#">صفحه اصلی</a>
                <a href="#products">فروشگاه</a>
                <a href="#categories">دسته‌بندی‌ها</a>
                <a href="#blog">مجله ورزشی</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-5">راهنمای مشتریان</h3>
              <div className="flex flex-col gap-4 text-xs text-white/60">
                <a href="#">سؤالات متداول</a>
                <a href="#">روش‌های ارسال</a>
                <a href="#">شرایط بازگشت کالا</a>
                <a href="#">قوانین و مقررات</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-5">ارتباط با ما</h3>
              <div className="flex flex-col gap-4 text-xs text-white/60">
                <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
                <p>ایمیل: info@pulse-store.ir</p>
                <p>شنبه تا پنجشنبه، ۹ تا ۱۸</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-7 text-[10px] text-white/40">
            <p>تمامی حقوق برای فروشگاه پالس محفوظ است.</p>
            <p>طراحی و توسعه با عشق به ورزش ♥</p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <>
          <button className="fixed inset-0 z-[70] bg-[#172B45]/35 backdrop-blur-[2px]" onClick={() => setCartOpen(false)} aria-label="بستن سبد خرید" />
          <aside className="fixed top-0 left-0 z-[80] h-full w-[min(92vw,420px)] bg-white shadow-2xl flex flex-col" dir="rtl">
            <div className="h-[78px] px-6 flex items-center justify-between border-b border-[#EDF0F3]">
              <div>
                <h2 className="font-black text-lg">سبد خرید</h2>
                <p className="text-[11px] text-gray-400 mt-1">{cart.length.toLocaleString('fa-IR')} محصول</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="w-10 h-10 rounded-full bg-[#F3F6F8] flex items-center justify-center" aria-label="بستن"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#F3F6F8] flex items-center justify-center"><ShoppingBag size={26}/></div>
                  <h3 className="font-bold mt-5">سبد خرید خالی است</h3>
                  <p className="text-xs text-gray-400 mt-2">محصولی برای شروع انتخاب کنید.</p>
                  <button onClick={() => { setCartOpen(false); document.querySelector('#products')?.scrollIntoView() }} className="mt-6 bg-[#172B45] text-white px-6 py-3 rounded-xl text-xs font-bold">مشاهده محصولات</button>
                </div>
              ) : cartProducts.map((product, index) => (
                <div key={`${product.id}-${index}`} className="flex gap-4 rounded-2xl border border-[#EDF0F3] p-3">
                  <img src={product.image} alt={product.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm truncate">{product.name}</h3>
                    <p className="text-xs text-[#7893AC] mt-2">{formatPrice(product.price)}</p>
                    <button onClick={() => removeFromCart(product.id)} className="mt-3 text-[11px] text-red-500">حذف از سبد</button>
                  </div>
                </div>
              ))}
            </div>

            {cartProducts.length > 0 && (
              <div className="p-5 border-t border-[#EDF0F3]">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm text-gray-500">مجموع خرید</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>
                <button onClick={() => setToast('فرآیند پرداخت آماده‌سازی شد')} className="w-full bg-[#172B45] text-white py-4 rounded-xl text-sm font-bold">ادامه پرداخت</button>
              </div>
            )}
          </aside>
        </>
      )}

      {/* Product Quick View */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[90] bg-[#172B45]/50 backdrop-blur-sm p-4 flex items-center justify-center" onMouseDown={() => setSelectedProduct(null)}>
          <div className="relative bg-white rounded-[28px] overflow-hidden max-w-3xl w-full grid sm:grid-cols-2 shadow-2xl" dir="rtl" onMouseDown={event => event.stopPropagation()}>
            <button onClick={() => setSelectedProduct(null)} className="absolute left-4 top-4 z-10 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow" aria-label="بستن"><X size={19}/></button>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-[280px] sm:h-[390px] object-cover" />
            <div className="p-7 sm:p-9 flex flex-col justify-center">
              <span className="text-xs text-[#7893AC] font-bold">{selectedProduct.category}</span>
              <h2 className="text-2xl font-black mt-3">{selectedProduct.name}</h2>
              <p className="text-xs leading-7 text-gray-500 mt-5">طراحی سبک، کیفیت بالا و عملکرد مطمئن برای تمرین‌ها و سبک زندگی فعال روزمره.</p>
              <div className="mt-7"><strong className="text-xl">{formatPrice(selectedProduct.price)}</strong></div>
              <button onClick={() => { addToCart(selectedProduct.id); setSelectedProduct(null); setCartOpen(true) }} className="mt-6 bg-[#172B45] text-white py-4 rounded-xl text-sm font-bold">افزودن به سبد خرید</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 bg-[#172B45] text-white rounded-full px-5 py-3 text-xs shadow-xl flex items-center gap-2"><Check size={16}/>{toast}</div>
      )}
    </div>
  )
}

export default App
