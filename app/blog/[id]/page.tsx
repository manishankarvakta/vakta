import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, Facebook, Twitter, Linkedin, Copy } from "lucide-react";
import Footer from "@/src/components/Footer";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const id = parseInt(params.id);
  const blog = !isNaN(id) ? await prisma.blog.findUnique({ where: { id } }) : null;
  
  if (!blog) return { title: "Blog Not Found" };

  return {
    title: `${blog.title} | Manishankar - PNS Code`,
    description: blog.excerpt,
  };
}

export default async function BlogPost({ params }: { params: { id: string } }) {
  const id = parseInt(params.id);
  if (isNaN(id)) notFound();

  const blog = await prisma.blog.findUnique({
    where: { id },
  });

  if (!blog) notFound();

  return (
    <div className="bg-[#E8E4DC] min-h-screen pb-10">
      <div className="h-[100px] md:h-[120px]"></div>

      <div className="max-w-[800px] mx-auto px-4 md:px-5">
        <Link href="/" className="flex items-center gap-2 text-[rgba(31,31,29,0.5)] no-underline text-[12px] font-bold uppercase tracking-[0.1em] mb-[30px]">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div>
          <span className="bg-[#1f1f1d] text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.1em]">
            {blog.category}
          </span>
          
          <h1 className="font-heading text-[clamp(30px,8vw,42px)] md:text-[clamp(36px,8vw,76px)] leading-[0.95] text-[#1f1f1d] mt-5 mb-5 tracking-[0.02em]">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 md:gap-6 mb-9 text-[12px] text-[rgba(31,31,29,0.45)] font-bold">
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {new Date(blog.created_at).toLocaleDateString()}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} /> {blog.read_time}</span>
            <span className="flex items-center gap-1.5"><User size={13} /> Manishankar</span>
          </div>
        </div>

        <div className="w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-[24px] mb-8 md:mb-[60px] shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
          <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        <div 
          className="text-[16px] md:text-[18px] leading-[1.7] text-[#1f1f1d] font-body"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="mt-[60px] border-t border-[rgba(0,0,0,0.06)] pt-10">
          <p className="text-[12px] font-black uppercase tracking-[0.1em] mb-5">Share Article</p>
          <div className="flex flex-wrap gap-3">
            {[Facebook, Twitter, Linkedin, Copy].map((Icon, i) => (
              <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center cursor-pointer border border-[rgba(31,31,29,0.05)] hover:bg-gray-50 transition-all">
                <Icon size={18} color="#1f1f1d" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
