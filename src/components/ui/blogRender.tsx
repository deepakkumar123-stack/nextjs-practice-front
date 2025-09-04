"use client";

import React, { JSX } from "react";
import classNames from "classnames";

interface Block {
  id: string;
  type: string;
  data: any;
}

interface EditorContent {
  time: number;
  blocks: Block[];
  version: string;
}

interface BlogRendererProps {
  title: string;
  content?: EditorContent | null; // <-- allow null/undefined safely
}

const BlogRenderer: React.FC<BlogRendererProps> = ({ title, content }) => {
  const renderBlock = (block: Block) => {
    switch (block.type) {
      case "header":
        const HeadingTag =
          `h${block.data.level}` as keyof JSX.IntrinsicElements;
        return (
          <HeadingTag
            key={block.id}
            className={classNames(
              "font-bold text-gray-900 mt-6 mb-3",
              block.data.level === 1 && "text-3xl",
              block.data.level === 2 && "text-2xl",
              block.data.level === 3 && "text-xl",
              block.data.level === 4 && "text-lg",
              block.data.level === 5 && "text-base",
              block.data.level === 6 && "text-sm"
            )}
            dangerouslySetInnerHTML={{ __html: block.data.text }}
          />
        );

      case "paragraph":
        return (
          <p
            key={block.id}
            className="text-gray-700 leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: block.data.text }}
          />
        );

      case "image":
        return (
          <figure
            key={block.id}
            className={classNames(
              "my-6 flex flex-col items-center",
              block.data.stretched && "w-full",
              block.data.withBackground && "bg-gray-50 p-4 rounded-lg",
              block.data.withBorder && "border border-gray-200 rounded-lg"
            )}
          >
            <img
              src={block.data.file.url}
              alt={block.data.caption || "Image"}
              className={classNames(
                "rounded-md",
                block.data.stretched ? "w-full" : "max-w-2xl"
              )}
            />
            {block.data.caption && (
              <figcaption className="mt-2 text-sm text-gray-500 italic">
                {block.data.caption}
              </figcaption>
            )}
          </figure>
        );

      default:
        return null;
    }
  };

  return (
    <article className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">{title}</h1>

      {/* Blocks */}
      <div>
        {content?.blocks?.length ? (
          content.blocks.map((block) => renderBlock(block))
        ) : (
          <p className="text-gray-500 italic">No content available.</p>
        )}
      </div>
    </article>
  );
};

export default BlogRenderer;
