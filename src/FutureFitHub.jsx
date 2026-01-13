// import React, { useState, useEffect } from 'react';
// import { Dumbbell, Flame, Clock, Calendar, TrendingUp, Apple, Droplets, Moon, ChevronRight, Zap, Target, Menu, X, Play } from 'lucide-react';

// export default function FutureFitHub() {
//   const [activeDay, setActiveDay] = useState(0);
//   const [scrollY, setScrollY] = useState(0);
//   const [animateStats, setAnimateStats] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener('scroll', handleScroll);
//     setTimeout(() => setAnimateStats(true), 500);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const workouts = [
//   {
//     day: 'Monday',
//     focus: 'Full Body Burn',
//     type: 'Cardio + Strength',
//     duration: '35-45 min',
//     color: 'from-purple-500 to-pink-500',
//     rounds: '3 Rounds',
//     routine: [
//       { name: 'Jumping Jacks - 40s', video: 'https://www.youtube.com/watch?v=c4DAnQ6DtF8' },
//       { name: 'Squats (Slow Tempo) - 15×3', video: 'https://www.youtube.com/watch?v=aclHkVaku9U' },
//       { name: 'Incline Push-ups - 12×3', video: 'https://www.youtube.com/watch?v=IODxDxX7oi4' },
//       { name: 'Mountain Climbers - 40s', video: 'https://www.youtube.com/watch?v=nmwgirgXLYM' },
//       { name: 'Plank Hold - 40s', video: 'https://www.youtube.com/watch?v=ASdvN_XEl_c' },
//       { name: 'Wall Sit - 45s', video: 'https://www.youtube.com/watch?v=y-wV4Venusw' }
//     ]
//   },
//   {
//     day: 'Tuesday',
//     focus: 'Lower Body',
//     type: 'Glutes, Thighs & Balance',
//     duration: '35-40 min',
//     color: 'from-blue-500 to-cyan-500',
//     routine: [
//       { name: 'Bodyweight Squats - 20×3', video: 'https://www.youtube.com/watch?v=aclHkVaku9U' },
//       { name: 'Reverse Lunges - 12 each ×3', video: 'https://youtube.com/shorts/YSuIZ6CbOQs?si=9x9I3QVtwGi-YNco' },
//       { name: 'Glute Bridges Hold - 20s ×3', video: 'https://www.youtube.com/watch?v=wPM8icPu6H8' },
//       { name: 'Single-leg Calf Raises - 12 each ×3', video: 'https://www.youtube.com/watch?v=gwLzBJYoWlI' },
//       { name: 'Standing Knee Raises - 20×2', video: 'https://youtu.be/O_8EUJ7i-PI?si=2A7YA5_ZW6mUUU0O' }
//     ]
//   },
//   {
//     day: 'Wednesday',
//     focus: 'Core + Cardio',
//     type: 'Abs & Endurance',
//     duration: '35-45 min',
//     color: 'from-orange-500 to-red-500',
//     routine: [
//       { name: 'High Knees - 45s', video: 'https://youtube.com/shorts/WrKc4YsgAEA?si=LNZGV-tst4900LNF' },
//       { name: 'Bicycle Crunch - 20×3', video: 'https://www.youtube.com/watch?v=Iwyvozckjak' },
//       { name: 'Leg Raises (Bent knees) - 15×3', video: 'https://www.youtube.com/watch?v=JB2oyawG9KI' },
//       { name: 'Plank Shoulder Taps - 30×3', video: 'https://youtube.com/shorts/HN6zDgjoKGc?si=ywPy07GZKHH-ETMv' },
//       { name: 'Dead Bug - 12×2', video: 'https://www.youtube.com/watch?v=4XLEnwUr1d8' }
//     ]
//   },
//   {
//     day: 'Thursday',
//     focus: 'Active Rest',
//     type: 'Mobility & Flexibility',
//     duration: '25-30 min',
//     color: 'from-green-500 to-emerald-500',
//     routine: [
//       { name: 'Yoga Flow - 20 min', video: 'https://www.youtube.com/watch?v=v7AYKMP6rOE' },
//       { name: 'Hip & Hamstring Stretch', video: 'https://www.youtube.com/watch?v=g_tea8ZNk5A' },
//       { name: 'Neck & Shoulder Mobility', video: 'https://www.youtube.com/watch?v=SedzswEwpPw' },
//       { name: 'Deep Breathing - 5 min', video: 'https://www.youtube.com/watch?v=tybOi4hjZFQ' }
//     ]
//   },
//   {
//     day: 'Friday',
//     focus: 'Upper Body',
//     type: 'Arms, Shoulders & Core',
//     duration: '35-40 min',
//     color: 'from-indigo-500 to-purple-500',
//     routine: [
//       { name: 'Push-ups - 12×3', video: 'https://www.youtube.com/watch?v=IODxDxX7oi4' },
//       { name: 'Triceps Dips - 15×3', video: 'https://www.youtube.com/watch?v=6kALZikXxLc' },
//       { name: 'Pike Push-ups - 8×3', video: 'https://www.youtube.com/watch?v=qHQ_E-f5278' },
//       { name: 'Arm Circles - 40s×2', video: 'https://youtu.be/UVMEnIaY8aU?si=7dZz7xymmAfDsRb_' },
//       { name: 'Plank to Down Dog - 10×2', video: 'https://youtube.com/shorts/opnRC7x8vqg?si=u1Q28cNoppX72OUg' }
//     ]
//   },
//   {
//     day: 'Saturday',
//     focus: 'HIIT',
//     type: 'Fat Burn',
//     duration: '25-30 min',
//     color: 'from-red-500 to-pink-500',
//     rounds: '6–8 Rounds',
//     routine: [
//       { name: 'Jump Squats - 30s/15s', video: 'https://www.youtube.com/watch?v=A-cFYWvaHr0' },
//       { name: 'Burpees (Step-back) - 30s/15s', video: 'https://www.youtube.com/watch?v=auBLPXO8Fww' },
//       { name: 'Skaters - 30s/15s', video: 'https://youtube.com/shorts/p970ONHnEBY?si=RKqvYqjg--GN6JNv' },
//       { name: 'Mountain Climbers - 30s/15s', video: 'https://www.youtube.com/watch?v=nmwgirgXLYM' }
//     ]
//   },
//   {
//     day: 'Sunday',
//     focus: 'Rest Day',
//     type: 'Recovery',
//     duration: 'Optional',
//     color: 'from-slate-500 to-gray-500',
//     routine: [
//       { name: 'Gentle Stretching', video: 'https://www.youtube.com/watch?v=g_tea8ZNk5A' },
//       { name: 'Short Walk', video: 'https://youtu.be/TJLKgWsS7vw' },
//       { name: 'Full Recovery', video: 'https://youtube.com/shorts/yyjhKSlpGm0' },
//       { name: 'Prepare for Next Week', video: 'https://www.youtube.com/watch?v=tybOi4hjZFQ' }
//     ]
//   }
// ];
// ;

//  const meals = [
//   {
//     time: 'Morning',
//     meal: 'Warm water + lemon OR jeera water',
//     note: 'Hydration + digestion boost',
//     icon: '🌅'
//   },
//   {
//     time: 'Breakfast',
//     meal: 'Vegetable oats / poha / upma + 1 boiled egg OR curd',
//     note: 'Carbs + protein using home food',
//     icon: '🍳'
//   },
//   {
//     time: 'Mid-morning',
//     meal: 'Seasonal fruit (banana/apple/papaya)',
//     note: 'Cheap natural energy',
//     icon: '🍌'
//   },
//   {
//     time: 'Lunch',
//     meal: '2 rotis OR 1 cup rice + dal/egg curry + sabzi',
//     note: 'Best protein-to-cost meal',
//     icon: '🍛'
//   },
//   {
//     time: 'Evening',
//     meal: 'Roasted chana / peanuts / boiled corn',
//     note: 'High protein, very low cost',
//     icon: '🥜'
//   },
//   {
//     time: 'Dinner',
//     meal: '2 rotis + sabzi + curd OR omelette',
//     note: 'Light, recovery-friendly',
//     icon: '🍽️'
//   },
//   {
//     time: 'Before Bed (Optional)',
//     meal: 'Haldi milk OR plain warm milk',
//     note: 'Recovery & sleep quality',
//     icon: '🥛'
//   }
// ];


//   const stats = [
//   {
//     value: '6',
//     label: 'Workout Days',
//     icon: <Calendar className="w-6 h-6 sm:w-8 sm:h-8" />
//   },
//   {
//     value: '35–45',
//     label: 'Minutes/Day',
//     icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" />
//   },
//   {
//     value: '2.5–3L',
//     label: 'Water Intake',
//     icon: <Droplets className="w-6 h-6 sm:w-8 sm:h-8" />
//   },
//   {
//     value: '7–8h',
//     label: 'Sleep Target',
//     icon: <Moon className="w-6 h-6 sm:w-8 sm:h-8" />
//   },
//   {
//     value: '₹150–200',
//     label: 'Daily Food Budget',
//     icon: '💰'
//   },
//   {
//     value: 'Home',
//     label: 'No Gym Needed',
//     icon: '🏠'
//   }
// ];


//   return (
//     <div className="min-h-screen bg-black text-white overflow-x-hidden">
//       {/* Animated Background */}
//       <div className="fixed inset-0 z-0">
//         <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
//         <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
//           <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
//           <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
//           <div className="absolute top-1/2 left-1/2 w-56 h-56 sm:w-80 sm:h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500" />
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10 lg:hidden">
//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center gap-2">
//             <Dumbbell className="w-6 h-6 text-purple-400" />
//             <span className="text-xl font-bold">FutureFit</span>
//           </div>
//           <button 
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>
//       </nav>

//       {/* Content */}
//       <div className="relative z-10">
//         {/* Hero Section */}
//         <header className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 lg:pt-0">
//           <div 
//             className="text-center transform transition-all duration-1000 w-full max-w-5xl"
//             style={{ transform: `translateY(${scrollY * 0.3}px)` }}
//           >
//             <div className="inline-block mb-4 sm:mb-6">
//               <div className="relative">
//                 <Dumbbell className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-purple-500 animate-bounce" />
//                 <div className="absolute inset-0 bg-purple-500/20 blur-2xl rounded-full animate-pulse" />
//               </div>
//             </div>
//             <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse leading-tight">
//               FutureFit
//             </h1>
            
//             {/* Goal Badge */}
//             <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-full border border-green-500/30 mb-4 sm:mb-6">
//               <Target className="w-5 h-5 text-green-400" />
//               <div className="text-left">
//                 <div className="text-xs text-green-300 font-semibold uppercase tracking-wider">Target Goal</div>
//                 <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">52kg</div>
//               </div>
//             </div>
            
//             <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 sm:mb-8 font-light px-4">
// At first, your body will pain and protest — but soon, the pain will fade, and strength will take its place.            </p>
           
//           </div>
          
//           <div className="absolute bottom-10 animate-bounce">
//             <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 rotate-90 text-purple-400" />
//           </div>
//         </header>

//         {/* Stats Section */}
//         <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
//               {stats.map((stat, idx) => (
//                 <div 
//                   key={idx}
//                   className={`bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105 transform ${animateStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
//                   style={{ transitionDelay: `${idx * 100}ms` }}
//                 >
//                   <div className="text-purple-400 mb-3 sm:mb-4">{stat.icon}</div>
//                   <div className="text-2xl sm:text-3xl lg:text-4xl font-black mb-1 sm:mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                     {stat.value}
//                   </div>
//                   <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Workout Plan Section */}
//         <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             <div className="text-center mb-8 sm:mb-12 lg:mb-16">
//               <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-3 sm:mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
//                 Weekly Schedule
//               </h2>
//               <p className="text-base sm:text-lg lg:text-xl text-gray-400 px-4">Your path to peak performance</p>
//             </div>

//             {/* Day Selector */}
//             <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-12 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
//               {workouts.map((workout, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setActiveDay(idx)}
//                   className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full whitespace-nowrap transition-all transform text-sm sm:text-base ${
//                     activeDay === idx
//                       ? `bg-gradient-to-r ${workout.color} scale-105 shadow-2xl font-semibold`
//                       : 'bg-white/5 hover:bg-white/10'
//                   }`}
//                 >
//                   {workout.day}
//                 </button>
//               ))}
//             </div>

//             {/* Active Workout Card */}
//             <div className="bg-white/5 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-12 border border-white/10 overflow-hidden relative">
//               <div className={`absolute top-0 left-0 w-full h-1 sm:h-2 bg-gradient-to-r ${workouts[activeDay].color}`} />
              
//               <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
//                 <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-br ${workouts[activeDay].color} shrink-0`}>
//                   {workouts[activeDay].icon}
//                 </div>
//                 <div className="flex-1 w-full">
//                   <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-2">{workouts[activeDay].focus}</h3>
//                   <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-3 sm:mb-4">{workouts[activeDay].type}</p>
//                   <div className="flex gap-2 sm:gap-4 flex-wrap">
//                     <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm flex items-center gap-2">
//                       <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
//                       {workouts[activeDay].duration}
//                     </span>
//                     {workouts[activeDay].rounds && (
//                       <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 rounded-full text-xs sm:text-sm">
//                         {workouts[activeDay].rounds}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
//                 {workouts[activeDay].routine.map((exercise, idx) => (
//                   <a 
//                     key={idx}
//                     href={exercise.video}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-purple-500/50 transition-all transform hover:scale-105 cursor-pointer group"
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${workouts[activeDay].color} flex items-center justify-center font-bold text-sm sm:text-base shrink-0 group-hover:scale-110 transition-transform`}>
//                         {idx + 1}
//                       </div>
//                       <div className="flex-1">
//                         <span className="text-sm sm:text-base lg:text-lg block group-hover:text-purple-300 transition-colors">{exercise.name}</span>
//                         <span className="text-xs text-gray-500 group-hover:text-purple-400 transition-colors flex items-center gap-1 mt-1">
//                           <Play className="w-3 h-3" />
//                           Watch Tutorial
//                         </span>
//                       </div>
//                     </div>
//                   </a>
//                 ))}
//               </div>

//               <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl sm:rounded-2xl border border-purple-500/20">
//                 <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
//                   <strong className="text-purple-400">Warm-up:</strong> 5 min (marching, arm circles, neck rolls) • 
//                   <strong className="text-pink-400"> Cool-down:</strong> 5 min (light stretching)
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl sm:rounded-2xl border border-green-500/20">
//               <div className="flex items-center gap-2 sm:gap-3 mb-2">
//                 <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 shrink-0" />
//                 <h4 className="text-base sm:text-lg lg:text-xl font-bold text-green-400">Progression Tip</h4>
//               </div>
//               <p className="text-sm sm:text-base text-gray-300">After 3 weeks, add another set or increase duration by 10 seconds per move.</p>
//             </div>
//           </div>
//         </section>

//         {/* Nutrition Section */}
//         <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
//           <div className="max-w-7xl mx-auto">
//             <div className="text-center mb-8 sm:mb-12 lg:mb-16">
//               <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-3 sm:mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent leading-tight">
//                 Fuel Your Fire
//               </h2>
//               <p className="text-base sm:text-lg lg:text-xl text-gray-400 px-4">Balanced nutrition for optimal results</p>
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//               {meals.map((meal, idx) => (
//                 <div 
//                   key={idx}
//                   className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 hover:border-green-500/50 transition-all hover:scale-105 transform"
//                 >
//                   <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{meal.icon}</div>
//                   <h4 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 text-green-400">{meal.time}</h4>
//                   <p className="text-sm sm:text-base text-gray-300 mb-2 sm:mb-3">{meal.meal}</p>
//                   <p className="text-xs sm:text-sm text-gray-500 italic">{meal.note}</p>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 sm:mt-12 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10">
//               <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
//                 <Apple className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 shrink-0" />
//                 Essential Habits
//               </h4>
//               <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
//                 {[
//                   '7-8 hours quality sleep nightly',
//                   'Cut down sugary snacks & fried foods',
//                   'Eat slowly and mindfully',
//                   'Track progress every 2 weeks',
//                   '2.5-3 litres water daily',
//                   'Avoid white bread & processed foods'
//                 ].map((habit, idx) => (
//                   <div key={idx} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl">
//                     <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-green-400 to-blue-400 shrink-0" />
//                     <span className="text-xs sm:text-sm lg:text-base text-gray-300">{habit}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-4xl mx-auto text-center">
//             <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-purple-500/30">
//               <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
//                 Ready to Transform?
//               </h2>
//               <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 px-4">
//                 Start your journey today and unlock your full potential
//               </p>
//               <button className="px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-base sm:text-lg lg:text-xl hover:scale-105 transform transition-all shadow-2xl shadow-purple-500/50">
//                 Begin Now
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-white/10">
//           <div className="max-w-7xl mx-auto text-center">
//             <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
//               <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
//               <span className="text-xl sm:text-2xl font-bold">FutureFit</span>
//             </div>
//             <p className="text-sm sm:text-base text-gray-500">Transform Your Body. Elevate Your Life.</p>
//           </div>
//         </footer>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Dumbbell, Flame, Clock, Calendar, TrendingUp, Apple, Droplets, Moon, ChevronRight, Target, Menu, X, Play, Award, Activity } from 'lucide-react';

export default function FutureFitHub() {
  const [activeDay, setActiveDay] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [animateStats, setAnimateStats] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [completedExercises, setCompletedExercises] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    setTimeout(() => setAnimateStats(true), 500);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const toggleExercise = (dayIdx, exerciseIdx) => {
    const key = `${dayIdx}-${exerciseIdx}`;
    setCompletedExercises(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const workouts = [
    {
      day: 'Monday',
      focus: 'Full Body Burn',
      type: 'Cardio + Strength',
      duration: '35-45 min',
      color: 'from-purple-500 to-pink-500',
      rounds: '3 Rounds',
      routine: [
        { name: 'Jumping Jacks - 40s', video: 'https://www.youtube.com/watch?v=c4DAnQ6DtF8' },
        { name: 'Squats (Slow Tempo) - 15×3', video: 'https://www.youtube.com/watch?v=aclHkVaku9U' },
        { name: 'Incline Push-ups - 12×3', video: 'https://www.youtube.com/watch?v=IODxDxX7oi4' },
        { name: 'Mountain Climbers - 40s', video: 'https://www.youtube.com/watch?v=nmwgirgXLYM' },
        { name: 'Plank Hold - 40s', video: 'https://www.youtube.com/watch?v=ASdvN_XEl_c' },
        { name: 'Wall Sit - 45s', video: 'https://www.youtube.com/watch?v=y-wV4Venusw' }
      ]
    },
    {
      day: 'Tuesday',
      focus: 'Lower Body',
      type: 'Glutes, Thighs & Balance',
      duration: '35-40 min',
      color: 'from-blue-500 to-cyan-500',
      routine: [
        { name: 'Bodyweight Squats - 20×3', video: 'https://www.youtube.com/watch?v=aclHkVaku9U' },
        { name: 'Reverse Lunges - 12 each ×3', video: 'https://youtube.com/shorts/YSuIZ6CbOQs?si=9x9I3QVtwGi-YNco' },
        { name: 'Glute Bridges Hold - 20s ×3', video: 'https://www.youtube.com/watch?v=wPM8icPu6H8' },
        { name: 'Single-leg Calf Raises - 12 each ×3', video: 'https://www.youtube.com/watch?v=gwLzBJYoWlI' },
        { name: 'Standing Knee Raises - 20×2', video: 'https://youtu.be/O_8EUJ7i-PI?si=2A7YA5_ZW6mUUU0O' }
      ]
    },
    {
      day: 'Wednesday',
      focus: 'Core + Cardio',
      type: 'Abs & Endurance',
      duration: '35-45 min',
      color: 'from-orange-500 to-red-500',
      routine: [
        { name: 'High Knees - 45s', video: 'https://youtube.com/shorts/WrKc4YsgAEA?si=LNZGV-tst4900LNF' },
        { name: 'Bicycle Crunch - 20×3', video: 'https://www.youtube.com/watch?v=Iwyvozckjak' },
        { name: 'Leg Raises (Bent knees) - 15×3', video: 'https://www.youtube.com/watch?v=JB2oyawG9KI' },
        { name: 'Plank Shoulder Taps - 30×3', video: 'https://youtube.com/shorts/HN6zDgjoKGc?si=ywPy07GZKHH-ETMv' },
        { name: 'Dead Bug - 12×2', video: 'https://www.youtube.com/watch?v=4XLEnwUr1d8' }
      ]
    },
    {
      day: 'Thursday',
      focus: 'Active Rest',
      type: 'Mobility & Flexibility',
      duration: '25-30 min',
      color: 'from-green-500 to-emerald-500',
      routine: [
        { name: 'Yoga Flow - 20 min', video: 'https://www.youtube.com/watch?v=v7AYKMP6rOE' },
        { name: 'Hip & Hamstring Stretch', video: 'https://www.youtube.com/watch?v=g_tea8ZNk5A' },
        { name: 'Neck & Shoulder Mobility', video: 'https://www.youtube.com/watch?v=SedzswEwpPw' },
        { name: 'Deep Breathing - 5 min', video: 'https://www.youtube.com/watch?v=tybOi4hjZFQ' }
      ]
    },
    {
      day: 'Friday',
      focus: 'Upper Body',
      type: 'Arms, Shoulders & Core',
      duration: '35-40 min',
      color: 'from-indigo-500 to-purple-500',
      routine: [
        { name: 'Push-ups - 12×3', video: 'https://www.youtube.com/watch?v=IODxDxX7oi4' },
        { name: 'Triceps Dips - 15×3', video: 'https://www.youtube.com/watch?v=6kALZikXxLc' },
        { name: 'Pike Push-ups - 8×3', video: 'https://www.youtube.com/watch?v=qHQ_E-f5278' },
        { name: 'Arm Circles - 40s×2', video: 'https://youtu.be/UVMEnIaY8aU?si=7dZz7xymmAfDsRb_' },
        { name: 'Plank to Down Dog - 10×2', video: 'https://youtube.com/shorts/opnRC7x8vqg?si=u1Q28cNoppX72OUg' }
      ]
    },
    {
      day: 'Saturday',
      focus: 'HIIT',
      type: 'Fat Burn',
      duration: '25-30 min',
      color: 'from-red-500 to-pink-500',
      rounds: '6–8 Rounds',
      routine: [
        { name: 'Jump Squats - 30s/15s', video: 'https://www.youtube.com/watch?v=A-cFYWvaHr0' },
        { name: 'Burpees (Step-back) - 30s/15s', video: 'https://www.youtube.com/watch?v=auBLPXO8Fww' },
        { name: 'Skaters - 30s/15s', video: 'https://youtube.com/shorts/p970ONHnEBY?si=RKqvYqjg--GN6JNv' },
        { name: 'Mountain Climbers - 30s/15s', video: 'https://www.youtube.com/watch?v=nmwgirgXLYM' }
      ]
    },
    {
      day: 'Sunday',
      focus: 'Rest Day',
      type: 'Recovery',
      duration: 'Optional',
      color: 'from-slate-500 to-gray-500',
      routine: [
        { name: 'Gentle Stretching', video: 'https://www.youtube.com/watch?v=g_tea8ZNk5A' },
        { name: 'Short Walk', video: 'https://youtu.be/TJLKgWsS7vw' },
        { name: 'Full Recovery', video: 'https://youtube.com/shorts/yyjhKSlpGm0' },
        { name: 'Prepare for Next Week', video: 'https://www.youtube.com/watch?v=tybOi4hjZFQ' }
      ]
    }
  ];

  const meals = [
    { time: 'Morning', meal: 'Warm water + lemon OR jeera water', note: 'Hydration + digestion boost', icon: '🌅' },
    { time: 'Breakfast', meal: 'Vegetable oats / poha / upma + 1 boiled egg OR curd', note: 'Carbs + protein using home food', icon: '🍳' },
    { time: 'Mid-morning', meal: 'Seasonal fruit (banana/apple/papaya)', note: 'Cheap natural energy', icon: '🍌' },
    { time: 'Lunch', meal: '2 rotis OR 1 cup rice + dal/egg curry + sabzi', note: 'Best protein-to-cost meal', icon: '🍛' },
    { time: 'Evening', meal: 'Roasted chana / peanuts / boiled corn', note: 'High protein, very low cost', icon: '🥜' },
    { time: 'Dinner', meal: '2 rotis + sabzi + curd OR omelette', note: 'Light, recovery-friendly', icon: '🍽️' },
    { time: 'Before Bed (Optional)', meal: 'Haldi milk OR plain warm milk', note: 'Recovery & sleep quality', icon: '🥛' }
  ];

  const stats = [
    { value: '6', label: 'Workout Days', icon: <Calendar className="w-6 h-6 sm:w-8 sm:h-8" /> },
    { value: '35–45', label: 'Minutes/Day', icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" /> },
    { value: '2.5–3L', label: 'Water Intake', icon: <Droplets className="w-6 h-6 sm:w-8 sm:h-8" /> },
    { value: '7–8h', label: 'Sleep Target', icon: <Moon className="w-6 h-6 sm:w-8 sm:h-8" /> },
    { value: '₹150–200', label: 'Daily Food Budget', icon: '💰' },
    { value: 'Home', label: 'No Gym Needed', icon: '🏠' }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl transition-all duration-300 pointer-events-none"
          style={{ left: `${mousePosition.x - 192}px`, top: `${mousePosition.y - 192}px` }}
        />
      </div>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-2xl border-b border-white/10 lg:hidden">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Dumbbell className="w-6 h-6 text-purple-400" />
              <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full animate-pulse" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">FutureFit</span>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 transition-all transform hover:scale-110 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div className="relative z-10">
        {/* Hero Section */}
        <header className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 lg:pt-0 relative overflow-hidden">
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>

          <div 
            className="text-center transform transition-all duration-1000 w-full max-w-5xl relative"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          >
            <div className="inline-block mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-50 animate-pulse" />
              <Dumbbell className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 text-purple-400 animate-bounce relative z-10" />
              <div className="absolute -inset-4 border-2 border-purple-500/30 rounded-full animate-ping" />
            </div>
            
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight">
              <span className="inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                FutureFit
              </span>
            </h1>
            
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-green-500/20 backdrop-blur-2xl rounded-2xl border border-green-500/40 mb-6 shadow-2xl shadow-green-500/20 transform hover:scale-105 transition-all">
              <div className="relative">
                <Target className="w-8 h-8 text-green-400 animate-pulse" />
                <div className="absolute inset-0 bg-green-400/20 blur-xl rounded-full" />
              </div>
              <div className="text-left">
                <div className="text-xs text-green-300 font-bold uppercase tracking-wider">Target Goal</div>
                <div className="text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">52kg</div>
              </div>
              <Award className="w-6 h-6 text-green-400 animate-bounce" />
            </div>
            
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 font-light px-4 leading-relaxed">
             This isn’t the start anymore — there’s no going back. <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-bold">You didn’t come this far just to stop.</span>.
            </p>
          </div>
          
          <div className="absolute bottom-10 animate-bounce">
            <ChevronRight className="w-8 h-8 rotate-90 text-purple-400" />
          </div>
        </header>

        {/* Stats Section */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6">
              {stats.map((stat, idx) => (
                <div 
                  key={idx}
                  className={`group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl rounded-3xl p-6 lg:p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 transform cursor-pointer ${animateStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-3xl transition-all duration-500" />
                  <div className="relative z-10">
                    <div className="text-purple-400 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div className="text-3xl lg:text-4xl font-black mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workout Section */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-4 px-6 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full">
                <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
                <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Weekly Training</span>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                Weekly Schedule
              </h2>
              <p className="text-xl text-gray-400">Your path to peak performance</p>
            </div>

            <div className="flex gap-3 mb-12 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
              {workouts.map((workout, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveDay(idx)}
                  className={`relative px-6 py-3 rounded-2xl whitespace-nowrap transition-all transform text-base font-semibold ${
                    activeDay === idx
                      ? `bg-gradient-to-r ${workout.color} scale-105 shadow-2xl`
                      : 'bg-white/5 hover:bg-white/10 hover:scale-105'
                  }`}
                >
                  {activeDay === idx && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${workout.color} blur-xl opacity-50 rounded-2xl`} />
                  )}
                  <span className="relative z-10">{workout.day}</span>
                </button>
              ))}
            </div>

            <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl rounded-3xl p-6 lg:p-12 border border-white/10 overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${workouts[activeDay].color}`} />
              <div className={`absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br ${workouts[activeDay].color} opacity-20 blur-3xl rounded-full`} />
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                  <div className={`p-5 rounded-2xl bg-gradient-to-br ${workouts[activeDay].color} shrink-0 shadow-2xl transform hover:scale-110 transition-transform`}>
                    <Flame className="w-12 h-12 text-white" />
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="text-4xl lg:text-5xl font-black mb-2">{workouts[activeDay].focus}</h3>
                    <p className="text-xl text-gray-400 mb-4">{workouts[activeDay].type}</p>
                    <div className="flex gap-4 flex-wrap">
                      <span className="px-5 py-2 bg-white/10 backdrop-blur-xl rounded-full text-sm font-semibold flex items-center gap-2 border border-white/20">
                        <Clock className="w-4 h-4" />
                        {workouts[activeDay].duration}
                      </span>
                      {workouts[activeDay].rounds && (
                        <span className="px-5 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-full text-sm font-semibold border border-purple-500/30">
                          {workouts[activeDay].rounds}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {workouts[activeDay].routine.map((exercise, idx) => {
                    const isCompleted = completedExercises[`${activeDay}-${idx}`];
                    return (
                      <div
                        key={idx}
                        className={`group relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border transition-all transform hover:scale-105 cursor-pointer ${
                          isCompleted ? 'border-green-500/50 bg-green-500/10' : 'border-white/10 hover:border-purple-500/50'
                        }`}
                        onClick={() => toggleExercise(activeDay, idx)}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300" />
                        <div className="relative z-10 flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${workouts[activeDay].color} flex items-center justify-center font-bold text-lg shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <span className="text-lg block group-hover:text-purple-300 transition-colors font-semibold">{exercise.name}</span>
                            <a
                              href={exercise.video}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-sm text-purple-400 hover:text-pink-400 transition-colors flex items-center gap-1 mt-1"
                            >
                              <Play className="w-3 h-3" />
                              Watch Tutorial
                            </a>
                          </div>
                          <div className={`text-2xl transition-all ${isCompleted ? 'scale-100' : 'scale-0'}`}>✓</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 rounded-2xl border border-purple-500/30">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    <strong className="text-purple-400">Warm-up:</strong> 5 min (marching, arm circles, neck rolls) • 
                    <strong className="text-pink-400"> Cool-down:</strong> 5 min (light stretching)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/30 relative overflow-hidden group hover:border-green-500/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 to-emerald-500/0 group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all" />
              <div className="relative z-10 flex items-start gap-3">
                <TrendingUp className="w-6 h-6 text-green-400 shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-bold text-green-400 mb-2">Progression Tip</h4>
                  <p className="text-base text-gray-300">After 3 weeks, add another set or increase duration by 10 seconds per move.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nutrition Section */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-4 px-6 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
                <Apple className="w-5 h-5 text-green-400 animate-pulse" />
                <span className="text-sm text-green-400 font-semibold uppercase tracking-wider">Nutrition Plan</span>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent leading-tight">
                Fuel Your Fire
              </h2>
              <p className="text-xl text-gray-400">Balanced nutrition for optimal results</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {meals.map((meal, idx) => (
                <div 
                  key={idx}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 hover:border-green-500/50 transition-all hover:scale-105 transform"
                >
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{meal.icon}</div>
                  <h4 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 text-green-400">{meal.time}</h4>
                  <p className="text-sm sm:text-base text-gray-300 mb-2 sm:mb-3">{meal.meal}</p>
                  <p className="text-xs sm:text-sm text-gray-500 italic">{meal.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-12 bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10">
              <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                <Apple className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 shrink-0" />
                Essential Habits
              </h4>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  '7-8 hours quality sleep nightly',
                  'Cut down sugary snacks & fried foods',
                  'Eat slowly and mindfully',
                  'Track progress every 2 weeks',
                  '2.5-3 litres water daily',
                  'Avoid white bread & processed foods'
                ].map((habit, idx) => (
                  <div key={idx} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-green-400 to-blue-400 shrink-0" />
                    <span className="text-xs sm:text-sm lg:text-base text-gray-300">{habit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-purple-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                  Ready to Transform?
                </h2>
                <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 px-4">
                  Start your journey today and unlock your full potential
                </p>
                <button className="px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-base sm:text-lg lg:text-xl hover:scale-105 transform transition-all shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70">
                  Begin Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
              <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
              <span className="text-xl sm:text-2xl font-bold">FutureFit</span>
            </div>
            <p className="text-sm sm:text-base text-gray-500">Transform Your Body. Elevate Your Life.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}