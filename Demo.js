import React, { useRef } from 'react'

function Demo() {
  let firstNum;
  let SecondNum;
  let char;
  let inRef=useRef();
  let oneRef=useRef();
  let secRef=useRef();
  let thirdRef=useRef();
  let fourthRef=useRef();
  let fiveRef=useRef();
  let sixRef=useRef();
  let sevenRef=useRef();
  let eightRef=useRef();
  let nineRef=useRef();
  let zeroRef=useRef();
  let doublezeroRef=useRef();
  let dotRef=useRef();
  let plusRef=useRef();
  let minusRef=useRef();
  let subRef=useRef();
  let diviRef=useRef();
  let modRef=useRef();
  let handleSubmit=(e)=>{
    e.preventDefault()
  }
  return (
    <div>
    <center>
         <form style={{background:'lightgray',width:400,height:400,margin:50}} onSubmit={handleSubmit}>
            <input type='text' readOnly ref={inRef} style={{width:250,margin:20}}></input><br></br>
            <button 
            style={{width:50,height:40}}>AC</button>
            <button type='button' value='%' ref={modRef}
            onClick={()=>{
              firstNum=inRef.current.value
              inRef.current.value=''
              char=modRef.current.value;
            }}
            style={{width:50,height:40}}>%</button>
            <button onClick={() => {
                 let object = inRef.current.value;
                 if(object.length>0){
                 inRef.current.value =object.slice(0,-1);  
                 }  
                 }}
             style={{width:50,height:40}}>Back</button>
            <button type='button' ref={diviRef} value='/'
            onClick={(e)=>{
              e.preventDefault()
              firstNum=inRef.current.value;
              inRef.current.value='';
              char=diviRef.current.value;
            }}
            style={{width:50,height:40}}>/</button><br></br>
            <button type='button' ref={oneRef} value='1'
            onClick={()=>{
              inRef.current.value+=oneRef.current.value;
            }}
            style={{width:50,height:40,fontSize:18}}>1</button>
            <button type='button' ref={secRef} value='2'
            onClick={()=>{
              inRef.current.value+=secRef.current.value;
            }}
             style={{width:50,height:40}}>2</button>
            <button type='button' ref={thirdRef} value='3'
            onClick={()=>{
              inRef.current.value+=thirdRef.current.value;
            }}
             style={{width:50,height:40}}>3</button>
            <button type='button' ref={subRef} value='*'
            onClick={()=>{
              firstNum=inRef.current.value;
              inRef.current.value='';
              char=subRef.current.value;
            }}
            style={{width:50,height:40}}>*</button><br></br>
            <button type='button' ref={fourthRef} value='4'
             onClick={()=>{
              inRef.current.value+=fourthRef.current.value;
             }}
             style={{width:50,height:40}}>4</button>
            <button type='button' ref={fiveRef} value='5'
            onClick={()=>{
              inRef.current.value+=fiveRef.current.value;
            }}
            style={{width:50,height:40}}>5</button>
            <button type='button' ref={sixRef} value='6'
            onClick={()=>{
              inRef.current.value+=sixRef.current.value;
            }}
             style={{width:50,height:40}}>6</button>
            <button type='button' ref={minusRef} value='-'
            onClick={()=>{
              firstNum=inRef.current.value;
              inRef.current.value='';
              char=minusRef.current.value;
            }}
            style={{width:50,height:40}}>-</button><br></br>
            <button type='button' ref={sevenRef} value='7'
             onClick={()=>{
              inRef.current.value+=sevenRef.current.value;
            }}
            style={{width:50,height:40}}>7</button>
            <button type='button' ref={eightRef} value='8'
            onClick={()=>{
              inRef.current.value+=eightRef.current.value;
            }}
            style={{width:50,height:40}}>8</button>
            <button type='button' ref={nineRef} value='9'
            onClick={()=>{
              inRef.current.value+=nineRef.current.value;
            }}
            style={{width:50,height:40}}>9</button>
            <button type='button' value='+' ref={plusRef}
             onClick={()=>{
              firstNum=inRef.current.value;
              inRef.current.value=''
              char=plusRef.current.value;
             }}
            style={{width:50,height:40}}>+</button><br></br>
            <button type='button' value='00' ref={doublezeroRef}
            onClick={()=>{
              inRef.current.value+=doublezeroRef.current.value;
            }}

             style={{width:50,height:40}}>00</button>
            <button type='button' ref={zeroRef} value='0'
             onClick={()=>{
              inRef.current.value+=zeroRef.current.value;
             }}
             style={{width:50,height:40}}>0</button>
            <button type='button' ref={dotRef} value='.'
            onClick={()=>{
             inRef.current.value+=dotRef.current.value;
            }}
             style={{width:50,height:40}}>.</button>
            <button type='button' onClick={()=>{
              SecondNum = inRef.current.value;
             if (char === "+") {
              inRef.current.value = Number(firstNum) + Number(SecondNum);
              } else if (char === "-") {
              inRef.current.value = Number(firstNum) - Number(SecondNum);
              } else if (char === "*") {
               inRef.current.value = Number(firstNum) * Number(SecondNum);
              } else if (char === "/") {
              inRef.current.value = Number(firstNum) / Number(SecondNum);
              } else if (char === "%") {
              inRef.current.value = Number(firstNum) % Number(SecondNum);
              }
             }}
            style={{width:50,height:40}}>=</button>
         </form>
  
    </center>
    </div>
  )
}

export default Demo
