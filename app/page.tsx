import Image from "next/image";
import Contact from './contact/page'
import Weather from './weather/page'
import Pokemonapi from './Pokemon/page'

export default function Home() {
  return (
    <>
    <Contact />
    <Pokemonapi />
    </>
  );
}
