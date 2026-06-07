import React, { useRef } from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

const App = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  useGSAP(() => {
    const t1 = gsap.timeline();
    const Split = SplitText.create(textRef.current, {
      type: "words, chars",
      mask: "words"
    })

    t1.to(".strip", {
      width: 0,
      duration: 1,
      delay: 1,
      stagger: 0.1
    });
    t1.to(Split.words, {
      y: 100,
      duration: 1,
      stagger: 0.2
    });
    return () => {
      Split.revert();
    }
  },{
    scope: containerRef
  }
   );
  return (
    <main ref={containerRef}>
      <div className='overlay'>
        <div className="strip"></div>
        <div className="strip"></div>
        <div className="strip"></div>
        <div className="strip"></div>
      </div>
      <h1 id='text' ref={textRef}>Created by karan</h1>
    </main>
  )
}

export default App
