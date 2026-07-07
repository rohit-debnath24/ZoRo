import React from 'react'
import Hero from '../components/Hero'
import CategoryBadges from '../components/CategoryBadges'
import StealTheDeal from '../components/StealTheDeal'
import PromoBanner from '../components/PromoBanner'
import MadeForSummer from '../components/MadeForSummer'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPoliicy from '../components/OurPoliicy'

const Home = () => {
  return (
    <div className="pb-12">
        <Hero/>
        <CategoryBadges/>
        <StealTheDeal/>
        <PromoBanner/>
        <MadeForSummer/>
        <LatestCollection/>
        <BestSeller/>
        <OurPoliicy/>
    </div>
  )
}

export default Home