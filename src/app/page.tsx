// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-4 text-center">
        Welcome to My AI Project
      </h1>

      <p className="text-lg text-center max-w-xl mb-6">
        This project demonstrates the power of natural language processing (NLP).
        You can input text, and the AI will try to understand and process it in a meaningful way.
        For example, you can type a question and get an answer in natural language.
      </p>

      <div className="mb-6">
        <Image
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
          alt="Artificial Intelligence"
          width={500}
          height={300}
          className="rounded-lg shadow-lg"
              />
            </div>
      
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
              {/* Add your form or content here */}
            </div>
          </div>
        );
      }
