import { BookOpen, Mic, FileText, Brain } from "lucide-react";

export default function Features() {
  const features = [
    { title: "Speaking Practice", desc: "Live sessions with trainers.", icon: <Mic className="w-10 h-10 text-indigo-600" /> },
    { title: "Mock Tests", desc: "Real exam-like test environment.", icon: <FileText className="w-10 h-10 text-indigo-600" /> },
    { title: "AI Band Score", desc: "Instant AI-powered evaluation.", icon: <Brain className="w-10 h-10 text-indigo-600" /> },
    { title: "Writing Feedback", desc: "Detailed feedback on essays.", icon: <BookOpen className="w-10 h-10 text-indigo-600" /> },
  ];

  return (
    <section className="py-16 bg-white">
      <h3 className="text-3xl font-bold text-center mb-12">Our Features</h3>
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transition transform"
          >
            <div className="flex justify-center mb-4">{f.icon}</div>
            <h4 className="text-xl font-semibold mb-2 text-indigo-600">
              {f.title}
            </h4>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
