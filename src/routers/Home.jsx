import { useState } from "react"
import axios from 'axios'
import { useEffect } from "react"
import Photo from './../component/Photo'
const Home = () => {

  const [photos, setPhotos] = useState([])
  const [isLoading, setLoading] = useState(true)
  const getPhotos = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/photos');
      setPhotos(response.data.slice(0, 20))
      setLoading(false)
      // const firstObject = response.data[0]; 
      // console.log(firstObject);
    } catch (error) {
      console.error('데이터를 가져오는데 실패했습니다.', error);
    }
  }
  // 클래스형 컴포넌트에서 시작시 실행되는   componentDidMount() , 업데이트 될 때 실해되는 componentDidUpdate() 의 역할을 하는 것이 함수의 컴포넌트에서는 useEffect
  useEffect(() => {
    getPhotos()
  }, [])

  return (
    <section className="container">
      <div className="movies">
        {
          isLoading ? (<div className='loader'><span>isLoading</span></div>) : (photos.map((photo) => (
            // <div key={photo.id}>
            //   {photo.id} {photo.title} {photo.url} {photo.thumbnailUrl}
            // </div>
            <Photo key={photo.id} id={photo.id} title={photo.title} thumbnailUrl={photo.thumbnailUrl}/>
          )))
        }

      </div>

    </section>
  )
}

export default Home