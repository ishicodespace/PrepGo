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
    <div className="">
      <div className="">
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
                <code className="" {...props}>
                  {children}
                </code>
              );
            },
            p({ children }) {
              return <p className="">{children}</p>;
            },
            strong({ children }) {
              return <strong>{children}</strong>;
            },
            em({ children }) {
              return <em>{children}</em>;
            },
            ul({ children }) {
              return <ul className="list-disc pl-5">{children}</ul>;
            },
            ol({ children }) {
              return <ol className="list-decimal pl-5">{children}</ol>;
            },
            li({ children }) {
              return <li className="mb-1">{children}</li>;
            },
            blockquote({ children }) {
              return (
                <blockquote className="border-l-4 border-gray-300 pl-4 italic my-2">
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
              return <h3 className="text-lg font-bold my-2">{children}</h3>;
            },
            h4({ children }) {
              return <h4 className="text-md font-bold my-1">{children}</h4>;
            },
            a({ children, href }) {
              return (
                <a
                  href={href}
                  className="text-blue-600 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              );
            },
            tablel({ children }) {
              return (
                <div className="">
                  <table className="">(children)</table>
                </div>
              );
            },
            thead({ children }) {
              return <thead className="">{children}</thead>;
            },
            tbody({ children }) {
              return <tbody className="">{children}</tbody>;
            },
            tr({ children }) {
              return <tr>{children}</tr>;
            },
            th({ children }) {
              return <th className="">{children}</th>;
            },
            td({ children }) {
              return <td className="">{children}</td>;
            },
            hr() {
              return <hr className="my-4 border-gray-300" />;
            },
            img({ src, alt }) {
              return (
                <img src={src} alt={alt} className="max-w-full h-auto my-2" />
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
  return  <div className="">
<div className="">
<div className="">
<LuCode size={16} className="" />
<span className="">
{language || 'Code'}
</span>
</div>
<button
              onClick={copyCode}
className=""
aria-label="Copy code">
{copied ? (
<LuCheck size={16} className="" />
) : (
<LuCopy size={16} />
)}
{copied && (
<span className="">
Copied!
</span>
)}
          </button>
</div>
      <SyntaxHighlighter
        language={language}
        style={oneLight}
        customStyle={{}}
      >
        {code}
      </SyntaxHighlighter>
    </div>;
}

export default AIResponsePreview;
