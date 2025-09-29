import { PortableText } from "@portabletext/react";
import Image from "next/image";

const components = {
  types: {
    
    image: ({ value }: any) => (
      <div className="my-6">
        <Image
          src={value.asset.url}
          alt={value.alt || "Blog image"}
          className="rounded-lg shadow-md"
        />
      </div>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc ml-6 space-y-2 pt-4">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal ml-6 space-y-2 pt-4">{children}</ol>
    ),
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="text-3xl font-bold my-4">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-2xl font-semibold my-3">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-medium my-2">{children}</h3>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4">
        {children}
      </blockquote>
    ),
    normal: ({ children }: any) => (
      <p className="my-2 mt-50 pt-4 text-gray-800">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }: any) => (
      <strong className="font-bold">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => (
      <code className="bg-gray-100 px-1 rounded text-red-600">{children}</code>
    ),
    link: ({ children, value }: any) => {

      return (
        <a
          href={value.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
        >
          {children}
        </a>
      );
    },
  },
};

export default components;
