import Header from '../components/Header';
import MentorCard from '../components/MentorCard';
import Footer from '../components/Footer';

const mentors = [
  {
    id: 1,
    name: "Carlos Silva",
    title: "Engenheiro de Software Sênior",
    category: "TECNOLOGIA",
    categoryColor: "indigo",
    rating: 4.9,
    description: "Especialista em desenvolvimento web com 10+ anos de experiência. Já trabalhou em empresas como Google e Amazon.",
    price: "R$ 150/h",
    image: "/images/mentor1.jpeg",
    isFavorite: false
  },
  {
    id: 2,
    name: "Ana Beatriz",
    title: "CEO & Fundadora",
    category: "NEGÓCIOS",
    categoryColor: "green",
    rating: 5.0,
    description: "Empreendedora serial com 3 startups exit. Especialista em crescimento de negócios e pitch para investidores.",
    price: "R$ 250/h",
    image: "/images/mentor2.jpeg",
    isFavorite: true
  },
  {
    id: 3,
    name: "Rafael Costa",
    title: "Diretor de Design",
    category: "DESIGN",
    categoryColor: "purple",
    rating: 4.8,
    description: "Designer premiado com experiência em UX/UI para produtos digitais. Trabalhou com Apple, Airbnb e Dropbox.",
    price: "R$ 180/h",
    image: "/images/mentor3.jpeg",
    isFavorite: false
  },
  {
    id: 4,
    name: "Juliana Santos",
    title: "CMO Global",
    category: "MARKETING",
    categoryColor: "pink",
    rating: 4.7,
    description: "Estrategista de marketing digital com foco em crescimento orgânico. Ajudou empresas a crescerem de 0 a 1M+ usuários.",
    price: "R$ 200/h",
    image: "/images/mentor4.jpeg",
    isFavorite: false
  }
];

export default function Home() {
  return (
    <div className="bg-gray-50 font-sans">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl font-bold text-gray-800">Nossos Mentores</h2>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <select className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option>Filtrar por</option>
              <option>Mais populares</option>
              <option>Melhor avaliados</option>
              <option>Preço mais baixo</option>
              <option>Preço mais alto</option>
            </select>
            <select className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option>Todas categorias</option>
              <option>Tecnologia</option>
              <option>Negócios</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Carreira</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {mentors.map(mentor => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <nav className="inline-flex rounded-md shadow">
            <a href="#" className="px-4 py-2 rounded-l-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
              Anterior
            </a>
            <a href="#" className="px-4 py-2 border-t border-b border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
              1
            </a>
            <a href="#" className="px-4 py-2 border-t border-b border-gray-300 bg-indigo-600 text-white">
              2
            </a>
            <a href="#" className="px-4 py-2 border-t border-b border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
              3
            </a>
            <a href="#" className="px-4 py-2 rounded-r-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
              Próxima
            </a>
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  );
}