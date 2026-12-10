import "../index.css"
const Footer=() => {
    return(

<nav className="w-full h-auto bg-amber-50 border-1 border-gray-300 dark:bg-gray-900">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 h-auto">
    <div className="hidden w-full h-9 md:block md:w-auto" id="navbar-default">
      <ul className=" m-1 p-10 h-auto font-large flex flex-col p-4 md:p-0 mt-4 border border-gray-300 rounded-lg bg-gray-50 md:flex-row md:space-x-2 rtl:space-x-reverse md:mt-0 md:border-1 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
        <li className="bg-gray-100 pl-2 pr-2">
          <a href="/" className="block py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page">Home</a>
        </li>
        <li className="bg-gray-100 pl-2 pr-2">
          <a href="/about" className="block py-2 px-3 text-black-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">About</a>
        </li>
        <li className="bg-gray-100 pl-2 pr-2">
          <a href="/contact" className="block py-2 px-3 text-black-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Contact</a>
        </li>
      <li className="bg-gray-100 pl-2 pr-2">
          <a href="/projects" className="block py-2 px-3 text-black-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Projects</a>
        </li>
        <li className="bg-gray-100 pl-2 pr-2">
          <a href="/services" className="block py-2 px-3 text-black-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Services</a>
        </li>

   </ul>
 </div>
 <div className="bg-white-800  text-white-900">
     <a href="" className="flex items-center space-x-3 rtl:space-x-reverse">
        <img src="/src/assets/bloom.jpg" width="150" height="150"  className="h-8 " alt="Nexorabloom home" />
        <span className="self-center text-2xl font-bold whitespace-nowrap dark:text-white">Nexora<b>bloom</b></span>
    </a>
 
    </div>
<div className="bg-white-800">
     <ul>
      <li><a>Sitemap</a> </li>
      <li><a>Privacy</a> </li>
      <li><a>Terms & Conditions</a> </li>
     </ul>
    </div>


  </div>
</nav>
    )
}
export default Footer;
