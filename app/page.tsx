import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center py-20">
      <Image
        src="/User.png"
        alt="เฟิร์ส"
        width={150}
        height={150}
        className="rounded-full shadow-lg"
      />
      <h1 className="mt-6 text-5xl font-bold text-blue-600">สวัสดีครับ ผมคือ เฟิร์ส 👋</h1>
      <p className="mt-4 text-lg text-gray-600">
        Developer ที่กำลังเรียนรู้ Next.js + Tailwind + Vercel
      </p>
      <a
        href="/about"
        className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition"
      >
        ดูข้อมูลเพิ่มเติม
      </a>
    </section>
  );
}
