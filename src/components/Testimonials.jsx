export default function Testimonials() {
  const reviews = [
    {
      name: "Ankit Sharma",
      text: "This institute helped me score 7.5 bands in my first attempt!",
    },
    {
      name: "Priya Singh",
      text: "Great teachers and amazing study material. Highly recommend!",
    },
    {
      name: "Rahul Verma",
      text: "The mock tests and feedback improved my writing a lot.",
    },
  ];

  return (
    <section className="py-16 bg-indigo-50">
      <h3 className="text-3xl font-bold text-center mb-12">
        What Students Say
      </h3>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <p className="text-gray-700 mb-4 italic">“{r.text}”</p>
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-indigo-600">- {r.name}</h4>
              <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
