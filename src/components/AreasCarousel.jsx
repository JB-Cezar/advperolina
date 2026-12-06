import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import {
  FaBalanceScale, FaGavel, FaHome, FaBriefcase, FaShoppingCart, FaScroll, FaUsers,
} from 'react-icons/fa'
import { areas } from '../data/site'

const icones = {
  scale: FaBalanceScale,
  gavel: FaGavel,
  house: FaHome,
  briefcase: FaBriefcase,
  cart: FaShoppingCart,
  scroll: FaScroll,
  family: FaUsers,
}

export default function AreasCarousel() {
  return (
    <section id="areas" className="section areas">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Áreas de atuação</p>
          <h2>Como posso te ajudar</h2>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1.1}
          loop
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="areas__swiper"
        >
          {areas.map((a) => {
            const Icone = icones[a.icone] ?? FaBalanceScale
            return (
              <SwiperSlide key={a.titulo}>
                <article className="area-card">
                  <span className="area-card__icon"><Icone /></span>
                  <h3>{a.titulo}</h3>
                  <p>{a.texto}</p>
                  <a href="#contato" className="area-card__link">Saiba mais →</a>
                </article>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </section>
  )
}
