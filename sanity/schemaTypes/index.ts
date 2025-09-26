import { type SchemaTypeDefinition } from "sanity";
import complianceSection from "./home/complianceSection";
import hero from "./home/hero";
import navbar from "./home/navbar";
import services from "./home/services";
import sponsers from "./home/sponsers";
import techSection from "./home/techSection";
import faqSection from "./home/faqSection";
import footer from "./home/footer";
import blog from "./blog/blog";
import headerBlog from "./blog/headerBlog";
import footerBlog from "./blog/footerBlog";
import blockContent from "./blockContent";


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    complianceSection,
    hero,
    navbar,
    services,
    sponsers,
    techSection,
    faqSection,
    footer,
    blog,
    headerBlog,
    footerBlog,
    blockContent,
  ],
};
