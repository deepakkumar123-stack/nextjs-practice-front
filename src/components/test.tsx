"use client";

import React, { useEffect, useRef } from "react";
import EditorJS, { OutputData } from "@editorjs/editorjs";

// Core tools
import Header from "@editorjs/header";
import Paragraph from "@editorjs/paragraph";
import ImageTool from "@editorjs/image";
import List from "@editorjs/list";
import Checklist from "@editorjs/checklist";
import Quote from "@editorjs/quote";
import Code from "@editorjs/code";
import Table from "@editorjs/table";
import Embed from "@editorjs/embed";
import LinkTool from "@editorjs/link";
import InlineCode from "@editorjs/inline-code";
import Marker from "@editorjs/marker";
import Delimiter from "@editorjs/delimiter";
import Warning from "@editorjs/warning";
import Raw from "@editorjs/raw";

type BlogEditorProps = {
  onChange: (data: OutputData) => void;
  data?: OutputData;
};

const BlogEditor: React.FC<BlogEditorProps> = ({ onChange, data }) => {
  const editorRef = useRef<EditorJS | null>(null);

  useEffect(() => {
    if (!editorRef.current) {
      const editor = new EditorJS({
        holder: "editorjs",
        placeholder: "Start writing your blog...",
        autofocus: true,
        tools: {
          header: {
            class: Header,
            inlineToolbar: true,
            config: {
              placeholder: "Enter a heading",
              levels: [2, 3, 4],
              defaultLevel: 2,
            },
          },
          paragraph: {
            class: Paragraph,
            inlineToolbar: true,
          },
          list: {
            class: List,
            inlineToolbar: true,
          },
          checklist: {
            class: Checklist,
            inlineToolbar: true,
          },
          quote: {
            class: Quote,
            inlineToolbar: true,
            config: {
              quotePlaceholder: "Enter a quote",
              captionPlaceholder: "Quote author",
            },
          },
          code: Code,
          table: Table,
          embed: Embed,
          linkTool: LinkTool,
          inlineCode: InlineCode,
          marker: Marker,
          delimiter: Delimiter,
          warning: Warning,
          raw: Raw,
          image: {
            class: ImageTool,
            config: {
              uploader: {
                /** Upload image file to Cloudinary */
                async uploadByFile(file: File) {
                  const formData = new FormData();
                  formData.append("file", file);
                  formData.append("upload_preset", "blog_uploads");

                  const res = await fetch(
                    "https://api.cloudinary.com/v1_1/dmzewpzng/image/upload",
                    {
                      method: "POST",
                      body: formData,
                    }
                  );

                  if (!res.ok) {
                    throw new Error("Cloudinary upload failed");
                  }

                  const data = await res.json();

                  return {
                    success: 1,
                    file: {
                      url: data.secure_url,
                    },
                  };
                },

                /** Insert image by URL */
                async uploadByUrl(url: string) {
                  return {
                    success: 1,
                    file: { url },
                  };
                },
              },
            },
          },
        },
        data: data || undefined,
        async onChange(api) {
          const savedData = await editor.save();
          onChange(savedData);
        },
      });

      editorRef.current = editor;
    }

    return () => {
      if (editorRef.current && editorRef.current.destroy) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, [data, onChange]);

  return (
    <div className="w-full border rounded-xl p-4 bg-white shadow-sm">
      <div id="editorjs" className="min-h-[300px]" />
    </div>
  );
};

export default BlogEditor;
