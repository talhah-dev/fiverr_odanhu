/* import { useEffect, useState } from "react" */
import BrandCardsCarousel from "./Carousel"
import Landing from "./Landing"
import Table from "./Table"

function ListPage({ isMobile }) {
  const images = [
    'https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1566206091558-7f218b696731?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  ]

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1976&auto=format&fit=crop",
      title: "Belgium’s Local Fashion Brands",
      subtitle: "Discover up-and-coming designers and timeless makers.",
      ctaLabel: "Explore brands",
      ctaHref: "#brands",
      tag: "Editor's Pick",
    },
    {
      image: "https://images.unsplash.com/photo-1571721795195-a2ca2b6559ff?q=80&w=1976&auto=format&fit=crop",
      title: "Sustainably Crafted",
      subtitle: "Pieces made with care and purpose.",
      ctaLabel: "Shop collection",
      ctaHref: "#collection",
      tag: "Sustainability",
    },
    {
      image: "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1976&auto=format&fit=crop",
      title: "Seasonal Lookbook",
      subtitle: "Color, texture, and layers for the city.",
      ctaLabel: "View lookbook",
      ctaHref: "#lookbook",
      tag: "AW25",
    },
  ];

  return (
    <div>
      <Landing />
      {/* <div className="bg-orange-50 h-5 mb-12"></div> */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <BrandCardsCarousel />
      </div>
      {/* {!isMobile ?
        <></>
        :
        <img
          src={images[0]}
          alt={"header"}
          className="w-full h-auto object-cover"
        />
      } */}
      {/* <Quote /> */}
      <Table isMobile={isMobile} />

    </div>
  )
}

export default ListPage