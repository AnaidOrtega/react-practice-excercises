import { useEffect, useState } from 'react'
import { Card } from '../common/Card'
import './index.css'

const CONTAINER_HEIGHT = 300
const ITEM_HEIGHT = 30

const VirtualizedList = () => {
  const [data, setData] = useState([])
  const [scrollTop, setScrollTop] = useState(0)

  // if your scroll is at position 60 and your items height is 30 well that means it is in the secon item
  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT)
  // math.min just ensures that your last index doesnt exeed the total number of items.
  const endIndex = Math.min(
    startIndex + Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT),
    data.length,
  )
  // slice the array and get the items between start index and endindex
  const visibleItems = data.slice(startIndex, endIndex)
  // this is just a placeholder to make the scroll the size that is needed to be
  const invisibleItemsHeight =
    (startIndex + visibleItems.length - endIndex) * ITEM_HEIGHT

  const getData = async () => {
    try {
      const response = await fetch(
        'https://675fa3301f7ad2426998d676.mockapi.io/users',
      )
      const results = await response.json()

      setData(results)
    } catch (error) {
      console.error(error)
    }
  }

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <Card title="Virtualized List">
      <div className="scroll-container" onScroll={handleScroll}>
        {/* your outter div is going to be the total height of the items */}
        <div style={{ height: `${data.length * ITEM_HEIGHT}px` }}>
          {/* your inner div  is going to be your visible items height */}
          <div
            style={{
              position: 'relative',
              height: `${visibleItems.length * ITEM_HEIGHT}px`,
              top: `${startIndex * ITEM_HEIGHT}px`,
            }}
          >
            {visibleItems.map((user) => (
              <div className="item" key={user.id}>
                {user.name}
              </div>
            ))}
          </div>
          {/* this is to keep visible items from bounncing */}
          <div style={{ height: `${invisibleItemsHeight}px` }} />
        </div>
      </div>
    </Card>
  )
}

export default VirtualizedList
