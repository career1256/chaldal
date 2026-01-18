// import { ShoppingBag, Wallet, Bike, HandCoins, ChevronLeft, ChevronRight } from "lucide-react";
 

// const featureData = [
//   {
//     id: 1,
//     icon: <ShoppingBag size={32} strokeWidth={1.5} />,
//     text: <><span className={styles.highlight}>+15000 products</span> to shop from</>,
//   },
//   {
//     id: 2,
//     icon: <Wallet size={32} strokeWidth={1.5} />,
//     text: <>Pay <span className={styles.highlight}>after</span> receiving products</>,
//   },
//   {
//     id: 3,
//     icon: <Bike size={32} strokeWidth={1.5} />,
//     text: <>Get your delivery within <span className={styles.highlight}>1 hour</span></>,
//   },
//   {
//     id: 4,
//     icon: <HandCoins size={32} strokeWidth={1.5} />,
//     text: <>Get offers that <span className={styles.highlight}>Save Money</span></>,
//   },
// ];

// export default function Features() {
//   return (
//     <section className={styles.featuresContainer}>
//       {/* Features Row */}
//       <div className={styles.grid}>
//         {featureData.map((item) => (
//           <div key={item.id} className={styles.card}>
//             <div className={styles.iconWrapper}>
//               {item.icon}
//             </div>
//             <p className={styles.text}>{item.text}</p>
//           </div>
//         ))}
//       </div>

//       {/* Categories Header */}
//       <div className={styles.header}>
//         {/* Centered and lighter title */}
//         <h2 className={styles.categoryTitle}>Popular Categories</h2>
        
//         <div className={styles.headerRight}>
//           <a href="#" className={styles.viewAll}>View All</a>
//           <div className={styles.navButtons}>
//             <button className={styles.navBtn}><ChevronLeft size={18} /></button>
//             <button className={styles.navBtn}><ChevronRight size={18} /></button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }