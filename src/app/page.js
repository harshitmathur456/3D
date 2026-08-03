import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import SubjectCards from "./components/SubjectCards/SubjectCards.jsx";


export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-black flex flex-col items-center justify-center">
      <Hero />
      <SearchBar/>
      <SubjectCards/>
    </main>
  );
}