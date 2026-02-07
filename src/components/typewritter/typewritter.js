import React, { useState, useEffect } from 'react';
import markdownit from "markdown-it";
const Typewriter = ({ text, speed = 150 }) => {
 
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);  
 
  const values = Object.values(text);
  const md = new markdownit();
 
  useEffect(() => {
    if (currentIndex < values.length) {
      let index = 0;      
      let str = displayedText;
    
      const intervalId = setInterval(() => { 
        console.log( typeof values[currentIndex][index])
        str = str + values[currentIndex][index]
       
        setDisplayedText(str);
        index += 1;
        if (index === values[currentIndex].length) {
          clearInterval(intervalId);
          setCurrentIndex((prev) => prev + 1);
          setDisplayedText((prev)=>prev+"\n\n\n")         
         
        }
      }, speed);

    return () => clearInterval(intervalId);
  }
  }, [text, speed,currentIndex]);

  return <div
  dangerouslySetInnerHTML={{
    __html: md.render(
      displayedText
    ),
  }}
/>;
};

export default Typewriter;
