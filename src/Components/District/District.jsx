import { Link } from "react-router-dom";

export default function DistrictListPage() {
  const districts = [
    "Bokaro",
    "Chatra",
    "Deoghar",
    "Dhanbad",
    "Dumka",
    "East Singhbhum",
    "Garhwa",
    "Giridih",
    "Godda",
    "Gumla",
    "Hazaribagh",
    "Jamtara",
    "Khunti",
    "Koderma",
    "Latehar",
    "Lohardaga",
    "Pakur",
    "Palamu",
    "Ramgarh",
    "Ranchi",
    "Sahibganj",
    "Saraikela Kharsawan",
    "Simdega",
    "West Singhbhum"
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black bg-opacity-60">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')"
        }}
      />

      {/* Card */}
      <div className="relative bg-white rounded-lg shadow-xl p-8 w-96 text-center z-10">
        <h2 className="text-2xl font-bold mb-6">Explore Districts</h2>

        <div className="space-y-2">
          {districts.map((district, index) => (
            <Link
              key={index}
              to={`/district/${district.toLowerCase().replace(/\s+/g, "-")}`}
              className="block text-blue-600 hover:text-green-600 transition"
            >
              {district}
            </Link>
          ))}
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-6 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
