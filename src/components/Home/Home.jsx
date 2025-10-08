import React from 'react';
import {Link} from 'react-router-dom';

export default function Home() {
return (
<div className="mx-auto w-full max-w-7xl bg-[#f5f5dc]">
 <div className="px-0 relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16 bg-cover bg-center   min-h-screen " style={{
    backgroundImage:
      "url('https://plus.unsplash.com/premium_photo-1663054792172-fa686f5a38e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODZ8fGNoaWxkJTIwY2FyZSUyMGJhY2tncm91bmQlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D')", 


  }}>
<div className="relative z-10 max-w-xl mx-auto bg-white bg-opacity-100 rounded-xl shadow-lg p-10 text-center">
    <h2 className="text-4xl font-bold sm:text-5xl text-teal-600">
      Admission Open!!!
    </h2>
    <p className="mt-4 text-sm text-violet-700">
      Every child is a tiny sprout — grows with love, learns with joy.
    </p>
    <Link
className="inline-flex text-white items-center mt-6 px-5 py-3 font-medium bg-orange-600 rounded-lg hover:opacity-75"
 to="/">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path d="M12 11.993a.75.75 0 0 0-.75.75v.006c0 .414.336.75.75.75h.006a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75H12ZM12 16.494a.75.75 0 0 0-.75.75v.005c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H12ZM8.999 17.244a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.006ZM7.499 16.494a.75.75 0 0 0-.75.75v.005c0 .414.336.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H7.5ZM13.499 14.997a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.005a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.005ZM14.25 16.494a.75.75 0 0 0-.75.75v.006c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75h-.005ZM15.75 14.995a.75.75 0 0 1 .75-.75h.005a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75H16.5a.75.75 0 0 1-.75-.75v-.006ZM13.498 12.743a.75.75 0 0 1 .75-.75h2.25a.75.75 0 1 1 0 1.5h-2.25a.75.75 0 0 1-.75-.75ZM6.748 14.993a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z" />
  <path fill-rule="evenodd" d="M18 2.993a.75.75 0 0 0-1.5 0v1.5h-9V2.994a.75.75 0 1 0-1.5 0v1.497h-.752a3 3 0 0 0-3 3v11.252a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3V7.492a3 3 0 0 0-3-3H18V2.993ZM3.748 18.743v-7.5a1.5 1.5 0 0 1 1.5-1.5h13.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-13.5a1.5 1.5 0 0 1-1.5-1.5Z" clip-rule="evenodd" />
</svg>
&nbsp; Schedule A Tour 
</Link>
</div>
</div>
<h1 className=" text-center text-2xl sm:text-5xl py-5 font-medium text-teal-600">
  Our Concerns
</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:mt-0 px-4 mb-6">
  {/* Card 1 */}
  <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
    <img className="w-32 h-32 object-cover rounded-md mb-4" src="https://images.unsplash.com/flagged/photo-1551887373-6edba6dacbb1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hpbGQlMjBsZWFybmluZ3xlbnwwfHwwfHx8MA%3D%3D" alt="Card 1" />
    <h2 className="text-lg text-violet-600 font-semibold mb-2">Learning and Development</h2>
    <p className="text-sm text-orange-700 text-center">Support holistic growth through play, activities, and guided learning.</p>
  </div>

  {/* Card 2 */}
  <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
    <img className="w-32 h-32 object-cover rounded-md mb-4" src="https://images.unsplash.com/photo-1643539541155-73134fdaa82c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhlYWx0aHklMjBlYXRpbmclMjBjaGlsZHxlbnwwfHwwfHx8MA%3D%3D" alt="Card 2" />
    <h2 className="text-lg text-violet-600  font-semibold mb-2">Nutrition and Health</h2>
    <p className="text-sm text-orange-700 text-center">Ensure children stay healthy, active, and energized for learning.</p>
  </div>

  {/* Card 3 */}
  <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
    <img className="w-32 h-32 object-cover rounded-md mb-4" src="https://media.istockphoto.com/id/2036575958/photo/african-american-mother-and-her-daughter-hands-entwined-while-seated-on-sofa-sharing-tender.webp?a=1&b=1&s=612x612&w=0&k=20&c=1MIwEm7S8fERWJCL5vB2k29UTKehoLqxs5s4ftqJZnY=" alt="Card 3" />
    <h2 className="text-lg text-violet-600  font-semibold mb-2">Emotional Support</h2>
    <p className="text-sm text-orange-700 text-center">Help children develop confidence, self-esteem, and the ability to form relationships.</p>
  </div>

  {/* Card 4 */}
  <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
    <img className="w-32 h-32 object-cover rounded-md mb-4" src="https://plus.unsplash.com/premium_photo-1682091429647-2f91cb3c201c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hpbGQlMjBjYXJlJTIwY2VudGVyJTIwdGVhY2hlcnN8ZW58MHx8MHx8fDA%3D" alt="Card 4" />
    <h2 className="text-lg text-violet-600 font-semibold mb-2">Child Safety and Security</h2>
    <p className="text-sm text-orange-700 text-center">Children can explore and learn without risk of injury or harm.</p>
  </div>
</div>
</div>

);
}
