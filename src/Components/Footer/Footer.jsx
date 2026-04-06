import React from 'react';

const Footer = () => {
    return (
     <footer className="bg-neutral text-neutral-content px-10 py-6">
  <div className="flex flex-col md:flex-row justify-between items-center gap-6">
    
    {/* Logo / Name */}
    <h2 className="text-xl font-bold">Easin Arafat</h2>

    {/* Links */}
    <div className="flex gap-6 text-sm">
      <a className="link link-hover">About</a>
      <a className="link link-hover">Projects</a>
      <a className="link link-hover">Contact</a>
    </div>

    {/* Copyright */}
    <p className="text-sm text-gray-400">
      © {new Date().getFullYear()} All rights reserved
    </p>

  </div>
</footer>
    );
};

export default Footer;