"use client";

import { useState, useMemo } from "react";
import { patients, Patient, Status } from "@/data/patients";
import PatientCard from "@/components/PatientCard";
import Modal from "@/components/Modal";
import StatsBar from "@/components/StatsBar";

type FilterType = "All" | Status;

const filters: FilterType[] = ["All", "Active", "Recovered", "Critical"];

export default function HomePage() {
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // Search + Filter logic
  const filteredPatients = useMemo(() => {
    return patients.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.disease.toLowerCase().includes(search.toLowerCase());
      const matchFilter =
        activeFilter === "All" || p.status === activeFilter;
      return matchSearch && matchFilter;
    });
  }, [search, activeFilter]);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-blue-800">
            Patient Dashboard
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Square Health Ltd. — Patient Management System
          </p>
        </div>

        {/* Stats */}
        <StatsBar patients={patients} />

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by name or disease..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          {/* Filter Buttons */}
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-2 text-xs rounded-lg border transition-all
                  ${
                    activeFilter === f
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <p className="text-xs text-gray-400 mb-4">
          {filteredPatients.length} জন patient পাওয়া গেছে
        </p>

        {/* Patient Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={setSelectedPatient}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredPatients.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-300 text-4xl mb-3">?</p>
            <p className="text-gray-400 text-sm">
              কোনো patient পাওয়া যায়নি
            </p>
          </div>
        )}

        {/* Modal */}
        <Modal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      </div>
    </main>
  );
}