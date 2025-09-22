export default function Contact() {
  return (
    <section className="max-w-md mx-auto py-10">
      <h2 className="text-3xl font-bold mb-4">ติดต่อผม</h2>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="ชื่อของคุณ"
          className="border rounded-lg p-3"
        />
        <input
          type="email"
          placeholder="อีเมล"
          className="border rounded-lg p-3"
        />
        <textarea
          placeholder="ข้อความ"
          className="border rounded-lg p-3"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          ส่งข้อความ
        </button>
      </form>
    </section>
  );
}
