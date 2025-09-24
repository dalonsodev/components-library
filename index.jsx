import React from 'react';
import ReactDOM from 'react-dom/client';
import Menu from "./components/Menu/index"
import Star from "./components/Star"
import Badge from "./components/Badge"
import Banner from "./components/Banner/Banner"
import Card from "./components/Card/index"
import Testimonial from "./components/Testimonial/index"
import Tooltip from "./components/Tooltip/index"
import Toast from "./components/Toast/index"
import useToast from "./hooks/useToast"

function App() {
   const { showToast } = useToast()
  
   const handleShowToast = () => {
      showToast({
         type: "success",
         title: "Success",
         duration: 3000,
         subtitle: "Your work has been saved",
      })
   }
  
   return (
      <>
         <button onClick={handleShowToast}>Show toast</button>
      </>
   )
}

ReactDOM.createRoot(document.getElementById('root')).render(
   <Toast.Provider>
      <App />
   </Toast.Provider>
)


   // I am the banner text. I will give you some very important message in the future



   // Badge Component
      // return (
      //   <Badge color="pink" variant="pill">
      //     I am a badge
      //   </Badge>
      // )
      


   // All color badges
      // const colors = ["gray", "red", "yellow", "green", "blue", "indigo", "purple", "pink"]
      // return colors.map(color => {
      //   return (
      //     <Badge color={color} key={color} variant="pill">
      //       I am a badge
      //     </Badge>
      //   )
      // })
      
      

   // Banner Component
      // return (
      //   <Banner
      //     status="success"
      //     title="Congratulations!"
      //   >I am the banner text. I will give you some very important messages in the future</Banner>
      // )
      

   // All Banner Statuses
      // const statusTitles = {
      //   "success": "Congratulations!", 
      //   "warning": "Attention", 
      //   "error": "There is a problem with your application", 
      //   "neutral": "Update available"
      // }
      
      // return Object.entries(statusTitles).map(([status, title]) => {
      //   return (
      //     <Banner
      //       key={status}
      //       status={status}
      //       title={title}
      //     >I am the banner text. I will give you some very important messages in the future</Banner>
      //   )
      // })
      
      

   // Card Component
      // return (
      //   <Card 
      //     title="Easy Deployment"
      //     text="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
      //     iconBoxColor="tomato"
      //   >
      //     <Card.Icon />
      //   </Card>
      // )
   
   

   // Testimonial Component
      // return (
      //   <Testimonial>
      //     <Testimonial.Picture src="Image2.jpeg" />
      //     <Testimonial.Text>
      //       <Testimonial.Quote>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna nulla vitae laoreet augue. Amet feugiat est integer dolor auctor adipiscing nunc urna, sit.</Testimonial.Quote>
      //       <Testimonial.Signature>
      //         <Testimonial.Signature.Name>Tom Thompson</Testimonial.Signature.Name>
      //         <Testimonial.Signature.Position>ClaritySense, CEO</Testimonial.Signature.Position>
      //       </Testimonial.Signature>
      //     </Testimonial.Text>
      //   </Testimonial>
      // )
      
      

   // Tooltip Component  
      // return (
      //   <>
      //     <Tooltip variant="bold" color="mono">
      //       <Tooltip.Icon />
      //       <Tooltip.Text>
      //         <Tooltip.Title>Archive notes</Tooltip.Title>
      //         <Tooltip.Description>Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.</Tooltip.Description>
      //       </Tooltip.Text>
      //     </Tooltip>
      //   </>
      // )
      
      
      
   // Toast Component
      // const { showToast } = useToast()
      
      // const handleShowToast = () => {
      //   showToast({
      //     type: "success",
      //     title: "Success",
      //     subtitle: "Your work has been saved",
      //   })
      // }
      
      // return (
      //   <>
      //     <button onClick={handleShowToast}>Show toast</button>
      //   </>
      // )
      
      // ReactDOM.createRoot(document.getElementById('root')).render(
      //   <Toast.Provider>
      //     <App />
      //   </Toast.Provider>
      // )