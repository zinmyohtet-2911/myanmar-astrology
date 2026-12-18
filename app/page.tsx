import Image from "next/image";
import Link from "next/link";
import "./globals.css"


const sign = [
  {
    id:1,
    day : "Sunday",
    image : "galone.png",
    alt: "Galone"
  },
    {
      id:2,
    day : "Monday",
    image : "tiger.png",
    alt : "Tiger"
  },
    {
      id:3,
    day : "Tuesday",
    image : "lion.png",
    alt : "Lion"
  },
    {
      id:4,
    day : "Wednesday",
    image : "elephant.png",
    alt : "Elephant"
  },
    {
      id:5,
    day : "Thursday",
    image : "mouse.png",
    alt : "Mouse"
  },
    {
      id:6,
    day : "Friday",
    image : "poo.png",
    alt : "Poo"
  },
    {
      id:7,
    day : "Satauraday",
    image : "dragon.png",
    alt : "Dragon"
  },
]

export default function Home() {
  return (
  <div className="home-container">
    <h1 className="home-header">Zin Astrology</h1>
    <p className="home-text">There are seven Zodiac Sign in Burmese Astrology based on 
      which day you was born.
    </p>
    <p className="home-subtext">Just choose the day you born</p>
    {
      sign.map(item=>
        <div key={item.id} className = "zodiac-container"> 
          <img src={item.image} alt={item.alt} className="zodiac-image"/>
        
          <Link href={`/zodiac/${item.day}`} className="zodiac-link">{item.day}</Link>
        </div>
      )
    }
  </div>
  );
}
