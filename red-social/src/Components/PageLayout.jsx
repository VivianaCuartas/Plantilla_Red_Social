import Navbar from './Navbar'
import LeftSidebar from './LeftSidebar'
import MainFeed from './MainFeed'
import RightSidebar from './RightSidebar'
import Footer from './Footer'

function PageLayout() {
  return (
    <div>
      <Navbar />
      <div className="w3-container w3-content" style={{maxWidth:"1400px", marginTop:"80px"}}>
        <div className="w3-row">
          <LeftSidebar />
          <MainFeed />
          <RightSidebar />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default PageLayout