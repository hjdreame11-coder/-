import { motion } from 'motion/react';
import { Plane, Calendar, Phone, MapPin, CheckCircle2, ChevronRight, Menu, X, Users, Heart, Palmtree, Globe } from 'lucide-react';
import { useState } from 'react';
import { cn } from './lib/utils';
import { InquiryForm } from './components/InquiryForm';
import { AppointmentForm } from './components/AppointmentForm';
import { AdminDashboard } from './components/AdminDashboard';
import { useAuth } from './lib/useAuth';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'admin'>('home');
  const { user, isAdmin, login, logout, loading } = useAuth();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  if (loading) {
    return <div className="h-screen w-screen flex items-center justify-center bg-brand-secondary">
      <div className="animate-pulse flex flex-col items-center">
        <Plane className="w-12 h-12 text-brand-primary mb-4" />
        <p className="text-brand-primary font-medium">로딩 중...</p>
      </div>
    </div>;
  }

  if (activeTab === 'admin') {
    return <AdminDashboard onBack={() => setActiveTab('home')} />;
  }

  return (
    <div className="min-h-screen font-sans selection:bg-brand-accent selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-secondary/80 backdrop-blur-md border-b border-brand-primary/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-brand-primary font-bold text-lg tracking-tight">모두의비서실</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['소개', '카테고리', '상담신청', '방문예약'].map((item, i) => (
              <button
                key={item}
                onClick={() => scrollTo(['about', 'categories', 'inquiry', 'appointment'][i])}
                className="text-sm font-medium text-brand-primary/70 hover:text-brand-primary transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
            {isAdmin && (
              <button onClick={() => setActiveTab('admin')} className="text-xs font-bold bg-brand-primary text-white px-3 py-1 rounded-full">
                관리자
              </button>
            )}
            {user ? (
               <button onClick={logout} className="text-xs text-red-600 font-medium">로그아웃</button>
            ) : (
               <button onClick={login} className="text-xs text-brand-primary/50 hover:text-brand-primary">로그인</button>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-brand-secondary pt-20 px-4 md:hidden"
        >
          <div className="flex flex-col gap-6">
             {['소개', '카테고리', '상담신청', '방문예약'].map((item, i) => (
              <button
                key={item}
                onClick={() => scrollTo(['about', 'categories', 'inquiry', 'appointment'][i])}
                className="text-2xl font-bold text-brand-primary text-left"
              >
                {item}
              </button>
            ))}
            {isAdmin && (
               <button onClick={() => setActiveTab('admin')} className="text-2xl font-bold text-brand-primary text-left underline">
                관리자 대시보드
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 -skew-x-12 transform translate-x-1/2 -z-10" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-bold rounded-full mb-4">
              우리동네 여행 비서
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-brand-primary leading-[1.1] mb-6">
              패키지 여행,<br />
              <span className="text-brand-accent">혼자 비교하지 마세요</span>
            </h1>
            <p className="text-lg text-brand-primary/70 mb-8 max-w-lg leading-relaxed">
              어디가 좋은지 모르겠고 일정 비교가 막막하신가요? 
              모두의비서실이 딱 맞는 여행을 찾아드립니다. 전문 상담사가 여러분의 취향과 예산에 맞춘 최적의 상품을 제안합니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('inquiry')}
                className="px-8 py-4 bg-brand-primary text-white rounded-xl font-bold shadow-xl shadow-brand-primary/20 hover:scale-105 transition-transform cursor-pointer"
              >
                무료 여행 상담 받기
              </button>
              <button
                onClick={() => scrollTo('appointment')}
                className="px-8 py-4 bg-white text-brand-primary border border-brand-primary/20 rounded-xl font-bold hover:bg-brand-primary/5 transition-colors cursor-pointer"
              >
                오프라인 방문 예약
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 group">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000"
                alt="Beautiful Travel"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-primary/20 transition-opacity group-hover:opacity-0" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-accent/20 rounded-full blur-3xl" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Why Section */}
      <section id="about" className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">
              왜 많은 분들이 모두의비서실을 찾을까요?
            </h2>
            <p className="text-brand-primary/60">복잡한 여행 준비, 이제 전문가에게 맡기세요.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Globe />, title: "여행사 비교 한눈에", desc: "여러 여행사 상품을 일일이 비교할 필요 없이 조건에 맞춰 추천해드립니다." },
              { icon: <CheckCircle2 />, title: "상담부터 예약까지", desc: "일정 고민부터 항공, 호텔, 패키지 선택까지 원스톱으로 진행됩니다." },
              { icon: <Heart />, title: "부모님 여행도 안심", desc: "효도여행, 가족여행 등 특별한 배려가 필요한 여행도 꼼꼼히 챙깁니다." },
              { icon: <MapPin />, title: "오프라인 매장 운영", desc: "온라인뿐만 아니라 가까운 동네 라운지에서 직접 얼굴 보고 상담 가능합니다." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-brand-primary/5 hover:border-brand-primary/20 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-brand-secondary rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-primary mb-3">{item.title}</h3>
                <p className="text-brand-primary/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-24 px-4 bg-brand-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-primary mb-2">인기 여행 카테고리</h2>
              <p className="text-brand-primary/60">지금 가장 많이 찾는 여행지입니다.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "일본 패키지", emoji: "🗾", desc: "가깝고도 깊은 감성의 일본 여행", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000" },
              { title: "동남아 패키지", emoji: "🥥", desc: "에메랄드빛 바다와 휴양의 천국", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000" },
              { title: "유럽 패키지", emoji: "🏰", desc: "살아있는 역사와 예술의 숨결", img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1000" },
              { title: "효도여행", emoji: "👵", desc: "부모님께 최고의 추억을 선물하세요", img: "https://images.unsplash.com/photo-1549416878-b9a3029ba7d9?q=80&w=1000" },
              { title: "가족여행", emoji: "👨‍👩‍👧‍👦", desc: "함께라서 더 행복한 우리 가족 여행", img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=1000" },
              { title: "단체여행", emoji: "🚍", desc: "워크숍부터 동호회 모임까지 한 번에", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000" },
            ].map((cat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                  <span className="inline-block mb-3 text-2xl">{cat.emoji}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-white/80 text-sm">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section id="inquiry" className="py-24 px-4 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">어떤 여행이 맞을지 모르겠다면?</h2>
            <p className="opacity-70 text-lg">
              여행은 가격보다 "누구와 어떻게 떠나는가"가 더 중요합니다.<br />
              단순 예약이 아닌 스타일을 설계하는 비서실에 편하게 물어보세요.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/20 text-brand-primary">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-brand-primary mb-6">
                직접 상담받고 싶다면<br />
                <span className="text-brand-accent">방문 예약도 가능합니다</span>
              </h2>
              <p className="text-brand-primary/60 text-lg mb-10 leading-relaxed">
                차 한 잔 드시러 오세요. 동네 커피숍 같은 편안한 분위기에서 
                여행 전문가와 마주 앉아 꼼꼼한 상담을 받으실 수 있습니다.
              </p>
              <div className="space-y-6">
                {[
                    { label: "주소", val: "서울시 강남구 도곡동 모두의빌딩 1층", icon: <MapPin /> },
                    { label: "문의", val: "02-1234-5678", icon: <Phone /> },
                    { label: "운영", val: "평일 10:00 - 19:00 / 토요일 10:00 - 15:00", icon: <Calendar /> },
                ].map(info => (
                  <div key={info.label} className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-secondary rounded-full flex items-center justify-center shrink-0 text-brand-primary">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider opacity-40">{info.label}</p>
                      <p className="font-medium text-brand-primary">{info.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-secondary p-8 rounded-3xl border border-brand-primary/10">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (Added Recommendation) */}
      <section className="py-24 px-4 bg-brand-secondary/50">
        <div className="max-w-5xl mx-auto overflow-hidden">
          <div className="flex gap-8 animate-marquee">
             {[
               "부모님 첫 해외여행이라 걱정됐는데 정말 편했습니다!",
               "여행사 비교 안 해도 돼서 너무 편했어요.",
               "우리 동네에 이런 곳이 생겨서 너무 좋아요.",
               "사장님이 친절하게 하나하나 설명해주셔서 믿음이 가네요.",
               "패키지 고민 해결 완료! 감사합니다.",
               "부모님 첫 해외여행이라 걱정됐는데 정말 편했습니다!",
               "여행사 비교 안 해도 돼서 너무 편했어요.",
               "우리 동네에 이런 곳이 생겨서 너무 좋아요.",
               "사장님이 친절하게 하나하나 설명해주셔서 믿음이 가네요.",
               "패키지 고민 해결 완료! 감사합니다."
             ].map((txt, i) => (
                <div key={i} className="shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/5 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-brand-accent/20 flex items-center justify-center">
                      <Heart className="w-4 h-4 text-brand-accent" />
                   </div>
                   <p className="font-medium text-brand-primary">{txt}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-primary text-white/50 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <Plane className="w-6 h-6" />
              <span className="text-xl font-bold">모두의비서실</span>
            </div>
            <p className="text-sm max-w-sm leading-relaxed mb-6">
              우리동네 라운지 모두의비서실은 패키지 여행 전문가들의 큐레이션 서비스입니다.
              단순한 예약 대행이 아닌 여러분의 추억을 디자인합니다.
            </p>
            <p className="text-xs">© 2024 모두의비서실. All Rights Reserved.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">바로가기</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => scrollTo('about')}>소개</button></li>
              <li><button onClick={() => scrollTo('categories')}>여행지</button></li>
              <li><button onClick={() => scrollTo('inquiry')}>상담신청</button></li>
              <li><button onClick={() => scrollTo('appointment')}>방문예약</button></li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-6">연락처</h4>
             <ul className="space-y-4 text-sm">
               <li>T. 02-1234-5678</li>
               <li>E. hello@travel.com</li>
               <li>서울시 강남구 도곡동 모두의빌딩 1층</li>
             </ul>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-30 p-4 grid grid-cols-2 gap-2">
         <button onClick={() => scrollTo('inquiry')} className="bg-brand-primary text-white py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> 상담하기
         </button>
         <button onClick={() => scrollTo('appointment')} className="bg-brand-accent text-white py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
             <Calendar className="w-4 h-4" /> 방문예약
         </button>
      </div>
    </div>
  );
}
