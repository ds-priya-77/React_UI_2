
import {useState} from 'react'
import './App.css'

import { BsArrowUpRightCircleFill } from "react-icons/bs";

function App() {
const [hoverButton,setHoverButton]=useState(false)
const [hoverTalk,setHoverTalk]=useState(false)
const [hoverGetStarted, setHoverGetStarted] = useState(false);



  return (
    <>

    <div
        style={{
        marginTop:"0",
        width: "100%",
        height: "45px",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 999,
        borderBottom: "1px solid #333",
        textAlign:"center",
        color:"black",
        background: "linear-gradient(270deg, #00E6FF 0%, #00E6FF 14%, #B0F8FF 22%,#FFFFFF 55%, #B44CFF 75%, #FF3EEA 100%)"


  }}
>
  <span className='headerText'
  style={{
    marginTop:"8px",
    display:"inline-block",
    cursor:"pointer",
  }}
  >
  New Podcast Episode! Relatability Over Perfection in Voice AI with Rime's Lily Clifford
  </span>
  
  </div>


    <p
    style={{
      width:"700px",
      fontSize:"60px",
      color:"white",
     // fontWidth:"10px",
      //textAlign:"center",
      marginLeft:"500px",
      fontWeight:"bolder",
      marginTop:"100px",
      //padding:"0px",
      fontFamily:"sans-serif",
      lineHeight:"1",
      
      
    }}
    >How developers built real-time{" "}
    <span
    style={{

    fontWeight: "bold",
     background: "linear-gradient(90deg,#00E6FF 0%,  #00E6FF 14%, #B0F8FF 22% ,#FFFFFF 55%, #B44CFF 75%,  #FF3EEA 100%  )",
    WebkitBackgroundClip: "text",
    color: "transparent",
    //display: "inline-block",
       
  
    }}
      >    experiences
    </span>
    </p>

    <div
    style={{
      marginLeft:"630px",
      fontSize:"20px",
      color:"white",
      fontFamily:"sans-serif",
      marginTop:"-29px",
      marginBottom:"20px",
    }}
    >
      <span
       style={{

        fontWeight: "bold",background: "linear-gradient(90deg,#00E6FF 0%,  #00E6FF 14%, #B0F8FF 22% ,#FFFFFF 55%, #B44CFF 75%,  #FF3EEA 100%  )",
        WebkitBackgroundClip: "text",
        color: "transparent",

       }}
      >
        Conversational AI 
      </span>   
      
      · Video · Voice · Chat 
    </div>

    <div

    style={{
      color:"white",
      fontSize:"22px",
      marginLeft:"580px",
      width:"520px",
      fontFamily:"sans-serif",
      textAlign: "center",
      
      
    }}
    
    >
      Flexible APIs supported by the only <span style={{fontWeight:"bolder"}} > global network</span>  engineered for live interaction.
    </div>


    <iframe 
    src="https://player.vimeo.com/video/1000447406?autoplay=1&loop=1&muted=1"
    style={{
      height:"650px",
      width:"650px",
      marginLeft:"450px",
      border:"none",
      marginTop:"-140px",
      display:"block",
      
      
    
      //paddingTop:"1px",
      
      
    }}
    
    >
    
    allow="autoplay; fullscreen; picture-in-picture"
    </iframe>
    <div
    style={{
      marginTop:"-80px",
      fontSize:"16px"
    }}
    >
    <span
    style={{
      marginLeft:"700px",
      paddingRight:"18px",
      cursor:"pointer",
      color :hoverTalk ? "white" : "grey"
      

    }}

    onMouseEnter={()=>setHoverTalk(true)}
    onMouseLeave={()=>setHoverTalk(false)}

    
    >Talk to Us</span>
    {/*<button
    style={{
      borderRadius:"30px",
      cursor:"pointer",
      marginLeft:"800px",
       display: "flex", 
       alignItems: "center",
       marginTop:"-34px",
       backgroundColor: hoverButton ? "black" : "white",
       color: hoverButton ? "white" : "black",
       border: "2px solid black",
       transition: "all 0.3s ease",
    }}
        onMouseEnter={() => setHoverButton(true)}
        onMouseLeave={() => setHoverButton(false)}
    
    >
    <BsArrowUpRightCircleFill size={27}style={{marginRight:"6px"}}  />
    
    GetStarted
    
    </button>
    */}

     <button
     onMouseEnter={() => setHoverGetStarted(true)}
     onMouseLeave={() => setHoverGetStarted(false)}
  style={{
    borderRadius: "30px",
    cursor: "pointer",
    marginLeft: "800px",
    display: "flex",
    alignItems: "center",
    marginTop: "-34px",
    padding: "12px 24px",
    backgroundColor: hoverGetStarted ? "black" : "white",
    color: hoverGetStarted ? "white" : "black",
    border: "2px solid black",
    overflow: "hidden",
    position: "relative",
    transition: "all 0.3s ease",
  }}
>
  
  <div
    style={{
      width: "27px",
      height: "27px",
      marginRight: "8px",
      position: "relative",
    }}
  >
    
    <BsArrowUpRightCircleFill
      size={27}
      style={{
        position: "absolute",
        top: 0,
        left: hoverGetStarted ? "40px" : "0px",
        opacity: hoverGetStarted ? 0 : 1,
        transition: "all 0.3s ease",
        color: hoverGetStarted ? "white" : "black",
      }}
    />

    
    <BsArrowUpRightCircleFill
      size={27}
      style={{
        position: "absolute",
        top: 0,
        left: hoverGetStarted ? "0px" : "-40px",
        opacity: hoverGetStarted ? 1 : 0,
        transition: "all 0.3s ease",
        color: hoverGetStarted ? "white" : "black",
      }}
    />
  </div>

  Get Started
</button>

     </div>
  <div style=         {{display:"flex",marginTop:"120px",marginLeft:"150px",alignItems:"center"}}>

     <div

     style={{
      color:"white",
      width:"225px",
      //marginTop:"120px",
      display:"block",
      //marginLeft:"150px"
        }}
     
     >
      The expert trusted worldwide
      by 1700+ leading organizations
     </div>

      <div className="slider" style={{flex:1,marginLeft: "50px",transform: "translateY(-50%)" }}>
        <div className="slide-track">
          <img src="\images\66a9d88204b225d1e1b3228d_TalkSpace-new.svg" className="logo" />
          <img src="images\665ff447cbf01b7af0dce8b3_Gabb-logo (1).webp" className="logo"  />
          <img src="images\665ff447e62ce6612ef7889b_Vimeo-logo (1).webp" className="logo"  />
          <img src="images\665ff44774b128faaee22ff2_The_Sandbox_2023.webp" className="logo"  />
          <img src="images\665ff678e2448efa282fe17f_Vector.webp" className="logo"  />

      
            <img src="\images\66a9d88204b225d1e1b3228d_TalkSpace-new.svg" className="logo"  />
            <img src="images\665ff447cbf01b7af0dce8b3_Gabb-logo (1).webp" className="logo"  />
            <img src="images\665ff447e62ce6612ef7889b_Vimeo-logo (1).webp" className="logo"  />
            <img src="images\665ff44774b128faaee22ff2_The_Sandbox_2023.webp" className="logo"  />
            <img src="images\665ff678e2448efa282fe17f_Vector.webp" className="logo"  />

            <img src="\images\66a9d88204b225d1e1b3228d_TalkSpace-new.svg" className="logo"  />
            <img src="images\665ff447cbf01b7af0dce8b3_Gabb-logo (1).webp" className="logo"  />
            <img src="images\665ff447e62ce6612ef7889b_Vimeo-logo (1).webp" className="logo"  />
            <img src="images\665ff44774b128faaee22ff2_The_Sandbox_2023.webp" className="logo"  />
            <img src="images\665ff678e2448efa282fe17f_Vector.webp" className="logo"  />

            <img src="\images\66a9d88204b225d1e1b3228d_TalkSpace-new.svg" className="logo"  />
            <img src="images\665ff447cbf01b7af0dce8b3_Gabb-logo (1).webp" className="logo"  />
            <img src="images\665ff447e62ce6612ef7889b_Vimeo-logo (1).webp" className="logo"  />
            <img src="images\665ff44774b128faaee22ff2_The_Sandbox_2023.webp" className="logo"  />
            <img src="images\665ff678e2448efa282fe17f_Vector.webp" className="logo"  />
        </div>
      </div>

    </div>

    <div
    style={{
      color:"white",
      fontSize:"34px",
      marginBottom:"50px",
      marginTop:"200px",
      fontWeight:"bolder",
      marginLeft:"350px",
      width:"950px",
      textAlign:"center"
    }}
    >
      Easily integrate real-time communication and conversational AI
    </div>


    </>
  )
}

export default App
