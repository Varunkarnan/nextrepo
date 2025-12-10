// "use client";

// import { useState,useEffect } from 'react'
// import Image from "next/image";
// import ReactPlayer from "react-player";
// import dynamic from "next/dynamic";

// export default function Pokemonapi (){
//     const [apiData,setApiData]=useState(null)
//     const [videos, setVideos] = useState(null);

//     useEffect(()=>{
//         async function fetchapi() {
//             try{
//                 const url = "https://pokeapi.co/api/v2/pokemon/1";
//                 const res = await fetch(url);
//                 const data = await res.json();  
//                 setApiData(data)
//                 }
//             catch(err){
//                 console.log(err)
//             }    
//         }
//         fetchapi()
//     },[])

//     useEffect(()=>{
//         async function fetchapi1() {
//             try{
//                 const url1 = "https://dog.ceo/api/breeds/image/random/10";
//                 const res2 = await fetch(url1);
//                 const data3 = await res2.json();  
//                 setApiData(data3)
//                 }
//             catch(err){
//                 console.log(err)
//             }    
//         }
//         fetchapi1()
//     },[])

//     useEffect(()=>{
//         async function fetchapi2() {
//             try{
                  
//                 useEffect(() => {
//                     setVideos([
//                     "https://www.youtube.com/watch?v=ysz5S6PUM-U",
//                     "https://www.youtube.com/watch?v=jNQXAC9IVRw",
//                     "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
//                     "https://www.youtube.com/watch?v=oUFJJNQGwhk",
//                     "https://www.youtube.com/watch?v=hY7m5jjJ9mM",
//                     "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
//                     "https://www.youtube.com/watch?v=fLexgOxsZu0",
//                     "https://www.youtube.com/watch?v=uelHwf8o7_U",
//                     "https://www.youtube.com/watch?v=kXYiU_JCYtU",
//                     "https://www.youtube.com/watch?v=9bZkp7q19f0"
//                     ]);
//                 }, []);

//                 }
//             catch(err){
//                 console.log(err)
//             }    
//         }
//         fetchapi2()
//     },[])


//     return(
//         <div>
//         {apiData?.abilities?.map((w,i)=>(
//             <div key={i}>
//                 <p>{w?.ability?.name}</p>
//             </div>
            
//         ))}

//         {apiData?.game_indices?.map((v,i)=>(
//             <div key={i}>
//                 <p>{v.game_index}</p>
//                 <p>{v.version?.name}</p>
//             </div>
//         ))}

//         {apiData?.message?.map((url,i)=>(
//             <Image
//               key={i}
//                 src={url}
//                 alt=""
//                 width={300}
//                 height={300}
//             />
//         ))}

//         {videos?.map((url,i)=>(
//             <div key={i} style={{ marginBottom: "20px" }}>
//             <ReactPlayer
//                 key={i}
//                 url={url}
//                 width="100%"
//                 height="300px"
//                 controls
//             />
//             </div>
//         ))}
//         </div>
//     )
    
// }


"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import ReactPlayer from "react-player";


export default function Pokemonapi() {
  const [pokemon, setPokemon] = useState(null);
  const [dogs, setDogs] = useState(null);
  const [videos, setVideos] = useState(null);

  // FETCH POKEMON
  useEffect(() => {
    async function fetchPokemon() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon/1");
      const data = await res.json();
      setPokemon(data);
    }
    fetchPokemon();
  }, []);

  // FETCH DOG IMAGES
  useEffect(() => {
    async function fetchDogs() {
      const res = await fetch("https://dog.ceo/api/breeds/image/random/10");
      const data = await res.json();
      setDogs(data.message);
    }
    fetchDogs();
  }, []);

  // SET VIDEOS
  useEffect(() => {
    setVideos([
      "https://www.youtube.com/watch?v=sowhyEppZdo",
      "https://www.youtube.com/watch?v=jNQXAC9IVRw",
      "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      "https://www.youtube.com/watch?v=oUFJJNQGwhk",
      "https://www.youtube.com/watch?v=hY7m5jjJ9mM",
      "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
      "https://www.youtube.com/watch?v=fLexgOxsZu0",
      "https://www.youtube.com/watch?v=uelHwf8o7_U",
      "https://www.youtube.com/watch?v=kXYiU_JCYtU",
      "https://www.youtube.com/watch?v=9bZkp7q19f0"
    ]);
  }, []);

  
  return (
    <div>

      {/* POKEMON */}
      {pokemon?.abilities?.map((w, i) => (
        <div key={i}>
        <p>{w.ability.name}</p>
        <p>{w.slot}</p>
        </div>
      ))}

      {pokemon?.forms?.map((y,i)=>(
        <div key={i}>
            <p>{y.name}</p>
        </div>
      ))}

      {pokemon?.game_indices?.map((v, i) => (
        <p key={i}>{v.version.name}</p>
      ))}

      {pokemon?.version_group_details?.map((j,i)=>(
        <p>{j.level_learned_at}</p>
      ))}

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
            {dogs?.map((url, i) => (
                <Image 
                    key={i} 
                    src={url} 
                    width={200} 
                    height={200} 
                    alt="" 
                />
            ))}
        </div>

       
      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
       {videos?.map((url, i) => {
        // Convert normal YouTube link → embed link
        const embedUrl = url.replace("watch?v=", "embed/");
        return (
          <div key={i} style={{ marginBottom: "20px" }}>
            <iframe
              width="100%"
              height="300"
              src={embedUrl}
              title={`video-${i}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        );
      })}
        
        </div>
    </div>
  );
}
