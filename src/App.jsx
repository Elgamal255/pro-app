import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let nextId = 5

function App() {
  const [deviceNameInputValue,setDeviceNameInputValue] = useState("");
  const [devices,setDevices] = useState([
  {id:1 ,name:"mac"},
  {id:2 ,name:"samsung"},
  {id:3 ,name:"iphon"},
  {id:4 ,name:"windows"},
  ]);
  // const devices =["iphon","mac","samsung","windows"];
  const devicesList = devices.map((device) => {
  return ( <li key={device.id} > 
  {device.name} 
  <button onClick={() =>{ 
    handelDeleteClick(device.id)
    }}> Delete</button>

      <button onClick={() =>{ 
    handelEditClick(device.id)
    }}>Edit</button>
    </li>
  );
  });

  function handelDeleteClick(id){
    // const newDevices = [...devices];
    const newDevices = devices.filter((device) =>{
      if(device.id==id)
        // return device.id !==id
        return false;
      return true;
    });
    // let index = 0;
    // let selectedIndex = 0;
    // for(let device of newDevices)
    // {
    //   if(device.id == id)
    //   {
    //     selectedIndex =index
        
    //   } 
    // {
      // index++
    // }
    //  newDevices.splice(selectedIndex,1);
      setDevices(newDevices);

  }

  function handelEditClick(id) {
    const newDevices = devices.map((device) => {
      if(device.id == id)
      {
        let newDevices = {...device,name:device.name + "55"}
        return newDevices;
      }else{
        return device;
      }
    });
    setDevices(newDevices)
  }

  function handelAddClick() {
  //  const newDevices = [...devices];
  //   newDevices.push(deviceNameInputValue);
    setDevices([...devices,{ id:nextId , name: deviceNameInputValue}]);
    nextId = nextId + 1 ;
  }

  return (
    <>
   <div className="App" style={{marginTop:"100px",fontSize:"30px"}}>
    {devicesList}  

    <div>
      {/* <label>Device Name:</label> */}
      <input value={deviceNameInputValue} onChange={(event )=> 
        {setDeviceNameInputValue(event.target.value)
        }} 
        type='text'
        />
      <button onClick={handelAddClick}>Add</button>
    </div>
   </div>
    </>
  );
}

export default App
