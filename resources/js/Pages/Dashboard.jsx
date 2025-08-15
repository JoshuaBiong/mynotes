import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard() {
  // Dummy notes data
  const notes = [
    { id: 1, title: "Project Kickoff", content: "Remember to send the client the meeting notes." },
    { id: 2, title: "UI Design Review", content: "Review the Figma mockups with the team." },
    { id: 3, title: "Bug Fix Sprint", content: "Address all high-priority issues by Friday." },
    { id: 4, title: "Marketing Plan", content: "Prepare Q3 campaign strategy." },
  ];

  return (
    <AuthenticatedLayout>
      <Head title="Dashboard" />
      <div className="space-y-6 min-w-full">
        <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {note.title}
              </h2>
              <p className="text-gray-600">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
