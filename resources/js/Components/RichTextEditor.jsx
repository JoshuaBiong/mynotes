import React, { useEffect } from "react";
import { useEditor, EditorContent, Extension } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";

const CodeSnippet = Extension.create({
  name: "codeSnippet",

  addCommands() {
    return {
      toggleCodeSnippet:
        () =>
        ({ editor, chain }) => {
          if (!editor) return false;

          const { state } = editor;
          const { from, to, $from } = state.selection;
          const parentType = $from.parent.type.name;

          if (parentType === "codeBlock") {
            return chain().focus().setNode("paragraph").run();
          } else {
            let start = from;
            let end = to;

            if (state.selection.empty) {
              const $line = state.doc.resolve(from);
              start = $line.start($line.depth);
              end = $line.end($line.depth);
            }

            const selectedText = state.doc.textBetween(start, end, "\n");
            if (!selectedText) return false;

            return chain()
              .focus()
              .insertContentAt(
                { from: start, to: end },
                {
                  type: "codeBlock",
                  attrs: { language: "bash" },
                  content: [{ type: "text", text: selectedText }],
                },
              )
              .run();
          }
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      "Mod-'": () => this.editor.commands.toggleCodeSnippet(),
    };
  },
});

export default function RichTextEditor({ value, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Write your note here..." }),
      CodeSnippet,
    ],
    content: value || "",
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);

  return (
    <div className="bg-white  h-[90vh] flex flex-col">
      {editor && (
        <div className="flex gap-2 border-b pb-2 mb-2 flex-shrink-0"> 
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`px-2 py-1 text-sm rounded ${
              editor.isActive("bold") ? "bg-gray-200" : ""
            }`}
          >
            Bold
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`px-2 py-1 text-sm rounded ${
              editor.isActive("italic") ? "bg-gray-200" : ""
            }`}
          >
            Italic
          </button>
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`px-2 py-1 text-sm rounded ${
              editor.isActive("bulletList") ? "bg-gray-200" : ""
            }`}
          >
            • List
          </button>

          <button
            onClick={() => editor.chain().focus().toggleCodeSnippet().run()}
            className={`px-2 py-1 text-sm rounded ${
              editor.isActive("codeBlock") ? "bg-gray-200" : ""
            }`}
          >
            💻 Code Snippet
          </button>
        </div>
      )}

      {/* ✅ Editor scrolls independently */}
      <div className="flex-1 overflow-y-auto">
        <EditorContent
          editor={editor}
          className="prose max-w-none text-lg focus:outline-none focus:ring-0 leading-none px-3"
        />
      </div>
    </div>
  );
}
