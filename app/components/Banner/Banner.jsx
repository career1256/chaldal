
// import Image from "next/image";
// import styles from "./Banner.module.css";

// export default function Banner() {
//   return (
//     <section className={styles.banner}>
//       <div className={styles.left}>
//         <h1>Grocery Delivered at your Doorstep</h1>

//         <div className={styles.searchBox}>
//           <input
//             type="text"
//             placeholder="Search for products (e.g. eggs, milk, potato)"
//           />
//           <div className={styles.icon}>
//             <svg
//               viewBox="0 0 24 24"
//               width="20"
//               height="20"
//               stroke="currentColor"
//               strokeWidth="2"
//               fill="none"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <circle cx="11" cy="11" r="8"></circle>
//               <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
//             </svg>
//           </div>
//         </div>
//       </div>

//       <div className={styles.right}>
//         <Image
//           src="/mna.webp"
//           alt="Grocery delivery"
//           fill
//           className={styles.bannerImage}
//           priority
//         />
//       </div>
//     </section>
//   );
// }

import Image from "next/image";
import styles from "./Banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h1 className={styles.title}>Grocery Delivered at your Doorstep</h1>

          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search for products (e.g. eggs, milk, potato)"
              className={styles.searchInput}
            />
            <div className={styles.icon}>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.imageWrapper}>
            <Image
              src="/mna.webp" 
              alt="Grocery delivery collage"
              fill
              className={styles.bannerImage}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}