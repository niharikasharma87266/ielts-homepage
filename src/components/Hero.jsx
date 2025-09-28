export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-10 bg-indigo-50">
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          Crack IELTS with Confidence
        </h2>
        <p className="text-gray-600 text-lg">
          Join thousands of students achieving their dream band score.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 text-lg">
          Join Now
        </button>
      </div>
      <div className="md:w-1/2 mt-6 md:mt-0">
        <img
          src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1000&q=80"
          alt="IELTS banner"
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
}
