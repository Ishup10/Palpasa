import React from 'react'
import hero from "../../assets/home/hero/hero.webp";
import Hero from '../../components/ui/Hero';
import GalleryGrid from './GalleryGrid';
import PageTransition from '../../components/common/PageTransition';

const Gallery = () => {
  return (
    <>
    <PageTransition>
    <Hero bgImage={hero} title={"Gallery"} subtitle={"A glimpse into our world"} />
    <GalleryGrid />
    </PageTransition>
      
    </>
  )
}

export default Gallery
