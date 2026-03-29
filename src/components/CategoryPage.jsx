// import { useEffect, useState } from "react"
// import { useDispatch, useSelector } from "react-redux"
// import { fetchAnnonces } from "../features/annoncesSlice"
// import { useParams } from "react-router-dom"

// import Card from "./Card"
// import Map from "./Map"
// import SearchBar from "./SearchBar"

// function CategoryPage(){

// const { category } = useParams()

// const dispatch = useDispatch()

// const { data, loading } = useSelector((state)=>state.annonces)

// const [filtered,setFiltered] = useState([])

// useEffect(()=>{
// dispatch(fetchAnnonces())
// },[dispatch])

// useEffect(()=>{

// const result = data.filter(item=>item.category===category)

// setFiltered(result)

// },[data,category])

// if(loading) return <p className="p-10">Loading...</p>

// const handleSearch = ({location,priceMin,priceMax})=>{

// let result = data.filter(item=>item.category===category)

// if(location){

// result = result.filter(item =>
// item.city.toLowerCase().includes(location.toLowerCase())
// )

// }

// if(priceMin){
// result = result.filter(item=>item.price >= priceMin)
// }

// if(priceMax){
// result = result.filter(item=>item.price <= priceMax)
// }

// setFiltered(result)

// }

// const locations = filtered.map(item=>({

// position:[33.5731 + Math.random()*0.05,-7.5898 + Math.random()*0.05],
// title:item.title,
// price:item.price,
// city:item.city

// }))

// return(

// <div className="p-10">

// <h1 className="text-2xl font-bold mb-6 capitalize">
// {category} disponible
// </h1>

// <Map  locations={locations} />

// <SearchBar onSearch={handleSearch} />
// <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"> */}

// {filtered.map(item=>(

// <Card
// key={item.id}
// id={item.id}
// img={item.img}
// title={item.title}
// price={item.price}
// city={item.city}
// />

// ))}

// </div>

// </div>

// )

// }

// export default CategoryPage

// import { useEffect, useState } from "react"
// import { useDispatch, useSelector } from "react-redux"
// // import { fetchAnnonces } from "../features/annoncesSlice"
// import { useParams } from "react-router-dom"

// import Card from "../components/Card"
// import Map from "../components/Map"
// import SearchBar from "../components/SearchBar"

// function CategoryPage(){

//   const { id } = useParams() // ⚠️ بدل category → id

//   const dispatch = useDispatch()
//   const { data, loading } = useSelector((state)=>state.annonces)

//   const [filtered,setFiltered] = useState([])

// //   useEffect(()=>{
// //     dispatch(fetchAnnonces())
// //   },[dispatch])

//   useEffect(()=>{

//     const result = data.filter(item=> item.categoryId === parseInt(id))

//     setFiltered(result)

//   },[data,id])

//   if(loading) return <p className="p-10">Loading...</p>

//   const handleSearch = ({location,priceMin,priceMax})=>{

//     let result = data.filter(item=> item.categoryId === parseInt(id))

//     if(location){
//       result = result.filter(item =>
//         item.Location.toLowerCase().includes(location.toLowerCase())
//       )
//     }

//     if(priceMin){
//       result = result.filter(item=> parseInt(item.price) >= priceMin)
//     }

//     if(priceMax){
//       result = result.filter(item=> parseInt(item.price) <= priceMax)
//     }

//     setFiltered(result)
//   }

//   // 🔥 MAP locations (من data مباشرة)
//   const locations = filtered.map(item=>({
//     position: item.position, // غادي نزيدوها فـ data
//     title: item.title,
//     price: item.price,
//     city: item.Location
//   }))

//   return(

//     <div className="p-10">

//       <h1 className="text-2xl font-bold mb-6">
//         Annonces catégorie {id}
//       </h1>

//       <Map locations={locations} />

//       <SearchBar onSearch={handleSearch} />

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

//         {filtered.map(item=>(

//           <Card
//             key={item.id}
//             id={item.id}
//             img={item.image} // ⚠️ image
//             title={item.title}
//             price={item.price}
//             city={item.Location}
//           />

//         ))}

//       </div>

//     </div>

//   )
// }

// export default CategoryPage

// import { useEffect, useState } from "react"
// import { useSelector } from "react-redux"
// import { useParams } from "react-router-dom"
// import MyNavbar from "../components/MyNavBar";

// import CartAnnonce from "./CartAnnonce"
// import Map from "./Map"
// import SearchBar from "./SearchBar"

// function CategoryPage() {

//   const { id } = useParams()

//   const annonces = useSelector((state) => state.app.annonces)

//   const [filtered, setFiltered] = useState([])

//   useEffect(() => {

//     const result = annonces.filter(
//       (item) => item.categoryId === parseInt(id)
//     )

//     setFiltered(result)

//   }, [annonces, id])

//   const handleSearch = ({ location, priceMin, priceMax }) => {

//     let result = annonces.filter(
//       (item) => item.categoryId === parseInt(id)
//     )

//     if (location) {
//       result = result.filter(item =>
//         item.Location.toLowerCase().includes(location.toLowerCase())
//       )
//     }

//     if (priceMin) {
//       result = result.filter(item =>
//         parseInt(item.price) >= parseInt(priceMin)
//       )
//     }

//     if (priceMax) {
//       result = result.filter(item =>
//         parseInt(item.price) <= parseInt(priceMax)
//       )
//     }

//     setFiltered(result)
//   }

//   const locations = filtered.map(item => ({
//     position: item.position,
//     title: item.title,
//     price: item.price,
//     city: item.Location
//   }))

//   return (
//     <>
//     <div className="p-10" style={{marginTop:'40px'}}>

//       <h1 className="text-2xl font-bold mb-6">
//         Annonces catégorie {id}
//       </h1>

//       <Map locations={locations} />

//       <SearchBar onSearch={handleSearch} />

//       <div className="bg-gray-100 min-h-screen pt-6">

//         {/* {filtered.map(item => ( */}

//           {/* <CartAnnonce key={item.id} /> */}
//          <CartAnnonce annonces={filtered} />
         

//         {/* // ))} */}
        

//       </div>
//     </div>
//     <MyNavbar/>
//     </>

//   )
// }

// export default CategoryPage


import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import MyNavbar from "../components/MyNavBar"
import CartAnnonce from "./CartAnnonce"
import Map from "./Map"
import SearchBar from "./SearchBar"

function CategoryPage() {

  const { id } = useParams()
  const annonces = useSelector((state) => state.app.annonces)
  const categories = useSelector((state) => state.app.categories) // ← زيد

  const [filtered, setFiltered] = useState([])

  // ← زيد
  const currentCategory = categories?.find(c => c.id === parseInt(id))

  useEffect(() => {
    const result = annonces.filter(
      (item) => item.categoryId === parseInt(id)
    )
    setFiltered(result)
  }, [annonces, id])

  const handleSearch = ({ location, priceMin, priceMax }) => {
    let result = annonces.filter(
      (item) => item.categoryId === parseInt(id)
    )
    if (location) {
      result = result.filter(item =>
        item.Location.toLowerCase().includes(location.toLowerCase())
      )
    }
    if (priceMin) {
      result = result.filter(item =>
        parseInt(item.price) >= parseInt(priceMin)
      )
    }
    if (priceMax) {
      result = result.filter(item =>
        parseInt(item.price) <= parseInt(priceMax)
      )
    }
    setFiltered(result)
  }

  const locations = filtered.map(item => ({
    position: item.position,
    title: item.title,
    price: item.price,
    city: item.Location
  }))

  return (
    <>
      <div className="p-10" style={{ marginTop: '40px' }}>

        {/* ← اسم الكاتيغوري */}
        <h1 className="text-2xl font-bold mb-2">
          {currentCategory?.name || `Catégorie ${id}`}
        </h1>

        {/* ← عداد النتائج */}
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} annonce{filtered.length > 1 ? "s" : ""} trouvée{filtered.length > 1 ? "s" : ""}
        </p>

        <Map locations={locations} />

        <SearchBar onSearch={handleSearch} />

        <div className="bg-gray-100 min-h-screen pt-6">
          <CartAnnonce annonces={filtered} />
        </div>

      </div>
      <MyNavbar />
    </>
  )
}

export default CategoryPage