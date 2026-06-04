import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import { getBlogBySlug } from "@/lib/blogData";
import ReactMarkdown from "react-markdown";
import CodeBlock from "@/components/CodeBlock";
import ShareButton from "@/components/ShareButton";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-fed-orange/30">
      <Navbar />

      <main className="pt-48 pb-24 px-6 max-w-4xl mx-auto">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-white/50 hover:text-fed-orange transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blogs
        </Link>

        <article>
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6 text-sm">
              <span className="text-fed-orange font-bold uppercase tracking-wider">
                {blog.category}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-white/60">{blog.date}</span>
            </div>
            
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {blog.title}
            </h1>
            
            {blog.subtitle && (
              <p className="text-xl md:text-2xl text-white/70 font-light mb-8">
                {blog.subtitle}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF7B3B] to-[#E85514] flex items-center justify-center font-bold shadow-[0_0_15px_rgba(255,123,59,0.3)]">
                  {blog.authors[0].charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white/90">{blog.authors.join(", ")}</p>
                  <p className="text-sm text-white/50">Author</p>
                </div>
              </div>

              <ShareButton />
            </div>
          </header>

          {/* Hero Image / Gradient fallback */}
          <div
            className="w-full aspect-[21/9] rounded-2xl mb-12 relative overflow-hidden"
            style={{
              background: blog.imageUrl ? "#050816" : "linear-gradient(135deg, #FF7B3B 0%, #E85514 100%)",
            }}
          >
            {blog.imageUrl && (
              <>
                <Image 
                  src={blog.imageUrl}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover absolute inset-0 z-0"
                />
                <div className="absolute inset-0 z-0 bg-black/40 pointer-events-none" />
              </>
            )}
            
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl mix-blend-overlay"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black rounded-full blur-3xl mix-blend-overlay"></div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-none text-white/80 leading-relaxed text-lg">
            <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h1 className="text-4xl font-bold mt-12 mb-6 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }} {...props} />,
                h2: ({node, ...props}) => <h2 className="text-3xl font-bold mt-10 mb-5 text-fed-orange" style={{ fontFamily: "'Space Grotesk', sans-serif" }} {...props} />,
                h3: ({node, ...props}) => <h3 className="text-2xl font-bold mt-8 mb-4 text-white/90" style={{ fontFamily: "'Space Grotesk', sans-serif" }} {...props} />,
                p: ({node, ...props}) => <p className="mb-6 leading-relaxed" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc list-inside pl-2 mb-6 space-y-2 text-white/70 marker:text-fed-orange" {...props} />,
                ol: ({node, ...props}) => <ol className="list-decimal list-inside pl-2 mb-6 space-y-2 text-white/70 marker:text-fed-orange" {...props} />,
                li: ({node, ...props}) => <li className="" {...props} />,
                a: ({node, ...props}) => <a className="text-fed-orange hover:text-[#FF8A4C] hover:underline underline-offset-4 transition-colors" {...props} />,
                strong: ({node, ...props}) => <strong className="font-semibold text-white" {...props} />,
                blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-fed-orange pl-6 py-2 italic text-white/60 my-8 bg-fed-orange/5 rounded-r-lg" {...props} />,
                pre: ({node, children, ...props}: any) => <>{children}</>,
                code: ({node, className, children, ...props}: any) => {
                  const match = /language-(\w+)/.exec(className || '');
                  const isInline = !match && !String(children).includes('\n');
                  if (isInline) {
                    return <code className="bg-white/10 px-1.5 py-0.5 rounded text-fed-orange text-sm font-mono" {...props}>{children}</code>;
                  }
                  return (
                    <CodeBlock 
                      language={match ? match[1] : 'text'} 
                      value={String(children).replace(/\n$/, '')} 
                    />
                  );
                }
              }}
            >
              {blog.content}
            </ReactMarkdown>
          </div>
        </article>
      </main>
    </div>
  );
}
