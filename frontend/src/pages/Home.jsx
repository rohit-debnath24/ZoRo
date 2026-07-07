import React from 'react'
import Hero from '../components/Hero'
import CategoryBadges from '../components/CategoryBadges'
import StealTheDeal from '../components/StealTheDeal'
import PromoBanner from '../components/PromoBanner'
import FeaturedCollection from '../components/FeaturedCollection'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPoliicy from '../components/OurPoliicy'

const Home = () => {
  return (
    <div className="pb-12">
        <Hero/>
        <CategoryBadges/>
        <div className='hidden sm:block'>
          <StealTheDeal/>
        </div>
        <PromoBanner/>
        <FeaturedCollection/>
        <LatestCollection/>
        <BestSeller/>
        <OurPoliicy/>
    </div>
  )
}

export default Home