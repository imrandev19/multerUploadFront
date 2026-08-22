"use client";

import { useRef } from "react";

const uploadOptions = [
  {
    id: "image",
    title: "Image",
    description: "Upload JPG, PNG, WEBP or GIF files",
    icon: "🖼️",
    accept: "image/*",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "video",
    title: "Video",
    description: "Upload MP4, WebM or MOV files",
    icon: "🎬",
    accept: "video/*",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "document",
    title: "Document",
    description: "Upload PDF, DOC, XLS, ZIP and more",
    icon: "📄",
    accept: ".pdf,.doc,.docx,.xls,.xlsx,.zip",
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: "all",
    title: "All Files",
    description: "Upload images, videos and documents",
    icon: "📦",
    accept: "image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.zip",
    color: "from-emerald-500 to-teal-500",
  },
];

const resultSections = [
  {
    title: "Images",
    description: "Uploaded image files will appear here",
    icon: "🖼️",
    count: 0,
  },
  {
    title: "Videos",
    description: "Uploaded video files will appear here",
    icon: "🎬",
    count: 0,
  },
  {
    title: "Documents",
    description: "Uploaded document files will appear here",
    icon: "📄",
    count: 0,
  },
  {
    title: "All Files",
    description: "All uploaded files will appear here",
    icon: "📁",
    count: 0,
  },
];

export default function Home() {
  const fileRefs = useRef({});

  const handleUploadClick = (id) => {
    fileRefs.current[id]?.click();
  };

  const handleFileChange = (event, type) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    console.log(`${type} files selected:`, files);

    // Later:
    // Send files to your Multer backend here.
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Multer Upload Demo
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Media Upload Studio
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                Upload and manage your images, videos and documents from one
                simple dashboard.
              </p>
            </div>

            <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-4 sm:block">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Upload System
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-200">
                Frontend Ready
              </p>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* LEFT - Upload */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
                  📤
                </div>

                <div>
                  <h2 className="font-semibold text-white">
                    Upload Files
                  </h2>
                  <p className="text-xs text-slate-500">
                    Choose what you want to upload
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {uploadOptions.map((option) => (
                <div
                  key={option.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900"
                >
                  {/* Gradient decoration */}
                  <div
                    className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${option.color} opacity-10 blur-2xl transition duration-500 group-hover:opacity-25`}
                  />

                  <div className="relative">
                    <div className="mb-5 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl ring-1 ring-white/10">
                        {option.icon}
                      </div>

                      <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                        {option.id}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {option.title}
                    </h3>

                    <p className="mt-1 min-h-[40px] text-xs leading-5 text-slate-500">
                      {option.description}
                    </p>

                    <input
                      ref={(element) => {
                        fileRefs.current[option.id] = element;
                      }}
                      type="file"
                      accept={option.accept}
                      multiple={option.id === "all"}
                      className="hidden"
                      onChange={(event) =>
                        handleFileChange(event, option.id)
                      }
                    />

                    <button
                      onClick={() => handleUploadClick(option.id)}
                      className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${option.color} px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98]`}
                    >
                      <span>Upload</span>
                      <span>↑</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RIGHT - Database Results */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-xl">
                    📁
                  </div>

                  <div>
                    <h2 className="font-semibold text-white">
                      Uploaded Files
                    </h2>
                    <p className="text-xs text-slate-500">
                      Files from your database will appear here
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-500">
                  Database
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {resultSections.map((section) => (
                <div
                  key={section.title}
                  className="group min-h-[135px] rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-5 transition hover:border-white/20 hover:bg-slate-900/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xl">
                        {section.icon}
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                          {section.title}
                        </h3>

                        <p className="mt-1 text-xs text-slate-600">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-white/5 px-2 text-xs font-medium text-slate-500">
                      {section.count}
                    </span>
                  </div>

                  {/* Empty state */}
                  <div className="mt-5 flex items-center justify-center border-t border-white/5 pt-4">
                    <p className="text-xs text-slate-600">
                      No files available
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer info */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-4 text-xs text-slate-600 sm:flex-row">
          <p>
            Next.js + JavaScript + Tailwind CSS
          </p>

          <p>
            Multer upload system • Frontend
          </p>
        </div>
      </div>
    </main>
  );
}