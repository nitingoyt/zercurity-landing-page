// "use client";

// import React from "react";
// import { urlFor } from "../../sanity/lib/image";
// import ComplianceSection from "./ComplianceSection";
// import FaqSection from "./FaqSection";
// import Footer from "./Footer";
// import Hero from "./Hero";
// import Services from "./Services";
// import TechSection from "./TechSection";
// import Sponsers from "./Sponsers";
// import Navbar from "./Navbar";

// // Map _type to React component
// const SECTION_COMPONENTS = {
//   ComplianceSection,
//   FaqSection,
//   Footer,
//   Hero,
//   Services,
//   TechSection,
//   Sponsers,
//   Navbar,
// };

// export default function UniversalPageRenderer({
//   sections = [],
//   fallbackAssets = {},
// }) {
//   if (!sections.length) return null;

//   return (
//     <>
//       {sections.map((section, idx) => {
//         const typeKey = section?._type
//           ? section._type.charAt(0).toUpperCase() + section._type.slice(1)
//           : null;

//         const Component = SECTION_COMPONENTS[typeKey];

  
//         const fallbackData = typeKey ? fallbackAssets[typeKey] || {} : {};
//         const sectionData = section || fallbackData;

//         // convert images
//         Object.keys(sectionData).forEach((key) => {
//           if (sectionData[key]?.asset)
//             sectionData[key] = urlFor(sectionData[key]).url();
//           if (Array.isArray(sectionData[key])) {
//             sectionData[key] = sectionData[key].map((item) => {
//               if (item?.icon?.asset) item.icon = urlFor(item.icon).url();
//               if (item?.src?.asset) item.src = urlFor(item.src).url();
//               return item;
//             });
//           }
//         });

//         return Component ? (
//           <Component key={section._id || idx} {...sectionData} />
//         ) : null;
//       })}
//     </>
//   );
// }
