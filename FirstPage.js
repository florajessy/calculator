import React, { useRef } from 'react'


function FirstPage() {
    let nameSpanRef=useRef();
    let nameRef=useRef();
    let regEx = /^[a-zA-Z]*$/;
    let numRef=useRef();
    let numSpanRef=useRef();
    let numRefEx=/^[0-9\b]+$/;
    let engRef=useRef();
    let engSpanRef=useRef();
    let telRef=useRef();
    let telSpanRef=useRef();
    let hinRef=useRef();
    let hinSpanRef=useRef();
    let matRef=useRef();
    let matSpanRef=useRef();
    let sciRef=useRef();
    let sciSpanRef=useRef();
    let onChangeFunction=(object,spanRef)=>{
          let marks=object.current.value
          if(marks>=35){
            object.current.style.background='green'
            spanRef.current.innerHTML='pass'
            spanRef.current.style.color='green'
          }else{
            object.current.style.background='red'
            spanRef.current.innerHTML='fail'
            spanRef.current.style.color='red'
          }
    }
    let onChangeFunction1=()=>{
        let engMarks=Number(engRef.current.value);
        let telMarks=Number(telRef.current.value)  
        let hinMarks=Number(hinRef.current.value)
        let matMarks=Number(matRef.current.value)
        let sciMarks=Number(sciRef.current.value)
        let total=engMarks+telMarks+hinMarks+matMarks+sciMarks;
        if(engMarks>=35||telMarks>=35||hinMarks>=35||matMarks>35||sciMarks>=35){
          alert(`total:-${total}`)
        }else if(isNaN){
             alert('invalid data')
        }else{
          alert('invalid data')
        }
    }
  return (
    <div>
       <center>
        <form style={{height:610,background:'lightgray'}}>
            <h1 style={{color:'white'}}>STUDENT MARKS LIST</h1><hr></hr>
            <input type='text' placeholder='Enter name' ref={nameRef}
            onClick={()=>{
                nameRef.current.style.background='lightskyblue'
            }}
            onBlur={()=>{
                nameRef.current.style.background=''
            }}
             onChange={()=>{
                let name=nameRef.current.value;
                let validName=regEx.test(name);
                if(validName===false){
                    nameSpanRef.current.innerHTML='invalid'
                    nameSpanRef.current.style.color='red'
                }
            }}
            ></input><span ref={nameSpanRef}></span>
            <input type='text' placeholder='Enter id' ref={numRef}
            onClick={()=>{
                numRef.current.style.background='lightPink'
            }}
            onBlur={()=>{
                numRef.current.style.background=""
            }}onChange={()=>{
                let num=numRef.current.value;
                let validNum=numRefEx.test(num);
                if(validNum===false){
                  numSpanRef.current.innerHTML='inavlid'
                  numSpanRef.current.style.color='red'
                }
            }}
            ></input><span ref={numSpanRef}></span>
            <input type='text' ref={engRef} 
             onChange={()=>{
                onChangeFunction(engRef,engSpanRef)
             }}
            placeholder='enter eng marks'></input><span ref={engSpanRef}></span>
            <input type='text' ref={telRef} 
             onChange={()=>{
                onChangeFunction(telRef,telSpanRef)
             }}
            placeholder='enter tel marks '></input><span ref={telSpanRef}></span>
            <input type='text' ref={hinRef}
             onChange={()=>{
                onChangeFunction(hinRef,hinSpanRef)
             }}
             placeholder='enter hindi marks'></input><span ref={hinSpanRef}></span>
            <input type='text' ref={matRef}
            onChange={()=>{
                onChangeFunction(matRef,matSpanRef)
            }}
            placeholder='enter maths marks '></input><span ref={matSpanRef}></span>
            <input type='text' ref={sciRef}
                onChange={()=>{
                onChangeFunction(sciRef,sciSpanRef)
            }}  
            placeholder='enter science marks'></input><span ref={sciSpanRef}></span><hr></hr><hr></hr>
            <button type='button'
            onClick={()=>{
              onChangeFunction1()
            }}
            >Total</button>
            <button type='button'>Percentage</button>
            <button type='button'
            onChange={()=>{
              onChangeFunction()
              alert(`congrates`)
            }}
            >Result</button>
            <button>Reset</button>

        </form>
       </center>
    </div>
  )
}

export default FirstPage
