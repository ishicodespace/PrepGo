import { LuCopy, LuCheck, LuCode } from "react-icons/lu";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import React from "react";
import { useState } from "react";

const AIResponsePreview = ({ content }) => {
  if (!content) return null;

  return (
    <div className="w-full">
      <div className="prose prose-sm max-w-none text-[#18181B]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              const language = match ? match[1] : "";

              const isInline = !className;
              return isInline ? (
                <CodeBlock
                  code={String(children).replace(/\n$/, "")}
                  language={language}
                />
              ) : (
                <code
                  className="px-1 py-0.5 rounded bg-[#F4F4F5] text-sm"
                  {...props}
                >
                  {children}
                </code>
              );
            },
            p({ children }) {
              return (
                <p className="mb-3 leading-relaxed text-[#52525B]">
                  {children}
                </p>
              );
            },
            strong({ children }) {
              return (
                <strong className="font-semibold text-[#18181B]">
                  {children}
                </strong>
              );
            },
            em({ children }) {
              return <em className="italic">{children}</em>;
            },
            ul({ children }) {
              return <ul className="list-disc pl-5 mb-3">{children}</ul>;
            },
            ol({ children }) {
              return <ol className="list-decimal pl-5 mb-3">{children}</ol>;
            },
            li({ children }) {
              return <li className="mb-1">{children}</li>;
            },
            blockquote({ children }) {
              return (
                <blockquote className="border-l-4 border-[#E4E4E7] pl-4 italic my-4 text-[#52525B]">
                  {children}
                </blockquote>
              );
            },
            h1({ children }) {
              return <h1 className="text-2xl font-bold my-4">{children}</h1>;
            },
            h2({ children }) {
              return <h2 className="text-xl font-bold my-3">{children}</h2>;
            },
            h3({ children }) {
              return <h3 className="text-lg font-semibold my-2">{children}</h3>;
            },
            h4({ children }) {
              return (
                <h4 className="text-base font-semibold my-1">{children}</h4>
              );
            },
            a({ children, href }) {
              return (
                <a
                  href={href}
                  className="text-[#0EA5A4] underline hover:text-[#0D9488]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              );
            },
            table({ children }) {
              return (
                <div className="overflow-x-auto my-4">
                  <table className="w-full border border-[#E4E4E7] rounded-lg">
                    {children}
                  </table>
                </div>
              );
            },
            thead({ children }) {
              return <thead className="bg-[#F4F4F5]">{children}</thead>;
            },
            tbody({ children }) {
              return <tbody>{children}</tbody>;
            },
            tr({ children }) {
              return <tr className="border-t border-[#E4E4E7]">{children}</tr>;
            },
            th({ children }) {
              return (
                <th className="px-3 py-2 text-left text-sm font-medium text-[#18181B]">
                  {children}
                </th>
              );
            },
            td({ children }) {
              return (
                <td className="px-3 py-2 text-sm text-[#52525B]">{children}</td>
              );
            },
            hr() {
              return <hr className="my-6 border-[#E4E4E7]" />;
            },
            img({ src, alt }) {
              return (
                <img
                  src={src}
                  alt={alt}
                  className="max-w-full h-auto rounded-lg my-4"
                />
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

function CodeBlock({ code, language }) {
  const [copied, setCopied] = React.useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 border border-[#E4E4E7] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#F4F4F5]">
        <div className="flex items-center gap-2 text-sm text-[#52525B]">
          <LuCode size={16} />
          <span className="font-medium">{language || "Code"}</span>
        </div>

        <button
          onClick={copyCode}
          className="flex items-center gap-1 text-xs text-[#52525B] hover:text-[#18181B]"
          aria-label="Copy code"
        >
          {copied ? <LuCheck size={16} /> : <LuCopy size={16} />}
          {copied && <span>Copied!</span>}
        </button>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={oneLight}
        customStyle={{
          margin: 0,
          background: "#FAFAF9",
          fontSize: "13px",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default AIResponsePreview;
