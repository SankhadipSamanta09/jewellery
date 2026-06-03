import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Love from './components/Love'
import Trending from './components/Trending'
import Slider from './components/Slider'
import Collection from './components/Collection'
import Filigree from './components/Filigree'
import Relation from './components/Relation'
import CuratedCollections from './components/CuratedCollections'
import Footer from './components/Footer'

const page = () => (
  <div>
    <Navbar />
    <Hero />
  <Love/>
  <Trending />
  <Collection/>
  <Slider/>
  <Filigree/>
  <CuratedCollections/>
  <Relation/>
  <Footer/>
  
  </div>
)

export default page