'use client';

import { useState } from 'react';
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import Image from 'next/image';

type Mentor = {
  id: number;
  name: string;
  title: string;
  category: string;
  categoryColor?: string;
  image: string;
  rating: number;
  price: string;
  description: string;
  isFavorite: boolean;
};

export default function MentorCard({ mentor }: { mentor: Mentor }) {
  const [isFavorite, setIsFavorite] = useState(mentor.isFavorite);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleCardClick = () => {
    console.log(`Redirecionando para o perfil de ${mentor.name}`);
    // Aqui você pode usar: router.push(`/mentores/${mentor.id}`) se quiser redirecionar
  };

  const categoryColor = mentor.categoryColor || 'gray';

  return (
    <div 
      className="mentor-card bg-white rounded-xl overflow-hidden shadow-md transition duration-300 hover:cursor-pointer hover:transform hover:-translate-y-1 hover:shadow-lg "
      onClick={handleCardClick}
    >
      <div className="relative overflow-hidden h-40">
        <Image
          src={mentor.image}
          alt={`Mentor de ${mentor.category}`}
          className="mentor-image w-full h-full object-cover"
          width={300}
          height={300}
        />
        <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
          <button onClick={toggleFavorite} className="focus:outline-none">
            {isFavorite ? (
              <HeartSolid className="h-5 w-5 text-red-500" />
            ) : (
              <HeartOutline className="h-5 w-5 text-gray-400 hover:text-red-500" />
            )}
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span
            className={`category-tag bg-${categoryColor}-100 bg-white text-${categoryColor}-800 text-xs font-semibold px-3 py-1 rounded-full hover:bg-indigo-600 hover:text-white`}
          >
            {mentor.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{mentor.name}</h3>
            <p className="text-gray-600 font-semibold">{mentor.title}</p>
          </div>
          <div className="flex items-center bg-yellow-50 px-2 py-1 rounded">
            <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-bold text-gray-800">{mentor.rating}</span>
          </div>
        </div>
        <p className="mt-3 text-gray-600 text-sm line-clamp-2">
          {mentor.description}
        </p>
        <p className="mt-2 text-lg font-bold text-indigo-600">{mentor.price}</p>
        <div className="mt-4 flex space-x-2">
          <button 
            className="w-1/2 text-indigo-600 border border-indigo-700 bg-white px-4 py-2 rounded-lg hover:bg-gray-100 transition hover:cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
          >
            Agendar
          </button>
          <button 
            className="w-1/2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition hover:cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
          >
            Ver perfil
          </button>
        </div>

      </div>
    </div>
  );
}
