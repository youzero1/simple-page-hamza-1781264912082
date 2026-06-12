import { useState } from 'react';
import { Sparkles, Heart, Github } from 'lucide-react';
import clsx from 'clsx';

export default function Home() {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-gray-100">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 mb-4">
            Welcome
          </h1>
          <p className="text-lg text-center text-gray-600 mb-8">
            A simple page built with React, Vite, and Tailwind CSS.
          </p>

          <div className="mb-8 overflow-hidden rounded-xl border border-gray-200 shadow-md">
            <img
              src="/images/WhatsApp-Image-2026-06-10-at-13.54.26.jpg"
              alt="Cozy room with yellow chairs and artwork"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="flex flex-col items-center gap-4">
            <button
              onClick={() => setCount((c) => c + 1)}
              className={clsx(
                'px-6 py-3 rounded-lg font-medium text-white',
                'bg-gradient-to-r from-indigo-500 to-purple-600',
                'hover:from-indigo-600 hover:to-purple-700',
                'shadow-md hover:shadow-lg transition-all duration-200',
                'flex items-center gap-2'
              )}
            >
              <Heart className="w-5 h-5" />
              Clicked {count} time{count === 1 ? '' : 's'}
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          Built with ❤️ using modern web tech
        </p>
      </div>
    </div>
  );
}
