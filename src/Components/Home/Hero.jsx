import React from 'react';
import imageHero from "../../assets/pngwing 1.png"
const Hero = () => {
    return (
    <div>
  <div className="hero bg-base-100 rounded-3xl shadow-xl py-16 px-8">
    <div className="hero-content flex-col lg:flex-row-reverse items-center gap-12 max-w-7xl mx-auto">
      
      {/* Book Image - Right Side */}
      <img
        src={imageHero}
        className="max-w-sm rounded-xl shadow-2xl rotate-3"
        alt="The Dating Playbook for Men"
      />

      {/* Text Content - Left Side */}
      <div className="flex flex-col gap-6 lg:max-w-md">
        <h1 className="text-5xl font-bold leading-tight text-black">
          Books to freshen up<br />your bookshelf
        </h1>
        
        <button className="btn btn-success text-white text-lg px-8 py-3 w-fit rounded-xl">
          View The List
        </button>
      </div>

    </div>
  </div>
</div>
    );
};

export default Hero;